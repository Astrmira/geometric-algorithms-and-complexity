# A1: exact equivalence of rank halving and a homothetic inner cube; weighted gap exponent

This complements A1-hypercube-rank-entropy with a finite geometric identity. The matching rank and gap exponents at the factor one half are not a numerical coincidence.

## Model

On P={−1,+1}^d, a source p has an arbitrary selected family B of nonempty flip masks F⊂[d]. Add the empty mask 0 only as an auxiliary convex-hull point. Identify each F with its 0–1 indicator in R^d and write K=conv({0}∪B)⊂C=[0,1]^d. For arbitrary query q, the source's signed gain weights are a_i=−p_i q_i; half the score improvement for F is G_a(F)=sum_{i∈F}a_i. The weights a range over all real vectors. Put W=sum_i max(a_i,0)=h_C(a). The source has strictly positive rank precisely when W>0; its strict rank r is #{F:G_a(F)>0}. A candidate F has strict rank #{U:G_a(U)>G_a(F)}. All ties are included correctly, and each query's nearest plateau has rank zero.

The source's squared-distance excess above the exact nearest squared distance is 4W in the unnormalized ±1 cube. A flip F reduces this gap by exactly 4G_a(F). (For normalized cube, both quantities scale consistently after the corresponding query-weight normalization.) Thus the weak τ-gap contraction condition for all non-nearest queries is

max_{F∈B}G_a(F) ≥ τ W for every a with W>0.

The strict variant uses >. For τ>0, including zero does not affect any satisfying maximum. If W=0, all mask gains are ≤0 and adding zero gives support exactly zero. Therefore the weak condition is equivalent by the support-function characterization of inclusion to K⊃τ C. This is an exact finite statement, not a limiting approximation.

## Theorem 1: weak half-gap is exactly all-query rank halving

For every dimension d, every source and every selected mask family B, the following are equivalent:

1. For every real query with r>0, there is F∈B whose strict rank is at most floor(r/2).
2. For every such query some F∈B reduces at least one half of the exact squared-distance excess to nearest (weak inequality).
3. K contains the entire half cube (1/2)C.

This equivalence concerns the existence of one witness neighbor and hence the closest-neighbor greedy choice, which can only do better in both rank and score. It is independent of the source and requires no generic-position or tie assumptions.

### A median residual inequality, proved by an XOR injection

Take k≥1 strictly positive weights w_i. Let S be the multiset of the 2^k actual subset weights, with all distinct subsets counted even if weights tie. Let W=sum w_i and m its upper median (entry at index 2^{k−1} in zero-based nondecreasing order); by complement symmetry, m is the smallest subset-sum value at least W/2, and s=W−m≤m is itself a subset-sum value. For every real penalty B_0≥0,

**#{S>B_0+m} ≤ (1/2) #{S>B_0}.**

Proof. The complement involution maps values greater than B_0+m to values less than s−B_0, with exact strict inequalities. The central band [s−B_0,m+B_0] is symmetric under complement. Choose a fixed subset D with weight s. For every subset V with weight≤B_0, its symmetric difference D△V has weight between s−B_0 and s+B_0 because |w(D△V)−w(D)|≤w(V)≤B_0. This lies in the central band, since s≤m. XOR with D is a bijection on all subsets, so the central band contains at least #{S≤B_0} elements counted with multiplicity. By complement symmetry the two strict exterior tails have equal count, so twice the count above B_0+m is at most 2^k−#{S≤B_0}=#{S>B_0}. This proof holds also with ties at m, s and at the penalty thresholds; closed central band and strict outer tails are deliberate.

For any arbitrary signed query vector a with W>0, let M be its positive coordinates. Split each flip mask into U⊂M and V⊂M^c with nonpositive-coordinate penalty B_0=−sum_{i∈V}a_i≥0. Its gain is w(U)−B_0. Apply the median residual inequality to the positive-coordinate subset weights for each fixed V, then sum across all V (including zero coefficients). We obtain

#{all masks with G_a(F)>m} ≤ (1/2) #{all masks with G_a(F)>0} = r/2.

Consequently **every mask with gain at least the positive-coordinate upper median m has strict rank ≤floor(r/2)**, regardless of all outside nonpositive weights.

### Proof (2) implies (1); and (1) implies (2)

