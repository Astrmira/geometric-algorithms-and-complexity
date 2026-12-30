# Cheap-matroid component acquisition by expensive-rank coverage; arbitrary actual cross-field partition-bank expressivity

Conditional acquisition addendum to the C4-C3-B4 actual GF(2)/GF(3) cross-field readout-rank theorem. This uses mechanically verified direct-sum structure of the **cheap** normal matroid, unlike earlier expensive-matroid arboricity/independent banks, exclusive expensive drops, or expensive-rank sampling density. B4 confirms this is distinct from the earlier single-field weighted protected-span objective. Standard vector matroid component decomposition and submodular greedy coverage are credited, not claimed as new algorithms.

The second section constructs an analytic positive logical source whose actual GF(2) and GF(3) material readout ranks on one candidate bank are arbitrary paired partition matroids. This is a pre-saturation expressivity example only. Exact physical targets are easy and full true equality saturation eliminates the distinction. No NP-hardness or solver lower bound is claimed. The native physical compiler is the already audited plain 21× positive occurrence-cloud construction; only fixed logical rows were replayed, no new physical raw or lift.

## 1. Polynomial greedy acquisition from the cheap normal dictionary

At a jointly true pair of affine charts over cheap and expensive fields, fix a bank E of actual candidate material IDs. Their homogeneous normals induce represented ranks r_c,r_e; retain their actual affine offsets. The charts must share the same necessary physical pins or a COMMON verified existence-equivalent canonical restriction.

Let E_0 consist of cheap loops (zero homogeneous cheap normal). These have a unique cheap affine readout value; they can all be included in a pin bank at zero cheap rank, checking the actual value is binary. Partition the remaining candidate IDs into C_1,…,C_s such that their cheap spans are in direct sum. This can be found by ordinary Gaussian elimination and fundamental circuits: choose one actual basis over the cheap field, and for each nonbasis nonloop candidate connect that index to all basis indices with nonzero coefficients in its unique basis representation. In the resulting connected components each candidate belongs to the span of its own subset of the chosen basis, with these basis subsets disjoint across components. Therefore their spans are in direct sum. Only this verified property is needed; one may also assume a supplied/coarser partition and directly verify it. No small block rank is inferred automatically.

Suppose each nonloop C_j has measured cheap rank ≤b. Let unknown H⊂E satisfy r_c(H)≤k, r_e(H)≥R>0. Because each of its nonloop candidate IDs belongs to a single respective component, and component spans are in direct sum, H meets at most k distinct nonloop components. This is a statement about a set of actual labels, not an arbitrary mixed subspace of dimension k.

Define

	f(J)=r_e(E_0 ∪ ⋃_{j∈J} C_j),

for subsets J of component indices. It is monotone submodular (expensive rank of a union of disjoint groups, plus a fixed set). The full union of the ≤k components touched by H, plus E_0, contains H and has expensive rank at least R. For k=0, test E_0 directly. If k>0, repeatedly choose the remaining component with maximum expensive rank marginal, for k rounds or until no components remain. If f(J)<R, by submodularity one of the comparator components has marginal ≥(R−f(J))/k, so the greedy choice has at least this marginal. Iteration gives

	f(J_after) ≥ R[1−(1−1/k)^k] ≥ (1−1/e)R.

An initial f(empty)>0 only helps; if all components exhausted the union contains H. A simple exact check f≥R/2 is sufficient, and does not require evaluating irrational e. Cheap rank of the returned bank is ≤bk. All marginal/rank calculations are exact Gaussian, with polynomial many candidates and iterations (when k>s just take all). If the measured threshold fails, this refutes the stated hidden comparator within that checked partition scope, not physical exact feasibility.

This acquisition makes no assumption on expensive multiplicities, expensive-matroid arboricity, exclusive drop or sampling density. If b grows, the cheap rank bound grows accordingly. The material projection theorem then enumerates ≤2^{bk} actual binary profiles and pins the same physical values in both charts; an expensive consistent branch loses at least R/2 dimensions. With fixed b, R≥α(d_c+d_e) at every required node for fixed α>0, k=O(log N) and cutoff O(log² N), this supplies conditional deterministic N^{O(log N)} exact decision with polynomial acquisition per node. Fixed k and logarithmic cutoff give polynomial time. Nothing here proves that arbitrary inputs have bounded b, small k or favorable R. A missing necessary structural premise is UNKNOWN unless resolved by another verified backend.

### Optional rank-cost bank formulation without equal-size components

