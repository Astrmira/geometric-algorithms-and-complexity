# Rotation rigidity gap on three-dimensional common-base stocks

## 1. Main theorem and exact scope

A common-base stock in R^3 consists of distinct physical points whose nonzero absolute coordinates are fixed-coordinate multipliers times integer powers of one L>1, with arbitrary signs, zeros and correlations. All nets select actual stock labels. Let R=1/epsilon.

**Theorem (fixed metric versus fixed shape).**
(a) Fix **one** positive definite matrix Q, arbitrary orientation relative to the common-base coordinate chart. The full family of signs of translated Q-ellipsoids with Q-radius r in [rho,2rho] admits a simultaneous strong epsilon-net of O_{L,Q}(R), uniform over rho and the finite stock. This includes true inside/outside and open/closed signs. More generally the finite directional-level-density hypothesis from the earlier common-base ball packet gives O_Q(M^2 R) (fixed finite direction palette and sufficient uniform width). For a finite permitted metric palette of k matrices with each Q fixed (and a fixed radius band), union gives O(min{k max_i C_{L,Q_i} R, C_L R log log(4+R)}). Constants for the first bound may depend on the fixed matrices.

(b) For every fixed **triaxial** ellipsoid shape (three pairwise distinct positive semiaxes), there exist a baseline orientation and translation such that, for any arbitrarily small prescribed pose neighbourhood (rotation angle and translation), the congruent ellipsoids obtained by only translations and rotations within this neighbourhood have, on common-base stocks tailored to the neighbourhood, worst-case minimum strong epsilon-net size Theta_L(R log log(4+R)).
The lower is for a single fixed set of three semiaxes (no radius/scale changes between queries), and uses genuine smooth strictly convex physical ellipsoids. Their shape can be chosen arbitrarily close to the unit sphere, arbitrary small anisotropy with distinct semiaxes. Every query's boundary contains the origin *exactly*, all queries contain a common fixed Euclidean ball strictly, the entire data stock lies in an arbitrarily tiny positive cube, and all true incidence signs on it are strict. The construction preserves the full planar rectangle trace inventory on a single actual point stock. The upper is the earlier general 3D rotated-SPD common-base theorem (c4_common_base_ball_dimension_phase).

This establishes that it is not simply the number of possible scale parameters, nor the orientation of a fixed metric relative to the coordinate chart: allowing an arbitrarily small *continuum of rotations* of a fixed triaxial shape can force a loglog loss even with radius exactly fixed, while the metric frozen throughout gives linear bounds. The result is on the stated special stocks. No positive classification of fixed axisymmetric (two equal semiaxes) shapes, general arbitrary-stock planar C4, or changes with a nonzero clearance margin is asserted. The lower near a shared boundary has vanishing clearance; its strict finite signs do not imply any uniform robustness in minimum clearance as the stock shrinks.

For completeness (a) is sharp in usual worst-case asymptotics using disjoint physical clusters and one fixed-radius Q-ellipsoid in each (or isolated labels at well separated power levels). The lower in (b) transfers the sharp known rectangle lower and matches the earlier upper.

## 2. Exact lower construction: power parabola-cylinder stock

Use a fixed Lambda=L^H0>32 (any L>1 permits a fixed sublattice). Start with any finite planar distinct point stock. Map its two coordinate values to nonnegative integer ranks i,j, retaining coordinate ties. Let W be the span of the j ranks and choose integer H>W+3. For a large positive integer J, set its exponent coordinates
    p=-3J+H i,   q=-2J+j,   t=Lambda^p,   s=t Lambda^q.
The actual physical 3D data point is X=(t,t^2,s).
This is an injective common-base map: t gives i, s/t gives j. All coordinates are strictly positive powers of L. As J grows the entire fixed finite inventory shrinks into an arbitrarily tiny cube. The data lie on the actual parabolic cylinder x_2=x_1^2, not an abstract incidence table.

For any target rank rectangle in the new exponents a<=p<=b, c<=q<=d (with endpoints chosen from actual levels of the two ranks), define positive small parameters
    D=8 E Lambda^d,
    C=D Lambda^c/8,
    B=D Lambda^a/8,
    A=D Lambda^{c-b}/8.
Here E is a fixed positive baseline Q33 to be specified below. All A,D,C,B tend to zero uniformly over the finite set of rectangle traces as J tends to infinity: A's exponent is d+c-b=-J+O(W+H n), D's exponent -2J+O(W), C's -4J+O(W), B's -5J+O(W+H n).

