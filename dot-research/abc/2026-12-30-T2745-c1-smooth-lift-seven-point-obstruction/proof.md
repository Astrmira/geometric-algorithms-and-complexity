# Seven-point line-incidence obstruction to a fixed smooth 3D lift

**Main result.** Consider a fixed C^2 immersed surface, expressed locally as a graph over its tangent plane at a nonumbilic point. For any tangent direction v with two nonzero principal-coordinate components, and 0<delta<||v||, the seven tangent sites
\[
  \{0,v,-v,\ \delta e_1,-\delta e_1,\delta e_2,-\delta e_2\}
\]
scaled homothetically by sufficiently small positive epsilon and mapped to the actual surface cannot be assigned the following strict ball trace, even with arbitrary centers/radii:
\[
  \text{hit }0,v,-v;\qquad
  \text{miss the other four}.
\]
Indeed their actual paraboloid lifts in R^4 admit no affine separating halfspace, including either sign orientation, not just balls. The assertion is stable under small perturbations of tangent shapes and small changes of the base surface point within a nonumbilic chart. Thus this rules out a fixed smooth lift of dense real line-incidence grids with an open slope interval into free 3D balls. It is not a rank-five obstruction for arbitrary discrete embeddings.

## 1. A signed diagonal quadratic obstruction

Let q(u)=c+l_1u_1+l_2u_2+d_1u_1^2+d_2u_2^2 be a diagonal quadratic. Suppose *even weak* sign inequalities hold: q<=0 on the three hits, q>=0 on the four misses. Then q(0)=c<=0, and averaging opposite misses gives
\[
 c+\delta^2d_j\ge0,\quad d_j\ge -c/\delta^2\ge0
       \quad(j=1,2).
\]
The average of q(v),q(-v) gives c+d_1v_1^2+d_2v_2^2<=0. Consequently
\[
 -c||v||^2/\delta^2\le
   d_1v_1^2+d_2v_2^2\le-c.
\]
Since ||v||^2>delta^2 and c<=0, this forces c=0. Both v_j are nonzero and both d_j are nonnegative, so d_1=d_2=0. The individual opposite-miss inequalities now force l_j=0. This is the zero polynomial.

The obstruction is **open in the seven site locations with fixed labels**. Otherwise a sequence of site shapes approaching this one would have weak separating diagonal quadratics normalized to coefficient norm one. A convergent subsequence, by compactness of that norm sphere, would give a nonzero weak separator on the displayed shape, contradiction. We will use this strict stability to pick rational source-coordinate offsets and a uniform small neighborhood. For isotropic q with d_1=d_2, the same contradiction holds without requiring both v_j nonzero: d>=0 and d||v||^2<=0 still force d=0.

## 2. Arbitrarily large sphere parameters are not a loophole

At the nonumbilic point write the graph in principal coordinates as
\[
 F(x)=(x_1,x_2,f(x)),\quad
 f(0)=0,\quad Df(0)=0,\quad
 f(x)=\tfrac12(\kappa_1 x_1^2+\kappa_2 x_2^2)+o(||x||^2),
 \quad \kappa_1\ne\kappa_2.
\]
Translate the ambient point and rotate the tangent frame as necessary. A general affine test on the 4D paraboloid lifts can be written
\[
 G(p)=t+L_t\cdot x+L_n f(x)+a ||F(x)||^2 ,
\]
with completely arbitrary real coefficients. The actual ball power is its special case a=1. If the required sign pattern were feasible along a sequence epsilon->0, normalize its coefficients at each scale by
\[
 s=\max\{|t|,\epsilon|L_{t,1}|,\epsilon|L_{t,2}|,
                  \epsilon^2|L_n|,\epsilon^2|a|\}>0.
\]
Strict trace feasibility excludes the zero functional. The normalized five-vector has an entry of absolute value one; take a convergent subsequence. On each of the seven scaled sites the normalized test tends to a diagonal quadratic with constant and affine terms the first three limiting normalized coefficients, and diagonal terms
\[
 d_j=\lim(\epsilon^2 a+\tfrac12\epsilon^2 L_n\kappa_j)/s .
\]
The total error tends to zero uniformly on this fixed finite shape: the L_n remainder is o(epsilon^2)|L_n|/s=o(1), and the squared-norm error O(epsilon^4)|a|/s=O(epsilon^2). Distinct principal curvatures make the map from the last two normalized coefficients to (d_1,d_2) invertible. Thus the limiting polynomial is nonzero. Hit/miss strict signs imply its required weak signs, contradicting Section 1. This proves the result without any magnitude, radius or precision assumption. The same argument excludes weak separation on the actual emitted lifts by any nonzero affine functional for all sufficiently small epsilon: assume a counterexample sequence and normalize as above.

