# PROGpilot

<p align="center">
  <a href="https://lumenhelix.com">
    <img src="docs/assets/lumenhelix-logo.svg" alt="LumenHelix Solutions" width="180">
  </a>
</p>

<h3 align="center">Counter-propaganda operations platform for monitoring narratives and coordinating response</h3>

<p align="center">
  <a href="https://lumenhelixsolutions.github.io/PROGpilot/">
    <img src="https://img.shields.io/badge/Launch_Page-PROGpilot-00D4FF?style=flat-square&logo=githubpages&logoColor=white" alt="Launch Page">
  </a>
  <a href="https://lumenhelix.com">
    <img src="https://img.shields.io/badge/Built_by-LumenHelix-7C3AED?style=flat-square" alt="Built by LumenHelix">
  </a>
  <img src="https://img.shields.io/badge/license-MIT-8A95A8?style=flat-square" alt="License">
</p>

---

**PROGpilot** is part of the [LumenHelix Solutions](https://lumenhelix.com) portfolio — applied symbolic dynamics & reversible computation for deterministic, traceable AI systems.

PROGpilot is a Next.js 14 operations platform built by LumenHelix for counter-propaganda and narrative-threat monitoring. It uses React Server Components, TypeScript, Tailwind CSS, and shadcn/ui components to give operators a fast, deterministic workspace for identities, stances, missions, and target entities.

## Why this exists

- **Act with structure.** Every identity, stance, and mission is tracked with status, history, and evidence links.
- **Deploy anywhere.** Next.js standalone output runs on Node.js, serverless, or container targets.
- **Own the data.** Optional Neon Postgres backend; demo mode runs locally without external credentials.

## Quick start

Install and run PROGpilot in under two minutes.

### macOS / Linux

```bash
# Clone
git clone https://github.com/lumenhelixsolutions/PROGpilot.git
cd PROGpilot

# Install & run
npm install
npm run dev
```

### Windows (PowerShell)

```powershell
# Clone
git clone https://github.com/lumenhelixsolutions/PROGpilot.git
Set-Location PROGpilot

# Install & run
npm install
npm run dev
```

### Windows (Git Bash / WSL)

```bash
git clone https://github.com/lumenhelixsolutions/PROGpilot.git
cd PROGpilot
npm install
npm run dev
```

> **Device note:** PROGpilot is tested on Windows 11, macOS Sonoma, Ubuntu 22.04/24.04, and modern mobile browsers.

## Full documentation

Visit the launch page for architecture, API reference, and deployment guides:  
**https://lumenhelixsolutions.github.io/PROGpilot/**

## Features

| Feature | What it gives you |
|---------|-------------------|
| Identity management | Create and track response personas, affiliations, and stance profiles in one auditable workspace. |
| Mission coordination | Plan and monitor operations from draft through running, completed, and archived states. |
| Target entity tracking | Map narratives, sources, and relationships with timestamped evidence links. |
| Operational dashboard | Real-time counts of identities, stances, programs, missions, targets, and running operations. |

## Architecture at a glance

```
PROGpilot/
├── app/           Next.js 14 app router (React Server Components)
├── components/    shadcn/ui + custom Tron-themed UI blocks
├── lib/           Auth, DB, demo data, and utility modules
├── styles/        Tailwind CSS and global theme
└── public/        Static assets and icons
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

## Support & consulting

Need deterministic AI systems with full traceability? LumenHelix builds reversible computation kernels, governance layers, and end-to-end AI integrations.

- **Website:** https://lumenhelix.com
- **Services:** AI diagnostics, B.Y.O. support packages, governance audits
- **Research:** TEN² kernel, R.U.B.I.C. boundary discipline, C.O.R.E. constraint lens

## License

Released under the MIT License.

---

<p align="center">
  <sub>Engineered by <a href="https://lumenhelix.com">LumenHelix Solutions</a> — Applied Symbolic Dynamics & Reversible Computation.</sub>
</p>
