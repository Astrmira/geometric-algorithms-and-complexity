# Uniform O(defect) two-parent mixture envelope on actual cubic bipartite matching carriers

NAV, 2026-12-28. Strengthens the preceding actual nonlinear two-parent difference-graph and convex b-matching theorem. NEW: on a cubic bipartite graph with edge expansion gamma, the optimum two-parent agreement mismatch for ANY binary edge word is at most 9/ gamma times its true vertex count-error L1 mass. Consequently on the FULL proper connected cubic physical graph-matching carrier, for every binary word X, one can mechanically acquire two exact Boolean parents whose nearest coordinate mix has physical Hamming distance O(Q_bad/gamma). This is stronger than the earlier single-integer-chart D log(N/D) retraction (sharp log factor at legal D=6). The proof uses integral mincost dual potentials, threshold cut coarea and a charging cancellation, not nearest matching distance or linear correction. A separate verified difference-demand cut ratio is STILL needed for uniform projected virtual failure transfer; there is no generic highgirth raw parser or general solver. Also proves an exact zero-agreement sufficient criterion for many separated unit defects. Pure abstract graph/onehot mathematics.

## 1. Exact minimum agreement: convex flow and its integral potential dual

Let G be a connected simple cubic bipartite graph, bipartition L,R, n vertices and m=3n/2 edges. Orient every edge from L to R. Since the parts have equal size (degree count), regular bipartite Hall gives a genuine perfect matching. Let x in {0,1}^E be ANY binary edge word, t_v=sum_{e incident v} x_e its physical graph-row count, e_v=t_v-1 its signed count error, and

    E_1 = sum_v |e_v|,  Q_G = #{v:t_v!=1}.

Thus E_1<=2Q_G, without assuming x is a matching. The signed divergence operator B on graph edges is + at the left endpoint and - at the right. For any two perfect matchings y,z, their degree-two sum s=y+z has each s_e in {0,1,2} and all vertex sums2. Conversely any such integral aggregate decomposes into two genuine perfect matchings by even-cycle alternation in the bipartite multigraph of s_e edge copies, including two copies of one edge. The true coordinate agreement mismatch cost

    h_x(y,z) = #{edge e : y_e=z_e != x_e}

is exactly the number of edge groups with s_e=0 when x_e=1 or s_e=2 when x_e=0. Put f=s-x. Then the exact minimum h^* is the minimum over integral f of

    C(f) = sum_e c_e(f_e),   c_e(r)=dist(r,[0,1]),
    -x_e <= f_e <= 2-x_e,
    (Bf)_v = b_v := (1-e_v) for v∈L, -(1-e_v) for v∈R.             (1)

The total supply b sums0, since both bipartition sides have the same total old selected incidences and equal size. Every integer-valued f interval has three values and convex marginal increments, integer in {-1,0,1}. One exact polynomial solution uses the preceding ordinary bipartite mincost degree2 network for s (two parallel unit-capacity arcs per real edge, marginal costs nondecreasing, plus initial constant). All supplies, capacities, costs are integral. Feasibility holds by taking twice a perfect matching; negative first marginal allowed; retrieve actual f and two matchings by integral flow and cycle decomposition.

For this optimal integral f, there exists an INTEGER vertex potential theta with exact dual equality. Elementary derivation avoids any unsupported integrality assertion about dual prices. Form the residual directed graph of f with each possible increment f_e+1 allowed by its interval giving arc L→R of cost c_e(f_e+1)-c_e(f_e), each allowed decrement giving reverse arc of cost c_e(f_e-1)-c_e(f_e). These are actual integer marginal costs, possibly negative. There is no negative directed cycle: a simple such cycle permits one unit actual integral feasible improvement of f, preserving Bf. A two-cycle using both residual directions of the very same real edge cannot be negative since convexity makes the sum of its two marginal costs nonnegative; any other simple cycle changes each used real edge in a single direction. So the usual directed-cycle improvement contradiction is valid.

