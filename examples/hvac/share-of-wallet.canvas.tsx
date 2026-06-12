import {
  Stack, Row, Grid, H1, H2, H3, Text, Stat, Card, CardHeader, CardBody,
  BarChart, Table, Divider, Callout, Spacer, Pill, useHostTheme,
} from "cursor/canvas";

// ── Data ──────────────────────────────────────────────────────────────────────

const customers = [
  {
    id: "C003", name: "Great Lakes Industrial", segment: "Key Account", region: "Midwest",
    wallet: 2500000, revenue: 453000,
    byCategory: { "Parts Supply": 245000, "Prev. Maintenance": 152000, "Emergency Svc": 56000, "Installation": 0, "Sys. Upgrades": 0 },
    contracts: "At Risk",
    competitors: [
      { name: "Carrier HVAC Services", lostValue: 530000, categories: "PM, Parts Supply" },
      { name: "Trane Commercial", lostValue: 185000, categories: "System Upgrades" },
    ],
    note: "Lowest SOW of key accounts. At-risk contracts. Carrier won $530k in 2024.",
  },
  {
    id: "C001", name: "Meridian Property Group", segment: "Key Account", region: "Northeast",
    wallet: 2100000, revenue: 905000,
    byCategory: { "Parts Supply": 383000, "Prev. Maintenance": 220000, "Emergency Svc": 97000, "Installation": 85000, "Sys. Upgrades": 120000 },
    contracts: "Active",
    competitors: [
      { name: "Carrier HVAC Services", lostValue: 0, categories: "Emergency (won against)" },
      { name: "Local Contractors", lostValue: 0, categories: "Upgrades (won against)" },
    ],
    note: "Broadest product mix. Strong relationship. Pipeline: $255k in upgrades + PM expansion.",
  },
  {
    id: "C002", name: "SunBelt Facilities Corp", segment: "Key Account", region: "Southeast",
    wallet: 1800000, revenue: 1236000,
    byCategory: { "Parts Supply": 576000, "Prev. Maintenance": 320000, "Emergency Svc": 75000, "Installation": 170000, "Sys. Upgrades": 95000 },
    contracts: "Active",
    competitors: [
      { name: "Local Contractors", lostValue: 0, categories: "PM (won against)" },
    ],
    note: "Highest revenue customer. Strong SOW. Full-service capability was the win reason.",
  },
  {
    id: "C004", name: "Pacific Coast Properties", segment: "Key Account", region: "West",
    wallet: 1600000, revenue: 593000,
    byCategory: { "Parts Supply": 285000, "Prev. Maintenance": 180000, "Emergency Svc": 53000, "Installation": 75000, "Sys. Upgrades": 0 },
    contracts: "Active",
    competitors: [
      { name: "Trane Commercial", lostValue: 0, categories: "Installation (won against)" },
    ],
    note: "No upgrades revenue captured. $140k installation opp in pipeline (Q1 2025 close).",
  },
  {
    id: "C005", name: "Central States REIT", segment: "Mid-Market", region: "Midwest",
    wallet: 850000, revenue: 345000,
    byCategory: { "Parts Supply": 155000, "Prev. Maintenance": 112000, "Emergency Svc": 33000, "Installation": 45000, "Sys. Upgrades": 0 },
    contracts: "Active",
    competitors: [
      { name: "Local Contractors", lostValue: 0, categories: "Parts (won against)" },
    ],
    note: "No upgrades captured. $95k upgrades opp in pipeline.",
  },
  {
    id: "C006", name: "Atlas Building Services", segment: "Mid-Market", region: "Northeast",
    wallet: 620000, revenue: 475000,
    byCategory: { "Parts Supply": 235000, "Prev. Maintenance": 140000, "Emergency Svc": 45000, "Installation": 0, "Sys. Upgrades": 55000 },
    contracts: "Active",
    competitors: [
      { name: "Carrier HVAC Services", lostValue: 0, categories: "Emergency (won against)" },
    ],
    note: "Highest SOW in mid-market. No installation revenue — potential gap.",
  },
  {
    id: "C009", name: "Harbor View Hospitality", segment: "Mid-Market", region: "West",
    wallet: 520000, revenue: 144000,
    byCategory: { "Parts Supply": 73000, "Prev. Maintenance": 48000, "Emergency Svc": 23000, "Installation": 0, "Sys. Upgrades": 0 },
    contracts: "Active",
    competitors: [
      { name: "Local Contractors", lostValue: 42000, categories: "Emergency Service" },
    ],
    note: "Large uncaptured wallet. Lost on price. $153k in PM + upgrades pipeline.",
  },
  {
    id: "C007", name: "Lone Star Comfort Solutions", segment: "Mid-Market", region: "Southwest",
    wallet: 480000, revenue: 81000,
    byCategory: { "Parts Supply": 52000, "Prev. Maintenance": 0, "Emergency Svc": 29000, "Installation": 0, "Sys. Upgrades": 0 },
    contracts: "Active",
    competitors: [
      { name: "Local Contractors", lostValue: 65000, categories: "Preventive Maintenance" },
      { name: "Local Distributors", lostValue: 35000, categories: "Parts Supply" },
    ],
    note: "Lowest SOW. No PM contract at all. $85k PM opp in Discovery stage.",
  },
  {
    id: "C020", name: "Capital City Properties", segment: "Mid-Market", region: "Northeast",
    wallet: 460000, revenue: 234000,
    byCategory: { "Parts Supply": 124000, "Prev. Maintenance": 80000, "Emergency Svc": 30000, "Installation": 0, "Sys. Upgrades": 0 },
    contracts: "Active",
    competitors: [
      { name: "Local Contractors", lostValue: 0, categories: "Installation (won against)" },
    ],
    note: "$95k installation opp in pipeline (Q1 2025).",
  },
  {
    id: "C017", name: "Northgate Industrial Park", segment: "Mid-Market", region: "Midwest",
    wallet: 430000, revenue: 211000,
    byCategory: { "Parts Supply": 113000, "Prev. Maintenance": 72000, "Emergency Svc": 26000, "Installation": 0, "Sys. Upgrades": 0 },
    contracts: "Active",
    competitors: [
      { name: "Carrier HVAC Services", lostValue: 80000, categories: "System Upgrades" },
    ],
    note: "Lost upgrades deal to Carrier (bundled pricing). $45k PM expansion in pipeline.",
  },
];

