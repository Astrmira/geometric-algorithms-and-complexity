# All-denominator circular exchange is strictly weaker than B5 realizability: a true three-witness cover and exact two-to-three-state separation

**Main status: definitive counterexample to the conjectured converse.** We have a six-label ordinary B5 graph H that has no physical plane witness at all, yet satisfies the all-denominator fractional circular noncrossing exchange axiom for every scale q and every rational/integer boundary pair, AND the entire integer noncrossing cube axiom for its greatest ordinary matching family M(H). This is not a bounded-n or bounded-denominator experiment. It follows from three actual feasible seven-paid-pair proper subgraphs whose complete degree cones cover all possible *pairs* of vectors in H simultaneously.

The same H gives an exact hierarchy separation: every two boundary degree states have a single common true physical subnetwork with demands contained in H that realizes both states, whereas three explicitly specified degree states have no such common subnetwork. Thus looking at all two-state tests, even in conjunction with both integral and fractional exchange, cannot capture the genuinely joint feasibility constraint.

## 1. The infeasible complete split stock

Use old labels 0,1,2,3,4,5 on the circular boundary. Let V={0,2,4} induce a triangle, and U={1,3,5} be independent, with every U–V edge demanded. Thus H is the join of K3 with the independent 3-set. Equivalently its complete multipartite color classes are the three singleton V labels and U. The demands are
  01,02,03,04,05,12,14,23,24,25,34,45.
The U color occurs in three distinct cyclic runs; this is already prohibited by the earlier complete-multipartite feasibility theorem. For clarity here is the physical obstruction in terms of our preceding alternating-biclique factor theorem (that theorem only requires U to be independent, not necessarily V).

The full U×V biclique lies in alternating circular order with three runs per side. Every true ordinary no-self B5 witness would have a single productive physical factor, an SCC mate-orbit F, with all U sources reaching the same literal SCC state and all V sinks reachable from it. Choose physical upstream prefixes from each U label to the factor and a connecting tree within F. Their union is connected and joins all three U boundary labels. A V_i−V_j productive path cannot meet this connected subgraph. Indeed at a shared paid pair on a U-to-F prefix, if the V-to-V path reaches the same literal state, its starting V_i can continue to the aligned F state and then to its own formal negative sink, creating self. If its state is opposite, reverse-complement the V-to-V path, so V_j instead reaches the prefix's state and obtains self. The identical argument applies inside F since states within the aligned SCC can reach one another. Any non-vertex meeting along a comparison edge includes a paid-pair endpoint; old endpoints are distinct and no old transit.

But the three alternating U boundary labels have the three V labels in distinct gaps. For any two V labels there are two U labels separating them in cyclic order. Their simple physical connecting arc within the connected upstream subgraph must meet any plane V-to-V path by Jordan separation. The contradiction proves H is physically infeasible, without any bound on the allowed number of paid pairs.

## 2. Three true proper subgraphs

The three diametric cross edges
  e_0=03, e_1=14, e_2=25
form a partition of the labels. For j=0,1,2 let J_j=H minus e_j. Each J_j is genuinely feasible. Explicit signed-chord realizations with seven paid pairs each are frozen in the accompanying standalone replay. For reproducibility the strand lists, crossing ID pairs, crossing orders and orientation bits are:
- Delete 03: strands [01,02,05,14,23,24,25,34]; crossings [(1,3),(3,6)]; per-strand crossing order [[],[0],[],[0,1],[],[],[1],[]]; sign bits [0,1].
- Delete 14: strands [01,02,03,04,12,25,34,45]; crossings [(2,5),(3,5)]; orders [[],[],[0],[1],[],[0,1],[],[]]; bits [0,0].
- Delete 25: strands [02,03,04,05,12,14,23,45]; crossings [(0,5),(1,5)]; orders [[0],[1],[],[],[],[0,1],[],[]]; bits [1,1].

