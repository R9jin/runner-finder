# Runner Finder

Find which runner a Gunpla part is on. Pick a kit, type a part number from the manual (like `B12`), and see the runner, the build step, and the runner diagram.

Phase 1 (this repo today): manual part-number search.
Phase 2 (planned): upload a photo of a runner and read the molded letters and numbers with a vision model.

## Run it

```bash
npm install
npm run dev
```

Then open the local address shown in the terminal.

## Add a kit

1. Download the manual from the [Bandai Hobby manual site](https://manual.bandai-hobby.net/) for your own use. Do not commit the PDFs (the `.gitignore` blocks them).
2. Copy `docs/kit-template.json` to `src/data/kits/your-kit-id.json`.
3. Fill in runners and parts from the manual's assembly pages. `name` is the assembly section (Head, Legs, ...) because manuals don't name individual parts, and `page` is the manual page.
4. Crop each runner diagram, save it in `public/runners/`, and point `image` at it (for example `/runners/hg-example-kit-A.png`).
5. Reload. The kit shows up in the dropdown automatically.

Part numbers are written like the manual (`B1 12` = runner B1, part 12); search ignores spaces and dashes, so `b112` and `B1-12` also work. Runner crops come from Bandai's manual, so keep the repo private or leave `public/runners/` out of any public push.

## Put it on GitHub

```bash
git init
git add .
git commit -m "Initial scaffold"
git branch -M main
git remote add origin https://github.com/<your-username>/runner-finder.git
git push -u origin main
```

Create the empty repo on GitHub first (no README or .gitignore, since this repo has them).

## Deploy on Vercel

1. Import the GitHub repo at vercel.com/new.
2. Framework preset: Vite. Keep the defaults.
3. Every push to `main` deploys automatically.

For Phase 2, add `ANTHROPIC_API_KEY` under Project Settings > Environment Variables. Never commit it.

## Tracking

Cards live in `docs/BACKLOG.md`. Paste them into GitHub Projects (Backlog, Doing, Done).

## Stack

React, Vite, Tailwind CSS, JSON data files, Vercel.

## Notes

Manuals belong to Bandai. This project stores only the part lists and runner diagrams you extract for personal and portfolio use. It is not affiliated with Bandai.
