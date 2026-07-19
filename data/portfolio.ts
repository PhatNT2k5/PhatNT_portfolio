import type {
  Achievement,
  Credential,
  Education,
  Experience,
  HeroContent,
  HeroMetric,
  PortfolioData,
  PortfolioProject,
  Profile,
  ResearchPublication,
  SkillGroup,
  SocialLink,
} from "@/types/portfolio"

export const profile = {
  fullName: "Nguyễn Thành Phát",
  displayName: "Phat Nguyen",
  primaryRole: "Applied AI Engineer",
  supportingRole: "Artificial Intelligence Undergraduate",
  university: "FPT University",
  gpa: "3.75 / 4.0",
  location: "Vietnam",
  email: "phatnt200605@gmail.com",
  tagline: "I turn AI models and workflows into practical products people can use.",
  shortBio:
    "",
  longBio:
    "I am an Artificial Intelligence undergraduate at FPT University with a current GPA of 3.75/4.0. My focus is applied AI: turning models, APIs, and automation workflows into products that solve real problems. I have built computer-vision systems for license plate recognition and face-based interaction, AI tools for learning and assessment, and LLM-powered automation pipelines for e-commerce content and market research. I enjoy working across the full product lifecycle—from problem framing and data/model experimentation to backend APIs, frontend experiences, evaluation, documentation, and demos. My goal is to grow into an AI engineer who can take an idea from proof of concept to a reliable, commercially useful product.",
} as const satisfies Profile

export const socialLinks = [
  {
    platform: "email",
    label: "phatnt200605@gmail.com",
    href: "mailto:phatnt200605@gmail.com",
    external: false,
  },
  {
    platform: "github",
    label: "GitHub",
    href: "https://github.com/PhatNT2k5",
    external: true,
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ph%C3%A1t-nguy%E1%BB%85n-a2a3281ba/",
    external: true,
  },
] as const satisfies readonly SocialLink[]

export const hero = {
  eyebrow: "Hello, I’m Nguyễn Thành Phát",
  headline:
    "Applied AI Engineer building practical computer vision and LLM-powered products.",
  description:
    "I am an Artificial Intelligence undergraduate at FPT University with hands-on experience in Computer Vision, OCR, AI automation, and full-stack prototyping. I build usable systems—from license plate recognition and AI-assisted learning tools to e-commerce automation workflows.",
  primaryCta: {
    label: "View selected work",
    href: "#projects",
  },
  secondaryCta: {
    label: "Contact me",
    href: "#contact",
  },
} as const satisfies HeroContent

export const heroMetrics = [
  { value: "3.75 / 4.0", label: "Current GPA" },
  { value: "1 Springer paper", label: "Research publication" },
  { value: "4 n8n workflows", label: "AI automation internship" },
  { value: "6 selected projects", label: "Selected applied builds" },
] as const satisfies readonly HeroMetric[]

