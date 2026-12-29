# aroon.cc

Aroon Narayanan's website. Plain HTML, CSS and JavaScript with no build step: edit a file, push, and the site updates.

- `index.html`: everything on the page. Each paper is one `<article class="paper">` with its title, coauthors, abstract, figure, link and journal status. The research statement at the top links to papers by their `id`, and the margin note copies its content from the paper's entry, so a paper is only ever edited in one place.
- `assets/site.css`, `assets/site.js`: the design, and the behavior of the highlighted findings. The one accent color is the blue of the slides, `--mark` at the top of `site.css`.
- The old address, sites.google.com/view/aroon-narayanan, is a Google Site whose Home, Research, CV and Contact pages each show this site in a full-page frame, because Google Sites can't redirect. `site.js` notices the frame, adds the "Now at www.aroon.cc" link and opens outside links and PDFs in a new tab. Updates here show up there by themselves.
- `research/`, `cv/`, `home/`, `contact/`: forward the addresses of the previous site.
- `cv/Aroon-Narayanan-CV.pdf` and `papers/`: the PDFs the site links to. To update one, replace the file and keep its name.

When a paper is revised, update its abstract and check the numbers in its figure. The sources of the current numbers:

| Paper | Version used | Numbers in the figure |
| --- | --- | --- |
| persistence | SSRN, 30 October 2026 | Persistence 0.27 to 0.38 (profitability), 0.74 (sales), 0.78 (employment); share reached after t years is 1 - persistence^t |
| learning-content | SSRN, 23 July 2026, Table 7 Panel B | 2024 estimates by AI capability and poaching rate, log units; bars are 1.96 standard errors |
| markups | SSRN, 15 May 2026 | Equations 7 to 9 and Figure 5: 0.140 (t = 5.95), -0.047 (t = 0.91), -0.186 (t = 3.57) |
| shield-and-cage | SSRN, 29 April 2026 | -3.4 percentage points and no penalty, page 6 |
| governance | PDF, 25 November 2025 | 12%, 66%, 34%, from the abstract |
| partial-integration | PDF, 16 April 2026 | Diagram of section 4.2, no numbers |
| interest-caps | NBER 35166, May 2026 | Schematic, no numbers |
