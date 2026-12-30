# Exact physical-weight versus retained parity-defect Pareto DP, with direct raw legal lower certificates from verified projection loads

NAV, 2026-12-28. Composition of the audited deterministic paid bicircular/blockwise acquisition and prior actual proof-load projection. Graph's separate exact weighted resource matching and C7's other local soft factor optimizers credited; this theorem concerns a structurally acquired bounded-cycle factor/block backend and the two-sided direct physical gap transfer. Graph confirms this is distinct from its matching resource oracle. No generic bounded raw projection load or favorable structural parameters; no raw stock.

## 1. Actual soft owner tables and measured structural acquisition

Start with a verified actual target-covering bit-label chart. Each physical material selected bit is a known actual offset of one binary label bit or a fixed constant, and each actual row is a proper cubic count row on three physical material IDs. A possibly coarser representation, or relaxed paid representation, is allowed; a bit assignment in it need not satisfy the full odd chart. For the *upper* theorem, target coverage/verified existence reduction is sufficient. For the unrestricted raw lower theorem Section 4 will require a stronger all-word projection certificate.

Group actual physical row IDs into declared owner atoms, with disjoint ownership and actual integer multiplicities. For each atom retaining all its actual physical rows, tabulate for EVERY local label assignment its true local parity-defect cost

d_f(y)=# { r owned by f : the actual selected count at r is even }.

For cubic selected count c_r∈{0,1,2,3}, even means 0 or 2, exactly the native complement-parity bad row; this is not the count-one-defect indicator at count 3. The table is on the actual distinct label IDs in the scope with constants/offsets substituted. Arity at most three makes full table enumeration constant per row/group of such scope. For larger declared groups, require the complete soft table explicitly (runtime measured in this size, not merely size of a smaller allowed hard table). Necessary unary/constant actual rows are kept as soft unary/constant cost tables for the lower theorem, unless they are identically satisfied by every chart word; we do not reject a nonexact tuple only because a perfectly exact target would not use it. Fixed bit choices within the chart are handled separately by the all-word projection condition.

Apply any of the proved exact structural acquisition comparators to choose retained atoms: ordinary global cycle cap, bicircular excess cap, per-original-cyclic-block cap, or the coupled demand-two local-budget extension. Structural acquisition depends on scopes and actual owner weights, not on hard versus soft tuple costs. Verify actual retained owner list and paid weight P; all paid rows remain available for direct physical verification. Constant/unary owners that cause no cycles can always be retained, counted once. The acquired retained incidence graph has either a measured componentwise cycle cap, or a measured recomputed cyclic-block cycle rank cap β≤b_max+1 from the local bicircular budget proof. We use the latter notation; the global or component theorem is the immediate special case. Bridge blocks have β=0. No new favorable pay or width assumption is asserted.

True selected material weight W is a known constant for fixed selected material bits plus a sum over actual remaining labels of nonnegative unary integer terms w_a(0),w_a(1). Specifically w_a(b) counts the actual physical selected material IDs mapped to b with their offsets. Every original material ID is counted exactly once even when some of its owner rows are paid. The sum always lies in [0,N], where N is the original number of materials/rows of the proper square cubic inventory.

The goal is the exact resource table

F(w)=min { D_ret(y)=Σ_{ret f} d_f(y) : W(y)=w },

over all actual label assignments in the stated chart, for each integer w=0,...,N. An empty weight class has +infinity entry. Paid factor rows have no soft optimization term but all their material bits and W contributions remain in the chart. F is not an assumption that the original rows' ignored dependencies still hold.

## 2. Exact polynomial-resource block-cut DP

The block-cut theorem's constant-state (or explicit tuple-state) constraint graph can be reused with costs rather than hard factor allowed lists. A label vertex state is b∈{0,1}, with unary weight resource w_a(b) and zero defect cost. A retained factor vertex has one state per FULL local bit tuple, with zero weight resource and defect cost exactly its tabulated d_f tuple value. Edges impose equality of the tuple coordinate with its actual label state. This includes every soft tuple, even a nonexact row pattern; matching the actual label at every incidence is still an exact condition. Unary soft costs may be attached to corresponding label states or degree-one factor states; constant soft cost tables assigned once globally. If a factor is itself an articulation, its one whole tuple state must be shared by all its blocks, preserving every coordinate of its original grouped row semantics.

