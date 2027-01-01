# A universal linear-in-demand paid bound for fixed-circle B5

**Status: proved (ordinary signed planar B5, all feasible fixed circular old orders).** Let H be the required old graph, m=|E(H)|, and n' the number of nonisolated old vertices. Write t(H) for the minimum number of actual hidden matching pairs among exact, no-self physical realizations on the prescribed circle, without old-old comparison wires. Then
\[
 \boxed{t(H)\ \le\ \tfrac72 m-\tfrac14 n'.}
\]
In particular the optimal paid cost is O(m), even when m is much smaller than the square of the number of old points. The result is independent of the previous fixed-n quadratic extreme examples; it is not a sharp constant claim. Matching demand graphs with noncrossing edges need exactly m paid pairs, so the order in m is sharp. The same proof gives a useful uniform local bound on the total price charge through a single oriented demand corridor.

## 1. Prerequisites and precise scope

Use three established B5 structural results, all for the actual signed pair model.

- Rooted positive-core interval Hasse normalization: for any old root b with neighbor sequence T=N(b) cut at b, the set A of old sinks reachable from any productive literal reached by b is a consecutive interval of T. The positive core, after genuine SCC contraction and the external dummy sink, is a plane bipolar DAG. Each interior T gap has one face-source SCC. A negative crossing port spanning both adjacent T anchors must belong to that source SCC. Thus at most one hidden label can have a counted crossing port in each such gap.
- Global reach saturation of a minimum-price witness: oriented productive SCCs have distinct nonempty disjoint signatures (A,B) (sink and origin sets), and hidden reach C→D holds exactly when A_D⊆A_C and B_C⊆B_D. For a shared b∈B_C∩B_D, equal A implies identical actual SCC; dual for shared a and equal B. In particular in the same fixed directed corridor b→a, all A labels and all B labels are separately distinct, and either interval inclusion order determines the corridor order, B inclusions reversing the A inclusions.
- SCC multiplicity theorem: each productive SCC C contains h_C physical pairs, counted once in this orientation, with h_C equal to the number r(A_C,B_C) of alternating runs in their induced circular two-color order in every globally minimum witness. The stronger proof of equality gives, for EVERY choice of b∈B_C, h_C−1=q_C, where q_C is its number of counted crossing-source gaps in b's actual rooted positive core. Each such retained gap must have a useful negative port; an actual outside old origin y∈B_C\{b} lies in that same gap between its two consecutive T anchors, both of which belong to A_C. These are actual incidence claims of the previous normalization and equality proofs, not guessed conditions on a generic biclique cover.

Choose a saturated globally minimum witness (exists by global reach saturation). All paid pairs are productive. Opposite mate SCCs swap (A,B) and have the same h; each physical pair is counted exactly twice among all oriented SCCs. Isolated old roots have no positive hidden corridor and are ignored in sums. If m=0 the empty comparison network with no paid pairs realizes the graph, so assume m>0.

## 2. An elementary interval-poset bound for one directed corridor

Fix a directed old edge b→a. Let \(\mathcal P\) be its hidden corridor SCCs, those having a∈A_C and b∈B_C. It is nonempty because old-old comparisons are forbidden. Set p_C=|A_C|, q_C=|B_C| in this section (q_C here denotes a cardinality, not the crossing-gap count). Each A_C is an interval of N(b) cut at b containing a; each B_C is an interval of N(a) cut at a containing b.

Two facts are immediate from the prerequisites.

1. The number of C with p_C=p is at most p, since there are at most p different intervals of length p containing the fixed a. Dually at most q have q_C=q.
2. For an antichain of k distinct corridor SCCs, every member has BOTH p_C≥k and q_C≥k. Proof for A: its intervals are pairwise incomparable under containment. List them by strictly increasing left endpoint; the right endpoints must also be strictly increasing, since equality or the reverse inequality would give containment. The i-th left endpoint is at least k−i positions to the left of a (there are k−i later left endpoints still at or left of a). Its right endpoint is at least i−1 positions to the right of a. Its length is therefore ≥(k−i)+(i−1)+1=k. Repeat for B. Also, along any strict chain both p and q change strictly in opposite directions, because all individual signatures are distinct within the corridor and the two interval orders determine reach.

We prove the uniform bound
\[
 F_{ba}=\sum_{C\in\mathcal P}\frac1{p_Cq_C}\le 3-\frac1s<3,\qquad
 s=\min_{C\in\mathcal P}\max(p_C,q_C).
\]
Choose C0 attaining s. Every element outside the subset with p>s and q>s lies in at least one of the two subsets {p≤s,q≥s}, {q≤s,p≥s}; indeed there is no element with both p<s and q<s. The first subset has weight at most \(\sum_{p=1}^s p/(ps)=1\), by Fact 1. The second subset has weight at most 1 by duality. Counting overlap twice is harmless.

The remaining elements (both coordinates >s) are all incomparable with C0: comparability would require opposite monotonicity of the two coordinates. If an antichain there has k members, adding C0 yields an antichain of size k+1 in \(\mathcal P\); Fact 2 gives k+1≤min(p_C0,q_C0)≤s, so its width is at most s−1. By the finite Dilworth chain decomposition theorem, these elements partition into at most s−1 chains. When s=1 this subset is empty. On any such chain, the p-values are distinct integers ≥s+1, as are the q-values. Cauchy–Schwarz bounds its weight by
\[
 \sqrt{\sum_C p_C^{-2}\sum_C q_C^{-2}}
 \le\sum_{r=s+1}^\infty r^{-2}\le\int_s^\infty u^{-2}\,du=1/s.
\]
Together the three parts have weight at most 2+(s−1)/s, proving the bound. No actual lattice rank count or artificial old endpoint is needed; this argument uses the true old label cardinalities even for a singleton hidden label.

## 3. Sum the base weight globally

For any productive SCC C, exactly |A_C||B_C| directed old demands have it in their corridor: each of these demands exists by literal composition through C, and no other directed edge contains C by definition. Distribute one unit of weight of C equally over them. Then
\[
 \#\{\hbox{oriented productive SCCs}\}
 =\sum_{b\to a}F_{ba}\le 3(2m).
\]
Taking mate orbits, the unit/base price is at most 3m. This identity concerns the saturated witness's actual signatures; it does not presume a support-only unique overlap completion.

## 4. The extra-cycle cost is at most m/2−n'/4

Return to q_C to denote the crossing-gap count in an individually rooted normalization. For each nonisolated old b, apply the exact multiplicity proof with THIS b to every SCC satisfying b∈B_C. That proof used an arbitrary old origin x∈B_C, so the equality q_C=h_C−1 holds simultaneously for all the labels in this particular root core. Equal A labels cannot belong to different SCCs in the same core. A counted gap of label A is its actual source SCC, not a generic A interval straddling the gap. Indeed every such crossing port belongs to the one bipolar face-source SCC. Thus different counted labels occupy disjoint interior gaps of the *same* ordered sequence N(b). In particular
\[
 \sum_{C:b\in B_C}(h_C-1)\le d_H(b)-1 .
\]
If h_C−1>0, the circular multiplicity equality gives |B_C|≥r(A_C,B_C)=h_C≥2. Hence
\[
 \begin{aligned}
 \sum_C(h_C-1)
 &=\sum_{b:\,d(b)>0}\sum_{C:b\in B_C}\frac{h_C-1}{|B_C|}\\
 &\le \tfrac12\sum_{b:\,d(b)>0}(d(b)-1)
 =m-n'/2.
 \end{aligned}
\]
Both orientations count the same physical extra copies, so their total physical extra price is at most m/2−n'/4. Adding the base price of Section 3 gives the theorem.

This argument does not assert that every nonminimum physical witness satisfies h=r or q=h−1. It is exactly a bound on the optimum, via the normalized/saturated optimum and the previous per-root physical equality.

## 5. Optional separate local refinement: uniform extra corridor weight

Fix b→a again. Each actual crossing gap k of a corridor C=(A,B) lies between consecutive neighbors t_k,t_{k+1} in the N(b) sequence, with both in A. These gaps are different across all corridor SCCs. Choose one actual outside B-origin y per gap from the preceding useful-contact theorem. Since y lies in its own distinct old gap, all selected y are distinct.

Let i be the index of a in N(b), and j the index of b in N(a), both cut at their root. Define d_A=max(|k−i|,|k+1−i|) and d_B=|index_{N(a)}(y)−j|. Both integers are ≥1. Since A is an actual interval containing a and the two anchors, |A|≥1+d_A. Since B is an actual interval containing b and y, |B|≥1+d_B. There are at most two interior gaps at any fixed d_A and at most two old y at any fixed d_B, over all chosen gaps of this corridor. As each unit h_C−1 corresponds to exactly one such gap, applying Cauchy–Schwarz gives
\[
 \sum_{C\in\mathcal P}\frac{h_C-1}{|A_C||B_C|}
 \le\sum_{\text{charged gaps}}\frac1{(1+d_A)(1+d_B)}
 \le 2\sum_{r=1}^\infty(1+r)^{-2}=\pi^2/3-2.
\]
The full uniform charge per directed edge is thus at most \(1+\pi^2/3\), whereas the global summation in Section 4 yields the strictly better overall price bound. This distinction matters: the edgewise estimate is not claimed tight.

## 6. Exact controls, sharp order, and open constants

The standalone JS replay reconstructs actual pole rotations and literal graphs via the previous rooted and lattice construction routines. For each directed old root, it extracts its actual positive core with genuine SCC contraction and dummy sink; it checks each label's interval, its actual counted source gaps and disjointness across the core, an outside origin in each counted gap, and the value h−1. The test also checks each directed corridor's distinct A and B labels, their actual interval cardinalities, the base inequality using exact rational arithmetic, and the extra charge distances with at most two at each distance. The global extra charging inequality is checked with exact integers. The price accounting identity is also checked by summing the weights.

The default native summary includes: 20 actual alternating-cycle witnesses of minimum price r (r=1,...,20), the independently known optimal universal-center interval-Hasse stocks through d≤7 (subsampling d=6,7 from their complete known exact price maps as specified in replay), six actual double-slim square grid lattices (side lengths 2,3,4,5,8,12) with their proved minimum prices, and 500 arbitrary normalized physical stocks. For the latter, global optimality is not asserted; the replay explicitly checks the full needed local charge conditions and records skipped controls if any. All 500 accepted; none skipped. There are 1,057 total stocks, 6,772 rooted actual core checks, 27,846 directed corridor checks of the exact rational base inequality, 5,320 distinct rooted gap checks, and 82,460 corridor extra-charge incidences; all passed. These are finite verification of the implementation, not the proof of the all-size estimate.

The actual minimum double-slim complete k×k grid corridor between its exterior bottom and top has h=1 for every hidden cell. Its A/B sizes are 2k−1−i−j and 1+i+j for interior grid element (i,j), excluding (0,0),(k−1,k−1). Its central base weight is exactly
\[
 \sum_{(i,j)\ \mathrm{internal}}\frac1{(1+i+j)(2k-1-i-j)}
 =\frac1k+2\sum_{r=k+1}^{2k-2}\frac1r\longrightarrow 2\ln 2
\]
for k≥2 (the sum is empty when k=2). Thus even the true optimal saturated local edge weight can exceed 1. At k=5 it is 449/420, and at k=12 it is 146489197/116396280. This invalidates a route to a global sharp t≤m bound that assumes each uniform edge charge separately ≤1. It does not disprove t≤m itself, since the remaining edge charges may compensate. A matching demand graph with noncrossing edge endpoints gives the simple exact global lower example t=m: each productive hidden SCC can serve only one unordered old edge, and one separate bank in each disjoint demand strip realizes it. Hence the linear order in m is sharp, while the numerical universal coefficient and most efficient possible charging scheme are open.

No claim is made about free placement, a reachability-preserving minor of an arbitrary digraph, ordinary rectifier edge count, or B2/complexity-class solvers. The analogous classical rectangle-cover and reachability-sparsification literature uses different costs and geometric restrictions; here the charged objects are actual physical matched pairs, with old-order and mate-state constraints enforced.