Seek positive definite metric Q with 2 Q12=A, 2 Q13=-D and linear coefficient ell=(0,C-Q11,B), constant exactly zero. Its physical score F(X)=X^T Q X+ell^T X on the actual parabolic cylinder is therefore
    Q22 t^4 + A t^3 - D t s
               + C t^2 + Q33 s^2 + B s + 2 Q23 t^2 s.
In particular the large Q11 t^2 term cancels exactly against the -Q11 in ell_2 times actual y=t^2. Divide by D t s>0:
    F/(D t s)
      = -1 + Lambda^{p-b+c-q}/8 + Lambda^{a-p}/8
           + Lambda^{c-q}/8 +(Q33/E) Lambda^{q-d}/8
           +(Q22/(8E)) Lambda^{2p-d-q}
           +(Q23/(4E)) Lambda^{p-d}.                  (1)
This is an identity on each true physical label. No approximate ellipse or polynomial cut is used as a surrogate.

We require Q near a fixed baseline Q0, with Q33/E between 1/2 and 2 and eigenvalues fixed (thus Q22 and |Q23| uniformly bounded). Uniformly over stock labels and all rectangle endpoints, both exponents 2p-d-q=-2J+O(H n+W) and p-d=-J+O(H n+W) tend to -infinity. Choose J large enough so the nonnegative t^4 extra in (1) is <=1/8 and the absolute cross-23 extra is <=1/8 throughout the entire stock and all queries.

Inside a rectangle, the first three positive terms after -1 are <=1/8 each, the fourth <=1/4, and the two extras bounded as above. Hence F/(Dts)<=-1/8. Outside: q<c gives its reciprocal q term >=Lambda/8>1+1/8; q>d gives its q upper term >=Lambda/16>1+1/8; p<a gives reciprocal p term >=Lambda/8>1+1/8. For p>b with q still in [c,d], the next p level is at least H farther, so p-b+c-q>=H-(d-c)>3, giving A term >1+1/8. All other terms nonnegative except cross-23 extra whose absolute value <=1/8. Thus outside the rectangle F>0 strictly. This is the exact entire rectangle incidence system on a single physical stock, conditional only on local existence of Q satisfying the required two cross entries and fixed-shape condition.

The extra t^4 and cross-23 terms are small due to the independent *joint exponent shifts* -3J and -2J. It would not suffice merely to drop the cross-23 coefficient, nor presume an arbitrary cross-term ratio in a positive definite metric.

## 3. Fixed-spectrum and fixed-radius local realization (only rotation + translation)

Let lambda_1,lambda_2,lambda_3 be any predetermined pairwise distinct positive numbers. Let Q0=R0 diag(lambda_i) R0^T, where R0 fixes world axis 1 and rotates in the (2,3) plane by theta0 strictly between 0 and pi/2. Let E=(Q0)33>0 and baseline ell0=(0,-lambda_1,0). Define
    c0=-Q0^{-1} ell0/2,
    r0^2=ell0^T Q0^{-1} ell0/4
        =(lambda_1^2/4)(Q0^{-1})22>0.
The baseline score F0(X)=X^T Q0 X+ell0^T X is exactly the Q0-ellipsoid with center c0 and Q-radius r0, boundary through origin.

Consider the smooth three-dimensional rotation orbit Q(R)=R diag(lambda_i) R^T near R0. Given small C,B put
    ell(Q,C,B)=(0,C-Q11,B),
    h(Q,C,B)=ell(Q,C,B)^T Q^{-1} ell(Q,C,B)/4.
We need Q close to Q0 on that orbit with
    (Q12,Q13,h(Q,C,B))=(A/2,-D/2,r0^2).             (2)

At R0, C=B=0, derivative of this map with respect to its three local rotation coordinates is invertible. To see this rigorously, write infinitesimal left rotation as skew-symmetric Omega; dQ=Omega Q0-Q0 Omega. Because Q0 is block diagonal between axis1 and (2,3) block, the derivative of (Q12,Q13) under the two rotation angles mixing axis1 with that block is, up to sign/transpose convention, the matrix
    Q0_(23 block) - lambda_1 I_2.
It is invertible because its eigenvalues are lambda_2-lambda_1 and lambda_3-lambda_1. The derivative of those off-diagonals under the third rotation within (2,3) is zero at baseline. Under that third rotation Q11 remains lambda_1, ell0 unchanged. In a consistent orientation convention
    (Q^{-1})22 = cos^2(theta)/lambda_2 + sin^2(theta)/lambda_3
