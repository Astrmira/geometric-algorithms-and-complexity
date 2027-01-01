# A4/A5 — sharp affine-stratified cofacial measure rigidity and realizable diffuse limits

This supplement extends A4-critical-gap-hyperplane-null-limit-rigidity in two ways: an exact sharp carrier-dimension law for arbitrary full-dimensional weakly cofacial measures, including measures charging hyperplanes, and actual single-source LP near-maximizer sequences realizing the full hyperplane-null carrier bound in every dimension d≥2r. The finite moment incidence table and exact LP value remain the prior R15M theorem; the new realization freedom is a product of arbitrary additional coordinates in the fractional support weak limit, not an altered fixed-K gap record.

## 1. Stratified measure theorem

Let μ be a compactly supported probability measure in R^d, with support S affinely spanning R^d. Suppose every nonempty subset of at most r points of S lies together on some proper supporting hyperplane of conv S, where r≥1 (equivalently use r-tuples allowing repetitions). Necessarily r≤d (otherwise choose d+1 affinely independent support points). No hyperplane-null assumption on μ is made.

Then μ is carried by a countable union of Lipschitz images of compact sets of dimension at most d−r. This is sharp in general for every d≥r. More finely, the measure admits a countable decomposition into positive measures supported on affine flats A of dimension f=d−c and hyperplane-null **relative to A**, such that the carrier dimension bound for each component is

    f                                         if c≥r;
    f−2(r−c)+1 = d−2r+c+1                    if c<r and f≥2(r−c).

A component of the latter kind is impossible if f<2(r−c). Equivalently the bound for codimensions c<r increases by one per codimension from the hyperplane-null full-dimensional case, until reaching d−r at c=r−1. These component statements and the maximum carrier dimension are sharp for the abstract weak cofacial measure class, as established below. The upper carrier statement does not bound the dimension of the whole closed support if it contains a null exceptional subset.

In the critical dimension d=2r, an arbitrary full-dimensional cofacial measure has a carrier of dimension at most r, while the hyperplane-null component, if present, still has a carrier that is a countable union of Lipschitz curves. By the weak-limit lemma in the previous packet, any full-affine-span compact weak limit of fixed-integer-optimum r+1 near-max LP fractional support measures satisfies this theorem, without assuming it hyperplane-null. A weak limit collapsed into a proper ambient affine subspace is not automatically required to satisfy the intrinsic cofacial assumption there; the supporting hyperplanes of the ambient limit could contain its entire affine span. Thus no intrinsic statement for such collapsed limits is imposed here.

## 2. Countable affine component decomposition

First extract all atoms of μ, which are countable, and then proceed through dimensions f=1,2,...,d. At the start of step f, the remaining positive measure gives mass zero to every proper affine flat of dimension <f. Take all affine f-flats having positive remaining mass. Two distinct f-flats intersect either in a lower-dimensional flat or not at all, so their mass sets are pairwise disjoint up to null subsets of the remaining measure. A family of pairwise disjoint-mod-null positive measurable sets in a finite measure space is countable: for each lower mass threshold 1/j, every finite subfamily has at most j times the total mass members. Therefore the family can be listed and its union removed. Each normalized restriction to such a flat is hyperplane-null relative to that flat, since all its proper affine hyperplanes are lower-dimensional and had zero remaining mass. Overlapping flat sets may be made disjoint in the enumeration by removing earlier null intersections; this changes no component measure. The remaining measure at the next step gives zero to every affine flat of dimension ≤f, by construction. At f=d the whole remaining measure, if nonzero, is hyperplane-null in the ambient space. This yields the promised countable decomposition, including the normalized atoms (zero-dimensional components).

Each component support is contained in S∩A, and for f≥1 relative hyperplane-nullity implies that it affinely spans A.

## 3. Anchor reduction of the cofacial requirement

Fix a component ν of codimension c=d−f. If c≥r its own affine dimension f≤d−r already gives the required bound (a countable cover of A by compact affine parameter cubes suffices).

If c<r, choose c anchor points from the global support S, one at a time outside the affine span of A and previous anchors. This is possible because aff S=R^d; their union with A affinely spans R^d, increasing its affine dimension by one at every step. Fix these anchors. For any q=r−c points in supp ν⊂S∩A, the q points together with all c anchors lie on some proper supporting hyperplane H of conv S, by the assumed r-wise property. Such H cannot contain A: containing A and all anchors would make H contain R^d. Thus H∩A is a genuine proper affine hyperplane of A supporting the convex hull of supp ν and containing the q points. We have obtained the weak q-cofacial property in A.

The previous A4-critical-gap-hyperplane-null-limit-rigidity theorem applies with q in place of r and dimension f. It gives impossibility when f<2q; otherwise the normalized component is carried by a countable family of Lipschitz images of compact sets of dimension

    f−2q+1 = 2d−2r−f+1 = d−2r+c+1 ≤ d−r,