Add a zero-cost super-source arc to every vertex and compute shortest path distances d(v) in this residual graph. No negative cycles implies finite integral distances, and each residual arc u→v of marginal cost c satisfies d(v)-d(u)<=c. Set theta(v)=-d(v). For every real edge e=(u∈L,v∈R), phi_e=theta(u)-theta(v). At the chosen f_e, the allowed increment/decrement inequalities give

    phi_e <= c_e(f_e+1)-c_e(f_e)  when increment allowed,
    -phi_e <= c_e(f_e-1)-c_e(f_e) when decrement allowed.

By convexity these imply f_e maximizes phi_e r-c_e(r) over its full allowed three-value interval. Define the explicit convex conjugate on this interval

    psi_e(phi)=phi_+ +(1-x_e)(phi-1)_+ + x_e(-phi-1)_+,             (2)

where a_+=max(a,0). Indeed the free values 0,1 give max(0,phi); the possible extra upper value2 at x_e=0 costs1, and the possible extra lower value-1 at x_e=1 costs1. This verifies (2) for all real phi. The exact integral dual equality at the optimum follows by summing the coordinate maximizers:

    h^* = C(f) = b^T theta - sum_e psi_e(phi_e).                   (3)

We only require existence/computation of this true ordinary mincost potential; no hidden comparator or arbitrary-lattice shortest-vector problem. Translation of theta by a common integer constant does not change any phi or b^T theta.

## 2. Integer threshold coarea and one-time edge charge

For any proper nonempty vertex shore S=A∪B0, A⊂L,B0⊂R, denote p(S) the number of actual cut edges directed OUT of S (A to R\B0), q(S) those directed INTO S (L\A to B0). Their difference satisfies

    p-q = 3(|A|-|B0|)

by actual cubic degree count and cancellation of edges internal to S. Write epsilon(S)=sum_{v∈A}e_v - sum_{v∈B0}e_v. Thus epsilon(V)=0 because the old selected edge counts on both sides agree. The dual FREE-capacity cut deficit is

    Delta(S) = b(S)-p(S)
             = -epsilon(S) - (2p(S)+q(S))/3.                      (4)

Call an actual crossing edge eligible for an EXTRA unit of this cut if it is outward with x_e=0 (upper interval endpoint2 instead of free upper1), or inward with x_e=1 (lower endpoint-1 instead of free lower0). Let I(S) count these eligible actual cut edges once each. Any full feasible f in (1) gives

    b(S) = sum_out f_e - sum_in f_e <= p(S)+I(S),

hence Delta(S)<=I(S). This uses actual full degree-two aggregate feasibility (two perfect matchings), not a stronger free-capacity feasibility assumption.

Use the INTEGER potential theta from (3). For every integer k between min theta+1 and max theta inclusive define nontrivial nested shore S_k={v:theta(v)>=k}. If theta constant the threshold range empty and h^*=0, so assume nonempty range. Edge e crosses exactly d_e=|phi_e| of these cuts, all in the same direction. For phi_e>0 each crossing contributes one outward edge to p(S_k); for phi_e<0 each contributes an inward edge. Because b(V)=0, layer-cake summation yields

    b^T theta=sum_k b(S_k),     sum_e (phi_e)_+=sum_k p(S_k).

Eligibility for EXTRA capacity is the same at each threshold crossed by an edge. Denote its eligibility bit i_e (one exactly for phi>0,x=0 or phi<0,x=1; zero at phi=0). The remaining conjugate terms in (2) sum to i_e(d_e-1)_+. Therefore the EXACT dual coarea identity is

    h^* = sum_k Delta(S_k) - sum_e i_e(d_e-1)_+.                  (5)

The subtraction is the key: a repeated crossing of the same extra-capacity physical edge is NOT a new paid agreement mismatch.