Suppose (2). For the actual positive weights on M, artificially assign every outside coordinate a negative value −L with L>W. The assumption applies to this admissible artificial query, producing a mask F with gain≥W/2>0; it must be entirely contained in M because any mask using one outside coordinate loses to the source. Its gain is the same in the actual query, and as a subset sum at least W/2, it is at least m. The median residual inequality gives true rank≤floor(r/2).

Conversely suppose (1). For the same artificial query with outside penalties −L, the only strictly improving masks are the 2^k−1 nonempty subsets of M. The required destination rank is at most 2^{k−1}−1. Any accepted mask must be pure M and have gain≥m: if below m, at least 2^{k−1} subset-sum entries are ≥m and strictly better. Thus the chosen mask has gain≥W/2 and retains that gain in the actual query. This proves (2). The equivalence to (3) is the support function statement above.

**Important scope.** This is weak half-gap, not strict half-gap. A tie at exact half is allowed for rank halving and may be essential. Also the theorem is all non-nearest external queries; restricting λ-bad queries to λ>1 does not permit the same artificial-query argument, since large outside penalties can make distance ratios close to one even while rank is large. The equality is for binary cube stock, not general high-dimensional vectors. The ordinary cube skeleton still achieves exact nearest in ≤d hops but does not satisfy half-cube containment for d>2 (e.g. all-one direction), so the separation from mere hop count remains.

## A finite convex/fractional cover formulation for general τ

Weak gain τ≥0 is equivalent to τC⊂K. Testing this inclusion is equivalent to asking that every vertex τ1_M of the inner cube lie in K. Its convex combination of indicator masks necessarily uses only F⊂M, because coordinates outside M are zero and all masks nonnegative. Thus it is a finite convex realization constraint, not just a supporting-direction condition.

For each nonempty M, a related fractional covering optimization is

v_M = min_{w_i≥0, sum_{i∈M}w_i=1} max_{F∈B, F⊂M or F=0} sum_{i∈F}w_i
    = max_{π on {0}∪(B∩2^M)} min_{i∈M} Pr_{F∼π}(i∈F).

The equality is the elementary finite zero-sum game minimax theorem (or LP duality). The all-signed weak gain guarantee is equivalent to v_M≥τ for every M simultaneously. For one particular M, v_M≥τ only gives a convex point dominating τ1_M coordinatewise on M, not necessarily that exact vertex: e.g. masks {1,2} and {1,3} have v_M≥1/2 on M={1,2,3}, but their convex hull with zero cannot contain (1/2,1/2,1/2). Requiring all faces resolves this distinction through the global support argument. Indeed assigning artificial outside penalties −L forces the selected mask to be pure for a positive-gain witness. Conversely a pure weighted witness suffices for the original signed vector and all positive support sets. The equivalence includes zero weights within M, either by continuity or by applying the all-signed condition directly with nonnegative weights normalized on M and very negative outside; a zero coordinate does not affect the gain. The strict all-signed gap condition (0<τ<1) is equivalent to v_M>τ for every nonempty M: the inner minimization is over a compact simplex and its continuous maximum attains its minimum, so strictness everywhere implies a strictly positive common margin for that M. There are finitely many M, so a strict guarantee is equivalent to K containing τ'C for some τ'>τ. The weak version does not require strict margin. This formulation exposes the combinatorial requirement on every coordinate face of the cube.

## Theorem 2: exact exponent of arbitrary-weight gap contraction

Fix τ∈(0,1). Let L_d(τ) be the smallest number of nonempty masks needed for the strict all-query condition max gain >τ W (or separately weak ≥). Both have the same exponential rate,

**lim_{d→∞}(log₂ L_d(τ))/d = log₂(1+2^{-H(τ)/τ})**,

where H is binary entropy. Equivalently the smallest possible directed graph with this all-non-nearest nearest-gap requirement has total edge count n^{1+log₂(1+2^{-H(τ)/τ})+o(1)}, n=2^d, since every source has identical independent mask optimization. At τ=1/2 the rate is log₂(5/4), and the weak condition is precisely rank halving by Theorem 1. This is a sharp exponent not a polynomial-factor bound or construction-time guarantee.

### Lower: pure labeled subcube covering

