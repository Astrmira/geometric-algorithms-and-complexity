# Arbitrary coherent odd-moment-curve blocks implanted into genuine rational inscribed even-dimensional polytopes

## Theorem

Fix even dimension d=2m≥4, D=d−1. Choose finitely many distinct rational centers T_1<...<T_b, b≥2. At each center choose a finite strictly ordered rational sequence u_{i1}<...<u_{is_i}, and rational heights z_{ij} which are generic as a coherent lift of the D-dimensional moment-curve stock p(u)=(u,u²,...,u^D): every (d+1)-point lifted determinant within any block is nonzero. Assume total number of labels N≥d+1. The lower coherent triangulation in a block of size≥d is therefore specified by the usual strict affine support tests. A block of size<d has no d-element lower tetrahedron/simplex.

There are distinct rational actual points q_{ij}∈R^D, in the same global alternating affine order type as the original moment curve, whose genuine paraboloid lift has all facets exactly as follows:
* For each d-set spanning at least two blocks, its lower or upper facet status is exactly that of the original cyclic d-polytope on all ordered labels.
* Within a block, its lower facets are exactly the prescribed local coherent lower facets of (p(u),z_u); there are no within-block upper facets.

The inverse stereographic images give a real rational inscribed simplicial d-polytope with the identical facet hypergraph. In particular this furnishes actual inscribed realizations of cyclic-boundary coherent retriangulations of disjoint intervals, with no need for a free unrelated vertical lift or an arbitrary independently assigned sphere coordinate.

The phrase 'arbitrary coherent' is important. An abstract triangulation on the local points is not necessarily coherent; this theorem neither asserts such coherence for every triangulation nor allows a local change of the projected affine order type. It is a finite-box, arbitrarily small perturbation realization theorem, and is not a universal statement about arbitrary dense four-polytopes. A companion note proves N/(8 ceil(log_2 N)) independence in the D=3 alternating projection regime, so none of these constructions alone can yield the polynomial C6 improvement.

## Proof

Write p(t)=(t,...,t^D), h(t)=||p(t)||²=sum_{j=1}^D t^{2j}. Its derivative h^{(d)} is strictly positive on the whole real line: only j≥d/2 remain, each term is a positive coefficient times a nonnegative even power, and the j=d/2 term is a positive constant. Therefore for any strictly increasing t_0,...,t_d, the determinant of the rows (1,t,...,t^D,h(t)) is positive by the divided difference form of the Vandermonde identity and the standard mean value theorem for divided differences. The original lifted order type is thus the alternating affine type of C(N,d).

### 1. Strict osculating sphere and physical perturbation

Let L_T(x) be the affine function whose value on p(t) equals the degree-D Taylor polynomial of h at T, i.e. sum_{j=0}^D h^{(j)}(T)(t−T)^j/j!. Such an affine function exists uniquely because the coordinates of p span the monomials of degrees 1 through D. For every t≠T, h(t)−L_T(p(t))>0: Taylor remainder is h^{(d)}(ξ)(t−T)^d/d!, and d is even. Thus the corresponding tangent osculating sphere power is strictly positive at every other block center.

Let n_T=2p(T)−grad(L_T). This vector cannot vanish. If it vanished, the second derivative of t↦||p(t)||²−L_T(p(t)) at T would equal 2||p'(T)||²>0, contrary to the vanishing of all Taylor coefficients of order at most D, which includes order two. Put k_T=h^{(d)}(T)/d!>0 and choose rational w_T with n_T·w_T=1, e.g. one coordinate basis vector divided by the corresponding nonzero coordinate of n_T.

For small positive rational ε define
q(T,u,z)=p(T+εu)+ε^d(z−k_Tu^d)w_T.
All q are actual geometric positions, not independently assigned lifted points. Their true sphere power satisfies
(||q||²−L_T(q))/ε^d → z.
Indeed the unperturbed Taylor remainder divided by ε^d tends to k_Tu^d; the first-order change induced by the physical perturbation, divided by ε^d, tends to (z−k_Tu^d)n_T·w_T; the quadratic perturbation contributes O(ε^d). Hence the two terms produce exactly z in the limit.

### 2. All within-block supports

The vectors v_j=p^{(j)}(T)/j!, j=1,...,D, form a basis of R^D: in the monomial coordinates their matrix is lower triangular with diagonal one. Let V be their matrix of columns. Scaled local positions are
y_j(q)=ε^{-j}(V^{-1}(q−p(T)))_j.
For the unperturbed moment-curve points these equal u^j exactly. The O(ε^d) position changes become O(ε^{d−j})=O(ε), so y(q) tends to p(u).

