# Planar Minkowski-chain sandwich interpolation for arbitrary convex bodies

This gives a direct convex-geometric explanation of the trace order-convexity result, and extends it from ellipses to **all compact planar convex bodies with nonempty interior**.

**Theorem.** Let K1≼K2≼K3 under Minkowski summand order (up to translation). Let E1 and E3 be arbitrary translates of K1 and K3. There exists a translate E2 of K2 with
    E1 ∩ E3 ⊆ E2 ⊆ E1 ∪ E3.                                    (1)
This includes overlapping, nested, merely touching and disjoint endpoints. In particular on any ordered Minkowski chain, the shapes that realize a given finite-stock strict point trace form an interval in chain order. The same holds for uniform closed membership, and for uniform open membership. Every finite comparable palette therefore admits exact greedy minimum sampling for complete/heavy trace retention, with no metric/elliptic restriction.

## Strict geometric preparation

First suppose all three shapes have smooth support functions and positive radius of curvature, and every consecutive summand difference is likewise smooth with positive curvature. Every comparable pair with strict difference has the following precise boundary alternatives:
- If common tangent normals agree, their relative translation is the unique support point of the summand difference in that normal direction. It lies inside the difference body, so the smaller translate is contained in the larger. That difference body has a smooth boundary with a unique normal per point, so two distinct common same-normal tangent contacts are impossible.
- If common normals oppose, the interiors are disjoint across the common tangent line; a strictly convex pair in that case can share at most one contact.
- Noncontained intersecting interiors consequently have only transverse boundary crossings. The earlier negative-support-arc proof shows at most two; noncontainment plus overlap forces exactly two.

To see explicitly why the first assertion holds, if L=K+M and p is the common boundary point at normal n of K+t and L, their unique support points obey p_K(n)+t=p_L(n)=p_K(n)+p_M(n), so t=p_M(n)∈M. The second assertion is the supporting halfplane property. The two-crossing bound follows because the part of ∂(K+t) outside L is a connected arc: normals n where h_{M−t}(n)<0 form a connected open arc, their continuous support-point path lies outside L, and each separating halfplane cap of the smaller boundary meets that path. Details are in c4-general-convex-shape-width-net-theorem.md. This removes any ambiguity about tangencies at the two fixed chord contacts; generic perturbing the contacts themselves is not used in the proof below.

## Nested endpoints

If E1⊆E3, then with E_i=K_i+c_i and K3=K1+M12+M23 one has c1−c3∈M12+M23: this follows immediately by subtracting the support function of K1 from the containment inequalities. Decompose c1−c3=m12+m23 and set E2=K2+c3+m23. Then E1⊆E2⊆E3, proving (1). Reverse containment E3⊆E1 is possible in the non-strict setting only for equal area/equal translated sets, hence trivial; strict comparability makes it impossible. If E1∩E3 is empty, choose any K2 translate inside E3 via its summand difference and (1) is immediate.

It remains to consider nonnested strict-comparison endpoints with intersecting interiors. Their boundaries then cross properly at exactly two points p,q. Rotate and translate the plane so the straight chord [p,q] is horizontal at height zero. All shapes can contain p,q: K1 already does so and every larger comparable body can contain a translate of K1.

## Two contact branches through a prescribed chord

For any one of the strictly convex smooth shapes K consider its possible translations containing p,q:
    Z_K=(p−K)∩(q−K).
This is a compact convex lens, possibly a singleton. Its maximum and minimum y-coordinate centers each have both p and q on the boundary of the corresponding translate. Indeed if only one center constraint is active, the local vertical extremum must be the top/bottom support of that one translated center body (otherwise move a short way along a convex segment toward its extremum while remaining in the other center body). The corresponding site is at the bottom/top support point of K itself. A distinct same-height site cannot then be in that strictly convex K. So both constraints are active. If both were inactive, a vertical center move would be possible.

