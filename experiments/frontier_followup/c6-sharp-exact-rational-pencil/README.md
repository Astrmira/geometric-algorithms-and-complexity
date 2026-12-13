# Sharp two-hyperplane obstruction and exact rational pencil realization at equality

This sharpens the [discrete square-score hyperplane cover](../c6-discrete-slope-hyperplane-cover/README.md) and upgrades the [polynomial-pencil strict support construction](../c6-polynomial-pencil-facets/README.md) from prescribed-score approximation to exact numerical Euclidean sphere scores. The architectural threshold here is in the exact numerical signed-score matrix on the whole pre-pruning grid (allowing a common positive row factor). These are not claims about general sign-rank or all C6 embeddings.

## 1. A multiplier proof for every subcritical discrete product span

Let \(V=\operatorname{span}(1,f_1,\ldots,f_{m-1})\) have rank \(m\ge2\) on a finite base, and write \(b=\dim(VV)\). Choose **any** affine feature hyperplane \(H\) through \(m-1\) affinely independent image points and write \(L\in V\) for its affine equation. Restriction of \(VV\) to features in H has rank at least \(m-1\), because \(V\subseteq VV\) and those anchor points remain. The kernel contains the subspace \(L V\); its rank is exactly \(\dim(V|_{\text{outside }H})\), since multiplication by L is an invertible row scaling outside and zero inside. Rank-nullity gives
\[
 \dim(V|_{\text{outside }H})\le b-m+1.
\]
Thus the outside features lie in an affine flat of dimension at most \(b-m\), or are empty. In particular **if \(b\le2m-2\)** the whole image is covered by two proper affine hyperplanes. This replaces the earlier weaker general-position cover bound and strengthens the exact two-flat result to all discrete product spans below \(2m-1\). For \(b=m+3\) and \(m\ge5\) one gets a second flat of dimension at most three and a weighted contact-free half. The same argument in any one channel of an exact multi-channel independent square-score architecture works if \(b=\dim(\sum_j V_jV_j)\le2\dim V_j-2\) for that channel: use \(L V_j\) and restrict the remaining channel columns without assuming they are identical.

In the exact one-channel squared score family, the full rank is \(1+m+b\), using at least three vertical values per base point and coefficientwise parameter interpolation as previously proved. Each proper feature hyperplane drops both the V and VV ranks by at least one. The containing Euclidean lifted score space \([\|P\|^2,P,1]\) can add at most its original full-space rank gap; hence on either hyperplane its rank is at most \(d-1\) for a score realized in \(\mathbb R^{d-1}\). Fixed row/column scales do not affect this argument. Affine stereographic lifts are a column change and nonzero row normalization of this containing space, so the strata contain no designated affinely independent d-site contacts. At least one of the two strata has at least half of any prescribed nonnegative total weight on the retained sites. This includes all discrete exactly realized square architectures under \(d\le3m-2\), irrespective of analyticity.

## 2. Exact Euclidean realization at the threshold b=2m−1

For every \(s\ge1\) set \(m=s+1\) and \(d=3s+2\). Put \(D(x)=(1+x^2)^s\). Construct a bank w of \(s+1\) linearly independent rational polynomials of degree at most s with \(\sum_i w_i^2=D\). For each \(0\le k\le s\), \(k\equiv s\bmod2\), take real and imaginary parts of \((1+ix)^k(1+x^2)^{(s-k)/2}\), omitting the zero imaginary part at k=0. Multiply each k bank by a nonzero rational weight, with the squares of those weights summing to 1 (use any generic rational point on a unit sphere; with one k choose weight 1). Each pair has square-sum D. Upon division by the positive \(\sqrt{D}\) these are distinct frequencies in \(\arctan x\), including the constant iff k=0, so they are independent and span all degree-at-most-s polynomials.

