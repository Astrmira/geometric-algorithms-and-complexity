# Native odd monotone correction: independent allowed-zero sets, internal readout rank, and an exact support-minimal chart

2026-12-27, C4. A new target-free acquisition for arbitrary current odd words, removing the preceding zero-graph bipartiteness requirement. Distinguish the actual INTERNAL flipped-zero readout rank from the previous physical circuit BOUNDARY-rank random exposure. The stronger exact theorem needs a low-rank global target overlap on a mechanically obtained support-minimal odd incumbent; no universal small overlap or rank.

## 1. Actual independent allowed-zero sets preserve EVERY old good row

Let A be the actual proper cubic ternary incidence matrix, N=3m, K=ker_GF2 A. Use a fully odd actual incumbent y, W selected weight, Q actual count-three rows; every other row has count one and 3W=N+2Q. Write O for current selected materials and Z for current zeros. The actual zero-conflict graph H has vertex set Z, one edge per actual count-one row between its two zeros. Each zero has degree three, including physical multiplicities. It need not be bipartite.

Choose any actual independent set S in H. Unlike the earlier zero packing R, S is the set of ALLOWED zero flips; we pin every zero outside it to zero flip, not necessarily an independent pinned set. Use the homogeneous true kernel

    K_S = {h in K : h_z=0 for z in Z outside S}.

Every h in K_S gives a new fully odd word y xor h. More strongly, on every originally count-one row, at most one of its two zero materials can flip, since they are adjacent in H and S independent. The h-parity of that row is even. If neither zero flips, its original selected one cannot flip. If one zero flips, that original one also flips, and the row exchanges its selected material. In both cases the actual row stays exactly one. Every originally count-three row allows zero or two flips by parity, either remains count-three or becomes exact-one. Thus NO newly defective row anywhere, even though the graph H may be nonbipartite, and EVERY word in this restricted kernel is nonincreasing in W and Q.

Exact Gaussian elimination acquires K_S. For each original count-three row let d_r in {0,1,2} be the rank of its three physical flip readouts restricted to K_S. Under uniform genuine h in K_S its flip tuple is uniform on its even linear image: the probability of retaining count-three is exactly 2^(−d_r). Therefore expected number of corrected physical rows is sum_{r count-three}(1−2^(−d_r)). As already proved for actual odd charts, a polynomial first-moment CE on the free basis bits finds at least this many corrected rows, since maximizing actual gain W(y)−W(y xor h) is a linear combination of their actual material-bit expectations and equals 2/3 times corrected count. In particular a single nonzero defect projection is enough for strict improvement. This is still conditional on finding a useful independent S.

If K_S contains a true target-difference circuit C correcting Q_C original count-three rows, then every such row has nonzero projection (its indicator witnesses a nonzero tuple). Uniform CE therefore corrects at least Q_C/2 physical rows, and cannot create a new one. No generic positive direction from an arbitrary independent set.

## 2. Complete forced-one acquisition from a low internal-zero rank

Represent K by a mechanically computed exact basis, with actual coordinate readouts f_v. For any subset T of the actual zero labels Z, solve the affine pin slice

    P_T = {h in K : h_z=1 for every z in T}.

Discard inconsistent slices. In a nonempty slice compute the exact forced-one zero set

    S(T) = {z in Z : h_z=1 for EVERY h in P_T}.

This is polynomial by exact Gaussian elimination: f_z must annihilate the tangent of P_T, and then evaluate to one on any particular solution. Equivalently its coefficient belongs to span of the pin forms and its fixed affine value is one. This is a true forced-value computation on the actual homogeneous kernel, not estimating probability. If S(T) is not independent in the physical H, discard that candidate. Otherwise take its K_{S(T)} and do the verified monotone optimization of §1.

Why this mechanically acquires a hidden favorable allowed set: let x* be any true exact target (only for analysis), h*=y xor x*. Its flipped zero set S*=Z intersect supp(h*) is independent in H, because two adjacent zeros selected in x* would overfill their row. The same holds for the internal zero set S_C=C intersect Z of any one physical circuit C in the target difference decomposition. Every actual target-difference circuit is itself monotone at y: on each old count-one row the target difference either leaves it or swaps one and zero; a component takes both its touched endpoints, never two original zeros; on old count-three rows it only corrects. More generally the following argument applies to ANY monotone kernel direction with independent internal zero set S*.

Suppose its internal-zero readout rank

    r_Z(S*) = rank span{f_z : z in S*} <= k.

Choose a basis of these forms among their actual material labels T within S*, |T|<=k. The hidden direction itself is a witness of P_T, with value one on all T and S*. Every f_z for z in S* is in the span of those pin forms and takes value one on the witness, so EVERY h in P_T evaluates one on z. Conversely for any z outside S* the witness has zero, so it cannot be forced one in P_T. Hence

    S(T) = EXACTLY S*.