along that one-parameter suborbit. Its derivative at theta0 is 2 sin(theta0) cos(theta0)(1/lambda_3-1/lambda_2), nonzero. Thus the third output derivative of h is nonzero in the third rotation direction. The full Jacobian has an invertible leading block, zero upper third column and nonzero last diagonal; invertible regardless of other lower row entries.

The ordinary inverse/implicit function theorem, also treating C,B as parameters (or append C,B unchanged to output of a 5-variable local diffeomorphism), gives for every sufficiently small A,D,C,B a real rotation R near R0 satisfying (2) exactly. This is existence in a fixed open neighborhood of all four parameters. Choose J sufficiently large so every rectangle's values lie there by the uniform estimates of §2. No optimization or unverified numerical solution is used in the proof.

Set c=-Q^{-1} ell/2. Then
    (X-c)^T Q(X-c)-r0^2 = X^T QX+ell^T X
because (2) gives c^T Q c = r0^2. Thus **each query has exactly the same fixed eigenvalues lambda_i and exactly the same Q-radius r0**. All three actual semiaxes are precisely r0/sqrt(lambda_i). All query orientations and translations converge uniformly to the *same* R0,c0 as J grows for every fixed original finite planar stock. The lower holds within any prescribed nonzero pose neighborhood. Origin belongs to every query boundary exactly (constant zero). For a common core choose a small closed Euclidean ball about c0 strictly inside baseline ellipsoid, e.g. radius r0/(4 sqrt(lambda_max)). For all nearby rotations and centers it remains strictly inside by continuity (or triangle inequality for Q norm with fixed maximum eigenvalue). This core is chosen independently of original finite stock; J only needs to be large enough.

The three distinct eigenvalues can be chosen arbitrarily close to one another. For any prescribed distinct semiaxes up to overall size, choose their inverse squared ratios as lambda_i. If desired overall Q-radius is r*>0 rather than baseline r0, scale every data point and center by a single fixed scalar r*/r0. All data remain common-base with fixed coordinate multipliers; strict score incidences, translations/rotations and common-core property persist. Thus this is genuinely congruent triaxial ellipsoids of arbitrary fixed semiaxes, in one chosen orientation neighborhood. No eigenvalue becomes equal in the proof; distinctness and theta0 interior are used in the Jacobian and axisymmetric case is not implied.

Take lower finite rectangle stock of Pach–Tardos Theorem 4, Tight lower bounds for the size of epsilon-nets, J. Amer. Math. Soc. 26 (2013), DOI 10.1090/S0894-0347-2012-00759-0, primary PDF https://cs.nyu.edu/~pach/publications/EpsilonNetAMS041311.pdf. The entire actual incidence table is preserved, hence Omega(R log log R) strong lower. Matching O(R log log(4+R)) is the already established common-base 3D rotated-SPD upper.

## 4. Independent EXACT rational fixed-shape witness control

When lambda_i and R0 are rational, Q0,c0 and r0^2 are rational. The real implicit-function construction has strict finite signs, so density of rational rotations and of rational points on the appropriate fixed quadric gives exact rational congruent ellipsoids with same traces. The constructive method used in replay:

1. Use mpmath high precision solely to find nearby real candidate solution of (2) in local Cayley rotation coordinates. Analytic theorem already ensures local existence. For rational skew matrix Omega, Cayley rotation (I+Omega)(I-Omega)^{-1} is a rational proper orthogonal matrix near identity. Approximate candidate parameters by rational numbers and multiply by R0. Thus replay obtains rational R with **exact** R^T R=I, det R=1 and exact Q=R diag(lambda_i)R^T; eigenvalues fixed exactly, not within tolerance.
2. Candidate body-coordinate center v=R^T c is on quadric v^T diag(lambda_i)v=r0^2. Baseline body center v0=R0^T c0 is a rational point on it. For rational w close to candidate v+v0, use second intersection of rational line through -v0:
      v_rat=-v0 + [2 v0^T diag(lambda_i) w/(w^T diag(lambda_i) w)] w.
   At w=v+v0 coefficient equals one; denominator nonzero near baseline. Every such nonzero rational w yields exactly v_rat^T diag(lambda_i)v_rat=r0^2. The actual replay center c_rat=R_rat v_rat preserves exact radius, exact semiaxes and origin on boundary, even if prescribed cross coefficients are perturbed microscopically.
