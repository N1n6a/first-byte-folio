## Portfolio build plan — cyber-terminal direction

A dark cyber-terminal aesthetic portfolio for a 2nd-year CS / Cybersecurity student at AOU Egypt. Pulled directly from the selected prototype (sidebar rail + green-on-black with JetBrains Mono headers).

### Pages & routes
Single landing route (`src/routes/index.tsx`) with anchored sections — appropriate for a portfolio.

Sections (in order):
1. **Hero** — "Active Session: AOU Egypt Node" badge, large mono headline, intro sentence
2. **About / Stats** — 3-card grid: Academic Path (Year 02 / CS), Specialization (Cybersecurity), Field Operations (current focus)
3. **Skills / Arsenal** — grid of tools & languages (Python, C++, Linux, Wireshark, Burp, Nmap, etc.)
4. **Projects** — 2 placeholder project cards with generated cyber imagery
5. **Certifications** — 3 cards (CompTIA Security+, eJPTv2, OSCP — marked as in-progress / target)
6. **Contact / Footer** — LinkedIn, GitHub, email

### Design tokens (locked from prototype)
Added to `src/styles.css`:
- `--background: #050505` / `--foreground: #ffffff`
- `--primary: #00ff94` (terminal green accent)
- `--surface: #0f1117`, `--secondary: #1a1d23`
- `--muted-foreground: #94a3b8`
- Fonts: JetBrains Mono (headings, mono labels) + Inter (body) via Google Fonts in `__root.tsx`

### Components
- `src/components/SidebarNav.tsx` — fixed left rail with status dot, anchor links, vertical "System_v4.2.0" label
- `src/components/TopBar.tsx` — top status strip ("STATUS: STABLE · LOC: EGYPT_NODE")
- Sections inlined in `index.tsx` (small portfolio, no need to over-split)

### Assets
Generate 2 project hero images with `imagegen` (fast, 1200×675):
- Aegis-Scan: glowing green network nodes / topology
- Cryptos-v2: abstract encryption blocks / matrix-style data

### Placeholder content
Since you didn't share your name/links yet, I'll use clear placeholders (`Your Name`, `your@email.com`, `github.com/yourhandle`) you can swap in one pass. Projects will use the two from the prototype (Aegis-Scan, Cryptos-v2) as illustrative examples — easy to rename later.

### SEO
`head()` in index route: title "Portfolio — Cybersecurity Student, AOU Egypt", meta description, og tags.

### Out of scope (for now)
No CMS, no backend, no contact form (just mailto). Easy to add Lovable Cloud + a form later if you want.

After you approve, send me your name + any real project names / links and I'll bake them in during the build.