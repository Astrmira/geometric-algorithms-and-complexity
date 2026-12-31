# B5 single-spine bipartite incompatibility poset and adaptive crossing certificates; signed failure

An arbitrary-n local structural theorem for any feasible BIPARTITE old demand relation in ordinary fixed circular B5, plus an adaptive lower-bound device valid even general signed H. Its main message is that around one required route, geometric interaction incompatibility is a poset, so no set-cover/chromatic obstruction beyond chain height for the abstract bank cover. We also give a genuine small nonbipartite exact signed network where transitivity FAILS even with all relevant crossing orientations forced. Distinguish physical costs from abstract chain construction.

## 1. Definitions and geometric crossing closure

H feasible, fixed cyclic old labels, no new old-old comparison, exact literal source-to-negative-sink reach. Choose a bipartition A,B (isolates arbitrary). Orient each old demand from its A endpoint to its B endpoint. Pick central demanded spine e=(a,b), a∈A,b∈B. For every other demand f strictly alternating e (four distinct endpoints), write its two endpoints x_f on clockwise open arc from a to b, y_f on opposite open arc. Its directed endpoints s_f∈A,t_f∈B may be either x_f,y_f orientation. Sort all such demand edges f by x_f order along first arc, breaking ties arbitrarily (e.g. y order). Denote f_1,…,f_r.

Say f_i,f_j compatible iff both switched cross-color demands s_i--t_j and s_j--t_i present. For two distinct f with common endpoint, compatibility automatic (the two edges already present). If distinct endpoints and compatible false, the OTHER switched matching pairs A-A and B-B, both forbidden because H bipartite. Thus noncompatible distinct edges are truly bank-incompatible (neither switched perfect matching demanded): any chosen actual physical witness paths cannot visit same paid pair because their literal states must align (opposite states yield within-A old conflict), and alignment forces both cross demands. This uses no minor or chosen straight layout.

Basic closure: any two demands strict alternating must have both cross-color switched edges present. Jordan forces their actual paths meet at some hidden physical pair (distinct old endpoints, no transit, plane); any physical meeting determines actual literal traversal state. Opposite states forbidden by within-A old conflict, same state yields both cross demands. In particular all f_i are compatible with central e (a--t_i, s_i--b present). A true paid meeting with e always in same state on actual A→B paths.

## 2. Umbrella implication for noncrossing partners

If three partner chords f_i,f_j,f_k have all six endpoints distinct, pairwise noncrossing, and i<j<k, their circular order within endpoint set is x_i,x_j,x_k,y_k,y_j,y_i (otherwise a pair of chords would alternate). Suppose f_i and f_k compatible: two actual old demands s_i--t_k and s_k--t_i present. Both those chords strictly cross the middle chord f_j:
- equal orientation of i,k along sides: the two new chords x_i--y_k, x_k--y_i each alternate x_j--y_j;
- opposite orientations: new chords x_i--x_k and y_i--y_k each alternate middle (one endpoint x_j between x_i,x_k, other y_j outside, and symmetric).
In either case crossing closure applied to demand s_i--t_k and middle s_j--t_j gives s_i--t_j and s_j--t_k. Second crossed demand gives s_k--t_j and s_j--t_i. Hence i~j and j~k. Middle orientation arbitrary; always orient cross-color endpoints consistently. This is exactly the umbrella property for a proper interval graph when all partners are pairwise noncrossing and endpoint-disjoint (no need invoke characterization theorem). Greedy consecutive compatible blocks can give minimum clique cover as usual; general interleaving partners below do not promise contiguous blocks.

## 3. Full partner set incompatibility is a strict partial order

For ANY partners (may cross each other/share old labels), define i≺j iff i<j and not compatible.

If i≺j, f_i,f_j distinct endpoints and noncrossing, otherwise compatibility follows immediately from crossing closure/shared endpoint. Hence x_i before x_j strictly, y_i after y_j strictly along respective cyclic arcs, and their chosen actual paths pair-disjoint in hidden-pair sets. Also exact forced directed relation:

                    s_i--t_j in H, s_j--t_i not in H.

Proof: choose one real directed center-e witness a→bar b and one actual witness per partner. Since partner i/j bank-incompatible and endpoints distinct, their physical traces pair-disjoint including old ends; they are simple embedded paths (productive simple literal path cannot visit both signs, no repeated pair). By endpoint order, P_i separates a and both endpoints of f_j (f_j on b-side), and actual connected P_j lies entirely on b-side (disjoint P_i). Thus any physical e path from a to b that visits P_j must first meet P_i. (It may meet again later; need just one ordered encounter.) All strict crossings with e force meetings. At chosen earlier/later encounters, states along A→B paths same as center e, so concatenate source_i prefix to e segment to target_j suffix, yielding H edge. Since incompatible, reverse missing. No assumed uniqueness of witnesses.

