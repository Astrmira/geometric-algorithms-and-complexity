# One-step-below-neighborly configurations satisfy the spherical sublevel upper bound
_C5 cross-dimensional extension, exact geometric scope, 29 exact controls. This does not close unrestricted H(16,3), the unrestricted ELW conjecture, or the general marked k-facet conjecture._

## Statement and precise literature correspondence

Write r=d+1, c=n-r, D=c-1, m=floor((r-1)/2), and assume r>=3, n>=r+1. Let V=(v_1,...,v_n) be a rank-r real vector configuration in linear general position: every r columns are independent. A subset T is called extremal when a linear functional vanishes on all v_i with i in T and is strictly positive on all remaining ones. Assume every subset of up to m-1 indices is extremal, including the empty set. Thus V is pointed, and its projection into a positive affine chart is an affine general-position configuration of n points in R^(r-1). In ranks 5 and 6 this hypothesis is precisely convex position; in ranks 7 and 8 it means every pair is an edge (2-neighborly). We call the hypothesis one-step-below-neighborly.

For every s=0,...,r-1 and every K=0,...,floor((c-1)/2),
\[
  f_{s,\le K}(V)\le f_{s,\le K}(C),
\]
where C is the cyclic rank-r configuration and f_{s,t} counts signs of nonzero linear functionals on V with precisely s zeros and t negative signs; f_{s,<=K}=sum_{t=0}^K f_{s,t}. This is **all face dimensions** in the *spherical, simple* arrangement formulation of the Eckhoff-Linhart-Welzl upper bound conjecture, but on the stated neighborliness subclass, not all V. In particular s=0 counts halfspace k-sets (including the empty set); s=r-1 counts oriented d-contact hyperplanes in a positive affine chart, with exactly one count for each choice of orientation. For these contacts, using the positive side instead of negative gives exactly the same inventory by reversing orientation. Neither the count of unoriented contacts, the individual exact-k bound, nor one-sided physical ball traces should be equated with the general conjecture.

More generally, for any 0<=j<=m, if the dependency sign patterns of V have no nonzero vector with fewer than j negative coordinates, the small g*-matrix rows below j vanish and row j has an explicit nonnegative decomposition into classical polytope g-vectors given below. The main theorem follows for j=m. The j=0 case is meaningful even without pointedness. This lower-row statement alone gives no assertion about rows above j.

## Dependency-polytope identity

Let F_V(x,y) be the dissection polynomial, with x exponent = number of zero signs and y exponent = number of negative signs; write F_V^*(x,y) for the analogous polynomial of sign patterns of nonzero lambda in ker(V). These definitions match Streltsova-Wagner SoCG 2025 Definition 1 and the polynomial in Definition 19 (their f^* array uses support size, not zero count). Let G_{j,k} denote the difference g-matrix g(V -> C), their g^*(V), with 0<=j<=r, 0<=k<=c. We use the established identities (equations (2), (4), (16) of that paper):
\[
 G_{j,k}=-G_{r-j,k}=-G_{j,c-k},
\]
\[
 F_C-F_V=\sum_{j,k}G_{j,k}(x+y)^j(1+x)^{r-j}y^k,
 \tag{1}
\]
\[
 F_V^*-F_C^*=\sum_{j,k}G_{j,k}(x+y)^k(1+x)^{c-k}y^j.
 \tag{2}
\]
The signs in (2) are important: reversing V and C flips the difference g-matrix. This package does not claim these linear relations as new.

Fix 0<=a<=m. Suppose no nonzero dependency has fewer than a negative entries. For our main hypothesis a=m this follows immediately: if the negative support N of lambda is an extremal set of size <=m-1, a strict supporting functional zero on N gives a strictly positive evaluation of V lambda whenever lambda has at least one positive coefficient. If all coefficients of lambda are nonpositive then N is an independent set (size <r), so no nonzero dependence exists. The same argument applies to N empty (pointedness).

