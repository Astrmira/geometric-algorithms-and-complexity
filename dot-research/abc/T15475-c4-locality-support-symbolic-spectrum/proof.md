# Locality-support spectrum: arity exponent bounds and exact aligned-run families

This generalizes the two-neighbor weighted guard problem to every finitely supported positive moving-average kernel. It separates continuous interval geometry from a discrete symbolic invariant of the kernel's support. No identification with arbitrary high-dimensional ellipsoid traces is assumed.

Let S be a finite nonempty subset of nonnegative integers with min S=0 and max S=q−1. Give weights w_s>0, s∈S, normalized to sum one. For each increasing k-site motif x_0<...<x_(k−1), k>q, define moving-average breakpoints
  y_i=Σ_(s∈S) w_s x_(i+s),     0≤i≤k−q.
The m=k−q consecutive open guard intervals are (y_i,y_(i+1)), 0≤i<m. Their widths are
  a_i=Σ_(s∈S) w_s g_(i+s),     g_t=x_(t+1)−x_t>0.
Let b_{d,S,w} be the maximum disjoint open Minkowski sum-window pack over d such input axes. Define G_{d,S,w}(k) as the supremum of k^(−d) expected b over iid draws from a common finite distribution of k-site motifs, with Γ_{d,S,w} its motif limit. Arity one always has all k−q consecutive open intervals disjoint, hence Γ_1=1.

Define p=r_min(S), the smallest length of any maximal consecutive run of support indices in S. Define η(S) by a completely discrete symbolic problem: on a periodic binary gap word z_i (0=tiny,1=large), let
  v_i = OR_(s∈S) z_(i+s),
a guard being narrow exactly when v_i=0. Then
  η(S)=max over periodic binary words of the frequency 1(v_(i−1)=1, v_i=0).
This counts starts of maximal narrow runs; each such run supplies one narrow request separated from the next run by at least one genuinely wide guard. The maximum exists and is an exactly computable rational number.

**Theorem.**
1. Γ_{d,S,w} exists and equals sup_k G_{d,S,w}(k); the approximation is
   G(k)≤Γ≤[k/(k−q)]^d G(k).
2. For every fixed positive weight vector on a support of size≥2 and d≥2,
   (1/2)η(S)^(d−1) ≤ Γ_{d,S,w} ≤ B_w/(p+1)^(d−1),
   B_w=ceil(1/min_s w_s)−1.
   For a singleton support, Γ_d=2^(−d) exactly for d≥2, by the already established arbitrary-width case.
3. Hence the high-arity rates satisfy
   log(p+1) ≤ liminf_(d→∞) [−log Γ_{d,S,w}/d]
             ≤ limsup_(d→∞) [−log Γ_{d,S,w}/d] ≤ −log η(S).
4. One always has η(S)≤1/(p+1), and equality holds **if and only if S fails to cover every residue class modulo p+1**. Equivalently all consecutive runs have the same length p and their starts are congruent modulo p+1. For every such support the rate exists and equals log(p+1), independently of the positive weights. In particular a contiguous support of length q has rate log(q+1).

This develops exact support families and a general computable symbolic bound. For a support with holes and η(S)<1/(p+1), the gap remains open; equality with the symbolic rate is stated as a separate ambitious conjecture.

## 1. The motif coefficient generalized to q guards

For fixed q and normalized w, the earlier ordered iid variational replication works with q guard sites instead of two. For clarity, fix a finite distribution of k-site motifs of diameter bounded by D, translate each to begin at zero, and place q0 independently drawn blocks into a larger N=q0 k+s motif. Choose from r auxiliary labels, with label-specific block centers t R_j of superincreasing positive steps, first step sufficiently large compared with dD and ratio sufficiently large compared with q0. Append residual s sites beyond the last block. The local requests whose q+1 sites lie entirely within a block have exactly the old moving-average endpoints translated by the block center, because the weights sum one; outside sites do not change them.

In a draw of d independent large motifs with distinct labels, the local sum-window ranges of different Cartesian block-index tuples are disjoint. Indeed their center sums differ by a largest differing label's contribution dominating all lower scales and full within-block spans. Thus the pack is at least the sum of the local packs over q0^d block products. Independence of independently drawn large motifs gives the same iid k-motif expectation on each product. The probability of distinct labels tends to one with finite support size r→∞; taking N→∞ first gives liminf_N G(N)≥G(k) for every k. The reverse limsup≤sup is immediate, so the limit exists and equals the supremum.

