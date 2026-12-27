# Actual normal-line degree-two matching, parity-Pfaffian rank backdoors, and a strict cubic carrier

C4, 2026-12-27. Ordinary native exact-one incidence mathematics. The main theorem is a randomized fixed-parameter algorithm in the measured dimension of a rank-pin backdoor to degree-two normal-line incidence. It retains arbitrary extra affine equations caused by the pins. A connected genuine cubic family has backdoor rank exactly one and growing GF2 chart dimension. A single separately authorized structural diagnostic on the fixed 40,320-row stock gives three actual hub pins, eight disjoint residual planes, and no residual extra linear relations; no objective search or new target-word computation was made in this diagnostic.

## 1. Actual chart and local weighted plane menus

Let the original physical native inventory have N materials and N proper rows, each material occurring in precisely three rows. A row is required to have exactly one selected material. Work on the actual GF2 odd chart Ax=1, optionally with verified affine restrictions Cx=c. Every word in this chart has physical row counts one or three. Its odd defect objective Q is the number of physical count-three rows (or a specified nonnegative integer sum of their actual row weights). Identically good and identically defective rows are retained as known constants. We assume a nonempty chart; its emptiness is exactly recognized by Gaussian elimination.

Take a particular actual word and a homogeneous basis K=ker[A;C]. Let f_v in K* be its material normals, keeping the actual affine offsets separately. The set G of distinct nonzero normals is the line list. Each material bit equals its actual offset plus homogeneous line evaluation z_g, or is constant for zero normal. The normals span K*. A physical row projects to zero, one, or two-dimensional normal span because its three normals sum to zero. Rank-zero row costs are constants, rank-one costs are unary, and every rank-two row has precisely the three distinct nonzero lines of its two-dimensional GF2 plane. The allowed homogeneous line tuples are the four even tuples. The actual cost of each of the four is obtained by evaluating the original three affine material bits; precisely one tuple is defective. If many actual rows share a plane, sum all their actual costs. This produces an arbitrary finite nonnegative integer four-entry even plane menu, not a relaxation. Distinct physical row IDs and multiplicities are not thrown away.

We reference the exact line-relation theorem in the immutable companion:

c4-benign-native-actual-normal-line-dependency-complete-coordinate-alias-chart-private-guarded-phase-universal-ANF-recourse-extra-linear-constraint-OR3-ladder-proof-20261227.md

Let pi send material unit coordinates to the corresponding nonzero line unit, or zero. The full space of dependencies among the actual normals equals pi rowspan[A;C]. Thus the evaluation space of G is exactly the simultaneous equations of all actual projected rank-two plane relations plus the projected extra equations pi C. Their right-hand sides are zero in homogeneous line coordinates with a verified chart origin. All affine physical offsets remain in their nonlinear menus. For the full odd chart or a chart additionally defined only by material coordinate pins and signed material aliases, the extra projected equations vanish, because their normal classes are respectively zero or equal. For arbitrary additional affine pins, these projected equations MUST be retained. They have rank at most the number of independent extra equations used.

More generally, we may start from any explicit, verified finite line-chart description with true local even plane menus, unary menus, and r extra independent binary equations, provided its linear relation system is complete in the above sense. In a reduced chart obtained by safe two-private-line elimination, one may equivalently compute the extra relation rank directly from the actual remaining normals and retained plane relations. Every original full word and retained profile is then related by the verified private extension theorem; this is not an assumption that arbitrary restrictions have no extra equations.

Define the fanout of a nonzero normal line to be the number of DISTINCT rank-two planes containing it. Unary menus do not contribute to fanout. Different physical rows on the same three-line plane contribute to its menu, not to the number of ports.

## 2. Exact weighted graph matching at fanout at most two

Suppose each actual line belongs to at most two distinct plane menus. We construct an ordinary undirected matching problem with required and optional vertices, actual weighted costs, and r parity labels. The construction directly represents every actual line evaluation. B4's previously verified general three-port required-matching table is a complementary primitive; here each plane has even parity, so a particularly elementary triangle suffices.

For each distinct plane create three distinct port vertices, one for each constituent line. Every port is required to be matched. Let c(000) be the cost of the all-zero homogeneous line tuple, and c(110), c(101), c(011) the costs of the three other tuples, in the port order. Add the constant c(000) to a global objective offset. Insert the three internal edges between the port vertices: the edge joining ports i,j carries cost c(e_i+e_j)-c(000), where e_i is the i-th three-bit unit. These costs may be negative, but they are known integers.

