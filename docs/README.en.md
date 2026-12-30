# Geometric Algorithms and Complexity

Xu Cao · Wenxuan Xiao · Wenrui Zhao

[中文首页](../README.md) · [Main PDF](../paper/geometric-transversals/geometric-transversals.pdf) · [Expanded PDF with offline files](../paper/geometric-transversals/geometric-transversals-expanded.pdf) · [Reading guide](reading.en.md) · [Evidence by statement](results.en.md) · [Citation](citation.md)

**[v5.5 · Illustrated English edition](../paper/geometric-transversals/v5.5/README.md)** · [Main text](../paper/geometric-transversals/v5.5/geometric-transversals-v5.5.pdf) · [Expanded proofs](../paper/geometric-transversals/v5.5/geometric-transversals-v5.5-expanded.pdf)

Can every site reach every target by strictly decreasing its distance at each step? For one source, each candidate neighbor covers the targets it improves. The geometry determines the available sets. This leads to two related questions. How small can a transversal be, and how well do fractional and semidefinite relaxations predict its size?

**[Geometric Transversals across Scales](../paper/geometric-transversals/README.md) · v5** spans 19 chapters and four appendices. The main edition has 582 pages. For offline reading, download the 905-page expanded edition. It includes the full derivations. Its PDF attachments for Appendices B, C and D contain the programs and original certificates, Lean sources, and research notes.

## Reading paths

- **[Problem 2](handbook/problem-2.en.md)** remains open for planar convex sets. The [current bounds](results.en.md#r06p) leave a gap in the exponent. The [chain criterion](results.en.md#r06dx) gives an equivalent formulation.
- **[Problem 7](handbook/problem-7.en.md)** has an existence proof for every fixed dimension in the question. [Theorem 17.4](results.en.md#r17z) bounds the size of the cutting. Construction time is a separate question.
- **[Problem 8](results.en.md#r10b)** has a sharp rate. **[Problem 9](results.en.md#r03n)** has a negative answer under the handbook definition and a positive one under direct trace counting.
- **[Navigation](results.en.md#r19c)** leads to strong NP-completeness in the plane, even [without distance ties](results.en.md#r19cp).

See the [guide to the inverse theorems](../paper/geometric-transversals/geometric-transversals.pdf#page=7) for the order of choice in estimation and covering. For other topics see the [chapter guide](reading.en.md), the [opening survey](../paper/geometric-transversals/resolutions.tex) and the [open questions](frontiers.md). Use the [page concordance](pages.tsv) to locate 247 statements in both editions.

The [30 December research supplement](advances/README.md#english) records later proofs, corrections and offline checks by problem number. The v5 text and its statement identifiers remain unchanged.

From the repository root, `python -B -X utf8 docs/catalog.py --find 1818 R06DX H2DP` locates a note, a statement and a computation. The output uses Chinese descriptions and repository paths.

Cite [Zenodo v5](https://doi.org/10.5281/zenodo.25692010) with the edition and theorem number. The [two PDFs](https://zenodo.org/records/25692010) match [commit `10750d1a6392`](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/10750d1a6392c1c0eb54522399099e4903d53645d5b5697fdd13080c9df41800). See the [file checksums](../publications/zenodo/v5/README.md) and [earlier releases](https://doi.org/10.5281/zenodo.25147505).