The argument does not require small material cardinality of S* or low boundary rank. For this correct T, restricting all other zero flips to zero retains the actual witness. Enumerate all actual anchor subsets of size <=k, use the forced-one calculation and true independent test above, and retain the best real correction. This costs N^{O(k)} poly(N). If there is a positive-gain actual target circuit of internal-zero rank <=k at this incumbent, at least one trial gives strict monotone progress (indeed at least half its corrected-row mass by §1). Repeat only with fresh checked y and graph if desired; no claim the rank premise stays true. If no successful direction reaches the chosen target, report UNKNOWN, not general NO.

Compared to the earlier uniform full-kernel circuit exposure, the parameter here is rank on the target's SELECTED original zeros (coef forms of its internal support), not the rank of all circuit materials or their outside third-material boundary. It can be favorable when that latter rank is large. The independent-set condition prevents ANY newly count-three row, rather than only improving total W.

## 3. Exact witness-branch version targeted to an actual defective material

For a useful positive target circuit C, select a current-one material v in some original count-three row corrected by C that is flipped by C (two such materials exist in a corrected row). The algorithm need not know it: loop over the actual three materials of all old count-three rows as choices of v. Pin h_v=1 in K. At a node retain this pin and earlier actual zero-label pins h_z=1. Solve the affine slice P, discard if inconsistent. Compute all its forced-one zeros S, reject if they contain an actual edge of H. If P with all other zeros h_z=0 (z outside S) is feasible, a returned h is a genuine monotone direction flipping v and hence correcting its original count-three row. One can maximize gain in K_S by the actual first-moment CE as well.

Otherwise the affine projection of P to coordinates outside S in Z does not contain zero. Exact GF2 linear algebra yields an actual set of labels T outside S with relation

    sum_{z in T} h_z = 1

valid throughout P (a dual annihilator witness for its affine projection excluding zero). This is obtained and verified by Gaussian elimination, not from a presumed target. Any direction in P must have at least one of those actual labels selected as a zero flip. Remove terms whose bit is identically zero in P; no remaining label is fixed to one (it is outside S), so each remaining variable can be pinned to one in a strictly smaller affine slice. Branch on these pin-one alternatives. Relation still has odd RHS and at least one usable label if P nonempty. Duplicate identical readouts may be combined if convenient; do not omit any truly feasible branch without the algebraic certificate.

If the initial choice v lies on a hidden positive target circuit C as above, and C has internal-zero rank <=k, the target-compatible branch path always exists. At each branching node the indicator of C satisfies the current slice, so one label of T lies in S_C and has its actual bit one. Pinning it adds one rank to the current pin space, because its value was not already determined. These rank-increasing selected forms all lie in span f(S_C). Thus at most k such zero-pin steps are needed on that path (the initial nonzero material pin may only reduce the needed count). When these zero forms span f(S_C), the forced-one set is exactly S_C by the same witness argument as §2, and setting all other zeros zero becomes feasible. Rejecting a forced-one conflict never rejects a path compatible with the independent true S_C.

This gives genuine target-free exact branch coverage for this monotone improvement task: if a favorable circuit exists, some one of the O(N) starting v trials and rank-depth<=k branches succeeds. Declare a depth cap k and optionally witness-size cap w: if w is used, the guarantee requires that such a comparator-compatible path's tested witness sets have size <=w (or simply use the maximum w of all explored witnesses). The time O(N poly(N) (1+w)^k), with w<=N, gives worst-case strict QP for k=O(log N); if measured w=polylog(N), allows the correspondingly larger k=O(log^2 N/loglog N). No universal short witness or low rank. Failure within caps is a structural search stall, not NO.

## 4. Support-minimal odd preprocessing makes a low global rank exact solver

Before the above search, perform simple polynomial actual support-only descent if desired. At current odd y, solve

    K_O = {h in K : h_z=0 for EVERY current zero z in Z}.

If nonzero, choose any nonzero h therein and toggle it. All flipped materials were selected, so actual W strictly decreases, parity remains odd, and no former count-one row can become count-three (indeed its unique one cannot flip while its zeros are fixed by even parity). Recompute O,Z and repeat, at most N strict decreases. Terminal current y is support-minimal in this exact sense: no nonzero kernel direction is supported entirely on O. This is a mechanical condition, not the claim of global optimality.

At this support-minimal y, for every allowed zero set S, projection of K_S to the material coordinates in S is INJECTIVE. Its kernel would consist of a kernel direction with every zero coordinate zero, thus supported on O, and by terminality must vanish. Hence

    dim K_S <= rank span{f_z:z in S}.

For any feasible anchor slice P_T with |T|<=k, every forced-one zero in S(T) has form in span f(T), so this rank is at most k. Therefore on this mechanically obtained support-minimal incumbent, ALL independently accepted anchor candidates have actual K_{S(T)} dimension at most k, even if S(T) has many physical labels.

