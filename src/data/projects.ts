import { Project } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'hr-automation',
    title: 'HR Employee Onboarding & Compliance Suite',
    category: 'Power Platform',
    status: 'DEPLOYED',
    tags: ['Power Apps', 'Power Automate', 'Dataverse', 'Azure AD'],
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'HR Automation Dashboard and employee workflow tracker',
    summary: 'An end-to-end automated onboarding platform that eliminates manual paperwork, validates candidate credentials, creates IT accounts, and auto-generates legal employment contracts.',
    problem: 'HR managers spent 15+ hours per new hire manually emailing forms, copying ID data into spreadsheets, waiting on IT for Active Directory accounts, and manually drafting employment contracts.',
    solution: 'Designed a unified Power Apps self-service portal backed by Dataverse. Triggered automated Power Automate cloud flows to validate IDs, provision Azure AD accounts, generate digital PDF contracts via Word templates, and dispatch secure signing links.',
    outcome: 'Cut onboarding cycle from 14 days down to 48 hours with 100% automated record generation and zero manual data transcription errors.',
    before: '14 Days Onboarding • 15 hrs manual paperwork per hire • Frequent data entry typos',
    after: '48 Hours Total • 0 minutes manual paperwork • 100% automated data validation',
    iconName: 'users',
    metrics: [
      { label: 'Time Saved / Hire', value: '85%', hint: 'From 14 days to 48 hours' },
      { label: 'Records Automated', value: '1,200+', hint: 'Zero manual data entry' },
      { label: 'Transcription Errors', value: '0%', hint: 'Enforced schema validation' },
      { label: 'Onboarding Turnaround', value: '48 Hours', hint: 'Automated IT provisioning' }
    ],
    architecture: [
      'Power Apps Canvas Portal for candidates & HR administrators',
      'Microsoft Dataverse relational schema with role-based security',
      'Power Automate Cloud Flows for multi-department approval pipelines',
      'Microsoft Graph API connector for automated Azure AD / Entra ID user provisioning',
      'Dynamic PDF Contract Engine with digital signature routing',
      'Microsoft Teams & Outlook real-time webhook status notifications'
    ],
    workflowSteps: [
      { 
        step: '1. Candidate Form Submission', 
        status: 'completed', 
        log: 'Candidate submits credentials & tax documents via responsive Power Apps portal.',
        detail: 'Form enforces real-time client-side validation rules for IDs and phone formats.'
      },
      { 
        step: '2. Dataverse Schema & Security Check', 
        status: 'completed', 
        log: 'Data validated against Dataverse entity schema with encrypted column storage.',
        detail: 'Role-based access control restricts sensitive PII to approved HR officers only.'
      },
      { 
        step: '3. Automated IT Account Provisioning', 
        status: 'completed', 
        log: 'Power Automate triggers Microsoft Graph API to create Azure AD account & assign email license.',
        detail: 'Generates company email, temporary password, and assigns default security groups.'
      },
      { 
        step: '4. Dynamic Contract Generation & Signature', 
        status: 'completed', 
        log: 'Populates Word template with salary, title, and terms, converting to signed PDF package.',
        detail: 'Dispatches secure signing link and stores signed copy in SharePoint audit folder.'
      },
      { 
        step: '5. Welcome Broadcast & Orientation Invite', 
        status: 'completed', 
        log: 'Teams bot sends welcome announcement to the hiring team and schedules calendar invites.',
        detail: 'Automated Outlook calendar invites dispatched with day-one agenda and checklist.'
      }
    ],
    fullDescription: 'This enterprise HR suite replaced a fragmented, paper-heavy onboarding system with a streamlined digital pipeline. By connecting Power Apps frontend interfaces with Dataverse and Microsoft Graph API automations, candidate records move instantly from recruitment to IT setup, legal sign-off, and orientation without any manual handoffs.',
    technologies: ['Power Apps Canvas', 'Power Automate Cloud Flows', 'Microsoft Dataverse', 'Azure AD (Entra ID)', 'SharePoint', 'Microsoft Teams API']
  },
  {
    id: 'staff-cafeteria',
    title: 'Enterprise Staff Cafeteria & Meal Logistics Platform',
    category: 'Canvas Apps',
    status: 'ACTIVE',
    tags: ['Power Apps', 'Dataverse', 'QR Automation', 'IoT Webhooks'],
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Corporate cafeteria digital ordering and queue display interface',
    summary: 'A mobile-friendly meal pre-ordering and kitchen queue management system that eliminates cafeteria lunch queues and synchronizes real-time inventory.',
    problem: 'Over 500 corporate employees visited the cafeteria simultaneously at noon, causing 30+ minute waiting queues, cashier congestion, frequent order mix-ups, and 30% daily food waste from inaccurate meal forecasting.',
    solution: 'Engineered a lightweight Power Apps mobile ordering client with employee wallet integration, connected to a live Kitchen Display System (KDS) and automated thermal printer webhooks triggered upon order confirmation.',
    outcome: 'Reduced peak-hour wait times by 65%, eliminated cashier bottleneck, and decreased cafeteria food waste by 30% through accurate pre-order forecasting.',
    before: '35 min average queue • Manual cash/paper tickets • 30% food overproduction waste',
    after: 'Under 5 min pickup • Instant QR scan verification • Accurate predictive batch cooking',
    iconName: 'utensils',
    metrics: [
      { label: 'Wait Time Cut', value: '65%', hint: 'From 35 min to <5 min' },
      { label: 'Food Waste Decrease', value: '30%', hint: 'Pre-order demand forecast' },
      { label: 'Daily Peak Orders', value: '500+', hint: 'Zero server slowdowns' },
      { label: 'Employee Rating', value: '4.9 / 5', hint: '1,400+ monthly active users' }
    ],
    architecture: [
      'Responsive Mobile-Optimized Power Apps Canvas client with offline item caching',
      'Real-time Kitchen Display System (KDS) dashboard for kitchen staff',
      'Dataverse table relationships for live inventory stock management',
      'Automated QR Code Generator for contactless pickup verification',
      'Cloud Flow Webhook connected to kitchen network thermal receipt printers'
    ],
    workflowSteps: [
      { 
        step: '1. Pre-Order & Wallet Deduction', 
        status: 'completed', 
        log: 'Employee selects meal & time slot; system validates daily meal allowance.',
        detail: 'Prevents double-booking and verifies balance before order confirmation.'
      },
      { 
        step: '2. Live Inventory Decrement', 
        status: 'completed', 
        log: 'Dataverse inventory records instantly decremented; sold-out items greyed out.',
        detail: 'Protects against kitchen stockouts during high-volume lunch rushes.'
      },
      { 
        step: '3. Kitchen Queue & Ticket Dispatch', 
        status: 'completed', 
        log: 'Order appears on kitchen monitors with prep timer; receipt printed at cook station.',
        detail: 'IoT webhook delivers prep instructions to the appropriate station.'
      },
      { 
        step: '4. QR Verification & Fast Pickup', 
        status: 'completed', 
        log: 'Unique encrypted QR code generated on employee phone for scanner checkout.',
        detail: 'Counter scanner marks order fulfilled in <2 seconds with audio beep confirmation.'
      }
    ],
    fullDescription: 'Designed for high-density corporate offices, this solution transformed chaotic lunch rushes into a predictable, frictionless operation. Employees pre-order from their phones, the kitchen prepares dishes in optimal batches based on scheduled pickup slots, and employees grab their meals in seconds via instant QR scanning.',
    technologies: ['Power Apps Mobile', 'Dataverse Tables', 'Power Automate', 'QR Code Generator', 'Thermal Printer Webhooks']
  },
  {
    id: 'n8n-news',
    title: 'Automated Market Intelligence & News Distribution Pipeline',
    category: 'n8n & Webhooks',
    status: 'OPTIMIZED',
    tags: ['n8n Orchestration', 'Docker', 'AI Summarization', 'Slack / Teams'],
    image: 'https://images.unsplash.com/photo-1618042164219-62c820f10723?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Automated news aggregation and distribution node workflow',
    summary: 'A high-throughput automated intelligence pipeline that monitors 40+ industry feeds, filters duplicates with cryptographic hashing, summarizes articles with AI, and routes tailored briefs to executive channels.',
    problem: 'Product and executive teams spent 2 hours every morning manually reading multiple industry publications, competitor blogs, and regulatory sites to compile market updates.',
    solution: 'Built a self-hosted n8n workflow pipeline deployed in Docker. Continuously polls RSS and webhook feeds, computes SHA256 content hashes to eliminate duplicate stories, uses LLM models to generate executive summaries, and broadcasts formatted briefs to Slack and Teams.',
    outcome: 'Delivers real-time breaking market insights within 60 seconds of publication, saving 10+ hours per week for the leadership team with 99.98% pipeline uptime.',
    before: '2 hours daily manual reading • Scattered news feeds • Missed breaking competitor moves',
    after: 'Real-time (<60s) AI summaries • Unified Slack/Teams channel • 100% duplicate free',
    iconName: 'zap',
    metrics: [
      { label: 'Delivery Latency', value: '< 60s', hint: 'From publication to alert' },
      { label: 'Feeds Ingested', value: '42 Feeds', hint: 'Concurrent RSS & APIs' },
      { label: 'Weekly Hours Saved', value: '10+ Hrs', hint: 'Leadership & strategy team' },
      { label: 'Pipeline Uptime', value: '99.98%', hint: 'Self-hosted Docker worker' }
    ],
    architecture: [
      'Self-Hosted n8n Workflow Engine in Docker with automated health checks',
      'RSS Feed & REST Webhook ingestion listener with concurrency throttling',
      'SHA256 Content Deduplication filter to prevent duplicate notifications',
      'AI Text Summarization node extracting key takeaways and sentiment',
      'Multi-Channel Dispatcher for Microsoft Teams, Slack webhooks, and email digests',
      'PostgreSQL logging database for search, analytics, and historical archives'
    ],
    workflowSteps: [
      { 
        step: '1. Multi-Source Ingestion', 
        status: 'completed', 
        log: '42 feeds polled asynchronously every 3 minutes across RSS, Twitter API, and webhooks.',
        detail: 'Fetches raw HTML, parses metadata, author, and timestamp.'
      },
      { 
        step: '2. Cryptographic Deduplication', 
        status: 'completed', 
        log: 'Calculates SHA256 hash of article title and URL against PostgreSQL cache.',
        detail: 'Discards previously seen or syndicated stories immediately.'
      },
      { 
        step: '3. AI Summarization & Tagging', 
        status: 'completed', 
        log: 'Generates 3 bullet-point summary, key industry takeaway, and sentiment score.',
        detail: 'Tags content by category: Regulatory, Competitor, Tech, Market Trend.'
      },
      { 
        step: '4. Targeted Multi-Channel Broadcast', 
        status: 'completed', 
        log: 'Dispatches rich card message with summary and source link to dedicated channels.',
        detail: 'Routes high-priority breaking news immediately and batches low-priority into morning digest.'
      }
    ],
    fullDescription: 'This pipeline delivers automated situational awareness for corporate leaders. By orchestrating open-source n8n nodes with AI text processing, it turns an overwhelming deluge of scattered online information into actionable, categorized 30-second briefs delivered directly where the team already works.',
    technologies: ['n8n Workflow Engine', 'Docker Compose', 'PostgreSQL', 'OpenAI / AI Models', 'Slack Webhooks', 'Microsoft Teams API']
  },
  {
    id: 'invoice-ocr',
    title: 'Intelligent Invoice & Receipt Processing System',
    category: 'Full-Stack Automation',
    status: 'DEPLOYED',
    tags: ['Power Automate', 'AI Builder', 'Dataverse', 'Accounting Sync'],
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Automated invoice scanning and OCR financial extraction platform',
    summary: 'An automated accounts payable pipeline that ingests vendor invoices from email attachments, extracts line items using AI OCR, cross-references purchase orders, and routes for manager approval.',
    problem: 'Finance team processed over 300 invoices monthly by hand-typing vendor details, invoice numbers, tax rates, and line items into accounting software, resulting in frequent late payments and billing discrepancies.',
    solution: 'Configured a Power Automate flow triggered by incoming finance inbox emails. Used AI Builder document processing to extract invoice metadata, validated totals against Dataverse purchase orders, and routed approval cards into Microsoft Teams.',
    outcome: 'Reduced invoice processing time by 90% (from 25 minutes per invoice to 2 minutes) and prevented overbilled items with automated purchase order reconciliation.',
    before: '25 min per invoice • Manual data typing • Delayed vendor payments',
    after: '2 min per invoice • Automatic AI extraction • Zero approval delays',
    iconName: 'file-text',
    metrics: [
      { label: 'Processing Speed', value: '90% Faster', hint: 'From 25 min to 2 min' },
      { label: 'Invoices / Month', value: '300+', hint: 'Fully automated parsing' },
      { label: 'Approval Turnaround', value: '4 Hours', hint: 'Interactive Teams cards' },
      { label: 'Data Accuracy', value: '99.2%', hint: 'Verified with AI confidence scores' }
    ],
    architecture: [
      'Shared Mailbox Trigger detecting PDF and image attachments',
      'Microsoft AI Builder Document Intelligence trained on multi-vendor layouts',
      'Dataverse ERP Entity Sync verifying vendor tax IDs and PO matching',
      'Adaptive Card Approvals sent directly to department managers in Teams',
      'Automated reconciliation logging and audit trail generation'
    ],
    workflowSteps: [
      {
        step: '1. Email Attachment Ingestion',
        status: 'completed',
        log: 'Triggered when vendor emails invoice PDF to invoices@company.com.',
        detail: 'Extracts file attachment, validates file format, and prepares document buffer.'
      },
      {
        step: '2. AI Document Processing (OCR)',
        status: 'completed',
        log: 'AI model extracts Vendor Name, Total Amount, Due Date, Tax, and Line Items.',
        detail: 'Assigns confidence score to each field; flags any field under 85% for human review.'
      },
      {
        step: '3. Purchase Order Matching',
        status: 'completed',
        log: 'Matches invoice PO number against open purchase orders in Dataverse.',
        detail: 'Verifies line-item price agreement within +/- 0.5% tolerance threshold.'
      },
      {
        step: '4. Interactive Teams Approval',
        status: 'completed',
        log: 'Dispatches Adaptive Card to budget holder in Teams with Approve / Reject buttons.',
        detail: 'Manager can approve with 1 click directly inside Teams without opening email.'
      }
    ],
    fullDescription: 'This solution completely automated the accounts payable pipeline. By combining optical character recognition (OCR) with automated business rules and Microsoft Teams approval cards, invoices are processed in minutes, eliminating invoice backlog and late vendor payment fees.',
    technologies: ['Power Automate', 'AI Builder Document OCR', 'Microsoft Dataverse', 'Teams Adaptive Cards', 'Outlook Connector']
  }
];
