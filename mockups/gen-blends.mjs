// Five structural blends of the Notebook design (editorial prose, serif, flow diagrams)
// and the grid design (logo tiles, numbered cards, timeline, console). Writes blend-{1..5}.html.
import * as si from 'simple-icons';
import { writeFileSync } from 'node:fs';

const FONTS = `<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">`;
const C = ['#60A5FA', '#2DD4BF', '#F5B83D', '#F472B6'];
const STACK = [['siPython','Python','FastAPI · pytest'],['siTypescript','TypeScript','Node.js · React'],['siCplusplus','C++','Systems · DSA'],['siFastapi','FastAPI','REST · async services'],['siGraphql','GraphQL','Typed APIs'],[null,'AWS','SQS · Lambda · EKS','aws'],['siApachekafka','Kafka','Events · streaming'],['siRedis','Redis','Caching · job state'],['siPostgresql','PostgreSQL','pgvector · partitioning'],['siNeo4j','Neo4j','Graph traversal'],['siDocker','Docker','Containers'],['siKubernetes','Kubernetes','EKS · RBAC · Helm'],['siTerraform','Terraform','Infrastructure as code'],['siJenkins','Jenkins','CI/CD pipelines'],['siGitlab','GitLab CI/CD','Pipelines · APIs'],['siPytorch','PyTorch','Training from scratch'],['siOnnx','ONNX Runtime','int8 inference'],[null,'MCP','Agent tool servers','MCP']];
const byName = Object.fromEntries(STACK.map((r) => [r[1], r]));
const ic = (k, fb, s = 18) => { const x = k && si[k]; return x ? `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="#${x.hex === '000000' ? '18181B' : x.hex}"><path d="${x.path}"/></svg>` : `<span class="fb">${fb}</span>`; };
const logo = (name, s) => { const r = byName[name]; return ic(r[0], r[3], s); };

function flow(labels, { bw = 100, gap = 30, h = 64, stroke = '#71717A', fill = 'none', text = 'currentColor', hi = stroke } = {}) {
  const w = labels.length * (bw + gap) - gap;
  let s = `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;display:block" font-family="JetBrains Mono" font-size="11.5">`;
  labels.forEach((l, i) => {
    const x = i * (bw + gap);
    if (i) s += `<path d="M${x - gap + 2} ${h / 2}h${gap - 6}" stroke="${stroke}"/><path d="M${x - 8} ${h / 2 - 4}l5 4-5 4" fill="none" stroke="${stroke}"/>`;
    s += `<rect x="${x + 0.5}" y="${h / 2 - 17}" width="${bw - 1}" height="34" rx="4" fill="${fill}" stroke="${i === labels.length - 1 ? hi : stroke}"/><text x="${x + bw / 2}" y="${h / 2 + 4}" text-anchor="middle" fill="${text}">${l}</text>`;
  });
  return s + '</svg>';
}

const H1 = `I build backend systems end to end, <em>and the tools that make them easier to run.</em>`;
const INTRO = `Software Engineer at Boeing, building event-driven services and data pipelines on AWS. Outside work I learn by building from first principles: an AI that diagnoses Kubernetes incidents, trained from scratch, and tools that take the busywork out of my day.`;
const EXP = [
  { when: '2026 — now', y: '2026', title: 'Software Engineer I', org: 'Boeing', text: "Event-driven workflow backend processing 10,000+ events a day on AWS SQS, with a transactional outbox, idempotent consumers, retries and dead-letter queues. Built the platform's first end-to-end data flow, cutting release execution from 2 days to under 2 hours.", stack: ['Python', 'FastAPI', 'AWS', 'TypeScript'] },
  { when: '2025 — 2026', y: '2025', title: 'Software Developer Apprentice', org: 'Boeing', text: 'Built a CI/CD pipeline analytics dashboard (GitLab GraphQL/REST ETL, React + FastAPI, Redis-backed job state) and a simulation data-flow explorer (2M+-variable datasets parsed server-side, Neo4j graph, React Flow).', stack: ['FastAPI', 'GraphQL', 'Redis', 'Neo4j', 'Docker'] },
  { when: '2022 — 2026', y: '2022', title: 'B.Tech, Computer Science', org: 'IIIT Dharwad', text: 'CGPA 8.68. 758 LeetCode problems solved; contest rating 1647, top 19%.', stack: ['C++'] },
];
const PROJ = [
  { n: '01', title: 'OpsSense', text: 'A 6M-parameter transformer I trained from scratch diagnoses Kubernetes incidents. A read-only harness proposes repairs, nothing changes until a human approves, and failed fixes roll back.', flow: ['chaos', 'evidence', 'model', 'approve'], facts: [['Model', '6M-param GPT · own BPE · ONNX int8'], ['Platform', 'EKS · RDS + pgvector · Terraform'], ['Controls', 'approvals · auto-rollback']], stack: ['PyTorch', 'Kubernetes', 'PostgreSQL', 'Terraform'], cta: 'Case study' },
  { n: '02', title: 'MLera', text: 'A no-code platform for learning ML on a fault-tolerant AWS architecture, with SQS-buffered writes and event-driven notifications. Team project.', flow: ['ALB', 'FastAPI', 'SQS', 'Lambda→RDS'], facts: [['Backend', 'FastAPI · Lambda · SQS'], ['Data', 'RDS · Redis cache']], stack: ['FastAPI', 'AWS', 'Redis'], cta: 'GitHub' },
  { n: '03', title: 'Notification microservice', text: 'Email, FCM and APN delivery over Kafka, with failures sent to a dead-letter queue and persisted in Cassandra.', flow: ['API', 'Kafka', 'workers', 'DLQ'], facts: [['Channels', 'Email · FCM · APN'], ['Storage', 'Cassandra']], stack: ['Kafka', 'Docker'], cta: 'GitHub' },
  { n: '04', title: 'Leo', text: 'A voice tutor for system design: speak, and it corrects you, asks probing questions and sketches the architecture on a live whiteboard.', flow: ['voice', 'whisper', 'LLM', 'whiteboard'], facts: [['Speech', 'browser VAD · faster-whisper · Kokoro'], ['Output', 'live Mermaid whiteboard']], stack: ['Python', 'TypeScript'], cta: 'GitHub' },
];
const BASE = `*{box-sizing:border-box;margin:0;padding:0}.fb{font:700 9px 'JetBrains Mono';color:#14120F}a{color:inherit;text-decoration:none}`;
const page = (t, css, body) => `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${t}</title>${FONTS}<style>${BASE}${css}</style></head><body>${body}</body></html>`;
const out = [];