The replay constructs all actual matched poles, comparison corridors and old attachments, checks orientation of both literal arcs of every comparison, exact learned old H minus the designated edge including every forbidden diagonal self, and the fixed outer boundary rotation via Euler. Each witness uses exactly 7 paid pairs and has 72 rotation darts including the artificial outer cycle. Alternatively one witness and a rotation by two old positions give the other two deletion types; the independent data above make each realization explicit.

## 3. Exact real cone covering for arbitrary scales

For any graph G, K_G is the nonnegative edge cone: z∈K_G iff there are nonnegative edge weights with prescribed degrees z at all its vertices. The degree condition is equivalent to weighted Hall inequalities z(X)≤z(N_G(X)) for all X, by the bipartite transportation double-cover and averaging a transport with its transpose. It suffices to use independent X: for any X put I=X minus N_G(X); these are exactly the vertices of X with no neighbors inside X, so I is independent and N_G(I)⊆N_G(X) minus X. Nonnegative weights then give
  z(X)−z(N_G(X)) = z(I)−z(N_G(X) minus X) ≤ z(I)−z(N_G(I)) ≤0.

For H=K_V join U, its independent sets are subsets of U and singletons in V. Writing T=sum_i z_i, this gives the exact cone
  K_H = { z≥0 : z(U)≤z(V), 2z_v≤T for every v∈V }.
The inequalities on subsets of U are already implied by the full U inequality.

In J_j, the only new mixed-color independent set of size two is {u,v}=e_j. The additional Hall inequality for that set is z_u+z_v≤T−z_u−z_v, i.e. 2(z_u+z_v)≤T. Every old H condition still applies (deleting one edge cannot add degree feasibility). The single u neighborhood now lacks v, giving z_u≤z(V)−z_v; this follows from the new pair sum inequality and T/2≤z(V). Other nonempty U subsets with at least two labels retain all of V as neighbors. The single v neighborhood lacks u, giving 2z_v+z_u≤T, also implied by the new pair inequality. All other independent-set Hall conditions are unchanged. Consequently we have the precise equality, for each j:
  K_{J_j} = K_H intersect {2(z_u+z_v)≤T}.
Nothing here is approximated by integer sampling or inferred merely from one direction.

Since the three e_j partition the ground labels, two distinct pair sums cannot both exceed T/2 for a nonnegative vector. Thus **every** z∈K_H belongs to at least two of the three K_{J_j}. For any two real vectors d,e∈K_H their memberships share at least one j. Multiplying d,e by arbitrary scales or imposing the box [0,q]^6 does not change this conclusion. In particular for every q≥1 and every integer d,e∈qP_H there is a common actual feasible J_j with d,e∈qP_{J_j}.

Apply the previously proved physical fractional-capacity saturation and all-denominator noncrossing exchange theorem to that one true J_j. It supplies a noncrossing pairing of the 2|d_i−e_i| signed terminal copies for which every partial exchange produces a vector in qP_{J_j}, hence in qP_H because J_j is a subgraph. This gives H's all-denominator exchange property **for every q**, not just a collection of tested denominators. The underlying exact matching geometry may depend on the pair of states; nothing requires a common J_j for all possible pairs simultaneously. This is why the all-pairs criterion fails to detect the globally infeasible H.

## 4. Integer greatest-family noncrossing exchange also holds

Let S be any even old subset with an ordinary perfect matching in H[S]. If S is empty or has two vertices, it fails to be matchable in at most one J_j (only when it is exactly that deleted edge). If |S|≥4 then |S∩V|≥|S∩U| because U is independent; in particular there are at least two V labels. If a matching of H[S] uses deleted edge u−v, choose another V label w in S and its distinct matched partner x. Replace the two matching edges u−v,w−x by u−w,v−x. Both replacements exist in J_j: w is a different V, x is distinct from u and v, and v is adjacent to every vertex other than u and itself. The replacement is a matching covering the same S. Thus in this case S is matchable in every J_j.

