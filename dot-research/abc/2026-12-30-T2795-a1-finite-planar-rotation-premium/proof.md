# Exact finite-comparison spectral rotation premium in the plane

## Theorem

In a true strict Euclidean-query transcript, let u_1,...,u_m be its finite list of distinct nonzero normalized squared-distance comparison normals. For a planar covariance with prescribed spectrum lambda_1>=lambda_2>=0, lambda_1>0, minimize
              C(Sigma)=max_i u_i^T Sigma u_i
over the real orthogonal orbit (C_orb) or its convex hull (C_mix). The squared Mahalanobis robustness margin is 1/C. We are optimizing this worst geometric margin, not Gaussian failure.

For m=1 or m=2 the two optima are equal. For every m>=3 the sharp worst-case ratio is
        C_orb/C_mix <= 1+[(lambda_1-lambda_2)/(lambda_1+lambda_2)] cos(pi/m).       (1)
This bound is attained by genuine finite planar query stocks with m comparisons and positive C_mix. For the robustness radius itself, take the square root of the factor. If C_mix=0 then C_orb=0. The value for the isotropic spectrum is one. In contrast to the earlier general-spectrum asymptotic tail bound, (1) is the exact finite-m constant and holds for arbitrary normal lengths, unequal weights and singular planar spectra.

## 1. Reduce the orbit and relaxation to circle versus disk

Set b=(lambda_1+lambda_2)/2, h=(lambda_1-lambda_2)/2, kappa=h/b. In fixed planar coordinates, the orbit is exactly the matrices
   Sigma(x)=b I + h [[x_1,x_2],[x_2,-x_1]], |x|=1;
its convex hull has |x|<=1. The isotropic case h=0 is immediate. Write u_i=|u_i|(cos(phi_i),sin(phi_i)), w_i=|u_i|^2 and a_i=(cos(2phi_i),sin(2phi_i)). Then
             u_i^T Sigma(x) u_i = b w_i (1+kappa a_i dot x).
Repeated a_i are harmless; we retain all true normals but can discard duplicate unit directions in a sufficient geometric intersection below.

Let x_* minimize the maximum of these affine functions on the unit disk. If |x_*|=1, the two optima agree immediately. If |x_*|<1, each affine form is strictly positive (kappa<=1), so C_mix>0. In this second case
             b w_i <= C_mix/(1+kappa a_i dot x_*).
For m=1, minimizing a single affine form reaches the boundary. For m=2, choose a nonzero v with a_1 dot v<=0 and a_2 dot v<=0 (the intersection of two homogeneous halfplanes in the plane contains a nonzero ray, including opposite directions). Along x_*+t v until hitting the unit circle neither form increases, proving equality.

Now m>=3. Put c=cos(pi/m)>0, B=(1+kappa c)x_* and
             P={z: a_i dot z<=c for all i}.
If y=B+z for some z in P, then
    1+kappa a_i dot y <= 1+kappa c+kappa(1+kappa c)a_i dot x_*
                       = (1+kappa c)(1+kappa a_i dot x_*).
Consequently every such y has all comparison variances at most (1+kappa c)C_mix, if we additionally take |y|=1. It remains to show (B+P) meets the unit circle.

The point x_* lies in B+P because x_*-B=-kappa c x_* has norm <=c. If P is unbounded, some point of B+P is outside the unit disk and convexity supplies the desired boundary point. Otherwise P is a polygon tangent to the radius-c circle, with p distinct facets, 3<=p<=m. The following elementary outer-radius lemma gives a point of B+P at norm at least c sec(pi/p)>=c sec(pi/m)=1. Convexity of B+P then again supplies a unit-circle point.

## 2. Tangential polygon radius lemma, for arbitrary enclosing center

If a bounded convex polygon with p facets is tangent to a circle of radius c, any circle containing the polygon has radius R>=c sec(pi/p). This is valid without assuming the two circle centers coincide.

For a direct proof, write the consecutive gaps of its ordered outward unit normals as beta_1,...,beta_p, all in (0,pi) with sum 2pi (boundedness and distinct unit normals). Each tangent segment from the tangent point to the adjacent vertex has length c tan(beta_i/2); hence the polygon perimeter L=2c sum_i tan(beta_i/2)>=2pc tan(pi/p) by convexity.

