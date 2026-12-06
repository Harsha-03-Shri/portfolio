// Generates mockups/6-hybrid.html: Notebook typography + grid/timeline ideas, dark-first.
import * as si from 'simple-icons';
import { writeFileSync } from 'node:fs';

const C = ['#60A5FA', '#2DD4BF', '#F5B83D', '#F472B6'];
const icon = (k, fallback) => si[k]
  ? `<svg viewBox="0 0 24 24" width="20" height="20" fill="#${si[k].hex === '000000' ? 'E5E5E5' : si[k].hex}"><path d="${si[k].path}"/></svg>`
  : `<span class="txt">${fallback}</span>`;
const stack = [
  ['siPython', 'Python', 'FastAPI · pytest'], ['siTypescript', 'TypeScript', 'Node.js · React'], ['siCplusplus', 'C++', 'Systems · DSA'],
  ['siFastapi', 'FastAPI', 'REST · async services'], ['siGraphql', 'GraphQL', 'Typed APIs'], [null, 'AWS', 'SQS · SNS · Lambda · RDS · EKS', 'aws'],
  ['siApachekafka', 'Kafka', 'Events · streaming'], ['siRedis', 'Redis', 'Caching · job state'], ['siPostgresql', 'PostgreSQL', 'pgvector · partitioning'],
  ['siNeo4j', 'Neo4j', 'Graph traversal'], ['siDocker', 'Docker', 'Containers'], ['siKubernetes', 'Kubernetes', 'EKS · RBAC · Helm'],
  ['siTerraform', 'Terraform', 'Infrastructure as code'], ['siJenkins', 'Jenkins', 'CI/CD pipelines'], ['siGitlab', 'GitLab CI/CD', 'Pipelines · APIs'],
  ['siPytorch', 'PyTorch', 'Training from scratch'], ['siOnnx', 'ONNX Runtime', 'int8 inference'], [null, 'MCP', 'Agent tool servers', 'MCP'],
];
const tiles = stack.map(([k, n, d, fb], i) =>
  `<div class="tile" style="--c:${C[Math.floor(i / 6) % 4]}"><div class="ic">${icon(k, fb)}</div><b>${n}</b><span>${d}</span></div>`).join('');

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>6 · Notebook × Grid</title>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0A0A0B;color:#E7E5E4;font:15px/1.6 Inter,sans-serif}
.w{max-width:1200px;margin:0 auto;padding:0 40px}
.mono{font-family:'JetBrains Mono',monospace}
nav{display:flex;justify-content:space-between;align-items:center;padding:20px 0;border-bottom:1px solid #1F1F22}
.mark{width:34px;height:34px;border:1.5px solid #E7E5E4;display:grid;place-items:center;font:600 15px Fraunces}
nav .l{display:flex;gap:30px;font:12px 'JetBrains Mono';letter-spacing:.08em;text-transform:uppercase;color:#A8A29E}
nav .l .on{color:#fff;border-bottom:2px solid #60A5FA;padding-bottom:4px}
.hero{display:grid;grid-template-columns:1.15fr .85fr;gap:56px;padding:76px 0 64px;border-bottom:1px solid #1F1F22;align-items:center}
.eyebrow{font:12px 'JetBrains Mono';letter-spacing:.1em;text-transform:uppercase;color:#F5B83D}
.eyebrow span{color:#60A5FA}
h1{font:400 60px/1.04 Fraunces;letter-spacing:-.035em;margin-top:18px}
h1 em{color:#60A5FA}
.lead{font-size:22px;line-height:1.35;margin-top:28px;color:#F5F5F4;max-width:560px}
.sub{color:#A8A29E;margin-top:12px;max-width:560px}
.btns{display:flex;gap:12px;margin-top:30px}
.b{font:500 13px Inter;padding:12px 20px;border:1px solid #E7E5E4}
.b.p{background:#F5F0E6;color:#0A0A0B;border-color:#F5F0E6}
.console{border:1px solid #2A2A2E;background:#0F0F11}
.console .bar{display:flex;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #2A2A2E;font:11px 'JetBrains Mono';color:#78716C;text-transform:uppercase;letter-spacing:.06em}
.console .bar b{color:#2DD4BF;font-weight:500}
.cb{padding:18px 18px 8px;font:12.5px/1.9 'JetBrains Mono';color:#A8A29E}
.cb .k{color:#78716C}.cb .v{color:#F5F5F4}.cb .r{color:#F472B6}.cb .g{color:#2DD4BF}.cb .y{color:#F5B83D}
.opt{display:flex;justify-content:space-between;align-items:center;border:1px solid #2A2A2E;padding:10px 12px;margin:8px 0;font:12.5px 'JetBrains Mono'}
.opt.top{border-color:#60A5FA}
.opt .a{background:#60A5FA;color:#0A0A0B;padding:3px 10px;font-weight:600}
.cap{display:flex;justify-content:space-between;padding:10px 14px;border-top:1px solid #2A2A2E;font:11px 'JetBrains Mono';color:#78716C;text-transform:uppercase;letter-spacing:.06em}
.cap a{color:#F5B83D;text-decoration:underline}
.stats{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid #1F1F22}
.st{padding:28px 0}.st+.st{padding-left:28px;border-left:1px solid #1F1F22}
.st b{font:400 40px Fraunces;display:block;color:#fff}.st span{font-size:13px;color:#78716C}
h2{font:400 56px/1.05 Fraunces;letter-spacing:-.03em;margin:88px 0 32px;color:#fff}
.grid{display:grid;grid-template-columns:repeat(6,1fr);border-left:1px solid #26262A}
.tile{border-top:3px solid var(--c);border-right:1px solid #26262A;border-bottom:1px solid #26262A;padding:16px 14px 18px;min-height:118px}
.ic{width:34px;height:34px;background:#F5F0E6;display:grid;place-items:center;margin-bottom:12px}
.ic .txt{font:700 9.5px 'JetBrains Mono';color:#0A0A0B}
.tile b{display:block;font-weight:600;font-size:13.5px;color:#fff}.tile span{font-size:12px;color:#8A8580}
.tl{position:relative;padding-left:64px}
.tl:before{content:"";position:absolute;left:19px;top:20px;bottom:20px;width:1px;background:#2A2A2E}
.job{position:relative;border:1px solid #26262A;border-top:3px solid var(--c);display:grid;grid-template-columns:300px 1fr;gap:36px;padding:26px 28px;margin-bottom:22px;background:#0D0D0F}
.job .sq{position:absolute;left:-64px;top:0;width:40px;height:40px;background:var(--c);display:grid;place-items:center;color:#0A0A0B;font:700 13px 'JetBrains Mono'}
.job .d{font:11.5px 'JetBrains Mono';letter-spacing:.08em;color:#A8A29E;text-transform:uppercase}
.job .org{display:inline-block;margin-top:12px;font:600 12px 'JetBrains Mono';letter-spacing:.12em;background:#F5F0E6;color:#0A0A0B;padding:3px 9px}
.job h3{font:600 20px Fraunces;color:#fff;margin-top:10px}
.job ul{list-style:none;color:#C7C2BC;font-size:14px}.job li{padding-left:16px;position:relative;margin:6px 0}
.job li:before{content:"";position:absolute;left:0;top:9px;width:6px;height:6px;border:1px solid var(--c);border-radius:50%}
.job .sub2{grid-column:2;border-top:1px dashed #2A2A2E;padding-top:12px}
.job .sub2 b{font:600 15px Fraunces;color:#fff}
.sys{display:grid;grid-template-columns:1fr 1fr;border:1px solid #26262A}
.sc{padding:26px 28px}.sc+.sc{border-left:1px solid #26262A}
.sc .n{display:inline-grid;place-items:center;width:30px;height:30px;background:var(--c);color:#0A0A0B;font:700 11px 'JetBrains Mono';margin-right:12px;vertical-align:middle}
.sc h3{display:inline;font:600 22px Fraunces;color:#fff;vertical-align:middle}
.sc p{color:#A8A29E;margin-top:14px;font-size:14.5px}
.kv{margin-top:16px;border-top:1px solid #26262A}
.kv div{display:grid;grid-template-columns:110px 1fr;padding:8px 0;border-bottom:1px solid #1C1C1F;font-size:13px}
.kv div span:first-child{font:11px 'JetBrains Mono';text-transform:uppercase;letter-spacing:.08em;color:#78716C;padding-top:2px}
.sc a{display:inline-block;margin-top:14px;font:12px 'JetBrains Mono';color:#F5B83D;text-transform:uppercase;letter-spacing:.06em}
.sh{display:flex;justify-content:space-between;align-items:baseline}
.sh a{font:12px 'JetBrains Mono';color:#F5B83D;text-transform:uppercase;letter-spacing:.06em;border-bottom:1px solid #F5B83D}
</style></head><body><div class="w">
<nav><div class="mark">SH</div><div class="l"><span class="on">Home</span><span>Experience</span><span>Projects</span><span>Tools</span><span>Résumé ↓</span></div></nav>

<section class="hero"><div>
<div class="eyebrow">Hi, I'm H Shri Harsha · <span>Bangalore, India</span></div>
<h1>I build backend systems end to end, <em>and the tools that make them easier to run.</em></h1>
<p class="lead">Software Engineer at Boeing, building event-driven services and data pipelines on AWS.</p>
<p class="sub">Outside work I learn by building from first principles: an AI that diagnoses Kubernetes incidents, trained from scratch.</p>
<div class="btns"><span class="b p">View projects →</span><span class="b">Résumé ↓</span><span class="b">GitHub ↗</span></div>
</div>
<div class="console"><div class="bar"><span>opssense · incident console</span><b>● example incident</b></div>
<div class="cb">
<div><span class="k">pod     </span> <span class="v">checkout-7f9c</span> <span class="k">· ns demo</span></div>
<div><span class="k">signal  </span> <span class="r">OOMKilled · exit 137 · restarts 4</span></div>
<div><span class="k">label   </span> <span class="y">oom_killed</span> <span class="k">· category</span> <span class="v">resources</span></div>
<div><span class="k">runbook </span> <span class="v">memory-limits.md</span> <span class="k">· via pgvector</span></div>
<div class="opt top"><span>A · raise limits.memory to 1.5 × peak</span><span class="a">Approve</span></div>
<div class="opt"><span>B · roll back to previous revision</span><span class="k">dry-run diff</span></div>
<div class="opt"><span>C · do nothing and escalate</span><span class="k">manual</span></div>
<div class="g" style="margin:6px 0 10px">✓ verify within 120 s · auto-rollback if unhealthy</div>
</div>
<div class="cap"><span>Human-approved repair, illustrated</span><a>Read the case study ↗</a></div></div>
</section>

<div class="stats"><div class="st"><b>10k+</b><span>events a day on AWS SQS</span></div><div class="st"><b>2d → 2h</b><span>release execution time</span></div><div class="st"><b>400+</b><span>users on a platform I built</span></div><div class="st"><b>758</b><span>LeetCode solved · 1647 rating</span></div></div>

<h2>Technology stack</h2>
<div class="grid">${tiles}</div>

<h2>Experience</h2>
<div class="tl">
<div class="job" style="--c:#60A5FA"><div class="sq">{}</div><div><div class="d">2026 · Present</div><div class="org">BOEING</div><h3>Software Engineer I</h3></div>
<ul><li>Event-driven workflow backend processing 10,000+ events a day on AWS SQS with a transactional outbox, idempotent consumers and dead-letter queues.</li><li>Built the platform's first end-to-end data flow; release execution from 2 days to under 2 hours.</li><li>Full-stack quality platform with 400+ users; review response latency down 35%.</li></ul></div>
<div class="job" style="--c:#2DD4BF"><div class="sq">⌘</div><div><div class="d">2025 · 2026</div><div class="org">BOEING</div><h3>Software Developer Apprentice</h3></div>
<div><div><b style="font:600 15px Fraunces;color:#fff">CI/CD pipeline analytics dashboard</b></div><ul><li>ETL from GitLab GraphQL/REST (OAuth 2.0 PKCE) into verification and traceability reports, served by React + FastAPI.</li><li>Concurrent background jobs with Redis-backed state across distributed pods.</li></ul></div>
<div class="sub2"><b>Simulation data-flow explorer</b><ul><li>Server-side parsing of 2M+-variable YAML datasets; graph model in Neo4j; React Flow explorer with regex search.</li></ul></div></div>
<div class="job" style="--c:#F5B83D"><div class="sq">✎</div><div><div class="d">2022 · 2026</div><div class="org">IIIT DHARWAD</div><h3>B.Tech, Computer Science</h3></div><ul><li>CGPA 8.68.</li><li>758 LeetCode problems; contest rating 1647, top 19%.</li></ul></div>
</div>

<div class="sh"><h2>Things I have built</h2><a>All projects →</a></div>
<div class="sys">
<div class="sc" style="--c:#60A5FA"><span class="n">01</span><h3>OpsSense</h3><p>A transformer I trained from scratch diagnoses Kubernetes incidents; repairs run only after a human approves them, and roll back on failure.</p>
<div class="kv"><div><span>Model</span><span>6M-param GPT · own BPE tokenizer · ONNX int8</span></div><div><span>Platform</span><span>EKS · RDS + pgvector · Terraform · Jenkins</span></div><div><span>Controls</span><span>read-only harness · approvals · auto-rollback</span></div></div><a>Case study ↗</a> &nbsp; <a>GitHub ↗</a></div>
<div class="sc" style="--c:#F472B6"><span class="n">02</span><h3>Agent-driven issue tracker</h3><p>An MCP server and CLI that let an AI assistant update epics, issues and merge requests from plain-English prompts.</p>
<div class="kv"><div><span>Interface</span><span>MCP server · CLI · one service core</span></div><div><span>Safety</span><span>preview-then-confirm · single-use plans</span></div><div><span>Testing</span><span>43 properties · fast-check</span></div></div><a>Case study ↗</a></div>
</div>
<div style="height:90px"></div>
</div></body></html>`;
writeFileSync(new URL('./6-hybrid.html', import.meta.url), html);
console.log('wrote 6-hybrid.html');
