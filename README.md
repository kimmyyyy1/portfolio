# Kim Medrano — Portfolio

Personal developer portfolio showcasing client systems, civic-tech work, and capstone projects built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS v4**.

## Featured Projects
1. **NAS Student-Athlete Information System (SAIS)** — Live (`https://sais.nas.edu.ph`)
2. **NAS Intranet Portal & Campus Operations Hub** — Live (`https://intranet.nas.edu.ph`)
3. **TrackNAS — Agency Performance Monitoring & Evaluation** — Live (`https://monitoringandevaluation.nas.edu.ph`)
4. **NAS Materials Ticketing & Inventory System** — Collaboration (Pending Deployment)
5. **PilaFree — RHU & Public Clinic Virtual Queue System** — Live (`https://pilafree.onrender.com`)
6. **MindMaster — Multi-Grid Sudoku Android Game** — Tarlac State University Capstone (Unity 2D & C#)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Output is generated in `dist/`.

## Deploy on Cloudflare Pages (Free `*.pages.dev`)

1. Push this repository to GitHub.
2. In Cloudflare Dashboard, go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select this repository and configure:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy** to publish at `https://<your-project>.pages.dev`.
