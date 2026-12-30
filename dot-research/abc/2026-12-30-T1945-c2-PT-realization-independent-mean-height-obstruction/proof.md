# The Pach–Tardos even-row table has a realization-independent mean-height obstruction

This rules out the ordinary full-logarithmic dyadic even-row witness as a counterexample to the bare first-moment height endpoint, regardless of its chosen geometric realization. It is stronger in scope than the earlier raw-Z and projective-mix controls in **c2_product_table_mean_height_obstruction**. It does not rule out a combinatorially different lower construction, or establish a general linear net theorem.

## 1. Robust weighted avoidance of the actual dyadic witness

Use the exact definition and avoiding-paths lemma of **paper/geometric-transversals/chapters/01-grid.tex**, §“A dyadic incidence system,” Lemma lem:paths (after Pach and Tardos). At depth \(d\ge1\) put \(n=2^d\). Its row set \(\mathcal R_d\) consists of all dyadic grid rectangles of complementary lengths whose two block indices are both even; there are
\[
M_d=\frac{(d+3)n}{4}
\]
rows. The columns are all \(n^2\) grid cells, and a row belongs to a column's trace exactly when that cell lies in the row.

The avoiding-paths lemma states: for **every** subset \(S\subseteq \mathcal R_d\), there are \(n/2\) columns whose traces are disjoint from \(S\) and whose union covers \(\mathcal R_d\setminus S\). It follows immediately that the lower witness is robust to arbitrary row deletion and positive row weights. Let \(U\subseteq\mathcal R_d\) be any surviving row set, with positive weights \(w_i\) (use integer clone weights for actual labeled samples), and let \(S\subseteq U\) be selected row groups. Apply avoidance to
\[
S\cup(\mathcal R_d\setminus U).
\]
Its \(n/2\) columns avoid selected groups and cover \(U\setminus S\). At least one such missed actual grid query has surviving weight at least
\[
\frac{2}{n}\bigl(W_U-W_S\bigr),
\qquad W_U=\sum_{i\in U}w_i,\quad W_S=\sum_{i\in S}w_i .
\tag{1}
\]
This uses all columns of the exact incidence realization, and is unaffected by which row groups were deleted or how the positive weights are distributed. It does not assume arbitrary deletion of columns or false incidence changes.

At absolute heaviness threshold \(r=W_U/n\), any strong net on these surviving labels must therefore select groups of total weight at least \(W_U/2\), since otherwise (1) is strictly larger than \(r\). In particular for unit weights
\[
\tau_U\ge |U|/2,\qquad R_U=|U|/r=n .
\tag{2}
\]
If \(r<1\), the same lower statement is valid for the natural absolute-weight threshold; in the unweighted applications where the eventual bound is nontrivial \(r\ge1\). The pointwise upper bounds below can always use unit absolute threshold when the given threshold is below one.

## 2. A realization-independent low-height distribution bound

Suppose this entire even-row incidence table has an arbitrary exact realization by finite labeled data \((x_i,H_i)\), \(x_i\in\mathbb R^3\) with no coordinate/rank/spacing bound, \(H_i\in\mathbb R\), and tests
\[
a\cdot x_i+bH_i-k,\qquad |b|\le1,\qquad
|\text{actual score on every label}|\ge\gamma>0 .
\tag{3}
\]
No bound on the base coefficient vector \(a\) is needed. Positive scores are hits. This includes in particular the abstract fixed or moving parabolic score core
\[
A t+B q+C(t^2+H_2)+D H_1-k
\]
with \(|D|\le1\), simply using \(x_i=(t_i,q_i,t_i^2+H_{2,i})\), \(H_i=H_{1,i}\); the other small ordinate is an **actual third base coordinate**, and need not be bounded for the following obstruction.

Fix \(\rho\ge0\) and let \(U_\rho\) be all rows with \(|H_i|\le\rho\gamma\). Partition this scalar interval into \(g=O(1+\rho)\) bins of diameter at most \(\gamma/4\), using any fixed rounding representative in each. Within one bin replacing \(H_i\) by its representative changes any score by at most \(\gamma/4\); hence the actual separated signs are exactly affine halfspace signs on the original three-dimensional base data. At absolute threshold \(r=W_{U_\rho}/n\) on the whole low-height stock, allocate absolute threshold \(r/g\) to every bin. A heavy original query qualifies in at least one bin, and three-dimensional halfspaces have strong nets of size \(O(W_j/(r/g))\) on each nonempty bin of clone weight \(W_j\) (integer clones can be considered repeated labels, or equivalent weights). Ignore bins with weight below their allocated threshold. If an allocated threshold is below one, selecting every label costs no more than this bound. Summing gives a net on the low-height stock of size at most
\[
K_\rho=C\,n(1+\rho)
\tag{4}
\]
for a fixed universal constant \(C\), independent of realization, query precision, and the total number of labels/clones.

