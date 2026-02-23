# AlgoCore

AlgoCore is a single-page, interactive algorithm learning app that visualizes classic algorithms and shows explanations, steps, and code examples in Python and C#.

## Features
- 10 algorithm cards with search, sort, graph, and data-structure topics
- Detail view with description, steps, complexity, and stability
- Animated visualizations for sorting, graph traversal, hashing, and DP
- Code snippets in Python and C# for each algorithm

## Project Structure
- `index.html` — main UI
- `style/style.css` — styling
- `js/data.js` — algorithm content and metadata
- `js/animation.js` — visualization logic
- `js/script.js` — UI behavior

## Run Locally
1. Open `index.html` in your browser
2. Or serve locally:

```bash
# any static server works
python -m http.server 5500
```

Then open `http://localhost:5500`.

## Notes
This project is frontend-only and requires no build step.