Use arrays indexed by total integer selected weight q∈{0,...,N}; each array entry is the minimum retained defect cost, with infinity for unreachable q. Combining independent contributions conditional on a fixed boundary state is exact min-plus convolution over resource indices. Each primitive convolution uses O(N²) integer comparisons/additions, and all finite entries correspond to actual owner counts at most N (or +infinity). We can truncate weight index larger than N: all contributions count disjoint physical material IDs nonnegatively, so such a total can never decrease later.

Root the recomputed block-cut tree of each connected component. At an articulation node, condition on each possible state (a label bit or a complete factor tuple). Min-plus convolve its own unary resource/cost array with all child-block message arrays at that state. Assign each articulation vertex's own unary resource and cost only there. For a block, each internal vertex not an articulation carries its own resource/cost once; a child articulation vertex contributes its full conditional array from that child's articulation message. Exclude the parent articulation's own resource/cost at this block; produce a message indexed by its conditioned state and local total resource. This construction counts every vertex term exactly once. Every incidence edge constraint occurs in its unique block. Thus the conditional independence needed for min-plus convolution is actual disjoint ownership, not assuming different assignments on a shared label or factor state.

To compute one block message at a parent state, pick actual label endpoints of its non-tree incidence edges in a spanning tree, at most its cycle rank β≤b_max+1. Branch on both values of the deduplicated chosen label bits, including forced compatibility with the parent state as appropriate. Removing these pinned label vertices leaves a forest of remaining incidence edges, and restrict each neighboring factor vertex state to agree on every removed incident coordinate. The pinned label's conditional resource/cost array, including any child articulation contribution, is combined once at its fixed state.

Within each remaining tree use usual exact finite-state min-sum messages, now arrays on weight q: conditional on a vertex state, convolve its own resource/cost array and all child messages; in a message to a parent state minimize over compatible child vertex states separately at every resource index. At a root minimize over its own allowable states. Edge compatibility is the actual equality of one factor bit coordinate and the label bit. Factor states carry complete tuples and any existing child articulation messages, so this tree optimization handles arbitrary such table costs exactly. Sum independent trees and removed pinned vertices by convolution. Minimize pointwise over all feedback-bit branches, retaining an actual backpointer for each finite entry. Bridges/isolates are the same special case with no feedback branch. Parent articulation state choices are explicitly enumerated from its actual domain, never identified across different states.

At the root block minimize over its remaining states. Combine connected components and fixed physical resource/cost constants by convolution. This yields exactly F(w): every chart assignment supplies its unique actual local tuple states and feedback bits and is included; every compatible recovered state system gives one actual label assignment with exactly its recorded physical W and retained row defect sum. The resource, actual owner cost, and state consistency are thus literal, not an LP relaxation.

If full tuple-domain sizes are explicitly measured, the total procedure is deterministic

2^{b_max+1} poly(N, actual full soft-table encoding).

There is only a polynomial resource factor and a polynomial count of states per explicit table; component and child block combination uses convolution rather than multiplying branch counts. For ordinary global/component cycle cap the same proof without intermediate block nodes gives its corresponding exponent. This also applies after coupled whole-owner selection across blocks: recomputed blocks obey exactly the same local β bound, and full-state factor articulation handles the coupling.

## 3. Constructive physical upper with paid budget

Put B_0=floor(N/3). Define the monotone envelope

E(q)=min_{0≤w≤min(q,N)} F(w)

for nonnegative integer q. If E(B_0)<infinity, use backpointers to recover its exact minimizing actual physical Boolean word y. It is legal by the computed W≤B_0. On retained rows it has exactly defect D_ret=E(B_0); there are P actual paid rows, so checking all original rows gives

