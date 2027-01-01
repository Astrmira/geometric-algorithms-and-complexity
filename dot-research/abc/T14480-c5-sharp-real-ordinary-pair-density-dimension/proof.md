# Sharp intrinsic dimension of nondegenerate analytic ordinary-ball pair-density supports

## Theorem (unrestricted radius AND a uniformly bounded-radius positive-density version)
For d≥1 consider connected embedded real-analytic k-manifolds S⊂R^d, k≥1, with projectively nondegenerate homogeneous norm lift (1,x,||x||²), i.e. the support is not contained in any sphere or affine hyperplane. Suppose a sequence of distinct finite stocks has an area-absolutely-continuous weak limiting probability concentrated on S and positive limsup of the fraction of unordered exact ordinary-ball pair traces. Then the sharp possible intrinsic dimensions are

  d=1,2: no positive-dimensional such support;
  d=3: k≤1, attained;
  d=4: k≤2, attained;
  d≥5: k≤d−3, attained.

The same sharp values hold if only ordinary balls of radius at most a fixed constant R>0 may count. Here "bounded radius" means radii individually ≤R, not all exactly the same radius. The lower constructions can be scaled to fit any given positive R. For d=3 and every d≥5, there are generic area-distributed stock sequences attaining density exactly one even under a common finite upper bound on all witness radii. For d=4, a positive bounded-radius density suffices to attain the maximal intrinsic dimension (the unrestricted example has density one).

This is the complete sharp dimension law for the specified analytic nondegenerate supports and weak AC pair-density setting. It does not classify all extremal supports, nor does it concern H(16,3) safe-five closure. In particular, it **refutes**, rather than supports, the original nonalgebraic 2/3 conformal secant conjecture at higher codimensions. Even genuinely positive-coefficient global supporting pairs and uniformly bounded radii do not restore that false general bound.

## 1. Upper bound from the exact codimension-two theorem
The weak-limit ordinary-ball trace theorem the published T14320 packet, §1–2 gives deficient joint homogeneous tangent span for all pairs of the connected analytic support if positive AC pair-trace density occurs. It does not need an initially algebraic support. Apply the published T14475 packet: codimension zero/one is impossible for nondegenerate support; codimension two permits k≤2, and in d4,k2 equality the real support is locally Möbius Veronese. For d≥5 a putative k≥d−2≥3 is therefore impossible. For d=3,4 and d≤2 the stated bounds follow immediately. The bounded-radius condition can only restrict the set of counted traces, so this is also an upper bound in that model.

## 2. A compact-parameter R3 moment curve with uniformly bounded exact supporting spheres
Let t vary over an open bounded interval containing (−1,1), say (−2,2), and use
   X_0(t)=(t,t²,t³),
so g(t)=||X_0(t)||²=t²+t⁴+t⁶. The norm-lift coordinate polynomials 1,t,t²,t³,g(t) are linearly independent, proving nondegeneracy. The curve is embedded analytic.

For any distinct u,v let s=u+v,p=uv and
   P(t)=(t−u)²(t−v)²,
   K(t)=t²+2 s t+1+3s²−2p
       =(t+s)²+1+2(u²+uv+v²)>0.
Multiplying explicitly shows the degree-6, degree-5, degree-4 coefficients of P(t)K(t) agree with those of g(t), so
   H(t)=g(t)−P(t)K(t)
has degree at most three. Write H(t)=h_0+h_1 t+h_2 t²+h_3 t³. Taking
   C=(h_1,h_2,h_3)/2,    R_0²=||C||²+h_0
gives the exact physical identity
   ||X_0(t)−C||²−R_0²=P(t)K(t)≥0.
The right side vanishes exactly at u,v. Since these are distinct curve points, R_0²>0. For a finite stock with distinct t, all other labels have strictly positive power. Increase R_0² by a sufficiently small positive amount not exceeding one to obtain a strict exact ordinary-ball pair trace.