The external status convention is important: an external line edge is present in the matching exactly when the corresponding line value is ZERO. Thus a port not matched externally must be matched internally and represents bit ONE. The set of such internal ports has cardinality zero or two. If all three ports are externally matched, all bits are zero and the internal cost is zero. If precisely two are not externally matched, those two must be paired by their specific internal edge. No other status is feasible. Adding the offset gives exactly the given even plane menu, for all four possibilities.

Realize one external edge for every distinct line:

* Fanout two: join its two genuine plane ports by one edge.
* Fanout one: join its single port to a new optional private vertex.
* Fanout zero: create an edge between two new optional private vertices.

No extra sharing of ports or private vertices is permitted. The same chosen external edge realizes the actual common zero status of both endpoints in the fanout-two case. Every combination of line bits satisfying all plane parity equations gives a required-saturating matching by exactly these external statuses and the prescribed internal pair edges, and conversely every such matching gives one such line evaluation. Fanout-zero lines are included even if relevant only to additional affine equations or a unary cost.

Sum the unary costs for line g as u_g(0),u_g(1), adding u_g(1) to the global offset and putting u_g(0)-u_g(1) on its external edge. Include all known physical constant costs. The matching cost plus the offset is now exactly the actual sum of all plane and unary costs.

Let Bz=0 be a basis of the extra homogeneous line relations (the same argument works with nonzero right-hand side). Put the column B_g, an r-bit label, on line g's external edge, and zero label on internal edges. Since z_g = 1 + 1_{external edge chosen} over F2, the XOR sum of chosen edge labels must equal B times the all-ones line vector. This is the precise desired matching parity. It enforces ALL remaining true linear equations. No local-to-global consistency assumption has been made beyond the verified complete line equation system.

### Ordinary perfect matching conversion

Duplicate the entire graph. Keep its original required/optional vertex designation in the first copy and make a second copy with the same graph edges, but zero costs and zero labels there. Add one zero-cost, zero-label edge between each optional vertex and its corresponding duplicate. Do not add these edges for required vertices. Now seek an ordinary perfect matching on the doubled graph.

Any first-copy matching saturating all required vertices extends to a perfect matching: mirror its chosen edges in the second copy, and connect each unmatched optional vertex to its unmatched duplicate. Conversely, any perfect matching of the doubled graph, restricted to the first-copy internal edges, saturates every required original vertex, because such vertices have no cross-copy edge. All its original-copy costs and parity labels are exactly those of the restricted matching. The second-copy choices carry no objective or parity. Hence existence and optimal cost are preserved, and actual line readout is immediate. Parallel edges, if any, can retain separate IDs. This conversion does not assert a one-to-one correspondence of optimal matching witnesses; only existence, cost and actual backfill are needed.

If there are no extra relations (r=0), ordinary minimum-weight perfect matching suffices. With the known objective offset, this is a deterministic polynomial-time minimum actual defect solver on the specified chart. For unweighted physical native defect count zero one can also use arbitrary feasible perfect matching in the corresponding zero-cost menu system, but the finite weighted formulation is more useful.

## 3. Exact parity and cost support by randomized Pfaffian coefficients

The following elementary polynomial identity supplies a randomized 2^{O(r)} poly(N) backend even for extra equations. It is a support test with genuine matching reconstruction, not an approximate count or a claim that Walsh signs have positive probabilities.

Consider the doubled graph with 2m vertices. Each perfect matching has exactly m edges. The integer edge costs may be signed; shift all by the same known nonnegative integer H so the shifted costs w_e are nonnegative, and subtract mH at the end. For the unweighted physical objective all original menu costs are between zero and N, so shifted edge costs are O(N) and the total possible degree D=m max_e w_e is polynomial in the input length. The backend is also valid with an explicit polynomial bound on the numerical weighted costs. We do not claim polynomial dependence solely on bit size for arbitrary exponentially large weights.

Work over an odd prime field F_p, choosing p>D and p>3m (or a larger constant factor), and at least three. Such a polynomial-size prime can be found by brute primality testing in a suitable polynomial interval using Bertrand's postulate. Assign one independent formal variable t_e to every actual edge, including the duplicate and cross edges. For character chi in F2^r form the skew-symmetric matrix whose i,j upper entry is

    sum over edges e from i to j: t_e s^{w_e} (-1)^(chi dot label_e),

