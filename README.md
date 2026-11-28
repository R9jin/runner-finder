# Runner Finder

A small web tool for Gunpla builders. Pick a kit, type a part number from the manual (like `B1 12`), and see which runner it is on, which section of the build it belongs to, and the manual step where it is used.

Built as a side project with React, Vite and Tailwind. Not affiliated with Bandai.

## Features

- Search by part number. `b112`, `B1-12` and `B1 12` all find the same part.
- Shows the runner diagram, the assembly section and the manual page.
- Shows a cropped picture of the manual step that uses the part, with the part label boxed in red.
- Tag mode: click a part's circled number on the runner diagram to save its position. Tagged parts zoom in on the runner.
- Every JSON file in `src/data/kits/` shows up in the kit dropdown automatically.

## Kits

| Kit | Parts | Notes |
| --- | --- | --- |
| HG Mighty Strike Freedom Gundam | 143 | Read by eye from the manual. Usage pictures for most parts. |
| HG Infinite Justice Gundam Type II | 181 | Part numbers found automatically from the assembly pages, then checked by eye. Some numbers may be missing. |

## Run it

```bash
npm install
npm run dev
```

Open the local address shown in the terminal.

## Add a kit

1. Download the manual from the [Bandai Hobby manual site](https://manual.bandai-hobby.net/) for your own use. Do not commit the PDFs (`.gitignore` blocks them).
2. Copy `docs/kit-template.json` to `src/data/kits/your-kit-id.json`.
3. Fill in runners and parts from the manual's assembly pages. `name` is the assembly section (Head, Legs, ...) because manuals do not name individual parts, and `page` is the manual page.
4. Crop each runner diagram into `public/runners/` and point `image` at it.
5. Optional: crop the manual step for each part into `public/steps/<kit-id>/` and set `usage` on the part.
6. Add an empty `src/data/tags/your-kit-id.json` containing `{}`.
7. Reload. The kit shows up in the dropdown.

## Tag part positions

1. Tick **Tag mode**.
2. Pick a part, then click its circled number on the runner diagram.
3. Tags are saved in your browser. Click **Copy tags JSON** and paste the result into `src/data/tags/<kit-id>.json` to keep them in the repo.
4. Untick Tag mode. Tagged parts now zoom in on the runner, with a link to show the whole runner.

## How the data was made

The manuals are scanned images with no text. The step-page labels (like `B1 12`) were located with OpenCV and read with Tesseract OCR, then corrected by eye. Tesseract misreads some digits, especially 5, so every list should be spot-checked against the paper manual. The circled numbers on the runner diagrams were too small to find reliably, which is why positions are tagged by hand.

## Roadmap

- Photo mode: upload a photo of a runner and read the molded letter and numbers with a vision model (Claude API, through one serverless function so the key stays off the browser).
- More kits (HG Barbatos Lupus and Lupus Rex are next).
- Fill the missing Infinite Justice parts.

Cards for this are in `docs/BACKLOG.md`.

## Deploy

1. Push to GitHub (see below).
2. Import the repo at [vercel.com/new](https://vercel.com/new). Vite is detected automatically.
3. Every push to `main` deploys.

For the photo mode later, add `ANTHROPIC_API_KEY` under Project Settings > Environment Variables. Never commit it.

## Push to GitHub

Create an empty repo on GitHub first (no README or .gitignore), then:

```bash
git init
git add .
git commit -m "Runner finder"
git branch -M main
git remote add origin https://github.com/<your-username>/runner-finder.git
git push -u origin main
```

## Copyright

Manuals and their images belong to Bandai. `public/runners/` and `public/steps/` contain crops from those manuals. Keep the repo private, or remove those folders before making it public or deploying a public site.

## Stack

React, Vite, Tailwind CSS, JSON data files, Vercel.
