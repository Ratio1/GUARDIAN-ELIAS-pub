---
sidebar_position: 1
description: GUARDIAN is a six-month Naeural SRL (Ratio1) project, running from July to December 2026, that builds a toolkit and benchmark for resource-aware operational AI on commodity edge and VPS infrastructure.
---

# What is GUARDIAN?

:::note
This page describes the project as planned. The [Deliverables](../project/deliverables.md#where-the-project-stands) page describes the work recorded by 5 December 2026.
:::

GUARDIAN — Green, User-guided, Auditable Resource-aware Deployment for
Industrial AI Networks — is a six-month project run by Naeural SRL
(Ratio1). It started on 1 July 2026 and runs to 31 December 2026, with
financial support from the ELIAS 2nd FSTP Open Call.

The project is building a reusable toolkit and benchmark for
**resource-aware operational AI** on commodity edge nodes and low-end
virtual private servers (VPS). It tests CPU-first, smaller-model
inference — including small language models (SLMs) — on individual
forecasts and recorded camera alerts. Each model gives a second opinion for
a person to consider.

The question is practical: can a selected operational workload run
usefully on modest CPU infrastructure close to the data, instead of
defaulting to centralized, GPU-heavy infrastructure? GUARDIAN sets out to
answer it by measurement rather than assumption. The proposal considered
edge nodes, rented virtual servers, local servers and a central or cloud
comparison. GUARDIAN's benchmark protocol specifies a workstation and a
Ratio1 Edge Node. The protocol records latency, memory use, data locality
and energy per request.

## Validation partners

GUARDIAN applies the same toolkit and benchmark in two operational
contexts, and the proposal names a validation partner for each:

- **Energy sector, with MONSSON as validation partner** — the primary
  validation route, in renewable-storage and virtual-power-plant
  monitoring: SLM-based second opinions on synthetic forecasts of
  electricity generation and of a battery's state of charge. See
  [Energy-Sector Advisory Monitoring](../use-cases/energy-monitoring.md).
- **Physical security, with Hyperfy (GOC)** — a bounded operations-center
  co-pilot demonstrator for false-alarm review: for each recorded camera
  alert, the app asks a small model to answer "genuine", "false alarm" or
  "cannot tell". See
  [Operations-Center Co-Pilot](../use-cases/operations-center-copilot.md).

Both scenarios are advisory-only: operators stay in control, with no live
asset control, automated enforcement, live dispatch or biometric
identification.

## Technology readiness

GUARDIAN starts at technology readiness level (TRL) 4: the underlying
Ratio1 components have been validated at component level. TRL 5 is the
target of the project, which it works toward by validating the
integrated toolkit and benchmark as a complete system in an industrially
relevant environment, through the MONSSON and Hyperfy scenarios.

See [Objectives](./objectives.md) for the five goals GUARDIAN is working
toward, and [Expected Outputs](./outputs.md) for what GUARDIAN plans to
deliver.