export const projects = [
  {
    id: "PRJ_001",
    slug: "codeprove",
    title: "CodeProve",
    category: "AI Product / Full-stack",
    status: "MVP / academic development",
    headline: "Evaluating real problem-solving skills in an AI-assisted coding world.",
    purpose: "Evaluate the complete AI-assisted coding process, not only the final answer.",
    problem:
      "Traditional coding assessments often judge only the final answer, even though candidates increasingly use AI tools during development.",
    solution:
      "A full-stack platform that captures understanding, hypotheses, AI prompting, verification, testing, debugging, explanation, and reflection.",
    role: "AI product and full-stack contribution",
    result:
      "An evolving MVP connecting assessment workflows, AI guidance, testing, and progress tracking.",
    highlights: [
      "JWT authentication and protected user flows",
      "Exercise, attempt, code snapshot, test, and submission workflows",
      "AI mentor and hypothesis-review endpoints",
      "Six-axis scoring and progress dashboard",
      "Vietnamese and English product experience",
    ],
    technologies: [
      "FastAPI",
      "PostgreSQL",
      "OpenAI API",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Docker",
    ],
    repository: "https://github.com/PhatNT2k5/CodeProve_Full",
  },
  {
    id: "PRJ_002",
    slug: "license-plate-recognition",
    title: "License Plate Recognition",
    category: "Computer Vision / OCR",
    status: "Completed project",
    period: "01/2025 – 04/2025",
    headline: "End-to-end plate detection and character recognition for automated parking.",
    purpose: "Recognize vehicle license plates accurately in an automated parking workflow.",
    problem:
      "The system needs reliable plate localization, character recognition, confidence scoring, and visual results in one pipeline.",
    solution:
      "A YOLOv8 plate detector and YOLO11n 36-class character model integrated with preprocessing, confidence scoring, visualization, and a Flask interface.",
    role: "Computer Vision Engineer",
    result: "The best plate detector reached 99.49% mAP50 and 75.64% mAP50–95.",
    highlights: [
      "Trained and evaluated five YOLOv8 detection versions",
      "Built a 36-class YOLO11n character-recognition model",
      "Integrated localization, recognition, confidence scoring, and visualization",
      "Compared preprocessing methods and model configurations",
    ],
    technologies: ["Python", "YOLOv8", "YOLO11n", "OpenCV", "PyTorch", "Flask"],
    metrics: [
      { label: "Best plate detector mAP50", value: "99.49%" },
      { label: "Best plate detector mAP50–95", value: "75.64%" },
      { label: "Character recognizer mAP50", value: "91.5%" },
      { label: "Character recognizer mAP50–95", value: "69.6%" },
      { label: "Character classes", value: "36" },
    ],
    repository: "https://github.com/PhatNT2k5/License-plate-detect-and-OCR",
  },
  {
    id: "PRJ_003",
    slug: "secure-login-system",
    title: "Secure Login System",
    category: "Face Authentication / Anti-spoofing",
    status: "Completed project",
    period: "06/2025 – 11/2025",
    headline: "Face authentication with liveness detection and anti-spoofing safeguards.",
    purpose: "Build a secure login flow that verifies identity and rejects presentation attacks.",
    problem:
      "Face-based authentication must distinguish a live authorized user from photos, screens, and other spoofing attempts.",
    solution:
      "A computer-vision pipeline combining face detection, liveness checks, YOLOv8-cls and LivenessNet anti-spoofing, and face recognition.",
    role: "Computer Vision Engineer",
    result:
      "CV-reported evaluation: 98% accuracy with 0.98 precision, recall, and F1-score on 3,147 samples.",
    highlights: [
      "Combined face detection, liveness detection, and face recognition",
      "Evaluated YOLOv8-cls and LivenessNet for anti-spoofing",
      "Measured presentation-attack and equal-error rates",
    ],
    technologies: ["Python", "YOLOv8-cls", "LivenessNet", "OpenCV", "Face Recognition"],
    metrics: [
      { label: "CV-reported accuracy", value: "98%" },
      { label: "Precision / recall / F1", value: "0.98" },
      { label: "Evaluation samples", value: "3,147" },
      { label: "APCER / NPCER", value: "2.45% / 2.44%" },
      { label: "ACER / EER", value: "2.45% / 2.45%" },
      { label: "EER threshold", value: "≈0.5061" },
    ],
  },
  {
    id: "PRJ_004",
    slug: "procon-manager",
    title: "ProCon Manager",
    category: "AI Product / Contract Intelligence",
    status: "In progress",
    period: "04/2026 – Present",
    headline: "AI-powered contract intelligence for construction project workflows.",
    purpose: "Make complex construction contracts easier to review, track, and act on.",
    problem:
      "Construction teams need to extract obligations and dates from contracts while tracking milestones, approvals, overdue work, and risk.",
    solution:
      "A platform for document upload and parsing, AI extraction, milestone and approval workflows, and dashboards for progress, overdue tasks, and risks.",
    role: "AI Product Engineer / Frontend Developer",
    result:
      "An in-progress platform connecting contract intelligence with operational tracking and review workflows.",
    highlights: [
      "Extracts milestones, obligations, penalties, payment triggers, equipment, and dates",
      "Supports contract parsing, milestone tracking, and approval workflows",
      "Surfaces progress, overdue tasks, and risk in a unified dashboard",
    ],
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Redis", "Docker", "AWS S3"],
  },
  {
    id: "PRJ_005",
    slug: "flux-ai",
    title: "Flux AI",
    category: "AI Product / Personal Finance",
    status: "In progress",
    period: "04/2026 – Present",
    headline: "A proactive AI personal financial coach designed for Gen Z users.",
    purpose: "Deliver timely, understandable financial guidance inside a mobile banking experience.",
    problem:
      "Generic financial advice often arrives too late and does not reflect a user's current transaction behavior or immediate needs.",
    solution:
      "A mobile-first AI coach that reacts to transactions, classifies behavior, detects moments of need, and delivers nudges, product guidance, and RAG-grounded FAQ responses through an AI avatar.",
    role: "AI Product Engineer / Frontend Developer",
    result:
      "An in-progress product concept combining proactive coaching, safer product answers, and personalized recommendations.",
    highlights: [
      "Uses transaction triggers for behavior classification and moment-of-need detection",
      "Delivers savings nudges and personalized product recommendations",
      "Uses RAG for safer FAQ and financial-product responses",
      "Designs mobile-first advisory cards and an AI avatar experience",
    ],
    technologies: ["RAG", "LLM Workflows", "Behavior Classification", "AI Avatar", "Mobile-first UX"],
  },
  {
    id: "PRJ_006",
    slug: "dcase-asd",
    title: "DCASE 2025 Anomalous Sound Detection Baseline",
    category: "Audio ML / Research Experiment",
    status: "Baseline experiment",
    headline: "A reproducible baseline for unsupervised machine-sound anomaly detection.",
    purpose: "Explore anomaly detection across machine and domain conditions using normal audio.",
    problem:
      "Detect abnormal machine sounds using only normal training audio across multiple machine and domain conditions.",
    solution:
      "A reproducible pipeline with log-Mel and MFCC features, convolutional autoencoders, latent-distance experiments, metrics, plots, predictions, reports, and slides.",
    role: "Experiment design, implementation, evaluation, and documentation",
    result:
      "The simple reconstruction baseline is near random on several machines, clearly documenting limitations and next steps.",
    highlights: [
      "One unsupervised model per machine type",
      "AUC, pAUC, source/target AUC, and latent scoring experiments",
      "Saved metrics, models, predictions, figures, report, and slides",
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "Librosa",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "Matplotlib",
    ],
    repository: "https://github.com/PhatNT2k5/DAT301m-Midterm-ASD",
  },
] as const satisfies readonly PortfolioProject[]

