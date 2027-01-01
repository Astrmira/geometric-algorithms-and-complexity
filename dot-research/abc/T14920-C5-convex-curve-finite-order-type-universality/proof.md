# A single strictly neighborly smooth curve contains every finite convex-position order type

## Statement and relation to the external question

For each d≥3 there exists a fixed smooth proper embedding f:R→R^d with the following properties.

- Every point of f(R) has an affine supporting hyperplane touching f(R) exactly there. Thus the curve is strictly 1-neighborly, in the precise sense used for neighborly embeddings.
- For every finite ordered list (p_1,...,p_s) of distinct points in convex position in R^d, there exist t_1<...<t_s such that the oriented affine order type of (f(t_1),...,f(t_s)) equals that of (p_1,...,p_s). This includes every determinant zero and sign, not just the face poset, and permits arbitrary prescribed order of the labels.
- The whole image lies on the graph of a fixed smooth strictly convex function R^{d−1}→R with positive-definite Hessian everywhere. Thus its strict supports are genuine and can be taken as tangent graph hyperplanes.

This is a finite-universality answer to Kalai and Wigderson's 2008 Problem 3, asking about the face structure and order type of convex embeddings of R and S¹ into R^d: Kalai–Wigderson, Neighborly Embedded Manifolds, Discrete Comput. Geom. 40 (2008), 319–324, DOI 10.1007/s00454-008-9065-y, https://www.math.ias.edu/~avi/PUBLICATIONS/MYPAPERS/KALAIWI07/KALAIWI07.pdf, PDF p4 lines143–148. We use “convex embedding” in the strictly exposed-position (1-neighborly) meaning, not the much stronger classical Chebyshev condition of at most d intersections with every hyperplane. This latter condition would force a much narrower class of order types and is not claimed. The theorem does not classify the entire continuous convex hull or every face of arbitrary such curves, and does not assert the same arbitrary parametrized order for a compact circle.

## 1. Projectively put any finite convex stock on one lower envelope

Let P=conv{p_i}. First suppose P has full affine dimension d. Choose a facet F and coordinates (u,z)∈R^{d−1}×R so that its supporting plane is z=0 and P⊂{z≥0}. At a relative interior point (u_0,0) of F every other facet inequality is strict. For a sufficiently small a>0, the point v=(u_0,−a) is consequently outside across F only, and strictly satisfies the non-F facet inequalities.

Use the projective change
   x=(u−u_0)/(z+a),   y=1/(z+a).
The denominator is positive throughout P. The transformed P' is a bounded convex polytope with the transformed vertices and face lattice (segments map to segments with positive reweighted barycentric coefficients). F becomes the top plane y=1/a. If an old non-F facet inequality is
   ℓ_i(u,z)=b_i·u+c_i z+e_i ≥0,
then in the new affine coordinates it becomes
   ℓ_i(v)y + b_i·x + c_i ≥0.
The coefficient of y is strictly positive by the choice of v. Thus every non-F facet is a lower support plane.

At every vertex of P' there is at least one incident non-F facet. Take a positive linear combination of all incident facet inequalities; their simultaneous equality set within the polytope is that vertex. If the top facet F is incident, take its positive coefficient sufficiently small relative to the others, so that the coefficient of y in the combination remains positive. This yields, for every transformed vertex (x_i,y_i), a strict lower supporting affine function a_i(x):
   y_i=a_i(x_i),    y_j>a_i(x_j) for all j≠i.              (1)
There cannot be two transformed vertices with identical x coordinate, since the higher one would violate the strict support inequality at the lower one or itself. If the original stock is in a proper affine subspace of dimension≤d−1, instead send this affine span into the horizontal plane by an orientation-preserving Euclidean isometry and translation. Its strict convex-position vertex supports within the affine span extend to horizontal affine forms giving (1), taking the y-coordinate identically zero.

