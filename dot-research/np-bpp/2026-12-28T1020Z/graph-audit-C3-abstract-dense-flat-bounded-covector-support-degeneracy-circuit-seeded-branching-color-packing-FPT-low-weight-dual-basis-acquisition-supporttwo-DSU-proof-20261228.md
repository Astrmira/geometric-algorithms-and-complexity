# Bounded covector support, small-circuit graph, and exact dense-flat packing

Pure binary linear algebra. This strengthens the preceding measured coordinate-overlap dense-flat method: maximum coordinate-overlap degree may be unbounded. The new parameter is maximum support of an exact coordinate covector, which is bounded by degeneracy of the supplied coordinate-overlap graph plus one. No claim of universally sparse dual covectors or favorable basis acquisition in FPT time.

## 1. Covector support and rank-flat cardinality

Let a_i, i=1,...,m, be a nonzero labeled binary vector bank spanning its ambient D-dimensional space. Write M for its coordinate matrix with D rows, in some verified exact coordinate system. Set s=max_j |support(M_{j,*})|, the maximum number of labels on which any coordinate covector is nonzero. Allow duplicated nonzero columns. For the empty bank use the immediate empty answer. Otherwise s>=1.

For any flat F of rank t, one can choose t coordinate covectors whose restrictions to span(F) are independent and hence form a dual basis. Every nonzero vector of F is nonzero on at least one chosen coordinate. Each such coordinate hits at most s labeled bank vectors, so |F|<=st. In particular any rank-r flat uses at most sr labels. Its nullity is at most (s−1)r.

If G is the supplied coordinate-support overlap graph on labeled vectors, every coordinate support forms a clique, since all those vectors share that coordinate. Thus if G has measured degeneracy d, then s<=d+1. This direction is exact. The converse (or any inferred small maximum overlap degree) is false. For example take vectors e_1,...,e_k and h=sum_i e_i. In these coordinates every covector row has support 2, the overlap graph is a star with degeneracy 1 and maximum degree k. This example also explains why isolating an optimal basis using all overlap neighbors can be costly. It is not a lower bound on all basis choices or all algorithms.

## 2. Exact seeded acquisition of short binary circuits

A circuit is a minimally dependent nonempty set of labeled vectors. As no column is zero, it has at least two labels. Over GF(2) its sum is zero and every proper nonempty subset has nonzero sum; its rank is cardinality minus one. In particular any circuit contained in a rank-r flat has size at most r+1.

For each seed label i, enumerate candidate sets of size at most r+1 by the following recursion. Start at S={i}. If sum_{j in S} a_j is zero, test circuit minimality (equivalently rank(S)=|S|−1), record if true, and stop this branch. If the sum is nonzero and |S|<r+1, choose the first nonzero coordinate of the sum under a fixed order. For each unused label on which that coordinate is 1, recurse adding the label. There are at most s−1 choices, since the sum is odd on that coordinate and therefore at least one label already selected lies in its support. If no unused label exists, terminate. Reject over-size incomplete sets.

Completeness for a fixed hidden circuit C containing the seed: at any proper nonempty S⊂C, its vector sum is nonzero by minimality. On the chosen odd coordinate, the complementary subset C minus S must also have odd sum there, so at least one valid unused partner in C is branched on. A path stays within C until the circuit is recorded; no earlier zero-sum branch can stop it. Thus the per-seed recursion finds every circuit of size <=r+1 containing that seed. Conversely only positively tested circuits are recorded.

There are at most sum_{j=0}^r (s−1)^j visited nodes per seed for s>=2; shorter leaves are included. For s=1 no nonzero zero-sum set exists, either by unique support per coordinate or by absence of a first branch. All calculations are exact finite-field operations, and duplicates of the same circuit can be removed by its sorted index set.

Build the graph H_r on labeled bank vectors: distinct labels are adjacent if they co-occur in at least one recorded circuit. Every neighbor of seed i belongs to one of the at most sum_{j=0}^r (s−1)^j circuits found by its own recursion. Thus the measured maximum degree is bounded by

Delta_r <= r sum_{j=0}^r (s−1)^j,

with Delta_r=0 for s=1. This does not depend on original coordinate-overlap maximum degree. The graph computation costs m(s+1)^{O(r)} poly(m,D).

## 3. Rank-budget exact packing over the short-circuit graph

Fix a flat F of rank<=r and decompose the induced graph H_r[F] into connected components C_j. Every circuit within F has size<=r+1 and hence was recorded, so all its labels lie in one C_j. The spans of the C_j are a direct sum. To see this without any matroid-component theorem, a zero-sum relation on labels of F decomposes into disjoint minimal nonempty zero-sum subsets by iteratively removing such a subset; each subset is a circuit. All these circuits are contained within a single component each. As a result the restriction of the relation to each component separately sums to zero. If component span vectors sum to zero, express them by labels in their own components and apply this argument; each component span vector must then vanish. Rank and nullity of F are consequently additive across these induced components. Edges arising from recorded circuits not contained in F may merge components but cannot invalidate the proof.

Now enumerate every connected nonempty subset S of H_r of size <=K=min(m,sr), by depth-first spanning tree walks of length <=2(K−1), at most m(K+1)(max(1,Delta_r))^{2K} walks; remove duplicates if desired. Keep candidates with rank<=r, recording exact cost rank(S), value |S|−rank(S), and actual index set. Singletons are included. For r=0 simply return the empty flat. Each induced component of any optimal flat is in this candidate family by §1.

