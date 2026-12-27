# Reading guide

[English home](README.en.md) · [中文导读](README.md) · [Problem 2](handbook/problem-2.en.md) · [Problem 7](handbook/problem-7.en.md) · [Evidence](results.en.md) · [Page concordance](pages.tsv)

The [opening survey](../paper/geometric-transversals/resolutions.tex) gives answers to Handbook Problems 3 through 9. [Finite cofacial corrections](results.en.md#r13f) cover every residue for caps at least 24 above the stated threshold. For algorithms see [first visits](results.en.md#r15h), [determinant descent](results.en.md#r15d), [noncrossing navigation](results.en.md#r19k), [forced denominators](results.en.md#r19z) and [squared-length prices](results.en.md#r19q).

| Start with | Read next | Keep fixed |
|---|---|---|
| [Strong epsilon-nets](results.en.md#r01) | Chapters 1–3 and 9 | The threshold, then the sample. Equal radii still permit logarithmic growth. |
| [Frequency estimation](results.en.md#r10b) | Chapters 3 and 10 | Problem 8 has a sharp rate. [Problem 9](results.en.md#r03n) depends on the definition of shallow complexity. |
| [Inverse theorems](../paper/geometric-transversals/geometric-transversals.pdf#page=7) | Chapters 3, 6, 9, 10, 12, 14 and 16 | [Class proportions](results.en.md#r09q) decide when extremal cost is possible. One [query law](results.en.md#r12cl) works across budgets. See also [rank-one prediction](results.en.md#r14a) and [shared edges](results.en.md#r16i). |
| [Cubic envelopes and ellipses](results.en.md#r04) | Chapters 4–6 | The [joint theorem](results.en.md#r05j) optimizes over lists subject to cardinality, span and center-line budgets. Prescribed lists have their own estimates. |
| [Finite balls](results.en.md#r07) | Chapters 7–9 and [Note 43](results.en.md#x43) | A sixteen-site instance requiring twelve hits must have [at least 68 exact pairs](results.en.md#r07h). Its existence remains open. |
| [Simultaneous thresholds](results.en.md#r10) | Chapters 10–12 | A single sequence suffices in dimension four. The [three-dimensional sequence](results.en.md#r10q) permits deletions in a restricted window. For dual rectangles the [number of families](results.en.md#r12r) is sharp on every window. |
| [Constrained balls](results.en.md#r02q) | Chapters 2, 10–12 | [Curvature](results.en.md#r02b), [sampling](results.en.md#r10e), [radii](results.en.md#r10r) and [shared orders](results.en.md#r12n) constrain different parts of the problem. |
| [Matched windows](results.en.md#r04a) and [two ellipse ratios](results.en.md#r05t) | Chapters 4–5 | The first result is a lower bound. The exact upper witness in the second is optimal within a three-parameter family. |
| [Approximate quadratic constraints](results.en.md#r11d) | Chapter 11 | Two moving equations have sharp linear threshold γ³ and bounded-piece threshold γ⁴. [Singular values](results.en.md#r11n) use normalized spherical evaluations. [Power margins](results.en.md#r11v) use squared distances in the original space. |
| [Inscribed polytopes](results.en.md#r13) | Chapters 13–14 | Facets require equality for the prescribed vertices and strict separation elsewhere. |
| [Navigation covers](results.en.md#r15) | Chapters 15–19 | [Theorem 19.5](../paper/geometric-transversals/geometric-transversals.pdf#page=433) gives strong NP-completeness in the plane. Its first construction fixes the LP value. The [second](results.en.md#r19cp) removes ties. See also the [length comparison](results.en.md#r19cl) and [dimension parameter](results.en.md#r19pd). |
| [Residual budgets](results.en.md#ra1) | Appendix A | At [fixed weight and logarithmic girth](results.en.md#ral) distinguish deterministic exact hardness from the randomized gap reduction. [Full-table extensions](results.en.md#rap) and [selected subsystems](results.en.md#rao) have different quantifiers. |

## Proofs and supporting materials

The [main text](../paper/geometric-transversals/geometric-transversals.tex) and the [expanded proof source](../paper/geometric-transversals/geometric-transversals-expanded.tex) share the same chapters. The latter prints the longer derivations where each estimate is used. The [source and replay guide](proof-sources.md) documents the offline package.

[Appendix B](../paper/geometric-transversals/chapters/checks.tex) records reproducible computations. [Appendix C](../paper/geometric-transversals/chapters/formal.tex) and the [Lean map](../lean/analysis/checks/Transversals.md) give the scope of formal verification. They identify statements for which only a direction, a finite witness or a conditional estimate has been checked. [Appendix D](../paper/geometric-transversals/chapters/index.tex) tracks earlier notes. The detailed working notes are mainly in Chinese. The [independent replay programs](../experiments/geometry_20261224/README.md) keep finite checks separate from general proofs.

The [earlier inventory](absorption.tsv) and [collaboration records](../experiments/geometry_20261224/README.md) track the sources. The [evidence table](results.en.md) identifies each claim and its scope.

## Versions

The [Zenodo v5 archive](https://doi.org/10.5281/zenodo.25692010) contains the 582-page main edition and the 905-page expanded edition. Its [247 statements](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/10750d1a6392c1c0eb54522399099e4903d53645d5b5697fdd13080c9df41800/docs/pages.tsv) have matching identifiers across the two editions. The expanded PDF carries the source materials for Appendices B, C and D as three ZIP attachments.

[Zenodo v4](https://doi.org/10.5281/zenodo.25499008) includes the 485-page main edition, the 705-page expanded edition and an offline archive. Both editions solve Handbook Problems 8 and 9 and give partial results for Problems 2 and 7. The [v4 concordance](../publications/zenodo/v4/pages.tsv) locates 172 statements in both PDFs. The [release guide](../publications/zenodo/v4/README.md) lists file checksums and instructions for reproducing this version.

[Zenodo v3](https://doi.org/10.5281/zenodo.25242533) contains the 291-page main edition, the 440-page expanded edition and the reproducibility archive. Use the [page concordance](../publications/zenodo/v3/pages.tsv) to locate the same statement in those archived editions. The [citation guide](citation.md) includes BibTeX.

The [second archive](https://doi.org/10.5281/zenodo.25160343) includes a 171-page text and the accompanying materials.

The [first archived version](https://doi.org/10.5281/zenodo.25147506) predates the integrated monograph. The [version series](https://doi.org/10.5281/zenodo.25147505) collects releases. For a particular claim, cite a version that contains its proof. For the research agenda, see the [separate list of open questions](frontiers.md).