For each k-subset M of [d], set signed gain weights +1 on M and −L outside with L>k. Any satisfying mask is pure M and its cardinality is >τk (strict) or ≥τk (weak). Write b=floor(τk)+1 or ceil(τk), respectively. A mask of size≥b covers at most C(d−b,k−b) such sets M; all C(d,k) must be hit. Therefore L_d(τ)≥C(d,b)/C(k,b). For k/d→a>0 the exponent is H(aτ)−aH(τ). Take the maximum over a∈[0,1]. The weak/strict integer cutoff distinction is asymptotically negligible at fixed τ, though it is significant in finite identities above.

### Upper: random pure-mask layer, arbitrary weights

Choose τ'∈(τ,1) fixed. For an arbitrary signed weight vector with positive-coordinate set M size k and total positive weight W>0, let f=ceil(τ' k)≤k. Uniform f-subsets of M have expected gain (f/k)W≥τ'W, while their gains lie in [0,W]. The fraction of these subsets with gain>τW is at least (τ'−τ)/(1−τ), since an average of numbers in [0,W] with the remainder at most τW cannot exceed τW + P(hit)(1−τ)W. Thus in the same universal sampling distribution used in the rank theorem (choose cardinality uniformly in {0,...,d}, then a uniform mask of that size), a strict satisfying neighbor appears with probability at least

[(τ'−τ)/(1−τ)] · C(k,f)/[(d+1) C(d,f)].

It is a pure-M mask; its gain in the actual signed vector is unchanged. The reciprocal probability's worst exponential rate, as k/d varies, is at most max_{a∈[0,1]}[H(aτ')−aH(τ')], by the same binomial entropy estimate (sublinear k contributes rate zero). There are 2^{O(d²)} affine-halfspace traces on all 2^d flip masks; draw a polynomial-in-d factor times the maximal reciprocal probability, union bound every actual strict gain trace, and deduplicate. Use the same mask family at every source. This proves limsup rate≤the max for τ'; let τ' decrease to τ using continuity. The lower then matches for both strict and weak conditions. This is existential, not efficient high-dimensional extraction.

To optimize the entropy expression, put z=aτ∈[0,τ]. Maximize H(z)−z H(τ)/τ. The strict concavity and derivative condition give z*=1/[1+2^{H(τ)/τ}], in (0,τ): H'(τ)−H(τ)/τ=log₂(1−τ)/τ<0 at the upper endpoint, while the derivative goes to +∞ at zero. Substitution gives the maximum log₂(1+2^{-H(τ)/τ}). As τ↓0 the exponent tends zero, and as τ↑1 it tends one.

## A broader exact median principle (scoped)

The XOR median inequality has an abstract metric version: let G be a finite group with a nonnegative symmetric subadditive length ℓ giving a translation-invariant metric, and suppose some bijective antipodal map sends length ℓ(x) to W−ℓ(x). For its upper median m≥W/2 and any B_0≥0, choose a group element D of length W−m. Left multiplication by D bijectively maps elements of length ≤B_0 into the central band [W−m−B_0,m+B_0], by the triangle and reverse triangle inequalities. The same counting argument proves the exact half residual-tail inequality. This applies only when that antipodal symmetry and metric translation hold; arbitrary subset/knapsack systems need not have them. It is a cross-geometric reason for the hypercube's exact half threshold, not a theorem for general polytope ranks.

For rank fractions different from 1/2, the same median proof does not automatically give a conditional quantile inequality. For example pure weights [100,60,1,1], θ=3/10, pure nonzero rank count 15, cutoff t=102 with four larger subset sums. Penalty B_0=2 leaves 12 strict positive sums, four still exceeding B_0+t=104, ratio 1/3>3/10. With two outside coordinates each penalty 2, the total positive gain count is 51 and sixteen masks exceed t=102; the original t is no longer accepted (rank cutoff 15). This disproves the naive per-penalty θ residual-quantile substitution, not any entire generalized all-query rank-to-support equivalence based on all subsets. The separate arbitrary-θ entropy theorem used a weaker positive-subcube fraction lemma, so it is unaffected.

No production implementation, high-dimensional general ANN lower bound, or all-query λ>1 gap-size lower bound follows from these statements. The all-non-nearest support model gives a clean exact rigidity between rank and score progress in binary product geometry and explains why a demand for strong uniform per-hop contraction may require much more memory than exact greedy navigation itself.
