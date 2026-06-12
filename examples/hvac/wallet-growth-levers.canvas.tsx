import {
  Stack, Row, Grid, H1, H2, Text, Stat, Card, CardHeader, CardBody,
  BarChart, Table, Divider, Callout, Spacer, Pill, useHostTheme,
} from "cursor/canvas";

const levers = [
  {
    id: 1, lever: "Sales", opportunity: 955000, horizon: "Quick Win",
    summary: "Pipeline execution and cross-sell into zero categories.",
    initiatives: [
      { name: "Close Negotiation-Stage Pipeline", value: 240000, detail: "OPP002 Meridian PM Expansion ($75K) and OPP012 Southwest RE Renewal ($165K) are both at Negotiation. Pull forward close dates — these are within reach this quarter.", accounts: "C001, C018" },
      { name: "Close Proposal-Stage Pipeline", value: 423000, detail: "Five deals at Proposal stage: Meridian Upgrades ($180K), Pacific Coast Installation ($140K), Harbor View PM ($65K), Capital City Installation ($95K), Northgate PM Expansion ($45K). Advance all five in Q1 2025.", accounts: "C001, C004, C009, C020, C017" },
      { name: "Cross-Sell into Zero Categories", value: 292000, detail: "C003 has $0 in Installation and Upgrades despite $2.5M wallet. C007 has $0 in PM. C009 has $0 in Installation or Upgrades. These are warm accounts — no competitive barrier, just no outreach.", accounts: "C003, C007, C009, C004, C020" },
    ],
  },
  {
    id: 2, lever: "Marketing", opportunity: 167000, horizon: "Quick Win",
    summary: "Competitive positioning and reference stories to win against Carrier.",
    initiatives: [
      { name: "Systematize Response Time Win Stories", value: 95000, detail: "Response time SLA was cited as the winning reason against Carrier in two 2024 deals (C001 Emergency, C006 Emergency). Create a formal SLA comparison and reference story for use in every Carrier-competitive proposal.", accounts: "All Carrier-competitive accounts: C003, C009, C017" },
      { name: "Build PM Capability Perception at C007", value: 72000, detail: "Lost C007's PM deal because buyer 'perceived no PM capability' — not an actual gap. A case study or proof point from a similar contractor customer would likely re-open this conversation.", accounts: "C007 – Lone Star Comfort Solutions" },
    ],
  },
  {
    id: 3, lever: "Pricing", opportunity: 338000, horizon: "Medium-Term",
    summary: "Price is cited in 6 of 10 losses. Fix is strategic, not a blanket cut.",
    initiatives: [
      { name: "Bundled PM + Parts Pricing", value: 155000, detail: "C007 lost PM to a local contractor AND Parts to a local distributor — separately. A bundled PM + Parts agreement would protect both wallets and is harder to unbundle competitively.", accounts: "C007, C017, transactional accounts" },
      { name: "T&M-to-Contract Loyalty Incentive", value: 98000, detail: "Six transactional customers (C011–C016) are on T&M with zero discounts. Offering a modest rate lock (5–7%) in exchange for an annual service agreement removes the only barrier to conversion.", accounts: "C011, C012, C013, C014, C015, C016" },
      { name: "Restructure C003 Discount vs. Retention", value: 85000, detail: "C003 receives 6–8% discounts — the highest in the portfolio — yet both contracts are At Risk and Carrier has won $530K from them. Restructure as a multi-year bundle tied to service commitments.", accounts: "C003 – Great Lakes Industrial" },
    ],
  },
  {
    id: 4, lever: "Contract Health Evaluation", opportunity: 2192000, horizon: "Urgent",
    summary: "Two accounts have flagged contract status requiring immediate action. One represents $2M+ in wallet risk.",
    initiatives: [
      { name: "Defend Great Lakes Industrial (At Risk)", value: 2047000, detail: "C003 has $2.047M uncaptured wallet, both contracts At Risk (CTR005 + CTR006), and Carrier won $530K (PM + Parts) in 2024. Trane won $185K in Upgrades. Escalate to executive sponsorship before renewal window opens.", accounts: "C003 – Great Lakes Industrial" },
      { name: "Accelerate Southwest RE Renewal (Renewal Due)", value: 145000, detail: "C018's service agreement ($56K) and parts supply agreement ($89K) are both flagged Renewal Due. Link the renewal to the $165K expansion opportunity in Negotiation for a stronger total deal.", accounts: "C018 – Southwest Commercial RE" },
    ],
  },
  {
    id: 5, lever: "Operational Excellence", opportunity: 254000, horizon: "Medium-Term",
    summary: "Service delivery improvements that directly affect win rates and wallet share.",
    initiatives: [
      { name: "Proposal Turnaround Speed", value: 110000, detail: "Slow proposal turnaround was the cited reason for losing WL018 — a $210K Parts Supply deal at C003. In a competitive market where Carrier is actively pursuing C003, proposal speed is table-stakes.", accounts: "C003 — but systemic across Key Accounts" },
      { name: "Formalize SLA Terms in Service Agreements", value: 88000, detail: "Response time and parts availability were cited as win reasons for C001 (vs. Carrier) and C006 (vs. Carrier). Formalizing them makes the advantage sticky and defensible at renewal.", accounts: "C001, C006, and all future service agreement renewals" },
      { name: "Flex Contract Terms for Mid-Market", value: 56000, detail: "Lost C008 to Trane because 'contract terms too rigid.' Offering 12/24-month options (vs. rigid 36-month) at a modest price premium removes a stated objection with minimal revenue impact.", accounts: "C008 – Blue Ridge, and mid-market segment broadly" },
    ],
  },
];

