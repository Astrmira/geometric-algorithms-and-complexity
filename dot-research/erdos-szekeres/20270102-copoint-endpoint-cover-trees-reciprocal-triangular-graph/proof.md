# Six actual directional cover spanning trees in a smallest unit counterexample, and the planar reciprocal triangular graph

## 1. Statement and scope

As before use a finite actual planar strict-stage stock S of n roots with three linear scores (a,c,d) having sum zero. The opposite order F_r has input coordinate s_r increasing and output s_(r+1) decreasing (r modulo 3). Unit critical arcs and actual compatible triples T give V=|T|, the exact plane-body volume.

Assume a smallest unit counterexample to V>=n, so V=n−1 and every proper substock X has volume at least |X|. For each fixed role r and, independently, either the in-root or the out-root endpoint convention, we prove that each of the n−1 actual compatible triple labels may be assigned ONE actual global F_r-cover edge, the assigned edges forming a spanning tree of all n roots. This gives six spanning trees, not a claim that they are pairwise disjoint.

We also characterize all unordered physical pairs that can be reused in TWO different role-cover trees: they are exactly reciprocal nearest-sector pairs of a six-cone triangular metric. Their straight graph is planar and has degree at most six. Two single-cover edges in distinct roles can cross, and the corresponding general role-cover graphs need not be planar.

## 2. Endpoint-restricted slot neighborhoods are actual order-convex intervals

For a fixed unit critical triple t=(e0,e1,e2), keep the other two arcs fixed and let R_t be their canonical role-r rectangle. The preceding endpoint-restricted Hall theorem gives the left neighborhood of this slot in either convention as

    H_t = { x ∈ S ∩ R_t : x ≤_(F_r) v_t },

where v_t is the actual chosen in-root or out-root of e_r. The rectangle is an F_r-upset in S: increasing the input and decreasing the output preserves membership. Both actual endpoints of a positive compatible arc e_r belong to R_t (by the earlier arc endpoint dominance/restriction theorem); hence v_t belongs to H_t, and is its greatest element.

H_t is order-convex in the GLOBAL F_r order: if x,y∈H_t and x≤z≤y, then membership in both the containing upset and the downset follows by monotonicity. Therefore two possible undirected graphs on H_t are connected:
- the star centered at v_t, with each other root joined to v_t by an F_r comparison;
- the graph of GLOBAL F_r cover relations whose endpoints both belong to H_t. Indeed for every x∈H_t, a saturated finite poset chain from x to v_t remains within H_t by order-convexity.

Thus the latter really uses global cover edges, not artificial covers formed by deleting intermediate labels.

## 3. Proper Hall forces an independent representative tree

The previous endpoint-restricted Hall result proves |N(X)|>=Vol D(X) for every root subset X in either endpoint convention. By the assumed smallest-unit-counterexample minimality, |N(X)|>=|X| for every proper X⊊S, and there are exactly n−1 slots.

For any nonempty family J of slots, put U=∪_(t∈J) H_t. It is nonempty. If U=S, then |U|=n>=|J|+1. Otherwise the nonempty proper complement X=S\U has no neighbors in J, so n−|U|=|X|<=|N(X)|<=n−1−|J|. Hence in all cases,

    |∪_(t∈J) H_t| >= |J|+1.

Choose for each slot t either of the connected edge sets E_t from Section 2. For every subfamily J, the graph formed by the union of its edges decomposes into connected components, ignoring vertices outside its union. Each H_t is contained wholly in one component, since E_t connects H_t. (The inequality for a singleton J ensures |H_t|>=2, so no singleton graph with no edge occurs here.) Group J accordingly as J_1,…,J_c. Each component's vertex set is the union of its H_t, so its graphic rank (number of vertices minus one) is at least |J_i| by the preceding Hall inequality. Summing shows that for every J,

    rank_graphic(∪_(t∈J) E_t) >= |J|.

For clarity, this rank condition alone has an elementary independent-representative proof. Induct on the number m of edge sets. If a proper nonempty subfamily J is tight, first choose its independent representative forest by induction, and contract that forest. Because its size equals the graphic rank of the full edge union of J, the contraction has exactly the same connected components as contracting the full union. For any remaining subfamily I, its contracted rank is rank(E(I)∪E(J))−rank(E(J)) >= |I|. Apply induction and lift the selected remaining edges. If no proper nonempty subfamily is tight, choose any nonloop edge of a first family (its rank is positive) and contract it. For each nonempty subfamily I of the remaining families, its original rank is at least |I|+1, so contracting one edge leaves rank at least |I|. Again apply induction. Empty-family and one-family cases are immediate. This works with parallel edges and loops after contraction; loops cannot belong to the selected forest.

Applying the argument with m=n−1 produces an acyclic representative set of n−1 edges on n vertices, hence a spanning tree. It works independently for each fixed role and each endpoint convention, both for the star-edge version and for the sharper actual GLOBAL cover version. A cover edge is directed from x to y where input strictly increases and output strictly decreases; no root is strictly between them in that order. The six chosen trees may of course reuse some physical pairs. We do not assert simultaneous optimization of all six or that their labels coincide with maximum-chain position alternatives.

## 4. Two-role cover reuse is exactly reciprocal nearest-cone geometry

For any pair of distinct roots, every stage difference is nonzero. Since their sum is zero, precisely one sign differs from the other two. The pair is ordinarily comparable (input/output both increasing, in one orientation) in exactly one role, and is F-comparable in the other two roles. Consider, after a cyclic relabeling and possibly interchanging the two roots, x,y with

    a_x<a_y, c_x<c_y, d_x>d_y.

