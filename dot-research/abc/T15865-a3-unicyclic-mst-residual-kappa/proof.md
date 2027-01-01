# A3: full singly-cyclic-block MST residual length bound (10+2sqrt(19))/3, including one missing global MST edge

## 1. Original objective and theorem

Let P be a finite distinct planar stock, no three collinear, arbitrary distance/nearest ties and cocircularities allowed. Let G be a strictly navigating undirected graph, T any complete Euclidean MST, and W the total Euclidean edge length. Suppose that deleting the original bridges of G leaves each component K either a singleton or with cycle rank one (a simple cycle). Thus arbitrary many bridge-separated cycles are permitted, but not multiple cycles in a single such block. Put R_K=W(G[K])−W(T_K), with the local complete MST T_K supplied by the earlier bridge-cut decomposition. Then there is a genuine plane strictly navigating graph J containing the complete T, preserving every original bridge cut, with
        W(J)−W(T) ≤ Σ_K κ_K R_K ≤ κ[W(G)−W(T)],
where κ_K=2 if T_K⊆G[K], otherwise κ_K=κ=(10+2sqrt(19))/3≈6.2393.
In particular if an unrestricted length optimum has β=1, this gives the full original noncrossing-length comparison
                  C_opt−W(T) ≤ κ(U_opt−W(T)),
without the previous restriction that it contain a complete MST or be a compulsory tree plus one edge. It does not assert the optimal constant for the missing-MST class or close the conjectured factor two. The coefficient two is sharp in the contained-MST subclass by the prior T11385/T11455 family and the independent extension A3-MST-contained-cycle-block-sharp-two. This is the stronger MST-subtracted residual denominator, not a statement about the Delaunay-only length restriction.

We also prove a separate useful auxiliary lemma (Section 7): in a singly cyclic block every directed original non-Delaunay edge has a single actual helper of no greater length that preserves its entire original improvement set and is visible to the entire complete MST T, even in the missing-MST case. The simultaneous-plane upper uses the old high-lift lemma, not the unjustified assumption that these short visible helpers never cross one another.

## 2. Exact structure of the one-missing-MST case

By the earlier block decomposition (A3-MST-subtracted-linear-cycle-tax, Section 2), every G bridge is in T and no other T edge crosses its cut, so T_K is a complete MST of K. Distinct blocks' convex hulls strictly separated. A nontrivial K has G_K a simple cycle, strict navigating on its own labels and with strict unique gate toward every actual outside target across its bridge tree. Write β_K=1.

The complete-MST two-witness theorem (A3-kruskal-cycle-charge-sharp-two) gives |T_K\G_K|≤1. If it is zero, the previous sharp two proof applies with actual exterior targets. Otherwise let f=ab be the one missing complete MST edge, r=|ab|. In the ordered complete-distance Kruskal process on K, consider its binary merge between current components A and B containing a,b. Strict navigation provides two distinct G_K edges e_1=au, e_2=bv, with u∈B, v∈A, u≠b,v≠a, whose other endpoints strictly improve toward b,a respectively. Their distinct identities are outside T_K, and there are just two such identities globally in this block since β_K=1. Thus
               G_K=(T_K minus f) ∪ {e_1,e_2},
               L_1=|e_1|≥r, L_2=|e_2|≥r,
               R_K=L_1+L_2−r≥max(L_1,L_2).
The fundamental T_K cut after deleting f also separates the endpoints of both e_1 and e_2, since the earlier Kruskal components A,B lie on opposite sides of that cut. Every complete pair crossing that cut has length≥r. This is true with ties and for the chosen arbitrary MST T_K. The other T_K edges of the cycle are actual original edges in G_K; the only nonoriginal base edge f in this block shares an endpoint with each e_i, so cannot properly cross that e_i.

## 3. Cycle suffix property and one directed common candidate

A fixed actual target t, including any outside target, has a unique nearest cycle gate (the target itself when internal; otherwise its true outgoing bridge gate) and every other cycle vertex has a strictly decreasing cycle path toward that gate. This follows because any strictly navigating path leaving across a wrong bridge would need to return, impossible. In particular the strict sublevel {v∈K: |vt|<|st|} is a connected subset of the original cycle. If a directed original edge s→u improves s toward t, the set excludes s and includes u, so on the complementary path s,...,u in the cycle it is a terminal suffix. This is the established exact nested-coverage lemma from T11455, applicable to true external targets via bridge gates. For any collection of actual helpers whose union pays every target in the original directed edge's improvement set, choose the latest helper of that collection along this complementary path. It pays the whole set, since each relevant target's improved vertices are a terminal suffix. This observation about later helper selection is important again after the simultaneous repair.

