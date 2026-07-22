import { TechItem } from '../types';

export const TECH_STACK_DATA: TechItem[] = [
  {
    id: 'power-apps',
    name: 'Power Apps',
    role: 'UI/UX Interface',
    icon: 'power',
    description: 'Custom canvas and model-driven applications tailored for seamless enterprise data interaction.',
    features: [
      'Responsive Canvas & Model-Driven Frontends',
      'Complex Delegable Power Fx Expressions',
      'Offline Component State Caching',
      'Custom Component Framework (PCF) Integration'
    ],
    codeSample: `// Power Fx Data Submission Logic
With({
    _record: Patch(
        'HR Workflows',
        Defaults('HR Workflows'),
        {
            Title: txt_Title.Text,
            ApplicantEmail: txt_Email.Text,
            Status: { Value: "Active_Optimization" },
            SubmittedOn: Now()
        }
    )
},
    If(!IsBlank(_record.ID),
        Notify("Workflow Initialized: " & _record.ID, NotificationType.Success);
        Navigate(scr_Confirmation)
    )
)`
  },
  {
    id: 'power-automate',
    name: 'Power Automate',
    role: 'Logic Engine',
    icon: 'autorenew',
    description: 'Robotic and cloud process automation linking hybrid systems, APIs, and document generators.',
    features: [
      'Cloud & Desktop Automated Flows (RPA)',
      'Custom Connector & REST API Gateway',
      'Parallel Approval & State Machine Branching',
      'Automated Document Processing & OCR'
    ],
    codeSample: `// Flow Definition Trigger Schema
{
  "$schema": "https://schema.management.azure.com/providers/Microsoft.Logic/schemas/2016-06-01/workflowdefinition.json#",
  "actions": {
    "HTTP_Dataverse_Webhook": {
      "type": "Http",
      "inputs": {
        "method": "POST",
        "uri": "@variables('EndpointUrl')",
        "headers": { "Content-Type": "application/json" },
        "body": "@triggerOutputs()?['body']"
      }
    }
  }
}`
  },
  {
    id: 'dataverse',
    name: 'Dataverse',
    role: 'Schema Master',
    icon: 'database',
    description: 'Enterprise data fabric providing relational storage, role-based security, and transactional integrity.',
    features: [
      'Relational Entity Modeling & Business Rules',
      'Role-Based Security & Column-Level Encryption',
      'Azure Event Hub & Webhook Live Synchronization',
      'Dataverse Search & Automated Audit Logs'
    ],
    codeSample: `// Dataverse Web API Query
GET /api/data/v9.2/cr5a_hr_workflows
  ?$select=cr5a_name,cr5a_status,createdon
  &$filter=cr5a_status eq 100000000
  &$orderby=createdon desc
  &$top=10
Accept: application/json
OData-MaxVersion: 4.0`
  },
  {
    id: 'n8n',
    name: 'n8n',
    role: 'Open Orchestration',
    icon: 'conversion_path',
    description: 'Fair-code workflow automation tool enabling flexible webhooks, custom nodes, and AI integrations.',
    features: [
      'Custom JS/Python Code Execution Nodes',
      'Webhook Ingestion & Real-Time Event Handlers',
      'Self-Hosted High-Throughput Orchestration',
      'AI Agent & LLM Tool Chaining Nodes'
    ],
    codeSample: `// n8n Node Webhook Handler
export class WebhookTransformer {
  async execute() {
    const items = this.getInputData();
    return items.map(item => ({
      json: {
        event: "automation_triggered",
        payload: item.json.body,
        processedAt: new Date().toISOString()
      }
    }));
  }
}`
  },
  {
    id: 'docker',
    name: 'Docker',
    role: 'Infrastructure',
    icon: 'deployed_code',
    description: 'Containerized deployment environments ensuring reproducible, high-availability workflow instances.',
    features: [
      'Isolated microservice execution',
      'Docker Compose orchestration for multi-container stacks',
      'Resource limit optimization & health checks',
      'CI/CD pipeline container builds'
    ],
    codeSample: `# Production Dockerfile for Automation Worker
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["node", "dist/server.js"]`
  }
];