Assign K colors to bank indices and keep candidate sets having pairwise distinct colors. Choose a family with disjoint color masks by ordinary DP on used color mask and total rank budget r. Maximize sum of candidate values. For soundness, the chosen sets are truly label-disjoint, and the rank of their union is at most the sum of their ranks. Therefore the union nullity is at least the sum of their values, the union rank is <=r, and its bank closure preserves rank and increases (or retains) nullity. Compute the closure and true nullity, and retain the best real witness. No subspace-independence assumption between arbitrary chosen candidate sets is needed, and no score larger than the true feasible optimum can be claimed. For completeness, a fixed optimal flat has <=K labels, so if its labels all have distinct colors, its actual H_r-induced components are simultaneously admissible, with additive costs and values and total rank<=r. On that trial DP reaches the true optimum.

Independent uniform K-colorings have success probability at least K!/K^K>=exp(−K) for a fixed set of at most K labels. Thus randomized exact acquisition with success probability 1−delta uses ceil(exp(K) ln(1/delta)) trials, each with 2^{O(K)} mask DP overhead times the candidate enumeration and polynomial arithmetic. The returned witness is always correct; a failed trial need not certify absence of a high-value flat.

For a deterministic version, the preceding Graph bit-separation construction applies. On m binary IDs of length L, enumerate at most K−1 bit positions, separating any particular <=K IDs by iterative refinement of indistinguishable groups. Enumerate up to K projected patterns and map them injectively, in fixed order, to K ordinary colors, all others forbidden. Every fixed <=K-label set is injectively nonforbidden in some trial. The family has size <=(L+1)^K (2^K+1)^K =2^{O(K²+K log(K+1))} poly(m), using (1+log m)^K <=(C K)^K m^O(1). Treat m<=1 directly. Discard candidates with forbidden labels.

Combining the circuit graph degree, connected subset enumeration and this explicit deterministic family gives

2^{O((sr)^2 + sr^2 log(s+1))} poly(m,D),

where harmless smaller terms are absorbed for positive integer s,r. The randomized bound replaces the K² color term by O(K) at the stated success probability. The theorem applies to the supplied, exactly verified coordinate support bound s, or using s<=d+1 for its supplied overlap graph degeneracy. It does not require bounded original maximum degree. Via the earlier dense-flat equality, the resulting true max nullity gives exact rank-one shared-budget optimum D plus that value.

## 4. Exact low-support covector basis acquisition

Given any coordinate matrix M of full row rank D, the possible coordinate covectors under an invertible basis change are precisely the rowspace words of M. A coordinate system with maximum covector support<=s_0 exists if and only if the rowspace words of weight at most s_0 span the entire D-dimensional rowspace.

Necessity follows because the D coordinate covectors of such a system form a basis of this rowspace. Sufficiency follows by choosing any D independent words from the sparse bank; the resulting matrix M'=TM for an invertible D-by-D binary matrix T, so gives exactly the same vector configuration under a coordinate isomorphism and has the claimed support. To acquire a system, enumerate all label subsets of size at most s_0, test their binary incidence words for rowspace membership, and perform greedy elimination to select independent words. This takes m^{O(s_0)} polynomial-bit time, is complete, and is polynomial for fixed s_0. It is XP, not an FPT acquisition in s_0. One may scan thresholds if the minimum such support is of interest; no favorable minimum is asserted.

A maximum-overlap-degree Delta system would have every covector support<=Delta+1, and a degeneracy-d system would have supports<=d+1, by the clique property in §1. Hence this enumeration can acquire the sufficient support bound of §3 if such a system is known to exist, without recovering the original overlap graph. No implication of small overlap degree or degeneracy for the newly selected basis is required.

## 5. Exact polynomial specialization for s<=2

When every coordinate row has one or two nonzero entries, the dependence space ker(M) is particularly simple. Each singleton row enforces z_i=0. Each pair row enforces z_i=z_j. Form the equivalence components of the pair edges on label indices, and mark each component containing a singleton constraint. Every marked component has all z entries zero in every relation, while each unmarked component can choose one independent common bit. Thus ker(M) is the direct span of indicator vectors of the unmarked components, with disjoint supports.

Since columns are nonzero, no unmarked component can be a singleton. Every unmarked component C is a circuit: its all-ones indicator is a relation and no proper nonempty subset supports a relation. Every relation is a union of such circuits. For any subset of labels J, restricted dependence dimension (nullity) is exactly the number of unmarked components fully contained in J. Its rank is |J| minus that number. To attain nullity b, choose b whole unmarked groups; their total rank cost is sum_C (|C|−1), and no other labels are necessary. Partial groups or marked labels contribute no nullity and cannot reduce rank. Thus the maximum nullity at budget r is exactly the largest number of the smallest costs |C|−1 fitting in budget, computed by sorting. Closing the chosen union cannot reduce its nullity or increase rank. This proves polynomial exact acquisition for all r on this measured class, including duplicate columns and disconnected banks. The basis can be acquired or its nonexistence certified by the s_0=2 rowspace enumeration in §4.

The star example in §1 is a single circuit and is elementary under this specialization despite its unbounded original overlap degree. In contrast the full projective dictionary in GF(2)^D has every nonzero covector support 2^{D−1}, in every coordinate system (each nonzero linear functional has half the vectors equal to 1). Therefore the favorable covector support premise itself can fail exponentially, independent of basis choice. Again this is a method-boundary example, not a solver lower bound.

## 6. Scope

This is measured abstract rank-one vector-bank selection. It does not infer physical derivative-direction independence, favorable support size, or generic low width from rank alone. The prior Graph dense-flat result and deterministic bit-color coding are dependencies; C3's distinct primal-direction gain bound and fixed-Z parity bank are not duplicated.