Therefore each S∈M(H) belongs to at least two of the three M(J_j). For any two such old subsets S,T there is a common j. Since J_j is a genuine physical feasible H-stock, its previously proved greatest physical matching completion realizes all M(J_j), and the ordinary noncrossing cube axiom supplies the required pairing and all partial switches in M(J_j)⊆M(H). Hence the integer axiom also holds universally on M(H).

One can unify the preceding covering statements: if a degree state happens to be 1_S for an H-matchable even subset, then its membership in a given deletion cone implies an actual matching on that subgraph (the only excluded possibility is S=e_j). Thus even mixing an integral-type state and a fractional-type state as the two chosen old states cannot repair the conjecture.

## 5. Exact hierarchy separation for jointly realizable subgraphs

Define a natural simultaneous-state property: for every m prescribed degree states in P_H, there is one true feasible subgraph J⊆H in the same boundary order such that its physical fractional degree projection contains all the chosen states (we may use the already proved saturation theorem inside J). This property implies all standard two-state exchange consequences whenever m≥2. It is stronger than simply asserting a noncrossing exchange for each pair in isolation.

The above cone covering proves this property for m=2 for the infeasible H, at full real state scope. However m=3 already fails.

Let the three chosen degree vectors be the incidence vectors of triangles
  {0,2,3}, {2,4,5}, {0,1,4}.
Each consists of one chosen diametric U−V edge and two V vertices (one further V for a triangle). Every vector is in P_H, realized by weight 1/2 on all three edges of its triangle. Moreover these are the **only** possible edges of any fractional matching realizing that degree vector in a subgraph J⊆H, since all other old degrees must be zero; solving the three vertex equations forces all three triangle edges with weight 1/2. Hence any simultaneous feasible J must include all diametric edges 03,25,14 plus the whole V triangle.

The three diametric demand chords strictly alternate pairwise. Because U is independent, for each crossing pair the necessary switched matching of real B5 is uniquely the one preserving U–V edges; the competing switch would include a forbidden U–U edge. These three switches force all six remaining U–V edges. Thus any simultaneous feasible J must contain all of H. Section1 proves that no such real J exists. The failure is therefore genuinely joint across three concrete degree states, each nonpathological with tiny rational matching weights.

This is stronger than a statement that testing many arbitrary denominators is insufficient: all two-state exchanges arise from actual shared physical graphs, but no single compatible physical routing of three specific states exists even if arbitrary added hidden pairs are allowed and even if all other demands are dropped. A purely two-state exchange axiom cannot capture this global conjunction.

The full multistate characterization remains a legitimate target. For larger m the common-subgraph property is necessary for H realizability and ultimately sufficient if one includes every edge-ray state: each edge has positive boundary endpoints on its unique ray, forcing H itself. The nontrivial question is whether a small fixed m captures geometry or whether unbounded coherent-state constraints are needed; reformulating this as a direct convex/geometric axiom without already requiring a physical witness remains open. The present result is the exact first hierarchy separation m=2 versus m=3.

## 6. Native exact controls

The replay includes all three 7-pair true plane witnesses (matching and rotation), recomputes exact learned demand matrices and checks no self, confirms the cone formula against independent weighted Hall inequalities for every integer degree vector in [0,q]^6 for q=0,..,5 (67,171 vectors, 36,008 in K_H), verifies that each such vector loses at most one deletion cone, and exactly enumerates all 26 H-matchable even old subsets and their memberships in J_0,J_1,J_2. These controls are supplementary to the analytic cone and swapping proofs, which cover every real degree vector and every q. No reliance on failure to find a layout or on the previously sampled q=2/q=3 denominators is made.

The all-denominator conjecture of the preceding packet is hereby **withdrawn as false even when combined with the complete integer cube axiom**. We preserve both powerful necessary exchange conditions and the actual fractional/integral saturation theorems. This counterexample gives a deeper global mechanism: pairwise common representations need not possess simultaneous compatibility. No B2/NP/Q2/Q7 research is involved.