where the last inequality uses c≤r−1. The countable union over the affine components proves the global statement. There is no unproved assumption that the restricted component shares the full ambient normal cones: the required proper intrinsic supporting hyperplane is obtained directly from the anchor argument.

## 4. Exact sharpness for the cofacial measure class

### Hyperplane-null diffuse sharpness in all allowed dimensions

For every q≥1 and f≥2q, put z=f−2q. The support

    { (t,t²,...,t^(2q), y) : 0≤t≤1, y∈[0,1]^z }

with the product of continuous uniform t and z-dimensional Lebesgue box measure is a full-affine-span, hyperplane-null probability in R^f. For any q support points, take the nonnegative polynomial ∏(t−a_i)² with their time parameters as roots (retaining multiplicities when parameters repeat). Its affine expression in the moment coordinates defines a proper supporting hyperplane containing those points, independent of y. The supporting contact may include entire product fibers, which is allowed in the weak cofacial theorem. For hyperplane-nullity, a nonzero affine functional involving any y variable vanishes on a conditional Lebesgue-null box slice; if it involves no y variables, its nonzero polynomial in t has finitely many zeros. Full affine span follows from independence of the monomials and the free box coordinates.

This measure lives on a compact bi-Lipschitz parametrized product of an interval and a z-box: the first coordinate recovers t and the last coordinates recover y, and the polynomial map is Lipschitz on the interval. Its measure cannot be carried on sets of Hausdorff dimension below z+1=f−2q+1 because it is the bi-Lipschitz pushforward of ordinary (z+1)-dimensional uniform measure. Thus the preceding hyperplane-null bound is genuinely sharp in **every** permitted f, not only the critical moment-curve case. This uses the weak, rather than strict-neighborly, contact notion; a cylinder over the moment curve is not a strictly neighborly manifold in the usual sense.

### Sharpness in each possible affine stratum

Given ambient d≥r and c<r with f=d−c≥2(r−c), take the above hyperplane-null q=r−c model in an f-flat A. Add c outside anchor points whose affine directions relative to A are independent, so the total support spans R^d. Give the base measure positive mass and each anchor positive atomic mass. Any r points chosen from the support either include fewer than all c anchors, in which case a supporting hyperplane can contain the entire A together with those included anchors while all omitted anchors lie strictly on the same side (use the independent quotient directions); or contain all c anchors and at most q base points. In the latter case extend a supporting hyperplane in A containing the latter points to an affine hyperplane through the c anchors. Such extension exists because the anchor directions are independent modulo A, and it still supports the total convex hull (all anchors lie on it).

For q fewer base points than the required q, extend the list within the infinite base support. If c=0 this is just the base model. Thus the global measure is r-cofacial and attains the exact claimed bound f−2q+1 on its positive-mass relative hyperplane-null f-component. No claim is made that these arbitrary stratum-sharp configurations can all be attained as weak limits of actual near-max LP supports at critical ambient dimension.

If c≥r, take any uniform f-ball probability in A (a point mass for f=0), and add c independent outside atomic anchors. Every r-tuple containing some base points or fewer than c anchors lies in a common hyperplane containing A and its selected anchors as above. The only other case is c=r and selecting all anchors with no base points; a quotient hyperplane through all those anchors strictly separates the base A. These are genuine r-cofacial full-dimensional measures attaining the trivial component dimension f. In particular at c=r the maximum f=d−r is attained.

There is also a fully nonatomic sharp example for the global d−r bound when d>r: in a d-simplex take a (d−r)-face F and all r segments from one fixed vertex of F to the r outside vertices; distribute positive volume mass on F and positive continuous length mass on each segment. Any r points including a point of F use at most (d−r+1)+(r−1)=d simplex labels in their convex representations. If none lies in F, they use at most r outside labels and the common anchor, again at most d because d>r. Thus every tuple is cofacial, while positive (d−r)-volume on F attains the global bound. If d=r, the simplex vertex measure supplies dimension zero sharpness.

## 5. Realizing the diffuse product limits by actual shared-site LP stocks

The preceding diffuse model for f=d,q=r is not merely an abstract cofacial support: it occurs as a compact hyperplane-null weak limit of actual fixed-K near-max LP fractional measures, in both Euclidean and hyperbolic geometry. Here is a flexible extension of the already known rational moment construction R15M (main chapter 15, theorem moment).

Fix r and N≥2r. Choose any distinct rational times t₁,...,t_N in [0,1], and any bounded rational auxiliary vectors y_i∈[0,1]^c, c=d−2r. Let C=(4,1,...,1,0,...,0) in R^d, with 2r leading entries and c trailing zeros. For sufficiently small positive rational δ and η define inverse core points and actual core sites by

    b_i = C + ((δ t_i)^1,...,(δ t_i)^(2r), η y_i),
    u_i=b_i/||b_i||².

