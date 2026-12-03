---
sidebar_position: 2
description: GUARDIAN's five deliverables, D1 to D5, with their planned timing in the July–December 2026 project period, and where D1 to D4 stand on 2 December 2026.
---

# Deliverables

GUARDIAN has five deliverables. Timing follows the project's work plan,
which runs from July to December 2026.

<div className="deliverables-table">

| Deliverable | Output | Due (work plan) |
|---|---|---|
| D1 | Benchmark protocol, data-contract specification, ethics/data-boundary plan and partner validation plan | July 2026 |
| D2 | Ratio1 resource-aware edge/VPS AI toolkit prototype and reproducible configuration notes | September 2026 |
| D3 | Primary validation report for the energy sector with MONSSON, and renewable-monitoring data package | November 2026 |
| D4 | Operations-center co-pilot demonstrator report with Hyperfy (GOC), and synthetic-example package | November 2026 |
| D5 | Final report, public summary, demo video and handover package | December 2026 |

</div>

## Where the project stands

This is the position on 2 December 2026, described for D1 to D4 by what
exists today. The benchmark has not yet been run in scored form, so no
benchmark result exists, and none is reported on this page. A scored run is
one whose answers are compared with a trusted record and counted.

**At a glance, on 2 December 2026:**

- **D1**, the benchmark protocol and plans, is written and in final
  revision. Its documents were written after the planned date of July 2026,
  and none of them has been published yet.
- **D2**, the prototype, has run on two machines, a workstation and a
  Ratio1 Edge Node. Its report was written after the planned date of
  September 2026 and has not yet been published.
- For **D3** and **D4**, the test material is ready: 80 synthetic forecast
  cases for D3, and real alert frames recorded as false alarms for D4. A
  report on a first test of the prototype is written for the energy use case
  and another for the camera use case, and neither has been published yet.
  Both deliverables were planned for November 2026, and their scored runs
  have not started.
- **D5** is due in December 2026.
- No benchmark result exists yet.

### How the evaluation is designed

The project adapts the evaluation design set out in section 6.5.2 of ELIAS
deliverable D3.3 (a document of the ELIAS project, not of GUARDIAN). ELIAS is
the Horizon Europe project through whose open call GUARDIAN is supported. The
design asks one narrow question at a time, keeps the wording and the settings
of every question fixed, keeps a trusted record of the correct answer that the
model never sees, and counts non-answers. The run plan specifies which
questions to repeat.

### D1, benchmark protocol and plans

The four documents that make up this deliverable are written: the benchmark
protocol, the template for a data contract, the ethics and data-boundary
plan, and the validation plan for the project's partners. They are in final
revision and have not yet been published. D1 was planned for July 2026, the
first project month, and its documents were written after that date.

### D2, the prototype

The prototype runs small open models on a CPU, the main processor of a
computer, through llama.cpp, an open-source program for running such models
on modest hardware. A small, fixed test set was run completely on a
workstation as a trial of the prototype itself. The trial showed that the
whole chain works from the first question to the scored data package. On
26 November 2026 the same trial also ran to the end on a Ratio1 Edge Node,
where the job was limited to three processor cores and 12 GiB of memory, so
the prototype has now been run on two machines. The data package of that run
has been checked and read by the project's scoring program on the
workstation, without any problem reported. Both runs are trials of the
prototype, not benchmark results. The report on the prototype is written and
has not yet been published. D2 was planned for September 2026, the third
project month, and its report was written after that date.

### The online test app

Since 26 November 2026 a small test app is online at
[app.edge-guardian.eu/app](https://app.edge-guardian.eu/app), served by the
prototype on the Ratio1 Edge Node. A visitor can put a question to one of two
small open models: whether an alert from a perimeter camera is genuine, or
whether an energy forecast is plausible. The app asks the model for a verdict
and a one-sentence reason. If it cannot read the verdict, it marks the reply
as unreadable and counts it. The reply is the model's own opinion, shown as
it comes, and is not checked.

The app uses public material only: the 19 published alert frames of
[the public dataset](https://huggingface.co/datasets/ratio1/guardian_second_opinion_ds_1_public),
in their annotated view, and synthetic forecast cases. It has three tabs:
alert review (the kind of question planned for D4), forecast review (the kind
of question planned for D3) and the state of the prototype on that machine
(the subject of D2). The app handles one question at a time. Up to three more
can wait, and the app accepts up to 30 questions an hour across all visitors.

An answer on the app is a test of the prototype. It is not a benchmark
result and is kept apart from the benchmark's records. A single answer
measures nothing about a model: every published alert was recorded as a
false alarm, the forecast cases are synthetic, and one answer is one
observation, not a count compared with a trusted record. The project does
not run a benchmark campaign on this machine while the test app is enabled;
for a campaign the app is taken offline, so it can be unavailable for some
hours.

### D3, review of renewable-energy forecasts

D3 was planned for November 2026, the fifth project month. A set of 80
synthetic cases is ready. A synthetic case is a case written for the test,
with its forecast and its outcome, and it is not a record measured at a plant.
The cases cover two scenarios: forecasts of how much electricity a plant will
generate, and forecasts of a battery's state of charge, which describes how
full the battery is. The energy tests so far run on these synthetic cases, and
their results say so. A report on a first test of the prototype for the energy
use case is written and has not yet been published. The scored runs for D3
have not started.

### D4, review of alerts in an operations center

D4 was planned for November 2026, the fifth project month. The test material
is a set of real alert frames, that is, single camera images that raised an
alert, recorded as false alarms. Nineteen cropped frames from this set are
published in
[the public dataset](https://huggingface.co/datasets/ratio1/guardian_second_opinion_ds_1_public).
The planned test will assess whether small models recognize and explain
alerts recorded as false alarms. It cannot show how they treat a genuine
alarm, because the set contains none. A report on a first test of the
prototype for the camera use case is written and has not yet been published.
The scored runs for D4 have not started.

## Publication

Some deliverable content, such as partner data boundaries and operational
details, is not intended for public release. Deliverables and summaries
approved for publication are linked from [Results](../results/index.md) when
released.

See the [Work Plan](./work-plan.md) for the work packages behind each
deliverable.