const other = { wallet: 2038000, revenue: 1042000, count: 10 };

const customersSortedBySOW = [...customers].sort((a, b) => (b.revenue / b.wallet) - (a.revenue / a.wallet));
const categoryOrder = ["Parts Supply", "Prev. Maintenance", "Installation", "Emergency Svc", "Sys. Upgrades"];

const top10Wallet = customers.reduce((s, c) => s + c.wallet, 0);
const top10Revenue = customers.reduce((s, c) => s + c.revenue, 0);
const totalWallet = top10Wallet + other.wallet;
const totalRevenue = top10Revenue + other.revenue;
const overallSOW = totalRevenue / totalWallet;
const SAM = 49800000000;
const samPenetration = totalRevenue / SAM;
const walletAsSamPct = totalWallet / SAM;

const shouldShareBySegment: Record<string, number> = {
  "Key Account": 0.70, "Mid-Market": 0.50, "Transactional": 0.30,
};

const customersWithTarget = customers.map((c) => {
  const target = shouldShareBySegment[c.segment] ?? 0.40;
  const shouldShareRev = c.wallet * target;
  const gapToTarget = shouldShareRev - c.revenue;
  return { ...c, target, shouldShareRev, gapToTarget };
});

const customersSortedByGap = [...customersWithTarget].sort((a, b) => b.gapToTarget - a.gapToTarget);
const otherTarget = 0.40;
const otherShouldShareRev = other.wallet * otherTarget;
const otherGapToTarget = otherShouldShareRev - other.revenue;
const totalShouldShareRevenue = customersWithTarget.reduce((s, c) => s + c.shouldShareRev, 0) + otherShouldShareRev;
const totalGapToTarget = totalShouldShareRevenue - totalRevenue;
const customersAboveTarget = customersWithTarget.filter((c) => c.gapToTarget < 0).length;
const customersBelowTarget = customersWithTarget.filter((c) => c.gapToTarget > 0).length;

