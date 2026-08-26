# Predictability, Wages, and Gatekeeping in the H-1B Program — project website

**Live:** https://qss45-h1b.vercel.app

The public write-up for a QSS 45 final project (Dartmouth College, Summer 2026) on
whether USCIS H-1B denials are predictable from employer characteristics.

**Analysis, data, and notebooks:** https://github.com/MuhammadMoiz20/h1b-gatekeeping

---

## Stack

React 19 + Vite, deployed on Vercel. No UI framework, no CSS library — one stylesheet of
design tokens and layout.

```
index.html            fonts, meta, inline SVG favicon
vercel.json           framework / build / output declaration
public/figures/       the 14 figures produced by the analysis notebooks
src/
  App.jsx             the page: five narrative sections + footer
  DenialField.jsx     the hero visualisation (see below)
  Figure.jsx          <figure> with a numbered caption
  Rail.jsx            scroll-progress rail (IntersectionObserver)
  data.js             every number quoted on the page
  index.css           design tokens and all layout
```

## Design notes

**The palette comes from the charts, not the other way round.** The tokens are the exact
values used by the matplotlib style in the analysis repo — surface `#fcfcfb`, blue
`#2a78d6`, vermilion `#eb6834`. The figures are pre-rendered PNGs with a baked-in
background, so matching it exactly keeps them from sitting in visible grey boxes, and
lets vermilion mean the same thing in the prose that it means inside a chart: denied.

The site is light-only by decision. A dark theme would turn fourteen light PNGs into
glowing rectangles.

**The hero is a field of 1,000 marks**, one per initial H-1B petition, scaled. Struck
marks were denied. It advances once through FY2017 → FY2022 and then hands the years to
the reader. Each mark holds a fixed threshold drawn from a seeded generator, so the sets
nest: everything denied at a 2.2% rate is also denied at 24.3%. What moves is the regime,
not the random numbers. Autoplay rests on FY2022 rather than FY2023, which is a partial
year and would be a misleading final state.

`src/data.js` is the single source of truth for figures quoted in prose. Every value was
read off a clean notebook run.

## Develop

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deploy

```bash
vercel deploy --prod --yes
```

Responsiveness is checked by sweeping the DOM for horizontal overflow at 360, 390, 768
and 1440px; the layout should report zero offenders at all four.
