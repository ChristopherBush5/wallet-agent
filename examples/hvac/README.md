# Example: HVAC Aftermarket Services

This folder contains completed canvas output from a simulated HVAC aftermarket services engagement. It is provided as a reference so new users can see what fully built deliverables look like before running their own analysis.

**All data in these canvases is simulated.** No real client data is included.

---

## Canvases Included

| File | What It Shows |
|---|---|
| `share-of-wallet.canvas.tsx` | SOW by customer, gap to should-share, competitive summary across 20 simulated accounts |
| `wallet-growth-levers.canvas.tsx` | Five-lever growth framework with initiatives mapped by customer |
| `hvac-market-sizing.canvas.tsx` | U.S. HVAC market TAM/SAM waterfall using IBISWorld, Mordor Intelligence, HARDI, and 10-K sources |
| `data-catalog.canvas.tsx` | Data input map showing what each file type supports and which fields are critical |

---

## How to Use These as a Reference

1. Open any canvas file in Cursor to see the rendered output
2. Inspect the data structures at the top of each file to understand how to format your own data
3. When running a new engagement, upload your data to `data/uploads/` and ask the agent to build canvases from scratch — do not edit these example files

---

## Industry Context

- **Industry**: Commercial HVAC aftermarket services (repair, preventive maintenance, emergency service, system upgrades, and installation — excludes parts distribution)
- **Wallet estimation method**: Rooms × spend rate per room per year, segmented by property tier (Luxury / Full-Service / Select-Service / Limited-Service)
- **Should-share targets**: Key Account 70% · Mid-Market 50% · Transactional 30%
- **SAM**: $49.8B (IBISWorld $68.4B commercial TAM minus $18.6B parts/distribution)
