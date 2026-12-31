# Sharp global dimension spectrum from power-of-two projective obstruction

This packet gives a sharp global nontrivial quadratic-dimension spectrum through source dimension sixteen, extends it to infinitely many intervals by the classical Hurwitz–Radon construction.

## 1. Exact global dimension spectrum by a Hopf–Stiefel obstruction

Use the notation of156. Let
\[
 p_{\min}(s,t)=\min\{p: |B(u,v)|^2=|u|^2|v|^2
            \text{ for some real bilinear }B:\mathbb R^s\times\mathbb R^t
                                   \to\mathbb R^p\},
\]
and let \(P(m)=\min_{s+t=m,\ s,t\ge1}p_{\min}(s,t)\). By156 the globally least possible nontrivial source quadratic space dimension k for an entire-space continuous exact lift into minimal finite ordinary-ball dimension is \(k_{\min}(m)=P(m)+2\).

**Power-of-two lower bound.** For D a power of two and any m≥D+1, one has P(m)≥D.

For D=1 this is trivial. Suppose D≥2 and for some s+t≥D+1 there were a normed multiplication with p≤D−1. Compose with the coordinate isometric embedding into \(\mathbb R^{D-1}\). Choose positive integers s'≤s,t'≤t with s'+t'=D+1; such a choice follows because s,t≥1 and their sum is at least D+1 (also each is ≤p≤D−1 by the norm identity). Restrict to real coordinate subspaces of these dimensions. The resulting bilinear map is nonsingular in the sense that its value is nonzero whenever both input vectors are nonzero. It therefore gives a continuous map of real projective spaces
\[
                         f:RP^{s'-1}\times RP^{t'-1}\longrightarrow RP^{D-2},
                      \qquad ([u],[v])\longmapsto [B(u,v)] .
\]
The pullback of the real target tautological line is the tensor product of the two source tautological lines, because the bilinear map defines a fiberwise nonzero line isomorphism from their tensor product to the line it outputs. Thus its first Stiefel–Whitney class pulls back to x+y, where x,y are the standard degree-one mod-2 generators of the two projective factors (zero if a factor is a point). Using the standard elementary mod-2 cohomology ring of projective space and its product,
\[
            H^*(RP^{s'-1}\times RP^{t'-1};\mathbb F_2)
                 =\mathbb F_2[x,y]/(x^{s'},y^{t'}),
\]
the target generator's (D−1)-st power vanishes by dimension. Its pullback would imply \((x+y)^{D-1}=0\). But the unique monomial of total degree D−1 surviving the truncation is \(x^{s'-1}y^{t'-1}\), nonzero. Its coefficient \(\binom{D-1}{s'-1}\) is odd, since over F₂
\[
                  (1+z)^{2^r-1}=\prod_{j=0}^{r-1}(1+z^{2^j})
                              =\sum_{i=0}^{2^r-1}z^i .
\]
This contradicts the pullback identity. It is the usual Hopf–Stiefel axial-map obstruction, here coupled to the real physical-lift equivalence of156. It does not require any assertion about higher nonembedding dimensions.

**Sharp intervals.** By the classical real Hurwitz–Radon square-output theorem, if \(D=2^{4a+b}\) with a≥0, 0≤b≤3, there is a normed bilinear multiplication of size
\[
                               (\rho(D),\,D,\,D),\qquad
                         \rho(D)=8a+2^b .
\]
One can take its first coefficient the identity and the remaining \(\rho(D)-1\) pairwise anticommuting skew-orthogonal D×D matrices. This is a standard existence input, the same composition theory referenced in156; see e.g. Lenzhen, Morier-Genoud and Ovsienko, [New solutions to the Hurwitz problem on square identities](https://ovsienko.perso.math.cnrs.fr/Publis/Jpaa.pdf), Journal of Pure and Applied Algebra 215 (2011), DOI 10.1016/j.jpaa.2011.04.011, introductory discussion of the Hurwitz–Radon function. We do not claim a new construction or solution of classical composition numbers. Restrict its first input to dimension m−D, where \(1\le m-D\le\rho(D)\), retaining the full D-dimensional other input. Combining with the lower bound just proved,
\[
                  \boxed{P(m)=D,\qquad k_{\min}(m)=D+2
                          \quad(D+1\le m\le D+\rho(D)).}         \tag{1}
\]
By156 each such composition gives an explicit continuous exact ordinary-ball interior lift at the minimal finite physical dimension (positive-normalized actual sphere powers), so this is a geometric optimum, not only an obstruction.

For D=1,2,4,8 the classical real, complex, quaternion and octonion norm multiplication makes \(\rho(D)=D\), and hence
\[
 \begin{array}{c|c|c}
                  m & P(m)&k_{\min}(m)\\\hline
                  2&1&3\\
                  3,4&2&4\\
                  5,6,7,8&4&6\\
                  9,\ldots,16&8&10 .
 \end{array}
\]
The last full interval is stronger than the isolated m16 observation in156. Formula (1) also gives m17..25 with k=18, m33..42 with k=34, and infinitely many further intervals. No exact value is asserted for the gaps between these intervals for D≥16; they depend on rectangular composition numbers and may have more subtle structure.

## 2. Exact controls

The native replay independently checks the mod-2 binomial obstruction for a range of powers of two, and all eight explicit canonical octonion-restricted norm multiplication charts for source dimensions nine through sixteen, including full homogeneous basis and actual positive ordinary sphere powers. It does not substitute a finite parity test for the cohomological proof or claim any of the unknown gap interval values.
