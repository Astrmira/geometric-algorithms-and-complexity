# Shape-complexity spectroscopy: conjectures beyond the proved palette laws

**Status:** all statements numbered C1--C4 below are conjectures, not theorems. They deliberately reach beyond the current proof techniques. They are motivated by the newly proved physical pair and k-subset palette laws, but may have counterexamples; finding one would identify a missing structural invariant, not merely adjust a numerical constant.

## C1. Geometric entropy is a convolution pressure, even beyond independent no-carry digits

Consider a non-atomic probability measure \(\mu\) on a circle, with strong regularity of symbolic cylinders such as a stationary mixing Gibbs measure for an integer-base expanding map (allow transition constraints, nonuniform weights and arithmetic carries). Use mesh \(h=b^{-j}\), cyclic interval bins \(I_i(h)\), and smoothed masses
\[
 m_i(h)=\mu(I_{i-1}\cup I_i\cup I_{i+1}).
\]
Define the cyclic discrete convolution
\[
 W_h(s)=\sum_{i+i'=s\bmod b^j}m_i(h)^3m_{i'}(h)^3,\qquad
 \mathcal P_\mu(q)=\lim_{j\to\infty}
 \frac{\log\sum_s W_{b^{-j}}(s)^q}{j\log b}.
\]
Conjecture: for mixing Gibbs measures, including ones whose coding has carries and multiple representations, the pressure exists (or has an equivalent natural coordinate-independent version), has a unique zero \(q_*\in(1/6,1/3)\), and the iid pair palette satisfies
\[
 E(P_n)=n^{6q_*+o(1)}
\]
in probability and in expectation. More broadly, for sufficiently regular but nonstationary multifractal laws, liminf and limsup growth exponents should be governed by the corresponding upper/lower critical pressure, not by a single Hausdorff or entropy dimension.

Why this is deep: it would identify a metric-geometry complexity exponent with a thermodynamic additive-convolution invariant that is invariant under changes of reasonable mesh/coordinate representations. The physical ellipse-selection problem would become a **measurement of a measure's additive multifractal spectrum**, recording information invisible to both its support dimension and its sumset dimension.

Evidence (proved): for uniform arclength on a circle, root is \(q=1/5\) and exponent 6/5. For any no-carry iid finite digit alphabet with positive probabilities, the corresponding discrete pressure root is exactly characterized by
\(\sum_s (\sum_{a+c=s}(p_a p_c)^3)^{\alpha/6}=1\).
The same Cantor support can approach quadratic exponent as one digit probability tends to one; and two digit alphabets with identical support and sumset dimensions have different exact exponents. These are genuine counterexamples to dimension-only explanations.

Potential decisive falsifier: a mixing Markov/carry measure for which local triple clustering and convolution pressure predict an exponent different from the real minimal angle-piercing palette. This could reveal additional long-range packing correlations or an essential distinction between average representation weight and actual support of independent witnesses. The conjecture is not the statement that existing no-carry proofs should be extended mechanically.

## C2. Higher trace orders have their own contact pressure

For full strict ellipse traces on a circular stock (every trace, not just pairs), every nontrivial disjoint two-run trace has four boundary switching gaps. With the same smoothed bin masses, define
\[
 U_h(s)=\sum_{i_1+i_2+i_3+i_4=s\bmod b^j}
            \prod_{\nu=1}^4 m_{i_\nu}(h)^2.
\]
Conjecture: for the same Gibbs/fractal class, the exponent of the palette selecting all strict ellipse traces is \(8q_4\), where \(q_4\) is the critical zero of
\[
 \lim_{j\to\infty}(j\log b)^{-1}
       \log\sum_s U_{b^{-j}}(s)^q.
\]
Specifically for a no-carry iid digit model with base \(b>4\max D+1\), it predicts
\[
 \sum_s\left(\sum_{a_1+a_2+a_3+a_4=s}
             (p_{a_1}p_{a_2}p_{a_3}p_{a_4})^2\right)^{\alpha_4/8}=1.
\]
For uniform binary digits the equation is
\(2^{\alpha_4}=2+2\,4^{\alpha_4/8}+6^{\alpha_4/8}\), predicting
\(\alpha_4\approx2.840115450788\). This numerical value is a conjectural prediction, not an established result.

