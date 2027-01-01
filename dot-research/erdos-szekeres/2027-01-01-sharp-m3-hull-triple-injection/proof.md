# Sharp global three-copoint count when the actual hull is a largest convex subset

## Theorem and scope
Let P be a finite set in planar general position, N≥3. Let H be its actual convex-hull vertex set, h=|H|, and K be the largest size of a convexly independent subset of P. Let M_3 be the labels with exactly three copoints, in the convention that a copoint at x is an inclusion-maximal subset S with x outside conv S. If h=K, then there is an injection from M_3 into the set of 3-element subsets of H, assigning to each point a triangle of H that strictly contains it. In particular
  #M_3 ≤ binom(h,3) = binom(K,3),
  #{x with at most three copoints} ≤ K+binom(K,3).
The construction in the separately frozen classical XES odd-binomial packet attains equality for every K≥3 (and K=2 is trivial). P may contain additional many-copoint points; no restriction to triangle hulls, decomposable stocks, or all points having ≤3 copoints is used for the upper theorem. The assumption h=K is essential in this proof. For arbitrary δ=K−h≥0 we obtain a precise virtual-offset lemma in §5, but not the proposed universal cumulative upper.

## 1. Three cyclic class arcs and unique shared-triangle alignment
For a label x with exactly three copoints, the copoint circular-majority lemma implies every other label belongs to exactly two copoints. Partition P minus x into the three classes according to which unique copoint excludes it. Then x∈conv S iff S meets all three classes. This follows directly by maximal extension of subsets avoiding x. Each class nonempty; x is not a hull vertex (a hull vertex has exactly one copoint), and since x∈conv H every class contains some hull label. Each class is exactly one open halfplane trace restricted to P minus x, the complement of its copoint, because any maximal convex subset avoiding x is separated by a line through x with no other site on it (as proved in the exterior copoint packet). On the convex hull, each class therefore forms a nonempty contiguous circular arc, in ordinary CCW hull vertex order. The three class arcs partition H.

Any actual enclosing triangle T=(a_1,a_2,a_3) of hull vertices for x has exactly one anchor in each class; name the classes by the anchors. Suppose x,y have a common enclosing hull triangle T. Both x and y have positive barycentric coordinates relative to T. For **every** other label z in the original P (not necessarily inside T), its class at x is
  argmax_i z_i/x_i,
using the affine barycentric coordinates z_i relative to T. The maximum is positive because Σ z_i=1. If z is an anchor the claimed winner is immediate; otherwise GP excludes a tie (two equal ratios give collinearity of x,z and the remaining anchor). Indeed x belongs to triangle(z,a_j,a_k), {i,j,k}={1,2,3}, iff they represent three distinct classes at x, and solving its barycentric coefficients gives coefficient x_i/z_i>0 for z and strictly positive x_j−(x_i/z_i)z_j, x_k−(x_i/z_i)z_k exactly for the unique positive maximum ratio. Thus the class formula applies equally to hull vertices outside T with some negative barycentric coordinates.

If any hull label z changes its class from i at x to j≠i at y, both winning coordinates z_i,z_j are positive and the two strict winner inequalities imply
  y_i/x_i > y_j/x_j.
All moves follow strict decreasing order of these three scalings, hence cannot form a directed cycle between class names. Consequently whenever a second hull triangle T' contains both x and y, its assignment of one anchor per class at x, and one per class at y, induces the **identity** matching in the names fixed by T: any nonidentity permutation of three names would have a changing cycle, impossible. Thus the alignment of their class triples through a common enclosing hull triangle is unique and independent of the choice of that triangle. In particular it preserves cyclic class order (all class arcs are contiguous and each matched triple chooses anchors in that cyclic order).

The class of y at x is the unique maximum of y_i/x_i and the class of x at y is the unique minimum of y_i/x_i, hence their corresponding names are different. There is a unique third name C, called the missing class for this pair. Which two class entities are missing is independent of the chosen common triangle, by alignment uniqueness.