Fix base P_0 consisting of the entire complete T and all original globally strong Delaunay G edges (and hence bridges). It is a plane graph. Remove the original non-strong-Delaunay internal edges Q_K, a subset of {e_1,e_2}. For each directed original bad edge s→u consider its entire true improvement set; there is no need to discard rows already served by base. If su is visible to P_0, keep itself as candidate. Otherwise consider its first proper base crossing h. If h is a bridge, the inward-gate dominance lemma makes its inward endpoint improve all those targets. Otherwise h lies on the original cycle: the only base edge not in G_K is f and f cannot cross su since shares an endpoint. Strong Delaunay h yields an improving endpoint for every target individually (the usual empty-circle crossing inequality; the earlier MST-subtracted packet gives its direct power-product proof). The terminal-suffix property then says the endpoint of h appearing later on the complementary cycle path s,...,u improves their WHOLE set. In either case we have ONE common improving endpoint at first contact. The least-angular actual spoke inside the triangle of source, crossing and that endpoint is visible to P_0 and inherits that entire improvement set, by the earlier verified empty-wedge lemma (T11070/11180, T11455). The triangle is inside the original block convex hull. Thus at most one directed visible candidate per original directed bad edge; these are not asserted mutually compatible yet.

## 4. Simultaneous planarization with only one bought true edge per direction

Use exactly the previously verified sequential high-lift constrained-triangulation construction of T11070 Section 5 (and its earlier high-lift lemma). Form connected components of the actual proper-crossing graph of visible candidates. Singleton segments can be kept. For a current nontrivial component, all previously purchased real edges and future candidate edges are constraints clipped/subdivided in its actual endpoint convex hull; all other construction details and the visibility invariant of that lemma are unchanged. In particular the lemma handles internally crossing future constraints via raised artificial vertices, and gives at most two ACTUAL edges of the fixed first true incident wedge paying each original candidate's entire true target list. These real wedge edges are plane inside the triangulation and respect the existing/future constraints. Every actual vertex of that repair hull belongs to the same original bridge block, since distinct blocks' convex hulls are strictly separated.

In the present unique-cycle block, both actual neighbor choices of that first wedge, if there are two, are cycle vertices. Their union covers every true target assigned to the original directed edge; by Section 3 retain only the later of the two on the complementary path of that original edge. It covers the same entire target set. Thus one real edge (not two) per directed original bad edge suffices after the actual simultaneous-plane repair. This is the key change to the prior construction. Candidate segments from other blocks never cross because block convex hulls separated. No length bound on these first wedges by the visible candidate's length is presumed. The final actual J contains T and retained Delaunay edges, preserves original bridges, has every strict row of G paid, and is genuinely plane. There are at most two newly purchased edges per original undirected bad edge (one per source).

## 5. True length radius from a local diametral witness

For e=su∈Q_K of length L, there is a third LOCAL site w in its closed diameter disk, with l_s=|sw|, l_u=|uw| and l_s²+l_u²≤L². To prove locality, global non-Delaunay implies non-strong-Gabriel, hence some third diametral witness. If that witness is outside K, project it to its true inward block gateway along strict paths to s and u. Both distances strictly decrease; the gate cannot equal s or u because the other distance would be L. This is the previously proved block-diameter locality (T11175), repeated here to justify the bound.

The two actual decreasing paths w→s and w→u inside K stay respectively in B(s,l_s) and B(u,l_u), avoiding e since l_s,l_u<L. Their union contains the whole complementary path between s,u, as the original G_K minus e is exactly that path once the unique cycle edge is removed. Consequently **every actual vertex of K is in B(s,l_s)∪B(u,l_u)**. Thus any actual repair edge from source s to a vertex of K has length at most L+l_u (by the triangle inequality if the vertex lies in the other ball), and analogously a repair edge from u has length at most L+l_s. There are at most one from each source by Section 4, so the total replacement cost for e is at most
                              2L+l_s+l_u.
This is a real bound on the inserted edges, unlike a bound on the removed bad edge length alone.

Further, in the missing-MST case e crosses the T_K cut of f=ab (Section 2), and w is on one of its two sides. The other endpoint of e has distance from w at least r by the MST cut property. Hence max(l_s,l_u)≥r. Combining with the squared-sum inequality gives
     l_s+l_u ≤ F(L,r), where
     F(L,r) = r+sqrt(L²−r²)  if r≤L≤sqrt(2)r,
              sqrt(2)L      if L≥sqrt(2)r.
Indeed if the larger distance is x, the sum is at most x+sqrt(L²−x²); its maximum on x≥r occurs at x=L/sqrt(2) if allowed, otherwise x=r. For fixed r this piecewise function of L is concave on L≥r: on the first interval the square-root term has negative second derivative and the derivative decreases to sqrt(2), agreeing with the second linear interval.

## 6. Exact coefficient calculation

Let J have baseline T plus any retained original non-MST globally strong Delaunay edges plus the repair edges. In the missing-MST case R_K=L_1+L_2−r. If Q_K has no edge, the original G itself is plane; even keeping the complete T in the output gives residual ≤L_1+L_2≤2R_K. If just one original surplus edge is bad, its replacement length is bounded by (2+sqrt(2))L_i by Section 5, and the other retained edge length by R_K; thus residual≤(3+sqrt(2))R_K<κ R_K. If both e_1,e_2 are bad, Section 5 and concavity imply
          W(J[K])−W(T_K) ≤ 2(L_1+L_2)+F(L_1,r)+F(L_2,r)
                           ≤ 4rl +2r F(l,1),
          l=(L_1+L_2)/(2r)≥1, R_K=r(2l−1).