// ── 1 · Annotated notebook ─────────────────────────────────────────────
// Notebook prose column; the grid's data (stats, facts, logos) moves into a margin of annotations and numbered figures.
out.push(page('Blend 1 · Annotated notebook', `
body{background:#F7F4EC;color:#2A2723;font:16px/1.65 Inter}.w{max-width:1180px;margin:0 auto;padding:0 48px}
nav{display:flex;justify-content:space-between;align-items:center;padding:24px 0;border-bottom:1px solid #DDD5C4;font-size:14px;color:#5C564C}nav b{font:600 19px Fraunces;color:#14120F}nav div{display:flex;gap:24px}
.sec{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:72px;padding:48px 0}.sec+.sec{border-top:1px solid #E6DFD0}
.no{font:12px 'JetBrains Mono';color:#B45309;letter-spacing:.1em;text-transform:uppercase}
h1{font:400 62px/1.05 Fraunces;letter-spacing:-.03em;color:#14120F;margin:14px 0 22px}h1 em{color:#1D4ED8}
h2{font:400 40px/1.1 Fraunces;color:#14120F;margin:8px 0 8px}h3{font:600 23px Fraunces;color:#14120F;margin:26px 0 2px}
.when{font:12px 'JetBrains Mono';color:#8C8577}p{max-width:640px;color:#3F3A33;font-size:17px;margin-top:8px}
.note{font:12.5px/1.6 'JetBrains Mono';color:#5C564C;border-left:2px solid #B45309;padding-left:16px;align-self:start;margin-top:30px}
.note .k{display:block;font-size:10.5px;color:#8C8577;letter-spacing:.1em;text-transform:uppercase;margin-top:16px}.note .k:first-child{margin-top:0}
.note .v{color:#14120F}.note .big{font:400 30px Fraunces;color:#14120F;display:block;line-height:1.15}
figure{margin:22px 0 4px;border:1px solid #DDD5C4;background:#FFFDF8;padding:22px;color:#5C564C}figcaption{font:12px 'JetBrains Mono';color:#8C8577;margin-top:14px}
.logos{display:grid;grid-template-columns:repeat(9,1fr);border-left:1px solid #EAE3D4;border-top:1px solid #EAE3D4}
.logos div{border-right:1px solid #EAE3D4;border-bottom:1px solid #EAE3D4;padding:12px 4px;text-align:center;font-size:11px;color:#3F3A33}.logos svg,.logos .fb{display:block;margin:0 auto 6px;height:20px;line-height:20px}
.btns{display:flex;gap:10px;margin-top:26px}.btn{font:500 14px Inter;padding:11px 18px;border:1px solid #14120F;color:#14120F}.btn.p{background:#14120F;color:#F7F4EC}
.mini{display:flex;gap:6px;margin-top:8px}.mini span{width:26px;height:26px;display:grid;place-items:center;border:1px solid #DDD5C4;background:#FFFDF8}`,
`<div class="w"><nav><b>H Shri Harsha</b><div><span>Experience</span><span>Projects</span><span>Tools</span><span>Résumé ↓</span></div></nav>
<div class="sec"><div><div class="no">§ 00 · Introduction</div><h1>${H1}</h1><p>${INTRO}</p><div class="btns"><span class="btn p">Download résumé</span><span class="btn">GitHub ↗</span><span class="btn">Email</span></div></div>
<aside class="note"><span class="k">Now</span><span class="v">Software Engineer I, Boeing</span><span class="k">Based</span><span class="v">Bangalore, India</span><span class="k">Status</span><span class="v">● open to backend &amp; platform roles</span><span class="k">Education</span><span class="v">IIIT Dharwad '26</span></aside></div>
<div class="sec"><div><div class="no">§ 01 · Experience</div><h2>Where I've worked</h2>${EXP.map((e) => `<h3>${e.title}</h3><div class="when">${e.org} · ${e.when}</div><p>${e.text}</p>`).join('')}</div>
<aside class="note"><span class="k">Throughput</span><span class="big">10k+</span>events a day on AWS SQS<span class="k">Release time</span><span class="big">2d → 2h</span>first end-to-end data flow<span class="k">Reach</span><span class="big">400+</span>users on a platform I built<span class="k">LeetCode</span><span class="big">758</span>solved · rating 1647</aside></div>
<div class="sec"><div><div class="no">§ 02 · Stack</div><h2>Tools I reach for</h2><figure><div class="logos">${STACK.map(([k, n, , fb]) => `<div>${ic(k, fb, 20)}${n}</div>`).join('')}</div><figcaption>Fig. 1 — the stack behind the work and projects on this page</figcaption></figure></div>
<aside class="note"><span class="k">Every day at work</span><span class="v">Python · FastAPI · AWS SQS · React</span><span class="k">Learning by building</span><span class="v">PyTorch · ONNX · Kubernetes</span></aside></div>
${PROJ.slice(0, 2).map((p, i) => `<div class="sec"><div>${i ? '' : '<div class="no">§ 03 · Projects</div><h2>Things I\'ve built</h2>'}<h3>${p.title}</h3><p>${p.text}</p><figure>${flow(p.flow, { fill: '#fff', stroke: '#A8A08F', hi: '#1D4ED8' })}<figcaption>Fig. ${i + 2} — ${p.title} at a glance · <u>${p.cta} ↗</u></figcaption></figure></div>
<aside class="note">${p.facts.map(([k, v]) => `<span class="k">${k}</span><span class="v">${v}</span>`).join('')}<span class="k">Built with</span><div class="mini">${p.stack.map((s) => `<span>${logo(s, 14)}</span>`).join('')}</div></aside></div>`).join('')}
</div>`));