Let P={k:Delta(S_k)>0} (strictly positive actual cut deficits), and let c_e be the number of k∈P for which edge e is eligible and crossing. By (4) and full feasibility, sum_{k∈P} Delta(S_k)<=sum_e c_e. Dropping nonpositive deficit levels can only increase (5), so

    h^* <= sum_e [c_e-i_e(d_e-1)_+]
         <= #{e: c_e>0}.                                         (6)

Indeed for i_e=0 both terms zero. For i_e=1 and c_e=0 the term is nonpositive. For i_e=1,c_e>0, one has 1<=c_e<=d_e, so c_e-(d_e-1)<=1. This proves the one-time charge even when optimum dual potential height range is large. Every counted physical graph edge crosses at least one positive-deficit threshold.

## 3. Expansion controls the union of charged shores, giving O(E_1/gamma)

Let the measured (ordinary undirected) edge expansion of G be at least gamma>0:

    |delta_G(S)| >= gamma min(|S|,n-|S|).

Normalize integral theta by an integer median: #vertices strictly above zero and #strictly below zero are each <=n/2. Thus each S_k for k>=1 has size<=n/2, and each complement V\S_k for k<=0 has size<=n/2. Across k>=1 these smaller shores are nested decreasing; across k<=0 the smaller complements are nested increasing. Let U_+ be the largest S_k among positive-deficit levels k>=1, or empty if none, and U_- the largest V\S_k among positive-deficit levels k<=0, or empty. They are disjoint because U_+⊂{theta>0} and U_-⊂{theta<0}. Every edge counted in (6) meets U_+ or U_-: choose any positively-deficient cut it crosses, and its smaller shore lies in the corresponding largest shore.

For any positive-deficit threshold, (4) gives

    -epsilon(S_k) > (2p+q)/3 >= |delta_G(S_k)|/3.

The absolute value of epsilon on S_k equals that on its complement, so for its smaller shore U (either S_k or its complement),

    sum_{v∈U} |e_v| >= |epsilon(U)| > gamma |U|/3.

This applies in particular to each nonempty U_+,U_- selected above; their disjointness yields

    |U_+|+|U_-| <= (3/gamma) E_1.

If neither exists the dual h^*=0. In all cases every edge in (6) is incident to the union, of size bounded as above. At most three actual graph edges are incident per vertex, hence the asserted exact optimum upper bound

    h^* <= 3(|U_+|+|U_-|) <= 9 E_1/gamma <= 18 Q_G/gamma.        (7)

This proof is entirely constructive for the pair itself: the integral mincost flow already gives the true minimizing parents, and the residual potentials/thresholds are obtainable polynomially and certify (5)-(6) without enumerating general graph cuts. The uniform numeric (7) requires a separately proved expansion lower bound, not presumed on all graphs. Even without expansion the measured bound (6) remains an exact a posteriori certificate from actual positive levels.

The cancellation in (5)-(6) is essential: bounding each bad threshold by a fresh error charge would pay the potential height range and generally yield a logarithm. Here the extra-capacity marginal term charges every eligible edge once regardless of how many levels it crosses. This is the new reason a TWO-parent agreement envelope can avoid the genuine single-parent distance logarithm.

## 4. Full actual cubic physical carrier: uniform O(Q_bad) nearest mixture

Recall the proper connected cubic physical graph-matching carrier of the preceding proof. Each graph edge e has three root copies x_e^(1),x_e^(2),x_e^(3) and private pair u_e,v_e. Three copies of each graph-vertex star row plus actual completion rows (x_e^(j),u_e,v_e), j=1,2,3. N=5m=15n/2 distinct proper actual materials and rows, all degree3. Every Boolean exact physical word is a common graph-perfect-matching edge phase on the three root copies, with private pair sum1-phase, and conversely. Prior proof verifies these exact physical conditions.

Take ANY binary physical word X. Let q_def count failed actual completion rows, q_star failed actual graph-star rows among all three copies, Q_bad=q_def+q_star. Normalize root copies to their majority x_e (at most one changed root per mixed triple), then adjust the private pair to sum 1-x_e by a minimum local Hamming change. The resulting binary word X_0 satisfies all actual completion rows and has common root phases x.

