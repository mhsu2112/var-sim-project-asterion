---
id: m3_supplemental_validation
moduleId: 3
title: "Supplemental Validation Note — Proxy Mapping Review"
type: Validation Note
tags: [validation, supplemental, proxy, equity derivatives]
flagToSet: noticedActualUseGap
---

# Supplemental Validation Note — Equity Derivatives Proxy Risk Factor Mapping
## Model Validation Unit | Prepared in response to examination inquiry

---

## Purpose

This note was prepared in response to the examination team's inquiry regarding the adequacy of proxy risk factor mappings for structured equity products added to the desk's book in the past 18 months.

## Background

The primary validation conducted 14 months ago reviewed proxy mappings for the Equity Derivatives book as it existed at that time. The validation confirmed that mappings were appropriate for the position types then present, subject to documentation remediation (Finding V-1).

## Current Assessment

Model Validation has conducted a preliminary review of the product types added to the desk in the 18 months since the validation. Findings:

**Product types added:**
- Variance dispersion structures (3 structures, aggregate notional $180M)
- Cross-asset correlation notes (2 structures, aggregate notional $90M)
- Custom vol surface products (4 structures, aggregate notional $240M)

**Proxy mapping review:**
- The existing proxy mappings do not specifically address variance dispersion structures. These positions are currently mapped to standard variance swap proxies, which may not adequately capture the cross-underlying correlation sensitivity of the actual structures.
- Cross-asset correlation notes are mapped to generic correlation proxies derived from historical index correlation. The adequacy of this mapping for the specific correlation structures in the actual products has not been formally assessed.
- Custom vol surface products: mappings appear adequate for the simpler examples; two of four are potentially using oversimplified proxies.

**Preliminary conclusion:**
A targeted re-review of proxy mappings for these product types is warranted. Model Validation would recommend a focused review within 90 days.

**Caveat:** This note represents a preliminary desk review, not a formal validation finding. A full assessment would require formal scoping and resource allocation.

---

## Relevance to Exception Pattern

Model Validation notes, for information only, that if proxy mappings are inadequate for these product types, the VaR calculation may be underestimating risk for those positions, which could contribute to excess losses relative to VaR estimates (backtesting exceptions). This connection has not been formally assessed.

---

*Prepared by: Priya Raman, Model Validation Lead | Classification: Confidential*
