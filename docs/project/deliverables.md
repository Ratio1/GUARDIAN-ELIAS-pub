---
sidebar_position: 2
description: GUARDIAN's five deliverables, D1 to D5, with their planned timing in the July–December 2026 project period, and the work recorded for D1 to D4 by 5 December 2026.
---

# Deliverables

GUARDIAN has five deliverables. Timing follows the project's work plan,
which runs from July to December 2026.

<div className="deliverables-table">

| Deliverable | Output | Due (work plan) |
|---|---|---|
| D1 | Benchmark protocol, data-contract specification, ethics/data-boundary plan and partner validation plan | July 2026 |
| D2 | Ratio1 resource-aware edge/VPS AI toolkit prototype, data-package export route and reproducible configuration notes | September 2026 |
| D3 | Primary validation report for the energy sector with MONSSON, and renewable-monitoring data package | November 2026 |
| D4 | Operations-center co-pilot demonstrator report with Hyperfy (GOC), and synthetic-example package | November 2026 |
| D5 | Final report, public summary, demo video, note on reuse of results by ELIAS, data contracts and synthetic-data specifications, dataset-card/release-decision log and handover package | December 2026 |

</div>

## Where the project stands

By 5 December 2026 GUARDIAN has written the benchmark protocol (D1), the
prototype report (D2) and the reports on the prototype tests of the two
pilots (D3 and D4). GUARDIAN plans the scored runs of the benchmark for
December 2026 and plans to report their results with D5. In a scored run,
each verdict of a model is compared with its reference answer, and the
answers are counted.

**At a glance, on 5 December 2026:**

- **D1**, the benchmark protocol and plans, is written as four documents in
  one report, with a first full version dated 23 November 2026.
- **D2**, the prototype, was tried on a workstation and on a Ratio1 Edge
  Node, and its report is written.
- For **D3** and **D4**, GUARDIAN prepared synthetic forecast cases for D3
  and a set of real alert frames recorded as false alarms for D4, and wrote a
  report on a test of the prototype for the energy use case and another for
  the camera use case.
- **D5** is due in December 2026.

### How the evaluation is designed

The project adapts the evaluation design set out in section 6.5.2 of ELIAS
deliverable D3.3 (a document of the ELIAS project). ELIAS is the Horizon
Europe project through whose open call GUARDIAN is supported. The design asks
one narrow question at a time, keeps the wording and the settings of every
question fixed, keeps the reference answer in a record the model never sees,
compares each verdict with its reference answer, and counts the answers,
non-answers included. For camera alerts, the benchmark also compares the
model's reasons with provisional reference causes. The run plan specifies
which questions to repeat.

### D1, benchmark protocol and plans

The four documents that make up this deliverable are written: the benchmark
protocol, the template for a data contract, the ethics and data-boundary
plan, and the validation plan for the project's partners. They form one
report, with a first full version dated 23 November 2026.

### D2, the prototype

The prototype runs small open models on a CPU, the main processor of a
computer, through llama.cpp, an open-source program for running such models
on modest hardware. GUARDIAN ran a trial of the prototype on a workstation
and, on 26 November 2026, on a Ratio1 Edge Node. The prototype records the
questions and the replies and exports them for scoring on the workstation.
The report on the prototype is written.

### The online test app

Since 26 November 2026 a small test app is online at
[app.edge-guardian.eu/app](https://app.edge-guardian.eu/app), served by the
prototype on the Ratio1 Edge Node. A visitor can put a question to one of two
small open models: whether an alert from a perimeter camera is genuine, or
whether an energy forecast is plausible. The app asks the model for a verdict
and a one-sentence reason. If it cannot read the verdict, it marks the reply
as unreadable and counts it. The reply is the model's own opinion, shown as
it comes, and is not checked.

The app uses the 19 published alert frames of
[the public dataset](https://huggingface.co/datasets/ratio1/guardian_second_opinion_ds_1_public),
in their annotated view, and eleven synthetic forecast cases. It has three tabs:
alert review (the kind of question tested for D4), forecast review (the kind
of question tested for D3) and the state of the prototype on that machine
(the subject of D2). The app handles one question at a time. Up to three more
can wait, and the app accepts up to 30 questions an hour across all visitors.

An answer on the app is a test of the prototype, and it is kept apart from
the benchmark's records. One answer is one observation of one model: every
published alert was recorded as a false alarm, the forecast cases are
synthetic, and the benchmark compares each verdict with its reference answer
and counts the answers. For a benchmark campaign on this machine the test app
is taken offline, so it can be unavailable for some hours.

### D3, review of renewable-energy forecasts

The work plan sets D3 in November 2026, the fifth project month. GUARDIAN
prepared synthetic cases for two scenarios: forecasts of how much electricity
a plant will generate, and forecasts of a battery's state of charge, which
describes how full the battery is. A synthetic case is a case written for the
test, with its forecast and its outcome. GUARDIAN tested the prototype on the
development cases, which serve to check the programs of the test, and wrote
the report on the energy pilot. GUARDIAN plans the scored runs of the
benchmark for December 2026.

### D4, review of alerts in an operations center

The work plan sets D4 in November 2026, the fifth project month. The test
material is a set of real alert frames, that is, single camera images that
raised an alert, recorded as false alarms. Nineteen cropped frames from this
set are published in
[the public dataset](https://huggingface.co/datasets/ratio1/guardian_second_opinion_ds_1_public).
The test asks whether small models recognize and explain alerts recorded as
false alarms, and the set consists entirely of such alerts, so the test is
focused on the review of false alarms. GUARDIAN wrote the report on a test of
the prototype for the camera use case, and plans the scored runs of the
benchmark for December 2026.

## Publication

GUARDIAN links from the [Results](../results/index.md) page the material that
is approved for public release.

See the [Work Plan](./work-plan.md) for the work packages behind each
deliverable.