Combining (2) with (4) yields the following universal bound for any unweighted even-row realization (3):
\[
\boxed{\
\#\{i:|H_i|\le \rho\gamma\}\le 2C n(1+\rho).
\ }
\tag{5}
\]
Consequently the empirical distribution function of absolute height obeys
\[
\frac1{M_d}\#\{i:|H_i|/\gamma\le\rho\}
\le \min\!\left\{1,\frac{8C(1+\rho)}{d+3}\right\}.
\tag{6}
\]
For sufficiently large \(d\), at least half the rows have \(|H_i|/\gamma\ge c d\), and their bare mean satisfies
\[
\boxed{\quad
\frac1{M_d}\sum_i |H_i|\ge c\,d\,\gamma.
\quad}
\tag{7}
\]
The asymptotic assertion concerns sufficiently large depths; it need not hold with a positive right side at every small fixed depth. If the coefficient bound is a fixed \(K_b\) rather than unity, rescale the ordinate by \(K_b\) or use \(\gamma/(4K_b)\) bins; (5)–(7) hold with the corresponding fixed constant.

This lower mean is not tied to any particular stretched radix coordinates, to the \(Z\) ordinate of the product construction, to affine or projective mixes of that ordinate, or to the particular scales of a realization. It follows from the robust combinatorial witness plus the three-dimensional halfspace upper net theorem. It gives a weaker numeric growth than the huge coordinate gaps in the known radix construction, but applies to **every exact realization of this incidence pattern** in a scalar-height extension of an arbitrary three-coordinate base.

## 3. Weighted concentration and the role of clone multiplicities

In the weighted realization, a net of at most \(K_\rho\) clone labels from (4) projects to at most \(K_\rho\) original surviving rows. By the weighted avoiding-paths conclusion (1), these rows have weight at least half the total weight \(W_{U_\rho}\) of the low-height rows. Equivalently, if the row weights in that layer are sorted from largest to smallest, the sum of the first
\[
C n(1+\rho)
\]
weights (or all weights when there are fewer) is at least \(W_{U_\rho}/2\). This is a stronger distributional assertion than counting rows with no weight information.

For example, if the total weighted mean \(\sum w_i|H_i|/(\gamma W)\) is bounded by \(E_0\), \(W=\sum w_i\), choose \(\rho=2\max(1,E_0)\). Markov gives \(W_{U_\rho}\ge W/2\), so at most \(O(n(1+E_0))\) **original row groups** carry at least \(W/4\) of the entire weight. Thus bounded weighted mean at increasing depth forces a concentration of clone multiplicities onto \(O(n)\) rows. More quantitatively, write \(w_{\max}=\max_i w_i\). The same argument with variable mean \(\mathcal E\) gives
\[
\mathcal E+1 \ \gtrsim\  \frac{W}{n w_{\max}}.
\tag{8}
\]
If weights are uniformly diffuse, e.g. \(w_{\max}\le C_0 W/M_d\) with fixed \(C_0\), then the logarithmic-depth mean lower (7) persists up to constants. Arbitrary unbounded clone multiplicities are not claimed to obey the unweighted median bound; their necessary concentration is explicit. No assumption that the high-weight groups all have the same height is made.

## 4. Consequence for the actual ten-equation moving geometry

For the original \(S^3\) cap problem, a rank-four evaluation complement (ten orthogonal normalized quadratics) admits at least one affine restriction row, by the dimension count: the five-dimensional affine-row space intersects a ten-dimensional equation space in the fourteen-dimensional sphere-restriction space. Normalize that row as \(c+a\cdot x\) with \(c^2+\|a\|^2=1\). In the sphere evaluation hyperplane every fixed coefficient norm is equivalent to the usual Frobenius restriction norm, with absolute comparison constants; the row can be represented by a symmetric matrix of bounded norm in that hyperplane annihilating the four-dimensional complement. Its actual value therefore has \(|c+a\cdot x|\le C_0\delta(x)\), uniformly in the moving equations. Consider a nonempty layer \(\delta(x)\le\rho\gamma\). If \(\|a\|\ge1/4\), choose unit normal \(a/\|a\|\) and scalar height \(H=(c+a\cdot x)/\|a\|\), so \(|H|\le4 C_0\rho\gamma\). Express any original unit-spatial-normal affine score using the three remaining orthogonal coordinates and \(H\); its height coefficient has absolute value at most one, and its constant is adjusted by the plane offset. If \(\|a\|<1/4\), then \(|c+a\cdot x|\ge\sqrt{15}/4-1/4>1/2\) on the entire unit sphere, so a nonempty layer must have \(\rho\gamma\ge1/(2C_0)\). Choose any unit coordinate normal and height \(H=n_*\cdot x\), which satisfies \(|H|\le1\le2 C_0\rho\gamma\). In both cases (3)–(4) apply directly, with the original margin and uniform coefficient constants, giving \(O(n(1+\rho))\) net size on that layer at absolute threshold equal to its population divided by \(n\). This is also the pointwise affine-row argument in the main residual-staircase theorem, but no separate geometric localization result is needed here.

