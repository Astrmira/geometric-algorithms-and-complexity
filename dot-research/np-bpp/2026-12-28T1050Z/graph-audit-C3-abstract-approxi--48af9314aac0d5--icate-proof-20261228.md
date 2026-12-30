# Approximate pair balance in a verified graphic triangle chart: exact error, conditional rounding, and weighted-twin acquisition

Pure combinatorial/finite-dimensional theorem extending Graph's exact pair-balanced count energy and C3's Latin pair-marginal family. Credit classical metric k-center farthest-first, permutation averaging, conditional expectation, graph sign-pair energy and prior legal trim. The certificate is entirely measured after an exact actual graphic representation is verified; no spectral acquisition, generic small error, or universal promise solver is claimed.

## 1. Actual energy and two measured equilibration errors

Let an actual loopless graph have a verified full odd cut chart x_{uv}=1+p_u+p_v over GF(2), and let each considered actual row be a triangle on distinct vertices, with actual material edge IDs. Parallel materials may share endpoints. Consider M row IDs, and let c_{uv} for distinct vertices count their actual pair incidence multiplicities; sum_{u<v} c_{uv}=3M. For signs s_u=(−1)^{p_u}, exact odd count-three defect is

Q(s)=(M+sum_{u<v} c_{uv}s_u s_v)/4.

For any measured partition into nonempty parts V_i of sizes n_i, let cbar_{ij} be the mean c across all unordered pairs of their type: cross types divide total mass by n_i n_j, internal types by binom(n_i,2), and singleton internal coefficient zero. Define cbar_{uv}=cbar_{ij} on actual vertex-pair locations, whether or not there is an edge. These are rational nonnegative means, preserving the total pair mass block by block. Let

E_all=sum_{u<v}|c_{uv}−cbar_{uv}|,
E_cross=sum_{u,v in distinct parts}|c_{uv}−cbar_{uv}| (unordered pairs only),
I=sum_{u<v in same part} c_{uv}.

The mean count energy Qbar(s) has the exact balanced aggregate formula of the preceding theorem, and for every coloring |Q(s)−Qbar(s)|<=E_all/4 by absolute values. It is also exactly the expectation of Q over uniform independent permutations within each part of that coloring, since the average permuted pair coefficient matrix is cbar. Thus Qbar depends on the counts, is nonnegative on allowed counts, and is a true average rather than an auxiliary potentially inconsistent triangle bank.

## 2. Exact count minimization and actual conditional-expectation backfill

Suppose an actual count vector minimizing Qbar has been found. For this vector choose a uniform binary coloring with those prescribed counts, independently for each part. Its expected actual Q equals Qbar by the permutation identity. Conditional expectation produces a genuine coloring with the same counts and Q<=Qbar deterministically: expose one vertex at a time, compare the conditional means for its feasible signs, and choose the smaller. For a part with b remaining vertices and signed sum s of their remaining prescribed signs, the expected sign of one unassigned vertex is s/b. The expected product of two distinct unassigned vertices in that same part is (s²−b)/(b(b−1)) when b>=2, by summing all ordered pairs; distinct parts' remaining choices are independent. One fixed endpoint contributes its known sign times the unassigned mean, and two fixed endpoints their actual product. These exact rational pair means evaluate the whole conditional Q from the actual c. The two feasible next signs with their conditional probabilities average to the old conditional mean, hence some feasible sign does not increase it. Empty/singleton remaining parts have no corresponding two-vertex term. Work is polynomial in the displayed actual graph and exact arithmetic; no fractional coloring is output.

If Q*_odd is the true minimum over the verified odd chart, choose its count vector for comparison. Then

Q_actual <= min_counts Qbar <= Q*_odd + E_all/4.

The factor E_all/4 (rather than two times it) follows because derandomization optimizes under the true conditional expectation, not an arbitrary representative of the best counts.