If i≺j and j≺k, strict x order and reverse y order imply all three chords endpoint-distinct pairwise noncrossing (transitivity of reverse orders; i,k cannot share either endpoint). If i,k compatible, umbrella of §2 gives i,j and j,k compatible contradiction. Hence i≺k. Irreflexive by index; transitive. This is an actual partial order on full crossing-demand set, not merely a noncrossing subfamily or a K2,3-free special case.

The undirected incompatibility graph is therefore comparability graph of this poset. Its maximum clique size equals poset height h (any clique index-sorted is chain). A minimum partition into compatible groups (independent sets of incompatibility graph) has exactly h groups: lower each chain uses distinct; upper rank each node by maximum chain ending there, ranks 1…h, no comparable same rank. Deterministic longest chain DAG DP O(r²). This is a genuine perfect-cover result, no arbitrary biclique coloring hardness in the single-spine bipartite situation.

## 4. Additional exact abstract chain property (not planar price)

Rank i at level v_i. In any rank group all members pairwise compatible, and all share permitted switches with central e. More generally if v_i≤v_j then s_i--t_j is demanded (including equality). If missing, i,j incompatible. With v_i<v_j, comparator can only be i≺j (reverse would rank_j<rank_i), then directed forced relation from §3 contradicts missing s_i--t_j. If equal, incompatible impossible. Thus a simple abstract chain of h hidden matching pairs z_1…z_h connected in ascending active direction, old a at start, old b at end, attach s_i to input at rank v_i and output to t_i, creates exactly following old pair reaches (and complementary reverses):
   a--b; a--t_i; s_i--b; s_i--t_j for v_i≤v_j.
All in H, covers every crossing partner f_i, central demand and necessary switched matches. No own-complement (pure bipartite source/sink sheets). This is valid abstract signed comparison network; does not produce forbidden edges and requires h hidden pairs if arbitrary external edges allowed.

However, no proof that its external old fans can always be embedded in disk with prescribed cyclic old order and only h paid pairs: rank groups may interleave on either arc, and H may contain additional reverse compatible edges across distinct ranks not represented by this chain. Therefore we claim neither full H equality nor exact plane price from this abstraction. It is the algebraic local minimum compatible group cover, which may guide actual geometrical separator decomposition.

## 5. Adaptive two-direction lower certificate and exact ceiling (any H)

In general H (even nonbipartite), define bank-incompatible two demands with distinct endpoints if neither of the two switched perfect matchings is wholly demanded. For each chosen spine demand e, let h_e=max size of pairwise bank-incompatible subset of demands all crossing e (when no partner, h_e=0; in bipartite H computed exactly above). Any real witness for e must meet one actual paid pair along each chosen partner path by Jordan alternation. Due pairwise incompatibility partners cannot share physical paid pair in any relative states: same or opposite meeting forces one of two switched matchings, both forbidden. Thus e's actual path must visit ≥h_e distinct paid pairs; also ≥1 because no direct old-old comparison.

If P is any family of old demands with distinct endpoints and pairwise bank-incompatible, their chosen physical witnesses are pair-disjoint. Hence

                         t_min(H) ≥ Σ_{e∈P} max(1,h_e).

Partners chosen for different e may be completely different (adaptive) and no single common Q family needed. Every h_e≤d(e) (smaller old vertex count in open arcs of e), since distinct incompatible partner endpoints must use at least one distinct label each arc. The P chords noncrossing by same feasibility/Jordan argument. Earlier exact longest-gap sum theorem for noncrossing matching P bounds Σd(e)≤C(n) (leading n²/8, sharp exact odd/even counts). Thus this entire stronger adaptive crossing certificate is still ≤C(n)+n/2 (the max(1,...) correction), cannot prove greater leading coefficient than1/8. This is a rigorous limit of this witness method, NOT a global upper on t_min. Bigger extremal price, if any, requires different mechanism beyond disjoint primary old paths with independently selected incompatible crossing partners.

## 6. Genuine nonbipartite signed counterexample to poset transitivity, even with forced orientations

