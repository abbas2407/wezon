# we.zon site

```
npm install
npm run dev      # http://localhost:5199
npm run build    # output in dist/
```

- Brand, contacts, social links, map regions: `src/config/brand.ts`
- Section text, services, projects, FAQ: `src/config/content.ts`
- Hero particle shapes: `src/lib/shapes.ts`
- Contact form backend: copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT`

Before launch: add WhatsApp number, phone and social URLs; set the form endpoint; review the draft Privacy and Terms text; confirm the map regions; replace concept projects with real ones.