## 2. Directed graph of missing-class entities
An entity e=(x,C_x) is a point x∈M_3 and one of its three classes. Use CCW hull order to name its preceding class A_x and following class B_x, so A_x,C_x,B_x form this cyclic order. All three hull intervals are nonempty. In set containments below the class names refer to their restrictions to H unless specified otherwise.

For each pair of distinct points x,y∈M_3 admitting a common enclosing hull triangle, join their uniquely aligned missing-class entities e=(x,C_x), f=(y,C_y) by exactly one directed edge. Choose e→f when y is in B_x of x and x is in A_y of y; otherwise choose f→e. This is well-defined: the mutual-class names are the two other classes, different, and their cyclic alignments are consistent across the two points. Under an edge e→f, in a shared anchor triangle with class names A,C,B, the y/x coordinate scalings have strictly decreasing order B,C,A (maximum is B because y∈B_x; minimum is A because x∈A_y). The winner-transition property of §1 gives:
  A_x ⊆ A_y,   B_y ⊆ B_x.
Indeed the least scale A cannot lose to another class and the largest scale B cannot receive any changing hull label.

Take any directed path e_1,...,e_t (or initially any finite directed walk), with points x_r and classes C_r, preceding A_r, following B_r. By nested inclusion, choose common hull anchors a∈A_1 and b∈B_t. They are in A_r and B_r at every step, respectively, and distinct. All C_r lie in the same open CCW hull arc from a to b (going through C, since A,C,B is the class order for each r). In the ordinary linear order along this arc, the first and last vertices of C_r are both nondecreasing along the path. Indeed A_r grows, so the initial run from a of A_r cannot shrink; B_r shrinks, so its final run ending at b cannot enlarge. This proof handles endpoints unchanged, possible strict changes of interval length, and arbitrary wrapping of the original global hull indexing. Every individual path has one common arc avoiding its common anchors a,b, so does not make a full turn.

## 3. A common two-anchor chart proves all path points are usable together
For a path as in §2 choose any third actual hull vertex c_0 in its common open arc a→b, e.g. a vertex of C_1. In homogeneous affine barycentric coordinates relative to (a,b,c_0), every member of the open hull arc, and each path point p=x_r, has strictly positive third coordinate t: for p use its strict interior position in triangle(a,b,c_p) where c_p∈C_r is any hull label. All these triangles lie to the same side of the chord ab, since all their third anchors are on this common arc of a convex polygon. Define the finite projective coordinates
  u(p)=p_a/t_p,   v(p)=p_b/t_p.
Anchors a,b themselves have t=0 and serve as two distinct directions in the affine chart; no actual infinite coordinates are evaluated.

For each path point p and any other point q on this common side of ab, the following hold:
- If q∈C_p then p∈conv(a,b,q) by the three-class rule. All triangle coefficients strict by GP, so division by t_p gives u(q)<u(p) and v(q)<v(p).
- If q∈A_p, choose c_p∈C_p on the hull. Then p∈conv(q,b,c_p) with positive coefficients. The a-numerator of b is zero, and t_b=0, so dividing the a-coordinate by t_p expresses u(p) as a positive weighted average of u(q) and u(c_p). But u(c_p)<u(p) by the previous bullet. Therefore u(q)>u(p).
- If q∈B_p, use p∈conv(a,q,c_p) and the b-coordinate, obtaining v(q)>v(p).

On each edge x_r→x_(r+1), the latter belongs to B_r at x_r while the former belongs to A_(r+1) at x_(r+1). Thus v strictly increases and u strictly decreases along the whole path in the common chart. For any two path points p earlier than q, v(q)>v(p) implies q∉C_p and u(p)>u(q) implies p∉C_q. This proves the **all-pairs** missing-class exclusion, not merely adjacent exclusion.

