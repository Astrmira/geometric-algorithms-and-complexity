# Negative rank-one + positive definite: extremal chord order obstruction

**Conditional theorem.** Let P be ten distinct planar labels, let the mixed strict affine-quadratic trace family have forms −x² and a positive-definite form q (positive branch multipliers/affine terms in the forms do not change the family). Assume the minimum and maximum x labels a,c are unique, and no other label lies on their line. Use an affine change preserving x, and subtract an affine function from q if needed, to make a,c lie on y=0. Write U,L for y>0,y<0. For each other label let
  D(p)=q(p)−L_e(x_p),  t_p=D(p)/y_p,
where L_e is the unique affine interpolation of the two endpoint q heights on the chord e=ac. If either
- at least five upper labels have t_p ≥ both t-values of two chosen lower labels, or
- at least five lower labels have t_p ≤ both t-values of two chosen upper labels,
then P contains a safe five. This sufficient condition DOES NOT require ac to be a positive-definite pair trace. The rank-one/positive-definite general problem remains open.

## 1. Exact cross-side exclusion

The endpoints a,c always form an exact pair for the negative rank-one branch: the affine secant of x² minus x² is strictly positive at all labels strictly between the two x-extrema, while zero at the endpoints. Subtract a sufficiently small positive constant to include exactly a,c. Distinct extrema are what is needed here, not distinct x for every middle pair.

Take any strict trace T avoiding a,c. For a rank-one negative form, its power F(x,y)=−x²+ℓ_x x+ℓ_y y+γ is strictly positive at both endpoints. Along y=0 between them it is concave in x and exceeds or equals the strictly positive endpoint interpolation; in particular F(x_p,0)>0 for every other label. Since F(x_p,y_p)=F(x_p,0)+ℓ_y y_p, a negative sign can occur only on one side of y=0 (if ℓ_y=0, there is no such included label). Thus a negative-rank-one trace avoiding a,c never straddles their chord.

For the positive-definite form, F(x,y)=q(x,y)+ℓ_x x+ℓ_y y+γ. Let J(x) be the affine interpolation of its positive endpoint powers F(a),F(c). All x_p are between the endpoint x values, so J(x_p)>0. The identity
  F(p)=D(p)+ℓ_y y_p+J(x_p)
holds exactly. Inclusion of an upper label u gives t_u<−ℓ_y, and inclusion of a lower label v gives t_v>−ℓ_y. Consequently any positive-form trace avoiding a,c and straddling the chord must have t_u<t_v for every included upper/lower pair. This argument does not require e itself to be an exact positive-form pair.

In fact e is a strict positive-form pair iff max_{v∈L} t_v < min_{u∈U} t_u when both sides are nonempty. Necessity: a pair witness has both endpoints strictly included, so its endpoint interpolation J(x_p)<0; exclusion of each upper point forces t_u>−ℓ_y and exclusion of each lower point forces t_v<−ℓ_y. Sufficiency follows by choosing −ℓ_y strictly between the two extrema and taking the constant interpolation J to be a sufficiently small negative constant. This also gives a direct exact non-shared-chord test in the control.

## 2. Every five labels contain at least one strict noncap triple (not a safe five assertion)

For two strictly positive/negative definite planar forms this was proved in the companion nonpiercing packet T10370 (nonpiercing theorem). Specifically, the complements of the mixed strict traces are weakly nonpiercing regions whose sphere support is planar (Raman–Singh, DMTCS 2026, Theorem14+9). Were all ten triples of a fixed five-set realizable, after restricting to those five labels their complements would contain all ten exact pairs, forcing K5 into a planar graph. This is impossible.

The same statement for −x² and q follows by finite strict perturbation and NOT by assuming any particular topology of an unbounded parabolic region under spherical compactification. If all ten triples were strict traces, choose one affine witness for each. Extend the negative rank-one form to −x²−εy² with a single sufficiently small ε>0 preserving every strict sign in all these finitely many chosen witnesses. The positive branch is unchanged. This would violate the strictly definite mixed-family result. Therefore any five labels of P have at least one triple which is not a strict mixed trace on P.

Under the first order hypothesis, choose any five upper labels satisfying the threshold and a noncap triple among them by this result; add the two chosen lower labels. The resulting five avoids a,c. Its triples confined to a single side can only be that one noncap upper triple; any other triple straddles the chord, hence cannot occur in the rank-one branch by Section1 or in the positive branch by the t inequalities. Reflection across the line gives the second order hypothesis. This is a strict safe-five proof independent of sharing the extremal chord.

**Useful contrapositive.** In any no-safe-five stock under strict rank-one+PD traces, if the chord splits 5/3 or 6/2, it is not enough merely to violate the exact pair condition; every five-label group on the large side must fail the favorable order test against every pair on the opposite side. This rank-order necessary condition is strictly weaker than requiring the chord be shared, as the exact control shows.

