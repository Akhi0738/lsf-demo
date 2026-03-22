# LSF Enterprise Intelligence Dashboard

Full-stack LSF monitoring dashboard with real Claude AI integration.

## Stack
- **Backend**: Node.js + Express + Anthropic SDK + XLSX
- **Frontend**: React + Vite + Recharts

## Quick Start

### 1. Backend
```bash
cd backend
npm install


npm run dev

```

### 2. Frontend (new terminal)

cd frontend
npm install
npm run dev


## Dashboard Tabs

| Tab | Description |
|-----|-------------|
| Overview | Summary cards, vendor grid, 14-day trend, AI insights |
| Live Jobs | All running/pending jobs, VIP scheduling panel |
| License Util | Hourly utilization charts per vendor/tool |
| Denial Analysis | Denial events by vendor, tool, reason + log |
| Peak Contention | Hourly contention heatmap + denial timeline |
| Project Alloc | Project-wise token budget utilization |
| Token Efficiency | Per-tool token efficiency scores |
| Risk Forecast | 7-day license saturation forecast |
| Risk Indices | SRI / LRI / ARI / UEI / TTM radar + breakdown |
| Systems | Cluster node health — CPU, MEM, status |
| AI Ask | Claude-powered Q&A with live cluster context |

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| GET /api/dashboard | Full dashboard data |
| GET /api/anomalies | Detected anomalies |
| GET /api/risk-indices | SRI/LRI/ARI/UEI/TTM |
| GET /api/forecast | 7-day license forecast |
| GET /api/denials | Denial event analysis |
| GET /api/projects | Project allocations |
| GET /api/tokens | Token efficiency |
| GET /api/peak-contention | Hourly contention |
| GET /api/export | Download XLSX report (6 sheets) |
| POST /api/ai/ask | Claude AI Q&A |
| GET /api/ai/insights | Auto-generated AI insights |
| POST /api/ai/vip-schedule | VIP job scheduling recommendation |

## Risk Index Definitions

- **SRI** — Scheduler Risk Index: CPU + MEM + queue pressure
- **LRI** — License Risk Index: utilization + queue + overall risk
- **ARI** — Availability Risk Index: inverse of utilization + queue state
- **UEI** — Utilization Efficiency Index: used/total adjusted for queue
- **TTM** — TTM Sensitivity Indicator: simulated time-to-market sensitivity

## Vendors & Tools

| Vendor | Tools |
|--------|-------|
| Synopsys | VCS, PrimeTime, Formality, StarRC |
| Cadence | Genus, Innovus, Spectre, Xcelium |
| Siemens | Calibre, HyperLynx, FloEFD |
| Ansys | HFSS, RedHawk, Totem |
| Xilinx | Vivado, Vitis, Petalinux |