with lower entry its negative. Its Pfaffian expands exactly as

    sum over actual perfect matchings M:
       sign(M) product_{e in M} t_e
       * s^(sum_{e in M} w_e)
       * (-1)^(chi dot XOR_{e in M} label_e).

This is the defining Pfaffian pairing expansion; the sign is from the vertex order and is always +1 or -1. Summed parallel edges expand into separate variables as required. For desired parity tau apply the binary-character projection

    P_tau(s,t) = 2^(-r) sum_chi (-1)^(chi dot tau) Pf_chi(s,t).

The inverse of 2^r exists in the odd field. Orthogonality of binary characters gives precisely the sum over perfect matchings with XOR label tau. For a fixed integer cost w, the coefficient of s^w is zero as a polynomial in the independent edge variables iff there is NO such perfect matching with that cost and parity. To prove the nontrivial direction, every matching contributes its own distinct squarefree monomial in the actual edge variables. Different perfect matchings have different actual edge sets; each coefficient is +1 or -1 and nonzero modulo p. Hence there is no formal cancellation. The degree in t is m.

Choose all t_e independently uniform in F_p. If a genuine matching of the specified parity at a fixed cost exists, the associated nonzero coefficient polynomial has probability at most m/p of evaluating to zero, by the elementary multivariate polynomial identity bound. This bound is proved inductively by viewing a nonzero polynomial as a polynomial in its last variable and charging the leading coefficient zero event; no assumptions on matching multiplicity are needed. Thus, in particular, the actual optimum cost coefficient is nonzero with probability at least 2/3.

For fixed sampled t, compute the univariate polynomial P_tau(s,t) exactly by evaluating at D+1 distinct field points, computing 2^r Pfaffians per point, and interpolating. Each Pfaffian numeric evaluation is polynomial by ordinary alternating Gaussian elimination: if a nonzero off-diagonal pivot exists, simultaneously permute it to the first pair, clear its couplings by congruence, factor its two-by-two alternating block, and recurse. Sign changes under permutation are known. If a nonempty remaining block has no off-diagonal pivot its Pfaffian is zero. Every field operation and interpolation has polynomial bit complexity. The least nonzero coefficient gives a cost that actually exists, because a formally zero coefficient cannot evaluate nonzero. If the true optimum coefficient was nonzero, it is exactly the optimum.

**Exact reconstruction at the same sampled values.** Keep the working graph and the same edge variables evaluated at the same field values. Fix a vertex not yet paired. Partition its current perfect matching family by the actual incident edge used at that vertex. Each subclass is represented by deleting all other incident edges there, with the vertex order unchanged. At the fixed desired cost and parity, the sum of the numerical coefficient values for these subclasses is the working coefficient value, which is nonzero. Thus at least one subclass has nonzero coefficient. Compute these exact values using the same interpolation procedure, choose one nonzero subclass, and continue. This preserves a nonzero coefficient at each step and never assumes independent recomputed samples. After polynomially many incident-edge tests all vertices are fixed in a genuine perfect matching. No self-reduction union bound or approximate feasibility test is needed. The physical word is recovered from its actual line status, checked against every original affine equation and material row, and its objective recomputed. The scalar support-polynomial randomization cannot produce a false accepted word.

Consequently the backend is one-sided randomized for existence of a matching of a desired cost/threshold, or returns a verified feasible word attaining the exact optimum with probability at least 2/3 whenever a feasible word exists. Infeasible exact queries never produce a false positive. Failure to find a witness after bounded trials is not a deterministic infeasibility proof. Independent repetitions amplify the probability. Runtime is 2^{O(r)} times a polynomial in graph size and in the numerical cost bound. This uses standard Pfaffian and polynomial support identities; the new part is their integration with the actual native normal-line chart including arbitrary projected affine equations.

## 4. Mechanical acquisition of a low-dimensional fanout backdoor

Start with the true homogeneous chart K of the full odd system or a system with a fixed measured number r0 of additional projected relations. Let P be a subspace of K*, representing additional affine queries, initially zero. Upon specifying values of an independent basis of P, the restricted homogeneous normal space is canonically the quotient K*/P, and all actual normals are reduced mod P. The resulting geometry is independent of the affine values. Every rank-two physical plane in this quotient is obtained from an actual physical row, and plane menus are recomputed using the actual affine offsets in that branch. All branches of independent query values are affine-consistent before nonlinear constraints: P has the stated rank as a subspace of K*.

