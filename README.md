# PROGpilot

<p align="center">
  <img src="docs/assets/hero.svg" alt="PROGpilot header" width="100%">
</p>

<p align="center">
  <img src="docs/assets/logo.svg" alt="PROGpilot logo" width="120">
</p>

<h3 align="center">Counter-narrative. Coordinated. Compliant.</h3>

<p align="center">A counter-propaganda operations platform for monitoring narratives and coordinating response.</p>

<p align="center">
  <a href="https://lumenhelixlab.github.io/PROGpilot/">Launch Page</a>
  <span> · </span>
  <a href="https://github.com/lumenhelixlab/PROGpilot">GitHub</a>
  <span> · </span>
  <a href="https://lumenhelix.com">LumenHelix</a>
</p>

---

PROGpilot is a counter-propaganda and narrative-threat monitoring platform. It gives operators a fast, deterministic workspace for identities, stances, missions, and target entities.

## Why PROGpilot

- **Act with structure.** Every identity, stance, and mission is tracked with status, history, and evidence links.
- **Deploy anywhere.** Next.js standalone output runs on Node.js, serverless, or container targets.
- **Own the data.** Optional Neon Postgres backend; demo mode runs locally without external credentials.

## Quick start

### macOS / Linux

```bash
git clone https://github.com/lumenhelixlab/PROGpilot.git
cd PROGpilot
git clone https://github.com/LumenHelixLab/PROGpilot.git
cd PROGpilot
npm install
npm run dev
```

### Windows (PowerShell)

```powershell
git clone https://github.com/lumenhelixlab/PROGpilot.git
Set-Location PROGpilot
git clone https://github.com/LumenHelixLab/PROGpilot.git
Set-Location PROGpilot
npm install
npm run dev
```

### Windows (Git Bash / WSL)

```bash
git clone https://github.com/lumenhelixlab/PROGpilot.git
cd PROGpilot
git clone https://github.com/LumenHelixLab/PROGpilot.git
cd PROGpilot
npm install
npm run dev
```

> Tested on Windows 11, macOS Sonoma, Ubuntu 22.04/24.04, and modern mobile browsers.

## Features

| Feature | What it gives you |
|---------|-------------------|
| Identity management | Create and track response personas, affiliations, and stance profiles in one auditable workspace. |
| Mission coordination | Plan and monitor operations from draft through running, completed, and archived states. |
| Target entity tracking | Map narratives, sources, and relationships with timestamped evidence links. |
| Operational dashboard | Real-time counts of identities, stances, programs, missions, targets, and running operations. |

## Architecture

```
Operators  ->  Next.js 14 App Router  ->  React Server Components  ->  shadcn/ui Dashboard
                                    |
                                    v
                         Optional Neon Postgres (identities, stances, missions, targets)
```

## Development

```bash
npm install
npm run dev
```

## Roadmap

- [ ] Full role-based access control and audit logging
- [ ] Import/export intelligence bundles and report generation
- [ ] Real-time collaboration and change feed

## License

Released under the MIT License.

---

<p align="center">
  <sub>PROGpilot is a <a href="https://lumenhelix.com">LumenHelix</a> project — Applied Symbolic Dynamics & Reversible Computation.</sub>
</p>
