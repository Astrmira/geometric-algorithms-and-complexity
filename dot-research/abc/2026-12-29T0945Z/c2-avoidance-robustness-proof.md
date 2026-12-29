# C2: deletion-robust avoiding-path tables force a large residual-to-margin ratio

The exact blow-up invariant of the preceding result reveals how a finite parabolic table controls the ten-equation mean threshold. Here we establish an independent obstruction to the most natural attempt at a counterexample: the full-logarithm dyadic table in the monograph's main strong-net theorem. The obstruction applies to *every* faithful separated realization of its incidence table, not merely to the particular choice of rapidly varying coordinates.

## A hereditary avoidance condition

Let \(P\) be a finite set of \(N\) labels, and let \(\mathcal Q\) be its range traces. Assume a fixed positive integer \(A\) has the following property:

> For every selection \(S\subseteq P\), there are at most \(A\) traces, all disjoint from \(S\), whose union covers \(P\setminus S\).

The traces in the dyadic avoiding-path construction have this property with \(A=2^{d-1}\), exactly as in the monograph's Lemma on avoiding paths. The condition remains true on any subset \(B\subseteq P\): for \(S\subseteq B\), use the original witnesses and restrict their traces to \(B\). In particular every strong net on \(B\) at absolute threshold \(|B|/(2A)\) must have at least \(|B|/2\) labels. Otherwise these at most \(A\) missed traces cover more than \(|B|/2\) unselected labels of \(B\), and one exceeds the threshold. The argument does not assume that the family contains every possible geometric trace; it only needs the stated witnesses.

## General physical spherical consequence for ten moving equations