3. Evaluate (X-c_rat)^T Q_rat(X-c_rat)-r0^2 in exact Fraction arithmetic for every actual label of every target rectangle. Verify strict sign and complete mask equality, exact fixed spectrum and radius identities, strict rotation/center closeness, and common-core bound. Numerical root finding is not used as sign certification. Arbitrarily close rational witness choices exist because finite exact masks have strict margins and all scores continuous.

Two banks: spectral eigenvalues (1,1+1/20,1+2/20) and (1,1+1/10000,1+2/10000), both with rational 3/5,4/5 in-plane baseline rotation and respective finite rectangle inventories. Latter tests genuinely tiny anisotropy and much deeper scales. Exact rational checks remain strict despite enormous coordinate tiny values.

## 5. Fixed Q and bounded Q-radius upper: central logstock reduction

Fix one SPD Q and permitted r in [rho,2rho]. Scale all coordinates by 1/rho; log projection values shift, same M density retained. Because every such ellipsoid lies in a Euclidean ball of radius 2/sqrt(lambda_min(Q)) around its center, its coordinate spans uniformly bounded. Choose physical threshold B_Q large enough that on a fixed sign and |x_i|>B_Q, any such coordinate interval has log width shorter than 2 ln A, A=64*3^2. On far strata true interior query meets at most M coordinate levels; use nets on individual plane level stocks as in Euclidean radius-band proof. Each physical plane slice is now an arbitrary 2D conic (not necessarily circular), having O(M R') linear nets by prior planar all-conic theorem. Exterior traces hit one of M+1 far-level representatives or decompose into <=M true slice pieces. On original coordinate-plane/axis central strata same lower-dimensional conic/interval upper.

On central 3D open sign stock |x_i|<=B_Q, actual score
    F=x^T Qx+ell^T x+C, ell=-2Q center, C=center^T Q center-r^2.
For queries intersecting closed central stock, center norm, hence all ell_i,C, bounded by Q constants. If not intersecting, central inside empty and exterior full; include representative. If |C|<1/2 then center^T Q center>=1/2 and
    ||ell||^2=4 center^T Q^2 center >=4 lambda_min center^T Q center >=2 lambda_min,
so a linear coefficient magnitude is bounded below by fixed t0>0. Absorb signs in coefficients. Compare only extreme diagonal monomials x_i^2 with fixed coefficient Qii>0, constant, and linears. By PSD cross dominance estimate (dimension-phase proof, A=64d^2), a winner by factor A gives exact actual F sign despite all rotated cross terms. No-dominant labels lie on one of axial-pair near tie planes. This works for strict/closed and interior/exterior.

Euclidean radius-band dominance proof extends with fixed offsets of Qii. For non-square winner e let u=ln(|c_e|/A) and W0(z)=max_{f=2e_j}((f-e)·z+ln Qjj). All three diagonal comparisons are W0<u. If winner magnitude bounded away from zero, u bounded, possible masks {W0<u} O(M) since W0 values in interval come from directional projections plus fixed offsets. Remaining variable non-diagonal comparisons <=3.

If winner constant tiny or linear tiny enough, nonempty winning cell implies |C|<1/2 (small linear winner gives |C|<t_i B_Q/A); some distinct large linear coefficient t_h>=t0 exists. Its comparison is W1+ln t_h<u with W1=(h-e)·z. Split by W0-W1 >= ln t_h / < ln t_h exactly as preceding radius-band theorem: W0-W1=max_{f=2e_j}((f-h)·z+ln Qjj), whose values inside bounded interval of ln t_h belong to O(M) directional levels. Thus O_Q(M) finite fixed masks, each using one scalar bound W0<u or W1<u-ln t_h, plus <=2 comparisons. For diagonal winner, other diagonal comparisons fixed (Qii fixed). If |C| bounded away from zero its comparison has O(M) fixed masks; otherwise large linear comparison does. Remaining <=3 variable tests. Every case has <=3 variable one-sided projections on O_Q(M) fixed masks. Exact rank-to-3D-halfspace stretch gives linear cost O_Q(M n/r_*) at absolute threshold r_* (3D halfspace strong linear theorem, Har-Peled–Kaplan–Sharir–Smorodinsky Theorem 2.1). All these pieces contain only the correct actual sign.

## 6. The new fixed-Q planar restriction argument

Near-tie bands in §5 use only axial extreme palette {0,e_i,2e_i}. Each contains <=M parallel log level planes. Restrict the *full fixed-Q actual quadratic* to a plane by integer kernel basis from common-base dimension theorem. Three cases:
1. one coordinate log fixed: ordinary 2D conic in other two physical coordinate powers;
2. two linked coordinate logs with equal absolute coefficients: original coordinate magnitudes proportional to common physical t, third s; ordinary 2D conic;
3. two linked coordinate logs with unequal coefficients 1,2: up to relabeling original physical coords fixed nonzero scale multiples of t,t^2,s including signs. Positive common-base t,s are intrinsic two-plane parameters.

In case 3 full actual restricted polynomial support lies in
    E'={(0,0),(1,0),(2,0),(3,0),(4,0),(0,1),(1,1),(2,1),(0,2)}.
It is in triangle conv{(0,0),(4,0),(0,2)} and its **only potentially interior monomial is (1,1)**. This coefficient arises solely from cross between original t axis and s axis, hence fixed on plane because Q and plane's coordinate multipliers are fixed. Only coefficients that may vary with center/radius are U={(0,0),(1,0),(2,0),(0,1)} (a linear term in original squared-variable axis can combine with fixed quadratic coefficient on t^2). All other E' coefficients fixed including t^3,t^4,t^2s,s^2,ts. Zero/cancelled terms permitted.

Apply exact planar dominant-versus-near-tie decomposition to this *complete* projected polynomial. For every boundary winner e previous planar Newton-boundary proof yields linear nets on finite fixed three-sided rectangle shear maps. For only possible interior winner e=(1,1):
- coefficient fixed (or absent), so comparisons with all other fixed-coefficient terms yield one **fixed mask** of labels independent of center/radius;
- remaining comparisons against f in U (omit zero coefficient). In log coords (u,v) of (t,s), each inequality (e-f)·(u,v)>b_f has coefficient of v equal to 1-f_2>=0. Thus even though e interior to full support, it lies on boundary of *remaining variable comparison geometry*: common +v direction makes those all easier. As in preceding planar boundary lemma, zero v-coefficient tests constrain u to interval, others give v>max of affine functions in u. Choose active max, intersect its winner interval with horizontal one, shear by fixed slope. This is a constant number of exact three-sided rectangles on the fixed-mask stock. Strong nets linear via rank blocks/selected extremes. The fixed mask can be arbitrary; no omission permitted.

For all cases projected full polynomial near-tie lines handled exactly by exponential zero count (at most constant rank intervals), previous planar rank argument. Each projected exponent pair level difference equals an original exponent difference on physical plane plus offset, so M density inherits even if projected degree higher. Previous A (chosen large enough, e.g. 576) bounds number of terms. Hence each entire plane stock has simultaneous O(M n_i/r_*) strong net for all original signed queries at absolute threshold r_*. This explains why **fixed orientation metric** is essential: when Q varies, interior ts coefficient can vary and other coefficient comparisons no longer fixed masks; failure used in rotation lower.

Sum over all disjoint level classes for each fixed normal, then finite directions as before. Every signed trace decomposes into O(M) true pieces (central dominant, near-level true plane restrictions, far-coordinate planes etc). Choose r_*=ceil(epsilon n/[C(M+1)]) with sufficiently large numerical constant; all-label selection handles tiny r_*. Total O_Q(M n/r_*) = O_Q(M^2 R), for common-base M=O_L(1) proves (a). Independent of physical coordinate ratio. Finite metric palettes take union of these nets, or generic 3D SPD loglog upper. Linear lower for bounded radius fixed Q from separated clusters of tiny extra power coords around well-separated levels of one axis: ellipsoid norm equivalent to Euclidean norm, choose fixed-radius translates centered at each level to strictly include only its own group. Thus worst order linear.

## 7. Replay scope

The independent replay verifies exact rational ellipsoid incidence masks, exact fixed spectral eigenvalues via rational orthogonal rotations, exact fixed Q-radius and origin boundary, rotation and center closeness, analytic common-core radius inequality. mpmath only proposes witnesses; exact Fraction checks certify them. No approximate ordinary ellipsoid substituted for fixed-shape query. Separate fixed-Q upper controls use actual rotated Q, actual centers/radii and full quadratic scores on common-base stocks, verify axial dominant sign and fixed-mask/<=3 comparison compression, restrict all actual near-level planes with complete scores. Special interior ts case checked on physical parabolic cylinders, verifying coefficient comes only from fixed Q and all variable competitors point into one monotone halfspace; exact masked three-sided union checked including true interior dominant labels. All results on genuine physical points and exact formulas, not symbolic pattern relaxation.