For a subset T of size a define the compact-section candidate
\[
 L_T=\{\lambda\in\ker V: \lambda_i\ge0\ (i\notin T),\quad
                   \sum_{i\notin T}\lambda_i=1\}.
 \tag{3}
\]
Then:
1. Every lambda in L_T has all coordinates in T strictly negative. Otherwise there would be fewer than a negative entries. This also works for a=0, where the conclusion is vacuous.
2. L_T is empty exactly when T is extremal. If T extremal, apply its functional to (3). Conversely project all v_i, i outside T, orthogonally to the quotient by span(v_i:i in T). If no nonnegative normalized combination of these projected vectors is zero, strict finite convex separation yields the required extremal functional. Conversely a projected combination equal to zero can be completed by unique lambda_T by independence of the a columns. This proves the equivalence, and proves compactness of L_T: the outside coordinates lie in a simplex and lambda_T depends linearly on them.
3. If L_T is nonempty, it has relative dimension D=c-1 and a point with every outside coordinate strictly positive. In the quotient of dimension q=r-a, the origin lies in the convex hull of the projected outside vectors; that convex hull is full-dimensional if the origin is in its affine hull, since those vectors span the quotient (rank r of V). The origin cannot lie on the boundary: the supporting hyperplane through 0 would force every active projected vector into that hyperplane; there cannot be q or more such vectors (every q projected outside vectors are independent by linear GP of V), and no subset of fewer than q is linearly dependent. This rules out a convex combination equal to zero in the supporting hyperplane. Thus 0 is interior. For each projected point u_i, a small negative multiple lies in the convex hull, so mix it with u_i to obtain a zero convex combination positive on i. Average over i to obtain a combination positive everywhere. The affine section of ker V then has dimension c-1 and the strict point certifies full relative dimension.
4. L_T is simple. At any of its points, the zero set Z consists only of outside indices and has size at most c-1 (otherwise its nonzero support has size at most r, impossible). Coordinate functionals lambda_i, i in Z, are linearly independent on ker V: their restriction has rank |Z| because the complementary columns of V have rank r. Their restrictions remain independent in the section (3), because the normalization functional is independent of them, as seen by evaluating at that point. Consequently a point with s zero coordinates has a local face of codimension exactly s, with s independent inequalities active, and every vertex has exactly D zero coordinates. Nonessential inequalities do not introduce spurious faces: if an inequality is ever active, this local coordinate argument makes it a genuine facet. D=0 is the point polytope, with no facets and its sole nonempty face of codimension zero. General affine-equivalent real polytope versions need no rationality assumption for the g-theorem.
5. Every dependency sign pattern with exactly a negatives arises from a unique T and corresponds to precisely one relative interior of a nonempty face of L_T: outside positives and zeros fully determine the face, all T entries are negative, and sum outside positive since T is independent. Thus there is neither double counting nor loss.

Let h_T=(h_{T,0},...,h_{T,D}) be the h-vector of the simplicial polar of L_T, after translating any interior point of its affine hull to zero. Set h_{T,k}=0 outside 0,...,D, and let gamma_{T,k}=h_{T,k}-h_{T,k-1} for 0<=k<=c. For every such real simple polytope the g-theorem gives gamma_{T,k}>=0 for k<=floor(D/2). (This includes D=0.) The elementary change of basis between its face and h polynomials gives
\[
 \sum_{s=0}^{D}f_{D-s}(L_T)x^s
   =(1+x)^D h_T\!\left(\frac{x}{1+x}\right)
   =\sum_{k=0}^{c}\gamma_{T,k}x^k(1+x)^{c-k}.       \tag{4}
\]
For the first equality, the left-hand coefficient counts a dimension-(s-1) polar face (including the empty face at s=0) and substitute z=x/(1+x) into h(z)=sum_s f_{s-1}z^s(1-z)^{D-s}. For the second, multiply by 1-z and note (1+x)^c(1-z)=(1+x)^D.

The cyclic configuration is neighborly, so it has no nonzero dependency with at most m negatives. For each j<a, compare coefficients of y^j in (2) inductively. The left side is zero and all rows below j are already zero. Hence
\[
 \sum_{k=0}^c G_{j,k} x^k(1+x)^{c-k}=0.
\]
The basis is linearly independent (divide by (1+x)^c and put z=x/(1+x)); thus the whole row vanishes. At j=a, (2) and results 1--5 above give the exact coefficient comparison
\[
 G_{a,k}=\sum_{\substack{T\subseteq[n],\,|T|=a\\T\ \mathrm{not\ extremal}}}\gamma_{T,k}
 \quad (0\le k\le c).                              \tag{5}
\]
In particular G_{a,k}>=0 for 0<=k<=floor((c-1)/2), including when there are no missing T, in which case the sum is zero. This proof does not need a path in configuration space preserving neighborliness. The polytope dimensions depend only on n,r. Uniformity is important.

