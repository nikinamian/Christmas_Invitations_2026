# Merry Christmas

A one-screen animated invitation for a Christmas gathering: Santa's letter flies in, the invitation opens, and guests can sign a shared Nice List. Each name can be added only once, and everyone sees the same names.

## Party details

- Tuesday, December 22 at 6pm
- 10350 Summer Holly Circle, Los Angeles, CA 90077
- Christmas pajama party: everyone must wear Christmas pajamas
- Squishy trading white elephant, dinner, eggnog, decorating cookies, and game night

## Run locally

```bash
npm install
npm run dev
```

Open the local URL from the dev server. Tap the flying envelope, read Santa's letter, then open the invitation.

## GitHub Pages

This site is a static Next.js export, so it can live on GitHub Pages.

```bash
NEXT_PUBLIC_BASE_PATH=/Christmas_Invitations_2026 npm run build
```

The built files land in `out/`. For a project site, set `NEXT_PUBLIC_BASE_PATH` to `/<repo-name>`. For a user site, leave it empty.

A GitHub Actions workflow in `.github/workflows/pages.yml` builds and deploys `out/` when Pages is enabled for the repository.
