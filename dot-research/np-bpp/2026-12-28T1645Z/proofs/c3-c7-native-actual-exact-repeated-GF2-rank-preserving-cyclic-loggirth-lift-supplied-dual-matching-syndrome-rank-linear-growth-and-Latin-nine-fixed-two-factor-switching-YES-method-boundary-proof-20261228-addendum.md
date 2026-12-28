# Exact repeated binary-kernel lifts amplify dual color-syndrome rank and preserve a strict two-factor switching obstruction

## Scope and prior theorem

This is an analytic consequence of the archived exact binary rank-preserving cyclic lift theorem, not a newly generated physical lift. The previously accepted proof is archived on the research branch at

`dot-research/np-bpp/2026-12-28T0255Z/proofs/c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md`.

The root has re-read the archived theorem: it applies to a connected proper square cubic bipartite incidence base with distinct physical material slots in each base row. Its accepted digitwise cyclic 3-power construction retains the corresponding row/material type incidences and makes every nontrivial finite Fourier block invertible over GF(2), hence the full binary kernel of the lift is exactly the base-fiberconstant repeated kernel. With the all-one odd basepoint, all binary odd words likewise repeat base words. Iterated girth amplification has the proved polynomial size/logarithmic-girth scope. It preserves exact YES/NO under this repetition, not a general fixed-gap quantitative transfer. The earlier finite N9->729 and N6->162 controls belong to that archived theorem; we do not claim either was the new base below unless the actual base identities are independently verified. Here we apply the theorem analytically to a precisely specified fixed base, without executing a new lift.

Credit the preceding C3/C7 supplied-dual bipartite colored matching rank identity and C7 conceptual audit of the Latin factor obstruction. The conclusions concern two measured matching methods, not all search algorithms, not a general Kempe-switch impossibility, and not a universal fixed-gap solver.

## 1. Linear color-syndrome rank in any exact repeated lift of a fixed base with verified dual and bip graph

Let the fixed physical base A0 have N0=3W0 rows/materials, with a supplied verified dual exact row set U0 (A0^T 1_U0=1 over the integers). Its derived colored graph G0 on the outside-U0 rows is bipartite. Every material edge joins its two outside-U0 row owners and has color its unique U0 row. The preceding theorem gives for its perfect-matching color-syndrome variation rank
  r0 = W0 - d2(A0) + c(G0),
where d2(A0)=dim_GF(2) ker A0 and c counts graph components.

Consider an L-sheet physical lift A_L with the certified exact repeated binary-kernel property from the archived theorem. Every lifted material belongs to one row of each of its three original owner types. Repeat the dual row set U0 by taking every sheet of each row in U0. This is an actual dual exact row set U_L: every lifted material has exactly one U_L incidence, since its base material had exactly one U0 incidence. Its size is W0 L. The outside-U_L colored graph G_L is cubic and bipartite: assign a lifted outside row to the same left/right shore as its base type. Each lifted material's two outside endpoints inherit the opposite base shores. There are W0 L distinct color row IDs, each with exactly three actual material edges, so the rank identity applies unchanged.

The exact repeated kernel hypothesis gives d2(A_L)=d2(A0), independent of L. Therefore the lifted matching-syndrome rank is exactly
  r_L = W0 L - d2(A0) + c(G_L).                                       (1)
In particular c(G_L)>=1 for the nonempty graph, hence r_L>=W0 L-d2(A0)+1. For a fixed base and growing L this is linear in the final physical size N=N0 L, regardless of whether the derived outside graph is an expander or disconnected into several components. Even if the base had r0=0 (e.g. the earlier small doubled-ring control), the exact kernel repetition does not transfer that favorable small syndrome rank to growing lifted size. This is a clean scope limitation of the measured small-rank supplied-dual matching backend under rank-preserving typed girth amplification, independent of the earlier separate expansion-distance lower bound.

This statement concerns the full matching color-syndrome variation ensemble and the actual repeated dual row set. It does not bound the rank of arbitrary alternative target-aware restrictions or other representations. It also does not claim the lift of an arbitrary given input has a dual exact row set; only the verified supplied-dual base type is being repeated.

## 2. Fixed Latin base: a true target exists, but never in a fixed pair of the three old matching factors

Use the following actual base of N0=9. Material IDs are the cells (i,j) in GF(3)^2. There are three physical row triples indexed by left i, three by right j, and three by color k=i+j in GF(3). Each cell occurs once in each of these three types. All nine physical row scopes are proper and distinct: two rows of differing types intersect in one cell, rows within a type are disjoint. The incidence is connected. The three color rows are a verified dual exact U0, and the derived outside row graph is the bipartite K_(3,3), with material (i,j) color i+j. This is a true physical exact YES base.

