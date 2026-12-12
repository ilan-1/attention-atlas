# Attention Atlas

[Open the guide](https://ilan-1.github.io/attention-atlas/) · [Timeline](https://ilan-1.github.io/attention-atlas/#timeline) · [Compare](https://ilan-1.github.io/attention-atlas/#compare) · [Glossary](https://ilan-1.github.io/attention-atlas/#glossary)

An interactive reference for neural attention. Start with a word in a sentence, switch to the heatmap and follow the arithmetic behind the same row. Other lessons let you adjust a sparse window, group query heads, walk through tiled softmax and explore recurrent memory.

The collection covers selected mechanisms, precursors, position methods and implementation techniques. Their dates mark the featured paper or milestone. Some concepts developed earlier or in parallel. Each lesson links to a primary paper or a retrospective where indicated.

## Reading the examples

The diagrams use teaching inputs, never trained-model outputs. The first example constructs queries and keys to give a recognizable pattern. A large weight does not by itself establish why a model made a prediction. The flow view rounds percentages independently. The Math tab uses unrounded coefficients for the weighted sum.

The simplified diagrams isolate one design choice. For example, the routing demos use illustrative rankings in place of trained indexers. Patch diagrams show visibility or selection. Memory examples use two coordinates. Cache comparisons hold precision and head width fixed. Operation counts are not benchmarks.

## Run locally

Open [docs/index.html](docs/index.html) directly or serve the folder with Python 3.

```sh
python3 -m http.server 8000 --directory docs
```

Visit [localhost:8000](http://localhost:8000/). The site uses plain HTML, CSS and JavaScript, with no build step, API key, CDN or runtime dependency. For tests use Node.js 18 or newer.

```sh
node --test test.js
```

## Update the guide

1. Add a paper to the `papers` object in [docs/content.js](docs/content.js). Use its arXiv ID or add a link in `paperURL`.
2. In the relevant group, add a lesson with a stable, unique lowercase slug. The three steps use a vertical bar as their separator.

   ```js
   lesson(id, title, year, paper, kind, summary, problem,
     'First step|Second step|Third step', formula, cost, trade, searchAliases);
   ```

3. Choose a diagram that accurately represents the method. [docs/models.js](docs/models.js) contains the scoring and visibility rules for token flows. Add a new kind to `flowKinds` and implement its rule in `model` when a new weighting pattern is needed. For a custom diagram add a toolbar title and a branch in `special` in [docs/app.js](docs/app.js). Treat all copy as reviewed source code.
4. The sidebar, search, timeline, comparison selectors and lesson navigation derive from the catalog. Check the new lesson at narrow and wide widths, verify its reference and run the tests. Add a numerical test for new calculations.
5. Submit a pull request or commit to `main`. GitHub Pages publishes the `/docs` folder on that branch. Keep existing slugs stable so shared links continue to work.

Corrections and suggested papers are welcome in [Issues](https://github.com/ilan-1/attention-atlas/issues). Include the lesson link and a primary reference.