## Full sublevel corollary

Use a=m. All small rows except m vanish, and (5) proves the remaining small entries nonnegative. Write X_k=G_{m,k} for k in the small half. By the skew symmetries the only nonzero rows can be m and r-m (when r even, the intervening middle row is exactly zero). The only possible nonzero columns are k<c/2 together with their paired columns c-k. Put
\[
 U_m(x,y)=(x+y)^m(1+x)^m\sum_{\ell=0}^{r-2m-1}
  (1+x)^{r-2m-1-\ell}(x+y)^\ell.
\]
This has nonnegative integer coefficients since r-2m is either 1 or 2. The face polynomial difference divided by 1-y is, exactly,
\[
 \frac{F_C(x,y)-F_V(x,y)}{1-y}=
 \sum_{0\le k<c/2}X_k(y^k-y^{c-k})U_m(x,y).          \tag{6}
\]
This follows algebraically by pairing the terms in (1) and using
((1+x)^{r-2m}-(x+y)^{r-2m})/(1-y)
= sum_{\ell=0}^{r-2m-1}(1+x)^{r-2m-1-\ell}(x+y)^\ell.
For K<c/2 the negative term y^{c-k} cannot contribute to y^K. The coefficient of x^s y^K is f_{s,<=K}(C)-f_{s,<=K}(V), and is nonnegative for every 0<=s<=r-1. Formula (6) also explicitly gives the entire gap, not only a comparison of totals. If V is neighborly then every T is extremal and the gap is zero.

For vertices s=r-1, the leading x coefficient of U_m is r-2m, independent of y. The exact signed cumulative d-contact gap is therefore
\[
 \sum_{i=0}^{K}F_i(C)-\sum_{i=0}^{K}F_i(V)
    =(r-2m)\sum_{T\ \mathrm{not\ extremal}, |T|=m}
             \gamma_{T,K}.                          \tag{7}
\]
Here F_i(V) means oriented d-contact counts, not the polynomial. This specializes to the earlier independent Bernoulli facet-count formulas:
* d=4: cyclic cumulative = C(n,2) C(K+2,2) - n C(K+3,3), minus sum over nonedges of gamma_{T,K}.
* d=5: cyclic cumulative = 2 C(n,2) C(K+3,3) - 6n C(K+4,4) +12 C(K+5,5), minus twice that sum.
The equality condition for vertices at K is gamma_{T,K}=0 for every missing T. By the M-vector part of the classical g-theorem (g is the Hilbert function of a standard graded quotient through the middle degree), one zero forces all subsequent entries through the lower middle degree to vanish. Thus vertex equality, once achieved at an admissible K, persists at larger admissible K. Equality at K=0 is equivalent to neighborliness (each missing T contributes h_0=1). This persistence is claimed only for the vertex gap; lower-dimensional face gaps can also involve earlier coefficients.

By Gale duality G_{j,k}(V)=g_{k,j}(V^*) in the notation g^* vs g of the referenced paper, so the same proof gives nonnegativity of the whole small g-matrix on the duals of one-step-below-neighborly configurations, and of the first potentially nonzero column on more general corresponding subclasses. The result transfers only with these hypotheses; it is not the unrestricted nonnegativity conjecture.

## Literature placement; priority not claimed

