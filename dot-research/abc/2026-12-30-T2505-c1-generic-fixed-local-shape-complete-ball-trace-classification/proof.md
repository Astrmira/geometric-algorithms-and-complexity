# C1: exact local trace classification for balls on a fixed generic nonumbilic tangent shape

The earlier two-lift fixed-radius bound and nonumbilic variable-radius transfer fit into a single finite trace-limit theorem. This gives equality of range families, not just asymptotic closeness of powers. It permits unbounded centers and unbounded radii in the unrestricted version.

## 1. Setup and planar test families

Fix a C² graph at a nonumbilic point o=0 in principal tangent coordinates,

  f(X,Y)=(kappa_1 X²+kappa_2 Y²)/2+o(X²+Y²),  kappa_1 != kappa_2.

Let P={(x_i,y_i)} be a fixed finite stock of N>=5 distinct labels. Put

  Q0=x²+y²,   H=kappa_1 x²+kappa_2 y²,   Q_T=Q0-T H,
  P_epsilon(i)=(epsilon x_i,epsilon y_i,f(epsilon x_i,epsilon y_i)).

The functions 1,x,y,Q0,H are linearly independent because the principal curvatures differ. Assume the following finite genericity conditions:
- any five rows of [1,x,y,Q0,H] are independent;
- any four rows of [1,x,y,H] are independent;
- any three rows of [1,x,y] are independent.

These conditions hold after an arbitrarily small generic perturbation of any finite planar stock. Indeed each determinant is a nonzero polynomial in the corresponding freely chosen labels, by linear independence of those functions. All lesser row subsets in the relevant matrices are independent.

Define D(P), the "diagonal pencil" family, as all traces of strict planar tests

  a Q0 - b H + Lx+My+C < 0,     a>0, b in R.

Equivalently use Q_T+arbitrary affine with arbitrary real T=b/a. Pure affine tests are also in D(P): choose a sufficiently small positive a, b=0, preserving their finite strict signs. The empty and full traces are included.

For a fixed compact positive radius interval I=[r_-,r_+] with 0<r_-<=r_+<infinity, define D_I(P) to consist of all strict affine traces and all strict tests Q_T+affine<0 with T in J_I=[-r_+,-r_-] union [r_-,r_+]. Impose in addition that every four rows of [1,x,y,Q_T] are independent at the finite set of endpoints T=±r_-,±r_+ (duplicates ignored). All these Q_T are nonzero quadratics because kappa_1!=kappa_2, so this is again a generic finite restriction. For a singleton interval r_-=r_+=R, D_I is exactly two *positive-quadratic-coefficient* lift test families plus affine traces, a potentially smaller family than the union of all halfspaces on the two lifts.

## 2. The theorem

For every sufficiently small epsilon>0:

(a) The entire actual open-ball trace family on P_epsilon, with all Euclidean centers and radii allowed, is exactly D(P) on the corresponding labels.

(b) For every fixed I as above and its indicated genericity conditions, the entire actual ball trace family with radii in I and unrestricted centers is exactly D_I(P).

Both statements hold with closed balls as well. The epsilon threshold depends on the fixed finite shape, surface and, for (b), I. Neither statement is uniform over changing tangent shapes or over N. In particular (b) for a singleton interval implies the preceding O(N/k) net theorem and gives its exact underlying limiting range family.

## 3. Uniform score approximation, even for unbounded centers

Let an actual query ball have center c=(u,v,T) and radius r>0. Put t=||c||²-r². Its power inside is negative:

  D_i=t-2epsilon(u x_i+v y_i)+epsilon² Q0(P_i)-T epsilon² H(P_i)
                + f_i² - 2T e_i,

where f_i=f(epsilon P_i), e_i=f_i-epsilon² H(P_i)/2. On the fixed finite shape, max |e_i|/epsilon²=omega(epsilon)->0 and |f_i|<=B epsilon² for some B.

Normalize by

  s=max(|t|,epsilon max(|u|,|v|),epsilon²,epsilon² |T|)>0.

Then the actual normalized scores differ by at most B² epsilon²+2omega(epsilon) from the planar pencil score

  a Q0 - b H + Lx+My+C,

with a=epsilon²/s>0, b=T epsilon²/s, L=-2epsilon u/s, M=-2epsilon v/s, C=t/s. These five coefficients are bounded, and their Euclidean norm is at least one (one magnitude measure defining s attains its maximum). This bound is uniform over *all* physical ball parameters; in particular, the otherwise dangerous Taylor error times unbounded |T| is canceled by the normalization.

## 4. Exact upper containment for arbitrary balls

If (a)'s upper containment failed arbitrarily close to epsilon=0, pass to a sequence of offending queries, to a fixed repeated trace (only finitely many label subsets), and to convergent normalized coefficients. Their limit polynomial is nonzero because its coefficients have norm at least one and the five polynomial basis functions are linearly independent. Its a coefficient is nonnegative.

If a>0, the nonzero test has at most four zero stock labels by the five-row genericity. The nonzero limiting signs agree with the repeated physical trace. Choose a polynomial correction from the same five-dimensional coefficient space taking values -1 or +1 on the zero labels according to their desired actual sign; such a correction exists by their row independence. Add a sufficiently small positive multiple, preserving all nonzero signs and a>0. This gives a strict D(P) test reproducing the actual trace, contradiction.

If a=0, use the four-dimensional subspace [1,x,y,H]. The limiting test is nonzero in this subspace, has at most three zero labels, and their rows define independent evaluations. Repair all their signs by a small correction in this same a=0 subspace. This leaves a strict test on the entire finite stock. Finally add a tiny positive coefficient of Q0, preserving all finite signs and giving D(P), contradiction. Both cases treat true boundary contacts in the original physical ball by their desired hit/nonhit sign, not by assuming any margin.