In the genuine moving rank-one tangent neighborhood of **c2_moving_rank1_exact_parabolic_normal_form**, the same statement follows directly from (11) there, since \(H_1=z=O(\delta)\) is its actual plane-height ordinate, and \(u^2+H_2\) can remain an actual third base coordinate as in §2. Or use its original uniformly nondegenerate affine plane row and round its normal ordinate directly; the two tangential and radial coordinates form a 3D base. All constants are uniform in that fixed limiting neighborhood.

Thus every actual separated realization of the full even-row dyadic witness by such spherical sites has bare mean ten-equation residual \(\Omega(d\gamma)\) (with the matching empirical CDF upper bound); weighted versions have the same necessary concentration property. This deduction is independent of all coordinate precision costs established for the product table. It highlights why optimizing the standard full-log lower construction or embedding it into a different approximate parabolic chart cannot settle the open bare mean endpoint affirmatively as a lower bound. One would need a combinatorially different witness lacking this strong arbitrary-row-deletion lower property, or a genuinely different mechanism. Conversely this is not a proof that such other witnesses cannot exist.

## 5. Exact controls and limitations

The replay independently constructs the even-row table and all marked-block paths for arbitrary surviving row subsets and selected groups, checks that each path's cell realizes all its marked blocks, that no forbidden original row appears, and that every surviving unselected row is covered exactly once. It checks the averaging bound (1) for arbitrary integer clone weights, including very uneven weights, and small full-search strong-net thresholds validate the weight-removal requirement independently of the paths. For small depths all selected masks or all surviving masks are enumerated, with larger depths covered by reproducible randomized subsets. The proof of the universal height bound relies on the established 3D halfspace linear-net theorem, not numerical estimates of actual coordinate spreads. No claims about approximate incidence errors, arbitrary removal of columns, or unrestricted net lower bounds with arbitrary mean noise follow from this exact witness result.


## 6. A limited approximate-incidence extension

There is also a robust extension to certain prescribed false-negative budgets, and to false positives confined to a known set of row groups. Assume the query bank still has a test for every grid column, and that each actual trace may omit at most \(e\) of its prescribed original rows, while every false positive across every query lies in a single row set \(P\subseteq\mathcal R_d\) of size \(p\). Here we state the unweighted version. The false-positive restriction is essential: a universal false-positive row with unbounded incidence could trivially destroy the witness.

For a surviving set \(U\subseteq\mathcal R_d\setminus P\) of size \(m\) and any chosen \(S\subseteq U\), apply avoiding paths to \(S\cup(\mathcal R_d\setminus U)\). One of these columns has at least \(2(m-|S|)/n\) prescribed hits in \(U\setminus S\). Its **actual** trace still avoids \(S\) because there are no false positives outside \(P\), and has at least
\[
\frac{2(m-|S|)}n-e
\]
actual hits in \(U\). If \(m\ge 2ne\), then for \(|S|<m/2\) this strictly exceeds \(m/(2n)\). Thus at absolute threshold \(m/(2n)\), the net lower is again \(m/2\), with inverse fraction \(2n\).

For \(U=\{i\notin P: |H_i|\le\rho\gamma\}\), the upper bound after height rounding still applies to the actual (possibly perturbed but separated) traces at this new threshold, and costs \(O(n(1+\rho))\). If \(m<2ne\), the same conclusion with an additive \(2ne\) follows directly. Adding back the at most \(p\) polluted rows proves
\[
\#\{i:|H_i|\le\rho\gamma\}\le C'n(1+\rho)+2ne+p .
\tag{15}
\]
Accordingly if the missing-hit budget is \(e=o(d)\) and the globally polluted row set has \(p=o(M_d)\), the median and mean still grow as \(\Omega(d\gamma)\). Fixed sufficiently small positive fractions are allowed as well, with constants reflecting the additive terms. Neither arbitrary per-column false-positive budgets nor arbitrary column deletion are covered by this extension. The exact replay checks the stated one-sided budget with polluted-row support by deliberately injecting allowed false positives and false negatives after constructing the avoiding paths, and independently verifying the actual missed-query count inequalities.
