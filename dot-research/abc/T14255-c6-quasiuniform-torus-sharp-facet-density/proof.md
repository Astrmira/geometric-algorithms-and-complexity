# Sharp facet-density exponent on quasiuniform Clifford torus stocks

## Theorem

There are rational full-dimensional simplicial inscribed 4-polytopes on the fixed Clifford torus T⊂S³ with N=n² vertices (along an infinite sequence of even n), whose angular parameter stocks are quasiuniform (δ-net and cδ-separated with δ=Theta(1/n), fixed c), and with
f_3=Theta(N^{3/2}).
Consequently the O(N^{3/2}) facet-count bound of the preceding general quasiuniform Clifford-torus theorem is asymptotically sharp, even for genuine rational full-dimensional simplicial stocks. This does not assert that the derived independence bound Ω(N^{5/6}) is sharp: many facets may have correlated local labels, and the original C6 independence problem needs much stronger transversal control.

The construction uses regular tetrahedralizations of prism facets via two almost perpendicular planar power-diagram palettes, with an actual space-of-parameters perturbation on the torus. It is not a generic ambient off-surface perturbation.

## 1. Many regular tetrahedra in a prism over a single circular polygon

Work first in the planar unit circle with a finite cyclic site set B={b_j=(u_j,v_j)} of n points distributed so that each fixed positive-length circular arc contains Omega(n) sites. We can take rational points approximating equal angular spacings by o(1/n); rational circle parametrization and density give these for every n. Let
R={j : u_j>0, |v_j|≤3/10},
T={j : v_j>0, |u_j|≤3/10}.
Both arcs have cardinality Omega(n). Order R by increasing v and T by increasing u; distinctness of these coordinates on each open semicircle follows from the circle equation.

Consider the three-dimensional prism K=[0,1]×conv B with vertices (0,b_j) and (1,b_j). Assign real heights
h_{0j}=v_j² for j∈R, and h_{0j}=10 otherwise;
h_{1j}=u_j² for j∈T, and h_{1j}=10 otherwise.
These heights are rational whenever the sites are rational. We claim that for every adjacent pair of R-sites in its order and every adjacent pair of T-sites in its order, the four prism labels given by the R pair in layer0 and T pair in layer1 form a strict lower tetrahedron in the true lifted stock ((layer,b),h). The number is (|R|−1)(|T|−1)=Omega(n²).

### 1.1. Vertical and horizontal lower-pair support palettes

Use planar dual slope coordinates (x,y). Work in the box |x|,|y|≤6/5. For layer0 the support minimizers of h_{0j}−x u_j−y v_j among the right-arc sites are the lower graph supports of the univariate function
g_x(v)=v²−x sqrt(1−v²).
It is strictly convex throughout |v|≤3/10 for the selected range of x. Indeed its second derivative is 2+x/(1−v²)^{3/2}, at least 2−(6/5)/(91/100)^{3/2}>0. Thus any consecutive selected arc pair a,b, with coordinates v_a<v_b, strictly exposes exactly that pair at
y=(v_a+v_b)−x s,
s=(u_b−u_a)/(v_b−v_a).
Strict convexity gives strict separation of all other right-arc sites from the secant support. Every nonarc site has height 10 and its slope term has absolute value≤|x|+|y|≤12/5; its tilted value is≥10−12/5=7.6, whereas each arc tilted value≤(3/10)²+12/5=2.49. Hence all nonarc sites are strictly excluded as well. By the derivative of sqrt(1−v²), |s|≤(3/10)/sqrt(91/100)<1/3. These pair-support lines are nearly horizontal.

Similarly for layer1 each consecutive T pair c,d in increasing u order strictly exposes exactly that pair at
x=(u_c+u_d)−y t,
t=(v_d−v_c)/(u_d−u_c),
with |t|<1/3, and the same outsider exclusion argument. Those lines are nearly vertical.

For any chosen pair from each family their lines have a unique intersection because 1−st≠0. If their intercepts have magnitudes≤3/5, the solution obeys
|x|≤3/5+|y|/3, |y|≤3/5+|x|/3,
hence max(|x|,|y|)≤9/10<6/5. Thus every pair combination is simultaneously exposed, each with strict exclusion of all other labels in its sheet.