Primary references consulted (checked 2026-12-29):
* E. Streltsova and U. Wagner, *Levels in Arrangements: Linear Relations, the g-Matrix, and Applications to Crossing Numbers*, SoCG 2025, DOI 10.4230/LIPIcs.SoCG.2025.75. https://drops.dagstuhl.de/storage/00lipics/lipics-vol332-socg2025/html/LIPIcs.SoCG.2025.75/LIPIcs.SoCG.2025.75.html . Definitions 1/3/19/29, Conj. 5, 31, Thm. 10, 26, Cor. 27, Eq. (2)/(4)/(16). Their exact theorem for general vector configurations is corank 3, without our neighborliness hypothesis; their introduction also reports prior rank<=3 vertex cases, pointed rank4 vertex case, general factor-4 bound. Our restricted result has unbounded corank. This difference must not be presented as superseding unrestricted cases.
* Their full versions: https://arxiv.org/html/2504.07752v1 (linear relations, contraction/deletion recurrences and comparison g-vector) and https://arxiv.org/html/2504.07770v1 (Sublevels and crossing numbers, Conj. 20, rank3 g-matrix theorem). Their identities are the external input in (1)/(2). A contraction argument may give an alternative derivation of (5); the explicit dependency-polytope proof here is direct. The checked passages do not state this arbitrary-rank one-step-below-neighborly corollary; this is not a comprehensive priority determination, and no claim of historical first is made.
* A. Hubard, C. S. Ndiaye, O. Solé-Pi, *Crossing numbers of simplicial complexes*, arXiv:2610.21017v1 (2026-10-14), https://arxiv.org/html/2610.21017v1 . Conj. 9 is the same spherical sublevel inequality for arbitrary configurations and their Proposition 33 connects it to extremal higher-dimensional geodesic drawings. We do not claim that general crossing conjecture.
* The classical convex-polytope g-theorem (Stanley, Billera-Lee; necessity in R. P. Stanley, *The Number of Faces of a Simplicial Convex Polytope*, Adv. Math. 35 (1980), 236–238, https://doi.org/10.1016/0001-8708(80)90050-X, author copy https://klein.mit.edu/~rstan/pubs/pubfiles/46.pdf), including nonnegativity in the lower half and the M-vector property, is the only deep positivity input. Rational perturbation, if desired, preserves the finite signs of maximal minors of V and hence every arrangement/circuit sign type.

## Exact controls

The attached input comprises 29 integer vector banks, ranks 3--9, c=1 through 11 including actual lifted 3D stocks, higher-dimensional paraboloid stocks, cyclic controls and explicit non-neighborly near-neighborly Gale banks. The latter come from alternating integer moment-curve rows in rank c with row 1 (zero-based) reoriented, then take a cofactor integer kernel basis; no random search or abstract sign bank is relied on. Their minimum dependency-side size is independently checked exactly by circuits. Every input obeys all maximal-minor tests.

The replay has three independent enumerations/identities:
* From rank-r oriented determinant contact signs, generate every actual arrangement sign pattern by replacing any subset of vertex zero signs with plus/minus, then deduplicate. Every face has a vertex in its closure because the cone of its closed sign region is pointed (V spans); any local zero replacements are possible at a vertex by GP. These are physical real arrangements, not arbitrary sign patterns.
* From cofactor circuits of V, verify every exact linear residual and enumerate all dependency sign patterns with at most m negatives by the same local argument in the Gale arrangement (rank c, uniform). The Gale vertex signs are exactly circuits. Independently extract g rows from the dependency polynomial coefficients via the triangular basis transform in (2), then fill opposite rows by skew symmetry. Predict the entire dissection polynomial via (1) and compare every coefficient to the first enumeration, even above the lower half.
* Group minimal-negative-support circuits by T, independently count all dual polytope faces via submasks of the active zero sets (simplicial polar facets of size D), compute h and gamma from their f-vector, and compare the complete row (including negative upper-half coefficients) with the extracted G. Finally check every cumulative lower-half s,K gap, including s=0 and all intermediate face dimensions.

Counts: 38,178 nonzero maximal minors and 211,396 plane side tests, 286,110 exact circuit residuals, 33,411,312 arrangement-face expansion visits yielding 2,943,796 distinct signs (sum of per-stock dictionaries including cyclic controls), 2,804,171 dependency low-row expansion visits yielding 311,166 signs, 218 missing-support simple polytopes, 1,854 coefficient identities for forward F, and 381 admissible cumulative inequalities, 235 strict. Some rank 5/6 controls have c>3, explicitly outside the SoCG2025 unrestricted corank-3 theorem. See summary and exact inventory outputs for each bank. Finite testing is corroboration only; theorem (5)/(6) is analytic and covers all n in scope.

## What this does not prove

The physical 3D ball family is one-sided spherical caps after lifting; the current result counts general signed affine dissection patterns of the lift, and cannot be silently substituted for actual-ball trace counts. Physical 3D lifts are convex-position rank5, so the signed-cap cumulative majorization is valid and can support C5 aggregate bounds, but neither H(16,3) nor unrestricted finite-ball transversal is determined. General pointed rank5/6 stocks with interior sites do not satisfy the hypothesis. In higher rank, convex position alone is weaker than the one-step-below-neighborly requirement. No statement about all g-matrix entries for arbitrary configurations is made.
