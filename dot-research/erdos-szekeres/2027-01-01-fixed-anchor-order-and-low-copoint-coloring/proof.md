# Fixed-hull-anchor monotone class orders and proper low-copoint coloring

## Scope
This is a strengthening and an independent local mechanism for the sharp global hull-triangle matching theorem. For an arbitrary planar GP stock P, each fixed actual hull vertex a induces a genuine partial order on exactly-three-copoint points whose classes containing a are mutually avoided; all such nonmutual shared-class pairs have a common enclosing hull triangle through a. As a consequence, in the case h=K (actual hull size is the maximum convex-set size), the full copoint graph induced by the hull labels and all exactly-three-copoint labels is properly h-colorable, not only count-bounded. Additional high-copoint vertices of the graph are not colored. For h<K no h- or K-colorability claim is made (the six-point obstruction rules out the latter in general).

## 1. Project the chosen hull anchor to a vertical infinite direction
Fix an actual hull vertex a. A line through a strictly supporting P at a exists: its linear functional t has t(a)=0 and t(p)>0 for every other p. Choose another affine-linear functional U vanishing at a and linearly independent of t, and set V=1; in homogeneous coordinates (U,V,t) this is an invertible projective matrix (the two independent linear forms in p−a plus the constant form). Every finite transformed site p≠a is (u(p),v(p))=(U(p)/t(p),1/t(p)). The transformed anchor a is [0:1:0], the positive vertical infinite direction. No two finite labels have equal u, since that would be original collinearity with a. Reversing U if needed merely reverses horizontal order.

If an original x is strictly inside triangle(a,y,z) of finite labels then x=αa+βy+γz with all coefficients positive, and hence under this chart
  u(x) = (βt_y/t_x)u(y)+(γt_z/t_x)u(z),
  v(x) = (βt_y/t_x)v(y)+(γt_z/t_x)v(z)+α/t_x,
with the two shown weights positive and summing to 1. Therefore x lies strictly above segment yz, with its horizontal coordinate strictly between the two endpoints. This exact statement does not treat a as an actual finite point.

## 2. A horizontal side decomposition and a single slope threshold
At an exactly-three-copoint label x, write H_x for its class containing the actual hull vertex a. Let the other two classes be unnamed initially. Every pair y,z from those two different classes gives x in the strict interior of triangle(a,y,z) by the three-class closure rule. Hence their transformed horizontal coordinates lie on opposite sides of u(x). Both classes nonempty, so all of one class lie strictly left of x, all of the other strictly right; call them L_x,R_x respectively.

The class H_x is the complement (among other labels) of one copoint. A copoint is a trace of an open halfplane through x whose boundary avoids other sites. Its complement H_x is the opposite open halfplane trace, here containing a. Transform its homogeneous linear form through the invertible projective matrix. Choose sign so it is positive at a=[0:1:0], therefore the v-coefficient is strictly positive. For each finite label t>0, the resulting halfplane is exactly
  v(p)−v(x) > θ_x (u(p)−u(x))
for some real threshold slope θ_x. No equality occurs among other finite labels. Thus H_x is the trace of a single strict upper halfplane through x; it need not be modeled with two independent wedge cutoffs. The other classes are respectively the left and right finite labels below that line. For x<y horizontally, with slope s_xy, the mutual H-avoidance x∉H_y, y∉H_x is equivalent to
  θ_y < s_xy < θ_x.

## 3. Fixed-anchor order and nested classes
Define x≺_a y for exactly-three-copoint x,y iff u(x)<u(y), y∉H_x, x∉H_y. If x≺_a y≺_a z, then at y the three labels x,z,a occupy L_y,R_y,H_y. Hence y lies strictly above segment xz, so s_xy>s_yz and the weighted average s_xz lies between them. From θ_y<s_xy<θ_x and θ_z<s_yz<θ_y obtain θ_z<s_xz<θ_x. Therefore x≺_a z. This is a strict partial order.

If x≺_a y then in fact
  L_x⊆L_y,  R_y⊆R_x
as sets of finite labels, not only hull labels. To show the first inclusion, z∈L_x implies z lies left of x, and x is inside triangle(a,z,y), since y∈R_x. Thus s_zx>s_xy and s_zy (their weighted average) is >s_xy>θ_y. Since z is left of y, the inequality means z is below y's supporting line, not in H_y, hence in L_y. For the second inclusion, take w∈R_y: y is inside triangle(a,x,w), so s_yw<s_xy and s_xw<s_xy<θ_x. Since w right of x, w∉H_x and lies in R_x. This proves both inclusions with strict directions.

Since x,y are interior to the actual P hull, each of their three classes contains a hull label. Pick actual hull b∈L_x⊆L_y and c∈R_y⊆R_x. The unordered triangle {a,b,c} contains both x and y strictly. In this common triangle alignment, the class containing a at both points is the unique missing class relative to their mutual exclusions, by the preceding global matching theorem. Conversely, for any pair with a common hull triangle and missing-class pair both containing a, the pair is comparable in the fixed-a order. Thus shared nonmutual hull-class intersections can never occur for a pair with no common enclosing hull triangle.

For any chain in this partial order, every pair mutually avoids its respective H class. Any selected subchain S together with H_actual minus the union of these selected H_x hull restrictions is convexly independent by the three-class rule; the chosen anchor a is in each H_x and so is expressly excluded from this combined stock. The bound |S|≤|union of H_x hull intervals|+(K−h) follows.

## 4. Proper h-coloring from the global greedy representatives when h=K
Use the global DAG representatives r_(x,C)∈C∩H supplied by the prior hull-triangle matching proof (δ=0). Assign each copoint at m3 label x the color equal to the representative of its uniquely excluded class C, using actual hull labels as the h colors. Assign the sole copoint at an actual hull vertex a its own hull-label color a.

Hull–hull edges have distinct colors. A hull–inner copoint edge to hull a requires the inner copoint to contain a, i.e. a is not in its excluded C, so its representative/color is not a. Finally suppose two adjacent inner copoints at x,y with excluded classes C,D were colored by the same a. Then a∈C∩D, y∉C and x∉D by adjacency, so these classes are H_x,H_y for the fixed anchor a above. They are nonmutual, thus there is a common enclosing hull triangle through a by §3, and C,D are the uniquely aligned missing-class entities. They are joined by the global DAG edge, whose greedy representatives are required distinct. Contradiction. Thus every graph edge in this induced subgraph is properly colored.

This strengthening uses the stronger nonmutual shared-class theorem; the triangle-injection proof alone does not assert graph proper coloring. The hull+exactly-three-copoint induced subgraph has chromatic number exactly h because the h hull copoints form a clique. No statement for other copoints is obtained.

## 5. Replay
`check.js` adds exact projective-chart tests to the complete global hull-triangle bank. For each actual hull anchor it uses t(p)=det(a,next,p)+det(a,p,prev)>0, U(p)=det(a,next,p), where next/prev are neighboring hull vertices in CCW order; V=1. It checks horizontal sides, strict partial-order comparisons, all-label nested left/right classes, actual shared enclosing triangles, and proper coloring of all low-copoint-induced graph edges in the h=K banks. All operations use integer determinants and ratio comparisons; no floating projection.