Let K be any d labels within one block. In the scaled y coordinates they have nonzero affine determinant for sufficiently small ε by the limiting Vandermonde. Let A_{K,ε}(y)=a_0+sum_{j=1}^D a_j y_j be the affine interpolation of (||q||²−L_T(q))/ε^d at their y positions. Every a_j tends to the finite interpolation coefficient of the corresponding local prescribed z values, because the limiting interpolation matrix is invertible. The affine height plane of the actual paraboloid through K is exactly
L_{K,ε}(x)=L_T(x)+ε^d A_{K,ε}(y(x)).

For any other local label, the signed paraboloid residual after division by ε^d tends to the signed local lift residual. It is nonzero by local genericity. Thus all local comparisons have exactly the prescribed signs for sufficiently small ε. For any label in a different block, x=q(T',u',z') tends to p(T'), and
ε^d A_{K,ε}(y(x))=ε^d a_0 + sum_{j=1}^D ε^{d−j}a_j (V^{-1}(x−p(T)))_j →0
because all d−j≥1 and positions remain bounded. Consequently the actual lifted point at T' has a strictly positive limiting residual h(T')−L_T(p(T'))>0. Thus every external point lies strictly above the plane of K. Every within-block support is lower, and it is a facet iff it is one of the local coherent lower facets (with the local condition vacuous for size=d). This argument works simultaneously for all d-sets, since the stock is finite.

### 3. All alternating affine signs and all mixed lifted signs survive

Take any d projected labels, grouped by their centers. Or take any d+1 lifted labels not all belonging to the same block; each individual block has multiplicity s≤d. For a block of s distinct local parameters, apply to its ordered rows the inverse of the s×s Vandermonde matrix in the u variables. Then divide its output row number k, numbered from 0, by ε^k for k=0,...,s−1. The inverse Vandermonde has positive determinant and every scaling is positive, so the sign of the full determinant is unchanged.

For a vector of polynomial functions f(t) equal either to (1,t,...,t^D) or (1,t,...,t^D,h(t)), the output row k of the unperturbed evaluation bank tends to f^{(k)}(T)/k!: expand each component in Taylor powers of εu, recover the coefficient through degree s−1 exactly by the Vandermonde inverse, and every term of greater degree tends to zero after division by ε^k. In the perturbed bank, each raw row changes by O(ε^d), including its true squared-norm entry if present. Since k≤s−1≤d−1, this additional change tends to zero after the same normalization.

The limiting confluent determinant is nonzero. For projected affine rows, a vanishing determinant would yield a nonzero polynomial of degree at most d−1 with zeros of total multiplicity d at the distinct centers, impossible. For mixed lifted rows, it would yield a nonzero function P(t)+c h(t), with deg P≤d−1, vanishing at the specified centers with total multiplicity d+1. If c=0 this is again impossible by degree. If c≠0, Rolle's theorem with repeated zeros forces its d-th derivative to vanish somewhere between the extreme centers; this contradicts c h^{(d)} being everywhere nonzero. The repeated-zero form follows by differentiating: a zero of multiplicity s retains multiplicity at least s−1, and between adjacent distinct zeros there is at least one further derivative zero; induction gives one derivative zero at order d.

The confluent determinant has positive sign because the corresponding unperturbed determinants before normalization are positive at every sufficiently small ε, and their normalized limit is nonzero. Hence all actual increasing d-point projected determinants are positive, and all mixed increasing (d+1)-point lifted determinants are positive, for sufficiently small ε. Within-block (d+1)-point lifted determinants are also nonzero for small ε: choose their first d labels, whose actual projected determinant is nonzero, and compare the remaining point to the interpolated plane as in Section 2; the local generic residual is nonzero.

The physical lifted stock is therefore full-dimensional and in affine general position. For a d-set spanning at least two blocks, each (d+1)-tuple containing it is mixed, so all its lifted oriented sign tests match the original cyclic lift. Appending a test row at the end works with the same permutation signs on both stocks. Since its projected d-point determinant is positively oriented, the side identifying lower versus upper also matches. This proves the exact mixed-facet claim.

All limits are finitely many strictly signed constraints. Taking the minimum of their positive admissible ε thresholds, as well as the positive threshold for T+εu to preserve block ordering, gives one ε>0 simultaneously. Rational centers, local parameters, heights, w_T, and rational ε give rational coordinates.

### 4. Actual sphere geometry

For actual q∈R^D, the map
S(q)=(2q,||q||²−1)/(1+||q||²)
lies on the unit sphere in R^{D+1}. The homogeneous map from the lifted (1,q,||q||²) to (1+||q||²,2q,||q||²−1) is invertible linear; the positive first coordinate is then normalized to one. Thus all strict supporting hyperplane side predicates, dimensions, and facet label incidences correspond. The S(q) are distinct rational sphere points and each is an exposed vertex of their convex hull by strict convexity of the sphere. Since every lifted d+1 determinant is nonzero, the resulting d-polytope is simplicial.

## Corollary: general even-dimensional inscribed 2m/(4m−1) transversal-ratio family

Use b=k blocks, each of size 4m−1 with u=0,1,...,4m−2. Denote positions within each block by 1,...,4m−1. Assign z=0 on all 2m odd positions and positive heights on all other positions, chosen to avoid the finite set of local lifted determinant zeros. Such rational heights exist: every (d+1)-tuple includes at least one even position, whose coefficient in that lifted determinant is a nonzero projected d-minor. Thus each forbidden determinant defines a proper hyperplane in the positive-coordinate height parameter domain, and their finite union cannot fill it.

The odd d-set in each block is strictly lower-supported by the plane z=0. Mixed lower cyclic facets are unions of m disjoint adjacent label pairs in the entire linear order, as follows either from the alternating sign test or the usual even-dimensional cyclic facet criterion. If an independent set S contains an adjacent pair within at least m different blocks, their union gives one such mixed facet. Thus at most m−1 blocks are bad (contain an adjacent pair of S). Each good block has at most 2m labels of S by path independence; attaining 2m in the path on 4m−1 vertices uniquely selects every odd position, which is forbidden by the additional local simplex. Therefore each good block contains at most 2m−1 positions of S, and trivially each bad block has at most 4m−1. So
(2m−1)k ≤ alpha ≤ (2m−1)k+2m(m−1).
For the lower bound select every even local position. This has (2m−1)k labels. No entire within-block d-simplex is selected; no global adjacent pair is selected, including the adjacency across a block boundary (two odd positions). Mixed lower facets are blocked, and the mixed upper cyclic facets all include the first and last labels (the sign criterion gives the remaining m−1 disjoint adjacent pairs), both of which are omitted. Hence the selection is independent. With N=(4m−1)k, the transversal ratio 1−alpha/N tends to 2m/(4m−1).

This supplies a directly physical coherent version of the odd-simplex interval-gadget principle of Isabella Novik and Hailun Zheng, Transversal numbers of simplicial polytopes, spheres, and pure complexes, arXiv:2407.19693v2, Lemma 5.2 and Theorem 5.5, https://arxiv.org/html/2407.19693v2 . Their Theorem 5.5 constructs a PL 3-sphere sequence with limiting ratio 4/7. In dimension d=4 we can match their entire local L7 (not just its marked odd simplex): for u=0,...,6, use z=(0,1,0,3,0,7,0). Exact interpolation shows its lower complex has the five tetrahedra of that local triangulation. This is verified by the attached exact checker. We do not claim that the resulting numerical ratio improves the stronger constructions in the project's current C6 archive; the new result is genuine rational inscribed coherent realization with fully controlled mixed facet incidence in every even dimension.

## Native controls and reproducibility

Run node check.js. It performs exact BigInt affine and sphere-lift determinant classification with no numeric predicates. It verifies the local L7 list, then the d=4 banks with 2,3,4 blocks (N=14,21,28), center T_i=2i−2, epsilon=1/10000 throughout, and the stated local z values. It compares the full facet predicates and every mixed (d+1)-determinant with the prescribed local-plus-cyclic combinatorics. It also verifies unit-sphere homogeneous norms and constructs exact split shadows for the independent-set barrier. In dimension d=6 it constructs N=22 using centers −1 and 2, u=0,...,10, z=(0,1,0,3,0,7,0,13,0,21,0), epsilon=1/100000000, and verifies all 74,613 projected six-determinants, 170,544 seven-determinants, 1,193,808 facet-side tests, 169,884 mixed signs, 74,613 complete facet predicates and 22 exact spherical homogeneous identities. It finds 913 lower and 153 upper true facets, with exactly the prescribed local lower triangulations. Output must agree with control.json.
