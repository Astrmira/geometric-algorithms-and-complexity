# Double-scale moment macro stocks attain the hull-dependent low-layer bound

## Result and scope

For every integer g≥5, put N=2g. There exist genuine ordinary 3D Euclidean near-doubled stocks, based on g GP convex-position moment-curve macro sites, with
  h' = g+(g mod 2),
  b_3 = (N−2)^2+g−(g mod 2)
      = N²−3N−h'+4.
Here h' is actual physical hull vertex count, b_3 counts distinct exact three-label ordinary ball traces. Thus the previously proved universal upper N²−3N−h'+4 **within the generic near-doubled macro family** is attained at these hull counts, and its leading convex-position baseline (N−2)^2 is exceeded by a linear amount for this family. In particular for N=16, h'=8 and b_3=204. The exact real 16-site example still has 452 safe fives, so this is not an improvement of H(16,3) nor a claim about unrestricted single-layer optimal counts. No universal claim on b_2 of the new construction is needed; the finite controls happen to have every exact pair.

The only dependency is the preceding frozen near-doubled Voronoi slice theorem (manifest SHA 6412959d125c57a2b7cab6c69002ecf016adf9167f063f1ac1c68cde4ed9a86f): for generic sufficiently small actual two-point expansions, b_3=2e+f+2J−u, h'=h+u, f=2e−2g−h+4, where J counts directed Voronoi facets hit in their relative interiors by the central split planes, and u counts unbounded split polygon sections. Here we will force e=binom(g,2), J=2e, and u=g mod 2 by explicit separate local directions, preserving all generic strict inequalities.

## 1. Macro stock and projection formula

Use centres 1,2,...,ceil(g/2) as scalar parameters. At each of the first floor(g/2) centres j place two macro parameters j and j+δ for 0<δ≤10^(−10)g^(−4); if g is odd the last centre supplies its single macro parameter. Set p(t)=(t,t²,t³). Distinct positive parameters give affine GP (Vandermonde), no five cospherical (fourth derivative of t²+t⁴+t⁶ minus any cubic is strictly positive), and all sites are hull vertices, exposed by the nonnegative affine-in-p function (t−s)². Thus h=g. Since a pair of distinct parameters admits a unique supporting sphere tangent to the curve in both parameters (the cubic Hermite interpolant of t²+t⁴+t⁶, strict positive remainder everywhere else), every macro pair is a Delaunay edge, e=binom(g,2), and f=(g−2)^2. The previous near-doubled theorem also establishes e complete directly from the central slices below.

Fix a macro site p(s) in a close macro pair, and its unique partner at scalar offset u_0=t−s=±δ. Let d_0=(1,2s,3s²), B=(0,1,3s), C=(0,0,1). Write a split direction
  d=d_0+α B+β C.
In centred Voronoi coordinates y=c−p(s), all constraints are v_s(t)·y≤1, v_s(t)=2(p(t)−p(s))/||p(t)−p(s)||². Orthogonal projection to the central plane d^perp gives the normal vectors defining the slice. In the invertible plane basis given by the projected B,C vectors, the projection is exactly
  W_s(u) = [2/G_s(s+u)] (1−α/u, u−β/u),
  G_s(t)=1+(t+s)²+(t²+ts+s²)².
Indeed p(s+u)−p(s)=u(d_0+uB+u²C); quotienting by d and dividing by u²G cancels the tangent part. The projected B,C form a basis because the first coordinate of d is 1 and both B,C have first coordinate zero. Thus affine convex hull/exposure in these two coordinates determines the true Voronoi slice facets. A point normal v generates a genuine facet if it is strictly exposed by a linear functional at positive value in the convex hull of all projected normals together with the origin: scaling the functional to value 1 gives a point strictly satisfying every other constraint. Conversely if the origin lies in the interior of the hull of the projected normals, the polar slice is bounded.

## 2. Prescribe the partner while exposing all far neighbors

Let j_-,j_+ be the least and greatest macro centres different from the centre containing s; they exist and differ by at least 1 because g≥5. Put
  v=(j_-+j_+)/2−s,
  w=1/(10^6 g^6),
  W=(−w,−wv).
We can prescribe **exactly** W_s(u_0)=W by setting
  α=u_0(1−W_x G_s(s+u_0)/2),
  β=u_0(u_0−W_y G_s(s+u_0)/2).