Now suppose there exists any true exact target x* whose selected-current-zero set S*=Z intersect supp(x*) has internal readout rank <=k at THIS acquired incumbent. It is an independent set of H and its entire target difference h*=y xor x* is in K_{S*}. By §2 some actual anchor subset recovers exactly S*. For each accepted anchor candidate enumerate ALL its 2^dimK_S genuine homogeneous states, compute actual y xor h and original row counts, and keep the minimum W. The candidate S* contains the actual target, so the algorithm FINDS EXACT-ONE, not merely a strict or near step. All phases/neutral shifts in its K_S are included. No fresh rank premise along an improvement trajectory is needed for this conditional exact theorem. Runtime N^{O(k)} 2^k poly(N), deterministic strict QP for k=O(log N), polynomial for fixed k. Starting from all-ones is allowed; the guarantee refers to the actual terminal support-minimal incumbent after the declared deterministic descent tie choices. No general theorem that it or some target has low selected-zero rank.

Similarly when only one useful component has low rank, in support-minimal mode one may enumerate its full K_{S_C} and obtain at least its actual entire gain, not merely half by CE. More general K_S before support-minimal preprocessing may have higher dimension; the first-moment CE in §1 remains valid independently.

If an exact target difference has neutral (zero gain) circuit components, omitting any of those still gives another exact target, by independent component switching. Thus there always exists a comparator with only positively correcting components and no gratuitous neutral difference. This observation does not bound the rank of its selected-zero set.

At any nonterminal retained odd result, the independent verified legal parity output is obtained as before by exactly W−m deletions, D<=2Q; this trimmed word is not generally an odd incumbent or a packing.

## 5. Strict fixed analytic genuinely nonbipartite zero graph control

No new numerical inventory or seed run. Consider actual zero labels z0,z1,z2,z3 and five current-one labels A1,...,A5. The six good physical rows are

    (z0,z1,A1), (z0,z2,A2), (z0,z3,A3),
    (z1,z2,A4), (z1,z3,A4), (z2,z3,A5).

The remaining three rows are

    (A1,A2,A4), (A2,A3,A5), (A3,A1,A5).

All materials degree three: the z labels meet each of their three K4 edges once, A1/A2/A3 each one good and two remaining rows, A4 two good and one remaining, A5 one good and two remaining. Every row proper and distinct; the incidence inventory connected because its zero graph is connected and all others attach. N=9 (short girth, repeated pairs possible; no high-girth claim). Current y selects all five A labels, W=5,Q=3; every A touches a good row, so any h supported on A alone vanishes by that unique-one row equation. Thus K_O=0 already, support-minimal.

The actual zero graph is K4, genuinely NOT bipartite: the earlier bipartite zero-shore full-cover construction cannot apply. The target {z0,A4,A5} is exact on every displayed row. Its difference from y is C={z0,A1,A2,A3}, whose graph is K4 on those four vertices (three z0-A edges from good rows and three A-A edges from old count-three rows); hence it is one actual circuit. Its selected-zero set is just {z0}, of readout rank one (nonzero witnessed by C).

Pin h_z0=1 in the actual kernel. The circuit indicator witnesses this slice and is zero on all other zero labels, so exactly z0 and no other zero is forced one. The acquired S is a genuine independent singleton. Pin all other zeros zero. Since y is support-minimal, the actual K_S has dimension at most one by §4, and has dimension one because it contains the circuit. Thus enumerating its two actual states finds the exact target and W=3,Q=0. The actual one-anchor enumeration includes z0 automatically, no hidden favorable zero used in the solver. This proves a strict case of the new method without bipartite zero graph, not a general solver separation. The inventory differs from the previous N9 circuit-basis analytic control.

A scoped rank-lift observation, not a new theorem of existence: if an independently verified typed finite lift preserves the repeated incumbent and target, every repeated current-one material still has a good row, so its repeated odd incumbent remains support-minimal. If the full GF2 homogeneous kernel is exactly the repeated base kernel, all actual lift copies of z0 have the same readout, and the selected-zero rank remains one. More generally if that repeated kernel has real GF2 extra dimension e, selected-zero readout projection rank is <=1+e, by adjoining an extra basis to repeated forms. The conditional exact solver then applies on the actual lifted rows given that verified incumbent (no deck labels needed to enumerate actual anchors). This does not assert arbitrary blind incumbent acquisition or any new rank-safe high-girth lift existence, or general small e.

## 6. Boundary

This is exact physical monotone correction on a genuine kernel under actual zero-set independence. It strengthens preceding odd-to-odd bipartite shore contraction and is complementary to physical circuit boundary rank exposure. The independent-set condition, forced-one pin algebra, and support-minimal preprocessing are mechanically verified. The target internal-zero rank may be large; short witnesses and fresh helpful circuits are not generic. No rerun of existing stocks, no general native fixed-gap solver or NP inclusion.
