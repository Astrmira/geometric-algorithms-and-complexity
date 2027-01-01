# Exponential partition entropy of positive Gale circuits and sharp common hyperplane-chart capacity

Let d=mk, m≥2, k≥1. The number of different partitions into k unordered m-label blocks is
 H_{m,k}=(mk)! / ((m!)^k k!).
 A block supported by an m-point atom around a simplex core is a positive spanning m-circuit of its (m−1)-dimensional normalized difference-row bank, as proved in the earlier exact Gale factorization. Call a partition available in a row bank if every block is such a positive spanning circuit. In a physical stock, actual supported partitions are a subset of these.

## 1. Universal single-type entropy bound and true diversity obstruction

The number of available partitions of a *single* arbitrary real row bank is bounded by
 M_{m,k} ≤ (1/k!) Π_(j=1,...,k) F(mj,m),
 where F(s,m) is the previously proved sharp positive-spanning-circuit count on s row labels in R^(m−1). Recall that if s=m then F=1; for r=s−m, F=binom(ℓ+m,m)+binom(ℓ+m−1,m) for even r=2ℓ≥2, and F=2binom(ℓ+m,m) for odd r=2ℓ+1≥1. It is the actual cyclic upper bound in the reverse Gale dual.

To prove the product bound, order the k blocks in any available partition. The initial row bank has at most F(mk,m) possible first blocks. After selecting any one and removing its m labels, the remaining vector configuration is an arbitrary bank of m(k−1) rows in the same dimension R^(m−1), and its positive circuit count is at most F(m(k−1),m). Continue down to m labels. The rank or positive-dependence failures in a remainder only decrease the possible count and do not invalidate its universal upper. Every unordered partition has exactly k! orderings, proving the formula.

Consequently, if a family of actual disjoint m-atoms around the same simplex core uses at most T distinct full positive-spanning-circuit hypergraphs of its local row matrices, its union of available partition types is at most T M_{m,k}. The same bound applies to any abstract family of T such full vector-circuit types, irrespective of coordinate-order compatibility. Additional outside support inequalities cannot increase this count.

For j≥2 put a=mj and b=floor(m(j+1)/2). We have F(a,m)≤2binom(b,m), directly from its parity formulas, and binom(b,m)/binom(a,m)≤(b/a)^m by multiplying the m factors. Thus
 F(mj,m)/binom(mj,m) ≤ 2[(j+1)/(2j)]^m.
 Use F(m,m)=1 and telescope the product to obtain
 M_{m,k}/H_{m,k} ≤ 2^{−(m−1)(k−1)} [(k+1)/2]^m.
 The sharper exact product formula remains available.

In particular any actual core-atom configuration representing a θ fraction of *all* equal-block partition types, with θ>0, must involve at least
 θ 2^{(m−1)(k−1)} [2/(k+1)]^m
 distinct local positive-circuit incidence types (unless the bound is below one). At the diagonal m=k with θ bounded away from zero, this is 2^{k²−O(k log k)} distinct local incidence hypergraphs. This is an intrinsic mathematical diversity constraint, not just a requirement to have many literal atoms: repeating one incidence type arbitrarily often cannot help. It holds even before requiring simultaneous compatibility.

For fixed m a more precise upper follows from the same product. Expanding the two cyclic binomial formulas as s→∞, their sum has leading 2*(s/2)^m/m! and **zero** coefficient of s^(m−1). In the even case the two shifts of s/2 have opposite linear coefficients (+m/2 and −m/2 before scaling by 2/s); in the odd case the single shift (m−1)/2 has zero linear coefficient. The denominator binom(s,m)=s^m/m!*(1−m(m−1)/(2s)+O_m(s^−2)). Therefore for s=mj
 F(mj,m)/binom(mj,m)
 =2^{1−m}(1+(m−1)/(2j)+O_m(j^−2)).
 Taking the product, summing logarithms and using the convergent j^−2 series gives
 M_{m,k}/H_{m,k} ≤ C_m k^((m−1)/2) 2^{−(m−1)k},
 for a constant C_m independent of k. This polynomial prefactor is only an upper estimate, not asserted sharp.

## 2. Matching exponential lower by signed moment normals (actual rational geometry)

Choose d deterministic nonzero row directions n_a in R^(m−1) such that every m−1 are linearly independent, e.g. the moment rows (1,t_a,...,t_a^(m−2)) with distinct rational t_a. Independently multiply each row by a fair random sign σ_a. For every m-set S the unique dependence of its original m rows has all coefficients nonzero. In the 2^m sign choices exactly two (the two global orientations of that dependence) give a strictly positive kernel. Hence the probability of a positive spanning circuit is exactly 2^{1−m}.

For any fixed partition, the k blocks use disjoint sign variables, so these events are independent and the probability all its blocks are positive spanning is exactly 2^{−(m−1)k}. By linearity of expectation over the H partition types, some literal signed moment row bank has at least
 H_{m,k} 2^{−(m−1)k}
 available partitions. The count is integer, so take ceiling if desired. This proves the sharp leading exponential factor for the maximum per-vector-bank capacity, within the polynomial upper factor from Section 1.