The full projective transformation preserves the signs of every affine (d+1)-point determinant up to one global orientation sign: in homogeneous coordinates its invertible d+1 matrix multiplies all determinants by its determinant, and each individual positive denominator contributes only a positive scalar. Arrange global orientation + by a horizontal reflection if necessary. This reflection preserves (1). Thus every finite convex position order type admits a realization with its labelled points lower-exposed as in (1).

Any generic invertible linear change of horizontal coordinates preserving orientation, as well as a positive scale and translation, preserves (1) and the oriented order type. Normalize the horizontal coordinates to satisfy ||x_i||≤1. For a stock of size one the lower support property is vacuous and the same construction below works.

## 2. Smooth globally strictly convex interpolation of finite lower-exposed stock

Given any finite data as in (1), there is a smooth function g:R^{d−1}→R, with positive-definite Hessian everywhere and a finite global Lipschitz constant, satisfying g(x_i)=y_i.

Let b(x)=sqrt(1+||x||²), smooth globally Lipschitz and with everywhere positive-definite Hessian (its radial eigenvalue is (1+||x||²)^(-3/2) and tangential eigenvalue (1+||x||²)^(-1/2)). Its linear tangent form at x_i is T_i b. The function
   g_i(x)=a_i(x)+e[b(x)−T_i b(x)]
is strictly convex, equals y_i at x_i, and for sufficiently small e>0 remains strictly below y_j at all other data x_j, because the strict gaps in (1) are finite in number and positive.

Write g_i=e b+L_i with affine L_i. For a finite number s of scalar variables, fix a nonnegative C∞ smooth symmetric compactly supported probability density ϕ_η supported in {||w||_∞<η}; define the smooth maximum
   M_η(z_1,...,z_s)= ∫ max_i(z_i+w_i) ϕ_η(w)dw.
It is C∞ (convolution of a locally integrable function with a smooth compactly supported kernel), convex, nondecreasing in every variable, and translation equivariant in the simultaneous constant direction. In particular its partial derivatives are nonnegative and sum to one. By symmetry each w_i has mean zero. If one entry z_i exceeds all other entries by at least 2η, the same entry is always the maximum in the integrand, so M_η(z)=z_i exactly. Choose η small enough that at each x_i the dominant L_i(x_i) exceeds all the other L_j(x_i) by >2η.

Then
   g(x)=e b(x)+M_η(L_1(x),...,L_s(x))
interpolates the data exactly. It is C∞ and its Hessian is positive definite: the first summand has that property and the second is convex. Its Lipschitz constant is finite, since the max convolution is 1-Lipschitz in the sup norm and the L_i have bounded constant gradients. Subtracting the constant g(0) normalizes g(0)=0 if desired; this merely translates all vertical data, not altering order type.

For later use, the same smooth maximum of two C∞ functions with positive-definite Hessians has positive-definite Hessian, because its Hessian quadratic form contains the convex combination of the two positive-definite Hessians with nonnegative weights summing to one, as well as a nonnegative contribution from the convex Hessian of M_η.

## 3. Insert every finite stock into disjoint patches of one convex graph

There are countably many oriented finite affine order types of finite convex-position configurations in fixed ambient dimension d: for every size s the complete list consists of finitely many sign entries, each in {−1,0,+1}. Include the ordering of labels in each type. For each realizable such type select one representative, carry out §1 and §2, and let the resulting lower stock have coordinates (x_i,g(x_i)), where ||x_i||≤1 and g(0)=0. Enumerate these representatives as stocks n=1,2,...

Set m=d−1≥2, and fixed baseline f_0(x)=||x||² on R^m. Let disjoint unit balls be centered at c_n=(4n,0,...,0). On the n-th ball, write the affine tangent baseline as
   T_n(x)=||c_n||²+2 c_n·(x−c_n),
so f_0(x)=T_n(x)+||x−c_n||². Choose constants δ=1/10 and a=1/10. With g_n the interpolant from §2 for the n-th stock, put
   h_n(x)=T_n(x)+δ+e_n g_n((x−c_n)/a).