The two F-comparison roles are (c,d) and (d,a). A global F-cover in the former means the closed parallelogram

    R_cd = {c_x<=c<=c_y, d_y<=d<=d_x}

contains no stock root other than x,y. Indeed its points are exactly the F interval, with no additional stage-frame constraints beyond the plane a+c+d=0. Strict stages make every other point in the interval strictly between the two order endpoints. Similarly for R_da={d_y<=d<=d_x, a_x<=a<=a_y}. Define the two closed triangles in the actual score plane

    T^- = {a>=a_x, c>=c_x, d>=d_y},
    T^+ = {a<=a_y, c<=c_y, d<=d_x}.

The exact set identity is

    R_cd ∪ R_da = T^- ∪ T^+.

To prove it, every point in R_cd has c,d between endpoints; if a>=a_x it is in T^-, and otherwise a<a_x<a_y makes it in T^+. The same holds with a,c exchanged for R_da. Conversely a point in T^- has d<=d_x by the zero sum, and cannot have both a>a_y and c>c_y since then d<d_y. Thus at least one of a,c is between its endpoint values and the point lies in R_cd or R_da. The reversed argument gives the same for T^+.

Consequently x,y are covers in both of their F roles iff both minimal opposite-oriented triangles T^-,T^+ contain no other stock roots. This has an exact nearest-sector interpretation. The triangle T^- is precisely the closed part of the six-sign cone at x in which a,c increase and d decreases, cut off at height d_y. Because stages are strict, y is the unique nearest eligible root in this cone measured by d_x−d_y iff this triangle contains no other root. The reversed cone at y gives the identical interpretation of T^+. The other five cones follow by cyclic coordinate permutation and reversal; this accounts for every sign pattern. This is a fixed triangular (affine six-cone) distance, not an assertion about Euclidean balls. Thus the two-role reuse graph is exactly the mutually nearest-in-opposite-cones graph. A root has at most one candidate in each of its six cones, so its degree is at most six.

## 5. Straight planarity of all double-cover edges, with no orientation gap

Every double-cover edge has BOTH kinds of empty triangle by Section 4. In comparing any two such edges, always choose the SAME orientation for both, namely the lower-coordinate triangle

    T_e = {s_i>=min(s_i(x),s_i(y)) for all i=0,1,2}.

This is available for every edge, regardless of its pair sign pattern; the reverse-only triangle is never needed in the crossing comparison.

For two disjoint endpoint pairs, their respective chosen triangles have the two endpoints of the other edge strictly outside. Write the three threshold vectors as t,u. If one dominates the other coordinatewise, the smaller contained triangle would have its endpoints inside the larger, impossible. Hence there are strict threshold differences in both directions. Since there are three coordinates, either u_i>t_i in exactly one coordinate i, or t_i>u_i in exactly one coordinate i (or both). In the first case both endpoints of the first edge belong to T_t but not to T_u, so both strictly satisfy s_i<u_i; the other edge's two endpoints satisfy s_i>=u_i. The corresponding straight segments lie on disjoint sides of that affine line. In the reverse case interchange the two edges. Thus any two edges with disjoint endpoint labels cannot cross or touch. Two double-cover edges sharing a root cannot overlap beyond it, since then one other root would lie on a segment of the other edge and inside its empty triangle. This proves straight planarity for the full double-cover graph, not just one orientation class.

## 6. Genuine single-cover crossings and limits

Single-role cover graphs need not admit this straight-segment conclusion. Here is an exact four-root stock in scores:

    x_+=(10,−1,−9), x_−=(−20,2,18),
    y_+=(−9,10,−1), y_−=(18,−20,2).

Every stage is distinct. The x pair is an F_(a,c) cover, since neither y root lies in its closed (a,c) rectangle; it is NOT a cover in its other F_(d,a) role, because y_+ is in that rectangle. The y pair is an F_(c,d) cover, since neither x root is in the closed (c,d) rectangle; it is NOT a cover in its other F_(a,c) role, because x_+ is in that rectangle. Their straight segments meet at the origin, interior to both. Thus two single-cover edges from different roles can actually cross without either being a double cover. This demonstrates why one cannot simply apply a planar edge count to the union of the six necessary trees.

The double-cover planar/degree constraint is a genuine structural restriction on any reuse between DIFFERENT roles. It gives no automatic lower bound on the number of reused edges, and imposes no new restriction on reuse between the in- and out-conventions of the same role. Establishing a contradictory shared slot/edge budget remains open. No direct-count counterexample or proof is asserted here.

## 7. Checks

The standalone checker verifies the pair-role count, rectangle/triangle union identity at all stock roots, reciprocal nearest-cone equivalence, degree bound and noncrossing for double-cover disjoint-edge pairs on 2,500 actual integer stocks, 21,485 roots, 102,116 unordered pairs, 25,611 double covers, 204,232 directional nearest tests, 1,207,636 union checks, and 119,774 double-edge crossing checks. It also positively checks 44,292 crossing pairs of single-cover edges (without restricting to distinct roles in that count) and the explicit distinct-role four-root example.

Independently, 3,000 synthetic families of actual order-convex intervals in real stage posets are tested for the hyperforest condition, with 4,127 subset checks and 42 qualifying families. For each qualifying family the checker verifies all graphic rank conditions and constructs both a star and an actual global-cover representative forest using the elementary contraction recursion; all 84 pass. These are tests of the new abstract theorem and physical pair geometry, not simulated counterexamples to the original direct count.
