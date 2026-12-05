---
sidebar_position: 2
description: GUARDIAN's operations-center co-pilot demonstrator with Hyperfy (GOC) — small language models (SLMs) on CPU-first infrastructure review recorded camera alerts as possible false alarms in one bounded physical-security scenario.
---

# Operations-Center Co-Pilot

**Validation partner:** [Hyperfy](https://hyperfy.tech/) (GOC) ·
**Report:** D4 · **Status:** [where the project stands](../project/deliverables.md#where-the-project-stands)

This use case applies the GUARDIAN toolkit and benchmark to a
structurally different context: an operations-center co-pilot that gives
a human operator a second opinion on recorded camera alerts in a
physical-security setting. It is one bounded demonstrator, built on
the same toolkit and benchmark as the energy-sector validation.

## Efficient SLM deployment

With Hyperfy (GOC), GUARDIAN is working on **efficient deployment of
small language models (SLMs)**: running small models on CPU-first
infrastructure in one bounded co-pilot scenario for a physical-security
operations center, with a benchmark protocol that specifies how the
resources this takes are measured. The demonstrator is the public test
app, which works on recorded alerts, apart from the centre's live
operation. Its task is false-alarm review: for each recorded alert, the
app asks the model to answer "genuine", "false alarm" or "cannot tell"
and to give a one-sentence reason.

## Data

The demonstrator is tested on a set of real alert frames from the
operations center of the pilot, all recorded as false alarms.

One set of examples from this pilot is public: 19 camera frames of
alerts that were recorded as false alarms, cropped to remove the text
strips and published under the CC BY-NC 4.0 licence as the
[GUARDIAN Second Opinion Dataset 1, public subset](https://huggingface.co/datasets/ratio1/guardian_second_opinion_ds_1_public).
Before release, the frames were screened for a person, a readable number
plate and a readable name, brand or logo, and a person at Ratio1 approved
the 19 frames for release. The frames are not anonymised. No other
security media, dispatch logs or incident records are published.

## Boundaries

This use case is **advisory-only**. It does not perform biometric
identification of any kind, does not take automated enforcement actions,
does not dispatch interventions, and does not control live assets. Its
output is information for a human operator to review and act on, not an
autonomous control signal.

GUARDIAN plans to link its public summary from the
[Results](../results/index.md) page after approval for release.
