# Exact counterexample to a binary endpoint-pair noncrossing selector

The context is C6, actual simplicial tetra facets and the alternating three-dimensional projection subfamily. A previous hope (not an established theorem) was that every proper tetra family on an alternating R³ stock could select one of the two disjoint endpoint pairs of each tetra, producing a noncrossing chord graph in the circular label order. That would have yielded a simple weak 3-coloring via outerplanar graphs. This packet disproves the hope even for the coherent lower facets of an actual generic 4-dimensional inscribed polytope on a fixed rational Clifford torus.

## 1. Five proper tetrahedra and a seven-conflict contradiction

In the linear order 0,...,17 take
A=(1,8,9,16), B=(0,2,3,5), C=(4,6,7,17),
D=(12,14,15,17), E=(0,10,11,13).
Write X_L for the pair of its smallest two labels, X_R for the pair of its largest two labels. Two pairs conflict if their four endpoints are distinct and alternate.

The complete list of seven conflicts is
A_L B_L, A_L C_R, A_R D_R, A_R E_L, B_R C_L, C_R E_L, D_L E_R.
If A_L is chosen, B_R must be chosen, then C_R must be chosen; but A_L and C_R conflict. If A_R is chosen, D_L must be chosen, then E_L must be chosen; but A_R and E_L conflict. There is no binary endpoint-pair selector. This proof uses only six of the seven conflicts.

These tetrahedra are proper on the 3-dimensional moment curve p(t)=(t,t²,t³), using t=0,...,17. One exact check is to search for a five-label sequence in increasing order that alternates membership in either tetra of each distinct pair. A shared label may occupy either class, but can occur in only one position. All ten pairs have no such sequence. The alternating Radon criterion for a uniform affine rank-four moment curve stock implies their convex simplices meet only in their common face: any nonproper intersection yields a positive affine dependence between separately labeled vertices after canceling common coefficient mass, and a minimal feasible dependence is a five-point alternating Radon circuit. The converse also holds. The next section independently establishes properness using an actual coherent lifting, without needing this Radon test.

## 2. Exact coherent lower realization

Assign integer heights h at t=0,...,17 as follows:
209727, -502088, -423158, 135470, 788430, 848383, 324091, -580074, -752116, -813676, -768975, 405790, 1000000, 808613, 86748, -572188, -399389, 204413.
For every marked tetra with increasing labels i1<i2<i3<i4 and every outsider j, the determinant of the five rows (1,t,t²,t³,h_t), ordered i1,i2,i3,i4,j, is strictly positive. There are 5·14=70 such tests; the smallest positive integer determinant is 5428356. The checker also tests all C(18,5)=8568 determinants for nonzero. The four-point projected Vandermonde is always strictly positive. Subtracting the affine interpolating height function from the last column shows exactly that the outsider is strictly above its tetra plane. Thus every marked tetra is a strict lower facet of the generic lifted convex hull in R⁴. Their projections form a proper tetra family: the lower piecewise-linear convex graph has a unique height at each projected point, and two distinct strict simplicial lower faces intersect precisely in their common face. All eighteen points are exposed as vertices (the projection is a moment curve in convex position).

## 3. Actual fixed-surface and inscribed realization

The earlier packet c6-nonumbilic-sphere-diagonal-model-local-transfer proves a local coherent-block implantation theorem on the fixed product-parabola surface. Here an explicit rational realization sidesteps all asymptotic thresholds. Let B=10⁶, D=18B⁴. For each u=0,...,17 define
x_u = 18B³(B+u)/D,
y_u = (18B(B+u)³ - h_u + 15u⁴)/D.
Add an auxiliary label 18 at x=3,y=27. Take the actual 4D coordinates (x,x²,y,y²) of all 19 labels, so the points lie exactly on the fixed product-parabola surface up to coordinate permutation. This is the previous local osculation construction at T=1, where the height y² residual under the cubic Taylor height plane has derivative -18 and fourth Taylor coefficient 15, with the auxiliary label at another positive center.

