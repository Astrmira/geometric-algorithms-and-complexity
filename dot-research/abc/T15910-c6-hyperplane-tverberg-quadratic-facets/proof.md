# Hyperplane Tverberg to genuine simplex-core atom facets: quadratic-gradient lift and sharp chart complexity

## 1. Exact simultaneous actual realization from hyperplane arrangements

Fix m≥2 and let r=m−1. Let d≥m labeled affine hyperplanes in R^r have equations ℓ_a(p)=n_a·p−b_a=0 with n_a≠0. Let p_1,...,p_h be distinct parameter points, not on any hyperplane. For each i, define G_i to be the set of m-label subsets S whose corresponding normal difference rows
 z_{i,a}=ℓ_a(p_i)n_a  (a∈S)
 have rank r and a strictly positive dependency. Assume each G_i nonempty.

There is one actual full-dimensional convex d-polytope with d core vertices T forming a strict simplex facet and h disjoint m-point outside atoms X_i, such that the supported omitted m-sets at arm i are EXACTLY G_i. Rational input gives rational coordinates. If the hyperplanes are in ordinary affine general position (every r normals independent and no r+1 through a common point), G_i is exactly the collection of m-hyperplane bounded simplex interiors containing p_i. Thus any desired collection of parameter witnesses simultaneously transfers to actual facet families.

For the geometric interpretation in general position, let S have m hyperplanes. They enclose a unique bounded simplex, with each bounding hyperplane a facet. At p_i not on any, choose on each hyperplane the open halfspace containing p_i. The intersection is precisely the arrangement chamber of these m hyperplanes containing p_i. If the signed outward normals of these constraints (equivalently negatives of the z rows) positively span R^r with rank r, the intersection has no nonzero recession direction: any recession direction has all normal dot products of one weak sign, and the positive relation forces every dot product zero, hence the vector zero by rank. Conversely an unbounded closed nonempty polyhedron has a nonzero recession direction (take a sequence of unbounded points, normalize differences and pass to a sphere limit). Absence of such direction implies its full-dimensional chamber is bounded. For r+1 hyperplanes in general position the bounded region is uniquely a simplex: their normals have a unique dependence with all coefficients nonzero, and boundedness forces the sign choice matching that dependence, only one of the two global orientations can have positive interior (the dependence of affine offsets is nonzero by no common point). Therefore boundedness is exactly its interior. This proves the equivalence.

### 1a. Gradient identity and actual contact geometry

Use affine coordinates (u,w) with u∈R^d and Σ_a u_a=1. The core labels are the d unit rows (e_a,0). Define normalized representative v_{i,a}=1+ℓ_a(p_i)^2 and outside difference bank Z_i with rows z_{i,a} above. For each own S and positive kernel c on its r-dimensional row restriction,
 Σ_{a∈S} c_a ℓ_a(p_i)n_a=0.
 For any other p_j, direct expansion gives the exact identity
 Σ_{a∈S} c_a (v_{j,a}−v_{i,a})
 = Σ_{a∈S} c_a (n_a·(p_j−p_i))² > 0.
 The inequality is strict because positive c and spanning normals imply vanishing only at p_j=p_i.

Choose a common sufficiently small δ>0. Make the m raw homogeneous rows for atom i
 (v_i,1), (v_i+δ Z_i[:,l],1),  l=1,...,r.
 Divide each row by its strictly positive sum in the first d coordinates to get true affine labels with Σu=1 and w>0. For every selected S define
 f_{i,S}(u,w)=Σ_{a∈S} c_a u_a−(Σ_{a∈S}c_a v_{i,a})w.
 It vanishes on every atom i point by the positive dependency and on each core label outside S. It is strictly positive on each omitted core label and on every raw representative of another arm by the displayed identity. Since the number of arms and selected supports is finite, a common sufficiently small δ preserves strict positivity on all their perturbed atom rows. It also preserves positivity of all barycentric coordinates v, if desired.

The d marked contact rows are affinely independent: quotient their homogeneous span by the d−m retained core unit rows; differences from the first atom row have exactly the rank of Z_i restricted to S, namely r=m−1. Thus each marked set is an actual strict exposed simplex facet. The whole hull is full-dimensional, T is a strict facet supported by w=0, all labels are vertices because each G_i nonempty and each selected contact a strict simplex facet. Distinct labels follow from rank within an atom and strict support inequalities between atoms. If a candidate S does not have a rank-r positive relation, it cannot give such a strict facet, by the necessary quotient/rank/sign argument of the previous Gale-order factorization. Hence no extra candidate support occurs at any arm. Rational ℓ,p,c and sufficiently small rational δ give the rational construction.

The identity is a useful geometric specialization of the wider Gale-order factorization: it supplies support inequalities directly, rather than finding compatible coordinate orders. It is specifically a common quadratic-feature chart, not a claim every actual core-arm geometry can arise in it.