Call P a fanout backdoor if the distinct projected rank-two physical planes have maximum normal-line fanout at most two. This is exactly mechanically checked by Gaussian reduction and a dictionary of projected line triples. No true target is needed for the check.

Suppose a comparator P* of dimension at most k with this property exists. The following deterministic structural search either finds some backdoor of rank at most k or certifies that no such backdoor exists; certification concerns this parameter, not physical exact satisfiability.

At any current P, if it passes the fanout test, stop. Otherwise choose any actual nonzero projected line shared by three DISTINCT projected rank-two planes, and choose three such planes by a fixed ordering. In the current quotient let U be the span of these three planes. They all contain the common nonzero line; each plane has dimension two, so dim U<=4. There are at most 15 nonzero vectors in U. Branch by adjoining the representative of each such nonzero vector to P. Each branch increases rank by one. Stop unsuccessfully at rank k if it still fails the test.

To prove completeness, follow a branch with P subset P*. If (P*/P) intersect U were zero, the further quotient by P*/P would be injective on U. The three actual planes would remain rank two, remain distinct, and have the same surviving nonzero common line. Their physical row witnesses remain present, so the comparator would still have fanout at least three, contrary to its definition. Hence there is a nonzero intersection vector in the enumerated branch bank. Taking its preimage keeps P subset P*. This proves the successful path by induction on rank. We do NOT claim that the degree-two property is monotone under arbitrary further pinning; an unrelated quotient can merge two lines and increase fanout. The proof only compares along a path contained in the one hidden comparator subspace.

Once ANY successful P is found, enumerate all 2^dim P independent values, not just a guessed target-compatible phase. In each actual affine branch retain the complete projected relation system. Besides the original actual row triangles, there are at most r0+dim P extra independent rows due to the original extra constraints and our new parity queries (a query normal can be represented in actual material coordinates since they span K*). The extra rows are explicitly projected by the exact pi map of §1; some may vanish. Run the backend of §§2–3, reconstruct its word, and verify every original row and the cost. Return the best actual witness over all branches.

In the unweighted native case, the resulting running time is 2^{O(k+r0)} poly(N): at most 15^k structural nodes, at most 2^k value branches after a successful backdoor, and at most 2^{k+r0} characters per matching support computation. For an overall optimum guarantee only the one fixed affine branch containing an actual optimum needs its optimum coefficient to survive; its success probability is at least 2/3. Every word from other branches is verified and cannot improve below the true optimum. Thus no exponential union over probabilistic branch failures is needed for the success guarantee. A failure to acquire a backdoor is a certified parameter failure and gives UNKNOWN for unrestricted exact decision. A random failure in matching support is not a deterministic NO.

On the full odd chart r0=0. With k=O(log N) this is randomized polynomial time, and with k=O(log^2 N) randomized quasipolynomial time, conditional on the verified parameter. We have no generic bound of either size. The statement is a conditional exact physical optimization theorem, stronger than merely a near rounding of its relaxation.

### Paid plane-owner extension

One can also omit selected nonlinear physical plane costs while retaining all actual linear parity constraints. Define original owner groups as distinct original rank-two normal planes on the given chart, with the physical row IDs and weights in each group. A comparator now consists of a rank-at-most-k pin subspace P* and a union of at most h such original groups of total physical row mass at most q. It is required that, after omitting their nonlinear costs, the retained projected rank-two plane groups have fanout at most two. Omitted rows' true parity relations are NEVER dropped from the evaluation chart. Initially rank-one and rank-zero objectives can remain since they cause no fanout obstruction.

At a structural witness of three distinct retained current plane groups, branch as before on at most 15 rank directions, or omit one of the three current groups (all of its still-retained original physical owner groups). Charge the actual original row mass once, and keep the omitted group relation as an extra linear relation. In the current quotient all physical rows of a current group have the same projected ternary relation; further quotienting preserves equality of these relation images. Thus each omission operation adds at most one extra independent relation at the final chart, not one per physical row. Bound the number of omission operations by h and total physical mass by q.

For a comparator path with current P subset P* and paid original groups subset the comparator's groups, if the intersection test in U succeeds there is a permissible rank branch. If it fails, all three current witness planes remain distinct and rank two after the comparator's further quotient. The comparator must omit all physical owner groups in at least one current group, or all three would still occur. Therefore that omission is permissible and removes at least one additional original group of the comparator. This proves the path within k rank increments and h omissions, with budget q. No bound is claimed on the number of physical rows per omitted group. The number h is the original-plane group support bound; it is not silently replaced by the number of groups in the final projected quotient.