## 3. Exact rational sample and actual ordinary balls with common radius 1

Praw is in certificate.json, with physical tangent coordinates divided by 100. Here a=(-1,0), c=(1,0), upper labels 2..6, lower labels7..9. q=2x²+y², rank-one branch −x². Minimum of the five upper t-values is 487/2100 >0; lower labels7,8 have t-values −65923/28100 and −38977/22300, while lower label9 has t=19319/1700. Thus the threshold condition holds strictly for pair {7,8}, but the chord fails the positive-branch exact pair criterion because label9's t exceeds the minimum upper t. This is genuinely beyond the shared-chord condition.

The exact signed-positive-dependence circuit checker independently agrees with affine arrangement vertex enumeration on all 45 pair masks and 120 triple masks in each branch. The arrangement proof is that feasible affine-parameter cells have pointed closures because the row normals span R³; each closure therefore contains a vertex defined by three independent sample rows, and affine perturbation of a vertex independently chooses each zero-row sign. General position ensures all other row signs strict. There are 26 positive-form triples and20 negative-rank-one triples (34 distinct union); 7 safe fives by exact enumeration of all252. The constructed noncap upper triple is (2,3,5), yielding safe five (2,3,5,7,8).

For actual physical data, use K=(3,1), R=1 and graph
  p_i(h)=(h x_i,h y_i,h² f_i), f_i=(3x_i²+y_i²)/2.
The two physical limiting quadratics are 2q (normal −1) and −2x² (normal +1). For h=10^-9 the exact finite stability proof below certifies that EVERY actual radius-1 pair or triple trace belongs to one of these two limiting families, also for closed balls. In particular the seven enumerated safe fives are truly safe for this finite spatial stock. The actual ordinary sphere center (0,0,1+3h²/4) has strict power signs isolating exactly a,c; its normalized margin is recorded in certificate.json. No radius-1 center in the opposite normal halfspace c_z<0 can isolate e, by the same branch-specific inclusion proof. All triples of planar projections, all branch four-minors, all spatial four-minors and all physical paraboloid-lift five-minors are nonzero. This is an exact same-radius negative-rank-one focal geometry at finite h, not a limit-only abstract trace.

## 4. Finite physical inclusion proof

The proof is the same affine-circuit uniform bound as the previously audited fixed-R shared-chord controls, now checking all 45 pairs as well as 120 triples. Let s_i=−1 inside the requested trace, +1 outside. For any actual nontrivial radius1 ball center c, triangle inequality gives 1−hB≤||c||≤1+hB with B=1+max(|x_i|+|y_i|+|f_i|), h≤1. Choose h≤1/B; then |c_z|≤2. Normalized powers have form
  z_i+γ+ell_x x_i+ell_y y_i,
  z_i=x_i²+y_i²+h² f_i²−2c_z f_i,
  ell=−2 c_tan/h,
and |z_i|≤M=1+max(x_i²+y_i²+f_i²+4|f_i|). Closed exact traces become strict for the normalized height+affine test by a tiny constant subtraction, keeping every outside sign strict; no change of real radius is being asserted.

If an exact subset is strictly affine-separable, it is a strict trace in both limiting forms by adding a sufficiently large multiple of the strict affine sign function. Otherwise the signed rows s_i(1,x_i,y_i) have a strictly positive dependency on four rows, by the linear strict alternative and no three planar labels collinear. Normalize dependency weights to sum1. The signed affine values exceed −M; the dependency bounds every such value in absolute magnitude by M/λ_min. Cramer's rule on three independent circuit rows gives the uniform bound |γ|,|ell_x|,|ell_y|≤C M for the computed C (3 times maximum absolute inverse cofactors divided by determinant magnitude and λ_min, maximized over one positive circuit for every non-affine pair/triple). Hence ||c_tan||≤h C M, and |||c_z|−1|≤hN with N=B+CM. Under hN<1/2, c_z lies near exactly one of ±1, so actual heights differ from the appropriate limiting form by at most h²Fmax²+2hNFmax with Fmax=max |f_i|. The four-row height determinants are linear in heights with maximum sum of absolute planar cofactors Dmax. At this h the verifier checks Dmax(h²Fmax²+2hNFmax)<dmin/2, where dmin is the minimum absolute sample four-minor for both physical limiting forms. Thus every actual augmented four-minor sign agrees with that limiting branch (the minors containing the positive height selector e0=(0,0,0,1) are unchanged). The exact signed-circuit criterion then transfers every feasible strict trace to that branch. The bound is uniform in the ball center. No unrestricted-radius or arbitrary common-radius global safe-five theorem is claimed.

**Scope:** one conditional negative-rank-one+PD theorem and one actual finite rational non-shared-chord example. Neither establishes the unrestricted smaller-principal focal line or PD+ND safe-five conjecture. No global H(16,3) closure is asserted.