More generally let B_j⊂E be **any finite verified candidate banks**, with known positive costs c_j≥r_c(B_j), and include all zero-cheap-rank banks in a fixed free union B_0 (also cheap rank zero). Suppose the hidden H is contained in B_0 together with the union of some banks of total cost ≤K, where K>0. This condition is stronger than merely r_c(H)≤K, because overlaps or mixed-span combinations can obstruct such a cover. Ignore banks with c_j>K; they cannot be needed by this comparator.

The expensive rank f(J)=r_e(B_0∪⋃_{j∈J}B_j) is monotone submodular even if the banks overlap: the union for an intersection of index sets is contained in the intersection of their unions, so rank submodularity and monotonicity give the inequality. Greedily add a bank with maximum ratio of expensive rank gain to cost while cumulative cost is below K and f<R. If f<R, the sum of comparator marginal gains from the current union is at least R−f, and comparator total cost ≤K. Thus the selected ratio is at least (R−f)/K. Each selected item has cost c_j≤K. After adding it, residual R−f decreases by a factor at most 1−c_j/K whenever still positive. Stop as soon as cumulative cost reaches K (at most 2K including last item), or f≥R, or no items remain. If cost reaches K, multiplication of these factors gives residual ≤e^{-1}R. If no items remain, the entire comparator union was included and f≥R. Therefore the returned actual union has

	r_c ≤ summed cost ≤2K,    r_e≥(1−1/e)R.

Exact rational cost comparisons and the weaker check r_e≥R/2 suffice. For direct-sum components one can use their measured ranks as costs; this improves the uniform b bound whenever the hidden comparator is covered by a few small-rank components despite other large components. It does not require the banks themselves to be independent in the expensive matroid.

## 2. Actual characteristic-selective equality ladders

For two distinct logical material labels x,y and integer n∈{2,3}, introduce fresh s_1,…,s_{n−1},w_1,…,w_n. Use a common genuine forced-zero label F and set s_0=s_n=F. Add the 2n actual positive logical rows

	(s_{i−1},x,w_i),    (s_i,y,w_i),       i=1,…,n.

The actual positive row equation is that the sum of its three material variables is1. These are proper distinct triples: fresh w_i distinct from their endpoints and x,y,F; the two rows of a given w_i differ (x,y are distinct and n≥2). All rows connected along the common ladder. With F=0, subtracting each two-row group over ANY field gives

	s_i=s_{i−1}+x−y,
	w_i=1−s_{i−1}−x.

Thus the exact projected linear condition on x,y is n(x−y)=0, and given x,y satisfying this one relation, every auxiliary value is uniquely determined. Conversely these formulas satisfy every ladder row. The same elimination works over the reals. In characteristic dividing n, there is no restriction on x,y in this affine chart; otherwise x=y. For actual binary exact words considered over the integers, x=y is necessary, all s_i=0, and every w_i=1−x. Both common binary values give a proper exact local fill.

Use the ordinary actual positive force motif with four distinct fresh labels P,F,G,J:

	(P,F,G), (P,G,J), (P,J,F).

Their true exact onehot equations imply F=G=J and 3P+2(F+G+J)=3 as integers; hence F=G=J=0,P=1 (also directly P+2F=1). These true constant pins are imposed in both fields. The positive force motif is real, not a hypothetical zero label unrelated to actual rows.

## 3. Arbitrary cross-field paired partition banks

Take any finite set-system incidence indexed by distinct memberships e=(c,u), where c is a set index in C and u is a universe/color index in U. Remove empty sets and unused colors. Require at least one membership; let m be their number. Introduce one logical x_e per membership, one y_c per set, one z_u per color. For every membership e=(c,u), attach a 3-link ladder from x_e to y_c and a 2-link ladder from x_e to z_u. All auxiliary labels fresh per ladder, shared F from the force motif.

The logical rows are proper/distinct and connected: each ladder begins/ends at F, each of its row pairs contacts x_e or the corresponding y/z, and successive rows are tied by the ladder labels; the force motif also contains F. This holds even when the set/color incidence graph has several connected components. Exact counts are

	R_log=10m+3,
	number of logical labels=9m+|C|+|U|+4.

There are 8 fresh intermediate labels per membership (5 for n=3,3 for n=2), plus x_e. The force motif has 4 labels and3 rows. Every set/color label is used by assumption, all logical labels occur in actual rows.

