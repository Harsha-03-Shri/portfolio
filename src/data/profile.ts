// All personal content for the home page lives here. Edit text, not components.

export const profile = {
  name: 'H Shri Harsha',
  eyebrow: 'Software Engineer · Boeing',
  greeting: "Hi, I'm H Shri Harsha",
  lead: 'Software Engineer at Boeing, building event-driven services and data pipelines on AWS.',
  headline: 'I build backend systems end to end,',
  headlineAccent: 'and the tools that make them easier to run.',
  intro:
    'Outside work I learn by building from first principles: an AI that diagnoses Kubernetes incidents, ' +
    'trained from scratch, and tools that take the busywork out of my day.',
  status: 'Open to backend & platform roles',
  education: "IIIT Dharwad '26",
  location: 'Bangalore, India',
  email: 'shrih814@gmail.com',
  links: {
    github: 'https://github.com/Harsha-03-Shri',
    linkedin: '', // TODO: add LinkedIn URL
    leetcode: 'https://leetcode.com/u/harsha140572/',
    resume: '/resume.pdf',
  },
};

export const stats = [
  { value: '10k+', label: 'events a day on AWS SQS' },
  { value: '2d → 2h', label: 'release execution time' },
  { value: '400+', label: 'users on a platform I built' },
  { value: '758', label: 'LeetCode solved · 1647 rating' },
];

export const experience = [
  {
    when: '2026 — now',
    title: 'Software Engineer I',
    org: 'Boeing',
    text:
      'Event-driven workflow backend processing 10,000+ events a day on AWS SQS, with a transactional outbox, ' +
      'idempotent consumers, optimistic concurrency, retries and dead-letter queues. Built the platform’s first ' +
      'end-to-end data flow, cutting release execution from 2 days to under 2 hours, and a full-stack quality ' +
      'platform with 400+ users that cut review response latency by 35%.',
    stack: ['Python', 'FastAPI', 'AWS SQS', 'React', 'TypeScript'],
  },
  {
    when: '2025 — 2026',
    title: 'Software Developer Apprentice',
    org: 'Boeing',
    text: 'Two projects, each owned end to end:',
    stack: [],
    // Internal project names are kept off the site on purpose; see PLAN.md, "Privacy and confidentiality rules".
    projects: [
      {
        title: 'CI/CD pipeline analytics dashboard',
        stack: ['FastAPI', 'React', 'GraphQL', 'OAuth 2.0', 'Redis', 'SOAP/SQL'],
        bullets: [
          'Built an ETL pipeline that extracts CI/CD pipeline data from GitLab GraphQL/REST APIs (OAuth 2.0 PKCE) and turns it into automated verification and artifact-traceability reports.',
          'Served it through a real-time React + FastAPI dashboard, with concurrent background processing on thread pools and Redis-backed job state and progress tracking across distributed pods.',
          'Integrated SOAP/SQL data gateways and enterprise SSO for interoperability with legacy systems.',
        ],
      },
      {
        title: 'Simulation data-flow explorer',
        stack: ['FastAPI', 'Neo4j', 'Docker', 'React Flow'],
        bullets: [
          'Moved parsing of 2M+-variable YAML datasets to the server, eliminating browser crashes.',
          'Modelled highly connected model-variable relationships in Neo4j (Docker) behind a FastAPI backend for fast traversal.',
          'Built a React Flow graph explorer with wildcard search and regex filtering.',
        ],
      },
    ],
  },
];

// cols: boxes per column of the thumbnail diagram; the last box is highlighted.
export const projects = [
  {
    slug: 'opssense',
    title: 'OpsSense',
    text: 'A transformer I trained from scratch diagnoses Kubernetes incidents. Repairs run only after a human approves them, and roll back on failure.',
    stack: ['PyTorch', 'EKS', 'Terraform', 'pgvector'],
    caseStudy: true,
    github: 'https://github.com/Harsha-03-Shri/OpsSense',
    tags: ['ML', 'Infra'],
    cols: [['chaos'], ['harness'], ['model', 'pgvector'], ['approve']],
  },
  {
    slug: 'mlera',
    title: 'MLera',
    text: 'A no-code platform for learning ML, on a fault-tolerant AWS architecture with SQS-buffered writes and event-driven notifications. Team project.',
    stack: ['AWS', 'Lambda', 'SQS', 'Redis', 'FastAPI'],
    github: 'https://github.com/Harsha-03-Shri/MLeraBackend',
    tags: ['Backend', 'Cloud'],
    cols: [['ALB'], ['FastAPI'], ['SQS'], ['Lambda→RDS', 'SNS→SMTP']],
  },
  {
    slug: 'notification',
    title: 'Notification microservice',
    text: 'Email, FCM and APN delivery over Kafka, with failures sent to a dead-letter queue and persisted in Cassandra.',
    stack: ['FastAPI', 'Kafka', 'Cassandra'],
    github: 'https://github.com/Harsha-03-Shri/Notification',
    tags: ['Backend'],
    cols: [['API'], ['Kafka'], ['workers'], ['email/push', 'DLQ']],
  },
  {
    slug: 'leo',
    title: 'Leo',
    text: 'A voice tutor for system design: speak, and it corrects you, asks probing questions and sketches the architecture on a live whiteboard.',
    stack: ['faster-whisper', 'Claude', 'Kokoro TTS', 'WebSocket'],
    tags: ['AI'],
    cols: [['mic + VAD'], ['speech→text'], ['LLM tutor'], ['voice', 'whiteboard']],
  },
];

