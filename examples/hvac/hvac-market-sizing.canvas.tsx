import {
  Stack, Row, Grid, H1, H2, H3, Text, Stat, Card, CardHeader, CardBody,
  BarChart, LineChart, Table, Divider, Callout, Spacer, Pill,
  useHostTheme,
} from "cursor/canvas";

// Client portfolio totals — matched to share-of-wallet canvas
const totalWallet = 13398000;
const totalRevenue = 5719000;
const fmt = (n: number) => n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : `$${(n / 1000).toFixed(0)}K`;

const inScopeCategories = [
  { label: "Repair & Maintenance", value: 21.4, pct: 43.1 },
  { label: "New System Installation", value: 11.8, pct: 23.7 },
  { label: "Emergency Service", value: 10.2, pct: 20.5 },
  { label: "System Upgrades & Retrofits", value: 6.4, pct: 12.9 },
];

const regionalData = [
  { region: "South (SE+SW)", value: 22.5, share: "32.9%", cagr: "6.6%", driver: "Commercial construction + climate demand" },
  { region: "West", value: 16.5, share: "24.1%", cagr: "6.8%", driver: "CA/WA energy mandates; sustainability investment" },
  { region: "Northeast", value: 15.1, share: "22.1%", cagr: "4.1%", driver: "Mature market; aging stock; NYC LL97" },
  { region: "Midwest", value: 14.3, share: "20.9%", cagr: "4.4%", driver: "Industrial decarbonization; stable commercial base" },
];

const growthYears = ["2023", "2024E", "2025E", "2026E", "2027E", "2028E", "2029E"];
const growthValues = [49.8, 52.5, 55.3, 58.3, 61.4, 64.7, 68.2];

const sourceRows = [
  ["IBISWorld (NAICS 238220)", "Jan 2024", "$68.4B commercial & industrial", "All HVAC contractor revenue incl. parts distribution"],
  ["Mordor Intelligence", "2024", "$31.2B commercial services", "Services only — excludes distribution and residential"],
  ["HARDI Annual Report", "2024", "$21.8B commercial parts dist.", "Wholesale distribution channel, commercial only"],
  ["EIA CBECS", "2023 est.", "14.8M commercial HVAC units", "Installed base count — units, not dollars"],
  ["Watsco 10-K (CEO)", "FY2024", "$74B HVAC/R dist. TAM", "Total distribution marketplace, residential + commercial"],
];

