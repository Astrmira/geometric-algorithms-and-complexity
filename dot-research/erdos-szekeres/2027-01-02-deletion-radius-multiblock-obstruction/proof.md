# Sharp deletion radius for a non-maximal hull: genuine multi-cap stocks

**Status: proved exact geometry theorem and sharp local-test obstruction.** This is not a lower bound on algorithms for Erdős–Szekeres, and not a counterexample to the phase-Hall conjecture at h=K. It shows that checking side counts after small numbers of actual line deletions cannot certify the dual side-maximality property. It also provides an explicit positive h=K family with exact m=3 grading.

## 1. The exact construction theorem

Take any m≥2 and positive integers n_1,...,n_m, with N=Σ n_i and h=Σ min(2,n_i)≥3. Put k=max(h,max_i n_i). There exists a genuine planar rational general-position stock P on N labels partitioned into these groups, such that:
- Its full hull has exactly h labels, the two endpoint labels of every group of size≥2 and every singleton.
- Every pure-group subfamily is convexly independent.
- Every mixed subfamily, with surviving group sizes b_i, has at most Σ min(2,b_i) hull labels; in fact any nonendpoint of any occupied group is strictly in the triangle formed by that group's surviving endpoints and any one surviving label from another group.
- Consequently its largest convex-position size is exactly k.

Proof. Choose m different macro centers v_i on the unit circle, with rational coordinates. Write u_i for the counterclockwise unit tangent (a rotation of v_i), n_i^* for the inward unit normal −v_i; the star distinguishes this vector from group size. Each other macro center v_j is strictly inward of the tangent line at v_i: n_i^*·(v_j−v_i)>0. For any group of size≥2 use distinct rational parameters t in [−1,1] including both endpoints and place its labels at
    q_i(t)=v_i+ε t u_i+ε²(1−t²)n_i^*.
A singleton is placed at v_i. Take a sufficiently small positive rational ε simultaneously for all groups; finiteness makes the strict conditions below uniform. This is a real physical configuration, not an abstract incidence model.

In the (u_i,n_i^*) coordinates centered at v_i a local point is (εt,ε² f(t)), f(t)=1−t² strictly concave. Thus every same-group triple in increasing t has nonzero signed area, and each whole subchain is convexly independent (every point of a strictly concave graph has a strictly supporting upper tangent). Now take a<b<c among group i and any outsider z from group j. Its coordinates in this chart are (Z,H) with H≥positive macro constant for small ε and Z bounded. The triangle q_i(a),q_i(c),z has the following strict side tests for q_i(b):
- Relative to the chord q_i(a)q_i(c), the middle label q_i(b) lies strictly on the inward side by concavity. The outsider is on that same side for small ε, because the leading determinant is ε(c−a)H>0.
- The determinants of the other two inward triangle sides comparing q_i(b) have leading terms ε(b−a)H and ε(c−b)H of positive sign in the cyclic orientation q_i(a),q_i(c),z. All terms involving f or Z corrections have order at least ε², so these signs are strict for small ε.
Thus the middle point lies strictly in the actual triangle with the outsider. The same test applies to every ordered triple in every group, and all actual outsider choices. A triple with two labels from one group and a third from another is noncollinear by the leading determinant ε(c−a)H. A triple from distinct groups is noncollinear by its nonzero macro limit (three different circle centers). Hence all triples are in GP; label distinctness likewise follows from tangent coordinate or distinct macro limits.

The two endpoints of each nonsingleton group lie on its macro tangent support line: all same-group interior labels have strictly positive inward distance, and all other groups also lie strictly inward for small ε. That tangent supports precisely its two endpoints, which are extreme. A singleton similarly is the sole contact on its tangent line, hence extreme. Since every group-interior point lies in the triangle of its group's endpoints and any other group label, there are no other full-hull vertices. Therefore the full hull has exactly h. For a mixed subfamily the very same triangle certificate eliminates all nonendpoints of each occupied group; there need not be equality in the smaller hull bound. For a pure subfamily all its labels are extreme. These two cases show every convex-position subset has size≤k; equality follows from the full hull or a largest pure group.

## 2. Sharp failure of bounded deletion certificates