A C^2 source-chart parametrization that is not the graph coordinates contributes only O(epsilon^2) tangential errors and o(epsilon^2) normal errors after mapping fixed source offsets through its differential at the base point. The tangential errors in the affine term cost O(epsilon), in squared norm O(epsilon), and the normal expansion remains the same leading principal form. The argument applies uniformly to source shapes lying in a sufficiently small open perturbation of the seven tangent sites, and to base points in a small compact nonumbilic neighborhood. To see uniformity, argue by a contrary epsilon_n->0 with base points in that neighborhood; use continuous principal frames there, continuity of the differential and Hessian, the uniform C^2 Taylor remainder, then compactness of base points and normalized coefficients exactly as above. Shrink the neighborhood first so all resulting shapes lie in the open weak-infeasibility neighborhood and curvatures stay distinct.

## 3. Plane and sphere controls, and fixed C^3 lifts

For a truly planar patch, every sphere test reduces exactly to an isotropic planar squared-distance test, with arbitrary affine and constant terms. Normalize only the nonzero planar functional coefficients, giving a nonzero isotropic weak separator in the small-scale limit if such seven-point traces existed. Section 1 excludes it for any nonzero tangent direction.

For an actual spherical patch of fixed positive radius, sphere tests reduce exactly to affine tests on its position, since ||p-sphere_center||^2 is constant. In a tangent graph with nonzero equal curvature, normalize by max(|t|,epsilon||L_t||_infty,epsilon^2|L_n|); the limit is a nonzero isotropic quadratic by the same compactness argument. Again impossible. We assert these cases for genuine ball tests (for arbitrary lifted affine tests one first removes the identically redundant equation of the plane or sphere).

Thus for every fixed C^3 immersed surface parametrization on a connected open domain, some local open subset has the obstruction. If a nonumbilic point occurs, choose it and a direction with both principal components nonzero. If all points of the domain are umbilic, the surface is locally a plane or sphere: writing the normal derivative as n_u=-kappa F_u, n_v=-kappa F_v, equality of mixed derivatives yields kappa_v F_u=kappa_u F_v, hence both derivatives of the common curvature vanish by independence of F_u,F_v. The C^3 assumption gives the differentiability used here. Constant kappa=0 gives a plane, and for nonzero constant kappa, n+kappa F is constant, giving a sphere. No such classification at isolated higher-order umbilic points is asserted.

## 4. Application to the actual line-base family of main's four-dimensional construction

Read main `paper/geometric-transversals/chapters/10-four.tex`, Section `sec:half-grid`. It uses k=2^m, M=2^{4k}, integer sites (i,j), 0<=i<k, 0<=j<M, and line indices j=bi+c with 0<=b<M/(4k), 0<=c<M/2, then retains exactly half the km=Mk sites. In this section we are concerned with the geometric transfer of that line-incidence table, not the probabilistic hitting lower itself.

Normalize source coordinates to (x,y)=(i/k,j/M). Fix any C^3 immersion F from an open neighborhood of (0,1)x(0,1/2) to R^3 **before** taking the random half stock. It cannot in general realize the exact line-incidence table on that normalized stock by balls, even with arbitrary radii and arbitrary witness centers. More precisely the conditional probability of realizability for this fixed F tends to zero exponentially in k^2. If the map is only C^2 and there is a nonumbilic point in the indicated open region, the same conclusion holds.

Choose a base point p0 in the open region with a nonumbilic image, or use a planar/spherical chart from Section 3. The admissible line slopes in source units have a nonempty open interval inside (0,1/4) such that the intercept y_p0-mu x_p0 belongs to (0,1/2). The source differential is injective and tangent-plane invertible. Among the infinitely many dyadic slopes in that interval choose mu whose direction w0=(1,mu) has two nonzero principal components after applying the differential (at most two directions are principal). Let v be the image tangent vector, nonzero. Choose 0<delta<||v||. The source preimages of delta e_1 and delta e_2 under the differential may be irrational; approximate them by fixed dyadic vectors w1,w2, using the open stability of Section 1. Take seven source offsets 0,+-w0,+-w1,+-w2. The three hits lie on the exact source line of slope mu and the four misses do not (the principal-axis preimages are not parallel to w0, and this remains true for close approximations). By shrinking to a positive-area open rectangle around p0, all slope/intercept legality and obstruction conditions hold uniformly, including Section 2's uniform small-scale bound. In an actual plane/sphere choose any suitable dyadic slope and the isotropic version.