export default function HVACMarketSizing() {
  const theme = useHostTheme();
  return (
    <Stack gap={28} style={{ padding: 28, maxWidth: 1100 }}>
      <Stack gap={4}>
        <H1>U.S. HVAC Market Sizing</H1>
        <Text tone="secondary">Commercial &amp; industrial TAM/SAM waterfall — synthesized from IBISWorld, Mordor Intelligence, HARDI, EIA CBECS, and public 10-K filings (FY2024). Client scope: repair, service, and installation only (excludes parts distribution). Simulated engagement data for reference only.</Text>
      </Stack>

      <Grid columns={5} gap={16}>
        <Card><CardBody><Stat value="$142B" label="Total U.S. HVAC Market (all segments)" /></CardBody></Card>
        <Card><CardBody><Stat value="$68.4B" label="Commercial & Industrial TAM" tone="info" /></CardBody></Card>
        <Card><CardBody><Stat value="$49.8B" label="Client SAM (service + install)" tone="success" /></CardBody></Card>
        <Card><CardBody><Stat value={fmt(totalWallet)} label="Total Customer Wallet" tone="neutral" /></CardBody></Card>
        <Card><CardBody><Stat value="4.8–5.4%" label="Market CAGR 2024–2029" /></CardBody></Card>
      </Grid>

      <Stack gap={12}>
        <H2>Market Sizing Waterfall</H2>
        <Card><CardBody style={{ padding: "10px 16px" }}><Row gap={12} align="center"><Text weight="semibold" style={{ minWidth: 280 }}>Total U.S. HVAC Market</Text><Text weight="bold">$142.3B</Text><Spacer /><Text tone="tertiary" size="small">IBISWorld NAICS 238220 — all customer types</Text></Row></CardBody></Card>
        <Stack gap={4} style={{ paddingLeft: 24, borderLeft: `2px solid ${theme.stroke.secondary}`, marginLeft: 8 }}>
          <Card variant="borderless"><CardBody style={{ padding: "8px 12px", background: theme.fill.tertiary, borderRadius: 6 }}><Row gap={12} align="center"><Text style={{ minWidth: 280 }} tone="secondary">Residential Segment</Text><Text tone="secondary">~$73.9B (52%)</Text><Spacer /><Pill size="sm">Out of scope</Pill></Row></CardBody></Card>
          <Card><CardBody style={{ padding: "10px 16px" }}><Row gap={12} align="center"><Text weight="semibold" style={{ minWidth: 280 }}>Commercial &amp; Industrial TAM</Text><Text weight="bold">$68.4B (48%)</Text><Spacer /><Pill size="sm" active>TAM</Pill></Row></CardBody></Card>
          <Stack gap={3} style={{ paddingLeft: 24, borderLeft: `2px solid ${theme.stroke.secondary}`, marginLeft: 8 }}>
            <Card variant="borderless"><CardBody style={{ padding: "7px 12px", background: theme.fill.tertiary, borderRadius: 6 }}><Row gap={12} align="center"><Text size="small" style={{ minWidth: 272 }} tone="secondary">Parts &amp; Equipment Distribution</Text><Text size="small" tone="secondary">$18.6B (27%)</Text><Spacer /><Pill size="sm">Excluded — distributor wallet</Pill></Row></CardBody></Card>
            <Card><CardBody style={{ padding: "10px 16px" }}><Row gap={12} align="center"><Text weight="semibold" style={{ minWidth: 272, color: theme.accent.primary }}>Client SAM — Service &amp; Installation</Text><Text weight="bold">$49.8B (73% of TAM)</Text><Spacer /><Pill size="sm" active>SAM — client scope</Pill></Row></CardBody></Card>
            <Stack gap={2} style={{ paddingLeft: 24, borderLeft: `2px solid ${theme.stroke.secondary}`, marginLeft: 8 }}>
              {inScopeCategories.map((item) => (
                <Card variant="borderless"><CardBody style={{ padding: "6px 12px", background: theme.fill.tertiary, borderRadius: 4 }}><Row gap={12} align="center"><Text size="small" style={{ minWidth: 260 }}>{item.label}</Text><Text size="small" weight="semibold">${item.value}B</Text><Spacer /><Text tone="tertiary" size="small">{item.pct.toFixed(1)}% of SAM</Text></Row></CardBody></Card>
              ))}
            </Stack>
          </Stack>
        </Stack>
      </Stack>

      <Grid columns={2} gap={20}>
        <Stack gap={10}><H3>SAM by Service Category ($B)</H3><BarChart categories={inScopeCategories.map((d) => d.label)} series={[{ name: "Revenue ($B)", data: inScopeCategories.map((d) => d.value) }]} valuePrefix="$" valueSuffix="B" horizontal height={200} showValues /></Stack>
        <Stack gap={10}><H3>Commercial TAM by Region ($B)</H3><BarChart categories={regionalData.map((d) => d.region)} series={[{ name: "Revenue ($B)", data: regionalData.map((d) => d.value) }]} valuePrefix="$" valueSuffix="B" horizontal height={200} showValues /></Stack>
      </Grid>

      <Stack gap={10}>
        <H2>Regional Detail — Commercial &amp; Industrial TAM</H2>
        <Table headers={["Region", "2024 Revenue", "Market Share", "CAGR 2024–2029", "Primary Growth Driver"]} columnAlign={["left", "right", "right", "right", "left"]} striped rowTone={["success", undefined, undefined, undefined]} rows={regionalData.map((r) => [r.region, `$${r.value}B`, r.share, r.cagr, r.driver])} />
      </Stack>

      <Stack gap={10}>
        <H2>Client SAM Growth Projection (2023–2029)</H2>
        <LineChart categories={growthYears} series={[{ name: "Client SAM — Service & Install ($B)", data: growthValues, tone: "info" }]} valuePrefix="$" valueSuffix="B" fill height={200} showValues referenceLines={[{ value: 49.8, label: "2023 baseline", tone: "neutral" }]} />
      </Stack>

      <Divider />

      <Stack gap={10}>
        <H2>Source Reconciliation</H2>
        <Table headers={["Source", "Period", "Key Figure", "Scope Note"]} columnAlign={["left", "left", "right", "left"]} striped rows={sourceRows.map((r) => [...r])} />
      </Stack>

      <Callout tone="info" title="How TAM and SAM relate for this client">
        National TAM = $68.4B (IBISWorld commercial &amp; industrial, all service types). Client SAM = $49.8B — TAM minus the $18.6B parts/distribution wallet the client does not compete for.
      </Callout>

      <Text tone="tertiary" size="small">
        Industry: HVAC Aftermarket Services · FY2024 · Simulated engagement data for reference only.
        Sources: IBISWorld NAICS 238220 · Mordor Intelligence · HARDI Annual Report · EIA CBECS · Watsco 10-K · SEC 10-K filings: CARR, TT, JCI, EME, FIX, WSO, LII (FY2024).
      </Text>
    </Stack>
  );
}
