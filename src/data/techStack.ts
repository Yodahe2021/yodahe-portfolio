import { TechItem } from '../types';

export const TECH_STACK_DATA: TechItem[] = [
  {
    id: 'power-apps',
    name: 'Microsoft Power Apps',
    category: 'Enterprise Low-Code',
    role: 'Front-End Applications & Portals',
    badge: 'Canvas & Model-Driven',
    icon: 'layout',
    description: 'Custom, mobile-responsive enterprise applications tailored for employee self-service, operational data capture, and cross-department collaboration.',
    whyUseIt: 'Allows rapid development of secure, role-governed internal apps that connect directly to Microsoft 365, Dataverse, and external enterprise databases.',
    features: [
      'Responsive Canvas apps for mobile & tablet field workers',
      'Model-Driven apps for complex back-office data management',
      'High-performance delegable Power Fx query logic',
      'Offline state caching for field operations with intermittent connectivity'
    ],
    codeLanguage: 'powerfx',
    codeSample: `// Power Fx: Submit Employee Record & Trigger Cloud Flow
With(
    {
        _newRecord: Patch(
            'Onboarding Submissions',
            Defaults('Onboarding Submissions'),
            {
                CandidateName: txt_FullName.Text,
                Email: txt_Email.Text,
                Department: cmb_Dept.Selected.Value,
                StartDate: dt_StartDate.SelectedDate,
                Status: { Value: "Pending_Approval" }
            }
        )
    },
    If(
        !IsBlank(_newRecord.ID),
        // Trigger automated approval flow via Power Automate
        'Initiate-OnboardingFlow'.Run(_newRecord.ID, txt_Email.Text);
        Notify("Onboarding pipeline initiated successfully!", NotificationType.Success);
        Navigate(scr_Confirmation)
    )
)`
  },
  {
    id: 'power-automate',
    name: 'Microsoft Power Automate',
    category: 'Enterprise Low-Code',
    role: 'Cloud Flows & Robotic Process Automation (RPA)',
    badge: 'Workflow Engine',
    icon: 'git-branch',
    description: 'Cloud and desktop automation engine connecting hundreds of SaaS applications, legacy software, and document generation pipelines without manual intervention.',
    whyUseIt: 'Automates multi-step approval pipelines, scheduled syncs, automated email processing, and UI desktop macros (RPA) with built-in enterprise governance.',
    features: [
      'Automated, instant, and scheduled cloud flows',
      'Desktop RPA flows for legacy desktop software without APIs',
      'Branching state machines with parallel approval logic',
      'Dynamic Adaptive Cards for Microsoft Teams and Outlook action emails'
    ],
    codeLanguage: 'json',
    codeSample: `// Power Automate HTTP Action Definition
{
  "type": "Http",
  "inputs": {
    "method": "POST",
    "uri": "@{parameters('WebhookEndpoint')}",
    "headers": {
      "Content-Type": "application/json",
      "Authorization": "Bearer @{body('Get_Secret')?['value']}"
    },
    "body": {
      "employeeId": "@{triggerOutputs()?['body/id']}",
      "event": "EMPLOYEE_ONBOARDED",
      "timestamp": "@{utcNow()}"
    }
  },
  "runAfter": {
    "Create_Dataverse_Record": ["Succeeded"]
  }
}`
  },
  {
    id: 'dataverse',
    name: 'Microsoft Dataverse',
    category: 'Data & Cloud',
    role: 'Enterprise Relational Data Fabric',
    badge: 'Secure Database',
    icon: 'database',
    description: 'High-security, compliant relational database service that powers Power Platform with built-in business rules, role-based security, and OData APIs.',
    whyUseIt: 'Provides structured table relationships, column-level encryption, automated audit logs, and direct integration with Azure Event Hubs and Power BI.',
    features: [
      'Relational table modeling with enforced referential integrity',
      'Role-based access control (RBAC) down to row and column level',
      'Automated server-side business rules and formula columns',
      'REST OData Web API for pro-code scripts and external app sync'
    ],
    codeLanguage: 'http',
    codeSample: `// OData Web API Query: Fetch Pending Onboarding Records
GET /api/data/v9.2/cr5a_onboardings
  ?$select=cr5a_fullname,cr5a_email,cr5a_department,createdon
  &$filter=cr5a_status eq 100000001
  &$orderby=createdon desc
  &$top=20
Authorization: Bearer [TOKEN]
Accept: application/json
OData-MaxVersion: 4.0`
  },
  {
    id: 'n8n',
    name: 'n8n Workflow Automation',
    category: 'Open Orchestration',
    role: 'Self-Hosted Fair-Code Orchestration',
    badge: 'API & Webhook Hub',
    icon: 'workflow',
    description: 'Node-based open workflow automation platform capable of complex logic branching, JavaScript/Python scripting, and high-throughput webhook handling.',
    whyUseIt: 'Offers total data privacy (self-hostable in Docker), unlimited workflow executions without per-run billing, and complete custom code flexibility.',
    features: [
      '400+ native nodes for SaaS apps, databases, and AI services',
      'Custom JavaScript/TypeScript and Python code execution in nodes',
      'High-speed webhook triggers and rate-limited API dispatchers',
      'AI Agent & LLM tool-calling nodes for intelligent document parsing'
    ],
    codeLanguage: 'javascript',
    codeSample: `// n8n Custom Code Node: Ingest, Deduplicate & Format Webhook Data
export class AutomationTransformer {
  async execute() {
    const items = this.getInputData();
    
    return items.map(item => {
      const payload = item.json.body;
      return {
        json: {
          transactionId: payload.id,
          cleanEmail: payload.email.trim().toLowerCase(),
          formattedAmount: Number(payload.amount).toFixed(2),
          processedAt: new Date().toISOString(),
          status: payload.amount > 1000 ? 'REQUIRES_MANAGER_REVIEW' : 'AUTO_APPROVED'
        }
      };
    });
  }
}`
  },
  {
    id: 'python',
    name: 'Python & Scripting',
    category: 'Pro-Code & DevOps',
    role: 'Custom Integrations & Data Pipelines',
    badge: 'Pro-Code Automation',
    icon: 'terminal',
    description: 'Custom Python scripts for complex data transformations, scheduled ETL jobs, web scraping, and bridging legacy systems with modern REST APIs.',
    whyUseIt: 'Essential for data wrangling with Pandas, custom REST API clients, asynchronous batch processing, and connecting systems where no native connector exists.',
    features: [
      'Automated REST API clients with exponential backoff retries',
      'Data cleaning and transformation using Pandas and NumPy',
      'Automated PDF, Excel, and CSV parsing and generation',
      'Headless browser automation with Playwright and Selenium'
    ],
    codeLanguage: 'python',
    codeSample: `# Python: Robust API Poller with Exponential Backoff Retries
import requests
import time

def sync_records_to_dataverse(records, endpoint, token):
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }
    for record in records:
        for attempt in range(3):
            try:
                res = requests.post(endpoint, json=record, headers=headers, timeout=10)
                res.raise_for_status()
                print(f"[SUCCESS] Synced ID: {record['id']}")
                break
            except requests.RequestException as err:
                print(f"[RETRY {attempt+1}/3] Failed: {err}")
                time.sleep(2 ** attempt)
`
  },
  {
    id: 'docker',
    name: 'Docker & Containerization',
    category: 'Pro-Code & DevOps',
    role: 'Reliable Production Infrastructure',
    badge: 'Deployment & CI/CD',
    icon: 'box',
    description: 'Containerized deployment setups ensuring self-hosted automation workers (like n8n, PostgreSQL, and custom Python microservices) run reproducibly 24/7.',
    whyUseIt: 'Eliminates "works on my machine" issues, simplifies server migrations, and provides automatic container restarts and health monitoring.',
    features: [
      'Docker Compose configurations for multi-service automation stacks',
      'Automated container health checks and self-healing restarts',
      'Persistent volume mounts for databases and workflow state',
      'Lightweight Alpine base images with minimal security attack surfaces'
    ],
    codeLanguage: 'dockerfile',
    codeSample: `# Production Docker Compose for n8n + PostgreSQL
version: '3.8'
services:
  n8n:
    image: n8nio/n8n:latest
    restart: always
    ports:
      - "5678:5678"
    environment:
      - DB_TYPE=postgresdb
      - DB_POSTGRESDB_HOST=postgres
      - DB_POSTGRESDB_DATABASE=n8n
      - WEBHOOK_URL=https://automation.company.com/
    volumes:
      - n8n_data:/home/node/.n8n
`
  }
];
