export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  accent: "terracotta" | "forest" | "mustard" | "slate";
  tools: string[];
  usedInProjects: string[];
  usedInExperience: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-ml-nlp",
    title: "AI, Deep Learning & NLP",
    subtitle: "Neural control, satellite vision & clinical extraction",
    summary:
      "Trained multi-temporal Attention U-Nets (0.9101 test IoU), evaluated CRF/spaCy/BiLSTM hospital NER models, and built continual RL & autonomous driving controllers.",
    accent: "forest",
    tools: [
      "PyTorch",
      "CRF · spaCy · BiLSTM",
      "Attention U-Net",
      "Gymnasium & MetaDrive",
      "SNAP 14.0 & Rasterio",
    ],
    usedInProjects: ["flood-mapping", "world-models-mpc", "continual-learning"],
    usedInExperience: ["vitalize"],
  },
  {
    id: "data-analytics",
    title: "Data Science, SQL & Experimentation",
    subtitle: "Large-scale event pipelines, ranking & causal testing",
    summary:
      "Built out-of-time DuckDB pipelines across 42.4M eCommerce events, LambdaRank personalization, and CUPED A/B power sizing alongside ₹12 Cr+ campus wallet analytics.",
    accent: "terracotta",
    tools: [
      "Python",
      "SQL & DuckDB",
      "LightGBM & LambdaRank",
      "K-Means & RFM",
      "CUPED & SNIPS A/B",
    ],
    usedInProjects: ["customer-segmentation"],
    usedInExperience: ["sutt", "kite"],
  },
  {
    id: "llms-rag",
    title: "LLMs, Agents & Retrieval",
    subtitle: "Policy search workflows & calibrated AI UI signals",
    summary:
      "Cut school policy-query latency by 60% across 16,000+ schools via FAISS/Pinecone RAG and built isolated trust calibration overlays for ChatGPT, Claude, and Gemini.",
    accent: "mustard",
    tools: [
      "LLM & RAG Pipelines",
      "FAISS & Pinecone",
      "LangChain & Ollama",
      "Trust Calibration (ECE)",
    ],
    usedInProjects: ["calibrai"],
    usedInExperience: ["kite"],
  },
  {
    id: "engineering-web",
    title: "Backend, Frontend & Testing",
    subtitle: "Full-stack interfaces, APIs & automated test suites",
    summary:
      "Shipped strict TypeScript Manifest V3 Shadow DOM extensions, custom Redis Lua + PostgreSQL distributed systems, FastAPI microservices, live monitoring dashboards, and Pytest/Vitest regression harnesses.",
    accent: "slate",
    tools: [
      "TypeScript (Strict)",
      "React, Next.js & WXT",
      "FastAPI & Pydantic",
      "Redis Lua, Postgres & Alembic",
      "Streamlit · Pytest · Vitest",
    ],
    usedInProjects: ["calibrai", "distributed-task-queue", "flood-mapping"],
    usedInExperience: ["vitalize", "kite"],
  },
];
