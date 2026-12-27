# Geometric Algorithms and Complexity

Xu Cao · Wenxuan Xiao · Wenrui Zhao

[中文首页](../README.md) · [Main PDF](../paper/geometric-transversals/geometric-transversals.pdf) · [Expanded PDF with offline files](../paper/geometric-transversals/geometric-transversals-expanded.pdf) · [Reading guide](reading.en.md) · [Evidence by statement](results.en.md) · [Citation](citation.md)

Can every site reach every target by strictly decreasing its distance at each step? For one source, each candidate neighbor covers the targets it improves. The geometry determines the available sets. This leads to two related questions. How small can a transversal be, and how well do fractional and semidefinite relaxations predict its size?

**[Geometric Transversals across Scales](../paper/geometric-transversals/README.md) · v5** spans 19 chapters and four appendices. The main edition has 568 pages. For offline reading, download the 892-page expanded edition. It includes the full derivations. Its PDF attachments for Appendices B, C and D contain the programs and original certificates, Lean sources, and research notes.

## Reading paths

- **[Problem 2](handbook/problem-2.en.md)** remains open for planar convex sets. The [current bounds](results.en.md#r06p) leave a gap in the exponent. The [chain criterion](results.en.md#r06dx) gives an equivalent formulation.
- **[Problem 7](handbook/problem-7.en.md)** has an existence proof for every fixed dimension in the question. [Theorem 17.4](results.en.md#r17z) bounds the size of the cutting. Construction time is a separate question.
- **[Problem 8](results.en.md#r10b)** has a sharp rate. **[Problem 9](results.en.md#r03n)** has a negative answer under the handbook definition and a positive one under direct trace counting.
- **[Navigation](results.en.md#r19c)** leads to strong NP-completeness in the plane, even [without distance ties](results.en.md#r19cp).

For other topics see the [chapter guide](reading.en.md), the [opening survey](../paper/geometric-transversals/resolutions.tex) and the [open questions](frontiers.md). Use the [page concordance](pages.tsv) to locate 234 statements in both editions.

From the repository root, `python -B -X utf8 docs/catalog.py --find 1818 R06DX H2DP` locates a note, a statement and a computation. The output uses Chinese descriptions and repository paths.

The [v5 repository snapshot](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/1f1938df8759b1ba22194a8904923fd0293b3c0d68866d6639d71ac1b42533ae) has no Zenodo release. Cite the commit and theorem number for v5. The [v4 archive](https://doi.org/10.5281/zenodo.25499008) and [earlier releases](https://doi.org/10.5281/zenodo.25147505) have their own contents and page numbers.