// ── 2 · Engineering spec sheet ─────────────────────────────────────────
// The grid's ruled cells become a drawing title block; experience is a Gantt chart; projects are numbered drawings; stack is a bill of materials.
const yr = (y) => ((y - 2022) / 5) * 100;
out.push(page('Blend 2 · Spec sheet', `
:root{--ink:#0F2A4A;--blue:#1D4ED8}
body{background:#F3F6FA;background-image:linear-gradient(#E1E8F1 1px,transparent 1px),linear-gradient(90deg,#E1E8F1 1px,transparent 1px);background-size:24px 24px;color:var(--ink);font:15px/1.6 Inter}
.w{max-width:1180px;margin:0 auto;padding:36px 48px 80px}.lab{font:10.5px 'JetBrains Mono';letter-spacing:.12em;text-transform:uppercase;color:#56708F}
.tb{display:grid;grid-template-columns:2.3fr 1fr 1fr;border:2px solid var(--ink);background:#fff}.tb>div{border-right:1px solid var(--ink);border-bottom:1px solid var(--ink);padding:14px 18px}
.tb .big{grid-row:span 4;padding:30px 32px}.tb .v{font:500 15px Inter;margin-top:4px}
h1{font:400 52px/1.06 Fraunces;margin:14px 0 18px;letter-spacing:-.02em}h1 em{color:var(--blue)}.tb p{color:#33507A;max-width:560px}
.btns{display:flex;gap:10px;margin-top:22px}.btn{font:500 13px 'JetBrains Mono';text-transform:uppercase;letter-spacing:.06em;padding:10px 16px;border:2px solid var(--ink)}.btn.p{background:var(--ink);color:#fff}
.sheet{display:flex;align-items:center;gap:14px;margin:52px 0 16px;font:12px 'JetBrains Mono';letter-spacing:.12em;text-transform:uppercase}.sheet b{background:var(--ink);color:#fff;padding:4px 10px;font-weight:500}.sheet:after{content:"";flex:1;height:2px;background:var(--ink)}
.gantt{border:2px solid var(--ink);background:#fff;padding:22px 28px 14px}.gr{display:grid;grid-template-columns:250px 1fr;align-items:center;height:44px;border-bottom:1px dashed #C7D3E3}.gr:last-child{border:0}
.track{position:relative;height:100%}.axis{height:30px}.axis span{position:absolute;top:6px;font:11px 'JetBrains Mono';transform:translateX(-50%);color:#56708F}.axis span:after{content:"";position:absolute;left:50%;top:18px;height:420px;border-left:1px dotted #C7D3E3}
.gb{position:absolute;top:11px;height:22px;background:var(--c);color:#0A0A0B;font:600 11px 'JetBrains Mono';padding:3px 8px;white-space:nowrap}
.gr b{font:600 16px Fraunces}.gr small{display:block;font:11px 'JetBrains Mono';color:#56708F}
.details{display:grid;grid-template-columns:1fr 1fr;border:2px solid var(--ink);border-top:0;background:#fff}.details div{padding:18px 22px}.details div+div{border-left:1px solid var(--ink)}.details p{color:#33507A;font-size:14px;margin-top:6px}
.dwg{display:grid;grid-template-columns:1fr 1fr;border:2px solid var(--ink);background:#fff}.dw{border-right:1px solid var(--ink);border-bottom:1px solid var(--ink)}.dw:nth-child(2n){border-right:0}
.dw .draw{padding:30px 28px;color:var(--ink)}.dw p{padding:0 28px 16px;color:#33507A;font-size:14px}
.strip{display:grid;grid-template-columns:90px 1fr 1.3fr;border-top:1px solid var(--ink)}.strip div{padding:8px 12px}.strip div+div{border-left:1px solid var(--ink)}.strip .v{font:600 15px Fraunces}
.boms{display:grid;grid-template-columns:1fr 1fr;gap:0;border:2px solid var(--ink);background:#fff}table{width:100%;border-collapse:collapse;font-size:13.5px}.boms table+table{border-left:1px solid var(--ink)}
th{font:10.5px 'JetBrains Mono';letter-spacing:.1em;text-transform:uppercase;color:#56708F;text-align:left;padding:8px 12px;border-bottom:1px solid var(--ink)}td{padding:7px 12px;border-bottom:1px solid #DCE4EF}td.n{font:11px 'JetBrains Mono';color:#56708F;width:40px}td.i{width:34px}td.u{color:#56708F}`,
`<div class="w"><div class="tb"><div class="big"><div class="lab">Sheet 1 of 4 · General arrangement</div><h1>${H1}</h1><p>${INTRO}</p><div class="btns"><span class="btn p">Résumé ↓</span><span class="btn">GitHub ↗</span><span class="btn">Email</span></div></div>
<div><div class="lab">Name</div><div class="v">H Shri Harsha</div></div><div><div class="lab">Rev</div><div class="v">2026.12</div></div>
<div><div class="lab">Role</div><div class="v">Software Engineer I</div></div><div><div class="lab">Org</div><div class="v">Boeing</div></div>
<div><div class="lab">Location</div><div class="v">Bangalore</div></div><div><div class="lab">Status</div><div class="v">● Open to roles</div></div>
<div><div class="lab">Throughput</div><div class="v">10k+ events/day</div></div><div><div class="lab">Release</div><div class="v">2d → 2h</div></div></div>
<div class="sheet"><b>Sheet 2</b>Experience · timeline</div>
<div class="gantt"><div class="gr"><div></div><div class="track axis">${[2022, 2023, 2024, 2025, 2026, 2027].map((y) => `<span style="left:${yr(y)}%">${y}</span>`).join('')}</div></div>
${[['Software Engineer I', 'Boeing', 2026, 2026.95, C[0], 'SQS · outbox'], ['Software Developer Apprentice', 'Boeing', 2025, 2026, C[1], '2 tools'], ['B.Tech, Computer Science', 'IIIT Dharwad', 2022, 2026, C[2], 'CGPA 8.68 · 758 LeetCode']].map(([t, o, a, b, c, l]) => `<div class="gr"><div><b>${t}</b><small>${o}</small></div><div class="track"><div class="gb" style="--c:${c};left:${yr(a)}%;width:${yr(b) - yr(a)}%">${l}</div></div></div>`).join('')}</div>
<div class="details">${EXP.slice(0, 2).map((e) => `<div><div class="lab">${e.org} · ${e.when}</div><b style="font:600 17px Fraunces">${e.title}</b><p>${e.text}</p></div>`).join('')}</div>
<div class="sheet"><b>Sheet 3</b>Drawings · things I've built</div>
<div class="dwg">${PROJ.map((p) => `<div class="dw"><div class="draw">${flow(p.flow, { fill: '#fff', stroke: '#0F2A4A', hi: '#1D4ED8', text: '#0F2A4A' })}</div><p>${p.text}</p><div class="strip"><div><div class="lab">Dwg</div><div class="v">${p.n}</div></div><div><div class="lab">Title</div><div class="v">${p.title}</div></div><div><div class="lab">Spec</div><div style="font-size:12.5px">${p.facts[0][1]}</div></div></div></div>`).join('')}</div>
<div class="sheet"><b>Sheet 4</b>Bill of materials · stack</div>
<div class="boms">${[STACK.slice(0, 9), STACK.slice(9)].map((part, j) => `<table><tr><th>Item</th><th></th><th>Part</th><th>Used for</th></tr>${part.map(([k, n, d, fb], i) => `<tr><td class="n">${String(j * 9 + i + 1).padStart(2, '0')}</td><td class="i">${ic(k, fb, 16)}</td><td>${n}</td><td class="u">${d}</td></tr>`).join('')}</table>`).join('')}</div>
</div>`));

