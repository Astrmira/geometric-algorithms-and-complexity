# Actual ordinary Delaunay gluing of crossed pair-cliques by two stereographic poles

## Theorem

Let T={A,B,C,D}. The first arm has disjoint two-label atoms AB, CD, X_1,X_2,...; the second has AC, BD, Y_1,Y_2,...; all the new labels are disjoint from each other and from T. Mark each union of two distinct atoms from the same arm (including the common T). There exists a single configuration of these labels on S³ with a common projection pole outside every selected outward spherical cap, such that **any finite selection of complete new atoms** together with T gives a genuine rational inscribed convex four-polytope (when there are at least five labels) and a genuine rational ordinary Euclidean Delaunay stock in R³ with every selected tetrahedron strictly empty and nondegenerate. If a finite stock is not otherwise in general position, an arbitrarily small rational perturbation of its projected sites preserves all selected strict sphere signs and produces general position; inverse stereographic projection gives an inscribed simplicial four-polytope with the same marked facets. No perturbation is required in the concrete finite controls below.

This is stronger than the preceding non-inscribed projective-anchor construction: it works on a true common sphere and supplies a common safe pole. It does not require the projective convex-only architecture. There is no claim of gluing all three perfect matchings, nor of the original asymptotic small-independence problem. Each of these finite selected families has independence number r+s+4 when the two arms have r,s≥1.

It realizes both remaining active rectangle hosts [10,10,15,15] and [10,31,31] at N=12 as actual ordinary Delaunay stocks (eleven and twelve marked rectangles). Explicit exact rational sphere and R³ banks are included for both.

## 1. Three poles near one north pole

Use ordinary stereographic projection from north pole P=e4 of S³ to R³, inverse
  J(x)=(2x, ||x||²−1)/(1+||x||²).
Choose common core sites in the initial spatial chart as
  p_A=0, p_B=(1,0,0), p_C=(0,1,0), p_D=(0,0,1).
Let their S³ points be J(p_i). These are four affinely independent sphere points: more directly their homogeneous coordinates are e.g. A=(1,0,0,0,−1), B=(1,1,0,0,0), C=(1,0,1,0,0), D=(1,0,0,1,0). They span one affine three-plane. The ordinary finite sphere of the spatial tetra excludes the north pole upon inverse projection.

Write d=−e1−e2+e3. This is the barycentric directional coefficient vector μ=(1,−1,−1,1) at the four core points: sum μ_i=0 and sum μ_i p_i=d. Choose a large positive integer K. Set P1=P; P2=J(K d); P*=J(2K d). These are three distinct rational sphere points close to P. P* will be the common final safe pole.

In chart 2, rotate P2=(x,z) to north by the continuous rational orthogonal matrix
  R = [ I−xx^T/(1+z) , −x ; x^T , z ].
Direct multiplication proves orthogonality and R P2=e4, and R tends to the identity as K tends to infinity. For chart 2 the four core spatial sites p_i^(2) consequently converge to the original p_i, and are affinely independent for large K. The projection of P1 in chart 2 is exactly −K d because R P1=(−x,z). The projection of P* in chart 2 is
  −(2K+1/(K||d||²)) d.
For example, on the meridional great circle, with a=K||d||, their angular coordinates measured from north are 2 arctan(1/a) and 2 arctan(1/(2a)); rotation subtracts the former, so the projected magnitude is cot(arctan(1/a)−arctan(1/(2a)))=2a+1/a, in the negative direction.

Each chart contains the other arm's pole and the common pole P* as two finite spatial points whose norms diverge as K grows. Since core spatial tetrahedra converge to a fixed nondegenerate tetrahedron, their circumspheres remain bounded and these two spatial points are strictly outside the respective core circumsphere for all sufficiently large K.

## 2. Quadratic boundary signs at opposing poles

Assign cubic parameter values in arm 1 as (t_A,t_B,t_C,t_D)=(1,2,3,4), and in arm 2 as (2,4,1,3), whose ordered labels are C,A,D,B. For either chart i, let λ_j(q) be the affine barycentric coordinates of a spatial point q relative to its four core sites. For a core pair with consecutive parameter roots a,b, define the affine linear spatial form
  H_ab(q) = Σ_j λ_j(q) (t_j−a)(t_j−b).
At the two roots it vanishes; at the two other core labels it is strictly positive. The relevant pairs in both arms have roots (1,2) and (3,4).

