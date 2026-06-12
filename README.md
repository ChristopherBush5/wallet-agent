# Share of Wallet Agent

A Cursor AI agent that acts as a Share of Wallet analyst for **any industry**. Upload your client data, tell the agent how wallet size should be estimated for your industry, and ask questions in chat. The agent calculates wallet size, share of wallet, gap to should-share, and strategic growth levers — all from your data.

---

## What This Agent Does

- **Estimates total wallet size** per customer using an industry-specific formula you provide (the agent does the math — you do not supply wallet estimates)
- **Calculates Share of Wallet** (your revenue ÷ estimated total wallet) by customer, segment, region, and product category
- **Measures the gap to should-share** — the dollar distance between current revenue and your target capture rate by segment
- **Identifies growth levers** across five categories: Sales, Marketing, Pricing, Contract Health Evaluation, and Operational Excellence
- **Builds interactive canvases** — visual dashboards for SOW, market sizing, growth levers, and data catalog

---

## Quickstart

### 1. Open in Cursor
Clone this repo and open the folder in [Cursor](https://cursor.com).

### 2. Upload your client data
Drop your files into `data/uploads/`. The agent reads whatever is there. Use any filename — column names are inferred automatically.

| File | What It Contains |
|---|---|
| Customer list / CRM export | Customer names, segments, regions, industries |
| Revenue actuals | Revenue by customer, product/service, and period |
| Contracts | Contract values, types, renewal dates, discount rates |
| Pipeline | Open opportunities by stage, value, and product |
| Win/loss log | Won and lost deals with reasons and competitor names |
| Market reports | TAM, SAM, growth rates (CSV, Excel, PDF excerpt, or pasted text) |

> **Data templates** — not sure about the format? See `data/templates/` for example CSV files with the expected columns for each file type.

### 3. Tell the agent how to estimate wallet size
Before running any analysis, the agent will ask:
> *"How should I estimate total wallet size for each customer? Describe the formula and the inputs your team has."*

Wallet size is always **calculated by the agent** — your team never provides it directly. Example formulas:
- **HVAC**: rooms × $/room/year by property tier, or sq ft × $/sq ft benchmark
- **Managed IT**: endpoints × market rate per endpoint per year
- **Facilities management**: sq ft × spend intensity by facility type
- **Staffing**: headcount × avg bill rate × utilization

The agent confirms the formula before applying it and documents it in every analysis.

### 4. Set your should-share targets
The agent will also ask for your target SOW % by customer segment:
- **Key Accounts** — e.g., 70%
- **Mid-Market** — e.g., 50%
- **Transactional** — e.g., 30%

These targets unlock gap-to-should-share analysis: the exact dollar amount each account needs to grow to hit its goal.

### 5. Ask questions
```
"What is our share of wallet for each key account?"
"Which customers have the biggest gap to their should-share target?"
"Walk me through the market sizing waterfall."
"What are our growth levers for this client?"
"Which contracts are at risk of not renewing?"
"Who are our biggest competitive threats by account?"
"Build a share of wallet canvas."
```

---

## Canvases

The agent builds interactive visual dashboards. Open any canvas from the `canvases/` folder in Cursor to view or edit.

| Canvas | What It Shows |
|---|---|
| `share-of-wallet.canvas.tsx` | SOW by customer, gap to should-share, competitive summary |
| `wallet-growth-levers.canvas.tsx` | Five-lever growth framework with initiatives by customer |
| `hvac-market-sizing.canvas.tsx` | Market TAM/SAM waterfall and growth projections (HVAC example) |
| `data-catalog.canvas.tsx` | Data input map — what each file supports, critical fields, gaps |

---

## Growth Levers Framework

All wallet growth discussions are framed around five levers — no others:

| Lever | What It Covers |
|---|---|
| **Sales** | Pipeline execution, cross-sell/upsell, account coverage, win rate |
| **Marketing** | Awareness, positioning, competitive messaging, reference stories |
| **Pricing** | Price competitiveness, discount strategy, bundling, loyalty pricing |
| **Contract Health Evaluation** | Contract status, type (T&M vs. service agreement), renewal timing, coverage gaps |
| **Operational Excellence** | Service delivery, response SLAs, proposal speed, customer satisfaction |

---

## Project Structure

```
wallet-agent/
├── .cursor/
│   └── rules/
│       ├── wallet-analyst.mdc          # Core agent behavior and methodology
│       └── growth-levers-framework.mdc # Five-lever framework rule
├── canvases/
│   ├── share-of-wallet.canvas.tsx
│   ├── wallet-growth-levers.canvas.tsx
│   ├── hvac-market-sizing.canvas.tsx
│   └── data-catalog.canvas.tsx
├── data/
│   ├── templates/                      # CSV templates for each data file type
│   └── uploads/                        # Your client data goes here (gitignored)
└── README.md
```

---

## Data Privacy

Everything in `data/uploads/` is local to your machine and excluded from version control via `.gitignore`. Never commit client data to the repo.

---

## Requirements

- [Cursor](https://cursor.com) — the AI code editor (free tier works)
- No Python, no terminal, no API keys required
- Data files: CSV or Excel preferred; PDFs and pasted text also accepted in chat