Suppose such a table is realized by true separated affine tests on \(S^3\), with common margin \(\gamma>0\) and maximum spatial normal norm one, and ten orthonormal quadratic equations have per-label residuals \(\delta_i=\max_j|F_j(x_i)|\). For any real \(\lambda\ge0\) consider
\[
          B_\lambda=\{i:\delta_i\le\lambda\}.
\]
The monograph's pointwise ten-equation scale estimate bounds the net cost on this subset by \(C A(1+\lambda/\gamma)\) at absolute threshold \(|B_\lambda|/(2A)\). Indeed take its slab parameter \(\rho=\max(\gamma,\lambda)\), use the pointwise scale-cost bound \(O((\rho/\gamma)n/k)\), and set \(n/k=2A\). If \(|B_\lambda|<2A\) the following bound is immediate instead. The avoidance lower bound on the same restriction forces
\[
 \boxed{\displaystyle
                 |B_\lambda|\le C' A(1+\lambda/\gamma).}
 \tag{1}
\]
All constants depend only on the fixed coefficient norm, not the geometry, the realization, or the residuals. In particular, for the residuals in increasing order,
\[
                 \delta_{(i)}/\gamma\ge \frac{i}{C'A}-1 .
 \tag{2}
\]
If \(N/A\) tends to infinity, at least half the labels consequently have residual at least \(c\gamma N/A\). Thus for every fixed \(q>0\), the normalized \(q\)-mean residual satisfies
\[
                  M_q/\gamma\gtrsim_q N/A
                            \quad(N/A\ \text{sufficiently large}).
 \tag{3}
\]
For \(q=1\) one can equivalently integrate (1) or sum (2), obtaining the bound with a constant additive term for all \(N/A\). This is a necessary condition using the actual separated margins and the actual moving equations. It does not invoke a conjectural improvement of the bare endpoint. For equally weighted labels under \(M_1=O(\gamma)\), this avoidance property therefore already forces \(N=O(A)\).

More generally take arbitrary weights \(p_i>0\) summing to one on the distinct labels, and list them in the same order as the residuals. The counting conclusion (1) does not depend on these weights, since it uses the support subset with equal label weights. Multiplying (2) by \(p_{(i)}\) and summing gives
\[
   \frac{\mathbb E_p\delta}{\gamma}+1
                   \ge\frac{\sum_i i\,p_{(i)}}{C'A}
                   \ge\frac{\sum_i i\,p_i^\downarrow}{C'A},
 \tag{4}
\]
where \(p_i^\downarrow\) denotes the weights in decreasing order. The last inequality follows by exchanging any inverted pair in the weighted rank sum. A weighted endpoint counterexample using this property would therefore have to concentrate its probability on a small effective number of distinct labels, in the precise sense \(\sum_i i\,p_i^\downarrow=O(A)\). We do not conclude linear weighted hitting cost from (4) alone.

## Independent parabolic-table argument

The same conclusion has a direct proof for the exact limiting table model, without requiring a spherical realization or analyzing its scale. The features are \((T,T^2,Y,Z)\), and the finite strict query bank consists of scores \(a_j+b_jT+c_jT^2+d_jY+e_jZ\). Use \(\eta=\Gamma/2>0\) with the normalization of the previous blow-up note, so after division by the triple norm all queries with a nonzero triple have separated score magnitudes at least \(\eta\) and squared triple norm one. Queries depending on \(T\) only can be left alone.

Take any relation
\[
        W_i=a+bT_i+cT_i^2+dY_i+eZ_i,\qquad c^2+d^2+e^2=1.
\]
On a subset with \(|W_i|\le\lambda\), partition the scalar residual into bins of width below \(\eta/2\), using \(O(1+\lambda/\eta)\) bins. For each bin move a label in four-feature space along the fixed direction \((0,c,d,e)\) so that its relation value becomes that bin's representative. This moves its score by at most \(\eta/2\) under every normalized witness, by Cauchy--Schwarz of the two triples, and keeps every linear-key-only score unchanged. The moved labels in one bin lie on one affine three-flat; three-dimensional affine halfspaces have linear nets. The moved positions need not be on the parabolic cylinder: they are only used to select original labels in a sign-preserving projection. Split the absolute threshold equally over the bins and add the costs. At threshold \(|B_\lambda|/(2A)\) this is \(O(A(1+\lambda/\eta))\).

Thus (1)--(4) hold directly for the absolute values of this relation, with \(\eta\) in place of \(\gamma\). Take a minimizing direction for \(\psi\) from the previous result. On a uniformly weighted table with \(N/A\to\infty\),
\[
                     \boxed{\displaystyle \psi/\Gamma\gtrsim N/A .}
 \tag{5}
\]
For arbitrary positive weights, the corresponding lower bound uses the decreasing-weight rank sum in (4). This table proof needs no assumption on the growth of a coordinate, the chosen direction, or the precision of an encoding.

## Consequence for the known full-logarithm construction

For the depth-\(d\) binary row table used in the monograph's main lower theorem, the row labels number
\[
               N=(d+3)2^d/4,\qquad A=2^{d-1}.
\]
The marked-block paths in that proof give exactly the requisite avoidance property: for any selection \(S\), every unselected even-even row lies on a path and the path query avoids \(S\). It follows from (3) that any uniformly weighted faithful true separated ten-equation realization of these tables has \(M_1/\gamma=\Omega(d)\). By the independent (5), any such faithful parabolic-table realization has \(\psi/\Gamma=\Omega(d)\), regardless of whether it uses the existing ellipse encoding or an entirely new one. The same obstruction is inherited on any subtable with many labels relative to \(A\).

Hence the standard full-logarithm construction cannot itself supply a counterexample at the bare first-moment endpoint by shrinking its geometry or changing to a cleverly ill-conditioned parabolic encoding. A new lower-bound mechanism would need to avoid this strong deletion-robustness, or use weighted labels whose sorted-weight mean rank is only \(O(A)\). This is not an upper bound for arbitrary geometric query tables, which may entirely lack the avoidance property. It is also not a claim concerning the seven-equation endpoint (whose pointwise cost includes a different factor).

## Exact replay: both the combinatorial property and a physical control

The replay builds the actual binary complementary-prefix table for depths 1 through 7, including the end levels. It independently constructs the marked paths by linking the unique marked block on each side of each pairing. For depths 1,2,3 it tests all \(2^N\) selections; for depths 4--7 it tests 128 deterministic varied-density selections each. It checks that the \(A\) resulting literal cell traces omit every selected row and cover every unselected row exactly once, and tests the restriction-average inequality on independent support subsets. There are 4,644 selections, 31,812 missed paths, 64,819 unselected-row coverage checks and 31,812 trace-restriction comparisons.

It also builds the monograph's canonical dyadic ellipse scores using
\[
 \sigma_j=2^{-4\,8^j},\quad A_s=1+2\sum_k s_k\sigma_k,
 \quad B_t=2^{18\sum_k t_k8^{d-k}},
\]
and \(X_R=A_u-\sigma_j^3/4,\ Y_R=B_w\sigma_j^2\), where \(u,w\) are the block's first cell coordinates. Use parabolic features
\[
             (T,Y,Z)=(X_R,Y_R^2,Y_R^4)
\]
and query \(Q=(T-A_s)^2-2vY+v^2Z,\ v=B_t^{-2}\). At depths 1,2,3 every one of the 856 signs agrees exactly with its literal row/cell incidence. At the actual physical scale \(s=2^{-100\,8^d}\) the numerator divided by \(s^2\) of the affine spherical query is \(Q+s^2(Y^2+Z^2)\); another 856 exact dyadic sign checks confirm the faithful strict physical lift. All arithmetic is on signed integers and binary exponents, without floating-point decisions.

Finally the finite invariant \(\psi\) can be optimized *exactly* for the small full-rank tables. If the five feature columns \(1,T,T^2,Y,Z\) have rank five, the coefficient body
\[
 K=\{q:\ N^{-1}\sum_i|v_i\cdot q|\le1\}
\]
is a bounded polytope. The largest Euclidean norm of its last three coefficients is the reciprocal of \(\psi\). The maximum of this convex norm is achieved at some vertex. At a nonzero vertex at least four independent evaluations must vanish: otherwise the zero-evaluation rows together with the one signed-sum face equation leave a nonzero perturbation preserving all signs for both sufficiently small positive and negative steps, contradicting the vertex property. Their rank is exactly four since the vertex is nonzero. Thus enumerate every four-row subset, form a literal cofactor null vector, and compute its ratio of squared absolute mean to squared last-three coefficient norm. The minimum of these ratios is exactly \(\psi^2\). The rows and null vectors may be cleared of dyadic denominators by fixed column scalings; the evaluation quotients remain exact. Rank less than five with two distinct keys gives \(\psi=0\) since the relation cannot use only \(1,T\).

This procedure checks 498 nonzero cofactor candidates and 1,992 zero evaluations on the depth-2 and depth-3 stocks. For those two tables, which do have rank five, the exact base-two logarithm floors of \(\psi/\Gamma\) are 1,214 and 10,771, respectively. The canonical encoding has a vastly larger residual-to-margin ratio than the structural lower bound alone requires. Depth 1 has rank below five and \(\psi=0\), consistent with the asymptotic obstruction being on increasing \(N/A\). These finite ratios are not offered as the optimal possible coordinate realization; the uniform obstruction is the analytic (5).

The result rules out a natural inherited counterexample strategy for the transverse parabolic degeneration and provides an exact consistency check on the existing hard geometry. The unrestricted ten-equation first-moment endpoint remains open.
