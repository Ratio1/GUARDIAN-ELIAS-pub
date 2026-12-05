---
sidebar_position: 2
description: How the GUARDIAN toolkit and benchmark are organized — scenario-workload pairs, execution profiles, resource-footprint measurement and audit fields.
---

# GUARDIAN Toolkit & Benchmark

## Scenario-workload pairs

The toolkit and benchmark are organized around **scenario-workload pairs**:
a monitoring scenario (the forecasts or alerts under review, and what a
human operator needs to know) paired with a concrete inference workload
(the model and task that produces that information). Scenarios are
operationally motivated. The forecast tests use synthetic cases. The
camera tests use recorded alerts.

GUARDIAN's workloads are designed around smaller models running
CPU-first, including small language models (SLMs) — for example, second-opinion agents in the
energy-sector validation and an operations-center co-pilot in the
physical-security demonstrator. See the [use cases](../use-cases/energy-monitoring.md)
for both scenarios.

## Execution profiles

The proposal considered edge nodes, rented virtual servers, local servers
and a central or cloud comparison. GUARDIAN's benchmark protocol
specifies a workstation and a Ratio1 Edge Node, which stand for the
**execution profiles** of a local server and of an edge node.

## Resource-footprint measurement

GUARDIAN's protocol specifies latency, memory use, data locality and
energy per request. It calls for processor-package energy measurements on
the workstation and an energy estimate based on processor time on the
Edge Node.

## Audit and trust fields

Each benchmark run is designed to log audit fields alongside its output.
The model gives a verdict and a brief reason. The benchmark records an
insufficient-evidence verdict, checks whether replies change on repeated
questions and records human-review status, so that a reviewer can see
what the model answered, why, and whether a human has reviewed the
result.

## Architecture

A monitoring workload runs on a Ratio1 Edge Node or on the workstation;
its output is captured by benchmark logging (resource footprint and audit fields);
logged runs accumulate into an audit trail that supports later review.