When Z_K has interior, the two extremal y-values are distinct; the two curves p−∂K and q−∂K have precisely two proper intersections (same-shape translations with overlap and neither containing the other). Thus these are the only two translations placing both chord endpoints on their boundary. Call them E_K^+ (maximum center y) and E_K^- (minimum center y). If Z_K has no interior, it is a singleton: two distinct feasible centers would have an open segment lying strictly inside both strictly convex center bodies. Then the two branches coincide. For K2,K3 in the strict comparison chain, the pair fits in their interior by adding a positive-curvature body to K1, so their two branches are distinct.

## Cap inclusion, not just heights

Each translate through p,q splits into its upper and lower closed convex caps along their common chord. Two strictly comparable different shapes placed through p,q cannot be nested: nested common contacts would both be same-normal tangencies, contradicting the strict summand difference as above. External tangent contact is also impossible at two distinct p,q. Hence their boundary crossings are exactly p,q, both proper. Two distinct placements of the same shape through p,q likewise cross exactly there.

The caps in each fixed half-plane are therefore ordered by actual set containment. Here is a direct proof avoiding assumptions about graph parameterizations or horizontal overhang. Take the midpoint r of the chord; its upward ray initially lies in the interior of both bodies (strict convexity of the segment), and hits their upper boundary arcs at two distinct heights because p,q are the only boundary intersections. The lower ray-hit point lies strictly inside the other body. Its entire open boundary arc connecting p,q stays on one side of the other boundary, since there are no additional intersections and the open arc is connected. Thus that entire arc lies inside the other body, and convexity gives inclusion of the cap. The same reasoning applies in the lower half-plane. If the upper caps are strictly ordered and the lower caps in the same direction, the whole bodies would be nested, impossible. Thus the two cap orders are opposite. Moreover upper-cap inclusion is distinguished by the body's maximum vertical height: the strictly smaller cap's top point, not on the chord, lies strictly inside the larger body and has strictly lower height. The lower-cap analogue uses minimum height.

For each fixed shape, E_K^+ has no smaller upper extent and therefore an upper cap containing that of E_K^-; its lower cap is contained in E_K^- (with equality if two branches coincide). Write these caps U_i^+,D_i^+,U_i^-,D_i^-.

If K_i≼K_j strictly, E_{K_i}^+ is contained in *some* translate of K_j (by its summand property), which also contains p,q. The maximum-center-y choice E_{K_j}^+ has top height at least that containing translate, thus at least the top height of E_{K_i}^+. The preceding cap result makes this an actual cap inclusion, with bottom order reversed. Similarly use the minimum-center-y placements. Therefore all four orders are
    U_1^+⊆U_2^+⊆U_3^+,     D_1^+⊇D_2^+⊇D_3^+,
    U_1^-⊇U_2^-⊇U_3^-,     D_1^-⊆D_2^-⊆D_3^-,
and at each i,
    U_i^-⊆U_i^+,    D_i^+⊆D_i^-.

The endpoints E1,E3 must each be one of their two branch placements, since both pass through p,q. If both have the same branch, choose that branch of K2: all upper and lower caps are between the endpoint caps. If E1 is plus and E3 minus, choose E2 minus, since
    U_3^-⊆U_2^-⊆U_1^-⊆U_1^+,
    D_1^+⊆D_1^-⊆D_2^-⊆D_3^-.
If E1 is minus and E3 plus, choose E2 plus:
    U_1^-⊆U_1^+⊆U_2^+⊆U_3^+,
    D_3^+⊆D_2^+⊆D_1^+⊆D_1^-.
Thus both caps of E2 contain the intersection of the corresponding endpoint caps and lie in their union. Both bodies share the chord; joining the two halfplanes proves (1). This is the required cap-set sandwich, not merely a comparison of extremal support heights.

## Arbitrary nonsmooth bodies, non-strict comparability and boundary-only intersections

