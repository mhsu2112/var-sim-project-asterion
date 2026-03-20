---
id: m2_validation_exec_summary
moduleId: 2
title: "Independent Validation Report — Executive Summary"
type: Validation Report (Executive Summary)
tags: [validation, model risk, MRM, independent review]
flagToSet: noticedValidationScopeLimit
---

# NorthBridge Global Bank — VaR Model: Independent Validation Report
## Executive Summary | Model Validation Unit | CONFIDENTIAL

---

## Overview

The Model Validation Unit (MVU) completed an independent validation of NorthBridge's VaR model (MRC-Engine v3.4, Historical Simulation Methodology) as required under the bank's Model Risk Management Policy and consistent with SR 11-7 guidance. This executive summary presents the key findings and overall assessment.

**Validation completion date:** 14 months ago
**Validators:** Priya Raman (Lead), Senior Quantitative Analyst (2), Data Reviewer (1)
**Prior validation:** 36 months ago

---

## Overall Assessment: **Satisfactory**

The validation team concludes that the VaR model is **conceptually sound** and **fit for purpose** in its primary application as a regulatory capital model. No material deficiencies were identified in the core methodology. The model's historical simulation approach, risk factor mapping, and backtesting framework are appropriately designed and consistently implemented with the model specification.

---

## Scope of Validation

The validation covered the following components:

| Component | Reviewed | Finding |
|-----------|----------|---------|
| Conceptual soundness — methodology | Yes | Satisfactory |
| Historical simulation approach | Yes | Satisfactory |
| Risk factor coverage and mapping | Yes | Satisfactory with minor exceptions |
| Independent replication | Yes | Consistent with documented specification |
| Sensitivity analysis | Yes | Satisfactory |
| Backtesting framework design | Yes | Satisfactory |
| Model documentation | Yes | Adequate |
| Ongoing monitoring arrangements | Yes | Adequate |

---

## Key Findings

**Finding V-1 (Minor): Proxy Risk Factor Documentation**
Several structured products in the Exotics book use proxy risk factor mappings. Documentation of the proxy selection rationale is incomplete for 4 of 11 proxy-mapped positions. Management committed to updating documentation within 60 days.

**Finding V-2 (Informational): Historical Window Length**
The 500-day lookback window may underweight recent volatility regimes in periods of rapidly shifting correlation structure. This is an inherent characteristic of the equal-weighted historical simulation approach. MVU recommends monitoring, particularly for the equity derivatives desk.

---

## Scope Limitations

*The validation scope was defined to cover the VaR model methodology as specified and documented. The following areas were **not** included in the validation scope:*

- *Production data pipeline integrity (feed-level review)*
- *As-implemented versus as-designed verification in the production environment*
- *Actual desk-level use of VaR outputs and any informal overrides or adjustments*
- *Operational processes supporting daily calculation and reporting*

*These areas are the responsibility of Market Risk Technology and Operations (for implementation) and line management (for use practices). MVU notes that its validation provides assurance over the methodology as designed; assurance over end-to-end implementation and use integrity requires complementary review by other functions.*

---

## Conclusion

MVU certifies that the VaR model meets the bank's model risk standards for continued use in regulatory capital calculation. The model is approved for continued use, subject to ongoing monitoring and completion of Finding V-1 remediation.

---

*Distribution: CRO, Head of Market Risk, Head of Model Risk, CFO, Internal Audit | Classification: Confidential*