### 1.2. Actual tetra facet of regular prism lift

At such intersection w=(x,y), define c_l=min_j (h_{lj}−w·b_j), l=0,1. The affine lower support of the prism height-lift is
h = w·b + (c_1−c_0) layer + c_0.
It has equality on exactly the two specified labels in each layer and strict positive residual for all other labels. The four projected prism points are affinely independent: their within-layer difference directions in the planar b coordinates are respectively nearly vertical and nearly horizontal (the above secant slopes have magnitudes <1/3), hence linearly independent, and the difference between a label of each layer has a nonzero layer component. This is a genuine strict regular tetrahedron facet with no degeneracy.

Every chosen pair combination yields different four labels. This proves the asserted Omega(n²) family of actual regular prism tetrahedra using only the restriction of heights to two circular arcs.

## 2. The torus product macro stock

Let a_1,...,a_n and b_1,...,b_n be cyclic rational points on circles of radius 1/sqrt(2) in orthogonal two-planes. They may be obtained from rational unit-circle samples by the rational linear transform (u,v)↦((u−v)/2,(u+v)/2). Choose both factor samples to approximate equally spaced angular sites with errors o(1/n), so their largest and smallest angular gaps are Theta(1/n). Form the actual torus product macro stock
(a_i,b_j), 1≤i,j≤n.
Its convex hull is exactly the Cartesian product of the two convex n-gons: the convex hull of a Cartesian product equals the product of the convex hulls, by product convex combinations. Thus for every adjacent first-factor pair (a_i,a_{i+1}), there is a genuine macro 3D facet whose labels are the two full rows
{(a_i,b_j),(a_{i+1},b_j): all j}.
This facet is affinely a prism [0,1]×conv B. Here conv B denotes either the physical radius-1/sqrt(2) circle polygon or its rational affine coordinate version in the unit-circle plane.

Its outward support normal can be chosen as ν_i=(a_i+a_{i+1},0) up to a positive factor. For sufficiently fine spacing the two adjacent vertices are not antipodal, and the vector sum is a supporting edge normal because the sites are vertices of a cyclic convex polygon. All labels in all other rows are strictly on the inner side of this supporting plane. The radial/angular derivatives of the first factor in this direction at the two rows are nonzero and have opposite signs:
(a_i+a_{i+1})·J a_i = a_{i+1}·J a_i ≠0,
(a_i+a_{i+1})·J a_{i+1} = a_i·J a_{i+1} = −a_{i+1}·J a_i.
This nonzero derivative lets independent actual angular coordinate changes at each row label realize the desired scaled heights. No coordinate outside the fixed torus is required.

## 3. Intrinsic perturbation realizes a quadratic number of prism tetrahedra on each chosen row pair

Choose n/2 pairwise disjoint adjacent first-factor row pairs, for example (1,2),(3,4),..., for even n. At each such prism use independently the heights h_0,h_1 from Section 1 in the common second-circle coordinates. For a label in its first row, perturb its first-factor circle angle using a small parameter ε times
-h_{0j}/[ν_i·(J a_i)]
for the usual angular chart, or -h_{0j}/[2ν_i·(J a_i)] for the rational tangent-half-angle rotation chart. For the second row use the corresponding h_{1j} and its own nonzero derivative. Here ν_i on the first factor denotes the vector sum (or any fixed positive scaling of it). The second factor remains unchanged. Since row pairs disjoint, there are no conflicting assignments to any one label.

The actual signed outward height of each perturbed vertex over the original prism plane, measured by ν_i, is now -ε h_{lj}+o(ε) with the macro constant subtracted. Orthogonal projection into the macro prism hyperplane tends to the original planar/prism coordinates. For each selected strict regular tetrahedron of Section 1, its four macro projection points are affinely independent; hence the interpolating affine height plane over the projected points, divided by ε, tends to the negative of its exact lower-lift support from Section 1. Every other label in those two rows is strictly below that actual upper support for sufficiently small ε, by the negative of the strict limiting lower residual. The affine upper height plane coefficients themselves differ from the original macro hyperplane by O(ε) on the finite bounded stock (the interpolation inverse stays bounded for the fixed prism tetra). Labels in all other rows have the fixed strictly negative original macro support gaps, so they too remain strictly below for sufficiently small ε. Thus each selected regular tetrahedron becomes a genuine actual strictly supporting tetrahedron of the full perturbed torus stock.

