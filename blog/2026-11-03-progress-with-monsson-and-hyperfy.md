---
slug: guardian-progressing-with-monsson-and-hyperfy
title: GUARDIAN progresses with MONSSON and Hyperfy
description: GUARDIAN is progressing with both validation partners — SLM-based second-opinion agents for energy-sector operations with MONSSON, and efficient SLM deployment on CPU-first edge and VPS infrastructure in a physical-security co-pilot demonstrator with Hyperfy (GOC).
authors: [guardian-team]
tags: [announcement]
---

*Acknowledgement: The GUARDIAN project has indirectly received funding from the European Union’s Horizon Europe research and innovation action programme, via the [ELIAS – Open Call #2](https://elias-ai.eu/opportunities/elias-2nd-open-call/) issued and executed under the ELIAS project (Grant Agreement no. 101120237). Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union. Neither the European Union nor the granting authority can be held responsible for them. This website reflects only the authors’ views; the European Commission and the ELIAS Consortium are not liable for any use that may be made of the information contained therein.*

GUARDIAN is progressing with both of its validation partners:
[MONSSON](https://www.monsson.eu/) in the energy sector and
[Hyperfy](https://hyperfy.tech/) (GOC) in physical security. Both strands
apply the same idea: smaller models, including small language models
(SLMs), running on modest, CPU-first infrastructure close to the data,
with a human operator making every decision.

{/* truncate */}

GUARDIAN started on 1 July 2026, and its six-month implementation runs to
31 December 2026. The project is building a toolkit and a benchmark
protocol for running operational AI on commodity edge nodes and low-end
virtual private servers (VPS), and for measuring what that takes in
latency, data transfer and resource use.

## Energy sector: second-opinion agents with MONSSON

With MONSSON, GUARDIAN is working on SLM-based second-opinion agents for
energy-sector operations centers, in renewable-storage and
virtual-power-plant monitoring scenarios. Such an agent is designed to
review monitoring alerts and give the operator a second opinion: what it
noticed, why, and how uncertain it is. The operator decides what, if anything, to do. Each
agent is a workload under the GUARDIAN benchmark, to be measured for
latency, data locality and resource footprint across low-power edge,
low-end VPS, local-server and central/cloud profiles. This is GUARDIAN's
primary validation route. More on the
[energy-sector use case](/docs/use-cases/energy-monitoring).

## Physical security: efficient SLM deployment in a co-pilot demonstrator with Hyperfy (GOC)

With Hyperfy (GOC), GUARDIAN is working on efficient SLM deployment —
running small language models on CPU-first edge and VPS infrastructure —
to be demonstrated in one bounded operations-center co-pilot scenario for
physical security. This is a demonstrator, not a deployment in a
partner's live operations center. Candidate tasks include alarm
clustering, false-alarm review and event summarization. More on the
[operations-center use case](/docs/use-cases/operations-center-copilot).

## Boundaries

Both scenarios are advisory-only: operators stay in control, and GUARDIAN
performs no live asset control, automated enforcement, biometric
identification or live dispatch. The work uses approved partner, derived,
anonymized or synthetic data, and no raw operational data or security
media are published.

*Update, 20 November 2026: one set of examples from the physical-security
pilot has since been published with written permission: 19 cropped camera
frames of alerts tagged as false alarms, the
[GUARDIAN Second Opinion Dataset 1, public subset](https://huggingface.co/datasets/ratio1/guardian_second_opinion_ds_1_public).*

## What comes next

The validation work feeds two reports planned for November 2026 — the
primary validation report with MONSSON and the operations-center co-pilot
demonstrator report with Hyperfy — and the final report, public summary,
demo video and handover package planned for December 2026. See
[Deliverables](/docs/project/deliverables) for the full list. Measured
results will be published on [Results & Downloads](/docs/results) once
they are available and approved for release.
