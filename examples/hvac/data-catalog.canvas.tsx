import {
  Stack, Row, Grid, H1, H2, H3, Text, Stat, Card, CardHeader, CardBody,
  Table, Divider, Callout, Pill, Spacer,
} from "cursor/canvas";

// Client portfolio totals — matched to share-of-wallet canvas
const totalWallet = 13398000;
const totalRevenue = 5719000;
const fmt = (n: number) => n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : `$${(n / 1000).toFixed(0)}K`;

const catalog = [
  {
    file: "Customer / CRM Export", uploaded: "customers_HVAC Client.csv", sowAspect: "Wallet Sizing", lever: "All levers",
    purpose: "Provides the customer roster and the inputs the agent uses to calculate wallet size. The agent derives the wallet estimate — do NOT upload a pre-calculated figure.",
    criticalFields: [
      { field: "customer_id", why: "Join key across all files" },
      { field: "customer_name", why: "Human-readable label" },
      { field: "segment", why: "Drives should-share targets and analysis tier (Key Account, Mid-Market, Transactional)" },
      { field: "region", why: "Required for regional TAM/SAM allocation" },
      { field: "industry", why: "Used to select the correct wallet estimation formula for that account" },
    ],
    niceToHave: ["number_of_sites", "sq_footage", "unit_count", "employee_count", "incumbent_competitor"],
    status: "Uploaded",
    gap: "Wallet now agent-calculated — wallet is now agent-calculated using a user-provided industry formula.",
  },
  {
    file: "Revenue Actuals", uploaded: "revenue_actuals_HVAC client.csv", sowAspect: "Current Share Calculation", lever: "Sales · Pricing",
    purpose: "The numerator of SOW. Enables current share calculation by customer, product category, region, and time period. Also reveals cross-sell gaps where revenue is zero.",
    criticalFields: [
      { field: "customer_id", why: "Join to customer wallet and contracts" },
      { field: "year / quarter", why: "Trend analysis; identify seasonality and growth" },
      { field: "product_category", why: "Reveals which service lines are captured vs. absent (cross-sell gaps)" },
      { field: "revenue", why: "SOW numerator — the dollar amount earned" },
    ],
    niceToHave: ["cost_of_goods", "margin", "technician_id", "job_type"],
    status: "Uploaded",
    gap: "No cost/margin data — SOW is revenue-based only; cannot measure profit share of wallet",
  },
  {
    file: "Contracts", uploaded: "contracts_HVAC Client.csv", sowAspect: "Contract Health Evaluation", lever: "Contract Health Evaluation",
    purpose: "Shows what revenue is locked in vs. at risk. Contract type (service agreement vs. T&M) predicts wallet capture stability.",
    criticalFields: [
      { field: "customer_id", why: "Join to customer and revenue" },
      { field: "contract_type", why: "Service Agreement = locked recurring wallet; T&M = volatile, at risk of loss" },
      { field: "contract_value", why: "Committed revenue; compare to actual to find over/under-performance" },
      { field: "start_date / end_date", why: "Renewal timeline — when is the wallet at risk?" },
      { field: "status", why: "Active / At Risk / Renewal Due — direct action signal" },
      { field: "discount_pct", why: "Pricing lever — are discounts buying loyalty or just margin erosion?" },
    ],
    niceToHave: ["auto_renew_flag", "contract_term_months", "escalation_clause"],
    status: "Uploaded",
    gap: "No multi-year contract history — cannot trend whether account health is improving or deteriorating",
  },
  {
    file: "Pipeline", uploaded: "pipeline__HVAC Client.csv", sowAspect: "Forward-Looking SOW", lever: "Sales",
    purpose: "Projects future SOW improvement. Pipeline coverage ratio (pipeline value ÷ uncaptured wallet) shows whether sales effort is proportionate to the opportunity.",
    criticalFields: [
      { field: "customer_id", why: "Join to wallet to compute pipeline coverage %" },
      { field: "value", why: "Dollar size of opportunity" },
      { field: "product_category", why: "Which wallet categories are being pursued" },
      { field: "stage", why: "Probability weighting; separates near-term close from early-stage" },
      { field: "expected_close_date", why: "When will SOW improve — revenue timing" },
    ],
    niceToHave: ["probability_pct", "owner", "next_step", "competitive_situation"],
    status: "Uploaded",
    gap: "No probability % per stage — cannot compute weighted pipeline value; stage used as proxy",
  },
  {
    file: "Win / Loss Log", uploaded: "win_loss_HVAC Client.csv", sowAspect: "Competitive Wallet Displacement", lever: "Sales · Marketing · Pricing",
    purpose: "Explains where wallet is going and why. Loss reasons map directly to growth levers.",
    criticalFields: [
      { field: "customer_id", why: "Maps competitive losses to specific wallet gaps" },
      { field: "outcome", why: "Won / Lost — base win rate calculation" },
      { field: "reason", why: "Root cause of loss — directly maps to which lever to pull" },
      { field: "competitor", why: "Who is holding the wallet we don't have" },
      { field: "value", why: "Dollar size of the lost opportunity" },
      { field: "product_category", why: "Which service line the competitor is winning in" },
    ],
    niceToHave: ["decision_maker", "deal_length_days", "previous_incumbent", "next_review_date"],
    status: "Uploaded",
    gap: "Small sample (20 deals) — loss reason patterns directionally valid but not statistically significant",
  },
  {
    file: "Pricing / Deal Data", uploaded: "pricing__HVAC Client.csv", sowAspect: "Pricing Lever Analysis", lever: "Pricing",
    purpose: "Shows the gap between list and quoted price by customer and segment. Reveals whether discounts are strategic or reactive.",
    criticalFields: [
      { field: "customer_id", why: "Map discounts to SOW and contract health" },
      { field: "product_category", why: "Are discounts concentrated in specific service lines?" },
      { field: "list_price / quoted_price", why: "Actual discount depth per deal" },
      { field: "discount_pct", why: "Quick comparison across customers and segments" },
      { field: "segment", why: "Are Key Accounts being over-discounted vs. Transactional?" },
    ],
    niceToHave: ["approved_by", "competitive_situation", "deal_outcome", "margin_impact"],
    status: "Uploaded",
    gap: "No deal outcome linked — cannot determine if discounting actually wins or retains wallet",
  },
  {
    file: "Market Sizing", uploaded: "market_sizing_HVAC Client.csv", sowAspect: "SAM Baseline & Regional Opportunity", lever: "All levers (context)",
    purpose: "Provides TAM and SAM by region and product category to contextualize wallet against the broader addressable market.",
    criticalFields: [
      { field: "region", why: "Allocates market opportunity to client's operating geography" },
      { field: "product_category", why: "Which service lines have the most market headroom" },
      { field: "tam_millions", why: "National addressable market — upper bound of opportunity" },
      { field: "sam_millions", why: "Filtered market accounting for client's coverage and capability" },
    ],
    niceToHave: ["market_growth_rate", "competitor_share_pct", "year"],
    status: "Uploaded",
    gap: "No year field — cannot trend SAM growth; static snapshot only",
  },
  {
    file: "Should-Share Targets", uploaded: "Not yet provided", sowAspect: "Gap-to-Target Calculation", lever: "All levers",
    purpose: "The target SOW percentage by customer segment. Should-share converts SOW from a diagnostic into a goal with a measurable dollar gap.",
    criticalFields: [
      { field: "segment", why: "Different targets for different tiers — Key Accounts should be held to higher share" },
      { field: "should_share_pct", why: "The target — used to compute the dollar gap from current to goal" },
    ],
    niceToHave: ["rationale", "timeframe", "benchmark_source"],
    status: "Missing",
    gap: "Must be provided by the client or set based on industry benchmarks. This unlocks gap-to-target analysis on the SOW canvas.",
  },
];