Count optimization can enumerate all prod_i(n_i+1) vectors for a measured small number of parts. The rank-state DP from the exact integer-balanced theorem is also usable when the aggregate matrix has measured bounded rank and a measured bounded common denominator/state range after scaling to integers. One cannot automatically infer a polynomial numeric range for rational means: denominators n_i n_j or binom(n_i,2) can combine into a large common denominator across an unbounded number of groups. Rank alone is not a polynomial guarantee for that rational DP. Alternatively supply a rounded balanced rational/integer template with measured error to the true mean and bounded scaled integer row state ranges. If its per-coloring energy differs from Qbar by at most η, its minimizing counts followed by the same true conditional expectation give Q_actual<=Q*_odd+E_all/4+2η. Verify all bounds on actual pair mass and coefficient encoding; no generic successful approximation by such template is assumed.

## 3. Simpler constant-part rounding and exact native promise margin

There is a separate exact simpler backend that needs no rational count DP. Let any coloring have signed means μ_i=S_i/n_i in its parts. Choose independent random *constant-part* signs with those means. For pairs in distinct parts, the expected product is μ_i μ_j. The corresponding cbar-weighted pair sum agrees with the original coloring exactly; also each cross-type sum of c−cbar is zero. Thus the difference in cross contribution between expected constant-part rounding and the original coloring is exactly

−sum_cross (c_{uv}−cbar_{uv}) s_u s_v,

whose absolute value is at most E_cross. Within a part, after constant rounding every pair product equals one, so its nonnegative contribution increase is at most 2I. Dividing by four yields

E Q_constant <= Q(s)+E_cross/4+I/2.

Consequently the best constant-part assignment, obtained by enumerating 2^k sign choices or an exact measured quotient cut solver, satisfies

Q_constant,min <= Q*_odd+E_cross/4+I/2.

This bound does not require zero internal pairs or approximate per-type triangle balance. It measures objective error only, not Hamming proximity to the input.

For the original native square cubic setting ONLY, with all true rows/materials included (M=N and material degree3), a binary odd word has W=(N+2Q)/3. Remove any 2Q/3 selected materials to reach legal weight N/3 (integer by the incidence identity). Initially all rows are odd; each removal flips parity at three actual rows. Thus the resulting legal parity-defect count D (number of even selected-count rows) is at most 3·2Q/3=2Q. In a promised YES case, Q*_odd=0, so constant-part rounding gives an explicit verified legal word with

D <= E_cross/2+I,

or the full mean-count procedure gives D<=E_all/2 under its measured exact count backend (plus 4η for the approximate template). If the corresponding verified bound is strictly below the NO gap threshold εN, then this algorithm distinguishes the YES and fixed-gap NO promise: output promised YES iff the constructed actual legal word has D<εN; sound because a fixed-gap NO cannot admit such a legal word, and complete because true YES would produce one by the bound. Failure of a parameter/error/rank premise does not certify NO. This is a conditional promise classifier on a verified graphic chart, not a statement that the rounded word is an exact target, or any unrestricted legal odd-near retraction.

## 4. Weighted-twin pseudometric and deterministic partition acquisition

For distinct vertices define

d(u,v)=sum_{w outside {u,v}} |c_{uw}−c_{vw}|,

and d(u,u)=0. It is symmetric, nonnegative, and a pseudometric. For three distinct u,v,z, all coordinates outside the triple satisfy the usual scalar triangle inequality for d(u,v)<=d(u,z)+d(z,v). The exceptional left coordinate z contributes |c_{uz}−c_{vz}|. On the right, coordinate v in d(u,z) and coordinate u in d(z,v) give |c_{uv}−c_{zv}|+|c_{zu}−c_{vu}|, at least the exceptional left amount by symmetry and the scalar triangle inequality. Cases with repeated vertices are immediate. Zero distance is exactly the weighted twin equivalence of the earlier exact partition.

For any transposition P swapping two vertices u,v, the unordered-pair matrix L1 change is exactly 2d(u,v): for each third vertex w, the two pairs {u,w},{v,w} exchange values, and the pair {u,v} and all other pairs are unchanged.

