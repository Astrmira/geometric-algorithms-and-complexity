# C6: Affine-plane multi-band palettes, a three-band positive atom and a quantified scale obstruction

This investigates a genuinely different local palette architecture from the two-band crossed row/column construction. Label the q² local vertices by the classical affine plane F_q². Its q+1 parallel direction classes each partition the labels into q disjoint q-point lines. Seek a single quadratic partner-time palette (arbitrary fixed real distinct abscissae X_b) such that in a given positive time band each pair of labels on any line in the corresponding class is a strict lower-hull edge at some time of that band. All pairs in a class need not be exposed simultaneously. Different direction classes occupy different bands.

The following new rigorous results concern the time-band geometry, not actual original facet-independence closure.

## 1. Why this would be a genuinely new scale mechanism

Suppose such a palette realizes all q+1 classes in distinct dyadic time buckets. For any local subset S of s≥2q labels, the union of exposed pair graphs in each class contains a disjoint union of cliques on the selected labels of each line. An assignment of at least one mandatory endpoint to every exposed selected edge within that class must cover the entire disjoint union, so at least
    Σ_lines max(0,|S∩line|−1) ≥ s−q
of its selected labels must receive that band's scale. Counting over the q+1 distinct scale buckets, any such assignment gives an average mandatory scale load at least (q+1)(s−q)/s≥(q+1)/2. This would bypass the bounded-per-label scale-residue obstruction of the preceding crossed-family theorem. It is only a local resource, not by itself a solution of global mutual activation across macro groups.

## 2. A real three-direction, three-distinct-scale positive atom

For q=2 list labels 0,1,2,3 in abscissa order X=0,1,2,3. In an auxiliary real time t take
    H_0(t)=H_3(t)=0,
    H_1(t)=3−14t²,
    H_2(t)=15+20t−17t².
Set the actual positive time d=(8/11)(t+5/2), an invertible affine time change preserving quadratic profiles. The three parallel classes of F_2², with the natural grid labeling, are the following perfect matchings:
- {01,23}, both strict lower edges at t=−2, d=4/11 in [1/4,1/2);
- {02,13}, respectively at t=−10/11 and t=−1/2, d=140/121 and 16/11 in [1,2);
- {03,12}, respectively at t=2/5 and t=13/5, d=116/55 and 204/55 in [2,4).

Every listed chord residual has strictly positive sign at both other labels, verified by the standalone integer checker. Thus three pair partitions in three distinct dyadic scales are actually possible, beyond the fixed two-band crossed construction. This small atom does not prove a scalable affine-plane construction.

## 3. At most one non-interleaved parallel class in any fixed abscissa order

For a partition of the labels into blocks, associate to each block its closed abscissa span interval. Call a class interleaved if its block-interval overlap graph is connected; since all X are distinct, overlapping different block intervals meet in an interval of positive length. A disconnected overlap graph is equivalent to existence of a nontrivial prefix of the total abscissa order that is a union of whole blocks: cut in the gap between interval components for one direction, and observe no block can cross the cut for the converse.

In the affine plane, every line of one parallel class meets every line of any other class in one point. A nonempty union of lines in one class cannot be contained in a proper union of lines of another class: take any included first-class line and any omitted second-class line and use their unique intersection. Distinct prefixes of one fixed order are nested. Therefore at most one parallel class can have a nontrivial prefix union of whole lines. At least q of the q+1 classes are interleaved. This is true even for arbitrary label permutations, no standard coordinate ordering assumption. More generally it applies to any system of partitions whose blocks meet across different partitions.

## 4. Quantitative approximate collapse of an interleaved complete-pair class

Normalize the fixed real abscissae to [0,1]; write δ=min positive gap (so 0<δ≤1) and N the number of labels. Consider a reference height vector h with h=0 at the two extremal abscissae. Suppose for every pair of labels in the same block of an interleaved partition, there exists a height vector h' (depending on that pair) within sup-norm e of h such that this pair is a weak lower-support pair for h'. We claim
    ||h||_∞ ≤ 32 N e / δ².

Proof. For a pair with abscissae X_a<X_b let ℓ_ab be the line through its reference heights. Extrapolation from its two endpoints to any X∈[0,1] has affine coefficient absolute sum at most 1+2/δ; hence replacing the two heights by their reference values and also replacing the compared height incurs an error at most e(2+2/δ)≤4e/δ. Thus every designated pair satisfies the approximate reference support inequalities
    h_c ≥ ℓ_ab(X_c)−r,   r=4e/δ.

For a block B, take its two extreme labels and their reference line ℓ_B. Every block label has h_c≥ℓ_B(X_c)−r. For an interior block label c, apply the approximate support inequality for the pair consisting of the leftmost block label and c, evaluated at the rightmost block label. Solving this linear extrapolation inequality for h_c shows h_c≤ℓ_B(X_c)+r. Blocks of two labels need no interior estimate. All labels of B are therefore within r of ℓ_B.

