# Only one axis needs precision, even for adversarial near-circle columns

For a finite list y put Δ(y) equal to its diameter divided by its minimum nonzero gap (one for a constant list). Write L=log₂(2N), J=1+log₂ Δ(y). The second coordinate list x may have **arbitrary real entries, without any precision assumption**.

**Theorem.** On N labelled points (x,y), for the whole family of separated tests

    P(x)+Q(y)<0,        deg P,deg Q ≤ D,

at every threshold 1≤k≤N there are strong nets of size

    O_D( (N/k) [1+log₂ L+log₂ J] ).                                         (1)

The coefficients are free per query. The same estimate holds for the algebraic branch tests described below, with constants depending only on the fixed format. In particular for axis-parallel ellipses and the polynomial tests, one may use the **smaller** of the two log spreads. A polynomial-band full logarithm at even one threshold forces both log spreads to be polynomially large (≥N^δ for some δ>0). Compare the two-axis representation in [73](../../../notes/73_bit_bounds_for_cylinder_and_ellipses.md) and the integrated polynomial-bit theorem [128](../../../notes/128_separated_polynomial_scales.md).

**Near-circle consequence.** Consider one column of [the tangent chart](../c1-tangent-localization/README.md), placed at arbitrary points sufficiently close to the original positions, one per original angular rank. In a frame centered at the column's nominal circle with first axis normal to it, denote actual axial, radial and angular coordinates by z,r,ψ, with t=tan(ψ/2) on the original short arc extended slightly. Any one of the following restrictions suffices for τ_k=O_D((m/k)log log(4N)) on m sites in that column, using the global chart population N:

* F(t,r)=0, z completely arbitrary;
* F(z,r)=0, no regularity of the assignments or of z versus angular rank.

Here F is any nonzero real polynomial of degree ≤D, chosen separately for each column; a bounded number of such pieces is allowed. In the first case require no full vertical fibre in t, or simply separate the at most D such t's as singletons. The second permits arbitrary vertical components. No transversality, smoothness, arithmetic height or lower bound on the perturbation amplitude is imposed. The first includes any bounded-degree rational radial profile with unconstrained axial displacements. The second includes nonlinear radial/axial relations with *both* coordinate histories arbitrarily oscillatory along the column.

