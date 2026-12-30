# First-moment one-affine-equation bound for transverse cap directions

This is a partial refinement of the open ten-equation first-moment endpoint. It identifies a large entire direction subfamily that already has the desired linear cost using only the one affine restriction guaranteed by ten moving equations. The genuinely near-normal cap directions are not covered uniformly; no general endpoint is claimed.

## 1. Statement

Use the main separated-test setting: finitely many labeled sites in $S^3$ (indeed arbitrary $\mathbb R^4$ sites work), affine scores of spatial norm at most one, and absolute sign margin at least $\gamma>0$ on every label. Reverse signs to use positive hit scores. Let an arbitrary affine three-flat have unit normal $u$ and signed height $z=u\cdot x-c_0$; write orthogonal coordinates $x_\parallel\in\mathbb R^3$ in that plane. A score has the form
\[
a\cdot x_\parallel + b z-k,\qquad \|a\|^2+b^2\le1.
\]
Fix $\Lambda\ge1$ and restrict the tests to directions with
\[
 |b|\le \Lambda\|a\|, \tag{1}
\]
allowing constant-score traces separately. For every fixed $q>0$ put $M_q=(N^{-1}\sum |z_i|^q)^{1/q}$. At threshold $N/R$ the strong-net cost of this entire subfamily satisfies
\[
\tau\le C_q R \ln\bigl(2+\Lambda(1+M_q/\gamma)\bigr). \tag{2}
\]
The constants do not depend on the affine plane's position, the site diameter, or precision. In particular the bare mean $M_1=O(\gamma)$ suffices for linear nets for every fixed transversal-angle exclusion from the unoriented normal line. The proof uses no other residual equations.

## 2. A uniform shear count on one residual layer

First consider any restriction to $m$ labels with $|z_i|\le\rho$. Let $E=\max(1,\rho/\gamma)$. A nonconstant direction satisfying (1) has $a\ne0$. Choose a largest absolute coordinate $a_j$ among its three horizontal coordinates, so $|a_j|\ge\|a\|/\sqrt3$. The exact shear parameter $t=b/a_j$ has $|t|\le\sqrt3\Lambda$. Round it to the nearest multiple of $1/(4E)$, say $\tilde t$. Along with the three choices of coordinate, a fixed collection of $O(1+\Lambda E)$ such shears suffices for every allowed score. Project to three dimensions by
\[
(x_\parallel,z)\longmapsto x_\parallel+\tilde t\,z\,e_j.
\]
For the actual original score, a halfspace on these projected sites with horizontal coefficients $a$ and threshold $k$ changes its value by at most
\[
 |a_j|\,|\tilde t-t|\,|z|
 \le \frac{\rho}{8E}\le\gamma/8 .
\]
Hence the entire finite separated trace is preserved exactly, including all strict misses. This does not infer anything about unlisted site signs or unseparated caps. Coincident projected labels never have different preserved trace decisions.

The main Theorem paired-projections, counting pairs (paper/geometric-transversals/chapters/11-paired.tex) states: if for some $P\ge2$ every restriction on $m$ labels has $O_L(mP^c)$ pairs appearing together in a nonempty trace of size at most a fixed $L$, with fixed constants and fixed VC dimension, then the absolute-threshold $k$ strong-net cost is $O((m/k)\ln P)$. Its proof counts shallow cliques using a minimum-degree deletion order and applies the existing packing/repair lemma. Ordinary three-dimensional affine halfspaces have $O_L(m)$ such shallow pairs (the pair count is hereditary and follows by sampling to two-point traces and the linear hull-edge count). These are precisely the two established ingredients used here. For each of the fixed $O(1+\Lambda E)$ shears, the preserved traces belong to a three-dimensional halfspace family, whose shallow pairs are bounded this way on every restriction, including projections with coincident labels. Pairs between identical projected positions can be treated directly: if a trace of size at most $L$ includes a duplicate group, the group has at most $L$ labels, so the pair count only incurs factors depending on $L$; larger inseparable groups cannot be present. Thus summing over the shears gives $O_L(m(1+\Lambda E))$ shallow pairs. The original affine-score family has fixed VC dimension at most five.

Applying the stated hereditary counting lemma with $P=2+\Lambda E$, we obtain on this one layer, at arbitrary absolute threshold $k>0$,
\[
O\left(\frac{m}{k}\ln(2+\Lambda\max(1,\rho/\gamma))\right). \tag{3}
\]
For $k>m$ take nothing. Constant-sign all-hit traces, if not already represented by a halfspace, require at most a single label on a nonempty qualifying group. This can be absorbed. Notice the logarithmic dependence on the height spread in units of margin, in contrast to the unrestricted one-flat pointwise slab payment $O((\rho/\gamma)m/k)$.

