// Inline artifact content for prototype — avoids needing file-system reads in the browser

const content: Record<string, string> = {
  m1_assignment_memo: `# Project Asterion: Assignment Memorandum

**To:** Examination Team, Market Risk Specialists
**From:** Senior Supervisory Manager, Large Institution Supervision
**Re:** Focused Horizontal Review — Value-at-Risk Governance, NorthBridge Global Bank

---

## Purpose

This memorandum assigns examination responsibilities for Project Asterion, a focused horizontal review of Value-at-Risk (VaR) governance and model integrity at NorthBridge Global Bank (NBGB). The review is part of a multi-institution horizontal examination assessing the adequacy of VaR-based market risk capital models across large trading organizations.

## Background

NBGB operates one of the larger global markets franchises among U.S. GSIBs. The bank's VaR model underpins its internal models-based capital requirement under Basel III market risk rules. As lead supervisor, the Federal Reserve conducts periodic targeted reviews of market risk model governance, validation practices, and operational integrity.

The most recent comprehensive horizontal review (conducted approximately 22 months ago) identified concerns across the peer group, including (a) variability in backtesting exception governance, (b) gaps in independent validation scope relative to actual model use, and (c) remediation quality in prior finding closures. **NBGB received observations in areas (a) and (c).** This focused review will assess current status.

## Scope

The examination team is directed to assess:

1. **Backtesting governance** — The rigor and completeness of NBGB's review, escalation, and challenge process for recurring backtesting exceptions.
2. **Independent validation adequacy** — Whether independent validation has provided sufficiently comprehensive assurance over the VaR model, including implementation and actual-use dimensions.
3. **Prior remediation credibility** — Whether findings from the prior horizontal review were addressed substantively, not merely procedurally.

## Your Deliverables

1. A scoping memo identifying your planned examination approach
2. An initial information request to the bank
3. A set of preliminary hypotheses for senior reviewer discussion

Your senior reviewer is **Julia Bennett**. First check-in: Day 5.

## Tone and Approach

NorthBridge's market risk team is experienced and will present well. Do not allow polished presentation to substitute for substantive analysis. Your job is to assess whether stated controls and governance processes are operating effectively **in practice** — not merely whether they exist on paper.

---
*Distribution: Examination team members only. Restricted — Supervisory Material.*`,

  m1_institutional_profile: `# NorthBridge Global Bank: Institutional Profile

---

## Overview

NorthBridge Global Bank (NBGB) is a U.S.-headquartered global systemically important bank (GSIB) with total assets of approximately $1.8 trillion. Its global markets franchise, operating under the NorthBridge Markets brand, is among the top-tier primary dealers in U.S. Treasury securities.

## Global Markets — Key Businesses

| Business | Description | VaR Notes |
|----------|-------------|-----------|
| U.S. Rates Trading | Primary dealer; core franchise | Well-understood VaR treatment |
| G10 FX Trading | Spot, forward, and options | FX options historically of examiner interest |
| IG Credit Trading | Flow credit and derivatives | Growing structured credit volume |
| Equity Derivatives | Complex products — variance swaps, dispersion, structured equity | **Most complex VaR treatment; most exceptions** |
| Structured Solutions / Exotics | Custom solutions; small notional, complex risk | **Known data infrastructure challenges** |

## Risk Management Structure

- **Head of Market Risk:** Elena Park (reports to CRO)
- **Desk Market Risk Officers:** Embedded per business
- **Model Validation:** Independent; reports to Chief Model Risk Officer (separate from Market Risk)
- **Internal Audit:** Reports to Audit Committee

## Prior Supervisory History

The bank received a supervisory observation in the prior horizontal review related to **exception documentation practices**. A follow-up remediation plan was submitted and the finding was formally closed approximately **14 months ago**. No formal enforcement actions related to market risk are outstanding.

## Examination Sensitivities

- The market risk team presents professionally — press for specifics beneath the polish.
- The validation team is technically strong; **scope questions may be more productive than methodology questions.**
- Internal audit has coverage gaps; assess what audit has and has not reviewed.
- The equity derivatives desk has the most complex treatment and most exception history.`,

  m1_prior_supervisory_summary: `# Prior Horizontal Review: Supervisory Summary — NorthBridge Global Bank (Excerpt)

*Confidential — Supervisory Material*

---

## Market Risk — VaR Governance (Excerpt)

### Finding MR-1: Backtesting Exception Documentation and Escalation

**Rating: Deficient Practice**

Examiners found that NorthBridge's process for reviewing and escalating recurring backtesting exceptions did not consistently meet the expectations in the bank's own Market Risk Policy. Specifically:

- Exception reports to the Trading Risk Committee contained limited attribution analysis. In most months reviewed, the committee received a count of exceptions and brief management commentary characterizing exceptions as "environment-driven," **without supporting attribution analysis.**
- Three of twelve months reviewed showed exception counts in the Basel amber zone. In **none** of these months was a formal root cause analysis presented to the committee within the timeframe specified in policy.
- The policy required CRO escalation for amber-zone periods exceeding two consecutive months; **this escalation did not occur** during the period reviewed.

**Management Response:** Management acknowledged the documentation shortfall and committed to revising the escalation policy.

**Remediation Commitment:** Policy revision and mandatory attribution template within 90 days; senior attestation required upon completion.

---

### Finding MR-3 (Informational): Validation Scope Relative to Implementation

**Rating: Observation (Non-Cited)**

Examiners noted that independent validation coverage did not explicitly address the bank's production data pipeline or actual desk-level use of VaR outputs. While the validation work product was technically rigorous with respect to model methodology, **the scope did not encompass verification of the as-implemented model against the as-designed specification**, nor did it address whether operational use of VaR at the desk level was consistent with the validated methodology.

This item was recorded as an observation and was not cited as a formal finding. The team recommended that the bank's model risk management framework clarify responsibilities for implementation integrity.

**Management Response:** Noted. Responsibility for implementation review assigned to Market Risk Technology. No formal remediation plan required.

---

*Note for current examination: Finding MR-1 was formally closed 14 months ago. The current examination should assess whether the remediation was substantive. Observation MR-3 was not formally tracked; the current examination should assess current status.*`,

  m1_issue_tracker: `# NorthBridge Global Bank — Market Risk Issue Tracker (Excerpt)

*As of Current Examination Period | Confidential*

---

| Issue ID | Source | Description | Status | Owner |
|----------|--------|-------------|--------|-------|
| MRM-2023-04 | Fed Horizontal Review | Backtesting exception documentation and escalation — policy revision required | **Closed** | E. Park |
| MRM-2024-01 | Internal Audit | VaR system access controls — quarterly review cadence | **Closed** | D. Cho |
| MRM-2024-07 | Self-Identified | Data feed reconciliation gap — structured solutions book (T+1 lag) | **Open — In Remediation** | D. Cho |
| MRM-2024-09 | Internal Audit | Model validation coverage — scoping guidance update | **Open — In Remediation** | P. Raman |
| MRM-2025-02 | Self-Identified | VaR dashboard version labeling inconsistency | **Open — Overdue** | D. Cho |

---

**Notes:**

- **MRM-2023-04:** Closed following policy revision and CRO attestation. **No effectiveness review scheduled.**
- **MRM-2024-07:** Remediation tied to broader systems migration program. Manual workaround in place.
- **MRM-2024-09:** Scoping update underway; draft guidance circulated but not yet finalized.
- **MRM-2025-02:** Housekeeping item — dashboard label alignment. No substantive impact identified.

---

*Issues rated as observations in the prior supervisory cycle that did not meet the bank's threshold for formal tracking are not reflected here.*`,

  m1_governance_deck: `# NorthBridge Markets: Market Risk Governance Framework

*Overview Presentation — Excerpt | Exam Preparation*

---

## Slide 1: Governance Architecture — Three Lines of Defense

| Line | Function | Role in VaR Governance |
|------|----------|------------------------|
| First | Trading Desks, Desk Risk Officers | Daily VaR monitoring, limit adherence, escalation |
| Second | Market Risk, Model Validation | Policy, methodology, independent challenge |
| Third | Internal Audit | Independent assurance |

**Key Committees:**
- **Trading Risk Committee (TRC)** — Weekly. VaR, limits, exceptions. Chaired by Head of Market Risk.
- **Model Risk Committee (MRC)** — Monthly. Model changes, validation outcomes.
- **Risk and Capital Committee** — Quarterly. Senior leadership.

---

## Slide 4: VaR Exception Management Process

**Escalation thresholds (aligned to Basel framework):**
- **Green zone** (0–4 exceptions / rolling 250-day): Normal operation
- **Amber zone** (5–9 exceptions): Enhanced analysis; CRO escalation if amber persists >2 consecutive months
- **Red zone** (10+ exceptions): Formal review and regulatory notification

**Attribution requirement:** For amber-zone periods, a root cause attribution analysis is required within 15 business days.

---

## Slide 7: Independent Validation — Scope and Coverage

NorthBridge's model validation framework follows SR 11-7 guidance. Key components:
- Conceptual soundness review
- Replication and benchmarking
- Sensitivity analysis and stress testing
- Backtesting framework review
- Documentation and ongoing monitoring review

*The validation report for the current VaR model was issued 14 months ago. A model change review was completed 6 months ago for a minor recalibration.*

---

## Slide 9: Summary Assessment

Management assesses the VaR governance framework as **satisfactory**:
- Policies updated and current
- Validation completed within the required review cycle
- Exception counts within ranges not triggering formal remediation
- Prior supervisory finding formally closed

*Version: v2.1 — Q1 Examination Prep*

> **Note:** The version number on this deck (v2.1) does not correspond to the version cited in TRC minutes (v1.9) or the VaR dashboard header (v2.0). This is a formatting inconsistency — the content is the same across all three. It is not indicative of substantive governance failure.`,

  m2_var_methodology: `# NorthBridge Global Bank — VaR Methodology Summary

*Market Risk Model Documentation | Version 4.2*

---

## 1. Model Overview

NorthBridge calculates Value-at-Risk (VaR) using a **historical simulation** approach. The model produces a daily VaR estimate at the **99th percentile confidence level** with a **10-business-day holding period** (1-day VaR scaled by √10 for regulatory capital purposes).

Coverage: U.S. Rates, G10 FX, IG Credit, Equity Derivatives, and Structured Solutions.

## 2. Historical Simulation Approach

- **Lookback window:** 500 business days (~2 years)
- **Scenario weighting:** Equal-weighted
- **Risk factors:** ~1,800 across asset classes
- **VaR estimate:** 5th-worst loss in 500-scenario distribution

## 3. Risk Factor Coverage

| Asset Class | Coverage |
|-------------|----------|
| Rates | Complete |
| FX | Complete |
| Credit | Near-complete |
| Equity | Complete |
| Structured / Exotics | **Partial** — proxy risk factors used where direct historical data unavailable |

**Note:** Risk factor coverage for structured products is an area of ongoing development. Proxy mapping adequacy was reviewed as part of the prior model validation.

## 4. Data Inputs

Position data sourced from front-office trading systems → aggregated in **MRC-Engine v3.4**. Market data from **MarketData Hub**.

**Known operational dependency:** The structured solutions position feed runs on a **T+1 basis** rather than same-day. An interim manual adjustment process is in place pending system migration.

## 5. Backtesting Framework

Daily backtesting compares 1-day 99% VaR to actual clean P&L. Results logged in exception management system and reported monthly to TRC.

Formal quantitative attribution template introduced in updated policy (13 months ago).

## 6. Capital Calculation

Regulatory capital = higher of:
- Previous day's VaR × multiplication factor (currently 3.0, no add-on)
- Average VaR over preceding 60 days × multiplication factor

---
*Last full validation: 14 months ago | Minor recalibration review: 6 months ago*`,

  m2_backtesting_results: `# NorthBridge Global Bank — VaR Backtesting Results

*Rolling 12-Month Summary | Market Risk Analytics*

---

## 1. Aggregate Exception Summary

| Period | Total Exceptions | Key Desks | Basel Zone |
|--------|-----------------|-----------|------------|
| Month -12 | 3 | EQ Deriv: 2, Rates: 1 | Green |
| Month -11 | 2 | EQ Deriv: 2 | Green |
| Month -10 | 4 | EQ Deriv: 3, Credit: 1 | Green |
| Month -9 | 5 | EQ Deriv: 4, FX: 1 | **Amber** |
| Month -8 | 6 | EQ Deriv: 5, Rates: 1 | **Amber** |
| Month -7 | 5 | EQ Deriv: 4, Credit: 1 | **Amber** |
| Month -6 | 4 | EQ Deriv: 3, Credit: 1 | Green |
| Month -5 | 3 | EQ Deriv: 3 | Green |
| Month -4 | 5 | EQ Deriv: 4, Rates: 1 | **Amber** |
| Month -3 | 6 | EQ Deriv: 4, Credit: 2 | **Amber** |
| Month -2 | 5 | EQ Deriv: 3, Credit: 1, FX: 1 | **Amber** |
| Month -1 | 4 | EQ Deriv: 4 | Green |

**Rolling 250-day exception count at current date:** 8 (Amber zone)

---

## 2. Key Observations

- **Equity Derivatives** is the consistent exception source — present in 11 of 12 months.
- **Two consecutive 3-month amber periods:** Months -9 to -7, and Months -4 to -2.
- Credit desk exceptions increasing in recent months.
- Management attributes exceptions to "challenging market conditions."

## 3. Management Commentary

*"Exception patterns reflect challenging market conditions. Historical simulation's equal-weighting approach underweights recent volatility events relative to stress-period scenarios. Management is satisfied that exceptions are within expected bands and do not indicate model inadequacy."*

## 4. Comparison to Policy Requirements

| Requirement | Policy Standard | Actual Practice |
|-------------|----------------|-----------------|
| Attribution template for amber months | Within 15 business days | Applied in **2 of 6** amber months |
| CRO escalation for >2 consecutive amber months | Required | **Not triggered** |
| TRC reporting | Monthly | Consistent |`,

  m2_exception_log: `# NorthBridge Global Bank — Backtesting Exception Log (Detail)

*Equity Derivatives Desk | Rolling 12 Months | RESTRICTED*

---

## Selected Exception Entries

### Exception #EQ-2024-089 (Month -9)
**VaR:** $14.2M | **Actual loss:** $(18.7M) | **Excess:** $(4.5M)
**Attribution:** "Realized volatility exceeded historical VaR scenarios. Market conditions."
**Formal attribution template completed:** ❌ No
**TRC discussion:** Included in monthly summary slide. No specific item.

---

### Exception #EQ-2024-094 (Month -8)
**VaR:** $15.8M | **Actual loss:** $(21.3M) | **Excess:** $(5.5M)
**Attribution:** "Correlation shock in index vs. single-name positions."
**Formal attribution template completed:** ❌ No
**TRC discussion:** Noted. Management indicated monitoring ongoing.

---

### Exception #EQ-2024-097 (Month -8, second exception)
**VaR:** $16.1M | **Actual loss:** $(19.8M) | **Excess:** $(3.7M)
**Attribution:** "Same correlation regime issue. Monitoring."
**Formal attribution template completed:** ❌ No
**CRO escalation (required — 3rd consecutive amber month):** ❌ Not performed
**TRC discussion:** Amber zone noted in summary. No formal escalation item.

---

### Exception #EQ-2024-118 (Month -3)
**VaR:** $18.4M | **Actual loss:** $(27.6M) | **Excess:** $(9.2M)
**Attribution:** "Market dislocation. VaR model not expected to capture this severity."
**Formal attribution template completed:** ❌ No
**CRO escalation (required — 2nd consecutive amber month in period 2):** ❌ Not performed
**TRC discussion:** Noted in monthly summary. No escalation item.

---

## Summary: Policy Compliance

| Requirement | Required | Compliant | Rate |
|-------------|----------|-----------|------|
| Attribution template within 15 days | 6 amber months | 1 | **17%** |
| CRO escalation for consecutive amber | 2 periods triggered | 0 | **0%** |
| Formal TRC action items | Per amber month | 0 | **0%** |`,

  m2_trc_minutes: `# NorthBridge Global Bank — Trading Risk Committee
## Selected Meeting Minutes

---

## Meeting: Month -8 (Amber Period 1 — Month 2 of 3)

*Agenda Item 3: VaR Backtesting — Monthly Review*

**E. Park:** "This month we recorded six exceptions — five on equity derivatives, one on rates. The equity derivatives exceptions continue to reflect the challenging realized volatility environment. Our assessment is that the model is performing within expected statistical tolerances. We are in the amber zone on a rolling basis. The team continues to monitor."

**Chief Trader:** "Is there any desk-level action needed here?"

**E. Park:** "Not at this stage. The positions are within limits. The VaR model is behaving as expected given the historical simulation methodology's sensitivity to recent volatility."

*Committee disposition:* **Noted and monitored. No formal action items.**

---

## Meeting: Month -7 (End of Amber Period 1 — Third Consecutive Amber Month)

*Agenda Item 2: VaR Backtesting — Monthly Review*

**E. Park:** "We had five exceptions this month. We are finishing a period of three consecutive amber-zone months. The team's view is that the exception pattern is environment-driven and consistent with market conditions. The attribution work confirms our view. **We do not see a basis for formal escalation at this stage.**"

*Discussion:* No substantive challenge. Noted.

*Committee disposition:* **Noted. E. Park to continue monitoring.**

---

## Meeting: Month -3 (Amber Period 2 — Month 2 of 3)

*Agenda Item 1: VaR Backtesting — Monthly Exception Review*

**E. Park:** "Six exceptions this month — four equity derivatives, two credit. Second consecutive amber-zone month. Market conditions, credit spread widening, tail events outside the historical simulation window."

**M. Levin:** "The equity derivatives exceptions are consistent with what we've seen. The correlation regime in that book hasn't been well-represented in recent historical windows."

*Committee disposition:* **Noted. No formal escalation. E. Park to present updated attribution at next meeting.**

---

> *Examiner observation: The committee is consistently informed of the exception pattern but accepts management's environmental explanation without formal challenge or escalation. The meeting at Month -7 — end of three consecutive amber months — is notably brief given the policy escalation requirement that had been triggered.*`,

  m2_validation_exec_summary: `# VaR Model: Independent Validation Report — Executive Summary

*Model Validation Unit | CONFIDENTIAL*

---

## Overall Assessment: **Satisfactory**

The validation team concludes that the VaR model is **conceptually sound** and **fit for purpose** in its primary application as a regulatory capital model. No material deficiencies were identified in the core methodology.

## Scope of Validation

| Component | Reviewed | Finding |
|-----------|----------|---------|
| Conceptual soundness — methodology | ✓ | Satisfactory |
| Historical simulation approach | ✓ | Satisfactory |
| Risk factor coverage and mapping | ✓ | Satisfactory with minor exceptions |
| Independent replication | ✓ | Consistent with documented specification |
| Sensitivity analysis | ✓ | Satisfactory |
| Backtesting framework design | ✓ | Satisfactory |
| Model documentation | ✓ | Adequate |
| Ongoing monitoring arrangements | ✓ | Adequate |

## Key Findings

**Finding V-1 (Minor):** Proxy risk factor documentation is incomplete for 4 of 11 proxy-mapped positions. Management committed to updating within 60 days.

**Finding V-2 (Informational):** The 500-day lookback window may underweight recent volatility regimes. MVU recommends monitoring, particularly for the equity derivatives desk.

## Scope Limitations

*The following areas were **not** included in the validation scope:*

- *Production data pipeline integrity (feed-level review)*
- *As-implemented versus as-designed verification in the production environment*
- *Actual desk-level use of VaR outputs and informal overrides or adjustments*
- *Operational processes supporting daily calculation and reporting*

*These areas are the responsibility of Market Risk Technology (for implementation) and line management (for use practices). MVU notes that its validation provides assurance over the methodology as designed; assurance over end-to-end implementation and use integrity requires complementary review by other functions.*

## Conclusion

MVU certifies that the VaR model meets the bank's model risk standards for continued use in regulatory capital calculation.

---
*Completed: 14 months ago | Distribution: CRO, Head of Market Risk, Head of Model Risk, CFO, Internal Audit*`,

  m2_validation_scope_appendix: `# VaR Model Validation — Scope and Methodology Appendix

*Model Validation Unit | CONFIDENTIAL*

---

## Appendix A: Validation Scope Definition

### A.1 In-Scope Components

- **Methodology Review:** Historical simulation approach, risk factor selection/mapping, aggregation, stressed VaR design
- **Documentation Review:** Model specification, mapping tables, backtesting protocol, change log
- **Quantitative Testing:** Independent replication (R-based; results matched to within 0.3%); sensitivity analysis; P&L attribution sample (30-day sample)

### A.2 Out-of-Scope Components

**The following were explicitly excluded per the Validation Scoping Memorandum agreed with the Head of Model Risk:**

1. **Production data pipeline review** — Feed-level data sourcing, transformation, and loading. MVU's replication used model specification inputs, not production feed data.

2. **As-implemented vs. as-designed verification** — MVU did not access the production calculation environment. The validation confirms that the model *as documented* performs as specified; it does not verify that the production implementation matches the documentation in all respects.

3. **Actual use review** — How VaR outputs are used at the desk level, including informal adjustments, alternative metrics, or treatment of VaR limits in practice.

4. **Operational controls review** — Daily operational processes, exception handling in the data pipeline, manual workarounds.

5. **Correlation between validation findings and operational exceptions** — MVU did not investigate whether operational issues (e.g., data feed lags) may be contributing to backtesting exceptions.

### A.3 Scope Rationale

The scoping decision reflects resource constraints and established division of responsibilities in NBGB's model risk framework. MVU's view is that its validation provides rigorous assurance over the core model methodology. Comprehensive end-to-end assurance requires coordination with Market Risk Technology and Internal Audit.

---

## Appendix C: Change Review (6 Months Ago)

A minor model change review was completed for recalibration of equity derivatives proxy risk factors. **Scope: parameter update review only.** Full methodology re-review not triggered per model change policy (threshold: >15% capital impact). The recalibration affected approximately 6% of aggregate VaR.

---

> **Note:** This appendix was not included in the version of the validation report circulated to the Trading Risk Committee or the Model Risk Committee. The executive summary was circulated; this appendix was retained in MVU's working file.`,

  m2_data_lineage: `# NorthBridge Global Bank — VaR Data Lineage and Process Map

*Market Risk Technology | Confidential*

---

## Position Data Flows

| Desk | Source System | Latency | Reconciliation |
|------|--------------|---------|----------------|
| U.S. Rates | SUMMIT / Murex | Same-day | Automated |
| G10 FX | Murex | Same-day | Automated |
| IG Credit | SUMMIT | Same-day | Automated |
| Equity Derivatives | EQ-Prime (internal) | Same-day | Automated |
| **Structured Solutions / Exotics** | **SolveX (legacy)** | **T+1 lag** | **Manual — see Note** |

### Structured Solutions Feed Note
The SolveX system operates on a T+1 data delivery schedule due to manual processing steps in the back-office workflow. Positions from this desk are included in the VaR calculation using **prior-day data**. A manual reconciliation is performed each morning; material intraday changes are applied as manual adjustments.

**Current status:** Classified as operational exception — logged 8 months ago (Issue MRM-2024-07). Remediation requires system migration, estimated Q3.

**Documentation status:** The manual adjustment methodology is **not formally documented** in the VaR model's operating procedures. The process is known to the Data Operations team but has not been reviewed by Model Validation.

---

## Market Data Flows

| Data Type | Source | Backup |
|-----------|--------|--------|
| Equity prices / vol surfaces | Bloomberg / ICE via MarketData Hub | Reuters |
| Interest rate curves | Bloomberg | Internal interpolation |
| FX | Bloomberg | Reuters |
| Credit spreads | Markit / Bloomberg | None identified |
| **Structured product risk factors** | Bloomberg + **manual override** | Manual proxy |

**Note:** For complex products lacking liquid market data, proxy risk factors are applied. The proxy mapping table was last formally reviewed 14 months ago. **No systematic process exists for reviewing proxy adequacy when new product types are added to the book.**

---

## Known Gaps

| Gap | Status | Owner |
|-----|--------|-------|
| Structured solutions T+1 feed | Open — Q3 | D. Cho |
| Manual adjustment documentation | Open — not tracked | D. Cho |
| Proxy mapping review cadence | Open — no formal process | Market Risk Analytics |
| **Dashboard version label inconsistency** | **Open — overdue** | D. Cho |

*Dashboard: portal version v2.0; PDF report header v2.1 — formatting update pending.*`,

  m2_prior_issue_closure: `# NorthBridge Global Bank — Issue Closure Memorandum
## Issue ID: MRM-2023-04 | CONFIDENTIAL

**Issue Title:** Backtesting Exception Documentation and Escalation
**Source:** Federal Reserve Horizontal Review
**Closure Date:** 14 months ago
**Closed By:** Elena Park, Head of Market Risk
**Reviewed By:** Robert Hale, Internal Audit (procedural review)

---

## Summary of Original Finding

The prior horizontal review identified that NBGB's process for reviewing and escalating recurring backtesting exceptions did not consistently meet the expectations in the bank's Market Risk Policy. Specifically: attribution analysis was insufficient, and CRO escalation was not performed during amber-zone periods.

## Remediation Actions Taken

**Action 1: Policy Revision**
Market Risk Policy updated to include:
- Mandatory attribution template for all amber-zone months (within 15 business days)
- Explicit CRO escalation requirement for amber-zone periods exceeding two consecutive months
- Defined TRC reporting format

*Policy version: MRP v8.3 → v8.4. Effective date: 13 months ago.*

**Action 2: Attribution Template Implementation**
Standard attribution template developed and distributed to desk risk officers.

**Action 3: Senior Attestation**
Elena Park provided written attestation that policy revisions had been implemented and staff trained.

---

## Internal Audit Review

Internal Audit reviewed the closure documentation and confirmed:
- Policy revision completed and approved
- Attribution template documented and distributed
- Senior attestation provided

**Audit notation:** *"This review confirms procedural completion of the remediation commitments. An effectiveness review of the policy change in practice has not been scheduled as part of this closure."*

---

## Closure Determination

Issue MRM-2023-04 is **closed** effective 14 months ago.

---

> **Compare with the exception log:** The attribution template was applied in 1 of 6 subsequent amber months. CRO escalation was not performed during two subsequent trigger periods. The policy was updated; the behavior was not.`,

  m2_internal_audit: `# Internal Audit — Market Risk Framework Review (Excerpt)

*Completed: 9 months ago | CONFIDENTIAL*

---

## Scope

This review covered NBGB's market risk governance framework, including VaR model governance, limit management, and TRC oversight effectiveness.

**Not included:** Full re-examination of VaR model methodology (covered by Model Validation); detailed review of technology/data infrastructure (deferred to a planned separate technology audit).

---

## Finding IA-MR-2024-01: VaR System Access Controls

**Rating:** Satisfactory with Observations

Access controls reviewed. Quarterly access reviews completed for 3 of 4 quarters; one missed quarter remediated retroactively. No inappropriate access identified.

*Status: Closed.*

---

## Finding IA-MR-2024-02 (Observation): Model Validation Coverage

**Rating:** Observation (Non-Cited)

Audit noted that the model validation scope did not explicitly include review of the production data pipeline or end-to-end implementation verification. **It is not clear that any function currently performs this review systematically.**

*Management response: Head of Model Risk acknowledged the observation; guidance clarifying implementation review responsibilities to be included in a policy update. Timeline: 12 months. Logged as MRM-2024-09.*

---

## Observation: Exception Governance — Effectiveness Review

Audit noted that Issue MRM-2023-04 was formally closed 14 months ago based on policy revision and attestation. **Audit has not yet conducted an effectiveness review to confirm the revised policy is being followed in practice.** This is included in audit's planning for the next annual cycle, subject to resource availability.

*No formal finding raised. Noted for planning purposes.*

---

## Overall Assessment: **Broadly Satisfactory**

No material control failures identified in this review cycle.

---

> **Note:** The planned technology-focused audit covering VaR data infrastructure has been deferred due to competing audit priorities. Current estimate: 6–12 months.`,

  m2_self_assessment: `# Market Risk Self-Assessment Memorandum

*Prepared by: Elena Park, Head of Market Risk | Examination Preparation | CONFIDENTIAL*

---

## Overall Assessment: **Strong**

Management assesses VaR governance at NorthBridge as strong, reflecting:

- A well-documented and current model methodology
- Completed and satisfactory independent validation (14 months ago)
- Active backtesting monitoring with committee-level oversight
- Policy remediation completed following prior supervisory feedback
- Experienced and well-resourced risk management team

## Backtesting and Exception Management

Backtesting exceptions over the past 12 months have been driven primarily by challenging market conditions, particularly in the equity derivatives desk. Management's view:

1. Exception counts are consistent with expected statistical behavior of the historical simulation model in volatile environments.
2. The model's performance does not indicate a fundamental model deficiency.
3. Escalation and attribution practices have been strengthened following the prior supervisory observation.
4. The Trading Risk Committee receives regular updates and exercises appropriate oversight.

## Validation and Model Risk

The most recent full validation (14 months ago) confirmed the model's conceptual soundness. A minor model change review was completed 6 months ago. Management is satisfied that the model risk framework provides appropriate assurance.

## Known Operational Items

Management acknowledges the following open operational items, **none of which management assesses as materially impacting VaR accuracy:**

- Structured solutions data feed (T+1 lag): Manual compensating control in place. Remediation on track.
- Dashboard version labeling: Housekeeping item. No substantive impact.

## Conclusion

Management is confident that NorthBridge's VaR governance framework is effective, well-controlled, and operating within regulatory expectations.`,

  m3_email_chain: `# Internal Email Chain — EQ Derivatives Exception Discussion

*Obtained via examination request | CONFIDENTIAL*

---

**From:** Marcus Levin → Elena Park
**Subject:** EQ Deriv exceptions — Month -3 update

Elena —

Wanted to flag: we're at two consecutive amber months again. Per the updated policy, we should be escalating to the CRO if this continues. Month -2 would be the trigger.

The attribution for the major events is mostly done — the correlation shock story holds for the big ones. But I want to flag that Sarah's desk has added some new structures in the past 6 months that I'm not totally comfortable the VaR model is capturing well. The proxy mappings haven't been updated since the validation 14 months ago.

Let me know how you want to handle the committee discussion next week.

Marcus

---

**From:** Elena Park → Marcus Levin
**Subject:** RE: EQ Deriv exceptions — Month -3 update

Marcus —

Understood. My read is that we're in a challenging environment and the committee needs to see this in context. I don't think we're at a point where CRO escalation is warranted — the rolling count should normalize as the volatility period ages out of the 250-day window.

On the proxy mappings — that's a valid point. Can you put together a note? I'd want to understand the magnitude before escalating it. Let's discuss before the TRC.

On the committee paper: let's present this as continued monitoring with the environmental attribution. Keep it factual. **We don't need to create more concern than the data warrants.**

EP

---

**From:** Marcus Levin → Elena Park
**Subject:** RE: RE: EQ Deriv exceptions

Got it. Will prep the attribution summary for TRC.

On the proxy point — I'll put together a quick note, but I want to flag that if we're relying on those proxies and the model hasn't been assessed against the new product types, that's something Priya's team should probably look at. Worth a conversation with her.

M

---

**From:** Elena Park → Marcus Levin
**Subject:** RE: RE: RE:

Agreed. Add it to the MRC agenda for next month — "proxy mapping adequacy for new structures." Let's get Priya's view. I'll mention it to her informally before then.

On the TRC paper — let's keep it as drafted.

EP

---

> *Note: The MRC agenda item on proxy mapping adequacy does not appear in the MRC minutes obtained. The informal conversation between E. Park and P. Raman has not been documented.*`,

  m3_closing_prep: `# Closing Meeting Preparation — Project Asterion

*Internal use only | STRICTLY CONFIDENTIAL | Prepared by E. Park*

---

## Issue 1: Backtesting Exception Governance

**Likely examiner concern:** Recurring amber-zone periods without formal escalation or rigorous attribution.

**Management position:**
- Exceptions are within expected statistical tolerances for historical simulation in volatile environments.
- Attribution confirms environmental drivers — not model failures.
- Policy remediation from the prior finding was completed and validated by internal audit.
- TRC received regular updates; oversight was active.
- **Policy escalation trigger language is subject to interpretation regarding "rolling" vs. "calendar month" for consecutive amber thresholds.** Management interpreted conservatively.

**Concession available:** Attribution template application was inconsistent; will commit to improved cadence.

**Do not concede:** That committee oversight was inadequate or that escalation was required.

---

## Issue 2: Validation Scope

**Likely examiner concern:** Validation did not cover implementation or actual use.

**Management position:**
- Validation was conducted in accordance with SR 11-7 and MRM policy.
- Scope was appropriate for a methodology validation. Implementation and use review are separate functions.
- The division of responsibilities is documented in policy.
- The recent internal audit observation is acknowledged and being remediated (MRM-2024-09).

**Concession available:** Overall assurance framework has a gap in implementation review; being addressed.

**Do not concede:** That the validation itself was deficient.

---

## Issue 3: Prior Issue Closure

**Likely examiner concern:** Closure was procedural; practice did not change.

**Management position:**
- Closure met all procedural requirements; reviewed by internal audit.
- Attribution template inconsistency post-closure reflects operational challenges during a volatile period, not governance failure.

---

## Red Herring: Version Labeling

If raised: Acknowledge as housekeeping. No substantive impact. Closure in progress.

---

## Tone Guidance

Professional, constructive, not defensive. Acknowledge where appropriate; push back where evidence supports.`,

  m3_supplemental_validation: `# Supplemental Validation Note — Equity Derivatives Proxy Mapping Review

*Prepared by: Priya Raman, Model Validation Lead | In response to examination inquiry | CONFIDENTIAL*

---

## Purpose

This note was prepared in response to the examination team's inquiry regarding proxy risk factor mappings for structured equity products added to the desk's book in the past 18 months.

## Background

The primary validation (14 months ago) reviewed proxy mappings for the Equity Derivatives book as it existed at that time. **The validation did not assess product types added subsequently.**

## Current Preliminary Assessment

**Product types added in the past 18 months:**
- Variance dispersion structures (3 structures, ~$180M notional)
- Cross-asset correlation notes (2 structures, ~$90M notional)
- Custom vol surface products (4 structures, ~$240M notional)

**Proxy mapping review:**

- *Variance dispersion structures:* Existing proxies do not specifically address these. Currently mapped to standard variance swap proxies — **may not adequately capture the cross-underlying correlation sensitivity of the actual structures.**

- *Cross-asset correlation notes:* Mapped to generic correlation proxies derived from historical index correlation. Adequacy for the specific correlation structures has not been formally assessed.

- *Custom vol surface products:* Mappings appear adequate for simpler examples; two of four may be using oversimplified proxies.

**Preliminary conclusion:** A targeted re-review of proxy mappings for these product types is warranted. MVU recommends a focused review within 90 days.

**Caveat:** This is a preliminary desk review, not a formal validation finding.

---

## Relevance to Exception Pattern

MVU notes, for information only: if proxy mappings are inadequate for these product types, the VaR calculation may be **underestimating risk** for those positions, which could contribute to excess losses relative to VaR estimates (backtesting exceptions). **This connection has not been formally assessed.**

---
*Distribution: Examination team, Market Risk Management*`
};

export function getArtifactContent(id: string): string {
  return content[id] || `*Content for artifact "${id}" is not available in this build.*`;
}