Conversely divide the m=N−q request indices of each large motif into consecutive cores of exactly k−q indices, except a residual of fewer than k−q. A full core of k−q intervals needs exactly k consecutive sites, with q padding sites to its right; these are available because the original requests themselves use q+1 sites and are interior to the input range. Its endpoints literally agree with the original windows. A disjoint pack restricted to each d-core Cartesian product has cardinality bounded by its local b on these padded motifs. In expectation, independently sampled motifs and independently uniform full core choices give a common iid padded motif distribution. Residual index tuples are at most O_d(k N^(d−1)). Normalizing and taking the large motif limit gives Γ≤[k/(k−q)]^d G(k).

If the positive weights are rational or algebraic with exact effective arithmetic, the same finite empirical-support reduction and arrangement enumeration of the previous theorem gives computability: endpoints are linear in motif coordinates with coefficients from the fixed effective weight field; enumerate feasible endpoint comparison cells. We only assert computability of η for all finite support, irrespective of the weights' computability.

## 2. Support-gap expansion and multiple-slice separator

For any contiguous d-index box, sum the selected disjoint window lengths as earlier:
  Σ_j Σ_i (r_(j,i)−1) a_i^(j) ≤0.
Fix one axis with index interval I. The coefficient of physical gap g_t in this expression is exactly
  c_t = Σ_{s∈S: t−s∈I} w_s (r_(t−s)−1).              (1)
Every gap variable is strictly positive. If every coefficient across all axes is nonnegative, the sum forces each coefficient zero. Along one axis, write I={u,...,v}. The coefficient at t=u is w_0(r_u−1), since min S=0. Thus r_u=1. For subsequent t=u+1,...,v, the s=0 term is w_0(r_t−1), and all other terms reference previously determined slice counts equal to one (or lie outside I). This triangular recurrence forces every slice count exactly one. The pack is consequently a matching with all side lengths equal to its size.

Otherwise choose a negative coefficient on some axis. Let T=(t−S)∩I be its nonempty literal set of slice indices. Since w_min Σ_{i∈T} r_i≤Σ_{i∈T} w_(t−i)r_i <Σ_{i∈T} w_(t−i)≤1, at most
  B_w=ceil(1/w_min)−1
selected requests have their index in T along this axis. Remove all these slices. T is the reflection/translation of the support, clipped by the box interval; it can have several separated consecutive runs. The complementary surviving index intervals give Cartesian subboxes on which the selected families restrict.

Let ℓ=|T| and z be the number of nonempty surviving consecutive index components. If z≥2, every one of the z−1 removed runs between two consecutive surviving components is a full untruncated run of the reflected support: partial runs caused by clipping can occur only at the outside boundaries of the box. Thus ℓ≥p(z−1). If z=1, at least one slice was removed; if z=0 all slices of this axis are in T. This is the exact multiple-slice separator structure. It depends on the support's shortest positive run, not the span alone.

## 3. Finite index-volume upper and rate consequence

For support size≥2 we have B_w≥1. Define
  α_d=B_w/(p+1)^(d−1),   V_d(m_1,...,m_d)=α_d∏_j(m_j+p)−B_w.
We prove b≤V_d for any initial dimensions all≥2, every d≥1. For d=1, actual b=m_1 and V_1=B_w(m_1+p)−B_w≥m_1, using the correct all-open-intervals-disjoint base. For later d induct in arity and size, stopping as soon as some dimension becomes zero or one.