export default function DataCatalog() {
  return (
    <Stack gap={28} style={{ padding: 28, maxWidth: 1100 }}>
      <Stack gap={4}>
        <H1>Client Data Catalog</H1>
        <Text tone="secondary">Every data input required for Share of Wallet analysis — what SOW aspect it supports, which growth lever it informs, and which fields are critical vs. optional. Industry: HVAC Aftermarket Services · Simulated engagement data for reference only.</Text>
      </Stack>

      <Grid columns={5} gap={16}>
        <Card><CardBody><Stat value="7" label="Total Data Files Required" /></CardBody></Card>
        <Card><CardBody><Stat value="6" label="Files Uploaded" tone="success" /></CardBody></Card>
        <Card><CardBody><Stat value={fmt(totalWallet)} label="Total Customer Wallet" tone="info" /></CardBody></Card>
        <Card><CardBody><Stat value={fmt(totalRevenue)} label="Current Revenue" tone="success" /></CardBody></Card>
        <Card><CardBody><Stat value="1 Missing" label="Critical Gap: Should-Share" tone="danger" /></CardBody></Card>
      </Grid>

      <Callout tone="warning" title="One critical input is missing: Should-Share Targets">
        Without target SOW percentages by segment, the analysis shows current state but cannot measure the gap to goal.
      </Callout>

      <Divider />

      {catalog.map((item) => (
        <Card collapsible defaultOpen={item.status === "Missing"}>
          <CardHeader trailing={<Row gap={8} align="center"><Pill size="sm">{item.sowAspect}</Pill><Pill size="sm" active={item.status === "Uploaded"}>{item.status}</Pill></Row>}>{item.file}</CardHeader>
          <CardBody>
            <Stack gap={14}>
              {item.uploaded !== "Not yet provided" && <Text size="small" tone="tertiary">File: {item.uploaded}</Text>}
              <Text tone="secondary">{item.purpose}</Text>
              <Grid columns={2} gap={20}>
                <Stack gap={6}>
                  <Text weight="semibold" size="small">Critical Fields</Text>
                  <Table headers={["Field", "Why It Matters"]} columnAlign={["left", "left"]} framed rows={item.criticalFields.map((f) => [<Text size="small" weight="semibold">{f.field}</Text>, <Text size="small" tone="secondary">{f.why}</Text>])} />
                </Stack>
                <Stack gap={12}>
                  <Stack gap={6}><Text weight="semibold" size="small">Nice to Have</Text><Stack gap={3}>{item.niceToHave.map((f) => <Text size="small" tone="tertiary">{f}</Text>)}</Stack></Stack>
                  <Stack gap={4}><Text weight="semibold" size="small">Known Gap</Text><Text size="small" tone="secondary">{item.gap}</Text></Stack>
                  <Stack gap={4}><Text weight="semibold" size="small">Growth Lever</Text><Pill size="sm">{item.lever}</Pill></Stack>
                </Stack>
              </Grid>
            </Stack>
          </CardBody>
        </Card>
      ))}

      <Divider />

      <Stack gap={10}>
        <H2>Quick Reference</H2>
        <Table
          headers={["File", "SOW Aspect", "Primary Lever(s)", "Status", "Biggest Gap"]}
          columnAlign={["left", "left", "left", "left", "left"]}
          striped
          rowTone={catalog.map((c) => c.status === "Missing" ? "danger" as const : undefined)}
          rows={catalog.map((c) => [c.file, c.sowAspect, c.lever, <Pill size="sm" active={c.status === "Uploaded"}>{c.status}</Pill>, c.gap.split("—")[0].trim()])}
        />
      </Stack>

      <Text tone="tertiary" size="small">
        Industry: HVAC Aftermarket Services · FY2024 · Simulated engagement data for reference only.
      </Text>
    </Stack>
  );
}