Choose e_n>0 so small that the Lipschitz constant of e_n g_n((x−c_n)/a) is at most 1/10. This is possible by the finite global Lipschitz property and does not change its strict convexity. Its value at c_n is zero. At each transformed data coordinate c_n+a x_i, of distance≤1/10 from c_n, this perturbation has absolute value≤1/100. Consequently
   h_n(x)−f_0(x) ≥ 1/10−1/100−1/100=8/100
there. Wherever ||x−c_n||≥9/10, on the other hand,
   h_n(x)−f_0(x) ≤1/10+ (1/10)||x−c_n|| − ||x−c_n||² < −1/2.
Define on that unit ball the smoothed maximum
   f_n(x)=M_{1/100}(f_0(x),h_n(x)).
Its Hessian is positive definite by §2 and it is exactly f_0 in an annulus near the boundary of the ball; at every chosen data coordinate it equals h_n exactly.

Set f=f_n on the respective disjoint balls and f=f_0 everywhere else. The balls are locally finite, annular agreements make f globally C∞, and its Hessian is positive definite everywhere. It is thus strictly convex on the whole R^m, by restriction to every line segment. In each patch its actual graph contains the finite stock transformed by
   (x,y) ↦ (c_n+a x, T_n(c_n+a x)+δ+e_n y),
an invertible orientation-preserving affine transformation since a,e_n>0. All lower-dimensional configurations and determinant zeros are retained as well.

## 4. One smooth proper line hits every stock in its prescribed order
Within each of the disjoint m-balls (m≥2), choose a strictly increasing sequence of points on the x_1-axis through c_n, avoiding the finite target x locations. There is a smooth diffeomorphism of the ball equal to identity near its boundary sending these selected line coordinates to the stock's target horizontal coordinates in their given label order. For completeness, the finite point transitivity follows inductively: having placed the first few points, join the next line point to its target by a smooth embedded path inside the ball avoiding all other protected points, possible in m≥2 because deleting finitely many points leaves the ball path connected. Smooth and, if necessary, erase self-intersections of a polygonal path. A smooth time-dependent compactly supported vector field in a narrow moving tube along the path, equal to the path velocity at its moving point and zero near the other protected points and the boundary, integrates over a finite time to a diffeomorphism moving precisely the selected point as needed and keeping all protected points fixed. Proceed through all targets, keeping the remaining original line points fixed as well. Initial line points were chosen distinct from every target to avoid conflicts. This gives the promised local diffeomorphism.

Glue these diffeomorphisms with the identity outside their balls, yielding a single ambient C∞ diffeomorphism φ of R^m by local finiteness and identity near ball boundaries. Its restriction to the straight x_1-axis gives a smooth proper simple embedded line γ(t)=φ(te_1). Properness follows also because φ is a homeomorphism of ambient Euclidean space. For each stock its target coordinates are visited in precisely their prescribed increasing parameter order.

Now lift the line to the graph by
   F(t)=(γ(t), f(γ(t))).
This is a smooth proper embedding into R^d since horizontal projection recovers γ. For every t, the tangent affine form
   (x,y)↦ y−f(γ(t))−∇f(γ(t))·(x−γ(t))
is nonnegative on the entire graph of f and strictly positive except at that single graph point, because the Hessian of f is positive definite. Thus every point of the curve is strictly exposed. Section 3 preserves every stock's oriented affine order type and this parametrization preserves its order of labels, proving the theorem.

## Scope
A finite subset of any strictly exposed-position curve must itself be in convex position. The theorem proves this is the only restriction on finite labelled order types in dimension d≥3 within the class of one fixed smooth proper such curve, even if labels are prescribed to occur in that order on the parameter line. It is not a result about the stronger Chebyshev definition of convex curves, isometric parametrizations, bounded curvature, or the complete infinite-dimensional topology of convex hull faces. A separate compact-circle construction with unordered universality is possible, but requires flat accumulation controls and is not used in this proof.