For the reverse bound, let v_i be cyclic polygon vertices measured from the proposed enclosing circle center, and e_i=(v_{i+1}-v_i)/|v_{i+1}-v_i| be cyclic unit side directions. With exterior turns alpha_i in (0,pi) summing to 2pi,
 L=sum_i e_i dot (v_{i+1}-v_i)
  =sum_i v_i dot (e_{i-1}-e_i)
 <=R sum_i |e_{i-1}-e_i|=2R sum_i sin(alpha_i/2)
 <=2pR sin(pi/p).
Combining yields R>=c sec(pi/p). No cyclic-polygon assumption, numerical angular maximization, or centered incircle hypothesis is necessary.

For the tangent polygon P of Section 1, each distinct normal really supplies a facet, since its circle tangent point is strict for every other distinct normal. Boundedness implies each cyclic normal gap is <pi. Apply the radius lemma with enclosing center -B; taking the maximum vertex norm gives the required point. This completes the upper bound.

## 3. Exact equality and real query realization

Take m equal-length comparison normals, with their doubled angular vectors a_i equally spaced around the unit circle. For m>=2 the sum of the a_i is zero. Averaging their affine variances shows C_mix>=b w, with equality at x=0. On the unit circle the nearest doubled-angle direction has angular distance at most pi/m, and equality is attained at any midpoint of consecutive a_i directions. Thus C_orb=b w+h w cos(pi/m). This is exact equality for every m>=2 (m=2 also gives equality of both optima).

All these are actual strict Euclidean squared-distance comparisons, even when the unit directions are algebraic. Given distinct nonzero u_i, take incumbent station 0 and a sufficiently small off-library query q0, define t_i=(2+2 q0 dot u_i)/||u_i||^2 and station p_i=t_i u_i. The actual squared-distance comparison slack is ||p_i-q0||^2-||q0||^2=2t_i>0 and its normalized gradient is 2p_i/(2t_i)=u_i. Distinct normal directions yield distinct stations, and the same-direction case is also injective because the radial distance is strictly monotone in the inverse normal length. A fixed greedy policy starts at incumbent 0 and compares each of these m outgoing neighbors against the current incumbent; on the correct transcript every neighbor loses and the traversal stops. Thus the regular extremizer really has m true comparisons, no additional source comparison. The same physical construction gives arbitrarily approximating wholly rational query stocks by approximating every u_i with rationals; the optimum values depend continuously on a fixed finite list by compactness of the covariance orbit and its hull.

For a strictly anisotropic prescribed spectrum and finite m>=3 this is genuinely smaller than the infinite-inventory factor 2 lambda_1/(lambda_1+lambda_2). The theorem makes no claim of a corresponding exact finite-m constant in dimension >=3.

## 4. Independent exact rational controls

The companion replay builds 44 planar true normal stocks, with m=3,4,5,6,7,8,10,12,16,20,30, with both singular and positive spectrum and actual slightly unequal lengths and perturbed angles. Input directions are rational stereographic representatives. It constructs 484 exact physical comparisons, finds the mixed interior optimum by independent exact triple-plane LP intersections and barycentric dual certificates (5,211 triple candidates; 44 dual equalities), constructs all tangent-polytope vertices (484) and checks the shifted-polygon variance inequalities (7,996 exact comparisons). It checks a mixed-center-to-far-vertex segment crosses the actual unit orbit in every tested case; this does not falsely treat the exterior vertex itself as an orbit covariance. For exact testing of c, m=3 uses 1/2 and the other m use rational upper bounds computed solely from Machin's formula for pi, alternating arctangent series and alternating cosine series with rational terms. The analytic bound uses the exact c=cos(pi/m). Equal-length near-regular stocks also have independently verified rational squared minimum angular support cos^2(max-gap/2), approaching the sharp constant. All 484 consecutive angle-gap sign controls are exact. The replay JSON is compact; compare data structurally after parsing, not by whitespace.