Why this could be consequential: it would give a general rule **contact order times a convolution pressure**, explaining both pair and all-trace exponents and perhaps the behavior of geometric selector families with higher harmonics. For the proven uniform-circle case the full-trace exponent is 8/5, consistent with this equation; contrast the pair exponent 6/5. The important difference is that four-cell representations form overlapping 4-uniform hypergraphs, not the disjoint matched pairs of the two-term proof. Possible counterexamples would identify a new hypergraph matching/occupancy pressure rather than ordinary additive pressure.

## C3. A genuine topological phase transition at convexity

Let a regular real-analytic simple closed Jordan curve carry iid arclength samples with a positive bounded density. Conjecture:
* if the bounded domain is convex (including finite-order zeros of curvature, but no straight analytic segments), the pair palette has exponent 6/5;
* if the bounded domain is nonconvex, the palette has exponent 4/3, and perhaps the stronger \(\Theta(n^{4/3}(\log n)^{1/3})\) law holds.

This predicts an exponent discontinuity under an arbitrarily small geometric deformation that creates a transverse chord-crossing motif, even though the Hausdorff dimension, smooth regularity, and topology as a manifold remain unchanged. It would create a new complexity-theoretic invariant of convexity.

Evidence (proved): convex analytic strictly positive curvature ovals have exponent 6/5. A single transverse triple chord motif with positive arclength density forces the full 4/3-with-log lower scale; every nonconvex regular Jordan boundary admits such a motif. Two concentric circles likewise give the same stronger lower while retaining one-dimensional support. What is not proved is a general nonconvex matching upper or the convex law at degenerate curvature points. A curve with very high-order tangency that raises the exponent would indicate that the true invariant is the visibility **and contact singularity spectrum**, not just the binary convexity property.

## C4. Sparse contamination can induce a critical exponent switch

Let \(n\) iid points come from an \(n\)-dependent mixture of uniform circle boundary samples and uniform solid-disk interior samples, with interior probability \(\eta_n=n^{-\gamma}\), \(0\le\gamma\le1\). Conjecture:
\[
 E(P_n)=n^{\max\{6/5,(4-2\gamma)/3\}+o(1)}
 \quad\text{in probability}.
\]
In particular the exponent changes at the nontrivial critical dilution \(\gamma=1/5\), not at any fixed positive fraction. In the interior-dominated branch \(\gamma<1/5\) the logarithmic factor should be the asymmetric-guard \(1/3\) power (up to crossover corrections).

Why this is deep: a zero-proportion population of off-manifold samples of order \(n^{4/5}\) could change the asymptotic geometry of the entire palette; the two scales count different physical motifs. Sparse boundary triple guards alone produce the 6/5 pressure. Two boundary endpoint labels and two opposite interior guards give the competing expected per-direction rare-event balance \(n^2(n^{1-\gamma})^2 h^3\log n\asymp1\), hence \((4-2\gamma)/3\). The exact exponent could fail if even one-sided interior guards ruin the broad boundary angular interval, or if mixed endpoint/guard motifs force a third exponent. Such a counterexample would be highly informative: it would show shape-complexity stability is not determined by the visible densities of the two pure models.

This is a new conjectural phase diagram, not an assertion that the existing pure-boundary and pure-bulk theorems already establish a mixture upper bound.

## Broader interpretation

The proved ambient-dimensional k-subset law already gives a separate codimension transition: for bounded full-dimensional iid density with local positivity, fixed subset size k has critical \(d=k\) exponent \(k-2/(k+1)\) (with sharp logarithm), while \(d\ge k+1\) has exponent \(k-1\), and for \(d<k\) not all requests are geometrically selectable. The special role of codimension one is that the normal direction is isolated, while higher normal spheres enable projection routing. The speculative statements above propose that on non-full-dimensional supports, this codimension mechanism must interact with contact visibility and additive entropy/pressure, rather than with topological dimension alone. They are separate mathematical conjectures and are not conclusions from the critical-dimensional theorem.