When successful, the extra parity rank is at most r0+k+h, since each paid deletion operation contributes at most its one retained projected linear triangle in addition to the pin equations. The retained problem is exactly solved on all affine branches by matching as above. With actual full words and nonnegative physical row losses, optimum full-chart defect <= actual returned defect <= optimum full-chart defect + q, whenever the matching backend finds the retained optimum. The first inequality is feasibility; the second follows because the original optimum is an available retained competitor and the omitted physical mass is at most q. Structural search and parity matching take 2^{O(k+h+r0)} poly(N) time in the unweighted physical case. This is again conditional on the comparator; it is not a universal paid rank guarantee.

For the usual unweighted native legal threshold W<=N/3 and N divisible by three, any returned odd word with Q count-three rows has 3W=N+2Q. Remove exactly W-N/3=2Q/3 selected material bits, using any deterministic rule and verifying original row counts. The initial parity defect count is zero; each removal changes parity in exactly three actual rows. The final legal parity defect D is therefore at most 3(2Q/3)=2Q. In particular on a true YES input a retained optimum of zero gives D<=2q. If the promise requires D>=epsilon N on NO, an actual verified legal word D<epsilon N is a YES certificate under that promise. This provides conditional near acceptance, not a proof that an arbitrary input has few paid groups, or that an unverified stochastic failure is NO. Exact weight divisibility can be checked directly.

## 5. Strict connected proper native cubic family with backdoor rank exactly one

This family is an analytic actual inventory, not a synthetic collection of normals. It explains how degree-two line geometry can be acquired without supplying the hidden paired decomposition. Let G be any connected simple three-edge-connected cubic graph on n divisible by four vertices. A concrete unbounded example is the prism with two cycles of even length 2m>=4 and the 2m rungs matching their vertices, so n=4m. Its three-edge-connectivity follows directly from cuts: a nontrivial split in both layers crosses at least four cycle edges; a split in only one layer crosses at least two cycle edges and at least one rung; if neither layer splits, the only nontrivial cut separates the two whole layers and crosses every rung. The graph also has an evident perfect matching consisting of all rungs. A general three-edge-connected cubic G is used only where its stated hypotheses hold.

Choose any orientation of every graph edge. For each edge e create two physical material copies A_e and B_e. For each graph vertex v create three physical rows indexed 1,2,3, and arbitrarily assign its three distinct incident edges distinct minority row indices. The tail endpoint of e uses A_e in its two nonminority rows and B_e in its minority row. The head endpoint uses B_e in its two nonminority rows and A_e in its minority row. Each physical row contains exactly one material from each of its vertex's three incident graph edges.

Every physical row is proper. Rows at one vertex differ by their specified minority edge, so are distinct. Different graph vertices in a simple graph share at most one incident graph edge, hence their row material triples cannot coincide. Each material has degree exactly three (two at one vertex plus one at the other). There are 3n physical rows and 2|E(G)|=3n physical materials. The incidence graph is connected: any pair of rows at the same graph vertex share the majority material of the third incident edge, and each graph edge provides shared actual materials joining its endpoint row groups. Thus this is a genuine connected proper cubic inventory. Its base girth is small; no high-girth assertion is made about this raw base.

Let x_e be the selected bit of A_e, and set d_e=A_e+B_e over F2. The XOR of rows r,s at a vertex is exactly d_{e_r}+d_{e_s}=0, where e_r,e_s are their minority edges. Hence every incident d_e is equal, and by graph connectivity they are one common bit d. Conversely if all d_e=d, the three parity row equations at vertex v reduce to one equation,

    sum_{e incident v} x_e + (indeg(v)+1) d = 1.

Here indeg denotes the number of graph edges oriented into v; each head majority contributes d and the unique minority in each row contributes d. The graph edge-incidence matrix over F2 has rank n-1: its left annihilator consists exactly of constant vertex vectors by connectedness. The sum of the displayed right-hand-side conditions is consistent for each d, because n and |E|+n are both even when n is divisible by four. Thus d is not forced in the full odd chart, and its homogeneous dimension is

    (|E| - (n-1)) + 1 = n/2 + 2.

