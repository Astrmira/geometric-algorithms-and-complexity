# Box-proxy crowding inverse in ordinary three-dimensional sphere nets

This strengthens the earlier concentric radial mass-cliff necessity: the hard trace must fail sparse *auxiliary, independently located, anisotropic* blocks as well. It does not construct a hard short-coordinate stock or prove the unrestricted all-threshold C1–C3 conjecture.

## 1. Setup and uniform theorem

Let P be an N-label stock and F a query family on these labels whose true trace-pattern count on every n-label substock is at most C(1+n)^v, for fixed C,v. Ordinary Euclidean balls in three dimensions have this property, including a family of arbitrary real radii and centers. The data may have repeated coordinates or labels at the same location. We retain the true physical query memberships; auxiliary blocks never replace them.

We are given J maps φ_l from the labeled stock to R^d, d fixed. They need not be injective, affine, close to one another, or known to the query family. For coordinate j of chart l, write Δ_lj for its largest minus smallest observed coordinate, γ_lj for its minimum positive gap between distinct observed coordinates (set γ_lj=1 when all coordinates coincide), and
  L = 1+max_{l,j} ln(2+Δ_lj/γ_lj).
Each L is finite. For integer/rational coordinates with signed numerator and positive denominator of at most B bits, L=O(1+B) in fixed dimension; a min positive difference is ≥2^(−2B) and spread ≤2^(B+1). No ball parameters enter this bound.

Fix an integer 1≤h≤N, H≥1 and 0<η≤1. Retain any original true row I if there exists a chart and an axis-parallel closed box W in that chart (allow zero halfwidths) such that
  |I∩φ_l^(−1)(W)|≥h,
  |φ_l^(−1)((1+η)W)|≤Hh.
Dilation scales each halfwidth about the box center. Then a single primal physical hitting set hits every such original I with size

       O_{d,C,v}((N/h) ln(2 J H L / η)).                         (1)

Both h and H may vary with N. No bound on the size or shape of the original I is needed, and neither auxiliary W nor its dilation has to be an original query. Continuous aspect ratios, arbitrary offsets, arbitrary sparse clusters and repeated coordinate values are permitted. The theorem is about the actual physical stock, not occupancies of a proxy drawing.

## 2. Precision logarithm, not coordinate spread

For each eligible I choose h true hit labels S in its issuing W. Their coordinatewise tight bounding box W' lies in W, hence every coordinate interval of its (1+η) dilation is contained in the corresponding dilated W interval (if both are singleton, this remains exact). Thus it suffices to use these tight boxes. The finite selection only aids proof; all possible marked subsets may qualify.

Work chartwise. In coordinate j let c_j be the midpoint of the tight interval, r_j its halfwidth. Set base a0_j=γ_lj/16. If r_j>0, it lies between γ_lj/2 and Δ_lj/2. Round it upwards to the first length a_j=a0_j(1+η/16)^t with nonnegative integer t and a_j≥r_j. If r_j=0 set a_j=a0_j. There are at most O(η^(−1)L) length choices in each coordinate, including the all-equal coordinate. For a fixed vector a=(a_1,...,a_d), snap coordinate c_j downward to a grid point z_j of step g_j=η a_j/16. Store the block U centered at z with halfwidth a_j(1+η/8).

Every true mark in S lies in U, since its coordinate is at distance ≤r_j+g_j≤a_j(1+η/8) from z_j. For r_j>0 any coordinate in U has distance from c_j at most
  a_j(1+3η/16) ≤ r_j(1+η/16)(1+3η/16) ≤ r_j(1+η).