export const experience = [
  {
    id: "EXP_001",
    title: "AI Automation Intern / AI Engineer Intern",
    organization: "EcomEasy",
    period: "January 2026 – April 2026",
    summary:
      "Built AI automation workflows for e-commerce content operations and market research while collaborating across AI, backend, frontend, UI/UX, and delivery functions.",
    highlights: [
      "Developed four n8n pipelines for TikTok Shop, Shopee, Lazada, and market research",
      "Integrated LLMs, SerpAPI, webhooks, APIs, and JavaScript nodes",
      "Automated product copywriting, competitor research, trend analysis, and structured reports",
      "Contributed to interface refinement and cross-functional delivery",
    ],
    technologies: ["n8n", "LLM APIs", "SerpAPI", "Webhooks", "REST APIs", "JavaScript"],
  },
] as const satisfies readonly Experience[]

export const education = [
  {
    id: "EDU_001",
    institution: "FPT University",
    program: "Artificial Intelligence",
    gpa: "3.75 / 4.0",
    location: "Vietnam",
    focus: [
      "Applied AI",
      "Computer Vision",
      "Machine Learning",
      "Natural Language Processing",
      "AI Product Engineering",
    ],
  },
] as const satisfies readonly Education[]

export const research = [
  {
    id: "RES_001",
    title:
      "Optimizing YOLOv11n for Real-Time Object Detection: Leveraging Quantization and Model Optimization",
    role: "Co-author",
    publisher: "Springer Singapore",
    series: "Lecture Notes in Electrical Engineering, Volume 1531",
    published: "1 May 2026",
    pages: "159–170",
    doi: "10.1007/978-981-95-6111-7_13",
    href: "https://doi.org/10.1007/978-981-95-6111-7_13",
    summary:
      "The work studies YOLOv11n optimization for CPU-constrained deployment using weight quantization while retaining sensitive activations in FP32 to reduce resource consumption without significantly degrading accuracy.",
  },
] as const satisfies readonly ResearchPublication[]

export const achievements = [
  {
    id: "ACH_001",
    title: "Springer LNEE Co-author",
    period: "2026",
    evidenceStatus: "verified",
    href: "https://doi.org/10.1007/978-981-95-6111-7_13",
  },
  {
    id: "ACH_002",
    title: "Top 100 Excellent Students",
    period: "Fall 2025",
    evidenceStatus: "verification-required",
  },
  {
    id: "ACH_003",
    title: "Honorable Student of Trimester",
    period: "SU24–SU25",
    evidenceStatus: "verification-required",
  },
] as const satisfies readonly Achievement[]

