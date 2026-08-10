export interface Project {
  id: string;
  title: string;
  category: 'Power Platform' | 'n8n & Webhooks' | 'Canvas Apps' | 'Full-Stack Automation';
  status: 'ACTIVE' | 'DEPLOYED' | 'OPTIMIZED';
  tags: string[];
  image: string;
  imageAlt: string;
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  before: string;
  after: string;
  iconName: string;
  metrics: { label: string; value: string; hint?: string }[];
  architecture: string[];
  workflowSteps: { step: string; status: 'completed' | 'running' | 'pending'; log: string; detail?: string }[];
  fullDescription: string;
  technologies: string[];
}

export interface TechItem {
  id: string;
  name: string;
  category: 'Enterprise Low-Code' | 'Open Orchestration' | 'Data & Cloud' | 'Pro-Code & DevOps' | 'AI & Document Intelligence';
  role: string;
  badge: string;
  icon: string;
  description: string;
  whyUseIt: string;
  features: string[];
  codeSample: string;
  codeLanguage?: string;
}

export interface MethodologyStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'SUCCESS' | 'WARN' | 'EXEC';
  message: string;
}