When d=0, the homogeneous subspace is the ordinary binary cycle space of G. Each actual material pair A_e,B_e has the same edge coordinate normal on this subspace. Those edge normals are nonzero and pairwise distinct: a zero edge normal would say the singleton edge vector lies in the cut-space annihilator of the cycle space, giving a bridge. Equal normals for distinct edges would say their pair lies in the cut space, giving a two-edge cut. Both contradict three-edge-connectivity. The actual rank-two plane at vertex v is exactly its three distinct star edge normals, and different vertices have distinct star triples because the graph is simple. Each line occurs at exactly its two graph endpoints, so fanout is two. The same homogeneous quotient geometry holds on the affine branch d=1; only the physical menu offsets differ.

Before pinning d, all 2|E| physical material normals are distinct and nonzero. For materials from different graph edges, restriction to the subspace d=0 distinguishes their normals. The two material normals from a single graph edge differ by the nonzero functional d. Since each actual physical row is proper and has three distinct nonzero homogeneous normals summing to zero, each gives a rank-two plane. Its three-line set determines the plane over F2. As all actual physical row triples are distinct and all material normals are distinct, all these planes are distinct. Each physical material occurs in precisely three rows, so EVERY line has fanout three. In particular rank zero fails the fanout criterion. The one-dimensional pin subspace spanned by actual d succeeds, and the minimum fanout backdoor rank is exactly one. This is a strict separation from large chart rank: n/2+2 may grow without bound.

There is an actual exact target when G has a perfect matching: take d=0 and x_e its selected-edge indicator. Then each vertex chooses exactly one graph edge, and all three physical rows there have count one. In contrast a d=1 word has exactly one selected material per edge pair and weight |E|=3n/2>N/3=n, so cannot be exact. The general algorithm does not need to know or assume this target: §4 acquires a rank-one fanout backdoor from the raw rows without graph labels, and evaluates both independent affine bit values for whichever backdoor it acquired. The prism provides an explicit connected family with genuine exact targets. The construction is not a reduction from arbitrary NP; it is an honest strict positive control for this structural parameter.

### Conditional typed high-girth lift transfer without hidden chart labels in the solver

Let a verified typed lift of this actual base (or any base with a fanout backdoor of rank k0) have homogeneous odd tangent K_full and the repeated base tangent K_rep embedded by the supplied incidence-cover typing. Let e=dim K_full-dim K_rep be the actual excess GF2 nullity. All repeated base directions are in K_full simply because each lifted physical row has its base incidence type. The annihilator of K_rep in K_full* has dimension e. Quotienting by it gives the actual base normal space: each lifted material normal restricts to its base material normal. Add any lifts of a base backdoor's k0 independent directions to this annihilator, producing a subspace of rank e+k0. On the resulting quotient, all distinct projected rank-two planes are precisely those of the base after the base pins. This is true on every affine branch even if affine offsets of physical copies differ, since grouping is geometric and physical menus retain their true offsets and costs.

It follows that every such verified lift has an actual fanout backdoor of rank at most e+k0. The raw acquisition of §4 does NOT need access to the hidden lifting types, the base, or a repeated target; the typing proves the small-parameter existence, and the backend solves all affine cosets of its own acquired pin subspace. For the strict family just constructed, k0=1. In particular the conclusion applies if the separately and independently audited general proper-cubic rank-light/logarithmic-girth typed lift construction is applied, and its actual output is accepted with verified small e. See NAV's generic iid cubic lift profile/repair proofs, including root-b2-native-iid-cubic-lift-robust-entropy-separated-cycle-ranklight-switch-repair-joint-distribution-proof-NAV-20261227.md. This note does not repeat that existence proof, certify a new lifted stock, or assume arbitrary raw high-girth inputs are rank-light lifts. It does not assert fixed-gap amplification merely from rank control.

## 6. Single fixed actual N=40320 structural hub-pin diagnostic (no optimization)

Root authorized only one additional structural calculation on the exact previously verified post-lattice chart: after the already certified exact removal of 96 planes having two genuinely private lines, pin exactly the three original giant line normals of frequency 16. No alternate pin bank, no RHS tuning, no optimization, and no new target-word search were permitted. This diagnostic obeyed that restriction.