All centers and radii are uniformly bounded when u,v∈[−1,1], even as the two parameters approach each other: P,K,H have coefficients polynomial in u,v. An explicit coarse bound R≤200 for the inflated ball is enough. Indeed ||P||_1≤16, ||K||_1≤20, ||H||_1≤3+320=323, so ||C||≤323/2 and R_0²≤(323/2)²+323. Even adding two to radius squared remains below 200². Thus ALL finite pairs have actual strict ordinary-ball witnesses of radii ≤200. Area-distributed weak limits arise by selecting rational distinct samples with t in [−1,1], for instance a fine rational mesh. This proves the d=3 lower bound even for uniformly bounded radii.

## 3. Sphere-factor product reaches maximal k=d−3 under bounded radii
For d≥5 put b=d−4≥1, and take the fixed connected analytic support
   S_b={ (X_0(t),z): t∈(−2,2), z∈S^b⊂R^{b+1} },
where S^b is the ordinary unit sphere. Its ambient dimension is 3+b+1=d, intrinsic dimension 1+b=d−3. It is projectively nondegenerate: any affine linear relation among 1,t,t²,t³,z and the physical squared norm t²+t⁴+t⁶+1 first forces the z coefficients zero by varying over the whole sphere, then all remaining coefficients zero by polynomial independence.

For any pair of finite labels with distinct t parameters u,v, use the supporting sphere in §2 with center C and radius squared R_0². In the product ambient space take center (C,0) and radius squared R_0²+1. Because ||z||²=1 on S_b, the exact ordinary squared power is
   ||(X_0(t),z)−(C,0)||²−(R_0²+1)= P(t)K(t).
Thus this bounded ordinary sphere is globally supporting on the entire product and its contact locus is precisely two full fiber spheres at t=u,v. If all finite labels have distinct t (generic and compatible with any continuous chart distribution), no third label is a contact. Inflate radius squared by a positive outsider-margin amount ≤1. The result is a strict exact ordinary bounded ball containing only the selected labels. The same radius bound ≤200 works for t∈[−1,1]. Centers also uniformly bounded, so after coefficient normalization their ordinary leading coefficients are uniformly bounded below by a positive constant. In particular this construction has no reliance on a generalized plane.

Distinct rational t and rational points on S^b are dense and can give area-AC limiting distributions, e.g. product probability on a compact parameter patch, using a mesh followed by tiny distinct-t rational perturbations. The map (t,z)↦(X_0(t),z) is an analytic embedding with positive induced volume density in these coordinates, so such product distributions are area-AC. Every pair in each finite stock is a strict ordinary-ball trace under a single common radius bound. This achieves the full maximal dimension d−3 for every d≥5.

When b≥4 (equivalently d≥8), k=b+1>2(d−1)/3 because b+1>2(b+3)/3 iff b>3. Thus this is a counterexample not only to the tangent-only nonalgebraic conjecture, but also to the proposed versions using actual globally supporting ordinary spheres with positive leading coefficient, positive measure of these contacts, or uniformly bounded radii. The key obstruction is the high-dimensional contact locus, not a vanishing ordinary coefficient. Radius scaling of the whole physical support makes the common bound as small as any prescribed positive constant. This does not contradict the smooth-complex-closure conditional Zak theorem: its extra assumptions cannot hold for these violating products.

## 4. The d=4 sharp chart
Use the explicit real R4 Veronese support of the published T14345 packet for a=1,k=2. It is analytic nondegenerate and all generic finite pairs have genuine supporting ordinary sphere witnesses. For the bounded-radius positive-density version choose a compact parameter rectangle with a continuous positive density. Restrict to pairs whose first parameters differ in absolute value by at least some fixed δ>0; this event has positive product probability and boundary measure zero. The slope and intercept of their affine line are uniformly bounded, and the explicit sphere formula in that packet gives bounded center/radius uniformly. For each finite pair inflate radius squared by an amount bounded by one and below the outsider strict margin. Therefore a positive limiting fraction of pairs has a common finite radius bound, which proves sharp attainability for d=4. In the unrestricted version all generic pairs count. No assertion that all pairs in a full area-distributed R4 sequence can use one radius bound is needed.