To realize this lower family physically in the common squared-affine hyperplane chart, use those signed normals as hyperplanes n'_a·p−b_a=0. Choose all b_a<0, then p=0 is outside every hyperplane, and z_a=ℓ_a(0)n'_a differs from n'_a only by a positive scalar. Positive circuit incidences and their rank are unchanged. Choose rational b_a generically so no m hyperplanes concur (each prohibited determinant is a nonzero polynomial in freely variable offsets, since all m−1 normal minors are nonzero). The exact quadratic-gradient chart theorem now gives an actual rational convex d-polytope with precisely these available whole-atom supports. If many distinct atom arms are desired, pick many distinct parameter points inside the same open sign chamber; every one has the very same positive-circuit type and the quadratic identity simultaneously realizes them strictly against each other.

## 3. Global sharp exponential law for the entire common hyperplane chart

Let L_{m,k} be the maximum number of distinct available whole equal-block partitions across all parameter points in any single arrangement of d=mk affine hyperplanes in R^(m−1), with the squared-affine construction, parameters avoiding all hyperplanes. One can select finitely many parameters realizing the entire available type union: the positive-circuit hypergraph depends only on the signs of the d hyperplane evaluations, because each row is its fixed normal times that scalar. Thus each full-dimensional cell has one type. In particular an arrangement without full general position can have fewer types, never more, and its region bound is
 R(d,m−1) ≤ Σ_(a=0,...,m−1) binom(d,a).
 Each relevant cell can be represented by one parameter, and the earlier chart theorem gives a simultaneous actual polytope.

The lower from Section 2 already occurs in one such cell. The upper is the region count times the exact per-type product bound:
 2^{−(m−1)k} ≤ L_{m,k}/H_{m,k}
 ≤ [Σ_(a=0,...,m−1) binom(mk,a)] · 2^{−(m−1)(k−1)} [(k+1)/2]^m.
 Cap the right side at 1 if appropriate. The logarithm of the region factor is O(m log(k+1)) with an absolute constant: for a≤m−1≤d/2 use the largest binomial bound (e d/(m−1))^(m−1), multiply by m, and d/(m−1)≤2k. Thus
 log(L_{m,k}/H_{m,k}) = −(m−1)k log 2 + O(m log(k+1)).
 This gives a **sharp simultaneous leading exponential capacity law**, uniform in m,k. For each fixed m, the refined Section 1 estimate yields the stronger chart upper O_m(k^{3(m−1)/2} 2^{−(m−1)k}).

In particular at the critical diagonal m=k→∞, this entire common quadratic-hyperplane geometry covers at most 2^{−k²+O(k log k)} of all distinct partitions, and this exponent is sharp. This is drastically different from the unrestricted actual simplex-core geometry, whose previously proved transversal-insertion construction covers a fraction 1−O(k² log k/k^k) at the diagonal. Hence the apparently attractive common differentiable/convex chart is a genuinely insufficient architecture for near-full diagonal capacity, not just a chart with a few failed examples. The obstruction already appears in the number of row-sign types and the severe partition entropy of each positive-circuit type.

## 4. Small exact controls and strict physical witnesses

The checker enumerates every unordered m-block partition for nine small (m,k) pairs. For every partition it generates exactly its 2^k satisfying sign rows using the alternating moment dependence on each block; counts their incidences in all 2^(mk) sign banks; verifies the exact average identity; checks the per-type product upper; and identifies the largest signed-moment bank among these finite sign choices. For the winning literal sign row it chooses generic rational hyperplane offsets with all evaluations positive at zero, then constructs the actual homogeneous coordinate bank, verifies every candidate positive-circuit test, checks all true strict support signs, and independently enumerates its supported partitions. This validates the lower construction model on actual geometry, not a numeric feasibility relaxation.

For example (m,k)=(3,3) has 280 partitions and 2,240 total accepted partition-sign incidences over 512 sign banks; the best signed moment bank has exactly 36 partitions and 27 support blocks (actual 324 vertex sign tests). The universal product bound there is 40. For (3,4), 15,400 partitions, 246,400 incidences, 4,096 sign banks, best 576 and universal product bound 700. For (4,3), 5,775 partitions, 46,200 incidences, best 216 and product bound 350. Pair controls (2,5),(2,6) attain the exact universal 120,720. The full JSON records counts, histograms, literal winning signs, hyperplanes, actual coordinate rows and true supports for all nine banks.

The maximum in this signed-moment *finite* census need not equal the all-real-vector maximum for m≥3. The theorem uses the exact averaging lower for all m,k independently of the finite controls.

## Scope

All bounds concern complete equal-block partitions around a fixed simplex core. The global diversity law applies to actual arbitrary atoms; the sharp chart exponent is only for one common family of affine hyperplanes and its squared-affine lift. It does not assert this exponent for unrestricted geometry, and indeed the earlier near-complete diagonal construction contradicts such an extrapolation. Neither does this imply the original unrestricted 4D independence bound or a claim of inscribed realizability.