After the true force pins, the entire GF(2) logical homogeneous chart has independent coordinates (y_c,z_u). The 3-link ladder forces x_e=y_c; the 2-link ladder imposes no condition on x_e,z_u. Conversely arbitrary choices of every y,z give all x_e and uniquely determine all auxiliaries by the proven ladder formula. Thus no extra hidden relations and chart dimension |C|+|U|. Over GF(3) it is exactly the reverse: 2-link ladder gives x_e=z_u, 3-link imposes no relation between x_e,y_c, and all y,z independent. Same chart dimension. Offset values of x,y,z are0 at the actual common origin selecting all y,z=0 and all w=1, so the candidate homogeneous x-readout normals are coordinate vectors in the appropriate field. Auxiliary offsets remain in the full actual chart.

Apply the prior audited plain positive 21× occurrence-cloud compiler. This maps any such connected proper logical positive triple source to a connected proper square-cubic actual physical inventory N_0=21R_log: 3R payload rows and 9R clone materials, 6R private groups with 18R cloud rows and 12R private materials. The actual clone equalities follow over every field by subtracting shared-private-pair cloud rows and the verified connected clone partitions. All logical rows are thus faithfully represented; each logical solution extends by assigning one independent private phase p_g per group and q_g=1−logical clone−p_g. Choose the SAME existence-equivalent canonical p_g=0 in both fields, so every true logical binary word still extends and every physical word projects to a true logical word. Consequently the displayed full canonical affine chart and its independent parameters are exactly those of the actual physical inventory under that shared restriction. This uses the already audited compiler, not a newly generated physical stock. Extra private free coordinates in the un-restricted physical chart do not change ranks of the logical clone x_e readouts.

Choose one actual physical clone of each x_e, forming candidate bank E. In the GF(2) chart the normal x_e is the unit y_c, and in GF(3) it is the unit z_u. Thus for every H⊂E,

	r_2(H)=number of distinct sets c touched by H,
	r_3(H)=number of distinct colors u touched by H.

This realizes arbitrary pairs of partition matroids on the same actual physical candidate IDs, **before additional necessary equality saturation across fields**. In particular the expensive-rank optimum under cheap-rank budget k is precisely the ordinary maximum coverage value using up to k sets of the set system. Proof: any H touches ≤k sets and covers only their colors; conversely take all memberships of any chosen ≤k sets. For any nonnegative λ, the direct Lagrange objective max_H [r_3(H)−λr_2(H)] equals max_{J⊂C} [|⋃_{c∈J} c|−λ|J|], by enlarging H to all memberships of its chosen sets at no additional cheap rank. This is an exact expressivity statement, not a complexity reduction claim or hardness theorem. The greedy component algorithm of §1 applies on E with b=1 and gives the standard coverage approximation; an expensive-independent partition can have large D if colors have many membership copies.

Crucial boundary: true integer exactness enforces *both* ladders, so x_e=y_c=z_u for each membership. Hence all core variables in each connected set/color incidence component have one shared binary phase; different such components are independent after common force F=0. All exact logical assignments are trivial to obtain, and unique auxiliary fills described above give true canonical physical words. Full true-affine equality saturation would identify these x,y,z readouts in BOTH fields and eliminate this arbitrary pair-partition phenomenon. A real row-chart equality calculation already detects these relations here; this is NOT a full-affine-saturated obstruction (unlike the earlier Fourier mode carrier), nor does it force any solver difficulty or near-defect gap. It merely shows that arbitrary set-coverage objectives can appear in *unsaturated* actual cross-field rank-discordance optimization, despite their raw algebraic source being extremely simple. The prior simultaneous 5-power exact-repeat lift would preserve these pre-saturation binary/ternary actual ranks if applied, but no new lift was constructed and no fixed-gap statement is made.

## 4. Fixed logical controls only

Reproduction: c4-actual-logical-characteristic-two-three-ladder-pair-partition-cross-field-rank-coverage-replay-20261228.js. It generates four fixed small logical set systems and verifies exact proper/distinct/connectivity and counts, full homogeneous chart dimensions by Gaussian elimination over GF(2),GF(3), and every subset of candidate memberships against both partition ranks. It also checks all true component modes by actual integer row evaluation, and characteristic101 kernel dimension equal to number of true component phases.

Four logical controls use (m,|C|,|U|)=(6,3,4),(8,4,4),(9,3,3),(7,4,5), with rows63/83/93/73 and labels65/84/91/76, d2=d3=7/8/6/9, d101=1/1/1/2. True logical mode counts2/2/2/4, 770 integer row checks, 312 proper logical rows, and 960 subset-rank checks PASS. The last control has two disconnected set/color incidence components while the actual logical row source remains connected via F. These are source-level finite controls only, not an additional physical inventory or highgirth experiment.

No general small cheap component rank, low rank-cost cover, favorable cross-field query comparator on saturation, fixedgap transfer, or NP inclusion follows.
