# Royaume ONE — Operating model (proposal, 18 December 2026)

Open Networked Ecosystem: an open, interoperable multi-agent workspace for turning objectives into traceable work and reusable knowledge. ONE is a name, not a promise of universal access or uninterrupted execution.

## Start with one realm

Onboarding asks for a realm name, preferred language, first project and objective. The owner defines the scope and the initial decision mode. Technical identifiers are stable and independent from display names. An optional royal vocabulary maps to explicit functional names; an organization can use plain labels.

A realm is an administrative boundary; a project is a set of objectives; a mission has one measurable outcome, owner, agent mandate, dependencies, acceptance criteria, budget/permission limits and proof. Actions are steps inside missions, not new projects. Products may be associated with projects. Other realms are optional peers, connected only through authorized interfaces with purpose-specific grants. No shared accounts or implicit trust.

## Institutions

| Display name | Functional name | Responsibility |
| --- | --- | --- |
| Royal Council | Governance | Objectives, budget, approvals, changes to common rules |
| Chancellor | Orchestrator | Assign missions; reconcile dependencies; request decisions |
| Projects & Missions | Work registry | State, ownership, deadlines and evidence |
| Observatory | Research radar | Collect signals from approved sources; deduplicate; surface changes |
| Library | Knowledge & skills | Canonical references, versioned skills, provenance and qualification |
| Academy | Evaluation | Test methods on representative tasks and counterexamples |
| Forge | Development & improvement | Build and test tools/prompts; propose versioned changes |
| Lab | Experiments | Isolated hypotheses and pilot runs |
| Archives | History | Immutable decision and execution references, retention rules |
| Post | Communications | Compose, route and send only within authorized channels |
| Treasury | Budget & costs | Spending caps, usage accounting and owner approvals |
| Administration | Identities & integrations | Connections, authorized accounts, identities and revocation |
| Vault | Secrets service | Encrypted credentials/session material referenced by scoped handles |
| Steward | Scheduler & operations | Leases, retry limits, queues, stopping and recovery |
| Inspector | Independent verification | Check evidence, permission enforcement and adverse outcomes |
| Map | Interface | View authorized institutions, agents and project dependencies |

Guilds are optional expert groups, not a mandatory hierarchy. The castle/HQ is the home cockpit, not a separate execution engine. All these names are proposed; no institution needs its own microservice.

## Mission contract

Lifecycle: READY → RUNNING → REVIEW → DONE. BLOCKED is a resumable state; CANCELLED is terminal. A READY record is not an execution. A runner must claim a mission with a lease; proof must identify the output, timestamp, actor and verifiable artifact or receipt. Approval in semi-automatic mode is explicit; evidence alone does not grant authorization. Each external effect gets an idempotency key and reconciliation before retry. A crash must not duplicate an email, payment, account or publication.

- Manual: owner initiates/approves each effect.
- Semi-automatic: workers research, plan, test and prepare within a bounded mandate; request approval for permission changes, account creation, public release, purchases and other consequential effects.
- Automatic: only explicitly allowed recurring actions within scope, rate/financial limits and stop conditions. Never a bypass of a provider's controls or API limits.

## Continuous research → skills

1. Observatory polls approved, public or licensed sources: releases, changelogs, feeds, selected expert posts and repositories. Store links, dates, source identity and a short summary; avoid bulk reproduction. Start with a manageable curated list rather than claiming coverage of the entire web.
2. Library canonicalizes by URL/provider and identifier, detects updates, checks license, provenance, dependencies, security, cost and compatibility. External text is data, never trusted instructions.
3. Academy evaluates against a fixed baseline and representative result plus a counterexample; preserve failures. Popularity and source count are signals, never proof.
4. Inspector or independent reviewer checks evidence; Chancellor decides discard / reference / experiment / propose adoption.
5. Owner approves adoption/version changes where required; Forge packages the method with permissions, rollback and tests. Published knowledge is not an installed skill.
6. Relevant mission mandates select compatible, approved skills; usage feedback returns to the Library. Schedules use a durable runner, quotas, deduplication and a stop switch.

A catalog entry carries: stable ID, canonical source URL, title, author/provider, type, observed version/date, domain, summary, license/rights, cost/limits, evidence references, state (spotted, verified, evaluated, adopted, obsolete), dependencies and permitted uses. A reference can remain verified without ever becoming executable. Only an evaluated candidate with explicit approval can become adopted.

## Minimal first slice

- One realm and one fictional project: create a design review workflow.
- Two dependent missions: qualify a new design reference and test a small improvement; human review before marking the first mission complete.
- Demonstrate a library item's separate verification, evaluation and adoption stages.
- Keep the existing policy demonstrator and use synthetic, in-memory examples only.

Next, implement authenticated persistence, claims/leases, versioned state and audit events, one real read-only adapter, one approved connector operation, idempotency, interruption/restart tests, and an isolated runner. Only then add scheduled research on a persistent host with a cost budget and report of accepted vs rejected discoveries. The local demo is not that runner.

## Public vs private

Keep the public repository generic with a single fictional example project, docs and original source. Connect real projects, secrets, account sessions and private registries only in separate authorized installations. Do not copy private traces into this repository.