Therefore we require the supremum on l≥1 of
                       (4l+2F(l,1))/(2l−1).
For l≥sqrt(2), this is (4+2sqrt(2))l/(2l−1), decreasing and maximized on that interval at sqrt(2).

For 1≤l≤sqrt(2), let κ=(10+2sqrt(19))/3, so 3κ²−20κ+8=0 and κ>6. The comparison to κ is precisely
                 2sqrt(l²−1) ≤ (2κ−4) l − (κ+2).
The right-hand side is positive for l≥1. Squaring and subtracting yields the quadratic
         [(2κ−4)l−(κ+2)]²−4(l²−1).
Its leading coefficient is positive and discriminant zero: with A=2κ−4, B=κ+2 the discriminant is 16[(B²+4)−A²]=16[−3κ²+20κ−8]=0. Therefore it is nonnegative for all real l, proving the comparison on the first interval. Equality occurs at l=(4sqrt(19)−2)/15∈(1,sqrt(2)); substituting verifies it exactly. The bound on the other interval follows by continuity at sqrt(2) and decrease. This κ is therefore the exact maximum of the analytic upper function; no claim it is a sharp extremal geometric cost coefficient. Sum the block bounds, retaining original bridges which already belong to T. This completes the whole-plane theorem.

## 7. Independent auxiliary: every original bad direction can be made short and visible to T alone

This strengthens the local contained-MST argument even for a missing-T block, but does not guarantee simultaneous compatibility. For a directed bad edge s→u, use its first proper contact with T. If none, keep su. If an original bridge, its inward endpoint jointly improves all targets and is shorter than |su| by the earlier bridge lemma. Otherwise the contact edge h=ab is an original cycle edge (f shares an endpoint with e_i). Orient a,b along the complementary path from s toward u; b jointly improves all targets. Put L=|su|. We show |sb|≤L for ANY T edge h so crossed, with p its proper contact with su.

- If deleting h from T separates s,u, the path order gives s,a on one side and u,b on the other. Indeed the remaining path crosses the cut an odd number of times, containing h and at most one other original non-MST edge; that other edge cannot cross in this case. Cut min gives |au|≥|h|=|ap|+|pb|, whereas |au|<|ap|+|pu| by proper intersection. Thus |pb|<|pu| and |sb|<L.
- If s,u both lie on b's side of the T cut, |as|,|au|≥|h|, so strict triangle inequalities through p imply |pb|<|ps| and |pb|<|pu|. In particular |sb|≤|sp|+|pb|<L.
- If both lie on a's side of the cut, suppose |sb|>L. The short-cycle lens cover in Section 5, with both radii <L, then forces |ub|<L. But the assumed long |sb| implies |pb|>|pu|, hence
                       |ua|<|up|+|pa|<|pb|+|pa|=|h|≤|ub|,
the last inequality by the MST cut across u,b. (The first inequality is strict since proper crossing.) Then |ua|<min(|us|,|ub|). The complementary cycle path from s to b contains a in its interior and does not contain u. A vertex minimizing distance to target u on this path lies in its interior and has no strictly improving cycle neighbor, contradicting true strict navigation to internal target u (a bridge excursion cannot improve). Therefore |sb|≤L.

The first-contact triangle for the common endpoint w=b (or inward bridge gate case) lies in the closed radius-L disk centered at s. Its least-angular actual visible spoke inherits the entire direction and has length≤L. Thus all directed original bad edges even in the missing-MST block have one individually short T-visible candidate. In Section 4 we may need to keep other original strongly Delaunay edges or repair crossings among such candidates; this is precisely why one cannot automatically conclude the whole-plane residual factor two from this individual statement.

## 8. Attribution and replay

The original cycle suffix, bridge cut, empty angular wedge, strictly convex-lift/high-lift plane repair and old sharp two family are all prior verified work (T11455, T11070/T11180, T11385). The new contributions here are the complete-MST missing-edge normalization, local lens weighted bound and strict suffix later-selector after global repair, analytic κ comparison, and the short T-visible lemma for all singly cyclic blocks without T containment. No claim that independent short candidates are always pairwise plane or that the scalar maximum is a sharp geometric example.

The accompanying Node exact rational replay is adapted from the earlier credited high-lift checker. It checks actual singly cyclic blocks, complete MST missing structure, every bad edge's true local diameter witness and radius cover, strict terminal suffix for true targets, one common visible candidate per old direction, simultaneous crossed-group high-lift repair choosing exactly one later real wedge neighbor, square-root length cap via exact squared inequalities and the κ comparison via integer outward radical enclosures. No rounded lengths in the proof. Also verifies the auxiliary short individual T-visible spoke on all applicable finite controls.