export const tools = [
  {
    slug: 'agent-issue-tracker',
    title: 'Agent-driven issue tracker',
    text: 'An MCP server and CLI that let an AI assistant update epics, issues and merge requests from plain-English prompts. Every write is previewed and confirmed; 43 correctness properties are tested.',
    stack: ['TypeScript', 'MCP', 'GraphQL', 'fast-check'],
  },
  {
    slug: 'mdtopdf',
    title: 'MDtoPDF',
    text: 'Zero-install Markdown to PDF in the browser, with local images, Mermaid diagrams and wide code that fits the page. Documents never leave the machine.',
    stack: ['JavaScript', 'Canvas', 'Mermaid'],
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'C++', 'TypeScript', 'JavaScript', 'C', 'Bash'] },
  { group: 'Cloud & infra', items: ['AWS (SQS, SNS, Lambda, RDS, VPC, ALB)', 'Docker', 'Kubernetes', 'Terraform', 'GitLab CI/CD', 'Jenkins'] },
  { group: 'Data & messaging', items: ['SQS/SNS', 'Kafka', 'Redis', 'MySQL', 'PostgreSQL', 'Neo4j', 'Cassandra'] },
  { group: 'Distributed systems', items: ['Event-driven architecture', 'Transactional outbox', 'Idempotency', 'Retries & DLQs', 'Concurrency control'] },
  { group: 'Backend & APIs', items: ['FastAPI', 'Node.js', 'Express', 'GraphQL', 'REST', 'OAuth 2.0', 'MCP'] },
  { group: 'Frontend & ML', items: ['React', 'React Flow', 'PyTorch', 'scikit-learn', 'Pandas'] },
];

// Snapshot from LeetCode's public profile, 2026-12-06.
export const leetcode = { solved: 758, easy: 286, medium: 437, hard: 35, rating: 1647, top: '19%', badge: '365-day streak badge' };

export const educationEntry = { school: 'Indian Institute of Information Technology, Dharwad', degree: 'B.Tech, Computer Science and Engineering', when: '2022 — 2026', grade: 'CGPA 8.68' };

// Short labelled rows shown on the numbered "Things I have built" cards.
export const facts: Record<string, [string, string][]> = {
  opssense: [['Model', '6M-param GPT · own BPE tokenizer · ONNX int8'], ['Platform', 'EKS · RDS + pgvector · Terraform · Jenkins'], ['Controls', 'read-only harness · approvals · auto-rollback']],
  mlera: [['Backend', 'FastAPI · Lambda · SQS-buffered writes'], ['Data', 'RDS · Redis cache'], ['Delivery', 'SNS/SQS → SMTP notifications']],
  notification: [['Channels', 'Email · FCM · APN'], ['Messaging', 'Kafka · dead-letter queue'], ['Storage', 'Cassandra']],
  leo: [['Speech', 'browser VAD · faster-whisper · Kokoro TTS'], ['Brain', 'streaming LLM tutor over WebSocket'], ['Output', 'live Mermaid whiteboard · takeaways']],
  'agent-issue-tracker': [['Interface', 'MCP server · CLI · one service core'], ['Safety', 'preview-then-confirm · single-use plans'], ['Testing', '43 properties · fast-check']],
  mdtopdf: [['Runs', 'fully in the browser · zero install'], ['Renders', 'local images · Mermaid · wide code'], ['Safety', 'XSS-safe parser · nothing uploaded']],
};

// Technology grid: simple-icons key (or null for a text badge), name, detail.
export const stackTiles: [string | null, string, string, string?][] = [
  ['siPython', 'Python', 'FastAPI · pytest'], ['siTypescript', 'TypeScript', 'Node.js · React'], ['siCplusplus', 'C++', 'Systems · DSA'],
  ['siFastapi', 'FastAPI', 'REST · async services'], ['siGraphql', 'GraphQL', 'Typed APIs'], [null, 'AWS', 'SQS · SNS · Lambda · RDS · EKS', 'aws'],
  ['siApachekafka', 'Kafka', 'Events · streaming'], ['siRedis', 'Redis', 'Caching · job state'], ['siPostgresql', 'PostgreSQL', 'pgvector · partitioning'],
  ['siNeo4j', 'Neo4j', 'Graph traversal'], ['siDocker', 'Docker', 'Containers'], ['siKubernetes', 'Kubernetes', 'EKS · RBAC · Helm'],
  ['siTerraform', 'Terraform', 'Infrastructure as code'], ['siJenkins', 'Jenkins', 'CI/CD pipelines'], ['siGitlab', 'GitLab CI/CD', 'Pipelines · APIs'],
  ['siPytorch', 'PyTorch', 'Training from scratch'], ['siOnnx', 'ONNX Runtime', 'int8 inference'], [null, 'MCP', 'Agent tool servers', 'MCP'],
];