Eight old labels cyclic 0,1,2,3,4,5,6,7 (a,L1,L2,L3,b,R3,R2,R1). Use actual generic convex chord switch network on representative strands:
  E=[(0,4),(1,7),(2,6),(3,5),(3,7)].
Crossings indexed by strand-pair C=[(0,1),(0,2),(0,3),(0,4),(2,4)], one paid matched pair per crossing. Forward on each strand goes from smaller to larger old label. Choose sign vector [0,0,0,1,1] where second strand's forward literal at each crossing is chosen same as first if sign0, opposite if1. Generic deterministic convex stock yields crossing order by each strand:
  L=[[0,1,3,2],[0],[1,4],[2],[3,4]].
(Actual physical split rotations and matching/wire records in native replay.) Exact old H learned by literal BFS, all old self-conflicts absent, every ordered pair checked and all physical face rotations/outer boundary true:
  [(0,3),(0,4),(0,5),(0,6),(0,7),
   (1,3),(1,4),(1,5),(1,6),(1,7),
   (2,3),(2,4),(2,5),(2,6),
   (3,4),(3,5),(3,7),(4,7),(5,7),(6,7)].
20 exact old edges, all others forbidden. This is nonbipartite (e.g. old triangle0,3,4).

Central spine0→bar4; three noncrossing crossing partners (1,7),(2,6),(3,5). Along e they all align same forward state. Moreover forward orientation uniquely admissible at ANY meeting with e by H: first lacks0--1 for opposite switch, second lacks0--2, third lacks4--5. So cannot repair by selecting alternate orientation. Define compatibility of these oriented partner demands by both cross switched edges relative alignment to central e (as bip theorem would). i1 and i2 incompatible (2--7 missing), i2 and i3 incompatible (3--6 missing), but i1 and i3 compatible (1--5 and3--7 both present). Hence i1≺i2, i2≺i3, but NOT i1≺i3. The general signed spine relation therefore is NOT necessarily transitive, even if every alignment to central e individually forced. Mechanism: additional reverse strand L3→R1 has opposite sign at e and also opposite sign at middle crossing, creating same-side demands and preventing bipolar crossing closure used in §2. This is an actual physical counterexample, not a combinatorial H candidate rejected by feasibility. It does not itself refute general signed compatibility perfectness (3-vertex graph is perfect); only refutes this poset/umbrella extension.

Optional targeted high-order negative control: on 5 nested base crossing chords around e, add arbitrary subset of reverse strands L_j→R_i (i<j). Force base forward alignments and reverse strands opposite at central e, enumerate/sampled additional crossing signs up to256 per subset. 118,351 actual trials,1,895 self-free feasible,350 with all base alignments forced,210 distinct compatibility patterns; no 5-cycle compatibility graph found. This finite restricted reverse-insertion architecture does not prove general signed perfectness or C5 absence. Include as exploratory negative, not broad conclusion.

## 7. Native controls

Independent exact old feasibility oracle from previous n≤7 three forbidden conditions. Among all old masks, n6=1,805 bipartite feasible, n7=15,289 bipartite feasible. All e examined: n6 8,391 spines/1,446 crossed,1,818 partner events,12 incompatibilities; n7 91,245 spines/20,552 crossed,29,204 partner events,504 incompatibilities. All ordered threshold edges, crossing/shared endpoint compat, rank grouping, brute clique height for small crossing partner sets and actual abstract chain reach checked. In n≤7 no triples of mutually incompatible partners requiring full 8 distinct endpoints including spine, so larger controls are essential.

16 true rank-block chain-stock physical networks (fixed cyclic order, actual split chain with contiguous L/R fans; h=1…8, heterogeneous group sizes) and8 true double-cut grid stocks (a,b=3…4,u=l∈{0,1}). Larger controls 1,558 spines,54,846 partner events,298,345 incompatibility pairs,1,888,206 actual transitivity triple checks,1,510 abstract-chain exact subset reaches, max height8 max partner count226. 343,584 shared-endpoint compatibility checks and690,327 strict crossing-partner closure checks. All pass. The input networks are physically checked true rotation and exact relation, not assuming arbitrary partner graph realization. True signed counterexample replays physical matching, all old reach, unique orientation missing-edge proof and transitivity failure.

Replay source:
  node spine-poset-replay.js census6
  node spine-poset-replay.js census7
  node spine-poset-replay.js large
  node spine-poset-replay.js counter
  node spine-poset-replay.js c5-search  (optional restricted negative recipe)
No external dependencies. Ordinary B5 geometry only; no B2/NP/Q2/Q7. No result claims general B5 feasibility/price fully solved.