### 1b. Connection to classical hyperplane Tverberg theory

If d=mk, a partition of the d hyperplanes into k groups of m whose enclosed simplex interiors have a common point p transfers to a true complete equal-block facet arm, picking p in the intersection and avoiding other hyperplanes. Conversely within this chart the complete equal-block partitions available at an arm correspond exactly to those hyperplane Tverberg partitions whose simplex interiors contain that parameter point.

This connects the actual atom problem to dual Tverberg theory (not a solution of an external open conjecture). For the primary literature, Roman N. Karasev, Dual theorems on central points and their generalizations, Sbornik Mathematics 199(10), 1459–1479 (2008), DOI 10.1070/SM2008v199n10ABEH003968, develops intersections of simplices formed by hyperplanes. Patrick Schnider and Pablo Soberón, Combinatorial Depth Measures for Hyperplane Arrangements, SoCG 2023, article 55, DOI 10.4230/LIPIcs.SoCG.2023.55, https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SoCG.2023.55 , distinguish open simplex-interior variants from regression-depth variants. Their Conjecture 16 concerns the colorful regression-depth version, and the paragraph immediately following records counterexamples to the stronger simplex formulation. The present transfer requires strict parameter points in actual bounded simplex interiors, and does NOT assert a solution of the weaker boundary-allowed conjecture or the stronger disproved colorful question. It says every strict witness already supplied by that geometric theory or by a particular arrangement becomes a genuine convex facet configuration.

## 2. Sharp worst-case chart size for covering every omitted m-set

In the general-position hyperplane chart, every m-subset S determines its unique bounded simplex. Consequently all binom(d,m) possible omitted m-sets can simultaneously be realized in the union of supports of a stock constructed by Section 1. Moreover for fixed m, the maximal number of parameter witnesses needed over such d-hyperplane arrangements has sharp order Θ_m(d^(m−1)), where a bank of witnesses must hit every one of those bounded simplex interiors. No matching or equal-block partition requirement is imposed in this statement.

Upper: select a parameter in every bounded full-dimensional arrangement chamber. Every m-hyperplane bounded simplex contains one such chamber since the other finitely many hyperplanes cannot cover its open interior and its own signs are constant over any full arrangement chamber. Each selected point belongs to some target simplex after discarding redundant chambers, hence G_i nonempty. The elementary arrangement region bound is Σ_(j=0,...,r) binom(d,j)=O_r(d^r): adding a hyperplane splits at most as many old chambers as the number of regions cut in its own (r−1)-dimensional affine space, giving the binomial recurrence with the obvious zero-hyperplane base case. Thus we need only that many arms.

Lower: in R^r fix integer n≥1. Include coordinate hyperplanes x_i=j for i=1,...,r, j=0,...,n; include also sum hyperplanes Σ_i x_i=s+1/2 for s=0,...,r(n−1). This is d_0=2rn+1 hyperplanes. At every j=(j_1,...,j_r)∈{0,...,n−1}^r the r+1 hyperplanes x_i=j_i and Σ x_i=Σ j_i+1/2 bound the simplex
 x_i>j_i for all i,  Σ x_i<Σ j_i+1/2.
 These n^r open simplices are in distinct open grid cubes. Every other arrangement hyperplane is strictly outside each closed simplex: other coordinate levels differ by an integer and each coordinate on the simplex ranges only from j_i to j_i+1/2; other sum levels differ by an integer and the sum on the simplex is between Σj_i and Σj_i+1/2. Thus each such open simplex is exactly an entire arrangement chamber. A point cannot hit two of them.

The grid itself is nongeneric. However each selected simplex has nonzero contact determinants (any r of its r+1 normals independent), and all other hyperplane signs at its finitely many vertices are strict; its vertices vary continuously under sufficiently small perturbations. Thus every selected simplex persists and is still an entire arrangement chamber in any sufficiently small generic perturbation. Rational generic perturbations exist: each prohibited determinant is a nonzero polynomial in freely perturbable coefficients, finitely many zero sets have empty interior, and rational points are dense. To fill an arbitrary larger d with d_0≤d, add extra hyperplanes far from the finite union of selected simplices before perturbing to generic; choose n=floor((d−1)/(2r)). This gives Ω_r(d^r) pairwise disjoint target simplex chambers.

In the common quadratic-gradient chart, every atom has exactly its parameter's bounded-simplex incidence family. Hence at least n^r atoms are necessary for the complete omitted-set union for these arrangements. This is sharp within the chart, not a cardinality lower bound for unrestricted core-arm constructions.

## 3. Exact equal-block capacity in the moment-hyperplane chart, all m and k