Under the initial chart barycentric direction μ=(1,−1,−1,1), both directional evaluations in arm 1 are +4: pair (1,2) has coefficients (0,0,2,6) and pair (3,4) has (6,2,0,0). In arm 2 the coefficients are (0,6,0,2) and (2,0,6,0), respectively, so both evaluations at μ are −4. In chart 1 the queries P2 and P* project along positive direction d. Their H_ab are thus strictly positive for large K. In chart 2 the query projections approach directions −d with magnitudes K and 2K, while its core sites converge to the initial core tetrahedron; its barycentric affine-linear coefficient maps converge, so their scaled directional evaluations tend to −μ and −2μ, respectively. Both H_ab are again strictly positive for large K.

Fix one such integer K. For each chart, choose a compact small neighborhood of the opposing pole's finite projection on which both H_ab remain strictly positive and the core sphere power remains positive. Include the two-point union of that neighborhood and the common pole's finite projection in a compact set Q_i. On this compact set H_ab and the constant function 1 have strictly positive minima.

## 3. The far polynomial-curve arms, with uniform separation

For arm i let p_i(t) be the unique cubic polynomial spatial curve interpolating its four core sites at their assigned parameters. Its cubic, quadratic, and linear vector coefficients are linearly independent: otherwise its affine span is at most two-dimensional, contrary to the affine independence of the core sites. In particular p_i(t) tends to spatial infinity as t→+∞ and no two different parameters give the same point (it is an invertible affine image of (t,t²,t³)).

Put f_i(t)=||p_i(t)||², a degree-six polynomial with strictly positive leading coefficient A6. Let its coefficient of t^k be A_k. For four distinct parameter roots T, let g_T(t) be the cubic interpolant of f_i. Because (1,p_i(t)) is an invertible affine basis of cubics, g_T is the restriction of a unique affine form of the spatial point. Its sphere power is ||q||²−g_T(q); it vanishes on the four nondegenerate core/curve contacts. Its radius is positive because it contains distinct real points.

For degree-six f the fourth divided difference at five nodes x_1,...,x_4,u is exactly
  D_T(u)=A6*h_2(x_1,...,x_4,u)+A5*h_1(x_1,...,x_4,u)+A4,
where h_1 is the sum of variables and h_2 is the sum of all monomials x_j x_k with j≤k. This follows by induction from the divided-difference recursion on monomials (equivalently polynomial division by the monic four-root product followed by one more difference). The identity extends continuously to repeated nodes as a polynomial. When all nodes are positive and at least one is large, D_T(u) is strictly positive: if the largest node is M then h_2≥M², h_1≤5M, and A6>0.

Choose new labels in arm i at successive parameters L,2L,3L,..., with L>4. Make each consecutive pair of these new labels an atom. For T made from two adjacent parameter pairs in the full order, the product Π_(x∈T)(t−x) at any outsider parameter is strictly positive. If at least one of the five participating roots/outsider is far, the fourth divided difference is positive for all sufficiently large L, uniformly in the maximum root. For the core tetra T, an outsider from its own arm is necessarily far. Thus every selected tetrahedron has all strict same-arm outsider sphere powers positive whenever L is sufficiently large.

Critically, all of these spheres also exclude the opposing arm and the common pole. We prove this uniformly in the number of atoms, not merely pointwise for each finite list.

Consider any noncore marked tetra T: its roots are either two core consecutive roots a,b and two far roots, or four far roots. Set h(u)=(u−a)(u−b) in the former case and h(u)=1 in the latter. Put Z_T=product of its far roots (an even number). Let D0=A6 h_2(x_1,...,x_4)+A5 h_1(x_1,...,x_4)+A4. For all roots positive and at least two ≥L, D0≥c M², where M is the largest root and c>0 depends only on the fixed curve; hence D0>0. At every core parameter u∈{1,2,3,4},
  D_T(u)=D0[1+O(1/L)],
  Π_(x∈T)(u−x)=Z_T h(u)[1+O(1/L)].
Both error bounds are uniform over all far roots ≥L: the first follows from D_T(u)−D0=A6(u Σ x_j+u²)+A5 u and h_2≥M²; the second from each factor 1−u/x_j and the even number of far roots. The second identity is exact zero if u equals a core root. At roots the interpolation equation below also holds as the zero product, taking the polynomial continuous divided difference value.

By the cubic interpolation remainder identity,
  g_T(u)=f_i(u)−D_T(u) Π_(x∈T)(u−x).
Consequently with C_T=D0 Z_T>0,
  g_T(u)/C_T = −h(u)+O(1/L),
