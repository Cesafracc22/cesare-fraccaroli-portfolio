export type PortfolioProject = {
  slug: string;
  title: string;
  repository: string;
  authorship: "original" | "collaborative-fork";
  evidence: string[];
};

/**
 * Repository-backed claims used by the portfolio.
 * Keep this file aligned with the linked READMEs when project results change.
 */
export const projects: PortfolioProject[] = [
  {
    slug: "mars-terrain-segmentation",
    title: "Cross-Rover Mars Terrain Segmentation",
    repository: "https://github.com/Cesafracc22/ai4mars_terrain_segmentation",
    authorship: "original",
    evidence: ["0.658 MER test mIoU", "0.844 MER test wIoU", "4 terrain classes"],
  },
  {
    slug: "nutriscore-classification",
    title: "Nutri-Score ML Prediction",
    repository: "https://github.com/Cesafracc22/ML_nutriscore_classification",
    authorship: "original",
    evidence: ["250,000 filtered products", "5 models compared", "84.0% SVM test accuracy"],
  },
  {
    slug: "reuters-clustering",
    title: "NLTK Corpus Clustering",
    repository: "https://github.com/Cesafracc22/NLTK-corpus-clustering",
    authorship: "original",
    evidence: ["TF-IDF and Word2Vec", "K-Means", "Silhouette and Davies–Bouldin evaluation"],
  },
  {
    slug: "rl-bench",
    title: "RL Bench",
    repository: "https://github.com/Cesafracc22/rl-bench",
    authorship: "collaborative-fork",
    evidence: ["SAC", "MBPO", "MACURA"],
  },
  {
    slug: "llm-email-routing",
    title: "LLM Email Routing",
    repository: "https://github.com/Cesafracc22/nlp-llm-project",
    authorship: "collaborative-fork",
    evidence: ["GPT fine-tuning", "LoRA adapters", "Department routing"],
  },
];