These choices are rational if δ is rational. They have |α|,|β|≤2δ. The partner projects to a negative first coordinate, so a negative first-coordinate functional strictly exposes it as soon as all far vectors have positive first coordinate.

For every other macro t, its offset u lies at |u|≥1−δ≥1/2. Put on these parameters
  R_δ(u) = (u²−β)/(u−α),
  L_δ(u) = G_s(s+u)/(1−α/u).
Then its projected normal is (2/L_δ(u), 2R_δ(u)/L_δ(u)). For small δ this far curve remains of strictly convex perspective type. We give explicit bounds, including a smooth extension across the empty between-centres interval, so that points in distant close macro pairs need not have a uniform pairwise sample margin.

Let I be the interval of u such that 1/2≤s+u≤g+1. All parameters under consideration lie in I. Choose a C² cutoff χ(u), zero for |u|≤1/4, one for |u|≥1/2, formed by the quintic 6z^5−15z^4+10z³ on z=4|u|−1 between. Then |χ'|≤8 and |χ''|≤240; it is flat to order two at the joins. Define on I the globally smooth extensions
  R(u)=u+χ(u)(R_δ(u)−u),
  L(u)=G_s(s+u)+χ(u)(L_δ(u)−G_s(s+u)),
using zero correction on the omitted central interval. All far vertices keep their exact values. For s≤g, t=s+u≤2g and t>0, the following deliberately loose bounds hold:
  0<G≤161g^4, |G'|≤152g³, 2≤G''≤122g².
For |u|≥1/4, |u−α|≥1/8. The equalities
  R_δ−u = α+(α²−β)/(u−α),
  L_δ−G = G α/(u−α)
give respectively bounds 26δ, 192δ, 3072δ on absolute value, first and second derivatives of the first difference, and bounds 2576g^4δ, 23000g^4δ, 371000g^4δ for the second difference and its derivatives. (Use |α|≤2δ, |α²−β|≤3δ, and derivative bounds 16δ,128δ,2048δ for α/(u−α).) Applying the stated cutoff derivative bounds gives conservative
  |R−u|≤26δ, |R'−1|≤500δ, |R''|≤2·10^4δ;
  |L−G|≤3000g^4δ, |L'−G'|≤5·10^4g^4δ,
  |L''−G''|≤2·10^6g^4δ.