Choose a fixed integer L a power of two clearing all source offset dyadic denominators, and set epsilon=L/k. For all sufficiently large powers of two k, each translated gadget at a normalized grid center p has all seven sites in the normalized grid: x offsets are integer multiples of 1/k and y offsets are integer multiples of 1/k hence of 1/M. The chosen mu is dyadic, so b=mu M/k is integer for all large k. It lies in (0,M/(4k)). At a grid center p=(i/k,j/M), c=j-bi is integer and belongs to (0,M/2) by the intercept legality. Thus an **actual line of the prescribed family** hits exactly the three indicated labels in the gadget and misses the four others. These signs are required on the induced seven-site subtable.

Place gadget centers on a rectangular grid of spacing O(1/k) within the fixed smaller open rectangle, with a sufficiently large fixed spacing coefficient to make their seven-site sets disjoint. The normalized stock grid admits at least C_F k^2 such centers, with a positive constant depending on the fixed chart and offsets. For example a fixed integer multiple of 1/k suffices in both coordinates. Their source positions and lines stay within the allowed interiors. At all large k no true ball can realize the prescribed seven signs on their images under F, by Sections 2--3. A single completely retained gadget therefore defeats the full ball-table transfer.

Before size conditioning the probability that no gadget is completely retained is at most
\[
 (1-2^{-7})^{C_F k^2}=\exp(-\Omega_F(k^2)).
\]
The probability of exactly half the n=kM sites retained is Theta(n^{-1/2}) by the central binomial bound; ln n=Theta(k). Dividing the failure bound by this probability preserves exp(-Omega_F(k^2)). This obstruction holds with probability tending to one even conditional on exact half size, and is compatible with main's independent avoidance argument (intersect the two high-probability events). A finite prescribed list of smooth maps can also be ruled out by a union bound, but a simultaneous assertion over all smooth maps, especially a map chosen *after* the stock, does not follow.

**Child prefixes.** In the next section of the four-dimensional construction, all base labels have child coordinates Y=j/M+(2w+1)g, g=2^{-32k-3}/M. Fix one word w for all base labels. Its common added ordinate is just an o(1/k) translation, preserving the exact seven-site tangent shape. The line's designated prefix query (including the full-prefix-length-zero query) hits those children of the three base hits and misses those children of the four off-line base sites, by the existing strict margin proof. Uniform shape obstruction therefore also defeats transfer of that full child table under the same fixed smooth lift in normalized (i/k,Y) coordinates. This does not assert failure for arbitrary discrete maps, or a fixed map on the *expanding unnormalized* i-coordinate without a uniform chart condition.

## 5. Independent exact physical controls

`replay.js` uses the rational tangent shape v=(1,1/8), delta=1/4. For six physical polynomial graphs with distinct principal curvatures (mixed and negative curvature, rank one, two nearly umbilic with curvature gaps 2^-80 and 2^-90, plus cubic/quartic perturbations), it constructs the genuine seven points at scales 2^-20 through 2^-256 as appropriate. It solves the exact rational linear equations for strictly positive convex combinations of the three hit lifts and the four miss lifts which are **equal in R^4**, with both sides of mass 1. This independently verifies physical nonseparability, not just diagonal Taylor signs. Across 24 cases it checks 264 exact equations (including equality of the original physical lifts) and all 168 positive coefficients. The proof does not rely on these specific graph models.

A second replay uses the exact dyadic slope mu=1/8, offsets (0,+- (1,1/8), +- (1/4,0), +-(0,1/4)), epsilon=4/k and a fixed smaller source rectangle. It verifies disjoint gadgets at k=64,128,256,512,1024 (4,12,35,117,468 gadgets respectively), exact integer line indices b and c within the genuine main-family bounds, and the three hits/four false signs on each actual integer gadget. The count is a finite control of the asymptotic disjoint-translation argument with a fixed area rectangle. It does not fit or simulate arbitrary four-dimensional or rank-five signs.

## 6. Relevance and limits

The known six-point/four-strip-direction signrank-six obstruction of main `12-powers.tex` addresses arbitrary strip interval tables; it does not immediately rule out the sparse exact lines in the HS base. This new obstruction genuinely uses *exact line incidence* and applies despite arbitrary sphere radii and arbitrary small stock-scale perturbation, for every preassigned smooth normalized lift with the indicated local chart. It rules out a natural common geometric 3D dimension-reduction mechanism in the four-dimensional all-scales construction. It neither proves signrank six for the sparse base, nor proves an unrestricted three-dimensional C1/C2 impossibility. A changing discrete map or singular nonsmooth lift remains open.
