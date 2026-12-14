# Geometric Algorithms and Complexity

Xu Cao · Wenxuan Xiao · Wenrui Zhao

[中文首页](../README.md) · [Research monograph](../paper/geometric-transversals/geometric-transversals.pdf) · [Evidence by statement](results.en.md) · [Citing the archive](citation.md)

Can every site reach every target by strictly decreasing its distance at each step? For one source, each candidate neighbor covers the targets it improves. The geometry determines the available sets. This leads to two related questions. How small can a transversal be, and how well do fractional and semidefinite relaxations predict its size?

## Reading paths

| Start with | Read next | Keep fixed |
|---|---|---|
| [Strong epsilon-nets](results.en.md#r01) | Chapters 1–3 and 9 | The threshold, then the sample. Equal radii still permit logarithmic growth. |
| [Cubic envelopes and ellipses](results.en.md#r04) | Chapters 4–6 | A single axis ratio and a positive-width interval have different behavior. Dual selection and weak piercing use different ground sets. |
| [Finite balls](results.en.md#r07) | Chapters 7–9 and [Note 43](results.en.md#x43) | An exact value for one sample supplies one side of an extremal estimate. |
| [Simultaneous thresholds](results.en.md#r10) | Chapters 10–12 | A single sequence suffices in dimension four. The unrestricted three-dimensional version is open here. |
| [Inscribed polytopes](results.en.md#r13) | Chapters 13–14 | Facets require equality for the prescribed vertices and strict separation elsewhere. |
| [Navigation covers](results.en.md#r15) | Chapters 15–19 | Orientation determines whether two sources can share an edge. The planar undirected hardness statement assumes uniform assembly. |
| [Parity constraints](results.en.md#ra1) | Appendix A | A split-closure bound concerns the specified relaxation. Statistical detection and exact recovery use explicit distributions. |

[Appendix B](../paper/geometric-transversals/chapters/checks.tex) records reproducible computations. [Appendix C](../paper/geometric-transversals/chapters/formal.tex) and the [Lean map](../lean/analysis/checks/Transversals.md) give the scope of formal verification. They identify statements for which only a direction, a finite witness or a conditional estimate has been checked. [Appendix D](../paper/geometric-transversals/chapters/index.tex) tracks earlier notes. The detailed working notes are mainly in Chinese.

The [first archived version](https://doi.org/10.5281/zenodo.25147506) predates the integrated monograph. The [version series](https://doi.org/10.5281/zenodo.25147505) collects releases. For a particular claim, cite a version that contains its proof. For the research agenda, see the [separate list of open questions](frontiers.md).
