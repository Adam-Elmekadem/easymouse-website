# EasyMouse website

Download site for EasyMouse: hero, features, how it works, production builds and changelog.
Dark mode, blue / purple / dark blue only.

Stack: Next.js 16.5 (App Router, Turbopack), Tailwind CSS 4.3, Motion 15 (Framer Motion), GSAP 3.15 + ScrollTrigger.

## Run
```powershell
npm install
npm run dev      # http://localhost:3000
npm run build; npm start
```

## Builds, download links and ratings (Supabase)
Download links come from the Supabase project **easymouse** (tables `releases` and `builds`).
The site falls back to `src/data/releases.ts` if Supabase can't be reached.

To publish a new version:
1. Create a GitHub Release (e.g. `v1.1.0`) and attach the .exe and .apk.
2. In Supabase > Table editor: add a row to `releases`, then one row per platform in `builds`
   with `url` = the release asset link, `size`, and `sha256` (`Get-FileHash <file>` in PowerShell).
3. Set the old release's `channel` to `archived`. No redeploy needed.

Ratings are stored in `ratings`. Visitors can only add a rating (1 to 5 stars, optional name and comment);
nobody can edit or delete through the site. Delete spam in the Supabase table editor.

Binaries in `public/downloads/` are git-ignored.

Deploys on Netlify from the GitHub repo (`netlify.toml`).

## Where things are
- `src/data/releases.ts`: versions, notes, download files
- `src/app/globals.css`: color palette (`@theme`)
- `src/components/`: Hero, Features, HowItWorks, Builds, Changelog, Stats, Nav, Footer
