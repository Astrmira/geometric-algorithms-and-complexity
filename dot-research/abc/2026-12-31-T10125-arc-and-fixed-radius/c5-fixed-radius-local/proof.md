# Exact fixed-radius local ordinary-ball family and same-radius supercritical saddle obstruction

## 1. Exact limiting family at each fixed R>0
Let f C² local graph at a nonumbilic point, q(u)=½u^TKu its principal Hessian, p_i(h)=(h u_i,f(h u_i)) a fixed finite planar sample U. Fix Euclidean radius R>0. Define two quadratic forms Q_σ(u)=||u||²−σ R u^TKu, σ∈{+1,−1}. Assume U has no three collinear and every four-row determinant from (1,u1,u2,Q_σ(u)) nonzero for each σ. In particular Q_σ is not the zero quadratic form at a nonumbilic point. A rank-one focal form is allowed: nonzero four-row minors of (1,u,v,Q) remain a generic finite-sample condition, distinct from matrix rank. For all sufficiently small h>0, the family of exact real ordinary radius-R ball traces on the actual stock equals the union of strict signs of
Q_+(u)+ℓ·u+β,    Q_−(u)+ℓ·u+β,
with arbitrary affine term. This statement is for fixed R with generic minors; no claim of uniform h0 over R in this theorem.

**Sufficiency.** For a strict polynomial Q_σ−2a·u+b selecting specified labels, take actual center c(h)=(h a, σ sqrt(R²+h²(b−||a||²))) for h small. Its squared norm minus R² is exactly h²b; actual ball power/h² tends to Q_σ−2a·u+b. Strict finite signs persist. If rational physical data preferred, replace the normal square root by σ(R+h²(b−||a||²)/(2R)); keep radius precisely R. This gives rational center when data rational and its normalized constant tends to b, so same strict signs. Thus radius can be identical exactly, not merely nearby.

**Necessity and all possible centers.** Suppose a nontrivial trace S occurs along h_j↓0 with actual centers c_j. Since some sample point is inside and another outside, triangle inequalities give ||c_j||=R+O(h_j); centers bounded. Set a_j=c_j,tangential/h_j and b_j=(||c_j||²−R²)/h_j². If together bounded, take a convergent subsequence, then c_normal→σR, scaled power→Q_σ−2a·u+b, weak signs. This nonzero quadratic polynomial vanishes on at most three sample labels by four-row minor condition; those labels affinely independent by no3-collinear. A tiny affine perturbation therefore independently corrects all zero-label signs while preserving strict nonzero-label signs, giving strict Q_σ trace. If coefficients a_j,b_j unbounded, divide scaled power by ||(a_j,b_j)||; bounded quadratic terms vanish and a subsequence tends to a nonzero affine form with weak desired signs. At most two zero sample labels (no3 collinear), so again perturb affine form into strict separation. Every strict affine sign pattern is realized by either Q form plus a sufficiently large multiple of that affine separator. Empty/full traces trivial. Since finitely many sign patterns, none outside union can newly occur at arbitrarily small h. Together with sufficiency proves exact eventual family equality. This treats diverging normalized tangent centers explicitly. Degenerate four-row samples may require finite higher-jet analysis as in the general variable-radius theorem; no generic assumption is made silently.

## 2. Actual strictly same-radius no-safe-five at a supercritical saddle, rational proof
A distinct shape demonstrates that it is false that all actual same-radius local stocks must have a safe five.

Take planar integer normalized sample
(6,18),(-28,-25),(-39,30),(3,-28),(-24,20),(-37,-1),(-22,32),(15,-3),(-38,5),(22,33).
Physical tangent coordinates u_i=(s1 ξ_i,s2 η_i) with rational s1=27/10, s2=197/50. Use actual quadratic graph
f(x,y)=½(k1 x²+k2 y²), k1=2201/729>1, k2=−41309/38809<−1.
Every witness radius R=1 **exactly**; this is supercritical saddle in both principal directions, R|k_i|>1. The two fixed normal branch leading forms in normalized ξη coordinates are
Q_−=(293/10) ξ²−η²,
Q_+=−(368/25) ξ²+(40059/1250) η².
Both indefinite with opposite negative axes, and exactly equal to s_i²(1∓k_i) coefficients under physical normalization. The attached thirty strict rational affine certificates choose one branch each. Their union cap triples covers every one of 252 five-sets; the verifier exact integer/rational sign checks require no numerical LP. All no3-collinear and both four-row minor families nonzero; actual affine norm-lift GP can also be independently checked.

Set h=1/1000000. For each strict normalized branch certificate Q_σ+ℓξ ξ+ℓη η+γ define a=(−ℓξ/(2s1),−ℓη/(2s2)). Actual rational center
c=(h a1,h a2, σ(1+h²(γ−||a||²)/2)).
Every actual ball has the **same Euclidean radius 1**, not radius approaching1. The normalized power tends to the chosen polynomial, and exact finite checking verifies all30 real ball traces, strictly selecting their intended triples, and every252 five-subsets covered. Minimum actual |power|/h² =
389036658170089992883685075529791/2470443643460250000000000000000000000 >0.
Thus these ten actual rational3D points on one rational smooth saddle graph have no safe five even under identical-radius ordinary balls. For sufficiently small h, the same strict coefficients and radius1 continue to work, by the sufficiency argument. Discovery of coefficient proposals was numerical, but all actual certificate claims are exact independent Fraction verification.

This is an existence result for a particular supercritical saddle regime, not an assertion that every saddle stock or every pair of principal curvatures/radii has such a witness. Conversely earlier common focal cover does not imply single-radius universality. The exact fixed-R family theorem permits finite exact analysis for any specified generic sample and R.