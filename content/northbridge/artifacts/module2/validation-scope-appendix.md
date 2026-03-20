---
id: m2_validation_scope_appendix
moduleId: 2
title: "Validation Report — Scope Appendix"
type: Validation Appendix
tags: [validation, scope, implementation, assurance]
flagToSet: noticedImplementationDependency
contradicts: [m1_governance_deck]
---

# VaR Model Validation — Scope and Methodology Appendix
## Model Validation Unit | CONFIDENTIAL

---

## Appendix A: Validation Scope Definition

### A.1 In-Scope Components

The validation team conducted independent review of the following:

**Methodology Review**
- Historical simulation approach: conceptual review and literature benchmarking
- Risk factor selection and mapping: coverage assessment against position profile
- Aggregation and portfolio-level VaR calculation: independent replication using alternative calculation engine
- Stressed VaR design: scenario period selection rationale

**Documentation Review**
- Model specification document (v4.2)
- Mapping tables
- Backtesting protocol documentation
- Change log for model modifications

**Quantitative Testing**
- Independent replication: MVU rebuilt core calculation in R; results matched to within 0.3% on 95% of test dates
- Sensitivity analysis: positions shocked across key risk factors; VaR response in line with expectations
- P&L attribution: backtesting exception review on a sample basis (30-day sample across two desk types)

### A.2 Out-of-Scope Components

**The following were explicitly excluded from the validation scope per the Validation Scoping Memorandum agreed with the Head of Model Risk:**

1. **Production data pipeline review** — Feed-level data sourcing, transformation, and loading processes are within the remit of Market Risk Technology. MVU's replication used model specification inputs, not production feed data.

2. **As-implemented vs. as-designed verification** — MVU did not access the production calculation environment. The validation confirms that the model as documented performs as specified; it does not verify that the production implementation matches the documentation in all respects.

3. **Actual use review** — How VaR outputs are used at the desk level (including whether traders or desk risk officers apply informal adjustments, use alternative metrics preferentially, or treat VaR limits differently in practice) was not examined.

4. **Operational controls review** — Daily operational processes, exception handling in the data pipeline, and manual workarounds were not examined.

5. **Correlation between validation findings and operational exceptions** — MVU did not investigate whether operational issues (e.g., data feed lags) may be contributing to backtesting exceptions.

### A.3 Scope Rationale

The scoping decision reflects resource constraints and the established division of responsibilities in NBGB's model risk framework. MVU's view is that its validation provides rigorous assurance over the core model methodology. Comprehensive end-to-end assurance requires coordination with Market Risk Technology and Internal Audit.

---

## Appendix B: Independence Assessment

MVU operates independently from Market Risk. Validation personnel had no involvement in model development or day-to-day application. The validation lead reports to the Chief Model Risk Officer (separate reporting line from Head of Market Risk).

---

## Appendix C: Change Review (6 Months Ago)

A minor model change review was completed for a recalibration of the equity derivatives proxy risk factors. Scope: parameter update review only. Full methodology re-review not triggered per the bank's model change policy (threshold: changes affecting >15% of capital impact). The recalibration affected approximately 6% of aggregate VaR.

---

*Note: This appendix was not included in the version of the validation report circulated to the Trading Risk Committee or the Model Risk Committee. The executive summary was circulated; this appendix was retained in MVU's working file.*