Use ordered real parameters t_1<...<t_d and hyperplanes in R^(m−1) given by
 ℓ_a(p) = t_a^(m−1)+Σ_(j=0,...,m−2) p_j t_a^j = 0.
 They are in affine general position: every m−1 normal rows (1,t_a,...,t_a^(m−2)) are independent by Vandermonde and a monic polynomial of degree m−1 cannot vanish at m distinct t values.

For any m-set S sorted by t, the unique homogeneous dependence of these m normal rows has coefficients proportional to
 1/Π_(b∈S,b≠a)(t_a−t_b).
 This follows from Lagrange interpolation for powers ≤m−2, and the signs strictly alternate from member to member. Multiplying each row by its nonzero ℓ_a(p) gives a positive circuit exactly when the sequence of ℓ values on S strictly alternates in sign.

For any fixed p avoiding all hyperplanes, write f(t) for the monic polynomial evaluated in this equation. Its signs on the d increasing labels have at most m−1 changes, because each change forces a distinct real root in one of the disjoint open gaps. If any m-set is supported, its alternating subsequence requires at least m−1 changes, so there are exactly m consecutive nonempty runs in the entire sign sequence. A length-m strictly alternating subsequence must choose precisely one label from each run; conversely any such transversal is alternating. (The first and last signs are determined by the monic leading coefficient, since the required m−1 roots already occupy the run-boundary gaps.)

Thus the support hypergraph at every eligible arm equals the complete m-partite m-uniform transversal hypergraph of its consecutive runs. If d=mk, the whole set of d labels can partition into k supported m-sets iff every run has size k, because each block uses one label from each run. All possible complete equal-block partition arms, even with arbitrarily many choices of p, must use the very same run decomposition into consecutive k-label groups. Its possible partition types are exactly
 (k!)^(m−1),
 by indexing the k blocks by their members in the first run and choosing arbitrary bijections to each of the remaining m−1 runs. The matchable omitted-block union is exactly k^m, the full transversal set; any transversal can extend to an entire matching by arbitrary remaining bijections.

Choose the monic polynomial with m−1 roots strictly between labels t_(jk) and t_(jk+1), for j=1,...,m−1, to attain this chartwise capacity. All of these partitions are available at one arm with the entire support family; if one formally wants different arms for each partition, choose distinct nearby p inside the same open sign chamber and the exact simultaneous realization theorem supports the identical family at every arm. This establishes a real convex capacity law for this natural common chart in every dimension m,k, but not the unrestricted partition family (which in particular can be much larger when m>k).

## 4. Exact reproducibility

The standalone check.js verifies the positive dependence, rank, strict quadratic gradient margins against ALL other parameter representatives, and literal support signs on every true point after the explicit common integer perturbation. Every omitted m-set has its signed maximal minors checked, so unsupported sets are also excluded from strict simplex support. Small full partition families are independently enumerated.

Grid banks (r=2,n=2; r=2,n=3; r=3,n=2) supply respectively 4, 9, 8 disjoint chosen simplex chambers. Their actual marked facet counts are 21, 132, 81, with 441, 5,280, 3,645 exact vertex support signs. Two grid banks are explicitly perturbed to genuine affine GP using integer coefficients D*old+[Vandermonde perturb], with D=10^10 or 10^11. Exact normal/augmented determinant counts 120 and 1,001 confirm GP; 108 and 416 simplex vertex signs verify every selected simplex persists as an empty arrangement chamber; the convex lifts have respectively 87 and 598 actual support sets, with 1,827 and 26,910 strict/equality scalar comparisons.

The nine generic parabola-tangent line arrangement is an affine transform of the moment chart for m=3. Use 78 distinct chosen parameters avoiding all lines. The literal bank has 243 vertices, 1,535 actual support incidences and all 84 distinct omitted triple types, 118,195 strict quadratic comparison identities, 373,005 actual vertex support signs. The partition union has exactly 36/280 equal-block partition types and 27 matchable triple types, as predicted for k=3. This independently exhibits the distinction between full support union and matchable union.

Balanced moment charts additionally give (d,m,k)=(12,3,4),(12,4,3),(10,5,2) with exactly 576,216,16 distinct partition types and 64,81,32 matchable block types. Every support/non-support and partition in these finite banks is checked. These are not numerical feasibility guesses.

Run node check.js > replay.json. The archived raw output may be split into ordered chunks; concatenate them to recover the exact complete JSON plus terminal newline. No external geometry or LP software needed.

## Scope and future direction

The exact bridge uses a common family of squared affine functions. It exhibits simultaneously all omitted m-sets as genuine support facets, makes the chart's worst needed arm count sharp, and solves the complete equal-block capacity for the moment-hyperplane specialization. It also creates a direct interface to strict/open regression depth and Tverberg simplices. These statements do not claim all arbitrary hyperplane arrangements have particular numbers of Tverberg partitions, nor prove unrestricted C6 polynomial suppression of independent set size, nor establish inscribability of the new actual convex stocks.