## 5. Exact upper containment for a bounded positive radius interval

For (b), empty/full traces are immediate; suppose offending queries have a fixed mixed trace on a sequence epsilon->0. Because the stock shrinks to zero and at least one label is a hit and another a miss, ||c||-r=O(epsilon). As r in a fixed compact positive interval, centers are uniformly bounded. In the same normalized coefficient setup, b=T a. Take subsequential limits of the coefficients, T and r.

If a=0, bounded T gives b=0, and the limiting nonzero polynomial is affine. The three-row planar genericity gives at most two zero labels. Repair their signs by a small affine perturbation, so the actual trace is in D_I.

If a>0, then along that sequence s=O(epsilon²), so c_t=(u,v)=O(epsilon), t=O(epsilon²). The limiting center is (0,0,T0) with |T0| equal to a limit of r in I. Thus T0 in J_I and the limiting test divided by a has the form Q_T0+affine.

If T0 is interior to either component of J_I, the five-row sign repair from section 4 preserves a>0 and b/a in that same interval by taking a sufficiently small correction. If T0 is an endpoint, repair instead in the fixed four-dimensional subspace [1,x,y,Q_T0]. Its endpoint genericity gives at most three zero labels and independent prescribed evaluations. Preserve the positive coefficient of Q_T0 by taking a sufficiently small correction; divide by that coefficient to return to Q_T0+affine with the endpoint exactly fixed. This also handles I a singleton, where every T0 case is an endpoint. Thus every repeated physical trace is in D_I, contradiction.

## 6. Realizing every prescribed planar test

Each included finite planar trace admits a strict representative. We can realize one such representative per trace and then take the minimum of their finitely many epsilon tolerances.

For (a), normalize a>0 by division and choose a test Q_T+Lx+My+C<0. Set

  c=(-epsilon L/2,-epsilon M/2,T),
  r²=||c||²-epsilon² C.

If T!=0 the squared radius is positive for all sufficiently small epsilon. If T=0 and the test has any hit, completing the square in x,y shows (L²+M²)/4-C>0, hence the squared radius is again positive. Empty traces can use a small remote ball. The actual normalized power D_i/epsilon² tends uniformly on the fixed finite stock to the strict chosen test; all signs therefore agree for sufficiently small epsilon.

For (b) with r_-<r_+, if a strict planar test has T on an endpoint of J_I, first move T an arbitrarily small amount to its interior, preserving all strict signs. Use the previous actual construction. Its radius tends to |T| in the interior of I, so the actual radius eventually belongs to I.

If I is a singleton {R}, and T=±R, use exactly fixed radius R with center

  c=(-epsilon L/2,-epsilon M/2,T+epsilon² d),
  d=(C-(L²+M²)/4)/(2T).

Then ||c||²-R²=epsilon² C+epsilon^4 d², and D_i/epsilon² tends to Q_T+Lx+My+C as desired.

For any nonconstant affine test Lx+My+C<0, let l=sqrt(L²+M²)>0 and take any allowed fixed radius r>0 (for example R in the singleton case). Let n=-(L,M,0)/l be a unit tangent vector and set c=(r+epsilon C/l)n. Then dividing its actual powers by 2r epsilon/l gives the desired affine test plus o(1), uniformly on the finite shape. Constant-only empty and full traces can use appropriate far or nearby centers at the permitted positive radius once the stock is tiny. All realized signs are strict, so closed conventions give the same range traces.

These lower constructions prove the reverse containment simultaneously for the entire finite trace families.

## 7. Consequences and scope

This is an exact local quadratic-pencil classification: higher Taylor jets of a C² surface do not add any trace at all on a sufficiently uniformly shrunken *generic fixed* tangent shape. Arbitrary ball center/radius growth is covered by section 3's normalization. For a fixed positive radius only the two focal-sign quadratic metrics and affine limits remain. For a genuine radius interval the continuum of principal curvature pencil parameters is available. Thus the earlier linear two-lift regime and the earlier local full-leading-profile result with flexible radii are compatible, with a precise finite-geometry explanation.

The classification is not a uniform upper bound over arbitrary exceptional shapes or over different anisotropy scales per epsilon. Singular row configurations can have many zero labels; higher-order surface terms may then add traces, as illustrated by the previous near-umbilic finite-scale control before its convergence threshold. We are not asserting control of such degeneracies, nor solving the free-3D all-threshold C1 window or the general C2 incidence question.

The companion replay independently enumerates the full five-dimensional pencil family and the one- and two-interval metric families on finite generic planar stocks, generates actual ball witnesses with unbounded center magnitudes and exactly fixed radii, and checks both directions of the finite classification at small scales. Every computation uses exact rational powers and explicit finite sign certificates.

For the rational ellipsoid control the chart uses actual tangent coordinates epsilon P_i+O(epsilon³), rather than exactly epsilon P_i. This variant obeys the same theorem: the tangent linear score error is O(epsilon³ ||c_t||)/s=O(epsilon²), the tangent squared-norm error O(epsilon^4)/s=O(epsilon²), and the normal graph jet changes by o(epsilon²), canceled by the same normalization of |T|. The finite lower signs are likewise unchanged for sufficiently small epsilon. The graph model uses exactly the stated tangent coordinates. On both models the replay enumerates the parameter-constrained sign families by adding the halfspaces a>0 and b-aT_endpoint>0 to the central coefficient-space arrangement; the added-row general-position determinants are also verified. Every enumerated trace has a literal strict coefficient witness, then a genuine physical-ball lower witness; the upper tests use independent actual centers, including normal and tangential magnitudes as high as 2^256 and exact boundary contacts. The analytic proof, not the finite upper samples, establishes the full continuum containment.