const totalOpp = levers.reduce((s, l) => s + l.opportunity, 0);
const SAM = 49800000000;
const totalWallet = 13398000;
const totalRevenue = 5719000;
const totalShouldShareRevenue = 8095200;
const gapToShouldShare = Math.max(0, totalShouldShareRevenue - totalRevenue);

type HorizonType = "Urgent" | "Quick Win" | "Medium-Term";

const customerInitiatives: {
  id: string; name: string; segment: string;
  items: { lever: string; initiative: string; horizon: HorizonType }[];
}[] = [
  { id: "C003", name: "Great Lakes Industrial", segment: "Key Account", items: [
    { lever: "Contract Health Evaluation", initiative: "Defend at-risk contracts before renewal window opens", horizon: "Urgent" },
    { lever: "Sales", initiative: "Cross-sell: zero revenue in Installation and System Upgrades on $2.5M wallet", horizon: "Quick Win" },
    { lever: "Marketing", initiative: "Deploy SLA response-time story in every Carrier-competitive touchpoint", horizon: "Quick Win" },
    { lever: "Pricing", initiative: "Restructure discount structure — tie rate to multi-year service commitment", horizon: "Medium-Term" },
    { lever: "Operational Excellence", initiative: "Reduce proposal turnaround speed — cited loss reason for $210K deal", horizon: "Medium-Term" },
  ]},
  { id: "C018", name: "Southwest Commercial RE", segment: "Mid-Market", items: [
    { lever: "Contract Health Evaluation", initiative: "Accelerate renewal — link $145K contract to $165K expansion in Negotiation", horizon: "Urgent" },
    { lever: "Sales", initiative: "Close negotiation-stage pipeline ($165K expansion opportunity)", horizon: "Quick Win" },
  ]},
  { id: "C001", name: "Meridian Property Group", segment: "Key Account", items: [
    { lever: "Sales", initiative: "Close negotiation-stage pipeline: PM Expansion ($75K)", horizon: "Quick Win" },
    { lever: "Sales", initiative: "Close proposal-stage pipeline: System Upgrades ($180K)", horizon: "Quick Win" },
    { lever: "Operational Excellence", initiative: "Formalize SLA response-time terms in service agreement renewal", horizon: "Medium-Term" },
  ]},
  { id: "C009", name: "Harbor View Hospitality", segment: "Mid-Market", items: [
    { lever: "Sales", initiative: "Close proposal-stage pipeline: PM contract ($65K)", horizon: "Quick Win" },
    { lever: "Sales", initiative: "Cross-sell: zero revenue in Installation and System Upgrades", horizon: "Quick Win" },
    { lever: "Marketing", initiative: "Deploy SLA story — lost Emergency deal on price to local contractor", horizon: "Quick Win" },
  ]},
  { id: "C007", name: "Lone Star Comfort Solutions", segment: "Mid-Market", items: [
    { lever: "Marketing", initiative: "Build PM capability proof point — buyer perceived capability gap (not actual)", horizon: "Quick Win" },
    { lever: "Sales", initiative: "Cross-sell: no PM contract at all on a $480K wallet", horizon: "Quick Win" },
    { lever: "Pricing", initiative: "Introduce bundled PM + Parts agreement to protect both wallet categories", horizon: "Medium-Term" },
  ]},
  { id: "C004", name: "Pacific Coast Properties", segment: "Key Account", items: [
    { lever: "Sales", initiative: "Close proposal-stage pipeline: Installation ($140K, Q1 2025 target)", horizon: "Quick Win" },
    { lever: "Sales", initiative: "Cross-sell: no System Upgrades revenue on $1.6M wallet", horizon: "Quick Win" },
  ]},
  { id: "C017", name: "Northgate Industrial Park", segment: "Mid-Market", items: [
    { lever: "Sales", initiative: "Close proposal-stage pipeline: PM Expansion ($45K)", horizon: "Quick Win" },
    { lever: "Marketing", initiative: "Respond to Carrier bundled pricing loss with competitive bundle offer", horizon: "Quick Win" },
    { lever: "Pricing", initiative: "Deploy PM + Parts bundle to prevent further Carrier penetration", horizon: "Medium-Term" },
  ]},
  { id: "C020", name: "Capital City Properties", segment: "Mid-Market", items: [
    { lever: "Sales", initiative: "Close proposal-stage pipeline: Installation ($95K, Q1 2025 target)", horizon: "Quick Win" },
    { lever: "Sales", initiative: "Cross-sell: no Installation or Upgrades revenue captured", horizon: "Quick Win" },
  ]},
  { id: "C006", name: "Atlas Building Services", segment: "Mid-Market", items: [
    { lever: "Operational Excellence", initiative: "Formalize SLA win advantages before next renewal — Carrier active here", horizon: "Medium-Term" },
  ]},
  { id: "C008", name: "Blue Ridge Property Mgmt", segment: "Mid-Market", items: [
    { lever: "Operational Excellence", initiative: "Offer flexible contract terms (12/24-month options) — rigidity cited as loss reason", horizon: "Medium-Term" },
  ]},
  { id: "TRANS", name: "Transactional Accounts (C011–C016)", segment: "Transactional", items: [
    { lever: "Pricing", initiative: "T&M-to-contract conversion: offer rate lock (5–7%) in exchange for annual agreement", horizon: "Medium-Term" },
  ]},
];