uniformly at the four core parameters and over all noncore marked tetra T, since C_T tends to infinity uniformly. For a general spatial point q of the compact set Q_i, the affine interpolation g_T(q)=Σ_j λ_j(q)g_T(t_j) yields
  g_T(q)/C_T = −H_ab(q)+O_Q(1/L)
or −1+O_Q(1/L). Barycentric coefficients are uniformly bounded on Q_i. Both leading functions are bounded strictly below zero there, so every such noncore marked sphere has strictly positive outside power at every point of Q_i for all sufficiently large L, uniformly. The core tetra's sphere power there is positive by construction.

Map all the far curve points of each arm back to S³ by its own inverse chart. Since their spatial norms tend to infinity, they converge to that arm's pole, and for all sufficiently large L all its points (parameters ≥L) project into the chosen opposing-pole neighborhood of the other chart. The two neighborhoods around the distinct sphere poles can be chosen disjoint and separated from T, so cross-arm labels are distinct. All labels inside one arm are distinct by its curve and chart injectivity. The preceding uniform bounds now give strict separation of every selected tetrahedron from all opposing-arm outsiders. They also certify that P* lies strictly outside all selected caps. This holds for the one fixed infinite paired stock obtained by choosing L sufficiently large.

A sphere inequality ||q||²−g(q)>0 in a stereographic chart corresponds to the same strict affine hyperplane sign on S³ after positive scaling by (1+||q||²); the chart pole is also on the positive side because the coefficient of ||q||² is +1. Thus each selected tetrahedron is a strict supporting facet in the entire finite S³ stock; its four contacts are affinely independent because the corresponding spatial tetra is affinely independent and projective homogeneous paraboloid/sphere chart preserves the four independent lifted rows. Every label appears in a marked tetra, hence all labels extreme. The common safe pole P* can be used to transfer all facets simultaneously to actual ordinary bounded Euclidean spheres in R³: a supporting sphere-plane not containing its projection pole gives a finite sphere with outsiders on the exterior side. The four contact points project to affine independent points, since the plane excludes the pole and the augmented sphere coordinate chart has the stated invertible linear relation to the paraboloid rows. Equivalently, for a supporting hyperplane its positive coefficient on the squared norm gives sphere power, and the four homogeneous contact vectors' linear independence implies their spatial affine independence via the lifted sphere equation. Rationality follows from the rational core, integer K,L and the explicit rational charts/rotations. Generic finite perturbation if needed preserves every strict selected sphere inequality and tetra volume; rational points are dense and the degeneracy polynomial zero sets have empty interior.

## 4. Exact finite controls and rectangle mapping

The independent exact generator in check.js uses K=L=10 for all four tested sizes (1,1),(2,2),(3,1),(3,3), with n=8,12,12,16 and 5,11,12,19 marks. It does not assume K=L=10 works for all sizes; the preceding uniform analytic proof gives existence of fixed sufficiently large K,L. It tests the four core-pole outside powers and eight quadratic inequalities in each case; computes exact rational S³ coordinates through integer homogeneous rotations and polynomial interpolation; checks all unit norms and distinct labels; then verifies 432 strict actual supporting facet outsider signs, 47 safe pole determinants, 432 true projected ordinary Delaunay outsider signs, and every five-point affine S³ determinant and four-point projected spatial determinant nonzero in the four concrete cases. control.json includes all twelve sphere/ordinary projected homogeneous rows and all selected marks for each of the two N12 banks. Their common pole is (1201,−40,−40,40,1199) homogeneous, with leading coordinate the denominator.

For the host [10,10,15,15], full rows 2,3 share columns 1,3 with the short rows 0,1; for [10,31,31], full rows 1,2 share those columns with short row 0. Number the core A=(first full row,1), B=(second full row,1), C=(first full row,3), D=(second full row,3). First-arm additional atoms are each of the other full columns; second-arm atoms are each short row's two occupied labels. All rectangles are exactly the unions of two atoms of one arm (within full rows choose any two columns, or on their two common columns choose any two rows), so the generator independently checks equality of the entire rectangle list after the explicit bijection, not merely its count.

This resolves these two active N12 residuals in the genuine ordinary Delaunay sense, as well as the entire stated crossed two-arm family. Neither the earlier convex-only strict-anchor obstruction for three arms nor the existence of this two-arm construction decides the three-arm spherical problem. The selected independence count remains r+s+4, so the family in isolation is not an asymptotic small-independence construction.
