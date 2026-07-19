"""Train a compact MNIST CNN and export a browser-ready ONNX model.

Example:
    conda run -n ky7env python scripts/train_digit_cnn.py \
        --dataset C:\\tmp\\mnist.npz \
        --output-dir public/models
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
from datetime import datetime, timezone
from pathlib import Path
from typing import TYPE_CHECKING

os.environ.setdefault("CUDA_VISIBLE_DEVICES", "-1")
os.environ.setdefault("TF_DETERMINISTIC_OPS", "1")
os.environ.setdefault("TF_ENABLE_ONEDNN_OPTS", "0")
os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "2")

import numpy as np
import onnx
import onnxruntime as ort
import tensorflow as tf
from onnx import TensorProto, checker, helper, numpy_helper
from sklearn.model_selection import train_test_split

if TYPE_CHECKING:
    from numpy.typing import NDArray


MODEL_FILENAME = "digit-cnn-28x28.onnx"
METADATA_FILENAME = "digit-cnn-28x28.metadata.json"
MNIST_SOURCE_URL = "https://storage.googleapis.com/tensorflow/tf-keras-datasets/mnist.npz"
MNIST_SHA256 = "731c5ac602752760c8e48fbffcf8c3b850d9dc2a2aedcf2cc48468fc17b673d1"
INPUT_NAME = "input"
OUTPUT_NAME = "probabilities"
CLASS_COUNT = 10


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--dataset",
        type=Path,
        required=True,
        help=f"Path to the official MNIST npz file from {MNIST_SOURCE_URL}",
    )
    parser.add_argument("--output-dir", type=Path, default=Path("public/models"))
    parser.add_argument("--epochs", type=int, default=10)
    parser.add_argument("--batch-size", type=int, default=128)
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--validation-samples", type=int, default=5_000)
    parser.add_argument("--runtime-check-samples", type=int, default=512)
    return parser.parse_args()


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as source:
        for block in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def load_mnist(
    dataset_path: Path,
) -> tuple["NDArray[np.float32]", "NDArray[np.int64]", "NDArray[np.float32]", "NDArray[np.int64]"]:
    if not dataset_path.is_file():
        raise FileNotFoundError(f"MNIST dataset was not found: {dataset_path}")

    dataset_hash = sha256_file(dataset_path)
    if dataset_hash != MNIST_SHA256:
        raise ValueError(
            "MNIST checksum mismatch. "
            f"Expected {MNIST_SHA256}, received {dataset_hash}."
        )

    with np.load(dataset_path, allow_pickle=False) as dataset:
        required_keys = {"x_train", "y_train", "x_test", "y_test"}
        if not required_keys.issubset(dataset.files):
            raise ValueError(f"MNIST archive is missing keys: {sorted(required_keys - set(dataset.files))}")

        train_images = dataset["x_train"].astype(np.float32) / 255.0
        train_labels = dataset["y_train"].astype(np.int64)
        test_images = dataset["x_test"].astype(np.float32) / 255.0
        test_labels = dataset["y_test"].astype(np.int64)

    train_images = np.expand_dims(train_images, axis=-1)
    test_images = np.expand_dims(test_images, axis=-1)

    if train_images.shape != (60_000, 28, 28, 1) or test_images.shape != (10_000, 28, 28, 1):
        raise ValueError(
            f"Unexpected MNIST shapes: train={train_images.shape}, test={test_images.shape}"
        )

    return train_images, train_labels, test_images, test_labels


def build_model(seed: int) -> tf.keras.Model:
    augmentation = tf.keras.Sequential(
        [
            tf.keras.layers.RandomTranslation(
                height_factor=0.05,
                width_factor=0.05,
                fill_mode="constant",
                seed=seed,
            ),
            tf.keras.layers.RandomRotation(
                factor=0.02,
                fill_mode="constant",
                seed=seed + 1,
            ),
            tf.keras.layers.RandomZoom(
                height_factor=(-0.05, 0.05),
                width_factor=(-0.05, 0.05),
                fill_mode="constant",
                seed=seed + 2,
            ),
        ],
        name="training_augmentation",
    )

    model = tf.keras.Sequential(
        [
            tf.keras.layers.Input(shape=(28, 28, 1), name="image"),
            augmentation,
            tf.keras.layers.Conv2D(32, 3, padding="same", activation="relu", name="conv1"),
            tf.keras.layers.MaxPooling2D(pool_size=2, name="pool1"),
            tf.keras.layers.Conv2D(64, 3, padding="same", activation="relu", name="conv2"),
            tf.keras.layers.MaxPooling2D(pool_size=2, name="pool2"),
            tf.keras.layers.Flatten(name="flatten"),
            tf.keras.layers.Dense(128, activation="relu", name="dense1"),
            tf.keras.layers.Dropout(0.10, seed=seed + 3, name="dropout"),
            tf.keras.layers.Dense(CLASS_COUNT, activation="softmax", name="classifier"),
        ],
        name="digit_cnn_28x28",
    )
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=1e-3),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )
    return model


def extract_layer_weights(
    model: tf.keras.Model,
    layer_name: str,
) -> tuple["NDArray[np.float32]", "NDArray[np.float32]"]:
    weights = model.get_layer(layer_name).get_weights()
    if len(weights) != 2:
        raise ValueError(f"Layer {layer_name} does not expose kernel and bias tensors")
    kernel, bias = weights
    return kernel.astype(np.float32), bias.astype(np.float32)


def export_onnx(model: tf.keras.Model, output_path: Path) -> None:
    conv1_kernel, conv1_bias = extract_layer_weights(model, "conv1")
    conv2_kernel, conv2_bias = extract_layer_weights(model, "conv2")
    dense1_kernel, dense1_bias = extract_layer_weights(model, "dense1")
    classifier_kernel, classifier_bias = extract_layer_weights(model, "classifier")

    initializers = [
        numpy_helper.from_array(np.transpose(conv1_kernel, (3, 2, 0, 1)), name="conv1.weight"),
        numpy_helper.from_array(conv1_bias, name="conv1.bias"),
        numpy_helper.from_array(np.transpose(conv2_kernel, (3, 2, 0, 1)), name="conv2.weight"),
        numpy_helper.from_array(conv2_bias, name="conv2.bias"),
        numpy_helper.from_array(dense1_kernel, name="dense1.weight"),
        numpy_helper.from_array(dense1_bias, name="dense1.bias"),
        numpy_helper.from_array(classifier_kernel, name="classifier.weight"),
        numpy_helper.from_array(classifier_bias, name="classifier.bias"),
    ]

    nodes = [
        helper.make_node(
            "Conv",
            [INPUT_NAME, "conv1.weight", "conv1.bias"],
            ["conv1.output"],
            name="conv1",
            pads=[1, 1, 1, 1],
            strides=[1, 1],
        ),
        helper.make_node("Relu", ["conv1.output"], ["relu1.output"], name="relu1"),
        helper.make_node(
            "MaxPool",
            ["relu1.output"],
            ["pool1.output"],
            name="pool1",
            kernel_shape=[2, 2],
            strides=[2, 2],
        ),
        helper.make_node(
            "Conv",
            ["pool1.output", "conv2.weight", "conv2.bias"],
            ["conv2.output"],
            name="conv2",
            pads=[1, 1, 1, 1],
            strides=[1, 1],
        ),
        helper.make_node("Relu", ["conv2.output"], ["relu2.output"], name="relu2"),
        helper.make_node(
            "MaxPool",
            ["relu2.output"],
            ["pool2.output"],
            name="pool2",
            kernel_shape=[2, 2],
            strides=[2, 2],
        ),
        helper.make_node(
            "Transpose",
            ["pool2.output"],
            ["pool2.nhwc"],
            name="restore_nhwc_layout",
            perm=[0, 2, 3, 1],
        ),
        helper.make_node("Flatten", ["pool2.nhwc"], ["flatten.output"], name="flatten", axis=1),
        helper.make_node(
            "Gemm",
            ["flatten.output", "dense1.weight", "dense1.bias"],
            ["dense1.output"],
            name="dense1",
        ),
        helper.make_node("Relu", ["dense1.output"], ["relu3.output"], name="relu3"),
        helper.make_node(
            "Gemm",
            ["relu3.output", "classifier.weight", "classifier.bias"],
            ["logits"],
            name="classifier",
        ),
        helper.make_node("Softmax", ["logits"], [OUTPUT_NAME], name="softmax", axis=1),
    ]

    graph = helper.make_graph(
        nodes,
        "digit_cnn_28x28",
        [helper.make_tensor_value_info(INPUT_NAME, TensorProto.FLOAT, ["batch", 1, 28, 28])],
        [helper.make_tensor_value_info(OUTPUT_NAME, TensorProto.FLOAT, ["batch", CLASS_COUNT])],
        initializer=initializers,
    )
    onnx_model = helper.make_model(
        graph,
        producer_name="phat-portfolio",
        producer_version="1.0",
        opset_imports=[helper.make_opsetid("", 17)],
    )
    onnx_model.doc_string = "Compact 28x28 MNIST CNN for local browser inference."
    metadata = {
        "dataset": "MNIST",
        "input_layout": "NCHW",
        "input_range": "0..1",
        "classes": "0,1,2,3,4,5,6,7,8,9",
    }
    for key, value in metadata.items():
        entry = onnx_model.metadata_props.add()
        entry.key = key
        entry.value = value

    checker.check_model(onnx_model, full_check=True)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    onnx.save_model(onnx_model, output_path)


def validate_onnx(
    model: tf.keras.Model,
    onnx_path: Path,
    test_images: "NDArray[np.float32]",
    test_labels: "NDArray[np.int64]",
    sample_count: int,
) -> tuple[float, float, float]:
    count = min(sample_count, len(test_images))
    keras_probabilities = model.predict(test_images[:count], batch_size=128, verbose=0)
    nchw_images = np.transpose(test_images[:count], (0, 3, 1, 2)).astype(np.float32)

    runtime = ort.InferenceSession(str(onnx_path), providers=["CPUExecutionProvider"])
    onnx_probabilities = runtime.run([OUTPUT_NAME], {INPUT_NAME: nchw_images})[0]

    maximum_difference = float(np.max(np.abs(keras_probabilities - onnx_probabilities)))
    prediction_agreement = float(
        np.mean(np.argmax(keras_probabilities, axis=1) == np.argmax(onnx_probabilities, axis=1))
    )
    if maximum_difference > 1e-4 or prediction_agreement != 1.0:
        raise RuntimeError(
            "ONNX validation failed: "
            f"max_abs_diff={maximum_difference:.8f}, agreement={prediction_agreement:.6f}"
        )

    full_nchw_images = np.transpose(test_images, (0, 3, 1, 2)).astype(np.float32)
    full_onnx_probabilities = runtime.run([OUTPUT_NAME], {INPUT_NAME: full_nchw_images})[0]
    onnx_test_accuracy = float(
        np.mean(np.argmax(full_onnx_probabilities, axis=1) == test_labels)
    )
    return maximum_difference, prediction_agreement, onnx_test_accuracy


def write_metadata(
    output_path: Path,
    model_path: Path,
    args: argparse.Namespace,
    history: tf.keras.callbacks.History,
    test_loss: float,
    test_accuracy: float,
    maximum_difference: float,
    prediction_agreement: float,
    onnx_test_accuracy: float,
) -> None:
    validation_accuracy = history.history.get("val_accuracy", [])
    completed_epochs = len(history.history.get("loss", []))
    model_metadata = {
        "schemaVersion": 1,
        "name": "MNIST CNN 28x28",
        "format": "ONNX",
        "opset": 17,
        "algorithm": "Conv32-ReLU-Pool-Conv64-ReLU-Pool-Dense128-Softmax10",
        "input": {
            "name": INPUT_NAME,
            "shape": ["batch", 1, 28, 28],
            "layout": "NCHW",
            "dtype": "float32",
            "valueRange": [0, 1],
        },
        "output": {
            "name": OUTPUT_NAME,
            "shape": ["batch", CLASS_COUNT],
            "classes": list(range(CLASS_COUNT)),
        },
        "dataset": {
            "name": "MNIST",
            "source": MNIST_SOURCE_URL,
            "sha256": MNIST_SHA256,
            "trainingSamples": 60_000 - args.validation_samples,
            "validationSamples": args.validation_samples,
            "testSamples": 10_000,
        },
        "training": {
            "seed": args.seed,
            "epochsRequested": args.epochs,
            "epochsCompleted": completed_epochs,
            "batchSize": args.batch_size,
            "optimizer": "Adam(learning_rate=0.001)",
            "augmentation": "translation=5%, rotation=7.2deg, zoom=5%",
            "bestValidationAccuracy": max(validation_accuracy) if validation_accuracy else None,
        },
        "evaluation": {
            "split": "Official MNIST test set, never used for training or early stopping",
            "testLoss": test_loss,
            "testAccuracy": test_accuracy,
            "correctSamples": round(test_accuracy * 10_000),
            "totalSamples": 10_000,
        },
        "onnxValidation": {
            "runtime": f"onnxruntime {ort.__version__} / CPUExecutionProvider",
            "samples": min(args.runtime_check_samples, 10_000),
            "maximumAbsoluteDifferenceFromKeras": maximum_difference,
            "predictionAgreementWithKeras": prediction_agreement,
            "officialTestSamples": 10_000,
            "officialTestAccuracy": onnx_test_accuracy,
        },
        "artifact": {
            "path": f"/models/{model_path.name}",
            "bytes": model_path.stat().st_size,
            "sha256": sha256_file(model_path),
        },
        "generatedAt": datetime.now(timezone.utc).isoformat(),
    }
    output_path.write_text(json.dumps(model_metadata, indent=2) + "\n", encoding="utf-8")


def main() -> None:
    args = parse_args()
    if args.epochs < 1 or args.batch_size < 1 or args.validation_samples < 1:
        raise ValueError("Epochs, batch size, and validation sample count must be positive")

    tf.keras.utils.set_random_seed(args.seed)
    tf.config.experimental.enable_op_determinism()

    output_dir = args.output_dir.resolve()
    output_dir.mkdir(parents=True, exist_ok=True)

    train_images, train_labels, test_images, test_labels = load_mnist(args.dataset.resolve())
    fit_images, validation_images, fit_labels, validation_labels = train_test_split(
        train_images,
        train_labels,
        test_size=args.validation_samples,
        random_state=args.seed,
        stratify=train_labels,
    )

    model = build_model(args.seed)
    early_stopping = tf.keras.callbacks.EarlyStopping(
        monitor="val_accuracy",
        mode="max",
        min_delta=0.0002,
        patience=2,
        restore_best_weights=True,
    )
    history = model.fit(
        fit_images,
        fit_labels,
        validation_data=(validation_images, validation_labels),
        epochs=args.epochs,
        batch_size=args.batch_size,
        callbacks=[early_stopping],
        verbose=2,
    )

    test_loss, test_accuracy = model.evaluate(
        test_images,
        test_labels,
        batch_size=args.batch_size,
        verbose=0,
    )

    model_path = output_dir / MODEL_FILENAME
    metadata_path = output_dir / METADATA_FILENAME
    export_onnx(model, model_path)
    maximum_difference, prediction_agreement, onnx_test_accuracy = validate_onnx(
        model,
        model_path,
        test_images,
        test_labels,
        args.runtime_check_samples,
    )
    write_metadata(
        metadata_path,
        model_path,
        args,
        history,
        float(test_loss),
        float(test_accuracy),
        maximum_difference,
        prediction_agreement,
        onnx_test_accuracy,
    )

    print(f"test_accuracy={test_accuracy:.6f}")
    print(f"test_loss={test_loss:.6f}")
    print(f"onnx_max_abs_diff={maximum_difference:.8f}")
    print(f"onnx_prediction_agreement={prediction_agreement:.6f}")
    print(f"onnx_test_accuracy={onnx_test_accuracy:.6f}")
    print(f"model={model_path}")
    print(f"metadata={metadata_path}")


if __name__ == "__main__":
    main()
