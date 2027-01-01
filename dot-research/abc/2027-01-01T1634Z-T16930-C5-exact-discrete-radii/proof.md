# Unbounded heavy chromatic number for an exact countable discrete radius sequence (all tails)

## Theorem
Fix any real R_0>0 and q with 0<q<1. For any integer J>=1 let
    R_J = { R_0(1-q^j)/(1+q^j) : integer j>=J }.
This is a strictly increasing countable radius set with the single positive finite accumulation point R_0, not containing R_0. Ordinary balls in R³ whose radii are required to be EXACTLY in R_J have infinite primal heavy chromatic number. More precisely for every integers c>=1,k>=2 there is a finite stock and a finite collection of such balls inducing a k-uniform hypergraph that is not properly c-colorable. The construction may use at most c distinct radii from the fixed sequence for the given c,k, though the chosen indices may depend on both parameters. The stock can lie arbitrarily close to the origin on a fixed saddle surface determined by R_0.

This is a strengthening of the main ordinary-ball result T16875 and its C²/positive-width-radius-band follow-up. It does not assert anything for a fixed finite radius collection independent of k, nor for unit balls in R³.

## 1. Keep aspect-ratio powers in the main ellipse amplification
Use the axis-parallel ellipse construction in T16875, which realizes the ordered stage forest of Damásdi with every hyperedge a strict exact ellipse trace. In the notation of that construction a template ellipse has power
    a(x-x_0)^2+b(y-y_0)^2-K<0, a,b,K>0,
and we call r=a/b its quadratic coefficient ratio. In the base realization c=1 choose a disk, so r=1=q^0. At every amplification the path witnesses are disks, even after making terminal contacts strict by expanding their radii a little; again ratio q^0. For the transversal copies, horizontal scales lambda_L are fixed by the lexicographic multiscale root-placement construction, while each vertical template scaling mu is free to be arbitrarily small. Choose a single integer m>0 sufficiently large for the finite entire amplification and set the vertical scale of each block to
    mu=lambda_L q^(m/2).
These choices go to zero as m tends to infinity and therefore meet simultaneously all strict path-incidence tolerances, separation of stage neighborhoods and other finite geometric constraints proved in T16875. No horizontal scale or template abscissa condition is changed. Under the block affine map (x,y)->(b_0+lambda_L x,y_stage+mu y), the new ratio is
    (a/lambda_L²)/(b/mu²)= (a/b) q^m.
Thus if all prior template ratios are exact nonnegative integer powers of q, every new ratio is either q^0 (a path disk) or a prior power multiplied by q^m. By induction all are exact powers and their number of distinct exponent values grows by at most one each amplification. For level c there are at most c such values. No monotone horizontal reparameterization of an ellipse is invoked.

At the end apply a common horizontal stretch by q^(-J/2) to the complete finite ellipse realization. Every trace is preserved by this common affine map, and each ratio q^j is multiplied by q^J. Thus every final ratio is EXACTLY q^ell for some integer ell>=J, all strictly between 0 and 1. Choosing the integer vertical exponent arbitrarily large is compatible with all previous strict conditions because the only restrictions on its size were upper bounds on the allowed positive mu. The final common stretch acts on the whole already-verified realization.

## 2. Match each prescribed radius exactly
Use the fixed smooth saddle graph z=(x²-y²)/(2R_0) in R³. For each ellipse, normalize its defining inequality by a positive scalar to
    F(x,y)=A(x-x_0)^2+B(y-y_0)^2-K<0,
    A+B=2,    A/B=q^ell,    K>0.
Define its prescribed radius and nominal normal center
    R=t_0=R_0(B-A)/2=R_0(1-q^ell)/(1+q^ell) in R_J.
Note t_0>0 is fixed for this ellipse. Put every planar site on the same small saddle patch
    P_delta(x,y)=(delta x,delta y, delta²(x²-y²)/(2R_0)).
Let C_0=A x_0²+B y_0²-K and D=A² x_0²+B² y_0²-C_0. For its actual ball use the EXACT radius R=t_0, center
    c_delta=(delta A x_0,delta B y_0,t_delta),
where
    t_delta=sqrt(t_0²-delta² D)>0.
The square root is real for sufficiently small delta since t_0>0, regardless of the sign of D. Rationalize the difference or use continuity:
    t_delta-t_0=-delta² D/(t_delta+t_0)=O(delta²).
This is a correction of the CENTER'S NORMAL POSITION, not a correction of the prescribed ball radius.

Direct distance expansion gives the exact identity
    ||P_delta-c_delta||²-R²
     =delta² F(x,y)
       +delta² (t_0-t_delta)(x²-y²)/R_0
       +delta^4 (x²-y²)^2/(4R_0²).
Here the constant term is delta² C_0 exactly by our chosen equation for t_delta; the nominal quadratic coefficients are 1−t_0/R_0=A and 1+t_0/R_0=B. The two correction terms are O(delta^4) for each fixed ellipse and point. The finite strict incidence margins of the already stretched planar realization have a positive minimum in absolute value. Therefore one sufficiently small positive delta makes all corrections smaller than every relevant leading strict margin, simultaneously over all finite ellipses and points. Thus all desired edges are exact strict ordinary-ball traces, and every radius is one of the fixed values in R_J, with no limiting replacement by a nearby allowed radius.

Since the underlying amplified k-uniform hypergraph is not c-colorable, this proves the theorem for arbitrary finite c,k. The entire stock lies arbitrarily close to the origin on the one saddle graph. The number of radius values used is at most the number of ratios, hence at most c for the c-th construction. The radius list R_J is fixed before c,k are specified; only the selected indices adapt. The statement also covers any radius family containing such a tail.

## 3. Exact algebraic small control
The 90-point, 171-edge, non-3-colorable stage forest from T16875 is reconstructed with template horizontal scales 1 and 1/100. For each stage block use mu=lambda_L/2^50, exact; template ellipse coefficients become rational with ratio 4^(-50). The path disks retain exact ratio 1. The common final horizontal stretch is 2, so the only ratios are 4^(-1) and 4^(-51). With R_0=1, q=1/4, the actual prescribed radii from R_1 are EXACTLY
    3/5 (81 path balls),
    5070602400912917605986812821503/5070602400912917605986812821505 (90 transversal balls).
The normal center coordinate uses the indicated positive square root, not an approximate radius. The verifier checks every strict planar sign and every literal physical squared-distance power. Each physical power is Q+S sqrt(z²) with Q,S,z² rational; its strict sign is evaluated exactly by signs and comparison of Q² with S² z² when the two terms have opposite signs. There are 15,390 strict actual unit-projection-free geometric ball incidences, all exact; no floating-point tolerance is used. The two radius values here only concern this finite k=2 control; the theorem for every c,k uses the fixed infinite sequence and may select other indices.

## 4. A separate speculative question (NOT A THEOREM)
The 2019 primary result for unit balls in R³ gives heavy chromatic lower bound four for every exact uniformity, while the finite upper bound remains unknown. A sharp proposed conjecture is that the singleton-radius heavy chromatic value is exactly four. If true, every finite radius set of s values would be finite by product coloring (upper 4^s, after individual similarity scaling and choosing a common heavy threshold). A broader separate conjecture is that every infinite set of positive radii has unbounded heavy chromatic number in R³. The present explicit geometric accumulation sequence and any nondegenerate radius interval are evidence but do not prove the arbitrary sparse case, nor justify any limiting inference at the single accumulation radius. Both conjectural claims are distinct from the theorems proved here.
