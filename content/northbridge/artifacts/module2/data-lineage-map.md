---
id: m2_data_lineage
moduleId: 2
title: "VaR Data Lineage and Process Map"
type: Technical Process Document
tags: [data, lineage, operations, feeds, infrastructure]
flagToSet: danielRevealedDataGap
---

# NorthBridge Global Bank — VaR Data Lineage and Process Map
## Prepared by: Market Risk Technology | Confidential

---

## 1. Overview

This document describes the data flow from source trading systems through to the VaR calculation engine and reporting outputs.

## 2. Position Data Flows

| Desk | Source System | Feed Frequency | Latency | Reconciliation Method |
|------|--------------|----------------|---------|----------------------|
| U.S. Rates | SUMMIT / Murex | Real-time intraday; EOD batch | Same-day | Automated; daily break report |
| G10 FX | Murex | Real-time intraday; EOD batch | Same-day | Automated; daily break report |
| IG Credit | SUMMIT | EOD batch | Same-day | Automated; daily break report |
| Equity Derivatives | Internal (EQ-Prime) | EOD batch | Same-day | Automated; daily break report |
| Structured Solutions / Exotics | Legacy custom system (SolveX) | **EOD batch — T+1 lag** | **T+1** | **Manual — see Note 1** |

### Note 1: Structured Solutions Feed
The SolveX system operates on a T+1 data delivery schedule due to manual processing steps in the back-office workflow. Positions from this desk are included in the VaR calculation using prior-day data. A manual reconciliation is performed each morning by the Data Operations team to identify significant intraday position changes; material changes are applied as manual adjustments to the VaR input file.

**Current status:** This feed arrangement has been classified as an operational exception since being formally logged 8 months ago (Issue MRM-2024-07). Remediation requires migration to the consolidated position management system, estimated completion Q3.

**Documentation status:** The manual adjustment methodology is not formally documented in the VaR model's operating procedures. The process is known to the Data Operations team but has not been reviewed by Model Validation.

## 3. Market Data Flows

| Data Type | Source | Provider | Frequency | Backup |
|-----------|--------|----------|-----------|--------|
| Equity prices / vol surfaces | MarketData Hub | Bloomberg / ICE | Real-time | Reuters |
| Interest rate curves | MarketData Hub | Bloomberg | Daily | Internal interpolation |
| FX spot / forward | MarketData Hub | Bloomberg | Real-time | Reuters |
| Credit spreads | MarketData Hub | Markit / Bloomberg | Daily | None identified |
| Structured product risk factors | MarketData Hub + manual override | Bloomberg (primary) | Daily | Manual proxy (see Note 2) |

### Note 2: Structured Product Risk Factors
For complex products lacking liquid market data, proxy risk factors are applied. The proxy mapping table is maintained by Market Risk Analytics. The table was last formally reviewed as part of model documentation (14 months ago). No systematic process exists for reviewing proxy adequacy when new product types are added to the structured solutions book.

## 4. VaR Calculation and Output

**Calculation engine:** MRC-Engine v3.4 (NorthBridge proprietary)
**Calculation environment:** Overnight batch; results available by 07:00 ET
**Output:** Daily VaR report (desk-level and aggregate) distributed to desk risk officers, market risk management, and risk reporting

**VaR Dashboard:** Published to internal portal as PDF and interactive dashboard (dashboard version v2.0; PDF report header version v2.1 — formatting update pending alignment)

## 5. Known Gaps and Open Items

| Gap | Status | Owner |
|-----|--------|-------|
| Structured solutions T+1 feed | Open — remediation Q3 | D. Cho |
| Manual adjustment documentation | Open — not formally tracked | D. Cho |
| Proxy mapping review process | Open — no formal cadence | Market Risk Analytics |
| Dashboard version label inconsistency | Open — overdue 30-day target | D. Cho |

---

*Document owner: Market Risk Technology | Last updated: 3 months ago*