D(y) ≤ E(B_0)+P.

No parity-extension assumption, oddness condition or trim is needed. This is an actual legal upper certificate even outside an odd chart. If no legal chart word exists, no constructive upper is claimed. In a target-covering chart, any true exact target gives W=N/3 and D_ret=0, so true YES guarantees E(B_0)=0 and a legal word with D≤P; conversely E(B_0)>0 or infinity rules out exact targets in that chart. A positive near word is not an exact solution outside the stipulated promise.

In particular, when P<εN and the retained optimum is zero, the previous fixedgap conditional promise algorithm follows. The soft backend additionally obtains actual quantitative legal upper bounds when retained optimum is positive. This does not by itself prove a general fixed-gap lower on unconstrained physical words, because they may violate the chart's alias relations or target-only pins. That requires a separate certificate.

## 4. All-word raw projection load, directly from actual GF(2) rowspace identities

Write A for the true square 0/1 incidence matrix over GF(2), rows indexed by original physical row IDs and columns by physical material IDs. For any actual Boolean word x, define e=A x+1 over GF(2). Its Hamming weight is the native parity defect D(x), regardless of legality/oddness. We now require an audited projection that assigns chart label bits for **every** arbitrary raw Boolean x, and whose disagreement with x is certified by actual row-defect loads. In particular, arbitrary target-selecting canonical pins or existence-only branch choices are NOT automatically valid for this lower theorem.

Here is one fully mechanical sufficient projection. Every unassigned chart label has a selected actual material representative; normalize the label offset so its representative equals the label bit. For any x use those representative values as the chart label assignment, fixed chart material constants as declared, and the actual offset map to produce y=π(x). For each physical material i with representative a(i), verify an actual GF(2) row coefficient vector λ_i obeying

λ_i^T A = unit_i + unit_{a(i)},     λ_i^T 1 = offset_i.

For fixed material i with value c_i, instead verify λ_i^T A=unit_i and λ_i^T 1=c_i. For a representative itself use the zero vector. All identities are on the entire actual physical inventory, not just source labels; exact Gaussian elimination and direct equality checks are mechanical. These are real certificate requirements: if the rowspace does not contain a required alias/constant identity, this sufficient projection test fails, and we do not silently use a target-only pin.

For any raw x, actual bit mismatch x_i+y_i equals λ_i^T e over GF(2) (with fixed value or representative offset as appropriate). Thus

1[x_i≠y_i] ≤ Σ_{r} λ_{i,r} 1[e_r=1]

as ordinary integers. Define the rowwise weight-load A_r = Σ_i λ_{i,r}, counting actual material IDs once. Then Hamming H(x,y)≤Σ_r A_r 1[e_r=1], and for legal x,

W(y)≤B_0+Σ_r A_r 1[e_r=1].

For the retained defect load let deg_ret(i) count the number of retained ORIGINAL physical row IDs incident to material i (0 to 3; owners disjoint). A bit flip can change at most this many retained row parity flags; changing a set of bits changes at most the sum of their retained incidence degrees. This bound holds even though two flips at the same row can cancel, and makes no assumption of preserved oddness. Hence

D_ret(y) ≤ Σ_{ret r} 1[e_r=1] + Σ_i deg_ret(i) 1[x_i≠y_i]
         ≤ Σ_r C_r 1[e_r=1],

where

C_r = 1[r is retained] + Σ_i deg_ret(i) λ_{i,r}.

This is stronger than charging three uniformly to every flipped material and also accounts for e on retained versus paid rows. It is a true direct all-word inequality, derived from verified rowspace identities. More generally any separately certified all-word projection with these two nonnegative additive load inequalities suffices. A canonical chart requiring arbitrary nonodd/private choices is not presumed to pass. If one uses branches, an unrestricted lower may minimize over a VERIFIED covering family of such all-word projections, not simply pick the best target-only branch.

For each legal x with d=D(x) and S={r:e_r=1} (|S|=d), its projected word is included in the soft chart optimization (all nonfixed local states soft). Therefore necessarily

