export interface Project {
  id: string;
  title: string;
  status: 'ACTIVE' | 'DEPLOYED' | 'OPTIMIZED';
  tags: string[];
  image: string;
  imageAlt: string;
  problem: string;
  outcome: string;
  iconName: string;
  metrics: { label: string; value: string }[];
  architecture: string[];
  workflowSteps: { step: string; status: 'completed' | 'running' | 'pending'; log: string }[];
  fullDescription: string;
}

export interface TechItem {
  id: string;
  name: string;
  role: string;
  icon: string;
  description: string;
  features: string[];
  codeSample: string;
}

export interface MethodologyStep {
  id: string;
  number: string;
  title: string;
  description: string;
  details: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'SUCCESS' | 'WARN' | 'EXEC';
  message: string;
}