Every perfect matching of K_(3,3) is a permutation j=pi(i); the six permutations of GF(3) are exactly pi(i)=i+a or pi(i)=-i+a with a in GF(3). (These are six distinct permutations and exhaust 3!=6.) Under color i+j:
* for pi(i)=i+a the colors 2i+a run through all three residues once; these are exactly the three true physical primal targets;
* for pi(i)=-i+a every edge color equals a; these give three non-target monochromatic perfect matchings.

Let the old three perfect matching factors be M_a={ (i,-i+a): i in GF(3)}, a=0,1,2. They are disjoint and partition all nine material edges, a verified 3-PM factorization of the cubic derived graph. Any true rainbow perfect matching S_b={ (i,i+b): i in GF(3)} intersects each M_a in exactly one edge: solve i+b=-i+a, or 2i=a-b, uniquely over GF(3). Therefore no primal true target is contained in the union of any two of the old factors. All edges selectable by arbitrary alternating-cycle flips restricted to the union of two of these factors remain in that union. Such a two-factor switching search, even solving its entire disjoint-cycle bit space exactly, cannot recover a primal target from this fixed old decomposition. This does not prohibit choosing a different factorization or performing more general operations that leave the pair union.

The base binary nullity d2(A0)=2 can be verified by exact GF(2) Gaussian elimination on the nine by nine physical matrix (the earlier dual colored census and rank-identity controls independently checked this exact value). Consequently (1) will give a growing linear rank lower bound for this particular base as well.

## 3. The same fixed pair-union limitation in every certified exact repeated lift of this base

Apply the archived theorem analytically to the fixed Latin physical incidence base. The accepted lift construction has exact repeated GF(2) kernel, preserves actual degree and slot types, and in its proven iterated scope amplifies girth with polynomial blowup and logarithmic final girth. We need only those properties.

Repeat the three base color rows as U_L. By Section 1 this is a verified dual exact set, and its derived colored graph G_L is bipartite. Repeat each old factor M_a by selecting every material lift copy with that base material type. Every outside row lift is incident to exactly one material copy of each old factor type, since its base outside row has one edge in each M_a and the physical lift preserves that incidence slot. Hence the three repeated factors M_(a,L) are genuine perfect matchings of G_L and partition its material edges.

Every true physical primal exact word of the lift has Ax=1 over GF(2), i.e. is odd. The all-one vector is an odd basepoint because cubic rows have odd size. Subtracting (equivalently adding GF(2)) that basepoint gives a binary kernel vector. By the exact repeated kernel theorem, this is a base-fiberconstant vector, so **every** lifted odd word is a repetition of a base odd word, and in particular every true lifted exact target repeats a base binary word. A base word whose repetition is physically exact is itself exact: every base row has a lifted row with one slot of each corresponding base material type, and the constant fiber values give its exact selected count. Conversely every repeated base exact word is physically exact in the lift, for the same slot reason. Thus there are exactly the three repeated rainbow targets, each of legal weight W0 L. This also explicitly verifies true YES in the lifted family; the archived theorem is used for repetition/log-girth, not to infer a new fixedgap claim.

Each repeated rainbow target uses some material type in every old base factor (exactly one base edge of each), so it uses lifted edges of every M_(a,L). Therefore none can lie in the union of any two of those fixed three lifted factor matchings. This remains true if the paired cycles in that union are very long or numerous, and if all choices of their alternating switches are evaluated by a perfect affine solver: its selectable edge set never leaves the union. Other factor choices, arbitrary matchings, or multi-step switches into different factor unions are not excluded. No Kempe connectivity assertion on the lift is made.

Meanwhile W0=3 and d2(A0)=2, so by (1)
  r_L = 3L-2+c(G_L) >= 3L-1.
Hence this same true YES family of the accepted exact repeated logarithmic-girth type has linear supplied-dual color-syndrome affine rank. This is a strict failure of trying either a small-rank bound or a fixed old two-factor switching search on the supplied-dual model, even though these inventories remain easy by their verified typed repetition. It does not preclude a general solver using other structure.

## 4. Fixed base-only replay

The companion replay builds the Latin N9 actual incidence matrix with the three row types and verifies its degree/properness/distinct rows, exact binary rank seven/nullity two, verified dual color rows, six perfect matching permutations, three actual exact targets, and that each of those targets has exactly one edge in each of the three old factors. This is a base-only arithmetic check; no new physical lift was generated or tested. The lift conclusion is the analytic transfer from the freshly confirmed archived theorem.