// ── 3 · Magazine feature ───────────────────────────────────────────────
// Notebook's editorial voice pushed to print: masthead, display headline, drop cap, pull-quote stats, numbered feature spreads.
out.push(page('Blend 3 · Magazine', `
body{background:#121110;color:#E9E2D2;font:16px/1.65 Inter}.w{max-width:1200px;margin:0 auto;padding:0 48px 80px}
.mast{display:flex;justify-content:space-between;font:11.5px 'JetBrains Mono';letter-spacing:.14em;text-transform:uppercase;color:#A39A88;padding:12px 0;border-top:4px solid #E9E2D2;border-bottom:1px solid #3A3631;margin-top:28px}
.display{font:400 86px/.98 Fraunces;letter-spacing:-.04em;color:#F6F0E2;margin:40px 0 0;max-width:1080px}.display em{color:#F5B83D}
.cols3{display:grid;grid-template-columns:1.1fr .9fr 1.2fr;gap:44px;border-top:1px solid #3A3631;padding-top:28px;margin-top:40px}
.drop{color:#C9C1B0}.drop:first-letter{float:left;font:400 66px/.82 Fraunces;color:#F5B83D;margin:6px 10px 0 0}
.k{font:11px 'JetBrains Mono';letter-spacing:.12em;text-transform:uppercase;color:#A39A88}
.pull{font:400 50px/1 Fraunces;color:#F6F0E2;margin-top:8px}.pull+.k{margin-top:6px;display:block}.pullwrap{border-left:3px solid #F5B83D;padding-left:20px}.pullwrap+.pullwrap{margin-top:26px}
.li{display:flex;gap:12px;align-items:baseline;padding:9px 0;font-size:15px}.li .lead{flex:1;border-bottom:1px dotted #5A544B}.li .y{font:12px 'JetBrains Mono';color:#A39A88;width:96px;flex-shrink:0;white-space:nowrap}.li>span:nth-child(2){white-space:nowrap}.li .o{color:#A39A88;font-size:14px}
.btns{display:flex;gap:10px;margin-top:22px}.btn{font:500 13.5px Inter;padding:10px 16px;border:1px solid #E9E2D2}.btn.p{background:#F5B83D;color:#121110;border-color:#F5B83D}
.sh{font:400 15px 'JetBrains Mono';letter-spacing:.16em;text-transform:uppercase;color:#A39A88;margin:64px 0 0;padding-bottom:10px;border-bottom:1px solid #3A3631}
.feature{display:grid;grid-template-columns:200px 1fr;gap:40px;padding:40px 0;border-bottom:1px solid #3A3631}
.num{font:400 160px/.8 Fraunces;color:transparent;-webkit-text-stroke:1.5px var(--c)}
.feature h3{font:400 46px/1.05 Fraunces;color:#F6F0E2}.feature .dek{font:italic 400 21px/1.4 Fraunces;color:#C9C1B0;margin-top:10px;max-width:760px}
.fig{margin-top:22px;border:1px solid #3A3631;padding:22px 24px;color:#C9C1B0;display:grid;grid-template-columns:1fr 300px;gap:32px;align-items:center}
.facts div{display:grid;grid-template-columns:84px 1fr;font-size:13px;padding:6px 0;border-bottom:1px solid #2A2724}.facts span:first-child{font:10.5px 'JetBrains Mono';letter-spacing:.1em;text-transform:uppercase;color:#7D7567}
.strip{display:flex;flex-wrap:wrap;gap:18px 30px;padding:24px 0}.strip span{display:flex;align-items:center;gap:9px;font-size:14px}.ic{width:30px;height:30px;background:#F1EBDD;display:grid;place-items:center}`,
`<div class="w"><div class="mast"><span>H Shri Harsha</span><span>Backend &amp; platform engineering · Bangalore</span><span>Issue 2026</span></div>
<h1 class="display">${H1}</h1>
<div class="cols3"><div><p class="drop">${INTRO}</p><div class="btns"><span class="btn p">Download résumé</span><span class="btn">GitHub ↗</span><span class="btn">Email</span></div></div>
<div><div class="pullwrap"><div class="pull">2 days → 2 hours</div><span class="k">release execution, after the data flow I built</span></div><div class="pullwrap"><div class="pull">10,000+</div><span class="k">events a day through AWS SQS</span></div></div>
<div><div class="k">In this issue</div>${EXP.map((e) => `<div class="li"><span class="y">${e.when}</span><span>${e.title.replace('Software Developer ', '').replace(', Computer Science', '')}</span><span class="lead"></span><span class="o">${e.org}</span></div>`).join('')}${PROJ.map((p) => `<div class="li"><span class="y">Project ${p.n}</span><span>${p.title}</span><span class="lead"></span></div>`).join('')}</div></div>
<div class="sh">Features</div>
${PROJ.slice(0, 2).map((p, i) => `<div class="feature"><div class="num" style="--c:${C[i * 2]}">${p.n}</div><div><h3>${p.title}</h3><p class="dek">${p.text}</p><div class="fig">${flow(p.flow, { stroke: '#6B645A', hi: '#F5B83D', fill: '#1A1917', text: '#E9E2D2' })}<div class="facts">${p.facts.map(([k, v]) => `<div><span>${k}</span><span>${v}</span></div>`).join('')}</div></div></div></div>`).join('')}
<div class="sh">The toolkit</div><div class="strip">${STACK.map(([k, n, , fb]) => `<span><span class="ic">${ic(k, fb, 17)}</span>${n}</span>`).join('')}</div>
</div>`));

