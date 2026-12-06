export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tagline: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  architecture: {
    input: string;
    processing: string[];
    output: string;
    insight: string;
  };
  highlights: string[];
  githubUrl?: string;
  demoUrl?: string;
  status: "Production" | "Active Research" | "Prototype";
  color: string;
}

export interface SkillNode {
  id: string;
  name: string;
  category: "ai" | "backend" | "frontend" | "tools";
  level: number; // 1-100
  connections: string[];
  description: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  status: "Completed" | "In Flight" | "Vision Horizon";
  icon: string;
}

export interface AchievementItem {
  id: string;
  metric: string;
  label: string;
  sublabel: string;
  category: string;
  detail: string;
}