export const skillGroups = [
  {
    id: "ai-ml",
    title: "AI and Machine Learning",
    skills: ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "Pandas", "NumPy"],
  },
  {
    id: "computer-vision-ocr",
    title: "Computer Vision and OCR",
    skills: [
      "YOLOv8",
      "YOLO11",
      "OpenCV",
      "MediaPipe",
      "Tesseract OCR",
      "Image preprocessing",
      "Face recognition",
      "Anti-spoofing",
    ],
  },
  {
    id: "nlp-llm-automation",
    title: "NLP, LLM, and Automation",
    skills: [
      "Transformers",
      "Attention models",
      "OpenAI API",
      "OpenRouter",
      "RAG",
      "Prompt workflows",
      "n8n",
      "SerpAPI",
      "Webhooks",
    ],
  },
  {
    id: "backend-data",
    title: "Backend and Data",
    skills: [
      "FastAPI",
      "Flask",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "REST APIs",
      "JWT",
      "Docker",
    ],
  },
  {
    id: "frontend-product",
    title: "Frontend and Product",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
      "UI/UX prototyping",
    ],
  },
  {
    id: "audio-research",
    title: "Audio and Research",
    skills: [
      "Librosa",
      "Log-Mel",
      "MFCC",
      "Autoencoders",
      "Anomaly detection",
      "Experiment tracking",
      "AUC",
      "pAUC",
      "WER",
      "CER",
    ],
  },
  {
    id: "collaboration",
    title: "Collaboration",
    skills: [
      "Business analysis",
      "Problem framing",
      "System design",
      "Technical documentation",
      "Project planning",
      "Cross-functional collaboration",
    ],
  },
] as const satisfies readonly SkillGroup[]

export const featuredCredentials = [
  {
    id: "credential-001",
    title: "Gradient to Production: MLOps & Model Serving Specialization",
    displayTitle: "MLOps & Model Serving",
    issuer: "Coursera",
    platform: "Coursera",
    issued: "July 2026",
    type: "specialization",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/F9539XXKO14K",
    category: "MLOps & Production AI",
    skills: ["MLOps", "Model Serving", "ML Monitoring", "Production ML"],
  },
  {
    id: "credential-003",
    title: "AI Engineer Professional Specialization",
    displayTitle: "AI Engineer Professional",
    issuer: "Packt",
    platform: "Coursera",
    issued: "June 2026",
    type: "specialization",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/ABQJICY53Z7J",
    category: "AI & Machine Learning",
    skills: ["AI Engineering", "Deep Learning", "AI Agents", "Model Optimization"],
  },
  {
    id: "credential-005",
    title: "Data Science Fundamentals with Python and SQL Specialization",
    displayTitle: "Data Science Fundamentals",
    issuer: "IBM",
    platform: "Coursera",
    issued: "March 2025",
    type: "specialization",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/M4B76R6XGKP5",
    category: "Data Science & Analytics",
    skills: ["Python", "SQL", "Data Science", "Statistics"],
  },
  {
    id: "credential-004",
    title: "Software Development Lifecycle Specialization",
    displayTitle: "Software Development Lifecycle",
    issuer: "University of Minnesota",
    platform: "Coursera",
    issued: "May 2025",
    type: "specialization",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/JZUVKAOISLTL",
    category: "Software Engineering & SDLC",
    skills: ["Software Engineering", "Agile", "Quality", "SDLC"],
  },
  {
    id: "credential-034",
    title: "Natural Language Processing with Attention Models",
    displayTitle: "NLP with Attention Models",
    issuer: "DeepLearning.AI",
    platform: "Coursera",
    issued: "March 2026",
    type: "course",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/MRBI1TLFTG7M",
    category: "NLP & Deep Learning",
    skills: ["NLP", "Attention", "Transformers", "Sequence Modeling"],
  },
  {
    id: "credential-042",
    title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift",
    displayTitle: "Containers & Kubernetes",
    issuer: "IBM",
    platform: "Coursera",
    issued: "October 2025",
    type: "course",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/C8Y7L1BGI9K0",
    category: "Cloud, Containers & Deployment",
    skills: ["Docker", "Kubernetes", "OpenShift", "Deployment"],
  },
] as const satisfies readonly Credential[]

export const portfolioData: PortfolioData = {
  profile,
  socialLinks,
  hero,
  heroMetrics,
  projects,
  experience,
  education,
  research,
  achievements,
  skillGroups,
  featuredCredentials,
}