The fixed raw inventory SHA-256 is 245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e. The previously frozen actual chart manifest is nav-fixed-N40320-post-chart-independent-readout-manifest-20261227.json. Its eight type/map fragments were previously checked against their exact manifest SHA values. The full chart has actual dimension 307. The giant active component contains 128 rank-two defect plane representatives (weight 72 each), 243 distinct normal lines, relation rank 128 and actual rank 115. The original frequency histogram is 192 lines of frequency one, 48 of frequency three and three of frequency 16. The safe private projection leaves 32 genuine residual plane representatives and 51 shared lines of rank 19. Its prior complete exact 19-bit enumeration returned zero exact profiles and minimum odd physical defect 72, with actual full-row checked backfill. Root independently verified the legal trim of that existing word, D=96. The original evidence and immutable replay remain separate; this diagnostic does not re-evaluate their objectives.

Using the exactly same actual normal-line IDs as the prior replay, the predeclared pin list was IDs 6, 13, 35, respectively the hexadecimal homogeneous normals

    100000000000000000000000000001
    80000
    200800000000000000000000000

in the prior observed-chart basis. Their rank is three. In the quotient of the actual 51 shared normals by their span, all remaining calculations were exact bitset Gaussian row reduction. The results were:

* Original shared normal count/rank: 51/19.
* Projected nonzero distinct normal count/rank: 24/16.
* The 32 residual physical plane types project to 24 rank-one menus and eight rank-two menus; none is rank zero.
* All eight rank-two planes remain distinct. Their line supports are pairwise disjoint: the projected plane fanout histogram is exactly {1:24}.
* Each of the 24 projected nonzero lines has exactly two original shared line IDs in its alias class, and exactly one of the 24 rank-one residual menus has that line as its projected normal.
* Actual rank of the eight residual ternary line relations is eight. The complete projected dependency dimension is 24-16=8. Thus the extra relation rank is exactly ZERO.
* Consequently after fixing any of the eight possible independent hub-bit values, the residual chart is precisely eight independent four-state even plane menus, with one actual unary menu per line. All retained original physical penalties are local on those planes. This is a structural conclusion based on the complete real input-derived normal relation space over GF2, not an assumption about a planted decomposition.

For reproducibility the eight ternary physical defect type IDs and their new projected line triples (first-occurrence ID order within the retained list) are:

    1:   0,1,2
    7:   3,4,5
    12:  6,7,8
    83:  11,14,15
    108: 9,16,17
    122: 13,18,19
    172: 10,20,22
    186: 12,21,23

The projected unary type IDs to projected line IDs are:

    2:1, 8:4, 10:6, 15:3, 21:9, 29:10, 30:11, 31:12,
    35:0, 37:13, 84:14, 86:15, 105:5, 121:18, 125:16,
    160:20, 161:19, 163:21, 164:7, 170:22, 178:23,
    179:17, 180:2, 183:8.

The alias pairs, in projected line order, are:

    (3,58), (1,5), (4,194), (10,25), (11,14), (12,74),
    (17,18), (21,155), (22,170), (29,30), (46,47), (48,49),
    (50,51), (61,62), (26,102), (101,84), (137,145), (138,71),
    (77,139), (142,152), (9,179), (112,182), (189,105), (163,160).

The complete new immutable diagnostic-only replay is

c4-fixed-N40320-predeclared-three-frequency16-line-pin-residual-fanout-rank-diagnostic-only-replay-20261227.py.

It reconstructs the exact raw/chart-derived normal list and previous private structural projection from the fixed raw and chart manifest, then performs ONLY the prescribed quotient. It does not enumerate the prior 19-bit residual objective, compute a new optimum, or produce a word. The bitset diagnostic above was executed on the already stored, raw-derived actual chart objects; the standalone Python replay has been supplied for independent reproduction. The actual objective and word remain those of the separately frozen and independently verified earlier replay. This is a strong source-independent structural explanation on one fixed stock, not a statement about arbitrary inputs, or a proof that all its high-frequency directions could have been found under another chart.

## 7. Scope

The algorithm is exact on a verified actual line chart whenever a small fanout backdoor exists, including full physical cost optimization and actual material reconstruction. Extra parity constraints from arbitrary pins and paid owner omissions are enforced by an algebraic support oracle with explicit true matching extraction. The strict rank-one cubic family and its conditional rank-light lift transfer are positive analytic scope. The fixed hard-stock diagnostic exhibits a still stronger eight-disjoint-plane decomposition after three fixed measured pins. None establishes a universal small rank or paid mass for native logarithmic-girth YES inputs or arbitrary NP instances.