It also rules out repeated ground labels anywhere on a directed walk, since the same geometric point has the same u,v in its common chart. In particular the entity graph has no directed cycle. For any directed path, arbitrary path subset S of its distinct ground points can be combined with all hull labels outside the union of the selected corresponding missing classes C_p: each p sees no member of its class C_p within this combined stock, so p is not in the convex hull of the others. Every retained hull vertex remains extreme. Hence, writing δ=K−h,
  |S| + h − |∪_(p∈S) C_p| ≤ K,
  |S| ≤ |∪ C_p| + δ.
The C_p in the union are their hull intervals. The union may be disconnected; no chain consecutiveness is needed for the geometric inequality. In particular it holds for the entire path.

## 4. Global circular greedy representative assignment (δ=0)
Index H in CCW order modulo h. Each entity e has a circular interval C_e with unique first/start index l_e following its nonempty preceding class A_e, and positive length s_e. For an edge e→f define Δ(e,f) as the nonnegative CCW displacement from l_e to l_f, chosen in {0,...,h−1}. On any directed path this is exactly the ordinary difference of start indices in the single common open arc of §2, because both endpoints are nondecreasing. Consequently the sum of Δ along the path telescopes to the ordinary displacement from first start to last start, and is <h. The whole union of intervals along the path lies between the first start and last end of that open arc, of length at most ΣΔ+s_last (with no assumption of gap-free union).

Since the directed entity graph is a finite DAG, define nonnegative integral offsets in topological order:
  q_f = max(0, max_(e→f)(q_e + 1 − Δ(e,f))).
For any entity f, choose a maximizing predecessor whenever the maximum is positive and continue backward until the offset is zero. This gives a directed path of t entities ending at f, with
  q_f = t−1 − ΣΔ.
The zero case is the one-entity path. By §3 and the common-arc span inequality,
  t ≤ |∪ C_e| + δ ≤ ΣΔ+s_f+δ.
Thus q_f ≤ s_f−1+δ. In the case δ=0, assign e the actual hull representative r_e at index l_e+q_e modulo h, which belongs to C_e. On every edge e→f, Δ+q_f−q_e≥1. Both representatives lie in the same common open arc of their two-entity path, hence their CCW ordinary coordinates differ strictly and they are distinct even modulo h.

For each m3 point x, take the three assigned hull representatives, one in each class. They are distinct (classes disjoint), and by the rooted closure rule their unordered triple T_x strictly encloses x. If T_x=T_y for distinct points, this actual hull triangle contains both. Therefore their unique class alignment of §1 is the one matching these chosen anchors. In particular the two missing-class entities for this pair have the identical assigned representative in T_x. But their directed edge in §2 requires distinct representatives by the greedy construction, contradiction. Thus x↦T_x injective. Number of hull triples binom(h,3) gives the theorem.

Note that this proof really is global: each class entity has one representative assigned in the same DAG, independently of which shared triangles define its various edges. It does not simply run a separate matching in each anchor chart.

## 5. Arbitrary δ≥0: certified virtual offset only
All arguments preceding use of the δ=0 assumption remain valid. In particular the finite global DAG and the integer offsets exist for arbitrary h≤K and satisfy 0≤q_e≤s_e−1+δ. For δ>0, offsets can exceed the actual class interval; replacing them by real representatives or treating them as common dummy labels is not justified. The virtual-offset theorem is a distinct exact structural restriction. No universal count K+binom(K,3) is concluded for h<K.

## 6. Replay
Run `node check.js > run.json`. It uses actual integer geometry, recomputes maximal copoint sets from all boundary-ray halfplane traces, verifies each three-class hull arc partition, finds all possible cyclic matches by actual intersections and enclosures, tests the unique common alignment and nested-class directions, builds the complete global DAG, checks every maximizing path (all ground labels distinct and all pairwise missing-class exclusions), offsets and the δ=0 physical unmarked triangle injection. It tests classical XES three-copoint cutoffs K=3..9 of sharp sizes, and 165 deterministic additional actual integer stocks in GP. All convex maxima are computed by exact slope-ordered dynamic longest chains with common endpoints. This finite replay tests the structural assertions; the proof above applies at all sizes.
