import { Project } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'hr-automation',
    title: 'HR Process Automation Suite',
    status: 'ACTIVE',
    tags: ['POWER_PLATFORM', 'HR_TECH'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC45PZf4gVnqfla_N99oif_iaHqiImGLBHZR5uAWTZesXfq3a7Ck_2wiHu-ngys0isRAmZRs_wCXpu8nu6zCvhYdQwBz--rxdpMBfMo7cE9UsRkFc9Dgzu4pTN9o_6UqWbG2XNXIhUT43OKMeHHAig0n9tj1f6uXyuVDeOo0cswiyNgUAJwdu4K1oxFWxCrm9pdzeWiKhpEx0C163qqd_mMQteZqk4Hs4fub7bvKZ1FdDoyvPJCLJpAAHSkc1Mxk5CpCaP_VuDzCPHv',
    imageAlt: 'HR Process Automation Suite Dashboard showing onboarding metrics',
    problem: 'Manual employee onboarding and document verification causing 2-week delays and administrative bottlenecks.',
    outcome: 'Reduced onboarding time to 48 hours with 100% automated record generation and cross-department notification flows.',
    iconName: 'open_in_new',
    metrics: [
      { label: 'Time Reduction', value: '85%' },
      { label: 'Records Generated', value: '1,200+' },
      { label: 'Manual Error Rate', value: '0%' },
      { label: 'Onboarding Cycle', value: '48 Hours' }
    ],
    architecture: [
      'Power Apps Canvas Frontend for Candidate Portal',
      'Dataverse Business Rules for Document Validation',
      'Power Automate Cloud Flows for Azure AD Provisioning',
      'Automated PDF Contract Generation via Word Templates',
      'Outlook & Teams Webhook Dispatcher'
    ],
    workflowSteps: [
      { step: 'Candidate Submission', status: 'completed', log: 'Form input parsed & sanitized in Power Apps' },
      { step: 'Dataverse Validation', status: 'completed', log: 'ID verification schema pass verified' },
      { step: 'Account Provisioning', status: 'completed', log: 'Azure AD user created via Power Automate graph API' },
      { step: 'Document Packaging', status: 'completed', log: 'Encrypted onboarding package generated and dispatched' }
    ],
    fullDescription: 'An enterprise-grade HR orchestration engine built on Microsoft Power Platform. Eliminates repetitive manual data entry, integrates compliance checks, automates document signature pipelines, and instantly provisions digital credentials for new hires.'
  },
  {
    id: 'staff-cafeteria',
    title: 'Staff Cafeteria Platform',
    status: 'DEPLOYED',
    tags: ['CANVAS_APP', 'IOT'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmg9FSJ9VimwiJFH7n456gNZnq7azm_Zwc9Yi9sgrDmU4V_czPfZDyqKo6KyK-A4coy8LaTMQqqoMUg7SD57Hj4aW1Pw3pWwjJGrkqxVEvvydUgAlMgN9HFOwb24iDfPdMizZeLTllYsoUwEjPIHCjJdMeZ6sI0V7DhDB9vz1pYF88FWMFZ5a_UbX05FRYDiUmFaZN7Jy8iCAjdRsON32Q9nP44Ko4PUHZHc5kSnN0sei6nDic5UswYngGwv-MX4DiT1o_Jqui_rXl',
    imageAlt: 'Staff Cafeteria Mobile Ordering Platform Interface',
    problem: 'Inefficient order management leading to peak-hour congestion, extended queues, and food waste in corporate facilities.',
    outcome: 'Digital ordering system reduced wait times by 65% and food waste by 30% through predictive inventory sync.',
    iconName: 'qr_code_2',
    metrics: [
      { label: 'Wait Time Reduction', value: '65%' },
      { label: 'Food Waste Decrease', value: '30%' },
      { label: 'Daily Peak Orders', value: '450+' },
      { label: 'User Rating', value: '4.9 / 5' }
    ],
    architecture: [
      'Mobile-optimized Power Apps Canvas App with offline caching',
      'Real-time Queue Dashboard for Kitchen Displays',
      'Dataverse table relationships for Inventory Stock levels',
      'Automated QR Code Ticket Generator for Pickup verification',
      'IoT Printer Webhook trigger upon order approval'
    ],
    workflowSteps: [
      { step: 'Order Placement', status: 'completed', log: 'Meal customization selected & token validated' },
      { step: 'Inventory Check', status: 'completed', log: 'Dataverse inventory stock decremented' },
      { step: 'Kitchen Display Push', status: 'completed', log: 'Kitchen KDS monitor updated via WebSockets' },
      { step: 'QR Dispatch', status: 'completed', log: 'Unique barcode ticket pushed to employee wallet' }
    ],
    fullDescription: 'A streamlined mobile cafeteria ordering system designed to optimize meal pick-ups for high-density enterprise campuses. Features meal prep scheduling, allergy alerts, balance management, and real-time order tracking.'
  },
  {
    id: 'n8n-news',
    title: 'n8n News Delivery Platform',
    status: 'OPTIMIZED',
    tags: ['N8N', 'WEBHOOKS'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8N1GDz-23R722mZ98eafODtiXLi6WGLmkfVuVi1njlwJDHfUctqIffd97l0iqdtvWa9bhh9kqwW1-W1RT-Q0oKOSGQuA99644SAGfNqqINO-lw8_ZUXU3oloQMGWHh9UBUkQg7zFj_6jZniZaZUyW2-e6aaxBZAo1BhXqp0RjfHe8E1w3p38tqrcDF09D1Nr7Er2nP4XoU2-mBZE1fVOfYWka3mIfgwwndtUr-YMKZeJyPBt4zBJlOat9ni9KBiStsDNJkWoxOHak',
    imageAlt: 'n8n Workflow Node Tree Data Orchestration',
    problem: 'Scattered market news sources and slow dissemination across internal communication channels.',
    outcome: 'Automated aggregation and multi-channel delivery within 60 seconds of publication using self-hosted n8n nodes.',
    iconName: 'hub',
    metrics: [
      { label: 'Delivery Speed', value: '< 60 sec' },
      { label: 'Sources Ingested', value: '42 Feeds' },
      { label: 'Daily Summaries', value: '120+' },
      { label: 'Uptime', value: '99.98%' }
    ],
    architecture: [
      'Self-Hosted n8n Orchestration in Docker Containers',
      'RSS/Webhook Ingestion with Deduplication Hashes',
      'AI Text Summarization & Keyword Categorization',
      'Multi-channel Dispatch: Slack, Microsoft Teams, Email',
      'PostgreSQL Audit Log Database'
    ],
    workflowSteps: [
      { step: 'Feed Polling', status: 'completed', log: '42 feeds polled concurrently' },
      { step: 'Deduplication', status: 'completed', log: 'SHA256 content hash check passed' },
      { step: 'AI Classification', status: 'completed', log: 'Key insights extracted & tagged' },
      { step: 'Multi-Channel Dispatch', status: 'completed', log: 'Broadcast delivered to Teams & Slack' }
    ],
    fullDescription: 'High-speed automated intelligence gathering pipeline built on n8n open orchestration. Pulls global market news, filters noise, summarizes key takeaways, and routes tailored briefs to relevant stakeholder groups instantly.'
  }
];
