---
title: "OpsSense"
summary: "A self-trained AI that diagnoses Kubernetes incidents, proposes repairs, and applies only the one a human approves, with automatic rollback."
role: "Solo project"
featured: true
stack: ["Python", "PyTorch", "ONNX Runtime", "FastAPI", "Kubernetes (EKS, kind)", "Helm", "PostgreSQL 16 + pgvector (RDS)", "Terraform", "Ansible", "Jenkins", "AWS (VPC, EKS, ECR, RDS, S3, IAM)"]
links: { github: "https://github.com/Harsha-03-Shri/OpsSense" }
---

## TL;DR

I break a Kubernetes cluster on purpose in about 45 different ways (out-of-memory kills, crash loops, DNS
failures, dropped traffic, taints, disruption budgets…). A **6M-parameter transformer I trained from scratch**
reads the evidence and names the fault. An agent harness gathers more evidence with read-only tools, retrieves
the matching runbook from **pgvector**, and proposes ranked repairs with dry-run diffs. I approve one in a
console, and a separate **remediator** applies it, verifies the workload is healthy, and **rolls back** if not.
It all runs on **AWS EKS**, provisioned by **Terraform** and deployed by **Jenkins** on every push.

| Metric | Target | Result |
|---|---|---|
| Fault types reproduced | ~45 labels in 9 categories | *in progress* |
| Classification, held-out runs | macro-F1 ≥ 0.85 | *in progress* |
| Generalisation, train on kind → test on EKS | beat a rule baseline | *in progress* |
| Fault → incident row | < 30 s | *in progress* |
| Approved repair → workload Running | < 2 min | *in progress* |
| Inference p50 / p99, int8 ONNX on CPU | measured at each step | *in progress* |

*Results are being measured and will be published here with the confusion matrix.*

## The problem

When a pod fails, an on-call engineer runs the same loop: `describe`, `get events`, read logs, guess the
cause, find the runbook, apply a fix, check it worked. Most failures are one of a few dozen known patterns.

**The naive fix**, letting an LLM read the logs and run `kubectl` itself, is dangerous: a model can be wrong,
a log line can contain an injected instruction, and an agent with write access can loop.

**Key idea:** separate *deciding*, *approving* and *acting* into three identities with different permissions,
and use Postgres as the only hand-off between them.

## Architecture

```mermaid
flowchart TB
  subgraph CI["Delivery"]
    direction LR
    GH["GitHub"] --> J["Jenkins"] --> ECR[("ECR")]
  end
  subgraph EKS["AWS EKS (Terraform)"]
    direction TB
    CH["chaos jobs"] -- faults --> APP["demo apps"]
    APP -- "logs + events" --> COL["collector · read-only"]
    COL --> H["harness · read-only"]
    H <-- "classify / embed" --> MS["model server"]
    REM["remediator · narrow write RBAC"] -- "patch / rollback" --> APP
    CON["approval console · no cluster access"]
  end
  H -- "incident + repair options" --> DB[("RDS Postgres + pgvector")]
  YOU(["engineer"]) -- "approves one option" --> CON
  CON -- approval --> DB
  DB -- "claims approved action" --> REM
  J -- "helm upgrade" --> EKS
```

**What to notice:** the model never touches the cluster or the database. The harness can only read the
cluster. The console holds no cluster credentials. Only the remediator can change anything, only in one
namespace, and only by claiming an action a human approved.

## 1. The model, trained from scratch

```mermaid
flowchart LR
  A["~45 fault scripts"] --> B["labelled evidence docs"]
  B --> N["normalizer<br/>names, IPs, hashes → placeholders"]
  L["Loghub public logs"] --> T
  N --> T["byte-level BPE tokenizer<br/>(written from scratch)"]
  T --> P["pretrain tiny GPT"]
  P --> F["fine-tune 2 heads<br/>category + label"]
  F --> X["ONNX + int8"]
  P -. perplexity .-> AN["anomaly score"]
  P -. hidden states .-> EM["embeddings for runbook search"]
```

- **Evidence documents, not raw logs:** every incident becomes the same compact text built from signals every
  cluster has (pod phase, container state, events, node conditions, log tail).
- **A normalizer** replaces pod/node names, IPs, UUIDs and digests with placeholders, so the model learns
  patterns, not my cluster.
- **Two heads:** a 9-way category head and a ~45-way label head. If the label is uncertain but the category is
  not, the report says "a scheduling problem" rather than guessing; below both thresholds it says `unknown`.
- **One network, three outputs:** label, anomaly score (perplexity) and embeddings.
- **Generalisation is measured:** trained on local kind runs, tested on EKS runs, and compared against a
  regex baseline on event reasons. The model earns its place on log-only and mixed cases.

| Choice | Value |
|---|---|
| Tokenizer | byte-level BPE, 4k vocab |
| Model | 6 layers, d_model 256, 4 heads, context 512, ~6M params |
| Fine-tuning | freeze lower layers, train heads + top 2 layers |
| Serving | FastAPI + ONNX Runtime, dynamic int8 quantization |

## 2. The harness

- Read-only **tool allowlist** (`describe_pod`, `get_events`, `get_logs`, `top_pod`, `get_netpol`).
- **Budgets:** at most 5 tool calls and 10 s per incident, so a loop cannot run away.
- **Deduplication:** incidents keyed on `(namespace, owner, label)` in a 10-minute window, stored with an upsert.
- **Traced:** every step is a row, so any decision can be replayed.

## 3. Repair with a human in the loop

```mermaid
stateDiagram-v2
  [*] --> proposed
  proposed --> approved: human chooses
  proposed --> rejected
  proposed --> expired: 15 min
  approved --> stale: target changed
  approved --> applying: remediator claims
  applying --> verifying
  verifying --> resolved: healthy in 120 s
  verifying --> rolled_back: unhealthy → previous spec restored
```

- **No free-form commands:** repairs come from a fixed catalogue keyed by label; log text and model output never
  become commands, so a hostile log line cannot inject an action.
- **Dry run first:** every option shows the server-side dry-run diff.
- **Optimistic concurrency:** the patch carries the target's `resourceVersion`; if anything changed, the API
  answers 409 and the action becomes `stale`.
- **Safe work claiming:** `SELECT … FOR UPDATE SKIP LOCKED`; a partial unique index allows one active action per
  workload.
- **Verify, then revert** within 120 s; at most 3 repairs per workload per hour, then escalation only.
- Anything that widens permissions or touches nodes, the control plane or secrets is **manual only**.

## 4. Infrastructure and delivery

- **Terraform** modules: bootstrap (state bucket + budget alarm), VPC, EKS, ECR, RDS.
- **Ansible** sets up the Jenkins host; **Jenkins** runs test → build → push to ECR → `helm upgrade`.
- **Helm** chart with per-component RBAC and NetworkPolicies.
- Cost guardrails: budget alarm first, `terraform destroy` after every session leaves nothing billable but state.

## What I learned

Each fault maps to a systems concept: OOM kills to cgroups and the OOM killer, CPU throttling to CFS quotas,
DNS failures to CoreDNS, timeouts versus connection refused to TCP. On the database side: partitioned tables,
upserts, B-tree versus vector indexes, `SKIP LOCKED` work queues.

## What's next

**OpsSense Cloud:** an in-cluster agent with a hosted, multi-tenant harness and model, so it works on any cluster.