// ── 4 · Editor workspace ───────────────────────────────────────────────
// The whole site is an IDE: file tree for navigation, the README tab renders Notebook prose, stack.json and a terminal running OpsSense sit beside it.
const J = (k) => `<span style="color:#7DD3FC">"${k}"</span>`, S = (v) => `<span style="color:#FCD34D">"${v}"</span>`;
out.push(page('Blend 4 · Editor', `
body{background:#07090C;color:#D6D3CE;font:15px/1.6 Inter;padding:28px}
.win{max-width:1384px;margin:0 auto;border:1px solid #262A31;border-radius:10px;overflow:hidden;background:#0F1217}
.chrome{height:38px;display:flex;align-items:center;gap:8px;padding:0 14px;background:#14181E;border-bottom:1px solid #262A31;font:12px 'JetBrains Mono';color:#8A919C}.chrome i{width:11px;height:11px;border-radius:50%;display:inline-block}.chrome span{margin:0 auto}
.ide{display:grid;grid-template-columns:220px 1fr 380px}
.tree{border-right:1px solid #262A31;padding:14px 0;font:12.5px/2.1 'JetBrains Mono';color:#8A919C}.tree .h{padding:0 14px 6px;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:#5B636F}
.tree div{padding-left:calc(14px + var(--d,0) * 14px)}.tree .on{background:#1B2230;color:#E6E3DD;box-shadow:inset 2px 0 #60A5FA}
.tabs{display:flex;border-bottom:1px solid #262A31;background:#12161B}.tab{padding:9px 16px;font:12px 'JetBrains Mono';color:#8A919C;border-right:1px solid #262A31}.tab.on{color:#fff;background:#0F1217;box-shadow:inset 0 2px #60A5FA}
.doc{padding:40px 52px 48px}.doc h1{font:400 48px/1.07 Fraunces;color:#F4F1EA;letter-spacing:-.02em}.doc h1 em{color:#60A5FA}.doc p{color:#B4B0A8;margin-top:16px;max-width:680px}
.doc h2{font:400 28px Fraunces;color:#F4F1EA;margin:38px 0 14px;border-bottom:1px solid #262A31;padding-bottom:8px}.doc h2:before{content:"## ";font:500 16px 'JetBrains Mono';color:#4B5360;vertical-align:middle}
.btns{display:flex;gap:10px;margin-top:22px}.btn{font:12.5px 'JetBrains Mono';padding:8px 14px;border:1px solid #333944;color:#E6E3DD}.btn.p{background:#60A5FA;color:#07090C;border-color:#60A5FA}
table{width:100%;border-collapse:collapse;font-size:14px}th{text-align:left;font:11px 'JetBrains Mono';color:#5B636F;text-transform:uppercase;letter-spacing:.08em;padding:8px 10px;border-bottom:1px solid #262A31}td{padding:10px;border-bottom:1px solid #1C2027;vertical-align:top;color:#B4B0A8}td b{color:#F4F1EA;font:600 15px Fraunces}td.m{font:12px 'JetBrains Mono';white-space:nowrap}
.cards{display:grid;grid-template-columns:1fr 1fr;border-left:1px solid #262A31;border-top:1px solid #262A31}.cd{padding:18px;border-right:1px solid #262A31;border-bottom:1px solid #262A31}.cd .t{display:flex;gap:10px;align-items:center}.n{display:inline-grid;place-items:center;width:24px;height:24px;background:var(--c);color:#07090C;font:700 10.5px 'JetBrains Mono'}.cd h3{font:600 18px Fraunces;color:#F4F1EA}.cd p{font-size:13.5px;margin-top:8px}.cd u{font:11px 'JetBrains Mono';color:#F5B83D;text-decoration:none;text-transform:uppercase;letter-spacing:.06em;display:block;margin-top:10px}
.side{border-left:1px solid #262A31;display:flex;flex-direction:column}.code{padding:14px 16px;font:12.5px/1.8 'JetBrains Mono';color:#8A919C;flex:1}.ln{display:inline-block;width:24px;color:#3D444F}
.term{border-top:1px solid #262A31;background:#0A0C10;padding:12px 16px 16px;font:12.5px/1.85 'JetBrains Mono';color:#B4B0A8}.term .h{font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:#5B636F;margin-bottom:6px}
.status{display:flex;gap:22px;padding:5px 14px;background:#1D4ED8;color:#fff;font:11.5px 'JetBrains Mono'}.status span:nth-child(4){margin-left:auto}`,
`<div class="win"><div class="chrome"><i style="background:#F87171"></i><i style="background:#FBBF24"></i><i style="background:#34D399"></i><span>shriharsha — README.md</span></div>
<div class="ide"><div class="tree"><div class="h">Explorer</div><div>▾ shriharsha/</div><div class="on" style="--d:1">README.md</div><div style="--d:1">▾ experience/</div><div style="--d:2">software-engineer.md</div><div style="--d:2">apprentice.md</div><div style="--d:1">▾ projects/</div>${PROJ.map((p) => `<div style="--d:2">${p.title.toLowerCase().split(' ')[0]}/</div>`).join('')}<div style="--d:1">▸ tools/</div><div style="--d:1">stack.json</div><div style="--d:1">resume.pdf</div><div style="--d:1">contact.md</div></div>
<div><div class="tabs"><span class="tab on">README.md</span><span class="tab">stack.json</span><span class="tab">opssense/case-study.md</span></div>
<div class="doc"><h1>${H1}</h1><p>${INTRO}</p><div class="btns"><span class="btn p">resume.pdf ↓</span><span class="btn">github ↗</span><span class="btn">email</span></div>
<h2>Experience</h2><table><tr><th>When</th><th>Role</th><th>What I built</th></tr>${EXP.map((e) => `<tr><td class="m">${e.when}</td><td><b>${e.title}</b><br><span style="font-size:13px">${e.org}</span></td><td>${e.text.split('. ')[0].replace(/\.$/, '')}.</td></tr>`).join('')}</table>
<h2>Projects</h2><div class="cards">${PROJ.map((p, i) => `<div class="cd"><div class="t"><span class="n" style="--c:${C[i]}">${p.n}</span><h3>${p.title}</h3></div><p>${p.text.split('. ')[0].replace(/\.$/, '')}.</p><u>${p.cta} ↗</u></div>`).join('')}</div></div></div>
<div class="side"><div class="tabs"><span class="tab on">stack.json</span></div><div class="code">${[
  '{', `  ${J('languages')}: [${S('Python')}, ${S('TypeScript')}, ${S('C++')}],`, `  ${J('backend')}: [${S('FastAPI')}, ${S('GraphQL')},`, `    ${S('Kafka')}, ${S('Redis')}],`, `  ${J('data')}: [${S('PostgreSQL')}, ${S('Neo4j')}],`, `  ${J('cloud')}: [${S('AWS SQS')}, ${S('Lambda')}, ${S('EKS')}],`, `  ${J('infra')}: [${S('Docker')}, ${S('Kubernetes')},`, `    ${S('Terraform')}, ${S('Jenkins')}],`, `  ${J('ml')}: [${S('PyTorch')}, ${S('ONNX Runtime')}],`, `  ${J('agents')}: [${S('MCP')}]`, '}',
].map((l, i) => `<div><span class="ln">${i + 1}</span>${l}</div>`).join('')}</div>
<div class="term"><div class="h">Terminal</div><div><span style="color:#34D399">~$</span> opssense diagnose checkout-7f9c</div><div>signal <span style="color:#F472B6">OOMKilled · exit 137</span></div><div>label&nbsp; <span style="color:#F5B83D">oom_killed</span> · resources</div><div>A raise memory to 1.5 × peak <span style="color:#60A5FA">(recommended)</span></div><div>B roll back · C escalate</div><div>approve? [A/b/c] <span style="background:#D6D3CE;color:#07090C">&nbsp;</span></div></div></div></div>
<div class="status"><span>● open to backend &amp; platform roles</span><span>Bangalore</span><span>IIIT Dharwad '26</span><span>LeetCode 758 · 1647</span><span>main ✓</span></div></div>`));

