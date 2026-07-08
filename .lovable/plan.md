## Plan: Replace Project Cards with "Coming Soon" Placeholders

### What
Swap the two current project cards (Aegis-Scan and Cryptos-v2) for clearly marked placeholder cards that look polished but signal "work in progress."

### How
1. **Update `src/routes/index.tsx`** — Replace the `projects` array entries:
   - Card 1: "Project Alpha" — "Coming soon. SOC lab environment for threat detection and incident response workflows."
   - Card 2: "Project Beta" — "Coming soon. Network monitoring dashboard with SIEM integration and alerting logic."
   - Stack tags: `TBA // TBA`
   - Status badge: `COMING_SOON` in primary color

2. **Generate a generic cybersecurity placeholder image** — One themed graphic (dark terminal/matrix aesthetic) to be used as the preview image for both placeholder cards, keeping visual consistency.

3. **Style the placeholders** — Slight opacity reduction (e.g., `opacity-60`) on the image wrapper + the `COMING_SOON` badge to distinguish them from completed projects at a glance.

### No structural changes
- Grid layout, card component structure, and scroll anchor (`#projects`) remain untouched.
- When real projects are ready, you (or I) simply edit the same `projects` array with names, descriptions, stack tags, and images.