const fmt = (n: number) => n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : `$${(n / 1000).toFixed(0)}K`;
const pct = (n: number) => `${(n * 100).toFixed(1)}%`;

export default function ShareOfWallet() {
  const theme = useHostTheme();
  return (
    <Stack gap={28} style={{ padding: 28, maxWidth: 1120 }}>
      <Stack gap={4}>
        <H1>Share of Wallet — Full Customer Portfolio</H1>
        <Text tone="secondary">FY2024 actuals vs. estimated total wallet across all 20 customers. Top 10 shown individually; remaining 10 aggregated as "Other Accounts."</Text>
      </Stack>

      <Grid columns={5} gap={16}>
        <Card><CardBody><Stat value="$49.8B" label="Addressable Market (SAM)" /></CardBody></Card>
        <Card><CardBody><Stat value={fmt(totalWallet)} label="Total Customer Wallet" tone="info" /></CardBody></Card>
        <Card><CardBody><Stat value={fmt(totalRevenue)} label="Current Revenue" tone="success" /></CardBody></Card>
        <Card><CardBody><Stat value={fmt(totalShouldShareRevenue)} label="Should Share" tone="neutral" /></CardBody></Card>
        <Card><CardBody><Stat value={fmt(Math.max(0, totalGapToTarget))} label="Gap to Should Share" tone="warning" /></CardBody></Card>
      </Grid>

      <Card>
        <CardHeader>Market Context — Known Wallet vs. Total Addressable Market</CardHeader>
        <CardBody>
          <Grid columns={3} gap={24}>
            <Stack gap={4}><Text size="small" tone="tertiary">SAM (service + install, excl. distribution)</Text><Text weight="bold">$49.8B</Text><Text size="small" tone="secondary">Source: IBISWorld $68.4B TAM minus $18.6B parts/distribution</Text></Stack>
            <Stack gap={4}><Text size="small" tone="tertiary">Known customer wallet as % of SAM</Text><Text weight="bold">{(walletAsSamPct * 100).toFixed(3)}%</Text><Text size="small" tone="secondary">{fmt(totalWallet)} wallet across 20 accounts</Text></Stack>
            <Stack gap={4}><Text size="small" tone="tertiary">Captured revenue as % of SAM</Text><Text weight="bold">{(samPenetration * 100).toFixed(3)}%</Text><Text size="small" tone="secondary">{fmt(totalRevenue)} earned — market penetration is early-stage</Text></Stack>
          </Grid>
        </CardBody>
      </Card>

      <Stack gap={10}>
        <H2>Portfolio Overview — Top 10 vs. Other Accounts</H2>
        <Grid columns={2} gap={16}>
          <Card>
            <CardHeader trailing={<Text size="small">{pct(top10Revenue / top10Wallet)} SOW</Text>}>Top 10 Customers</CardHeader>
            <CardBody><Grid columns={3} gap={8}><Stat value={fmt(top10Wallet)} label="Total Wallet" /><Stat value={fmt(top10Revenue)} label="Captured" tone="success" /><Stat value={fmt(top10Wallet - top10Revenue)} label="Gap" tone="danger" /></Grid></CardBody>
          </Card>
          <Card>
            <CardHeader trailing={<Text size="small">{pct(other.revenue / other.wallet)} SOW</Text>}>Other 10 Customers</CardHeader>
            <CardBody><Grid columns={3} gap={8}><Stat value={fmt(other.wallet)} label="Total Wallet" /><Stat value={fmt(other.revenue)} label="Captured" tone="success" /><Stat value={fmt(other.wallet - other.revenue)} label="Gap" tone="danger" /></Grid></CardBody>
          </Card>
        </Grid>
      </Stack>

      <Stack gap={10}>
        <H2>Share of Wallet by Customer</H2>
        <Text tone="secondary" size="small">Sorted highest to lowest SOW.</Text>
        <BarChart
          categories={[...customersSortedBySOW.map((c) => c.name.split(" ").slice(0, 2).join(" ")), "Other Accounts (10)"]}
          series={[{ name: "SOW %", data: [...customersSortedBySOW.map((c) => Math.round((c.revenue / c.wallet) * 100)), Math.round((other.revenue / other.wallet) * 100)] }]}
          valueSuffix="%" height={240} showValues referenceLines={[{ value: 50, label: "50% target", tone: "neutral" }]}
        />
      </Stack>

      <Stack gap={10}>
        <H2>Current SOW vs. Should-Share Target</H2>
        <Text tone="secondary" size="small">Should-Share targets: Key Account = 70% · Mid-Market = 50% · Transactional = 30%.</Text>
        <Grid columns={3} gap={16}>
          <Card><CardBody><Stat value={String(customersAboveTarget)} label="At or Above Target" tone="success" /></CardBody></Card>
          <Card><CardBody><Stat value={String(customersBelowTarget)} label="Below Target" tone="warning" /></CardBody></Card>
          <Card><CardBody><Stat value={fmt(totalGapToTarget)} label="Total Gap to Should-Share" tone="danger" /></CardBody></Card>
        </Grid>
        <BarChart
          categories={[...customersSortedBySOW.map((c) => c.name.split(" ").slice(0, 2).join(" ")), "Other Accounts (10)"]}
          series={[
            { name: "Current SOW %", data: [...customersSortedBySOW.map((c) => Math.round((c.revenue / c.wallet) * 100)), Math.round((other.revenue / other.wallet) * 100)], tone: "info" },
            { name: "Should-Share Target %", data: [...customersSortedBySOW.map((c) => Math.round((shouldShareBySegment[c.segment] ?? 0.40) * 100)), Math.round(otherTarget * 100)], tone: "neutral" },
          ]}
          valueSuffix="%" height={260} showValues
        />
      </Stack>

      <Stack gap={10}>
        <H2>Revenue Gap to Should-Share — by Customer</H2>
        <Text tone="secondary" size="small">Dollar distance from current revenue to should-share target. Sorted largest gap first.</Text>
        <BarChart
          categories={[...customersSortedByGap.map((c) => c.name.split(" ").slice(0, 2).join(" ")), "Other Accounts (10)"]}
          series={[{ name: "Revenue Gap to Should-Share ($K)", data: [...customersSortedByGap.map((c) => Math.max(0, Math.round(c.gapToTarget / 1000))), Math.max(0, Math.round(otherGapToTarget / 1000))], tone: "warning" }]}
          valueSuffix="K" valuePrefix="$" height={220} showValues
        />
      </Stack>

      <Stack gap={10}>
        <H2>Revenue Captured vs. Uncaptured Wallet</H2>
        <BarChart
          categories={[...customersSortedBySOW.map((c) => c.name.split(" ").slice(0, 2).join(" ")), "Other Accounts (10)"]}
          series={[
            { name: "Revenue Captured ($K)", data: [...customersSortedBySOW.map((c) => Math.round(c.revenue / 1000)), Math.round(other.revenue / 1000)], tone: "success" },
            { name: "Uncaptured Wallet ($K)", data: [...customersSortedBySOW.map((c) => Math.round((c.wallet - c.revenue) / 1000)), Math.round((other.wallet - other.revenue) / 1000)], tone: "danger" },
          ]}
          stacked valueSuffix="K" valuePrefix="$" height={260}
        />
      </Stack>

      <Divider />

      <Stack gap={10}>
        <H2>Customer Detail</H2>
        <Table
          headers={["Customer", "Segment", "Wallet", "Revenue", "Current SOW", "Should Share", "Gap to Target", "Contract", "Primary Competitor"]}
          columnAlign={["left", "left", "right", "right", "right", "right", "right", "left", "left"]}
          striped stickyHeader
          rowTone={[...customersWithTarget.map((c) => c.contracts === "At Risk" ? "danger" as const : c.gapToTarget > c.wallet * 0.25 ? "warning" as const : undefined), "neutral" as const]}
          rows={[
            ...customersWithTarget.map((c) => {
              const aboveTarget = c.gapToTarget < 0;
              const primaryComp = c.competitors.find((x) => x.lostValue > 0)?.name ?? "None on record";
              return [
                <Text weight="semibold">{c.name}</Text>,
                <Pill size="sm" active={c.segment === "Key Account"}>{c.segment}</Pill>,
                fmt(c.wallet), fmt(c.revenue),
                <Text weight="semibold">{pct(c.revenue / c.wallet)}</Text>,
                pct(c.target),
                aboveTarget ? <Pill size="sm" active>Above target</Pill> : <Text weight="semibold" tone="secondary">{fmt(c.gapToTarget)}</Text>,
                <Pill size="sm" active={c.contracts === "Active"}>{c.contracts}</Pill>,
                primaryComp,
              ];
            }),
            [<Text weight="semibold" tone="secondary">Other Accounts (10)</Text>, <Pill size="sm">Mixed</Pill>, fmt(other.wallet), fmt(other.revenue), pct(other.revenue / other.wallet), pct(otherTarget), otherGapToTarget < 0 ? <Pill size="sm" active>Above target</Pill> : fmt(otherGapToTarget), "Various", "Local contractors / distributors"],
          ]}
        />
        <Text tone="tertiary" size="small">Red = At Risk contracts. Yellow = gap to should-share &gt; 25% of wallet. Targets: Key Account 70% · Mid-Market 50% · Transactional 30% · Other 40%.</Text>
      </Stack>

      <Divider />

      <Stack gap={10}>
        <H2>Revenue Mix by Category — Key Accounts</H2>
        <BarChart
          categories={categoryOrder}
          series={customers.slice(0, 4).map((c) => ({ name: c.name.split(" ").slice(0, 2).join(" "), data: categoryOrder.map((cat) => Math.round(c.byCategory[cat as keyof typeof c.byCategory] / 1000)) }))}
          valueSuffix="K" valuePrefix="$" height={260}
        />
      </Stack>

      <Divider />

      <Stack gap={10}>
        <H2>Competitive Threat Summary</H2>
        <Table
          headers={["Competitor", "Wins Against", "Losses To", "$ Lost to Competitor", "Primary Battleground"]}
          columnAlign={["left", "right", "right", "right", "left"]}
          striped rowTone={["danger", "warning", "neutral", "neutral"]}
          rows={[
            [<Text weight="semibold">Carrier HVAC Services</Text>, "3", "4", "$610K", "PM contracts, Parts Supply, System Upgrades (Key Accounts)"],
            [<Text weight="semibold">Trane Commercial</Text>, "1", "2", "$240K", "System Upgrades, Service Agreements (Key Accounts)"],
            [<Text weight="semibold">Local Contractors</Text>, "5", "3", "$107K", "PM + Emergency Service (Mid-Market, price-driven)"],
            [<Text weight="semibold">Local Distributors</Text>, "0", "2", "$53K", "Parts Supply (Transactional + Mid-Market)"],
          ]}
        />
      </Stack>

      <Stack gap={12}>
        <H2>Top Findings</H2>
        <Callout tone="danger" title="Biggest risk: Great Lakes Industrial (C003) — 18.1% SOW, At Risk">Largest wallet at $2.5M but only $453K captured. Carrier won $530K in PM and Parts in 2024, Trane won $185K in Upgrades. Both contracts At Risk.</Callout>
        <Callout tone="warning" title="Lowest SOW: Lone Star Comfort Solutions (C007) — 16.9%, no PM contract">$399K uncaptured on a $480K wallet. No preventive maintenance contract in place. Lost PM deal to a local contractor on perceived capability gap.</Callout>
        <Callout tone="warning" title="Underperforming for wallet size: Harbor View Hospitality (C009) — 27.7% SOW">$376K uncaptured. Lost emergency service deal on price. $153K in PM and upgrades pipeline open now.</Callout>
        <Callout tone="success" title="Strongest accounts: SunBelt (68.7%), Atlas (76.6%), Pinnacle (70.6%)">Deeply penetrated. Focus is retention at renewal. Response time and full-service capability were the winning reasons against Carrier.</Callout>
      </Stack>

      <Text tone="tertiary" size="small" style={{ marginTop: 8 }}>
        Industry: HVAC Aftermarket Services · FY2024 · Simulated engagement data for reference only.
        Sources: customers_HVAC Client.csv · revenue_actuals_HVAC client.csv · contracts_HVAC Client.csv · win_loss_HVAC Client.csv · pipeline__HVAC Client.csv.
      </Text>
    </Stack>
  );
}