// ── 5 · Two-track spine ────────────────────────────────────────────────
// A centred Notebook hero, then one timeline spine: work on the left (grid timeline cards), projects on the right; stack grouped by job-to-be-done.
const GROUPS = [['Languages', ['Python', 'TypeScript', 'C++']], ['Backend', ['FastAPI', 'GraphQL', 'Kafka', 'Redis']], ['Data', ['PostgreSQL', 'Neo4j']], ['Cloud & infra', ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitLab CI/CD']], ['ML & agents', ['PyTorch', 'ONNX Runtime', 'MCP']]];
out.push(page('Blend 5 · Two-track spine', `
body{background:#FBFAF7;color:#27272A;font:15.5px/1.6 Inter}.w{max-width:1180px;margin:0 auto;padding:0 48px 80px}
nav{display:flex;justify-content:space-between;align-items:center;padding:24px 0;font-size:14px;color:#52525B}nav b{font:600 19px Fraunces;color:#0A0A0B}nav div{display:flex;gap:24px}
.hero{text-align:center;padding:70px 0 40px}.eb{font:12px 'JetBrains Mono';letter-spacing:.1em;text-transform:uppercase;color:#2563EB}
h1{font:400 58px/1.06 Fraunces;letter-spacing:-.03em;color:#0A0A0B;max-width:920px;margin:16px auto 20px}h1 em{color:#2563EB}.hero p{max-width:680px;margin:0 auto;color:#52525B;font-size:17px}
.btns{display:flex;gap:10px;justify-content:center;margin-top:26px}.btn{font:500 14px Inter;padding:11px 18px;border:1px solid #D4D4D8;background:#fff}.btn.p{background:#18181B;color:#fff;border-color:#18181B}
.stats{display:flex;justify-content:center;margin-top:40px}.st{padding:0 34px;text-align:center}.st+.st{border-left:1px solid #E4E1DA}.st b{font:400 32px Fraunces;display:block;color:#0A0A0B}.st span{font-size:12.5px;color:#71717A}
.heads{display:grid;grid-template-columns:1fr 90px 1fr;margin-top:72px;padding-bottom:14px;font:12px 'JetBrains Mono';letter-spacing:.12em;text-transform:uppercase;color:#71717A}.heads span:first-child{text-align:right}
.spine{position:relative;display:grid;grid-template-columns:1fr 90px 1fr;align-items:start}.spine:before{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;background:#E4E1DA;margin-left:-1px}
.col{display:flex;flex-direction:column;gap:22px}.L{grid-column:1}.R{grid-column:3}
.card{position:relative;border:1px solid #E4E1DA;border-top:3px solid var(--c);background:#fff;padding:20px 22px}
.L .card:after{content:attr(data-y);position:absolute;right:-71px;top:14px;background:#18181B;color:#fff;font:11px 'JetBrains Mono';padding:3px 7px}
.R .card:before{display:none;content:"";position:absolute;left:-51px;top:52px;width:10px;height:10px;border-radius:50%;background:var(--c);border:3px solid #FBFAF7}
.card .d{font:11px 'JetBrains Mono';letter-spacing:.08em;text-transform:uppercase;color:#71717A}.card h3{font:600 21px Fraunces;color:#0A0A0B;margin-top:4px}.card p{color:#52525B;font-size:14px;margin-top:6px}
.org{display:inline-block;font:700 10.5px 'JetBrains Mono';letter-spacing:.12em;background:#F5F0E6;padding:1px 7px;margin-top:6px}
.mini{display:flex;gap:6px;margin-top:12px}.mini span{width:28px;height:28px;display:grid;place-items:center;border:1px solid #EEEBE4;background:#FAF8F3}
.card u{display:inline-block;margin-top:10px;font:11.5px 'JetBrains Mono';text-decoration:none;text-transform:uppercase;letter-spacing:.06em;color:#B45309}
.h2{font:400 40px Fraunces;color:#0A0A0B;margin:80px 0 22px;text-align:center}
.groups{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}.grp{border:1px solid #E4E1DA;border-top:3px solid var(--c);background:#fff;padding:16px}.grp .d{font:11px 'JetBrains Mono';letter-spacing:.1em;text-transform:uppercase;color:#71717A;margin-bottom:10px}
.grp div{display:flex;align-items:center;gap:9px;font-size:13.5px;padding:5px 0}.grp .i{width:26px;height:26px;display:grid;place-items:center;background:#FAF8F3;border:1px solid #EEEBE4}`,
`<div class="w"><nav><b>H Shri Harsha</b><div><span>Work</span><span>Projects</span><span>Stack</span><span>Résumé ↓</span></div></nav>
<section class="hero"><div class="eb">Software Engineer · Boeing · Bangalore</div><h1>${H1}</h1><p>${INTRO}</p><div class="btns"><span class="btn p">Download résumé</span><span class="btn">GitHub ↗</span><span class="btn">Email</span></div>
<div class="stats">${[['10k+', 'events a day on SQS'], ['2d → 2h', 'release execution'], ['400+', 'users on a platform I built'], ['758', 'LeetCode solved']].map(([v, l]) => `<div class="st"><b>${v}</b><span>${l}</span></div>`).join('')}</div></section>
<div class="heads"><span>At work</span><span></span><span>On my own</span></div>
<div class="spine"><div class="col L">${EXP.map((e, i) => `<div class="card" data-y="${e.y}" style="--c:${C[i]}"><div class="d">${e.when}</div><div class="org">${e.org.toUpperCase()}</div><h3>${e.title}</h3><p>${e.text}</p><div class="mini">${e.stack.map((s) => `<span>${logo(s, 15)}</span>`).join('')}</div></div>`).join('')}</div>
<div class="col R">${PROJ.map((p, i) => `<div class="card" style="--c:${C[i]}"><div class="d">Project ${p.n}</div><h3>${p.title}</h3><p>${p.text}</p><div class="mini">${p.stack.map((s) => `<span>${logo(s, 15)}</span>`).join('')}</div><u>${p.cta} ↗</u></div>`).join('')}</div></div>
<h2 class="h2">The stack, by what it's for</h2><div class="groups">${GROUPS.map(([g, items], i) => `<div class="grp" style="--c:${C[i % 4]}"><div class="d">${g}</div>${items.map((n) => `<div><span class="i">${logo(n, 15)}</span>${n}</div>`).join('')}</div>`).join('')}</div>
</div>`));

out.forEach((h, i) => writeFileSync(new URL(`./blend-${i + 1}.html`, import.meta.url), h));
console.log('wrote', out.length, 'blends');