E(min(N,B_0+Σ_{r∈S} A_r)) ≤ Σ_{r∈S} C_r.

The cap min(N,...) is valid because W(y)≤N. The right side can also be capped at the total number N_ret of retained actual rows, since D_ret(y)≤N_ret. This inequality uses no linear parity repair of the raw word and no assertion that it was already odd.

## 5. Exact acquired joint proof-load bound on minimum raw legal D

A simple direct scalar lower follows by sorting A and C separately and summing their d largest entries. Define h_A(d)=min(N, sum of d largest A_r), h_C(d)=min(N_ret, sum of d largest C_r). Every legal x of defect d then satisfies

E(min(N,B_0+h_A(d))) ≤ h_C(d).

The smallest d in [0,N] satisfying this necessary inequality is a lower bound on the unrestricted physical legal optimum. In particular the cruder A_r≤Λ bound gives W projection overhead ≤Λd and D_ret overhead ≤d+3Λd, as expected.

We can strengthen the separate-maxima bound by retaining the JOINT attainable row-load budget, without enumerating raw defect supports. For each d∈{0,...,N} and a∈{0,...,N}, compute

T_d(a)=max { min(N_ret,Σ_{r∈S} C_r) : |S|=d, min(N,Σ_{r∈S} A_r)=a },

with −infinity if no such row subset. This is an elementary exact 0/1 knapsack over the N actual row IDs, not over chart words. Start T_0(0)=0, all others unreachable; process the rows one at a time, either omit the row or take it, increment d, set a'=min(N,a+A_r), and update value c'=min(N_ret,c+C_r), maximizing for coincident states. Using a fresh layer per row ensures each row chosen at most once. Capping at the indicated thresholds commutes with adding a nonnegative load, so no possible maximizing continuation is lost. The state count O(N²) and N transitions/layers give polynomial O(N³) arithmetic operations, with all stored capped loads and indices polynomial-bit. The uncapped input loads are exact nonnegative integers from the verified coefficients, and their caps pose no precision issue.

Every legal raw x of defect d has its actual S included among these hypothetical row subsets; S need not itself be a realizable native syndrome for the DP (allowing extra subsets only weakens a lower bound). There must consequently exist some reachable a such that

** E(min(N,B_0+a)) ≤ T_d(a). **

Thus the smallest integer d∈[0,N] for which any such state satisfies this inequality is an exact mechanical LOWER bound L_raw on all legal physical words' D. It is at least the lower obtained from the separate coordinatewise maxima because the satisfying joint state implies the cruder separate-maxima condition at the same d. It can exploit differing material and retained-incidence loads. It is not asserted that any hypothetical support where the inequality passes is realizable or yields a true word. There is always at least one legal Boolean raw word (all-zero), and the verified all-word projection ensures this necessary condition passes at its actual d, so the bound is well-defined in the stipulated chart.

Combining with Section 3 gives the direct certified interval

L_raw ≤ min_{raw legal x} D(x) ≤ E(B_0)+P

whenever the constructive upper is finite and the all-word projection certificate passes. Verify the right-hand word on all original physical rows; the left-hand value is a mathematical lower from verified exact soft tables, exact DP and actual row identities. In the identity raw chart each λ_i=0, A_r=0 and C_r=1[r retained], so E(B_0) itself is the lower (up to the same measured retained owner deletion), giving the familiar additive P gap interval directly and without alias assumptions. For any other chart robust load verification is essential. In particular, a large positive fixedgap NO lower requires suitably strong measured loads and retained optimization; an exact-NO overweight/hard feasibility certificate alone does not imply a fixed positive gap.

This is a deterministic, physically interpretable gap-facing enhancement of the acquired structural factor backend. It is not a generic polynomial solver: small retained cycle/block budget and paid weight, explicit full soft tables, and an all-word robust projection (for unrestricted lower) are genuine additional prerequisites. The theory gives no universal small loads or favorable parameter. No raw sampling or optimizer replay.