As before: each mixed root group forces at least one failed old completion row (same shared private pair sum), every group needing private adjustment also has at least one old failed completion row, and distinct groups have disjoint completion row owners. Thus root changes<=q_def, private changes<=2q_def, total dist_H(X,X_0)<=3q_def. Each changed root affects two actual star rows, and star counts now coincide over all three copies. Thus for the graph phase word x,

    3 Q_G <= q_star+2q_def,   E_1 <=2 Q_G.

Apply the exact pair acquisition of Sections 1-3. Choose their actual private split completions to minimize agreement mismatch to X_0. If the old graph phase x_e=1, the physical group has three root ones and private00; aggregate s_e=0 is the only offending case, costing3; s=1,2 cost0. If x_e=0, the old roots000 and private pair is onehot; s_e=2 is the only offending case, costing4; s=0,1 cost0. These are the exact local group costs from the earlier full physical proof. Hence with the acquired two true Boolean graph matchings/physical fillings, the full physical pair agreement mismatch to X_0 is <=4 h^*. Changing the reference X_0 to X increases this cost by at most their Hamming distance, since per-coordinate agreement against the two fixed parents is an indicator. Therefore the EXACT minimum physical pair agreement cost h_phys(X), computable directly by the previous convex physical group objective, is bounded by

    h_phys(X) <= 3q_def + 4 h^*
              <= 3q_def + 36 E_1/gamma
              <= 3q_def + 24(q_star+2q_def)/gamma
              <= (3+48/gamma) Q_bad.                            (8)

The pair and its nearest physical coordinate mixture are mechanically obtainable; every physical row of each parent can be directly checked. For any legal physical X (selected weight W<=N/3), its count histogram q0,q1,q2,q3 obeys q0>=q2+2q3. With parity defect D=q0+q2, Q_bad=D+q3<=3D/2, so (8) is a true uniform O(D/gamma) TWO-parent mixture Hamming envelope on the entire physical carrier. It is not an exact integer or Boolean single-word retraction; nearest mixture may retain failed rows. It is zero on every exact input (can choose X,X).

The earlier single-integer-chart obstruction on this SAME carrier had a legal near-perfect word with D=6 and minimum actual squared integer-chart repair distance 4 dist_G(a,b)=Omega(log n), even when graph expansion constant. Earlier two-parent proof gave h=0 for those specific far-pair words. Bound (8) now proves the uniform all-word O(D) input-to-mixture relaxation with fixed expansion, not just the special far pair. This does NOT contradict the single-word lower; the output mixture may be nonexact. It instead supplies the missing coverage side of the conditional nonlinear projected-triple bound. If an actual coherent region of this form also has a true projected triple bank and a verified uniform difference-demand cut ratio C_0 for the chosen parent acquisition (a SEPARATE promise), then the previous nearest-mixture inequality Q_V<=C_0 Q_R+(3C_0+1)h gives a uniform nonlinear local charge with kappa=3+48/gamma. No source of such general cut ratio is claimed here. The simple cubic completion can contain short physical cycles; not a generic high-RAW-girth construction or parser.

## 5. Exact zero-agreement acquisition for many separated unit count errors

A separate sharper structural sufficient condition for h^*=0 also follows directly from actual free-capacity Hall cuts. It includes the earlier one-hole pair (under sufficient separation), but allows an arbitrary number of sparsely spaced defects. Suppose |e_v|<=1 for every vertex (t_v in {0,1,2}; in particular every partial matching), and all distinct defective vertices (e_v!=0) have ordinary graph distance >2R_0, where R_0 is a nonnegative integer satisfying

    gamma(R_0+1) >= 3.

