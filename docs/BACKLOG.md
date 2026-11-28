# Backlog (paste into GitHub Projects as cards)

Each card has a "done when" line. Keep at most 2 cards in Doing.

## Phase 1: Manual part finder
1. **Pick 3 kits.** Done when: names are listed in the README.
2. **Download their manuals** from manual.bandai-hobby.net (personal use, do not commit PDFs). Done when: 3 PDFs are in your local `manuals/` folder.
3. **Find the runner pages.** Done when: you know which page of each manual shows the runner diagrams.
4. **Build the dataset.** Done when: each kit has a JSON file with at least 20 parts (number, name, step, runner).
5. **Run the search page.** Done when: typing "B12" shows the right runner for each kit.
6. **Add runner diagrams.** Done when: cropped images are in `public/runners/` and show next to results.

## Phase 2: Photo mode
7. **Take 5-10 test photos of runners.** Done when: photos are clear and the molded letters and numbers are readable.
8. **Spike: try reading them with a vision model.** Done when: you know how many photos it reads correctly (write the number down).
9. **Add the serverless function** `/api/read-runner` and an upload button. Done when: a photo returns a runner letter and part numbers.
10. **Handle failures.** Done when: an unreadable photo falls back to manual search with a clear message.

## Phase 3: Ship it
11. **Deploy to Vercel.** Done when: you have a live link.
12. **Write the README.** Done when: it has a screenshot, what it does, what was hard, and what is next.