For r_j=0, c_j is a physical coordinate value and the entire interval U lies within <γ_lj of c_j, hence any physical label in U has coordinate exactly c_j. This is a statement about labels: the perturbed interval itself need not be contained in a zero-width geometric dilation. Therefore
  S ⊆ φ_l^−1(U) ⊆ φ_l^−1((1+η)W') ⊆ φ_l^−1((1+η)W).
In particular this snapped *physical* footprint has size between h and Hh.

For each length vector, a fixed physical label belongs to at most O_d(η^(−d)) snapped blocks: in each coordinate grid centers that can contain its coordinate lie in an interval of length 2a_j(1+η/8), independently of a_j and grid offset. Across all charts and shapes there are at most O_d(J(L/η)^d η^(−d)) names per label. Counting incidences of blocks of size at least h gives a finite catalog of at most
  M ≤ O_d((N/h) J L^d η^(−2d)).
There is no dependency on an ambient number of coordinate grid cells. In particular using all dyadic/relative aspect scales causes only a log log(spread/gap) term after the next step, not a multiplicative factor log(spread/gap).

## 3. Hit true rows inside physical blocks

One Bernoulli sample with p=min(1,u/h), u=A ln(2 J H L/η), is sufficient with local repairs. If p=1 choose all P, satisfying (1). Otherwise its expected size is Nu/h. A catalog block X has |X|=w∈[h,Hh]. Except with probability e^(−Ω(u)), its sample size m lies in [uw/(2h),2uw/h], and each conditional sample of given size is uniform on the physical block. The restricted original true ranges have VC trace bound C(1+n)^v on every n labels in X because they are still the original range predicates, not the auxiliary boxes' predicates. At relative threshold ε=h/w their double-sampling missed-heavy-range probability is ≤C'(1+m)^v e^(−a ε m) for εm above an absolute constant: ghost sampling gives at least εm/2 true hits and a random split omits all of them with probability ≤2^(−εm/2). Couple repeated independent draws to a uniform distinct m-subset by extending its distinct labels if necessary. Therefore the probability some original row having ≥h marks in X was missed is at most C''(1+Hu)^v exp(−a' u), uniform in H in the tail exponent.

For each failed block add a generic relative VC hitting set of size O_{C,v}(H ln(2H)) on that physical block at relative threshold h/w≥1/H. Every eligible original row has h actual hits in a snapped catalog block. A repaired or originally guarded block certifies a true hit of every such I. The summed expected repair budget is at most M O(H ln(2H))(1+Hu)^v exp(−a' u) = O_{d,C,v}(N/h) for sufficiently large dimension/VC-only A. This follows by absorbing all fixed positive powers of J,H,L,1/η and the polynomial in u in the negative exponential. A realization of combined sample and repairs has size at most its expected budget. This proves (1), including nonuniform sparse charts and arbitrary tie signs of the original range family.

## 4. A stronger necessary condition for full-log C1/C2 families

Suppose the original Euclidean ball family F on N labels, at actual threshold k and R=N/k→∞, has hitting number ≥cR ln R. Allow a stock-dependent finite collection of J different 3D charts with J L=R^{o(1)}. This includes any fixed number or subpolynomial bank of rational affine charts of polylog bit complexity, if N≤R^O(1) as in the C1 polynomial threshold window and C2 k=Θ(log R) regime. Fix any 0<α≤1 and put h=ceil(α k). Choose a sufficiently small fixed δ(c,α)>0. Use H=R^δ and η=R^(−δ). By (1) all original balls admitting even ONE auxiliary box with h genuine hits and at most Hh physical labels in its expanded footprint can be hit by ≤(c/4)R lnR labels, for sufficiently large R. Indeed N/h≤R/α, log(JL)=o(log R), and log(H/η)=2δ logR.

After removing all hit rows, the unhit bank still costs ≥3cR lnR/4 and satisfies **for every retained ball B, every h-subset S of its actual hits, every chart l**,

    |φ_l^−1((1+R^(−δ)) bbox(φ_l(S)))| > R^δ h.                  (2)

This is a simultaneous all-mark-subsets condition. It refers to the actual geometry, not a generic probabilistic approximate neighborhood. The h-subset itself produces the proxy box, so locality at arbitrary scale and extremely flat anisotropy are included. If also removing the >Ak mass band by generic VC nets, one may enforce k≤|B∩P|≤Ak at cost ≤cR lnR/4. For such bounded true rows, almost the entire enlarged box population in (2) consists of **false positives of the original sphere**: at least R^δ h−Ak. Unlike a concentric outer mass jump, these false positives must persist even around every rich subset of the row, regardless of its relative position.

Do not infer a condition for arbitrary rotations from a finite chart bank unless an additional margin bound justifies replacing one rotation by another. Short data coordinates alone do not enforce a common box aspect. General C2 remains open, but a proposed short-coordinate construction can now fail because one small-rich subset somewhere in the row can be captured by a sparse, highly anisotropic auxiliary neighborhood.

## 5. Necessary, not sufficient

Take T disjoint well-separated copies of a unit-ball gadget. In each choose k distinct rational sphere directions with each coordinate projection distinct (or generic relative to any specified finite rational chart bank) and place the true sites just inside the sphere at radius 1−ε. For each add M distinct near-misses along the same direction with radii 1+lε, l=1..M. The original balls contain exactly k labels each and are disjoint as physical traces. At any fixed 2≤h≤k and η>0, choose ε sufficiently small compared with η times the minimum positive spacing of true directions in each chart. Then every h-subset has positive interval widths in all chart coordinates, and its enlarged bounding box contains all M near-misses of each included mark. The exact real containment follows by convergence and the strictly positive enlargement slack of the bounding box endpoints; for rational data and finite charts choose a rational ε satisfying the finitely many inequalities. Every original ball also has the specified concentric radial jump when Mε<η. Thus the family satisfies all these box and radial crowding tests with factor H<M+1.

Nevertheless its transversal is exactly T, whereas N/k=T(M+1). Even a pronounced physical outer cliff and every-box crowded-mark property do not impose a large hitting number. The geometric burden lies in organizing many overlapping true traces without giving all their transversals cheap shared witnesses. This example is not a lower construction for C1, C2 or C3.


## 6. Independent physical replay

Run node check.js. Integer/rational original 3D sites and true physical ball tests are exact after a common scaling. The reference constructs actual sparse auxiliary blocks from three charts, including a nonorthogonal coordinate transform; a float logarithm only guesses a length index, which is corrected and checked on both sides by exact BigInt comparisons. The padding and grid positions then use exact integers. On 16 deliberately varied stocks, 114 actual true ball rows, there are 1,727 marked-box controls, 166,716 coordinate-label positions checked, 302 zero-width cases and 77 deliberately elongated positive-width aspect ratios above 10^6. Of these, 1,716 satisfy the reduced-stock mass cap. For the first nine stocks the block catalog has 1,017 distinct eligible blocks in 951 shape groups, and per-shape individual-label multiplicity never exceeds three. A separate exact negative stock with four disjoint true rows, seven real hits each, nine near-misses per mark, has N=280 and R=40; all 1,440 possible h-subset bounding boxes for h=2..7 in the three charts have expanded mass ≥10h (1,209,600 actual coordinate-label positions), and each actual ball has radial growth ten. The true family transversal remains exactly four. These finite controls validate the geometric and negative-proof interfaces, not a numerical certification of the probabilistic asymptotic upper bound.