All prescribed tetrahedra and all outside comparisons are finite for fixed n, so one sufficiently small positive ε works simultaneously. Different row pairs involve disjoint vertex groups, and all tetrahedra within each are distinct. Their number is
(n/2) (|R|−1)(|T|−1)=Omega(n³)=Omega(N^{3/2}).

## 4. Rationality, quasiuniformity, and full simpliciality

Use rational first and second circle samples, rational heights, and the rational tangent-half-angle rotation chart. Since the derivative dot products used above are rational and nonzero, any rational positive ε sufficiently small gives rational points on precisely the same fixed torus. For each finite n choose ε so small that every actual angular displacement is o(1/n), e.g. less than n^{-2}; the perturbation heights may depend on n through the reciprocal derivatives, but there is no lower constraint on ε. The macro n×n product grid was a Theta(1/n) net and c/n separated in flat angular coordinates. Such tiny displacements preserve those bounds up to absolute constants. Thus the actual stock remains quasiuniform, even though its facet structure is specially engineered.

It may still have unmarked degeneracies after the explicit first perturbation. A further arbitrarily small generic perturbation **within the same rational torus parameter charts** preserves all finite strict marked support gaps and projected four-label ranks. To justify genuine genericity, the five affine homogeneous coordinate functions 1,cosθ,sinθ,cosφ,sinφ are linearly independent on every nonempty open parameter rectangle: fixing one angle over an interval first forces its sine and cosine coefficients zero, then the other. Equivalently no open patch of the smooth torus lies in a proper affine hyperplane. Select points successively inside independent arbitrarily small chart neighborhoods, avoiding the proper affine spans of all earlier subsets of at most four points. Each of these spans meets the patch in a closed set of empty interior, so finitely many exclusions still leave an open nonempty set at each step. Rational chart parameters are dense, hence use rational points throughout. This obtains affine general position of the whole stock with no lost strict marked tetrahedra and no change of quasiuniformity order. Every distinct unit-sphere point is an exposed vertex, so the final actual inscribed hull is full-dimensional and simplicial.

The preceding quasiuniform theorem gives the matching O(N^{3/2}) upper bound on total facet number of all such final stocks. Together with the strict marked lower bound this proves Theta(N^{3/2}) sharpness. No claim is made that the marked facets alone force a small independent set: all of them lie in disjoint pairs of adjacent rows, so additional geometry would be required for the original C6 goal.

## Exact fixed-size rational control

The standalone checker uses n=24 rational sites approximating equal angular spacing; the tangent-half-angle approximants (millionth precision) are explicitly listed. The right arc consists of indices 23,0,1 and the top arc of 7,6,5 in the respective sorted orders. The four pair combinations are solved exactly using rational slope intersection equations; all 192 layer support comparisons (including exact equalities on selected sites and strict outsiders) pass. All 12 disjoint first-row pairs receive the exact rational height perturbation using rational scaled outward normals and ε=1/1000 in that normalization. The resulting actual torus grid has N=576 labels; every homogeneous squared-sphere identity is verified, and all 48 marked tetrahedra pass all 27,456 strict outside-label determinant tests. This is a direct physical finite witness, not merely a proposed limiting prism triangulation. We do not perform the enormous full GP census of the N=576 explicit bank; the analytic intrinsic generic perturbation proof above establishes a full simplicial rational stock preserving these strict facets.

Run node check.js and compare control.json. The checker uses exact rational arithmetic and BigInt determinants for every geometry predicate, with nonzero strict signs verified for each marked actual physical tetra. The asymptotic rate comes from the analytic fixed-arc and strict prism-lift construction, not extrapolation from this modest control.