Zero-axis terminal: no requests, padded volume at least p(p+2)^(d−1), so V_d≥0. One-axis terminal: projection removing the fixed interval is injective and intervals remain disjoint (a common interval's addition could not cure an overlap). Other dimensions remain≥2. The lower-arity bound equals V_d because α_(d−1)=(p+1) α_d. For a matching of size n with every dimension n≥2, V_d≥n since
  α_d (n+p)^d−B_w =
  B_w (n+p)[(n+p)/(p+1)]^(d−1)−B_w ≥ n.
All remaining cases have the exact separator of §2.

When z≥2, padded products of all z surviving subboxes sum to at most the original padded product, because the cut-axis factors now sum to m−ℓ+z p ≤ m+p. Induction on each nonempty child subtracts B_w, and the entire deleted set carried at most B_w selected requests. Consequently the resulting count is bounded by α_d parent padded product−(z−1)B_w≤V_d. If z=1, padded volume falls by at least ∏_(other axes)(m_i+p); multiplied by α_d this is at least B_w, since other lengths≥2. The single child and deleted-count allowance then also fit V_d. If z=0, the entire selected family has at most B_w requests, trivially ≤V_d because every original dimension was≥2. This closes all cases. Importantly the deleted support runs need not be adjacent; the volume bound pays for all resulting pieces with a guaranteed integer support-run length.

Normalize k-site motif packs by k^d with each m_j=k−q. Since (k−q+p)/k→1, the upper gives Γ_{d,S,w}≤B_w/(p+1)^(d−1). The support singleton case has arbitrary positive widths and belongs to the separately proved exact d≥2 result Γ_d=2^(−d), not the trivial B_w=0 formula.

## 4. The discrete erosion invariant is exactly computable

For q=max S+1, consider the binary de Bruijn graph with vertices all q-bit words and two edges from each vertex formed by shifting and appending zero or one. On the resulting (q+1)-bit edge word z_0,...,z_q assign weight one precisely when OR(z_s,s∈S)=1 and OR(z_(s+1),s∈S)=0, otherwise zero. This is exactly the desired wide-to-narrow transition. A periodic binary gap pattern gives a directed closed walk whose average weight is the frequency defining η. Conversely every directed closed walk gives a periodic binary pattern with that same frequency. Every closed walk decomposes into simple cycles, so η is the maximum mean weight of a simple cycle in this graph with 2^q vertices. The value is rational and is attained, with a periodic witness. The same upper holds for arbitrary finite words up to O(2^q) end error by deleting cycles from a path, so taking general stationary sequences instead of periodic words would not increase the invariant.

The checker computes η by an exact finite search over candidate rational values a/b in [0,1] with b≤2^q, finding the least feasible cycle-mean upper via integer edge potential p_v≥p_u+b·w_edge−a. Repeated relaxation and absence of positive cycles give the exact feasibility test: a feasible potential bounds all cycle means by telescoping, and if every cycle has nonpositive adjusted weight, the maximum adjusted path weights from an artificial source with zero edges to every vertex are finite and furnish such a potential (remove nonpositive cycles without losing weight). There is a simple cycle of maximum mean, so the candidate list contains the exact smallest feasible value. With the optimal potential, some maximum-mean cycle is entirely tight, because its nonnegative slacks sum to zero. Recover an actual tight directed cycle and verify its literal periodic binary word's wide-to-narrow rate by direct evaluation. All computations are integers and rational arithmetic.

This is a finite symbolic invariant of the **support alone**, without its positive coefficient values.

## 5. η bound and exact equality criterion by support runs

Two successive chosen starts of narrow runs cannot differ by h≤p. Indeed for each maximal support run of length ℓ≥p, its copies translated by the two starts overlap or are adjacent when h≤p. Their union then covers the corresponding run translated by *every* intermediate index. Since both endpoint translated supports consist of tiny-gap positions, so do all the intermediate translated supports, one run at a time. Thus all intermediate guards are narrow too; the two starts would be in the same narrow run, contradiction. A periodic maximizing word, viewed as its infinite repetition, therefore has successive start spacings at least p+1, giving η≤1/(p+1).

If equality holds, periodic attainment of η and the spacing bound imply all narrow-run starts are exactly p+1 apart, i.e. occupy one residue class modulo p+1. The gap word consequently vanishes at all residues in a translate of S modulo p+1, because every narrow-start support consists of tiny gaps. If S covered every residue, every gap would be tiny, all guards narrow, and no wide-to-narrow transition would exist. This is impossible at positive equality density.

Conversely if S misses some residue modulo p+1, take a binary word of period p+1 with zero on every S residue and one on missing residues. Some original support run has at least p consecutive positions, hence S occupies at least p residues; missing a residue forces exactly p occupied and one missing. Then a guard is narrow at the aligned start, while at every other phase its p-consecutive support run includes the one large residue. Hence exactly one narrow guard per period, with a wide run between, and η=1/(p+1).

This criterion also has an intrinsic support-run interpretation: any run longer than p covers all p+1 residues, so all runs must have length p; two runs of length p miss the same residue exactly when their starts coincide modulo p+1. Thus it is equivalent to the aligned-run condition of the theorem. In particular a contiguous support has η=1/(q+1), and support all in one parity class with singleton runs has η=1/2.

## 6. Lift the symbolic erosion density to true physical motif mixtures

Choose a periodic binary gap word attaining η. Fix any sufficiently large motif size k; its m=k−q guard indices contain η k+O_S(1) wide-to-narrow run starts, ignoring the first whether needed to avoid a virtual left transition and the final bounded truncation. Between any two such starts there is at least one wide guard. For a finite auxiliary type j form a k-site motif by assigning its successive site gaps according to this one periodic word: a zero gets δ_j=(100d)^(−j) and a one gets R_j, with R_j superincreasing across labels at ratio >100dk/w_min. Here R_1≥1, and all narrow widths are exactly δ_j because the weights sum one. A wide guard contains at least one large gap with coefficient ≥w_min, so has width ≥w_min R_j. All guard widths are at least δ_j.

In any tuple of distinct iid labels, use the smallest label j_1 as the broad axis and choose every other guard interval there, giving ceil(m/2) choices; their consecutive pairs have an entire intervening interval of width at least δ_(j_1) between them. For every other axis choose all of its wide-to-narrow run starts. Their widths are δ_j and consecutive chosen starts have at least one wide guard between, so their lower breakpoint separation is at least w_min R_j. Adding a fixed combination of all other narrow intervals expands the broad pack by total width Σ_(j>j_1)δ_j<δ_(j_1), preserving strict disjointness.

Across distinct tuples of chosen narrow starts, examine the largest label where they differ. Its lower-breakpoint difference has magnitude at least w_min R_j. The entire possible differences from smaller labels, including broad-stock lower/upper range, are bounded by a constant times dk times the sum of their R's. Our ratio ensures this is less than a small fraction of w_min R_j; added narrow widths are tiny. Thus the real sum-window ranges for different narrow combinations are separated, not merely distinct symbolic addresses. The whole Cartesian family of chosen broad and narrow combinations is consequently packed.

The count is at least ceil(m/2) (η k+O_S(1))^(d−1), where the O constant is uniform over labels because the binary gap word is fixed. Taking iid labels from a growing finite support, the probability all d labels distinct tends to one at fixed d,k. Then let k→∞, obtaining Γ_d≥(1/2)η^(d−1). This is the independent symbolic-to-physical lower transfer. With the upper in §3 it proves the rate sandwich, and the matching exact rate in every aligned support case §5.

## 7. Illustrations: holes make genuine new symbolic invariants

The supplied exact verifier produces, among others:
  S={0}: η=1/2, singleton exact endpoint;
  S={0,1}: η=1/3;
  S={0,1,2}: η=1/4;
  S={0,2}: η=1/2;
  S={0,1,3}: η=2/5 (period 00001);
  S={0,1,3,4}: η=1/3 (period 000001 is one possible maximizing cycle);
  S={0,2,3,5}: η=3/7;
  S={0,2,5}: η=4/9 (period 000000101);
  S={0,1,4,5}: η=3/10;
  S={0,1,2,5,6}: η=1/4.
These are exact cycle-mean values, not measured near-optimal words. In particular S={0,1,3} has p=1 but η=2/5, so the two proven rate bounds log2 and log(5/2) do not coincide. Because S meets both parity classes, equality η=1/2 was already impossible from the residue criterion. This makes a concrete first nonaligned-support instance for the new support-spectrum conjecture, which is stated separately. Convolution support geometry, not merely number of positive weights or total span, determines the new symbolic invariant.

The verifier also constructs 648 true physical random stocks in d=2,3,4 for nine nonsingleton supports with heterogeneous positive rational weights, verifies 12,960 exact support-weight debt-box identities and separator volume conditions, and checks the finite upper. It constructs actual hierarchical lower interval packs in arities3 and4 for every listed support using the exact maximizing periodic word and literal scales. These are independent controls of the analytic support and physical-margin arguments. No fixed nonaligned support exponent is claimed exactly solved beyond the aligned-run cases; no geometric palette identity or external priority claim.
