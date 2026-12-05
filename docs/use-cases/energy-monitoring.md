---
sidebar_position: 1
description: GUARDIAN's primary validation route — SLM-based second-opinion agents for renewable-storage and virtual-power-plant advisory monitoring, tested on synthetic forecasts, with MONSSON as validation partner.
---

# Energy-Sector Advisory Monitoring

**Validation partner:** [MONSSON](https://www.monsson.eu/) ·
**Report:** D3 · **Status:** [where the project stands](../project/deliverables.md#where-the-project-stands)

This is GUARDIAN's primary validation route. It applies the GUARDIAN
toolkit and benchmark to advisory monitoring in the renewable-storage and
virtual-power-plant (VPP) space: reviewing forecasts of a plant's
electricity generation and of a battery's state of charge.

## Second-opinion agents

In the energy use case, for which the work plan names MONSSON as
validation partner, GUARDIAN tests **SLM-based second-opinion agents** on
synthetic forecasts of electricity generation and of a battery's state of
charge. A second-opinion agent uses a small language model (SLM) running
on modest, CPU-first infrastructure. The model reviews a forecast using
the information available when it was issued and gives a verdict with a
brief reason. It can say that the evidence is insufficient. The operator
decides what, if anything, to do.

## What is measured

The validation covers two scenario-workload pairs, tested on synthetic
cases. For each, the benchmark protocol specifies the recording of
latency, data locality, resource-footprint proxies, answers of
insufficient evidence, the stability of replies to repeated questions and
audit indicators, together with the advisory-use boundaries.

## Boundaries

This use case is **advisory-only**. It does not control live energy
assets, does not take automated enforcement actions, and does not perform
biometric identification of any kind. Its output is information for a
human operator to review and act on, not an autonomous control signal.
Raw operational data is not published.

GUARDIAN plans to link its public summary from the
[Results](../results/index.md) page after approval for release.