For overlapping blocks B,C, at both endpoints of I_C we have ℓ_B≤ℓ_C+r, and hence on the whole interval I_C by affine interpolation. Symmetrically ℓ_C≤ℓ_B+r on I_B. On their positive intersection the two lines differ by at most r. Its length is at least δ (its distinct endpoints are labels). Thus their slope difference is at most 2r/δ and their absolute difference anywhere in [0,1] is at most r+2r/δ≤3r/δ. Connectedness of the block interval graph implies that any two block lines are within 3Nr/δ on [0,1] by a path of fewer than N overlap edges. All labels are within 4Nr/δ of a single reference block line. At the two global extremal abscissae their heights are zero, so that line itself has absolute value at most 4Nr/δ throughout [0,1]. Combining these two errors gives ||h||∞≤8Nr/δ=32Ne/δ². This argument includes exact collapse when e=0.

## 5. Three truly separated interleaved bands are impossible at bounded abscissa spread

**Theorem.** Suppose three interleaved complete-pair partition classes are activated in three positive bands [a_i,C a_i], i=1,2,3, with 0<a_1<a_2<a_3 and common C≥1. Let
    ε=max(C a_1/a_2, a_2/a_3).
For an actual quadratic height palette on N distinct normalized abscissae with min gap δ, if ε≤1, necessarily
    ε ≥ δ⁴/[2048(C+1)N²].
This is a quantitative theorem about the relative scales, not just a limiting nondegeneracy assertion.

Proof. Scale time by a_2, so the middle band is in [1,C]. Subtract from the entire height profile the time-dependent affine function in X giving the two extremal heights. This is a quadratic coefficient-wise gauge transformation preserving every support incidence and making all three coefficient vectors zero at both extrema. If all residual coefficients were zero, no pair could have strict support when N≥3. Normalize the largest absolute coefficient to one. Denote the residual height vector at time t by
    h(t)=A t²+B t+C0,
where ||A||∞,||B||∞,||C0||∞≤1 and their maximum is one.

For each pair of the first interleaved class its support time lies in (0,ε]. Its height vector is within 2ε of C0. Section 4 gives ||C0||∞≤64Nε/δ². For the third interleaved class every support time t≥1/ε. Divide its height vector by t²>0, preserving lower support. It is within 2ε of A, so ||A||∞≤64Nε/δ².

For each middle-class pair, t∈[1,C]. Divide by t>0. The resulting h(t)/t is within (C+1)64Nε/δ² of B. Section 4 now gives
    ||B||∞ ≤ 2048(C+1)N²ε/δ⁴.
This last bound also dominates the bounds on A,C0. Since at least one coefficient has absolute value one, the claimed lower bound on ε follows.

Corollary for affine planes with many positive dyadic bands. Suppose all q+1 direction classes each get a distinct positive dyadic bucket [2^j,2^(j+1)) as a time band, potentially with arbitrary distinct integer indices and arbitrary ordering of the classes. By Section 3 at least q classes are interleaved. For q≥3 take their first, middle, and last band in increasing exponent order. The minimum of the two exponent gaps is at least h=floor((q−1)/2). Apply the theorem with C=2 and ε≤2^(1−h) (when h≥1). Necessarily
    δ⁴ ≤ 12288 N² 2^(−h),
or δ ≤ 12288^(1/4) N^(1/2) 2^(−h/4).
For N=q² this forces exponentially small normalized abscissa gaps as q grows; in particular this complete affine-plane multiband palette is impossible for any fixed polynomial abscissa spread bound 1/δ≤N^D and sufficiently large q. This does NOT rule out exponentially degenerating abscissae or other architectures. The q=2 witness is not affected.

As an immediate limiting form, for any fixed X bank with three interleaved classes, one cannot realize their complete pair classes in three bands with bounded within-band ratio and both successive scale ratios tending to infinity. The result also applies to three bands on the same negative-time side by reflection.

## 6. A distinct conjectural forward direction

**Affine-plane quadratic band-transfer conjecture (unproved, broad).** There exist arbitrarily large prime powers q admitting an actual local quadratic partner palette on q² distinct real abscissae, with the q+1 classical affine-plane parallel classes exposed pairwise in q+1 distinct positive dyadic time buckets, even allowing exponentially degenerating abscissae and extremely disparate coefficient scales. Different bands need not use uniformly conditioned coordinates. This would encode a two-dimensional finite-field incidence geometry into a single real quadratic normal trajectory, defeating any bounded mandatory-scale model by Section 1. It is much stronger than a few additional pair exposures or a fixed finite test. The theorem above provides a real geometric obstacle (exponential abscissa clustering is necessary) and forces any positive construction to use genuinely anisotropic scale geometry. It supplies neither a proof nor a disproof of the unconstrained conjecture; q=2 is merely its smallest positive atom. Even a proof would still need a separate mutual-activation construction to derive the original full-facet independence target.

## 7. Exact controls

check.js verifies the six exact pair supports, their distinct dyadic bands, and all twelve strict outsider signs for the q=2 palette. It also exhaustively checks every total label order of F_2² (24 orders) and F_3² (9!=362880 orders), testing all nontrivial prefixes for union-of-line conditions. No order has nontrivial prefixes in two different direction classes. For q=3 there are 264,384 orders with no disconnected class and 98,496 with exactly one. This is a finite control of the analytic partition argument, not a census of geometric multi-band realizability.

Replay: node check.js > actual.json ; cmp actual.json control.json
