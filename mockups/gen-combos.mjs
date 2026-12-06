// Generates mockups/combo-{1..5}.html: five blends of the light Notebook design and the dark grid design.
import * as si from 'simple-icons';
import { writeFileSync } from 'node:fs';

const FONTS = `<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">`;
const C = ['#60A5FA', '#2DD4BF', '#F5B83D', '#F472B6'];
const STACK = [['siPython','Python','FastAPI · pytest'],['siTypescript','TypeScript','Node.js · React'],['siCplusplus','C++','Systems · DSA'],['siFastapi','FastAPI','REST · async'],['siGraphql','GraphQL','Typed APIs'],[null,'AWS','SQS · Lambda · EKS','aws'],['siApachekafka','Kafka','Events'],['siRedis','Redis','Caching · job state'],['siPostgresql','PostgreSQL','pgvector'],['siNeo4j','Neo4j','Graph traversal'],['siDocker','Docker','Containers'],['siKubernetes','Kubernetes','EKS · Helm'],['siTerraform','Terraform','IaC'],['siJenkins','Jenkins','CI/CD'],['siGitlab','GitLab CI/CD','Pipelines'],['siPytorch','PyTorch','From scratch'],['siOnnx','ONNX','int8 inference'],[null,'MCP','Agent tools','MCP']];
const ic = (k, fb) => { const x = k && si[k]; return x ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="#${x.hex === '000000' ? '18181B' : x.hex}"><path d="${x.path}"/></svg>` : `<span style="font:700 9px 'JetBrains Mono';color:#0A0A0B">${fb}</span>`; };

const P = {
  eyebrow: `Software Engineer · Boeing · Bangalore`,
  h1: `I build backend systems end to end, <em>and the tools that make them easier to run.</em>`,
  sub: `At Boeing I build event-driven services and data pipelines on AWS. Outside work I learn by building from first principles: an AI that diagnoses Kubernetes incidents, trained from scratch.`,
};
const stats = [['10k+','events a day on SQS'],['2d → 2h','release execution time'],['400+','users on a platform I built'],['758','LeetCode solved · 1647']];

const parts = {
  nav: (cls = '') => `<nav class="nav ${cls}"><b class="logo">H Shri Harsha</b><div class="links"><span>Experience</span><span>Projects</span><span>Tools</span><span>Résumé ↓</span><span class="k">⌘K</span></div></nav>`,
  heroText: () => `<div class="eyebrow">${P.eyebrow}</div><h1>${P.h1}</h1><p class="sub">${P.sub}</p>
    <div class="meta"><span class="dot"></span>Open to backend &amp; platform roles · IIIT Dharwad '26</div>
    <div class="btns"><span class="btn p">Download résumé</span><span class="btn">GitHub ↗</span><span class="btn">Email</span></div>`,
  console: () => `<div class="console"><div class="cbar"><span>OpsSense · incident console</span><b>● example</b></div><div class="cbody">
    <div><i>pod</i> <u>checkout-7f9c</u> · ns demo</div><div><i>signal</i> <s>OOMKilled · exit 137</s></div><div><i>label</i> <em>oom_killed</em> · resources</div>
    <div class="o t">A · raise memory to 1.5 × peak <span class="ap">Approve</span></div><div class="o">B · roll back to previous revision</div><div class="o">C · do nothing and escalate</div>
    <div class="ok">✓ verify in 120 s · auto-rollback</div></div></div>`,
  stats: () => `<div class="stats">${stats.map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join('')}</div>`,
  grid: (cols = 6, n = 18) => `<div class="grid" style="grid-template-columns:repeat(${cols},1fr)">${STACK.slice(0, n).map(([k, name, d, fb], i) => `<div class="tile" style="--c:${C[Math.floor(i / cols) % 4]}"><div class="ic">${ic(k, fb)}</div><b>${name}</b><span>${d}</span></div>`).join('')}</div>`,
  chipsRow: () => `<div class="logochips">${STACK.map(([k, name, , fb]) => `<span class="lc"><span class="ic sm">${ic(k, fb)}</span>${name}</span>`).join('')}</div>`,
  timeline: () => `<div class="tl">
    <div class="job" style="--c:${C[0]}"><div class="sq">{}</div><div class="l"><div class="d">2026 · now</div><div class="org">BOEING</div><h3>Software Engineer I</h3></div><ul><li>Event-driven backend: 10,000+ events a day on AWS SQS, transactional outbox, idempotent consumers, DLQs.</li><li>First end-to-end data flow; release execution from 2 days to under 2 hours.</li><li>Quality platform with 400+ users; review latency down 35%.</li></ul></div>
    <div class="job" style="--c:${C[1]}"><div class="sq">⌘</div><div class="l"><div class="d">2025 · 2026</div><div class="org">BOEING</div><h3>Software Developer Apprentice</h3></div><ul><li><b>CI/CD pipeline analytics dashboard</b>: GitLab GraphQL/REST ETL, React + FastAPI, Redis job state.</li><li><b>Simulation data-flow explorer</b>: 2M+-variable datasets server-side, Neo4j graph, React Flow explorer.</li></ul></div></div>`,
  simpleExp: () => `<div class="row"><div class="when">2026 — now</div><div><h3>Software Engineer I · Boeing</h3><p>Event-driven backend on AWS SQS: 10,000+ events a day, transactional outbox, idempotent consumers, DLQs. Release execution from 2 days to under 2 hours.</p></div></div>
    <div class="row"><div class="when">2025 — 2026</div><div><h3>Software Developer Apprentice · Boeing</h3><p><b>CI/CD pipeline analytics dashboard</b> and <b>Simulation data-flow explorer</b>: GitLab GraphQL ETL, Redis job state, Neo4j graph, React Flow.</p></div></div>`,
  cards: () => `<div class="sys">
    <div class="sc" style="--c:${C[0]}"><div class="t"><span class="n">01</span><h3>OpsSense</h3></div><p>A transformer I trained from scratch diagnoses Kubernetes incidents; repairs run only after human approval, with rollback.</p><div class="kv"><div><span>Model</span><span>6M-param GPT · BPE · ONNX int8</span></div><div><span>Platform</span><span>EKS · pgvector · Terraform</span></div></div><a>Case study ↗</a></div>
    <div class="sc" style="--c:${C[1]}"><div class="t"><span class="n">02</span><h3>MLera</h3></div><p>No-code ML platform on fault-tolerant AWS with SQS-buffered writes. Team project.</p><div class="kv"><div><span>Backend</span><span>FastAPI · Lambda · SQS</span></div><div><span>Data</span><span>RDS · Redis</span></div></div><a>GitHub ↗</a></div></div>`,
  diagCards: () => `<div class="dcards">
    <div class="dc"><div class="diag">${flow(['chaos', 'harness', 'model', 'approve'])}</div><div class="db"><span class="n" style="--c:${C[0]}">01</span><h3>OpsSense</h3><p>A transformer I trained from scratch diagnoses Kubernetes incidents; human-approved repairs with rollback.</p><div class="kv"><div><span>Model</span><span>6M-param GPT · ONNX int8</span></div></div><a>Read case study →</a></div></div>
    <div class="dc"><div class="diag">${flow(['ALB', 'FastAPI', 'SQS', 'Lambda→RDS'])}</div><div class="db"><span class="n" style="--c:${C[1]}">02</span><h3>MLera</h3><p>No-code ML platform on fault-tolerant AWS with SQS-buffered writes.</p><div class="kv"><div><span>Backend</span><span>FastAPI · Lambda · SQS</span></div></div><a>GitHub ↗</a></div></div></div>`,
};
function flow(labels) {
  const bw = 86, gap = 22; let s = `<svg width="${labels.length * (bw + gap)}" height="60" font-family="JetBrains Mono" font-size="10.5">`;
  labels.forEach((l, i) => { const x = i * (bw + gap); s += `<rect x="${x}" y="15" width="${bw}" height="30" rx="5" fill="var(--box)" stroke="${i === labels.length - 1 ? 'var(--accent)' : 'var(--boxline)'}"/><text x="${x + bw / 2}" y="34" text-anchor="middle" fill="var(--muted)">${l}</text>`; if (i) s += `<path d="M${x - gap} 30h${gap}" stroke="var(--boxline)"/>`; });
  return s + '</svg>';
}

const LIGHT = `--bg:#FAFAF7;--surface:#fff;--line:#E7E5E0;--text:#27272A;--strong:#0A0A0B;--muted:#52525B;--faint:#71717A;--accent:#2563EB;--amber:#B45309;--chip:#F1F0EC;--box:#fff;--boxline:#A1A1AA;--btn:#18181B;--btntext:#fff;`;
const DARK = `--bg:#0A0A0B;--surface:#0D0D0F;--line:#26262A;--text:#E7E5E4;--strong:#fff;--muted:#A8A29E;--faint:#78716C;--accent:#60A5FA;--amber:#F5B83D;--chip:#1A1A1D;--box:#18181B;--boxline:#52525B;--btn:#F5F0E6;--btntext:#0A0A0B;`;

const BASE = `*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--text);font:15px/1.6 Inter,sans-serif}
.w{max-width:1160px;margin:0 auto;padding:0 40px}
.nav{display:flex;justify-content:space-between;align-items:center;padding:22px 0;border-bottom:1px solid var(--line)}
.logo{font:600 19px Fraunces;color:var(--strong)}
.links{display:flex;gap:24px;font-size:13.5px;color:var(--muted);align-items:center}
.k{font:11px 'JetBrains Mono';border:1px solid var(--line);padding:2px 7px}
.eyebrow{font:12px 'JetBrains Mono';letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
h1{font:400 54px/1.07 Fraunces;letter-spacing:-.03em;color:var(--strong);margin-top:16px}
h1 em{color:var(--accent)}
.sub{color:var(--muted);font-size:17.5px;margin-top:20px;max-width:620px}
.meta{margin-top:18px;font-size:13.5px;color:var(--muted)}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#22C55E;margin-right:7px}
.btns{display:flex;gap:10px;margin-top:26px}
.btn{font:500 13.5px Inter;padding:11px 18px;border:1px solid var(--line);color:var(--strong);background:var(--surface)}
.btn.p{background:var(--btn);color:var(--btntext);border-color:var(--btn)}
.console{border:1px solid var(--line);background:var(--surface);font-family:'JetBrains Mono'}
.cbar{display:flex;justify-content:space-between;padding:10px 14px;border-bottom:1px solid var(--line);font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--faint)}
.cbar b{color:#14B8A6;font-weight:500}
.cbody{padding:14px;font-size:12.5px;line-height:1.9;color:var(--muted)}
.cbody i{font-style:normal;color:var(--faint);display:inline-block;width:56px}.cbody u{text-decoration:none;color:var(--strong)}.cbody s{text-decoration:none;color:#EC4899}.cbody em{font-style:normal;color:var(--amber)}
.o{border:1px solid var(--line);padding:7px 10px;margin:7px 0;display:flex;justify-content:space-between;color:var(--text)}.o.t{border-color:var(--accent)}
.ap{background:var(--accent);color:#fff;padding:1px 9px;font-weight:700}.ok{color:#14B8A6;margin-top:4px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.stat{padding:24px 0}.stat+.stat{padding-left:24px;border-left:1px solid var(--line)}
.stat b{font:400 34px Fraunces;color:var(--strong);display:block}.stat span{font-size:12.5px;color:var(--faint)}
.h2{font:400 44px/1.1 Fraunces;letter-spacing:-.02em;color:var(--strong);margin:72px 0 26px}
.kicker{font:12px 'JetBrains Mono';text-transform:uppercase;letter-spacing:.1em;color:var(--faint);margin:64px 0 22px;display:flex;align-items:center;gap:14px}.kicker:after{content:"";flex:1;height:1px;background:var(--line)}
.grid{display:grid;border-left:1px solid var(--line)}
.tile{border-top:3px solid var(--c);border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:14px 12px 16px;background:var(--surface)}
.ic{width:32px;height:32px;background:#F5F0E6;display:grid;place-items:center;margin-bottom:10px;border:1px solid #E7E5E0}.ic.sm{width:22px;height:22px;margin:0 8px 0 0;display:inline-grid;vertical-align:middle}.ic.sm svg{width:13px;height:13px}
.tile b{display:block;font-size:13px;color:var(--strong)}.tile span{font-size:11.5px;color:var(--faint)}
.logochips{display:flex;flex-wrap:wrap;gap:8px}.lc{display:inline-flex;align-items:center;border:1px solid var(--line);background:var(--surface);padding:5px 12px 5px 6px;font-size:13px;color:var(--text)}
.tl{position:relative;padding-left:60px}.tl:before{content:"";position:absolute;left:18px;top:18px;bottom:18px;width:1px;background:var(--line)}
.job{position:relative;border:1px solid var(--line);border-top:3px solid var(--c);display:grid;grid-template-columns:270px 1fr;gap:30px;padding:22px 24px;margin-bottom:18px;background:var(--surface)}
.sq{position:absolute;left:-60px;top:-3px;width:36px;height:36px;background:var(--c);display:grid;place-items:center;color:#0A0A0B;font:700 12px 'JetBrains Mono'}
.d{font:11px 'JetBrains Mono';letter-spacing:.08em;text-transform:uppercase;color:var(--faint)}
.org{display:inline-block;margin-top:10px;font:700 11px 'JetBrains Mono';letter-spacing:.12em;background:#F5F0E6;color:#0A0A0B;padding:2px 8px;border:1px solid #E7E5E0}
.job h3{font:600 19px Fraunces;color:var(--strong);margin-top:8px}
.job ul{list-style:none;font-size:14px;color:var(--text)}.job li{padding-left:16px;position:relative;margin:5px 0}.job li:before{content:"";position:absolute;left:0;top:8px;width:6px;height:6px;border:1px solid var(--c);border-radius:50%}
.row{display:grid;grid-template-columns:180px 1fr;gap:30px;padding:20px 0;border-bottom:1px solid var(--line)}.when{font:12.5px 'JetBrains Mono';color:var(--faint);padding-top:4px}
.row h3{font:600 21px Fraunces;color:var(--strong)}.row p{color:var(--muted);margin-top:4px}
.sys{display:grid;grid-template-columns:1fr 1fr;border-left:1px solid var(--line);border-top:1px solid var(--line)}
.sc{padding:24px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);background:var(--surface)}
.t{display:flex;align-items:center;gap:12px}.n{display:inline-grid;place-items:center;width:28px;height:28px;background:var(--c);color:#0A0A0B;font:700 11px 'JetBrains Mono'}
.sc h3,.dc h3{font:600 21px Fraunces;color:var(--strong)}.sc p,.dc p{color:var(--muted);margin-top:10px;font-size:14px}
.kv{margin-top:14px;border-top:1px solid var(--line)}.kv div{display:grid;grid-template-columns:90px 1fr;padding:7px 0;border-bottom:1px solid var(--line);font-size:12.5px;color:var(--text)}
.kv div span:first-child{font:10.5px 'JetBrains Mono';text-transform:uppercase;letter-spacing:.08em;color:var(--faint)}
.sc a,.dc a{display:inline-block;margin-top:12px;font:12px 'JetBrains Mono';text-transform:uppercase;letter-spacing:.06em;color:var(--amber)}
.dcards{display:grid;grid-template-columns:1fr 1fr;gap:24px}.dc{border:1px solid var(--line);background:var(--surface);border-radius:14px;overflow:hidden}
.diag{height:120px;display:grid;place-items:center;background:var(--bg);border-bottom:1px solid var(--line)}.db{padding:22px}.db .n{margin-bottom:10px}
`;

const page = (title, vars, extraCss, body) => `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title>${FONTS}<style>:root{${vars}}${BASE}${extraCss}</style></head><body>${body}</body></html>`;

const v = [];
// 1 · Light Notebook with grid components: editorial, light, but logo grid, timeline, numbered cards and console.
v.push(page('Combo 1 · Light grid', LIGHT, `.hero{display:grid;grid-template-columns:1.2fr .8fr;gap:48px;padding:72px 0 56px;align-items:center}`,
  `<div class="w">${parts.nav()}<section class="hero"><div>${parts.heroText()}</div>${parts.console()}</section>${parts.stats()}
  <h2 class="h2">Technology stack</h2>${parts.grid()}<h2 class="h2">Experience</h2>${parts.timeline()}<h2 class="h2">Things I have built</h2>${parts.cards()}</div>`));

// 2 · Dark hero band, light body: first impression is the dark console, the reading is light.
v.push(page('Combo 2 · Dark hero, light body', LIGHT, `.band{${DARK}background:var(--bg);color:var(--text)}.band .nav{border-color:var(--line)}
.hero{display:grid;grid-template-columns:1.2fr .8fr;gap:48px;padding:72px 0 64px;align-items:center}.band .stats{border-bottom:0}`,
  `<div class="band"><div class="w">${parts.nav()}<section class="hero"><div>${parts.heroText()}</div>${parts.console()}</section>${parts.stats()}</div></div>
  <div class="w"><div class="kicker">Experience</div>${parts.simpleExp()}<div class="kicker">Technology stack</div>${parts.grid()}<div class="kicker">Selected projects</div>${parts.diagCards()}</div>`));

// 3 · Light editorial with dark spotlight bands: alternating light reading sections and dark showcase sections.
v.push(page('Combo 3 · Alternating bands', LIGHT, `.dark{${DARK}background:var(--bg);color:var(--text);padding:8px 0 64px}
.hero{padding:80px 0 56px;max-width:860px}.dark .h2{margin-top:64px}`,
  `<div class="w">${parts.nav()}<section class="hero">${parts.heroText()}</section>${parts.stats()}<div class="kicker">Experience</div>${parts.simpleExp()}</div>
  <div class="dark" style="margin-top:64px"><div class="w"><h2 class="h2">Technology stack</h2>${parts.grid()}<h2 class="h2">Featured: OpsSense</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:start">${parts.console()}<div><p style="color:var(--muted);font-size:17px">A 6M-parameter transformer I trained from scratch reads the evidence, a read-only harness proposes repairs, and nothing changes until a human approves.</p><div class="kv"><div><span>Model</span><span>own BPE tokenizer · ONNX int8</span></div><div><span>Platform</span><span>EKS · RDS + pgvector · Terraform</span></div><div><span>Controls</span><span>approvals · auto-rollback</span></div></div></div></div></div></div>
  <div class="w"><div class="kicker">More projects</div>${parts.diagCards()}</div>`));

// 4 · Dark Notebook: the original single-column editorial rhythm, in dark, with grid details kept small.
v.push(page('Combo 4 · Dark notebook', DARK, `.hero{padding:88px 0 56px;max-width:880px}.hero h1{font-size:58px}`,
  `<div class="w">${parts.nav()}<section class="hero">${parts.heroText()}</section>${parts.stats()}
  <div class="kicker">Experience</div>${parts.simpleExp()}<div class="kicker">Stack</div>${parts.chipsRow()}<div class="kicker">Selected projects</div>${parts.diagCards()}
  <div class="kicker">OpsSense in one screen</div><div style="max-width:640px">${parts.console()}</div></div>`));

// 5 · Sidebar notebook: sticky light sidebar with name and nav, dark content column with grid components.
v.push(page('Combo 5 · Sidebar', DARK, `.layout{display:grid;grid-template-columns:360px 1fr;min-height:100vh}
.side{${LIGHT}background:var(--bg);color:var(--text);padding:48px 36px;border-right:1px solid var(--line)}
.side h1{font-size:40px}.side .btns{flex-wrap:wrap}.side .nav2{margin-top:36px;display:grid;gap:10px;font:12px 'JetBrains Mono';text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}
.side .nav2 span:first-child{color:var(--accent)}.main{padding:48px 48px 80px}.main .h2:first-child{margin-top:0}.main .stats{margin-bottom:8px}`,
  `<div class="layout"><aside class="side"><b class="logo">H Shri Harsha</b><div style="margin-top:40px">${parts.heroText()}</div><div class="nav2"><span>— Overview</span><span>Experience</span><span>Projects</span><span>Tools</span><span>Résumé ↓</span></div></aside>
  <main class="main">${parts.console()}<div style="height:28px"></div>${parts.stats()}<h2 class="h2">Experience</h2>${parts.timeline()}<h2 class="h2">Technology stack</h2>${parts.grid(6, 12)}<h2 class="h2">Things I have built</h2>${parts.cards()}</main></div>`));


// 6 · Bento: Notebook type and light page, but the top of the page is a bento of light and dark tiles.
v.push(page('Combo 6 · Bento', LIGHT, `.bento{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:minmax(150px,auto);gap:14px;margin-top:28px}
.bt{border:1px solid var(--line);background:var(--surface);padding:22px}.bt.dk{${DARK}background:var(--bg);color:var(--text);border-color:var(--line)}
.hero2{grid-column:span 2;grid-row:span 2}.hero2 h1{font-size:42px}.cons{grid-column:span 2;grid-row:span 2;padding:0;border:0}.cons .console{height:100%}
.bt .lab{font:11px 'JetBrains Mono';text-transform:uppercase;letter-spacing:.08em;color:var(--faint)}.bt .big{font:400 40px Fraunces;color:var(--strong);margin-top:10px}.bt .s{font-size:13px;color:var(--faint)}
.wide{grid-column:span 2}.bt h3{font:600 22px Fraunces;color:var(--strong);margin-top:8px}.bt p{color:var(--muted);font-size:14px;margin-top:6px}`,
  `<div class="w">${parts.nav()}<div class="bento">
  <div class="bt hero2">${parts.heroText()}</div>
  <div class="bt cons dk">${parts.console()}</div>
  <div class="bt dk"><div class="lab">Throughput</div><div class="big">10k+</div><div class="s">events a day on SQS</div></div>
  <div class="bt"><div class="lab">Release time</div><div class="big">2d → 2h</div><div class="s">end-to-end data flow</div></div>
  <div class="bt"><div class="lab">Users</div><div class="big">400+</div><div class="s">on a platform I built</div></div>
  <div class="bt dk"><div class="lab">LeetCode</div><div class="big">758</div><div class="s">1647 rating · top 19%</div></div>
  <div class="bt wide"><div class="lab">Experience</div><h3>Software Engineer I · Boeing</h3><p>Event-driven backend on AWS SQS with outbox, idempotency and DLQs.</p><h3 style="font-size:18px;margin-top:14px">Software Developer Apprentice · Boeing</h3><p>CI/CD analytics dashboard · Simulation data-flow explorer.</p></div>
  <div class="bt wide dk"><div class="lab">Flagship project</div><h3>OpsSense</h3><p>A transformer I trained from scratch diagnoses Kubernetes incidents; human-approved repairs with rollback.</p><div class="kv"><div><span>Platform</span><span>EKS · pgvector · Terraform</span></div></div></div>
  </div><h2 class="h2">Technology stack</h2>${parts.grid()}</div>`));

// 7 · Dark islands: a light Notebook page where every "system" component (console, stack, project cards) is a dark panel.
v.push(page('Combo 7 · Dark islands', LIGHT, `.isl{${DARK}background:var(--bg);color:var(--text)}
.hero{display:grid;grid-template-columns:1.2fr .8fr;gap:48px;padding:72px 0 56px;align-items:center}.isl .grid{border-left-color:var(--line)}
.islwrap{padding:26px;border-radius:0}`,
  `<div class="w">${parts.nav()}<section class="hero"><div>${parts.heroText()}</div><div class="isl">${parts.console()}</div></section>${parts.stats()}
  <div class="kicker">Experience</div>${parts.simpleExp()}
  <div class="kicker">Technology stack</div><div class="isl islwrap">${parts.grid()}</div>
  <div class="kicker">Things I have built</div><div class="isl islwrap">${parts.cards()}</div></div>`));

// 8 · Inverse: a dark page with cream "paper" cards, so the Notebook lives inside cards on a dark desk.
v.push(page('Combo 8 · Paper on dark', DARK, `.paper{${LIGHT}background:#F5F0E6;color:var(--text);--surface:#F5F0E6;--line:#DDD6C8}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:28px;padding:56px 0 40px;align-items:stretch}.hero .paper{padding:36px}
.hero .paper h1{font-size:44px}.sheet{padding:30px 34px;margin-top:22px}.sheet .row{border-color:#DDD6C8}.sheet .row:last-child{border-bottom:0}
.tabs{display:flex;gap:0;margin-top:64px}.tab{font:12px 'JetBrains Mono';text-transform:uppercase;letter-spacing:.08em;padding:10px 18px;border:1px solid var(--line);border-bottom:0;color:var(--muted)}.tab.on{background:#F5F0E6;color:#0A0A0B;border-color:#F5F0E6}
.paper .sys,.paper .sc{background:#F5F0E6}`,
  `<div class="w">${parts.nav()}<section class="hero"><div class="paper">${parts.heroText()}</div>${parts.console()}</section>${parts.stats()}
  <div class="tabs"><span class="tab on">Experience</span><span class="tab">Stack</span><span class="tab">Projects</span></div>
  <div class="paper sheet" style="margin-top:0">${parts.simpleExp()}</div>
  <h2 class="h2">Technology stack</h2>${parts.grid()}<h2 class="h2">Things I have built</h2><div class="paper">${parts.cards()}</div></div>`));

v.forEach((html, i) => writeFileSync(new URL(`./combo-${i + 1}.html`, import.meta.url), html));
console.log('wrote', v.length, 'combos');
