import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nguyễn Thành Phát | Applied AI Engineer",
    short_name: "Phat Nguyen",
    description:
      "Applied AI portfolio focused on computer vision, OCR, LLM automation, and AI product engineering.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5ede0",
    theme_color: "#7a4a1e",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  }
}