Indeed the actual t have Δ=O(8^d) by the h_j and 3h_j digit bounds, since the common K cancels, after sufficiently small perturbations. Open ball powers in these two cases separate respectively as

    (z−a)² + r² − 2r(b cos ψ+c sin ψ) + e,
    [z²+r²−2az+e']/r − 2(b cos ψ+c sin ψ).

All functions are taken on their actual branches, with r>0. Thus (1) applies. By the localization lemma, if each column satisfies either restriction, then for all k≥C log(2N) the entire perturbed sample has τ_k=O_D((N/k)log log(4N)). This holds for **all** balls, including higher-order cancellations missed by first-order lifting. In particular a full-log shared-band transfer of [75](../../../notes/75_strips_and_four_dimensional_scales.md) is impossible under these hypotheses. This is not an exclusion for unrestricted two-coordinate noise.

## 1. Preparation with one bounded axis

Here are the precise inputs for the proof. After a bounded number of fixed list choices and a bounded number of query-specific monotone interval clips and reflections, each term is continuous and strictly monotone or constant. For each nonconstant term T, every segment from an endpoint o within a piece has increments obeying

    c λ^B ≤ |T(o±λh)−T(o)| / |T(o±h)−T(o)| ≤ C λ^b              (0<λ≤1),     (2)

with 0<b≤B and c,C>0 fixed. The chosen coordinate lists and all branch and clipping predicates have bounded semialgebraic format; include both reflections on each fixed list. Require log spread O(J) only on the prepared y lists.

For polynomials take the ordinary monotone pieces. The increment at h is comparable to max_{1≤l≤D}|T^(l)(o)|h^l/l! since the normalized increment on [0,1] has its sup at the endpoint and degree-D interpolation bounds each coefficient. This gives (2) with b=1,B=D.

For the algebraic extension take the independent branch functions from [uniform algebraic separation §§1–3](../c1-uniform-algebraic-separation/README.md): on each axis an ordered branch v(u) of a fixed bounded-degree algebraic curve, and functions given there by bounded-degree rational expressions with fixed possible poles, including the stated positive square-root option. The fixed curve and exceptional values can vary with the sample. The **analytic** parts of that result require no heights: cut by nearest real part a of the fixed exceptional values and by side, use s=|u−a| and either s or 1/s. The short-disk estimate there gives the same maximum-of-powers estimate as above; the long-interval estimate gives increments comparable to h(o+h)^(e−1), e in a fixed finite positive set, in the corresponding positive coordinate with start o. Taking the ratio at λh and h gives (2) with exponents min(1,e),max(1,e). This applies on either orientation **before** reflecting a list. Constants and the number of cuts depend only on the degree/format. We do not use the arithmetic-height step of that result.

To retain spread control under 1/s on the y axis, set aside the nearest distinct y value to each fixed center in its cell (including s=0 if present). On a remaining cell of original diameter at most D₀ and positive global gap σ, one has s_min≥σ/2 and s_max/s_min≤1+2D₀/σ. Thus

    Δ(1/s) ≤ Δ(y)(1+2Δ(y))²,

by taking pairwise differences. Excluded y values are constant slices. A vertical fibre on the unconstrained algebraic axis is handled by taking its other coordinate as a free variable; for the revolution example this means fixed z, variable r>0 and the same separated formula. If there are multiple branches, assign each label to one and apply the estimate separately with a fixed threshold fraction. This proves the claimed preparation, including for arbitrarily ill-conditioned coefficients.

## 2. Cost of one-sided groups

We recall the counting rule from [126 §1](../../../notes/126_tree_exclusive_packing.md), in its linear-order case. Suppose a query is covered by a constant number of pieces inside the query. Each piece uses a previously fixed group of labels; one label may belong to many groups, in total at most N times a factor A over all groups. Within each group a tested piece is a suffix in one coordinate, clipped below by a query constant if needed, with endpoint a bounded-format function of the other coordinate on a bounded-format domain. Empty, full and constant slices are allowed. The pieces have bounded exclusive alternation in order of that other coordinate: two suffixes are nested on each slice and change order only boundedly often by semialgebraic decomposition, including ties. A prefix works after reflection. In applying this rule one can use a larger piece than the portion being charged, provided the **whole piece is a subset of the original query**.

For completeness stratify original query sizes in [s,2s), s=k,2k,... . Choose maximal representatives with pairwise original intersection <δs for a sufficiently small fixed δ. Give each a group carrying a constant fraction of its hits. The exclusive-alternation packing bound [73, (2)](../../../notes/73_bit_bounds_for_cylinder_and_ellipses.md) gives O((N/s) A L^O(1)) representatives in total, since each group has ≤N labels. When δs<1 use disjointness directly. Each original trace has a constant-fraction intersection with some representative. One round of O(N/s) uniform draws supplies a local constant-threshold net inside a particular representative with probability ≥1/2 by the bounded VC dimension of the original tests. Taking O(1+log L+log(2A)) rounds and adding constant-size local nets on the remaining failed representatives costs O((N/s)(1+log L+log(2A))) in expectation. Sum over s. Ordinary rectangles with interval sides, including singleton-coordinate slices, have the same cost with A polynomial in L by [126 §2](../../../notes/126_tree_exclusive_packing.md). It therefore suffices to use A polynomial in L,J. We can assume J≤N, otherwise the usual VC bound already implies (1).

## 3. The central rectangle and the bounded axis

After the preparations write an increasing-in-both-coordinates membership condition P(x)+Q(y)<0, with P,Q strictly **decreasing** on the current coordinate intervals. Constant terms give rectangles. Clip the ranges to the finite sampled hull on each allowed interval. Keep only the feasible coordinate projections, including limit endpoints: if v and z are the right endpoints on the two axes and ρ=−P(v)−Q(z)>0, keep

    P(x)−P(v)≤ρ,       Q(y)−Q(z)≤ρ

on intervals [u,v], [w,z]. Empty or degenerate cases are immediate. These clips do not remove hits. By (2) the corner rectangle

    x≥v−δ₀(v−u),      y≥z−δ₀(z−w)

inside this domain is included, for a sufficiently small fixed δ₀>0. All other hits belong to an x or y fringe.

For y≤z−δ₀(z−w) use dyadic lengths U≤z−w<2U and ordinary grid cells of length δ₀ U/4 meeting the fringe interval [w,z−δ₀(z−w)]. Each such cell is wholly below z. Use a fixed group on that cell in which the test requires x in its interval and y≥w plus the monotone test, a suffix in y. At most O(1) cells suffice per query. If the interval contains fewer than two distinct sampled y values, use a rectangle on a constant slice instead; otherwise the number of U choices is O(J) since z−w is at least the minimum gap and at most the list diameter. The grids use the same origin for all queries. Each label occurs in O(J) groups.

## 4. The unbounded axis: a width run with no dependence on absolute precision

It remains to cover hits in [u,v−δ₀(v−u)] on the x axis. In a balanced binary rank tree on x (ties kept in a fixed order), take the first node where the labels in this interval meet both children. If at most one label is present, set it aside by a singleton group. The left child lies entirely at x≤v; use the one-sided group on that child with x≥u and y in its allowed interval. The right child has minimum o in [u,v−δ₀(v−u)] since both children meet that interval. All possible children are fixed groups with total size O(NL). On the right child handle x=o by a rectangle and write

    R=v−o,       h=x−o>0,        h≤(1−δ₀)R,
    S(h)=P(o)−P(o+h),           H(y)=P(o)+Q(y).

We want S(h)>H(y). The part H≤0 gives a rectangle. On positive H, set aside the **smallest positive value** of H on the allowed sampled y list, a single y slice. If none remain we are done. Write H_min,H_max for the remaining positive extrema. Then

    H_max/H_min ≤ 1 + c^−1 Δ(y_prepared)^B = 2^O(J).                          (3)

Indeed start at the discarded y with value H₀, and compare increments to the nearest remaining y and the farthest. Their lengths have ratio ≥1/Δ; use the lower estimate in (2), then add H₀. No dependence on H₀ or on how close a zero of H lies to a label is needed.

For the remaining positive y list, S(h)>H_max is a rectangle after clipping x to its fringe. S(h)<H_min gives no hits. The h still relevant, H_min≤S(h)≤H_max, have ratio at most 2^O(J) between largest and smallest by the upper estimate in (2) and (3). This is the key distinction between arbitrary absolute precision and the **length** of the needed log window.

For each possible right child form fixed bins on h=x−o. For h<R/2 use all dyadic bins [2^j,2^(j+1)) meeting the relevant h there. These constitute, filling any empty gaps, a single consecutive run of O(J) bins. The upper end of that run is ≤R. Use **one group for the entire run**: enumerate in advance all starts and lengths up to C₁J for a sufficiently large fixed C₁, omitting groups empty of labels. Each positive h lies in O(J²) such runs regardless of the magnitudes of the integer starts. For R/2≤h≤(1−δ₀)R use O(1) ordinary bins of length δ₀ U/4 at scale U≤R<2U meeting this interval. Each lies below R. Only O(1) scales U can apply to any given h>0 because h is comparable with U; retain only cells meeting the possible relative band [U/2,2U]. In all these groups x≤v throughout, so x≥u together with P(x)+Q(y)<0 on the allowed y interval is a genuine suffix in x. We need not impose the upper fringe cutoff or the H and S classifications in the actual group test.

The total label multiplicity is O(LJ²+J), and each query has only a bounded number of pieces. Applying §2 proves (1). Exchanging the axes gives the symmetric version when both are eligible. All arguments allow arbitrary finite multiplicities.
