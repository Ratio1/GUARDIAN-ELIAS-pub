---
slug: guardian-progressing-with-monsson-and-hyperfy
title: GUARDIAN progresses with MONSSON and Hyperfy
description: GUARDIAN is progressing with both validation partners — SLM-based second-opinion agents for energy-sector operations with MONSSON, and efficient SLM deployment on CPU-first edge and VPS infrastructure in a physical-security co-pilot demonstrator with Hyperfy (GOC).
authors: [guardian-team]
tags: [announcement]
---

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
review a forecast and give the operator a second opinion. The model gives
a verdict and a brief reason. It can say that the evidence is
insufficient. The operator decides what, if anything, to do. Each agent
is a workload under the GUARDIAN benchmark, and the proposal considers
several settings for measuring latency, data locality and resource use.
This is GUARDIAN's primary validation route. More on the
[energy-sector use case](/docs/use-cases/energy-monitoring).

*Update, 5 December 2026: since 23 November 2026, GUARDIAN has tested
such agents on synthetic forecast cases.*

## Physical security: efficient SLM deployment in a co-pilot demonstrator with Hyperfy (GOC)

With Hyperfy (GOC), GUARDIAN is working on efficient SLM deployment —
running small language models on CPU-first edge and VPS infrastructure —
to be demonstrated in one bounded operations-center co-pilot scenario for
physical security. More on the
[operations-center use case](/docs/use-cases/operations-center-copilot).

*Update, 5 December 2026: the demonstrator is the public test app, which
has run on a Ratio1 Edge Node since 26 November 2026. It works on
recorded alerts, and its task is false-alarm review.*

## Boundaries

Both scenarios are advisory-only: operators stay in control, and GUARDIAN
performs no live asset control, automated enforcement, biometric
identification or live dispatch. The proposal provides for approved
partner material, derived examples and synthetic cases. The security
media published are the 19 cropped camera frames named in the update
below.

*Update, 20 November 2026: one set of examples from the physical-security
pilot has since been published: 19 cropped camera
frames of alerts recorded as false alarms, the
[GUARDIAN Second Opinion Dataset 1, public subset](https://huggingface.co/datasets/ratio1/guardian_second_opinion_ds_1_public).*

## What comes next

The validation work feeds two reports that the work plan sets in
November 2026 — the primary validation report with MONSSON and the
operations-center co-pilot demonstrator report with Hyperfy — and the
final report, public summary, demo video and handover package that it
sets in December 2026. See [Deliverables](/docs/project/deliverables)
for the full list. GUARDIAN plans to link its public summary from the
[Results](/docs/results) page after approval for release.

*Acknowledgement: The GUARDIAN project has indirectly received funding from the European Union’s Horizon Europe research and innovation action programme, via the [ELIAS – Open Call #2](https://elias-ai.eu/opportunities/elias-2nd-open-call/) issued and executed under the ELIAS project (Grant Agreement no. 101120237). Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union. Neither the European Union nor the granting authority can be held responsible for them. This website reflects only the authors’ views; the European Commission and the ELIAS Consortium are not liable for any use that may be made of the information contained therein.*
