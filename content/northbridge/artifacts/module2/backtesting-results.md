---
id: m2_backtesting_results
moduleId: 2
title: "Backtesting Results Pack — Rolling 12 Months"
type: Quantitative Report
tags: [backtesting, exceptions, results, performance]
flagToSet: noticedExceptionPattern
contradicts: [m2_trc_minutes]
---

# NorthBridge Global Bank — VaR Backtesting Results
## Rolling 12-Month Summary | Prepared by Market Risk Analytics

---

## 1. Aggregate Exception Summary

| Period | Total Exceptions | Desk Breakdown | Basel Zone |
|--------|-----------------|----------------|------------|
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

**Rolling 250-day exception count at current date:** 8 exceptions (Amber zone — first amber classification this rolling year based on current 250-day window calculation)

---

## 2. Key Observations

**Equity Derivatives desk** is the consistent exception source, present in 11 of 12 months. Management commentary attributes exceptions primarily to realized volatility exceeding historical VaR scenarios during turbulent market periods.

**Credit desk** exceptions have increased in the most recent three months, coinciding with credit spread widening.

**Rates desk** exceptions are infrequent and appear correlated with Fed rate shock events.

**Persistent amber-zone periods:** Months -9 through -7 (three consecutive amber months) and Months -4 through -2 (three consecutive amber months).

---

## 3. Management Commentary

*"Exception patterns reflect challenging market conditions. Historical simulation's equal-weighting approach underweights recent volatility events relative to the stress-period scenarios. Management is satisfied that exceptions are within expected bands and do not indicate model inadequacy. Equity Derivatives desk exceptions are consistent with the desk's complex product profile and are being monitored within the existing framework."*

---

## 4. Comparison to Policy Requirements

| Requirement | Policy Standard | Actual Practice |
|-------------|----------------|-----------------|
| Attribution analysis for amber months | Within 15 business days | Qualitative summary provided; formal attribution template applied in 2 of 6 amber months |
| CRO escalation for >2 consecutive amber months | Required | Not triggered; management judgment that rolling-window count did not meet trigger threshold |
| TRC reporting | Monthly | Consistent |

---

*Note: Attribution analyses for amber months are maintained separately in the exception management log. The formal attribution template (introduced 13 months ago) has been applied inconsistently. Management is reviewing template application going forward.*