Next, for \(j=1,\ldots,s\) take the real and imaginary polynomials in the complex expression
\((1+x^2)^{s-j}(1+ix)^{2j}\). This H bank has 2s coordinates, \(\sum H_i^2=sD^2\), and together with D spans all degree-at-most-2s polynomials, by the distinct frequencies in \(2\arctan x\) after dividing by D. Put \(Y=y+\tau\sqrt{x}\) and
\[
 P(x,y)=\left(H(x)/D(x),\,Yw(x)/D(x)\right)\in\mathbb R^{3s+1}.
\]
Then \(\|P\|^2=s+Y^2/D\). For every degree-s pencil polynomial \(p(x)\), the score
\[
 \frac{(Y-p(x))^2-\tau^2 x}{D(x)}
\]
is **exactly** a unit-leading Euclidean sphere score in those P coordinates. Indeed \(-2Yp/D\) is linear in the slope bank, \((p^2-\tau^2x)/D\) affine in the harmonic bank, and \(Y^2/D=\|P\|^2-s\). This is the intended entire numerical matrix with a single allowed positive row rescaling by \(1/D\); there is no curve-specific approximation or geometric rank-only substitute. The affine expression is a real sphere score: continuous choices \(x>0,Y=p(x)+\tau\sqrt{x}\) have zero score and yield multiple distinct P, so the squared radius is positive. Its analytic rank has \(b=2s+1=2m-1\), and the total score rank is \(3s+3=d+1\).

Choose \(x=z^2\), \(z\in[q]\), integer y, and rational \(\tau=q^{-3}\) for q≥2. The physical coordinates (and inverse stereographic lifts) are then rational with logarithmic bit complexity for polynomial-range grids. A pencil score is zero on the genuine curve \(y=p(x)\). Off it, the integer residual \(r=y-p(x)\ne0\) gives \(r^2+2\tau z r>0\), so the contact is strict. On that curve the affine P-coordinate space, after common harmless row rescaling by D, contains all the even monomials \(1,z^2,\ldots,z^{4s}\) from D,H and all the odd monomials \(z,z^3,\ldots,z^{2s+1}\): subtract \(p(x)w_i(x)\), a polynomial of degree at most 2s, from \(Y w_i\) to isolate \(\tau z w_i(x)\). These are d distinct powers; generalized positive Vandermonde (Descartes' sign rule) proves rank d on any d distinct positive z. The inverse stereographic lifts keep that rank because their affine homogeneous coordinates are a nonsingular column change and row normalization of \([\|P\|^2,P,1]\), which has rank d on a d-contact. Thus each surviving full d-site curve supports a **genuine designated simplex facet**, not just a lower-dimensional contact.

## 3. Vanishing independent fraction within the exact architecture

Use the earlier pencil packet's grouping, co-degree, container and oversized-curve deletion argument unchanged except for taking \(q\) distinct x values \(z^2\le q^2\). All points on a curve still have distinct x, the same generalized Vandermonde conditions hold at positive x, and all intercept-count estimates use only the maximum x for the vertical scale. Explicitly choose
\[
 B=\left\lceil q^{d(d-1)/s-(s-1)}(\log q)^{2d(d-1)/s}\right\rceil,\quad
 B_i=Bq^{2(s-i)},\quad M=Bq^{2s},\quad {\cal H}=\prod_{i=1}^{s} B_i.
\]
Then \(B_i x^i\le M\), \({\cal H}^{1/[d(d-1)]}\asymp q(\log q)^2\), and the retained size is on the order of \(f(q)=M{\cal H}^{-1/d}\). The existing terminal-container size and oversized d+1 tuple Markov bounds thus give a retained set with designated-contact-free size \(O(f(q)/q)\) and true size \(\Omega(f(q))\). In terms of size, \(f(q)\asymp q^{D_{\rm rat}}(\log q)^{E_{\rm rat}}\), where
\[
 D_{\rm rat}=(d-1)(d/s-1)+s+1,\qquad E_{\rm rat}=2(d-1)(d/s-1).
\]
In particular \(s=3,d=11\) is the first \(m\ge4,\ b=m+3\) example outside the two-hyperplane obstruction, with \(D_{\rm rat}=92/3\) and a vanishing independent fraction **in the exact numerical sphere-score architecture**. The old nonsquare base can recover its slightly better exponent in the real exact score setting, but the coordinates are not then guaranteed rational. The designated supporting d-faces are simplices as proved; all other facets need not be simplicial unless a perturbation is applied, and no exact-score preservation under such a perturbation is claimed.

Run python -B check.py. It independently verifies the rational norm banks, numerical sphere-score identity, positivity at off-curve integer sites, positive generalized-power contact rank on rational square bases, and relevant exponents for s=1 through 5. It does not run the asymptotic random thinning.