For any genuine P with h=|H(P)| and K>h, define its deletion radius
    d(P)=min{|D|: |H(P minus D)|>h}.
Always d(P)≤N−K, by retaining a largest convex-position subset of K labels. The previous theorem attains equality whenever max_i n_i=K>h.

Indeed any mixed surviving stock has hull≤h, so a deletion exposing >h vertices must leave a pure group with more than h labels. That costs at least N−max_i n_i=N−K deletions. Deleting all groups except a largest one attains the bound. In particular take two groups of sizes a≥b≥5, h=4, K=a, N=a+b. Then d(P)=b=N−K. The full hull is a quadrilateral, but no deletion of fewer than b labels witnesses any hull increase. This includes b=a and arbitrarily large a: d(P)=N/2 is a linear worst radius. It also permits arbitrary unbalanced a≥b, so no fixed deletion budget suffices even when K is almost N.

By ordinary projective duality, the h-side chamber corresponding to P appears side-maximal after all line deletions of size<b, yet is not deletion-side-maximal. This is a sharp obstruction to local deletion-side checks, not a computational lower bound (a different global invariant may detect the large convex subfamily immediately). It also says nothing adverse about an actually side-maximal h=K chamber. More generally any prescribed even h≥4 and odd h≥5 can be realized by the corresponding number of nonsingleton groups and at most one singleton, with a range of parameters attaining d=N−K.

## 3. Exact local copoint grade and Hall in the h=K subfamily

Assume a nonendpoint x in one group, so both its left and right tangent neighbors exist; at least one other group exists. Its rays to outsiders all lie in a fixed angular interval strictly inside the inward semicircle, uniformly away from either tangent direction for small ε. Rays within its own group have tangent differences ε(t_y−t_x) and inward/tangent slope −ε(t_y+t_x). In the near-forward tangent angular sector, rays toward right-hand local labels have slopes strictly below −2εt_x, and antipodes of left-hand rays have slopes strictly above it. Thus in the cyclic sequence of loss events (rays) and gain events (opposite rays), up to common angular rotation, the types appear:
    right-local losses, opposite-left-local gains,
    outsider losses,
    opposite-right-local gains, left-local losses,
    outsider gains.
Each block is nonempty and homogeneous; the angular sectors are disjoint for small ε and their displayed order follows the strict slope inequalities. Hence the actual copoint number is exactly three. Its three hull loss-run classes are the left endpoint of its own group, the right endpoint of its own group, and all other hull labels. (A common rotation of rays to halfplane-normal events does not alter runs.)

If K=h in this family, every group size≤h. Each inner x can therefore choose a distinct third hull label outside its group, together with both own endpoints, because a group has at most h−2 interior roots and h−2 available external hull anchors. These triples are actual enclosing triangles by §1, and allowed phase-majority size-three codes by the above groups. Across different nonsingleton groups the assigned triples are automatically distinct, as a three-element label set cannot contain both distinct pairs of their endpoints. The full stock has this explicit phase Hall injection, with its own singleton codes for hull labels. This positive subclass is compatible with the earlier general m3 theorem; it is not claimed as a new unrestricted m3 bound.

## 4. Exact replay

Run node check.js. It uses rational macro centers via the rational unit circle parameterization t↦((1−t²)/(1+t²),2t/(1+t²)), with a common integer denominator, rational equally spaced local parameters, and rational ε=1/E. Multiplying by the common positive denominator makes all actual coordinates integers. The generator tries E=10,100,... until every strict determinant and genuine triangle-interior relation is exactly verified; the analytic uniform-small-ε theorem guarantees this procedure eventually succeeds. A rational shear selects distinct x coordinates for the independent cup/cap longest-chain computation of K.

The checker generates 75 banks with many group sizes, both side-maximal and non-side-maximal. It verifies 309,907 GP triples, 443,412 actual all-outsider strict triangle tests, every full hull and K, exhaustive 144,118 subfamilies on small banks (checking the exact pure/mixed hull bound and sharp first deletion radius), and 546 actual m3 inner roots in h=K stocks with 4,478 true permitted enclosing code triples. Exact controls and parameters are in control.json. The full construction and deletion-radius theorem are established by the preceding general proof, not by enumeration.