const horizonPriority: Record<HorizonType, number> = { "Urgent": 0, "Quick Win": 1, "Medium-Term": 2 };
const fmt = (n: number) => n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : `$${(n / 1000).toFixed(0)}K`;
const horizonOrder: HorizonType[] = ["Urgent", "Quick Win", "Medium-Term"];

export default function WalletGrowthLevers() {
  return (
    <Stack gap={28} style={{ padding: 28, maxWidth: 1100 }}>
      <Stack gap={4}>
        <H1>Share of Wallet Growth Levers</H1>
        <Text tone="secondary">Five-lever framework applied to FY2024 HVAC client data. Industry: HVAC Aftermarket Services · Simulated engagement data for reference only.</Text>
      </Stack>

      <Grid columns={5} gap={16}>
        <Card><CardBody><Stat value="$49.8B" label="Addressable Market (SAM)" /></CardBody></Card>
        <Card><CardBody><Stat value={fmt(totalWallet)} label="Total Customer Wallet" tone="info" /></CardBody></Card>
        <Card><CardBody><Stat value={fmt(totalRevenue)} label="Current Revenue" tone="success" /></CardBody></Card>
        <Card><CardBody><Stat value={fmt(totalShouldShareRevenue)} label="Should Share" tone="neutral" /></CardBody></Card>
        <Card><CardBody><Stat value={fmt(gapToShouldShare)} label="Gap to Should Share" tone="warning" /></CardBody></Card>
      </Grid>

      <Stack gap={10}>
        <H2>Opportunity by Lever ($K)</H2>
        <BarChart
          categories={[...levers].sort((a, b) => b.opportunity - a.opportunity).map((l) => l.lever)}
          series={[{ name: "Opportunity ($K)", data: [...levers].sort((a, b) => b.opportunity - a.opportunity).map((l) => Math.round(l.opportunity / 1000)) }]}
          valuePrefix="$" valueSuffix="K" height={200} showValues
        />
      </Stack>

      <Divider />

      <Stack gap={16}>
        <H2>Lever Detail</H2>
        {[...levers].sort((a, b) => horizonOrder.indexOf(a.horizon as HorizonType) - horizonOrder.indexOf(b.horizon as HorizonType)).map((lever) => (
          <Card collapsible defaultOpen={lever.horizon !== "Medium-Term"}>
            <CardHeader trailing={<Row gap={8} align="center"><Pill size="sm" active={lever.horizon === "Urgent" || lever.horizon === "Quick Win"}>{lever.horizon}</Pill><Text size="small" weight="semibold">{fmt(lever.opportunity)}</Text></Row>}>{lever.lever}</CardHeader>
            <CardBody>
              <Stack gap={14}>
                <Text tone="secondary">{lever.summary}</Text>
                {lever.initiatives.map((init) => (
                  <Stack gap={6} style={{ paddingLeft: 12, borderLeft: "2px solid" }}>
                    <Row gap={8} align="center"><Text weight="semibold" size="small">{init.name}</Text><Spacer /><Text size="small" weight="semibold">{fmt(init.value)}</Text></Row>
                    <Text size="small" tone="secondary">{init.detail}</Text>
                    <Text size="small" tone="tertiary">Accounts: {init.accounts}</Text>
                  </Stack>
                ))}
              </Stack>
            </CardBody>
          </Card>
        ))}
      </Stack>

      <Divider />

      <Stack gap={10}>
        <H2>Initiative Summary</H2>
        <Table
          headers={["Lever", "Initiative", "Opportunity", "Horizon", "Key Accounts"]}
          columnAlign={["left", "left", "right", "left", "left"]}
          striped
          rows={levers.flatMap((l) => l.initiatives.map((init) => [<Pill size="sm">{l.lever}</Pill>, init.name, fmt(init.value), <Pill size="sm" active={l.horizon === "Urgent" || l.horizon === "Quick Win"}>{l.horizon}</Pill>, init.accounts]))}
          rowTone={levers.flatMap((l) => l.initiatives.map(() => l.horizon === "Urgent" ? "danger" as const : l.horizon === "Quick Win" ? "success" as const : undefined))}
        />
      </Stack>

      <Divider />

      <Stack gap={12}>
        <Stack gap={4}>
          <H2>Initiatives by Customer</H2>
          <Text tone="secondary" size="small">All growth initiatives mapped to accounts, sorted by priority.</Text>
        </Stack>
        {customerInitiatives.map((customer) => {
          const sorted = [...customer.items].sort((a, b) => horizonPriority[a.horizon] - horizonPriority[b.horizon]);
          const hasUrgent = sorted.some((i) => i.horizon === "Urgent");
          return (
            <Card collapsible defaultOpen={hasUrgent}>
              <CardHeader trailing={<Row gap={8} align="center"><Pill size="sm" active={customer.segment === "Key Account"}>{customer.segment}</Pill><Pill size="sm" active={hasUrgent}>{sorted[0].horizon}</Pill><Text size="small" tone="tertiary">{sorted.length} initiative{sorted.length !== 1 ? "s" : ""}</Text></Row>}>{customer.name}</CardHeader>
              <CardBody>
                <Table
                  headers={["Lever", "Initiative", "Priority"]} columnAlign={["left", "left", "left"]} striped
                  rowTone={sorted.map((i) => i.horizon === "Urgent" ? "danger" as const : i.horizon === "Quick Win" ? "success" as const : undefined)}
                  rows={sorted.map((i) => [<Pill size="sm">{i.lever}</Pill>, <Text size="small">{i.initiative}</Text>, <Pill size="sm" active={i.horizon !== "Medium-Term"}>{i.horizon}</Pill>])}
                />
              </CardBody>
            </Card>
          );
        })}
      </Stack>

      <Text tone="tertiary" size="small" style={{ marginTop: 8 }}>
        Industry: HVAC Aftermarket Services · FY2024 · Simulated engagement data for reference only.
      </Text>
    </Stack>
  );
}