The checker uses integer homogeneous rows (D²,xnum·D,xnum²,ynum·D,ynum²). It verifies all C(19,4)=3876 increasing projected determinants on (x,x²,y) are strictly positive, all 75 marked lower facet determinants strictly positive, and all C(19,5)=11628 full affine determinants nonzero. Every label is exposed, since the nonnegative affine functional (x−x_u)²+(y−y_u)² on the product-parabola image has its unique zero at that label. Hence the counterexample comes from actual lower tetra facets of a generic physical 4D polytope.

To make the polytope genuinely inscribed on the fixed Clifford torus in S³, take the exact rational circle map
c(s)=((1−s²−2s),(1−s²+2s))/(2(1+s²)).
It has squared norm 1/2. For the preceding nineteen rational parameters choose T=10¹⁰ and construct the actual points (c(x/T),c(y/T)). The checker forms rational homogeneous rows directly: for integer numerator xnum and L=D·T use circle numerators L²−xnum²±2xnum·L and denominator 2(L²+xnum²), and cross-multiply the two circle denominators. It verifies the unit-sphere identity integer-exactly for every point and all 11628 increasing five-point determinant signs agree with the diagonal model (global orientation sign +1). Thus the complete oriented matroid, in particular the marked five facets, is unchanged.

The label order used for the incompatible binary selection is the exact alternating projection order of the diagonal model. For the torus bank the corresponding oriented matroid of the 4D hull is the same; the finite facet incidences and label order are retained. The torus assertion is not a claim that orthogonal projection onto any preassigned physical 3-plane is necessarily alternating. Such a projection is also available by the local scaling chart of the cited transfer theorem if needed, but is not required for the incidence-based selector contradiction.

## 4. Small complete positive control

For comparison, there are no binary selector failures in any full triangulation of a 3-dimensional cyclic polytope with N≤11 vertices. This is an exact finite census, not part of the negative theorem. Froese–Renken, “A combinatorial characterization of 3D visibility graphs,” arXiv:1911.05012, Definition 2.4 and Algorithm 1, give the inverse map from persistent graphs to the tetrahedra of every cyclic 3-polytope triangulation. With k=N−2 interior order labels 1,...,k and universal exterior endpoints 0,k+1, each persistent edge b<c among the interior labels gives tetra (a,b,c,d), where a is c's last neighbor below b and d is b's first neighbor above c.

Our generator starts with one interior graph vertex. It appends the next vertex, whose old neighbor subset S necessarily contains the last old label. For each b in S and any a<b not in S, the X-property excludes an old edge a,c with c>b; that is precisely every newly possible crossing-star X test. For each nonlast b in S, the bar-property demands at least one old edge b,c with c>b and c in S; that is precisely the new edge's bar witness. Every prior property is unchanged. This generates all persistent graphs once by induction. For each resulting exact inverse tetra list, make one Boolean L/R variable per tetra, add both implications for each forbidden crossing literal pair, and run strongly connected components. The counts below agree with the published persistent graph sequence. No bad instance was found in this complete range.

k / triangulations / total forbidden literal pairs:
2 / 1 / 0
3 / 2 / 0
4 / 6 / 1
5 / 25 / 14
6 / 138 / 178
7 / 972 / 2398
8 / 8477 / 35412
9 / 89405 / 579895.

The actual coherent 18-label counterexample automatically extends to a whole coherent triangulation: its generic lifting has all lower facets forming the regular triangulation of the projected moment curve polytope, and adding tetra cannot remove the five-literal contradiction. More generally Lee–Nevo, arXiv:2511.14176 v2, show every proper simplicial complex on a moment curve in dimensions 2–4 extends to a triangulation on the same vertex stock.

## 5. Exact scope

This falsifies specifically the binary endpoint-pair noncrossing selector, not arbitrary pair selection, ordinary weak 3-colorability, or independent-set bounds. Indeed the middle pair (8,9) of A is adjacent in the global order and is not constrained by this argument. The previous logarithmic weak-color bound via first-divergence splits remains valid. The counterexample is a reason to seek a deeper geometry/triangulation color mechanism rather than to interpret a small positive census as a structural proof.

Run node check.js and compare control.json; the coherent, physical model and inscribed checks use only integer arithmetic, and the finite persistent graph enumeration is deterministic.
