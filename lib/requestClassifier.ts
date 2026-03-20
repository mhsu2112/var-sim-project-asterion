import type { RequestCategory } from '@/types/scenario';

interface ClassificationResult {
  category: RequestCategory;
  response: string;
  artifactUnlocked?: string;
}

const HIGH_VALUE_KEYWORDS = [
  'exception log', 'backtesting exception', 'attribution', 'trc minutes', 'trading risk committee',
  'validation scope', 'scope appendix', 'implementation', 'actual use', 'prior closure',
  'issue closure', 'cro escalation', 'escalation', 'data lineage', 'data pipeline',
  'remediation', 'effectiveness', 'prior finding', 'audit', 'mrc', 'model risk committee',
  'proxy mapping', 'structured solutions', 'data feed', 'manual adjustment'
];

const SOMEWHAT_RELEVANT_KEYWORDS = [
  'methodology', 'model documentation', 'backtesting', 'var', 'risk factor',
  'governance', 'committee', 'policy', 'limit', 'breach', 'self-assessment',
  'validation report', 'audit report', 'minutes', 'org chart'
];

const RED_HERRING_KEYWORDS = [
  'version', 'formatting', 'dashboard label', 'version number', 'v2.0', 'v2.1', 'v1.9',
  'label', 'header', 'template format', 'color', 'font'
];

const OVERLY_BROAD_KEYWORDS = [
  'everything', 'all documents', 'all emails', 'complete files', 'entire history',
  'all data', 'full access', 'everything related'
];

export function classifyRequest(requestText: string): ClassificationResult {
  const text = requestText.toLowerCase();

  // Check for overly broad first
  if (OVERLY_BROAD_KEYWORDS.some(kw => text.includes(kw))) {
    return {
      category: 'overly_broad',
      response: "That request is quite broad. Could you be more specific about which documents or data you need and why? Broad requests tend to generate large volumes of material that may not be the most productive use of examination time. We'll provide a general index of available materials for your review.",
    };
  }

  // Red herring check
  if (RED_HERRING_KEYWORDS.some(kw => text.includes(kw)) &&
      !HIGH_VALUE_KEYWORDS.some(kw => text.includes(kw))) {
    return {
      category: 'red_herring',
      response: "We can provide the dashboard version history and formatting documentation. Note that the version labeling discrepancy you may have noticed is a housekeeping item — the same content underlies all three version-labeled documents. We'll include the clarification in our response.",
    };
  }

  // Count high-value keyword matches
  const highValueMatches = HIGH_VALUE_KEYWORDS.filter(kw => text.includes(kw));
  const somewhatRelevantMatches = SOMEWHAT_RELEVANT_KEYWORDS.filter(kw => text.includes(kw));

  if (highValueMatches.length >= 2) {
    return {
      category: 'highly_relevant',
      response: buildHighValueResponse(highValueMatches),
    };
  }

  if (highValueMatches.length === 1) {
    return {
      category: 'highly_relevant',
      response: buildHighValueResponse(highValueMatches),
    };
  }

  if (somewhatRelevantMatches.length >= 1) {
    return {
      category: 'somewhat_relevant',
      response: "We're preparing the requested materials. The documents you've identified are relevant to the examination scope. We'll have them to you within one business day.",
    };
  }

  return {
    category: 'low_value',
    response: "We can accommodate this request, though it may not be the highest-priority material for your examination scope. We'll include it in our next document production.",
  };
}

function buildHighValueResponse(matchedKeywords: string[]): string {
  const responses: string[] = [
    "This is a well-targeted request. We're pulling the relevant materials now."
  ];

  if (matchedKeywords.some(kw => ['exception log', 'backtesting exception', 'attribution'].includes(kw))) {
    responses.push("The backtesting exception log and attribution records will be provided, including the detail-level exception entries for the past 12 months.");
  }

  if (matchedKeywords.some(kw => ['trc minutes', 'trading risk committee'].includes(kw))) {
    responses.push("Trading Risk Committee minutes for the relevant period are being compiled.");
  }

  if (matchedKeywords.some(kw => ['validation scope', 'scope appendix', 'implementation', 'actual use'].includes(kw))) {
    responses.push("The validation scope documentation, including the scope appendix, will be provided. Note that the appendix was not included in the version circulated to committees — we will ensure you receive the full working document.");
  }

  if (matchedKeywords.some(kw => ['prior closure', 'issue closure', 'remediation'].includes(kw))) {
    responses.push("The closure memorandum for MRM-2023-04, including supporting documentation, will be provided.");
  }

  if (matchedKeywords.some(kw => ['data lineage', 'data pipeline', 'data feed', 'manual adjustment'].includes(kw))) {
    responses.push("The data lineage and process map documentation will be provided. Note that some operational process documentation is maintained informally — we'll provide what exists.");
  }

  return responses.join(' ');
}