The squared norm form G is positive with G≥1. Our δ ensures L>0, R'>0; furthermore
  d²(L∘R^{-1})/dr² = (L''R'−L'R'')/(R')³ >0,
using L''≥2−2·10^6g^4δ, R'≥1−500δ, |L'|≤153g³ and |R''|≤2·10^4δ. Thus the far projected vectors belong exactly to a single strictly convex perspective curve (2/F(r),2r/F(r)), F=L∘R^{-1}, even when two far macro parameters are themselves separated by only δ. No uniform discrete exposure margin in those pairs is assumed.

At a far parameter r_0, the tangent of F gives the linear functional
  ℓ_{r_0}(x,y) = [(F(r_0)−r_0 F'(r_0)) x + F'(r_0)y]/2.
It equals 1 at its own projected normal and strictly less at every other far normal by strict convexity of F; it is zero at the origin. Uniformly |F|≤162g^4, |F'|≤155g³ and |r|≤3g. Since |v|≤g, we have |ℓ_{r_0}(W)|≤400g^4 w <1. Hence every far point remains a strictly exposed normal with positive value even after adding the new partner at W. All far points have positive first coordinate, and W itself is also exposed.

Finally the far r values belonging to macro centres j_- and j_+ straddle v: their actual offsets differ from the centres by at most δ and R−u at most 26δ, while the midpoint has a gap of at least 1/2 at the unperturbed endpoints. The two corresponding far normals have positive first coordinate and slopes on either side of v. Therefore the ray opposite to W lies strictly in their positive planar cone. The triangle of those two far projected normals and W contains the origin strictly in its interior (positive barycentric coefficients and noncollinearity). All g−1 projected normals are exposed, and the central slice is bounded, proving J_s=g−1 and u_s=0 for this macro site.

Every other partnered macro site can choose its direction independently by the identical argument, including the partner with negative u_0. If g is odd, use the original tangent direction at the one unpartnered site. The earlier unshifted perspective formula (2/G,2u/G) has strict convex denominator and all neighbors exposed, with all projected normals in an open halfplane. Its central slice is unbounded and J_s=g−1,u_s=1.

## 3. Passage to generic actual ordinary Euclidean balls

All projected-neighbor exposures with positive value and the strict origin-interior (or strict open-halfplane) property are open conditions in each fixed finite configuration. Perturb the split directions by arbitrarily small independent rational vectors to meet the finite nonzero polynomial genericity conditions of the near-doubled theorem, preserving the established J and u. The theorem gives a positive threshold on the subsequent physical pair-expansion scale ε. Choose rational ε below this threshold and use actual Euclidean points p(s)+ε u_{s,b} (e.g. one offset zero, the other the chosen difference). Thus there is a true physical stock, not merely a sign table or first-order formal configuration. No missing trace is reconstructed by a limiting weak inequality. Since J=g(g−1), u=g mod 2, macro hull h=g, the formulas are:
  h'=g+(g mod 2),
  b_3=g(g−1)+(g−2)^2+2g(g−1)−(g mod 2)
     =4g²−7g+4−(g mod 2)
     =(N−2)^2+g−(g mod 2).
This proves the claimed exact bound attainment for that hull count.

## 4. Exact controls and independent actual sphere power recovery

The rational generator in the packet uses even g=6,8,10,12,16, integer macro coordinates scaled uniformly from t=j or j+1/1000. The generous proven δ bound is only sufficient; these concrete larger δ choices are separately checked by exact projected-inversion hull enumeration, including all outgoing facets and strict interior origin, and an exact generic rational direction perturbation. g=6,8,10,12 have full physical stocks from the second expansion at ε=10^-80 (with integer-normalized directions). The actual trace counts and controls are:
|g|N|macro e|macro f|J|u|K (measured)|b2|b3|h'|safe five|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|6|12|15|16|30|0|15|66|106|6|18|
|8|16|28|36|56|0|28|120|204|8|452|
|10|20|45|64|90|0|45|190|334|10|3156|
|12|24|66|100|132|0|66|276|496|12|12564|

The full first-order catalogue from ordered macro cells and planar Voronoi sections is checked against all actual 2-,3-label trace masks. The independent physical verifier enumerates all four-site support spheres of the real integer coordinates, verifies no affine dependency or extra cospherical point, then forms each strict sign chamber by independently choosing the four tied-label signs. This enumeration is complete: the parameter hyperplanes (p_i,1) span R⁴, so each nonempty strict sign chamber has pointed closure and at least one vertex, corresponding to exactly four independent active hyperplanes by physical GP. Conversely all choices of the four contact signs are achieved by a sufficiently small linear perturbation.

The replay recovers actual positive squared-radius sphere witnesses efficiently and integrally, not just support incidence. At a support sphere, normalize its parameters (L,C,D) so D>0 and the integer scores are L·p+C−D||p||². For desired signs of four tied contacts solve an affine interpolation using Cramer's rule for an integer correction vector q, giving the desired signed contact values ±|det|. Let M=1+max_i |q·(p_i,1)|. The new parameters (ML+q_xyz,MC+q_last,MD) strictly preserve every nonzero original integer score and realize each prescribed contact sign. For B=ML+q_xyz, H=MC+q_last, E=MD, squared radius is (||B||²+4EH)/(4E²)>0 and integer powers are exactly compared by ||2E p−B||² against ||B||²+4EH. Every positive sphere and every actual power is checked. No absent sign is declared merely because a numerical optimizer did not find it.

Independent exact support comparisons for N=12,16,20,24: 5940,29120,96900,255024; actual verified positive powers over both layers: 2064,5184,10480,18528; complete absent mask counts over both layers: 114,356,806,1528. Physical hull vertices independently computed by exact supporting triangles. The full projected affine-dependence plus actual fixed-height ball computation was separately run for g=6,8, matching all pair and triple masks and counts, and optional replay-projected-small.js repeats it (slower than integer direct support recovery). The g=16 macro control verifies 16 macro sites (32 future physical labels) only, not an explicit 32-label physical catalogue.

Main replay: node replay.js (no packages). It reproduces all five macro inputs, four actual physical full catalogs, the direction generator's exact controls, and expected hull and ball count data. The input and expected files are frozen.