Given a k-center comparator radius R in this measured pseudometric (centers chosen from actual vertices), deterministic farthest-first picks k centers with covering radius R_out<=2R. Proof: if the algorithm's final radius exceeds 2R, its centers plus a farthest uncovered vertex give k+1 points mutually at distance >2R, so two lie within R of the same comparator center, contradiction. This is the standard metric proof and works with zero-distance classes. Assign each vertex to a nearest selected center, resolving zero-distance ties so each center remains in its own part. The graph size k need not be favorable, and no general small comparator radius is asserted.

For any partition with chosen center c_i in each part, average c over all permutations within parts. The resulting matrix is exactly cbar by transitivity on within- and cross-part unordered pair orbits. The average L1 deviation satisfies

E_all=||c−cbar||_1 <= average_P ||c−P c P^T||_1
      <= 4 sum_i sum_{v∈V_i} d(v,c_i).

To verify the last bound, decompose each within-part permutation into transpositions with its center. A permutation cycle containing the center uses its other vertices once in star transpositions. A cycle not containing the center can be executed by star transpositions using one of its vertices twice and every other vertex once (conjugate a cycle through the center). Thus each noncentral vertex is used at most twice. Telescoping the L1 difference and invariance under vertex relabeling bound the change for the total permutation by the sum of the transposition costs 2d(v,c_i), hence at most the displayed bound for every permutation. Averaging gives the claim. In particular farthest-first acquisition gives

E_all <= 4 R_out |V| <= 8 R |V|.

This is a checked sufficient acquisition guarantee from a measured or hypothesized small-radius comparator in the actual weighted-twin pseudometric. It does not control the internal mass I by itself (true twins may form a dense internal clique); use the full mean-count procedure or check I separately for the constant-part margin. No generic low rank of the equilibrium matrix or small radius is implied. With k+b centers the same covering argument works if a k-center radius-R comparator covers all but at most b exceptional vertices, as at most b mutually separated points can lie outside the covered set. This optional consequence likewise needs its measured comparator.

## 5. Strict boundary: arbitrarily small relative imbalance need not preserve exact cube classification

A pure noncubic triangle-bank example shows that the exact all-target macro cube classification cannot simply be carried over to approximate pair balance. Take complete tripartite graph with parts A,B,C of size m>=2, delete one AB edge A*B*, and use all graph triangles as the actual row bank. M=m³−m. Every remaining edge occurs in some triangle. The full binary homogeneous triangle-equation kernel is exactly the cut space: choose a0 in A different from A*, b0 in B different from B*, and any c0. Fix p_{a0}=0, set p_b=x_{a0,b}, p_c=x_{a0,c} for a homogeneous edge word x. Triangles with a0 then force every BC value to be p_b+p_c. Define p_a=x_{a,c0}+p_{c0}; triangles using c0 force every available AB edge, and triangles using b0 force every AC edge, to equal the corresponding potential sum. Conversely all cut words satisfy each triangle equation. Thus the full odd chart is indeed the affine complement of this cut space.

Consider the three-part partition. Color A*,B* one, every other vertex in A,B zero, and every C vertex one. No triangle can be monochromatic zero since C is one; a monochromatic one triangle would need the missing AB pair. This is a true count-one target throughout this actual triangle bank, despite A and B mixed and only C constant. Every actual triangle has the same three part types, so the exact balanced macro-cube condition would reject this status (only one fixed color). Hence its exact target classification does not extend under mere small relative imbalance.

Quantitatively the AB pair multiplicities are m on all but the missing pair (zero), with mean m−1/m. Its L1 deviation is 2m−2/m. The AC block has m−1 on the m pairs with A*, and m on the rest, hence deviation 2m−2. The BC block is symmetric. Therefore I=0 and

E_cross=E_all=6m−4−2/m,   E_all/M=O(m^{−2}).

This is an explicit true full cut-chart triangle bank, but not square cubic native B2; no native or highgirth transfer is claimed. It is solely a boundary against exact cube classification from approximate pair balance, not a lower bound on any approximate solver. The quantitative objective bounds in §§2–3 are unaffected by this exact-status counterexample.