All these follow by one common convex approximation and limit. Choose origins inside each K_i, shifting the recorded endpoint translations accordingly. For arbitrarily tiny ε>0 simultaneously approximate the support functions by convolution against the same positive smooth narrow angular mollifier (rotation-average of bodies), and add the same tiny disk so each approximated support exceeds the original everywhere strictly. For any Minkowski difference the common convolution preserves its support-function status, and common disk addition cancels in differences. The resulting nested shapes are smooth with positive curvature and converge in Hausdorff metric to the originals. Uniform outer approximation can be guaranteed explicitly by choosing the added disk radius greater than the maximum of the three convolution support errors. Now multiply the i-th approximating shape about its interior origin by 1+iε, making consecutive summand differences include a positive coefficient of the later smooth positive-curvature shape. Their support functions have strict positive curvature, and the approximations still contain their originals. The fixed endpoint translates of these approximations thus contain E1,E3, and if their original intersection was nonempty the perturbed endpoints have intersecting interiors (from strict outer margins).

Apply the strict theorem to the approximated triple, obtaining intermediate translates E2^ε. For nonempty original intersection their centers are uniformly bounded because every E2^ε contains one fixed point of that intersection and the shapes remain bounded. Choose a convergent subsequence of centers. Hausdorff convergence to a translate E2 of the original K2 gives both inclusions in (1): every original intersection point was in each E2^ε, and every point of the limit of E2^ε lies in the closed limit of the endpoint unions, E1∪E3. If original intersection is empty, choose E2 inside E3 directly as before. This handles coincident shapes, curved/flat boundary contacts, nonsmooth corners, and endpoints touching only on their boundaries.

## Exact trace conventions

For closed-body queries the sandwich immediately retains every common trace: included points belong to the closed intersection and outsiders to the exterior of the union. For strict traces included points lie in both interiors, hence a whole neighborhood lies in the intersection and in E2; outsiders are strictly outside the compact endpoint union. Thus no strictness is lost in the limit.

For open-body queries, a nonempty common trace guarantees intersecting interiors. In that situation
    int(E1 ∪ E3)=int E1 ∪ int E3.
To verify the nontrivial containment, if a point lies in the union but neither interior, and is outside one closed body, choose an outward support direction from the other and a small move staying outside both. If it is a common boundary point, take a point z in the common interior. Every supporting outward normal of either body at that boundary point x has strictly negative dot product with z−x. Hence small moves along x−z lie outside both bodies. Such an x is not interior to their union. This proves the displayed identity. An excluded open-convention point is therefore not interior to the sandwich body, whereas included points are interior. Empty trace is always available by translation. No nonuniform site-specific boundary rule is asserted.

Thus arbitrary compact convex shapes in a Minkowski chain have order-convex singleton, pair and full trace supports along the discrete or continuous chain. For a finite sorted allowed shape list, each trace corresponds to one consecutive interval; minimum complete/heavy trace preservation is exact interval stabbing greedily using the rightmost allowed member of the earliest-ending remaining interval. This does not claim that supports stay intervals across incomparable shapes.

## Independent controls

The companion exact polygonal control constructs generic crossing endpoint translates of three actual polygon Minkowski chains, computes p,q by exact segment intersection, and computes both candidate center extrema from the real clipped lens (p−K2)∩(q−K2). Weak polygon shapes with flat edges can make the vertical extrema fail, unlike the strict smooth theorem. The script therefore tests the exact region of centers containing the entire intersection, intersected with the summand difference M23 so the middle body lies inside the larger endpoint, and allows its additional vertices. It checks the *actual sandwich*: every endpoint-intersection vertex is in the middle polygon, and its union-coverage area equals its full area by exact inclusion-exclusion polygon clipping. For closed convex polygons, equality of these areas implies inclusion in the closed union; any outside point would have a neighborhood of positive area inside that full-dimensional polygon. All 437 generic crossing endpoints passed: 354 via a vertical chord-extremal center and 83 via a center whose middle body is contained in the larger endpoint. The latter are genuine weak-summand/flat-contact controls; do not extend the two strict branches directly to arbitrary polygons. Also verified 45 nested pairs, 25 touching pairs (including a shared edge), and 24 disjoint pairs. A total of 1,875 generic endpoint pair crossing counts were zero or two. A separate exploratory random polygon incidence scan of 2,000 stocks found no interval failure, but the analytic proof and exact controls—not that numeric scan—are the evidence.