## 3. Average height, no threshold-budget loss

Let $\lambda_0=\max(\gamma,M_q)$ and $\lambda_j=2^j\lambda_0$. Split into the first layer $|z|\le\lambda_0$ and successive layers $\lambda_{j-1}<|z|\le\lambda_j$, $j\ge1$. These layers partition the actual labels. By the moment inequality the fraction of labels in layer $j\ge1$ is at most $2^{-q(j-1)}$; for layer zero use one. Give the layers absolute net threshold shares
\[
k_j=\beta_j(N/R),\qquad
\beta_j=(1-2^{-q/2})2^{-qj/2},
\]
a positive geometric sequence summing to one. A heavy original query must qualify in at least one layer since otherwise the summed hit count is strictly below the total threshold. Empty or subthreshold groups need no purchase. Use (3) at each layer to hit its qualifying traces. Their union is a genuine net on the original labels. The sum of the inverse local threshold fractions is controlled by constants times $R\,2^{-qj/2}$, and the logarithm in (3) grows at most linearly in $j$. Consequently the total is
\[
O_q\left(R\sum_{j\ge0}2^{-qj/2}
 \left[\ln(2+\Lambda\lambda_0/\gamma)+j\right]\right)
 =O_q\bigl(R\ln(2+\Lambda(1+M_q/\gamma))\bigr),
\]
which proves (2). Unlike allocating the linear slab-cost factors across layers, this convergent sum uses the logarithmic within-layer penalty and works for every positive moment exponent including one.

## 4. Implication for ten equations and for two candidate normals

In the fourteen-dimensional quadratic restriction space on $S^3$, ten orthonormal equations span a subspace intersecting the five-dimensional affine restriction subspace in dimension at least one. Choose a norm-one affine row in that intersection (the coefficient norm equivalence is fixed). If $\delta_i$ is the maximum of the ten original equation evaluations, its evaluation magnitude on the $i$th site is $O(\delta_i)$ by Cauchy-Schwarz. For a sufficiently small mean $\delta_i$ there is a site of small evaluation, so the affine row's nonconstant spatial part has norm bounded below: a constant of appreciable coefficient norm cannot nearly vanish at a unit sphere point, and the constant magnitude is at most spatial norm plus that small evaluation. For large fixed $\gamma$ the whole sphere fits in a fixed finite $\gamma$-mesh and trivially has at most a constant number of sign-equivalence representative labels; we may therefore use the unit normal of this genuine affine plane in the small-$\gamma$ regime.

Thus a bare average $\mathbb E \delta_i=O(\gamma)$ implies $M_1=O(\gamma)$ for this single affine height, exactly as the main at-most-four-remaining-columns argument gives. Equation (2) then proves linear cost for all separated cap tests transversal to this plane at any fixed angle. In particular, when trying to prove the entire ten-equation endpoint, one may remove that entire subfamily by a linear-size net and focus on caps whose normals approach the distinguished affine normal line as closely as desired. The argument does not prove a uniform constant as the excluded near-normal cone shrinks to zero; the logarithm of the inverse angle appears explicitly.

If there happen to be two unit affine normals $u_1,u_2$ with fixed positive angle between their unoriented lines, and corresponding first-moment height errors $M_1,M_2$, every nonzero spatial score is transversal at a fixed angle to at least one of them. Otherwise it would lie in both sufficiently small cones around the two unoriented lines, contradicting their angular separation. Partition the score family accordingly and apply (2) to each. If both mean heights are $O(\gamma)$ this recovers linear cost; if the second mean is larger it still gives a logarithmic penalty in that second height ratio. The main paired two-plane theorem reaches a related conclusion by a different projection. Here the result also applies directly to a single normal and its specified transversal cap family.

In general, for a fixed affine row and the unrestricted cap family, very nearly normal scores need shear parameters as large as $|b|/|a_j|$, with no uniform bound as horizontal coefficients tend to zero. A bounded range of shears cannot silently be used for those scores. Constant or purely normal queries alone have threshold-nested height traces and can be handled cheaply, but their nearby nonzero tangential perturbations are a genuine additional family. The present proof does not extend to them merely by continuity.

The replay checks exact shear score transfer for real rational spherical sites at several residual-layer scales and both signs of the dominant horizontal coordinate, and physical ordinary inside-ball power identities when applicable. It also verifies an explicit nearly normal cap for which every bounded shear from the fixed-anchor scheme fails on a true hit, even though the original margin holds. This is a limitation of this proof, not a geometric lower bound against all possible linear nets.
