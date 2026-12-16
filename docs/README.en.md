# Geometric Algorithms and Complexity

Xu Cao · Wenxuan Xiao · Wenrui Zhao

[中文首页](../README.md) · [Main PDF](../paper/geometric-transversals/geometric-transversals.pdf) · [Expanded PDF](../paper/geometric-transversals/geometric-transversals-expanded.pdf) · [Zenodo v3](https://doi.org/10.5281/zenodo.25242533) · [Evidence by statement](results.en.md) · [Citing the archive](citation.md)

Can every site reach every target by strictly decreasing its distance at each step? For one source, each candidate neighbor covers the targets it improves. The geometry determines the available sets. This leads to two related questions. How small can a transversal be, and how well do fractional and semidefinite relaxations predict its size?

The current working edition has a 449-page main text and a 656-page expanded text. The [page concordance](pages.tsv) locates 142 statements. The [source inventory](absorption.tsv) maps the 785 supporting documents at revision `bdcb7db` to their chapters and proof scopes. The [geometry register](geometry-frontiers.md) distinguishes exact results from conditional statements and open extensions.

## Reading paths

**Research since the two PDFs.** For $R=1/\varepsilon$, the planar weak-net bounds for arbitrary convex sets are [a lower bound](../notes/272_two_quadratic_coordinates_for_planar_weak_nets.md#english) of $\Omega(R(\log R)^3/(\log\log R)^2)$ and [an upper bound](../notes/276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#english) of $O(R^{3/2}\log^2(2R))$. A [slicing argument](../notes/277_slicing_spatial_weak_nets_by_a_plane.md#english) gives $O(R^{5/2}\log^3(2R))$ in three dimensions. In every fixed $d\ge3$, a [direct transfer](../notes/279_planar_transfer_for_weak_nets_in_every_dimension.md#english) yields $f_d(R)\le C_d R^{d-2}\log(2R) f_2(C_dR)$. [Encoding a mean](../notes/274_an_encoded_mean_in_quadratic_moment_lifts.md#english) gives $\Omega(R^{3/2}\log R)$ in dimension five. For $O(\log R)$-bit coordinates the [simplex volume ratio bound](../notes/283_volume_ratios_and_weak_nets_in_fixed_dimension.md#english) gives $O_d(R^{d-1}\log^2(2R))$. With one unrestricted coordinate and all others rational of $R^{o(1)}$ bits, the [planar](../notes/287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md#english) and [higher-dimensional](../notes/288_arithmetic_preservation_for_affine_sections.md#english) bounds are $R^{d-2+(1+\sqrt{17})/4+o(1)}$. The [projection lemma](../notes/265_projecting_flat_queries_and_quadratic_moments.md#english) gives a quadratic lower bound in dimension six. A [matching planar upper bound](../notes/273_rational_grid_curves_and_cubic_direction_counts.md#english) holds for a restricted grid model. The general tight order in Handbook Problem 2 remains open.

| Start with | Read next | Keep fixed |
|---|---|---|
| [Strong epsilon-nets](results.en.md#r01) | Chapters 1–3 and 9 | The threshold, then the sample. Equal radii still permit logarithmic growth. |
| [Frequency estimation](results.en.md#r10b) | Chapters 3 and 10 | Problem 8 has a sharp rate. [Problem 9](results.en.md#r03n) depends on the definition of shallow complexity. |
| [Rounding and inverse theorems](results.en.md#r12z) | Chapters 3, 10, 12, 14 and 16 | Fix the statistics first. Near equality forces residual structure in [critical nets](results.en.md#r12o) and [shared covers](results.en.md#r16i). [Modular prediction](results.en.md#r14m) allows a change in rank. |
| [Cubic envelopes and ellipses](results.en.md#r04) | Chapters 4–6 | The [joint theorem](results.en.md#r05j) optimizes over lists subject to cardinality, span and center-line budgets. Prescribed lists have their own estimates. |
| [Finite balls](results.en.md#r07) | Chapters 7–9 and [Note 43](results.en.md#x43) | A sixteen-site instance requiring twelve hits must have [at least 68 exact pairs](results.en.md#r07h). Its existence remains open. |
| [Simultaneous thresholds](results.en.md#r10) | Chapters 10–12 | A single sequence suffices in dimension four. The [three-dimensional sequence](results.en.md#r10q) permits deletions in a restricted window. For dual rectangles the [number of families](results.en.md#r12r) is sharp on every window. |
| [Approximate quadratic constraints](results.en.md#r11d) | Chapter 11 | Two moving equations have sharp linear threshold γ³ and bounded-piece threshold γ⁴. [Singular values](results.en.md#r11n) use normalized spherical evaluations. [Power margins](results.en.md#r11v) use squared distances in the original space. |
| [Inscribed polytopes](results.en.md#r13) | Chapters 13–14 | Facets require equality for the prescribed vertices and strict separation elsewhere. |
| [Navigation covers](results.en.md#r15) | Chapters 15–19 | Orientation determines whether two sources can share an edge. The [undirected edge budget](results.en.md#r19c) is strongly NP-complete on integer sites in the Euclidean plane. The construction allows ties. The [three-budget transfer](results.en.md#r19v) uses logarithmic dimension and avoids all distance ties. |
| [Parity constraints](results.en.md#ra1) | Appendix A | A split-closure bound concerns the specified relaxation. Statistical detection and exact recovery use explicit distributions. |

The [main text](../paper/geometric-transversals/geometric-transversals.tex) and the [expanded proof source](../paper/geometric-transversals/geometric-transversals-expanded.tex) share the same chapters. The latter prints the longer derivations where each estimate is used. The [source and replay guide](proof-sources.md) documents the offline package.

[Appendix B](../paper/geometric-transversals/chapters/checks.tex) records reproducible computations. [Appendix C](../paper/geometric-transversals/chapters/formal.tex) and the [Lean map](../lean/analysis/checks/Transversals.md) give the scope of formal verification. They identify statements for which only a direction, a finite witness or a conditional estimate has been checked. [Appendix D](../paper/geometric-transversals/chapters/index.tex) tracks earlier notes. The detailed working notes are mainly in Chinese.

[Zenodo v3](https://doi.org/10.5281/zenodo.25242533) contains the 291-page main edition, the 440-page expanded edition and the reproducibility archive. Use the [page concordance](../publications/zenodo/v3/pages.tsv) to locate the same statement in those archived editions. The [citation guide](citation.md) includes BibTeX.

The [first archived version](https://doi.org/10.5281/zenodo.25147506) predates the integrated monograph. The [version series](https://doi.org/10.5281/zenodo.25147505) collects releases. For a particular claim, cite a version that contains its proof. For the research agenda, see the [separate list of open questions](frontiers.md).
