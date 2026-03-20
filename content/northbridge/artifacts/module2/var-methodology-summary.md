---
id: m2_var_methodology
moduleId: 2
title: "VaR Methodology Summary"
type: Methodology Document
tags: [methodology, VaR, model, historical simulation]
---

# NorthBridge Global Bank — VaR Methodology Summary
## Market Risk Model Documentation | Version 4.2

---

## 1. Model Overview

NorthBridge calculates Value-at-Risk (VaR) using a **historical simulation** approach. The model produces a daily VaR estimate at the 99th percentile confidence level with a 10-business-day holding period (calculated as 1-day VaR scaled by √10 for regulatory capital purposes).

The VaR model covers all material trading positions across the bank's covered businesses: U.S. Rates, G10 FX, IG Credit, Equity Derivatives, and Structured Solutions.

## 2. Historical Simulation Approach

**Lookback window:** 500 business days (~2 years of trading history)
**Scenario weighting:** Equal-weighted (unweighted historical simulation)
**Risk factor mapping:** Positions mapped to approximately 1,800 risk factors across asset classes

**Process:**
1. Daily position data extracted from trading systems
2. Positions mapped to relevant risk factors
3. Historical risk factor returns applied to current positions to generate 500 P&L scenarios
4. VaR estimated as the 5th-worst loss in the 500-scenario distribution (99th percentile)

## 3. Risk Factor Coverage

| Asset Class | Primary Risk Factors | Coverage |
|-------------|---------------------|----------|
| Rates | Yield curves (USD, EUR, GBP, JPY) | Complete |
| FX | Spot rates, vol surfaces | Complete |
| Credit | Spread curves, credit indices | Near-complete |
| Equity | Equity indices, single-name vols | Complete |
| Structured / Exotics | Correlation, implied vol surface | Partial — see Note 1 |

**Note 1:** Risk factor coverage for structured products and exotic derivatives is an area of ongoing development. Certain complex products in the Structured Solutions book are mapped to proxy risk factors where direct historical data is unavailable. The adequacy of these proxy mappings was reviewed as part of the prior model validation.

## 4. Data Inputs

Position data is sourced from the bank's front-office trading systems and aggregated in the market risk calculation engine (MRC-Engine v3.4). Market data (prices, rates, vol surfaces) is sourced from the bank's market data platform (MarketData Hub).

**Known operational dependency:** The structured solutions position feed runs on a T+1 basis rather than same-day. An interim manual adjustment process is in place pending system migration. *See: Data Lineage / Process Map for details.*

## 5. Backtesting Framework

Daily backtesting compares 1-day 99th percentile VaR to actual P&L (clean P&L basis — fees and intraday transactions excluded). Results are logged in the exception management system and reported monthly to the Trading Risk Committee.

Basel exception zone thresholds apply. Exception analysis methodology: management judgment and qualitative attribution. Formal quantitative attribution template introduced in updated policy (implemented 13 months ago).

## 6. Capital Calculation

Regulatory capital is calculated as the higher of:
- Previous day's VaR × multiplication factor (currently 3.0, no add-on)
- Average VaR over preceding 60 days × multiplication factor

Stressed VaR is calculated separately using a 12-month stressed scenario period (2008–2009 financial crisis).

---

*Document owner: Model Risk Management | Last reviewed: 14 months ago (full validation) | Minor recalibration review: 6 months ago*