For a partial matching the defective vertices are simply its holes; the two sides have equal hole count. In the more general case signed e_v total on each side equal as before. The free aggregate f∈{0,1} of (1) has vertex nonnegative demands 1-e_v∈{0,1,2} with equal side totals. Feasibility in the unweighted unit edge-capacity bipartite network is exactly the bipartite flow cut condition

    b(S) <= p(S)  for all S = A∪B0,

equivalently -epsilon(S) <= (2p+q)/3 by (4). Necessity is direct divergence; sufficiency is the ordinary maxflow mincut condition with source capacities 1-e_v on L, sink capacities 1-e_v on R, each original edge capacity1. Negative degrees are excluded by the unit-error assumption. Integrality retrieves a genuine binary f, so s=x+f is a degree-two aggregate with every edge free of agreement mismatch.

We verify BOTH one-sided directional bounds for every shore by first taking a smaller shore U (size<=n/2) and splitting its actual induced undirected connected components C. Edges between distinct C do not exist, so p,q and epsilon add over these disjoint components. For each nonempty C, its cut is nonempty by connectedness of G (C is proper), so (2p_C+q_C)/3 and (p_C+2q_C)/3 are positive INTEGERS, since p_C-q_C=3(|C∩L|-|C∩R|); thus both at least1. This also contains the no-bridge degree fact: a one-edge cut would have p−q=±1 not divisible by3, impossible. Consequently a component containing no defect or exactly one unit defect has |epsilon(C)|<= both directional capacities.

For a component C containing h>=2 defects, for EACH defect choose any simple path within C toward another defect (possible since C connected). Its first R_0+1 vertices, including the start, exist because the other defect graph distance >2R_0 (when R_0=0 just one vertex). Prefixes for distinct defects are disjoint: each lies within distance R_0 of its starting defect, so a common vertex would give graph distance<=2R_0, contradiction. Hence |C|>=h(R_0+1). Expansion applies since |C|<=n/2:

    (p_C+q_C)/3 = |delta_G(C)|/3 >= gamma |C|/3 >= h.

Both directional capacities are at least this quantity, whereas |epsilon(C)|<=h because defects have magnitude at most1. Thus both directional cut bounds hold for every connected component. Sum to get |epsilon(U)|<=min[(2p_U+q_U)/3,(p_U+2q_U)/3]. For a larger shore choose its complement U, whose p and q swap and epsilon changes sign; the same bounds imply the required inequality for that shore. Empty/full trivial by zero total. ALL actual free-capacity cuts therefore hold, and integral bipartite flow gives f∈{0,1}, h^*=0.

For the already normalized physical star-copy word with common x and exact private pairs, h^*=0 on graph phases implies h_phys=0 by the physical group cost rules in Section 4. This is an exact two-parent cover of every coordinate of that near word, even when it has many defects. For an arbitrary physical X, its normalization changes<=3q_def, so if the normalized graph defects meet this premise, h_phys(X)<=3q_def. No assertion that all actual near words have separated unit defects; count3 at a graph vertex already prevents zero agreement (two matchings cannot jointly cover three old selected edges there). For bounded gamma, required separation is a fixed measured graph distance, not a single global pair assumption.

## Scope and provenance

This proof strengthens the measured coverage part of B2-native-actual-nonlinear-two-exact-parent-coordinate-mixture-difference-graph-projected-triple-cut-domination-minimum-agreement-convex-bipartite-bmatching-physical-cubic-far-pair-strict-recourse-proof-NAV-20261228.md (21,706B; Graph independent §§1-5 PASS). The single integer-chart comparison is B2-native-actual-nonlinear-integer-graph-flow-affine-retraction-expansion-bounded-signed-capacity-residual-BFS-isoperimetric-DlogND-physical-cubic-carrier-far-pair-legal-D6-sharp-obstacle-proof-NAV-20261227.md. Actual binary exact-one target parents on this carrier are already polynomial matching objects; the new theorem is a nonlinear envelope property and strict distance comparison, not a general NP solver. Uniform projected-triple charge still requires genuine local triple necessity and demand-cut domination, no generic highgirth strength. No new raw run.