## 5. Independent plane-limiting counterexample and why it is distinct
A second elementary construction illustrates that finite ordinary-ball pair density can also arise through radii escaping to infinity and limit witnesses with zero ordinary coefficient.

For any b≥0 consider the quadratic graph product
   Z_b(t_1,t_2,z)=(t_1,t_2,z_1,...,z_b,t_1²,t_1t_2,t_2²)
in R^{b+5}, intrinsic dimension b+2 and codimension three. It is embedded analytic and homogeneous norm-lift nondegenerate: the norm-square has nonzero quartic part in t, so its coefficient in any purported affine identity must vanish, and the remaining 1,t,z,quadratic monomials are independent.

For any two selected stock labels with distinct planar t coordinates choose the nonzero affine line function ℓ(t)=a t_1+c t_2+h vanishing at their t's. Its square is an affine linear function of the actual physical coordinates Z_b:
   ℓ²=a²t_1²+2ac t_1t_2+c²t_2²+2ah t_1+2ch t_2+h².
It is nonnegative on the full support and zero with vanishing support derivatives along the whole t-line times R^b. Thus every pair has jointly deficient homogeneous tangents; for b≥1 this includes pairs with distinct z. For generic finite planar t stock with no three collinear, exactly the two selected labels have zero affine power. Write δ=min outsider ℓ²>0, M=1+max selected||Z||². Let ε=δ/(2M)>0. The actual ordinary quadratic power
   F_ε(x)=ℓ²+ε(||x||²−M)
is strictly negative at the selected labels and ≥δ/2>0 at outsiders. Divide by ε and complete the ordinary square. Its positive leading coefficient and strictly negative selected values give a bounded real ordinary ball with strictly positive radius squared. Hence ALL finite pairs are true ordinary-ball traces, despite the limiting supporting planes. Generic rational samples approximate any chosen continuous area distribution on a compact chart. This is a second counterexample to the original unrestricted-density conjecture for b≥3.

For b≥1 the positive-coefficient infinite-support common-contact situation is different here from the sphere product. A genuine global supporting ordinary sphere tangent at two area-density support points must have 2ρ z+a_z=0 at both by differentiation in the free z coordinates, where ρ>0 is its leading coefficient. Thus the two z coordinates must agree, a null product event for any area-AC limiting measure on this graph. The same argument works for a generalized nonnegative witness on K=supp ν, because density-point tangency is already proved. Therefore bounded-radius pair-trace density is zero for arbitrary ambient stock sequences with that AC limit on Z_b, b≥1: for pair labels in a bounded region and witness radii bounded by R, centers are also bounded, so coefficient normalization keeps the leading coefficient positive in the limit. By weak tightness pairs outside bounded regions have arbitrarily small total mass. This NO-density statement is strictly for bounded-radius/positive-leading limits, not unrestricted radii. It explains why the finite balls in this construction can and do escape scale without contradicting the derivative obstruction. It is not needed for the sharp dimension law, since §3 already gives true positive-coefficient products attaining the maximal dimension.

## 6. Native exact controls and precise scientific interpretation
control.py independently checks polynomial Hermite-quotient expansions, ordinary Euclidean Fraction centers/radii and strict inflation for rational moment-curve × sphere stocks, with exact radius bound 200; and rational plane-square perturbation ordinary spheres with all outsider margins for quadratic-graph product stocks. All chosen banks additionally have full homogeneous affine lift rank over two primes. These are literal physical ball witnesses, not abstract tangent models or simulations. The theoretical proof supplies arbitrary cardinalities and the AC limits.

The original unqualified real conformal secant-rigidity conjecture the published T14445 conjecture is refuted by both higher-codimension products (including the bounded-radius positive-density form). The established smooth equidimensional complex-closure conditional Zak classification and all its real Möbius rigidity conclusions remain valid under those explicit assumptions. A possible deeper formulation would add a constraint on the dimension of generic contact loci; this must be treated separately and not advertised as the original conjecture still standing.