For every nonempty subset I of core labels of size q≤r write the monic polynomial

    P_I(t)=∏_{i∈I}(t−t_i)²=Σ_{ℓ=0}^{2q} a_ℓ t^ℓ.

Choose any rational 0<τ_I<min_{j∉I} P_I(t_j), possible by distinct times and N>r. Form the target normal

    (v_I)_ℓ=a_ℓ δ^(2q−ℓ) for 1≤ℓ≤2q,
    all later coordinates zero,
    B_I=C·v_I−δ^(2q)(a₀−τ_I),
    T_I=v_I/(2B_I).

As δ→0, v_I→e_(2q) and B_I→1, so T_I tends to e_(2q)/2 (the same layer limit as R15M); as δ,η→0, u_i tends to C/||C||². All non-core-to-target signs agree strictly with the prior table by continuity: all cores cover cores, target-to-core fails, within-layer targets mutually serve and between distinct layers fail. Core-to-target signs are exact, not deduced by continuity:

    2 b_j·T_I−1 = δ^(2q)(P_I(t_j)−τ_I)/B_I.

The trailing auxiliary coordinates disappear from this identity because every target normal has zeros there. Hence this row sign is positive iff j∉I. Choose δ,η simultaneously sufficiently small for the finite strict comparisons; rational choices suffice. Distinct core vectors follow from distinct times; distinct targets either have different traces or different layers, and cores and targets are distinct by the strict comparison patterns. This is precisely the old R15M whole geometric incidence table with arbitrary rational core parameters and optional trailing coordinates. Every site is a real candidate and row.

For clarity the exact costs are unchanged: a cover must choose at least one core, and a selection of a∈{1,...,r} cores needs an additional target from every layer q=a,...,r, so K₀≥r+1. Conversely r+1 cores cover all rows. Let k=N−r+1. Giving every core and a single layer-r target weight 1/k is fractionally feasible and costs W=(N+1)/k. For r≥2 dual mass one distributed uniformly on layer r rows and r/k uniformly on layer r−1 rows is feasible (core column loads exactly one, target column loads at most one because N≥2r) and has the same cost. For r=1 distribute dual mass one uniformly over layer1 and 1/k on one core row. Thus all costs are exact, as in the prior construction. The improvement here is flexibility in the geometric fractional support, not a new LP bound.

Now take a growing grid of pairs (t_i,y_i) in [0,1]×[0,1]^c whose uniform empirical measures converge to the product uniform probability, with rational distinct times t_i. For instance repeat a regular time grid once per auxiliary grid point and give its repetitions mutually distinct rational jitters smaller than the time mesh squared; keep all coordinates bounded and inside the interval. Choose δ_N,η_N sufficiently small for each finite incidence table above. In the inverted support normalization, subtract C and divide the first 2r coordinates by δ_N^ℓ respectively and the last c by η_N. This is an invertible affine map. The inverse points of the actual core sites become *exactly*

    (t_i,t_i²,...,t_i^(2r),y_i).

The displayed optimal fractional solution puts total normalized weight N/(N+1) uniformly on those cores and only 1/(N+1) on one actual layer-r target. The latter inverse point may run far after affine normalization, but its mass tends to zero; testing any bounded continuous function shows it makes a vanishing difference. Thus the normalized inverted fractional support measures converge weakly to the compact product moment×box measure from §4 (with f=d,q=r). This is hyperplane-null, full-dimensional and has exact carrier dimension d−2r+1. Meanwhile K₀=r+1 and W=(N+1)/(N−r+1)→1. Hence the carrier-dimension bound for diffuse actual near-max LP limits is sharp for every d≥2r, including the critical d=2r case.

Hyperbolic transfer: for each finite stock choose a sufficiently small common rational scale σ so every Euclidean comparison sign is retained in the Poincaré ball, by the exact comparison 2u·t−||u||²>σ²||u||²||t||². Inversion of scaled points introduces only the common factor 1/σ; absorb its inverse in the same affine normalization. All LP support weights and limits are therefore unchanged. This does not assert arbitrary prescribed weak cofacial measures arise as LP limits, nor sharpness of every stratum bound among such limits.

## 6. Independent controls

The companion verifier reproduces finite exact moment tables with variable rational times and nonzero independent trailing coordinates in dimensions 3 through 9; it verifies all actual Euclidean and scaled hyperbolic comparisons, distinct sites, primal and dual row/column loads, exact affine normalization of the inverted cores, and the normalized core mass N/(N+1). It also checks the elementary abstract anchor/facet combinatorics in the sharp lower examples. The measure decomposition and anchor upper proof are independent analytic statements. Attribution to R15M is explicit throughout; the added coordinate flexibility and weak-limit carrier sharpness are the new geometry.
