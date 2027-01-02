# Central height at most four in the last two-universal sigma-two branch

## Scope

Let S be a finite stage-generic pair-consistent three-order stock. Rotate so roles1 and 2 have universal loops P,Q and role0 does not. Let f,g,h be arcs in roles0,1,2, respectively; I0 and O0 are role0's maximal-input and minimal-output loops, distinct. Assume no bank is all loops, sigma=2, and both opposite inner compatibility matrices of the universal roots are nonempty. The preceding empty-inner-pair height-drop lemma forces these hypotheses in a smallest remaining counterexample.

The three lines (E0,P,Q), (O0,E1,Q), (I0,P,E2) contain Σg−2 boxes. Since J=Σg, exactly two other boxes exist. Each inner compatibility matrix yields distinct boxes with the fixed opposite universal. Hence each has exactly one pair:
   (F,G), F≠O0,G≠P, out(F)≤in(G);
   (H,F'), H≠Q,F'≠I0, out(H)≤in(F').
The two additional boxes are (F,G,Q) and (F',P,H), and no counted box has both g≠P and h≠Q.

**If role0 has two vertex-disjoint ordinary chains each of length g0, then g0≤4.** This applies in particular under deletion-height preservation and therefore in any smallest counterexample in this remaining branch. We also derive two ancillary exact constraints below, in particular g1,g2≤6 if the nonanchor banks E1,E2 have no overlapping pair at all. This is neither a proof of the last branch nor a full closure of sigma two.

## 1. Partition by the two exceptional endpoint thresholds

Write stage scores (a,c,d). Set v=in(G) in the shared c-stage, u=out(H) in the shared a-stage. Define
   A={x:c_x≤v}, B={x:a_x≥u}, M=S\(A∪B).
The sets A,B can overlap; no assumption of disjointness is used.

Every role0 arc with output≤v overlaps the nonanchor G at Q. By uniqueness of the first inner pair, the only such arcs are O0 and F. Both do occur (O0 has global minimum output, F is the specified compatible arc). Therefore the role0 rank of the entire output prefix defining A is two, so every ordinary0 chain has at most two roots in A.

Dually every role0 arc with input≥u overlaps H at P; only I0 and F' do, and both occur. Hence every ordinary0 chain has at most two roots in B. A chain entirely in A∪B has length at most four by the union bound even if it visits A∩B.

Any two roots in M cannot be ordinarily comparable in role1: their c-inputs are both greater than v, which is the largest input among nonanchor role1 arcs. (Any larger input nonanchor would also overlap F, contradicting uniqueness.) That suffix has critical rank one, using only P. Likewise no ordinary2 pair exists within M, whose a-outputs are strictly below u, the smallest output among nonanchor role2 arcs; that prefix has rank one, using only Q. Pair consistency implies that M is a totally ordered ordinary0 chain.

## 2. Two maximum chains force the central height bound

Suppose g0≥5 and C,D are vertex-disjoint ordinary0 chains of length g0 each. Neither can lie entirely in A∪B, since its length would be at most four; thus each contains members of M. In a chain, every point between two members of M is again in M, because the a and c stage values increase and M is the simultaneous strict rectangle a<u,c>v. Its M portion is consequently a contiguous block along that chain. Moreover this block is a consecutive interval in M's full ordinary0 total order: if an omitted M point lay between its two endpoints, it could be inserted into the chain, exceeding the global maximum height. Singleton blocks also qualify.

The M blocks of C,D are disjoint intervals of the same total order, so rename so C's block precedes D's. Decompose their lengths into p_C+m_C+s_C and p_D+m_D+s_D, the prefix before M, size of M block, and suffix after M. Every prefix root has a smaller a than the first M member and hence lies outside B; since it is outside M it must lie in A. Every suffix root has c larger than the last M member and hence lies outside A; since outside M it lies in B. Consequently p_C,p_D,s_C,s_D≤2.

Concatenate the prefix of C, its M block, the M block of D, and the suffix of D. This is an actual ordinary0 chain: internal comparisons are preserved from the original chains and the central blocks concatenate in the ordinary total order of M. Transitivity orders the boundaries. Its length is
   p_C+m_C+m_D+s_D = 2g0−s_C−p_D ≥2g0−4 > g0,
contradiction. Thus two disjoint maximum chains imply g0≤4.

For completeness, the two disjoint maximum-chain condition indeed follows from preserving the maximum height under every single deletion. Build the directed layered graph of all roots occurring in a maximum ordinary0 chain, with layer the longest prefix rank to that root. Every maximum chain uses each layer exactly once: if a longer prefix existed at some member of a maximum chain, concatenating its original suffix would violate maximality. Add arcs between successively layered comparable roots, a source adjacent to all first-layer roots and a sink adjacent from all final-layer roots. The source–sink paths are exactly the maximum chains. Split each interior vertex into an in/out pair joined by a unit capacity arc and give other arcs a capacity larger than the total root count. If the integral maxflow were at most one, maxflow–mincut would give a single vertex separator, so every maximum chain would contain that root and deleting it would lower the height. Otherwise integral flow supplies two vertex-disjoint maximum chains. This establishes the required ordinary-chain packing property, not just multiple possible endpoints.

## 3. Ancillary mixed-activity restriction

Under these same two-exception hypotheses suppose x→y ordinarily in role1. In role2 the later y F-dominates the earlier x, so any active role2 arc at y is common to both. Pick a common active role0 arc (their role0 active sets are nested by F order). The role1 spanning rectangle of the pair has rank≥2, hence a role1 arc other than P. If y had a nonanchor role2 active arc, keeping it with this common role0 arc and each role1 spanning arc would give counted boxes (x upper witness, y lower witness), including a box with both g≠P,h≠Q, forbidden. Thus every root with a nonanchor role2 active arc is ordinarily minimal in role1 (no predecessor). Dually every root with a nonanchor role1 active arc is ordinarily maximal in role2 (no successor). These restrictions hold even when E1/E2 nonanchor overlaps exist but fail the two-sided witness condition.

## 4. Conditional outer height budget in the wholly separated nonanchor case

Assume additionally that out(g)>in(h) for every g≠P,h≠Q. This is stronger than the absence of counted mixed boxes and cannot be substituted without proof. Since both banks contain nonloops, choose a strict shared-stage cut theta with
  max_{h≠Q} in(h) < theta < min_{g≠P} out(g),
avoiding the finitely many root values. Put
  C1={c≤v,d>theta},   C2={d<theta,a≥u}.
No ordinary2 pair can occur within C1, because its high-d input suffix has rank one; thus its pairs are ordinary0 or ordinary1. Assign to each x∈C1 the rank code (p_x,q_x), where p_x is its longest ordinary0 chain ending at x within C1 and q_x its longest ordinary1 chain starting at x within C1. Distinct roots have distinct codes: if x→y in role0, then p_y>p_x, and if x→y in role1, then q_x>q_y. The code belongs to the Ferrers diagram of compatible E0/E1 pairs restricted to role0 outputs≤v. Indeed p_x≤number of role0 arcs with output≤c_x, q_x≤number of role1 arcs with input≥c_x. These initial segments in increasing-output/decreasing-input order form a compatible Cartesian rectangle. Restricted role0 arcs are exactly O0,F, and their pair counts are g1 and two (P,G). Therefore |C1|≤g1+2.

Any ordinary1 chain uses at most one point with c>v (global rank-one input suffix) and at most one with d<theta (rank-one output prefix). So any maximum ordinary1 chain has ≥g1−2 points in C1. Two disjoint maximum chains imply 2(g1−2)≤g1+2, i.e. g1≤6. Similarly C2 has no ordinary1 pair by the low-d suffix condition on outputs. Its ordinary2-ending / ordinary0-starting ranks inject into compatible E2/E0 pairs restricted to role0 inputs≥u, namely I0,F'. Pair count g2+2, and a maximum ordinary2 chain has at most one point with d>theta and at most one with a<u. Thus g2≤6 if two disjoint maximum ordinary2 chains exist.

## 5. Replay

Run node check.js. It enumerates all normalized-first-order pair-consistent stocks n=2..6 and bounded actual/abstract stocks. It filters only the two-universal sigma-two all-nonloop stocks having both unique inner pairs. It verifies actual A/B rank restrictions, the ordinary chain property of M, all ordinary-pair mixed-activity restrictions, longest-chain disjointness bounds and the optional wholly separated nonanchor case. Small direct chain enumerations verify the central maximum-chain obstruction independently of its proof. No conclusion for arbitrary larger sigma is made.
