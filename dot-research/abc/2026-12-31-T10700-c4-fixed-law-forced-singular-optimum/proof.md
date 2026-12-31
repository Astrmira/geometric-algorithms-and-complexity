# A fixed physical oval and comparable law with forced rank-one mass in every global pressure optimum

## Main theorem

There exists ONE fixed C-infinity strictly positively curved planar oval Gamma, with exactly two positive-arclength conic atoms which belong to DISTINCT ellipse pencil groups, and ONE fixed probability law mu comparable to arclength on its entire boundary, such that the following holds for the exact full physical continuous weak-pressure transport LP.

Its global coefficient L equals the two independent group count coefficients C_1=C_2=C>0. Every globally optimal feasible measure nu (mass precisely L) places a FIXED POSITIVE mass on the rank-one physical PSD boundary. In particular no global optimizer is concentrated on regular SPD matrices and no global optimizer is absolutely continuous with respect to physical two-dimensional shape area. Nevertheless the infimum over AC regular-SPD feasible measures is L by the earlier exact AC-approximation theorem.

This gives genuine nonattainment of the **AC-restricted original global LP** for one fixed physical law, not just a limiting degeneration between laws, an abstract transport-domain example, or a failure of the individual group AC theorem. Each individual group still has its own AC optimal supply at C, as already proved; these separate optimal supplies cannot attain this smaller common cost with an AC global measure.

The mechanism is an exact marginal saturation on a nonzero interval of a rank-one boundary index correspondence between two transverse ellipse groups. The scalar marginal pressure profiles of an individual ellipse are not arbitrary: they are fifth roots of CONVOLUTION SQUARES of cubed origin densities. A new analytic-germ convolution-square construction produces an EXACT aligned low-tail pressure profile even under the nonlinear physical boundary index map. Independently adjustable density tails then make the two cumulative profiles stochastically ordered with identical total mass, WITHOUT changing this initial equality interval. The exact local projective inverse and true all-Gamma weak compatibility provide a genuine physical common coupling. Finally equality of the two marginal CDFs on the initial interval forces rank-one mass in every optimal supply.

## 1. Start with two nonhomothetic ellipse patches and a common rank-one point

In the physical plane let C1 have parametrization A1(cos theta,sin theta), A1=diag(2,1); let C2 have A2=R_omega A1, a small fixed nonzero rotation with sin(2omega)≠0, both centered at the origin. As in the previous physical concentration construction, take their positive analytic support functions h_i(phi)=|A_i^T n(phi)|, and a fixed smooth periodic cutoff chi equal one in a short normal-angle neighborhood of phi=0, zero off a somewhat wider neighborhood not near phi=pi, analytic on the two open transition intervals, strictly between zero and one there and flat at both ends. Put

    h=(1-chi) h1+chi h2.

For omega sufficiently small, h+h''>0 uniformly because the original ellipse radius h1+h1'' has a positive minimum and the fixed-cutoff perturbation is small in C²; h also positive. Thus

    Gamma_0(phi)=h(phi)n(phi)+h'(phi)t(phi)

is a C-infinity embedded closed strictly convex positively curved oval with derivative (h+h'')t. The support property follows directly by integrating its positive curvature-radius derivative against any fixed normal (along either shorter forward/backward angular arc, the displacement from its own-normal point has strictly negative projection along that normal). In particular it has an OPEN exact C1 neighborhood near outward normal -e1 and an OPEN exact C2 neighborhood near outward normal +e1. Their anchor normals are antipodal, though ellipse shapes differ. Later we will retain only chosen short angular arcs and erase all other conic portions, while preserving true weak selector geometry near these anchors. All final parameters will be fixed constants, not varied with the sample size or a limit parameter.

In the physical trace-one symmetric matrix plane let

    Q0=e1 e1^T=diag(1,0),

a rank-one boundary matrix. For ellipse i its exact doubled larger-eigenaxis scalar index I_i(Q) in canonical circle turns is regular near Q0, since A_i^T Q0 A_i is a nonzero rank-one form with simple eigenvalue gap. The angular index map has a local real-analytic lift even slightly outside the PSD disk (eigenvalues simple). Its projective pencil center is the positive trace-normalized shape proportional to (A_i A_i^T)^(-1), diagonal for C1 and of nonzero off-diagonal entry for C2. Therefore the line connecting their two pencil centers does not pass through Q0 (the line from the first center to Q0 has zero off-diagonal entry). By the exact projective pencil transversality theorem the joint index map

    Q -> (I_1(Q),I_2(Q))

has invertible differential at Q0, and thus a real-analytic local inverse near (I_1(Q0),I_2(Q0)), using fixed real angular lifts. This already gives a unique solution of its two linear pencil constraints on the trace plane for all nearby index pairs: the coefficient determinant of those two linear equations is nonzero at the base pair by transversality, and stays so in a small product neighborhood. This GLOBAL uniqueness of the two linear equations will exclude other distant/singular graph lifts later. Indeed any compact joint graph point with those coordinates satisfies these same continuous linear constraints (pass from regular SPD approximants in its defining graph closure), so MUST be this local matrix solution.

The preferred rank-one endpoint for either ellipse index near its base is the physical chord-normal square R_i(s) on the rank-one disk boundary. At Q0 the selected coalescent origin parameter p_i0 is exactly that ellipse's anchor of its prescribed outward normal ±e1: in its canonical circle, the support point is ± A_i^T e1 / |A_i^T e1|, so its doubled canonical angle equals the index of Q0. Choose consistent local origin lifts with 2p_i0=s_i0=I_i(Q0) modulo the fixed integer period offset.

## 2. The physical local PSD image has a one-sided analytic boundary relation

Along the nearby rank-one boundary arc, write s for the first scalar index. It is a real-analytic local coordinate on that boundary. For a unit vector n describing the rank-one physical form nn^T, the canonical larger axis is A_i^T n; its angle derivative with respect to the physical angle of n is det(A_i)/|A_i^T n|²>0, since each A_i is orientation-preserving invertible. Doubling both axes gives the corresponding positive index derivative along the physical rank-one boundary circle (which is n modulo sign). Hence the second index there is a real-analytic STRICTLY INCREASING function t=f(s), with f'(s)>0, around s=s10 and t=s20=f(s10).

Near Q0 the image of the PSD disk under the invertible joint index map lies on exactly one side of this boundary graph. To see this carefully, parametrize the first ellipse pencil ray by s and its inward affine fiber coordinate u measured from its preferred rank-one endpoint toward its own round center, so u=0 on the boundary and small u>0 corresponds to SPD. This is a local smooth nonsingular chart at Q0 in the trace plane, extending to small u<0 beyond the PSD disk. The second index t(s,u) varies with u with nonzero derivative, by the joint transversality at Q0; shrink the neighborhood uniformly so this derivative has fixed sign for all nearby s,u. Thus the physical condition in a sufficiently small product index neighborhood is either t<=f(s) or t>=f(s), with equality exactly at rank-one matrices on that boundary arc, strict interior side SPD. If the latter inequality holds, swap the labels of the two ellipses and their anchors: their strictly increasing boundary map becomes f^(-1), and the physical condition becomes the former. Hence from here on we arrange

    Q(s,t) is PSD   iff   t <= f(s)                         (1)

in the chosen small product neighborhood; equality is exactly the local rank-one boundary. All pairs in the neighborhood have their unique real trace-one inverse matrix, possibly outside PSD; any compact-graph lift with those indices uses exactly that inverse by §1's global linear-pencil argument. In particular no far-away round or degenerate graph point duplicates the same two scalar coordinates.

Use relative coordinates

    x=s-s10,      y=t-s20,      F(x)=f(s10+x)-s20.

The function F is real analytic, strictly increasing, F(0)=0 and F'(0)>0 on a sufficiently small real interval. The local actual condition becomes y<=F(x), equivalently r:=F^(-1)(y)<=x. We will use small nonnegative x,y only, with all intervals and transforms fully inside these fixed index neighborhoods. Both contact anchors p_i0 remain within open exact conic patches on Gamma_0 after the possible label swap.

## 3. Short retained conic arcs and exact true weak geometry on the entire local feasible shape region

Choose eventually one short kept canonical origin arc of each atom, beginning at its anchor p_i0 and extending to its right in the canonical increasing parameter. Their lengths a and b will be chosen small in §5. Their local lifted selected pair sums start at s10 and s20, respectively, and end at s10+2a and s20+2b. We choose them small enough that both are within fixed exact-ellipse neighborhoods of Gamma_0 around the respective anchors, and their entire product sum index box is within the small local inverse neighborhood of §§1–2.

We now explain how to fix the final C-infinity oval Gamma preserving exactly these arcs and making the full weak selectors physically valid. Initially each anchor's Q0 double-contact polynomial with coincident selected origin is the square of the actual supporting tangent line (up to a positive factor), because Q0 has chord-normal direction at that anchor. Strict convexity implies this tangent-square has strictly positive value on all of Gamma_0 except its one anchor. Choose a small fixed open actual curve neighborhood V_i of that anchor whose closure lies within the corresponding exact C_i plateau of Gamma_0. On the compact complementary curve parameter region away from V_i the tangent square has a fixed positive minimum. The exact ellipse double-contact formula on the matched scalar index graph is continuous in Q and in both conic origin parameters, INCLUDING coalescing pair; near Q0 the canonical larger eigenvalue gap stays positive. Thus by choosing the index neighborhood and retained arcs sufficiently small, for all Q in the local PSD image of their product box and exactly matched selected contacts on that retained arc, their true double-contact polynomials have a fixed positive value away from V_i on the original Gamma_0, robust to sufficiently small subsequent C0 perturbations there. This uses continuity at the coalescent tangent square, not a positive separate-chord-length assumption.

Erase every remaining exact conic portion of Gamma_0 outside the closures of the two eventually chosen kept arcs by positive outward radial bumps from its own ellipse center. In its canonical angular parameter p on each such remaining open exact-ellipse interval, replace its point A_i z(p) by

    (1+epsilon psi(p)) A_i z(p),

where psi>0 real analytic on the open interval and flat to zero at both endpoints. There are finitely many such exact-ellipse intervals, since Gamma_0 has finitely many plateaus/transitions and we remove one short arc from each relevant plateau. Choose all amplitudes small in C² (and C0) so that the new periodic curve remains embedded of strictly positive curvature, and preserves the above far-region positivity margins. This is possible by the initial compact positive curvature/smooth embedding and arbitrarily small flat bump amplitudes. Leave the two original support-function transition intervals untouched. The two kept arcs themselves and their endpoint jets are unchanged.

The final Gamma has EXACTLY the two chosen positive-arclength conic arcs, up to null isolated coincidences. On an outward bump interval, real analyticity and flat jets at an endpoint imply that any nonzero quadratic vanishing on a positive-length subset must define its own original ellipse: analytic uniqueness extends its restriction to the whole open interval, its limiting derivatives at the flat endpoint coincide with those of its original analytic ellipse parameterization, whose restriction must then vanish to all orders and identically. A degree-2 nonzero polynomial vanishing on a nondegenerate ellipse is its defining polynomial up to a scalar (canonical circle Fourier coefficients suffice). But every bumped interior point is strictly radially outside the original ellipse, contradiction. On either original support-function transition, the same analytic-flat argument at its outer endpoint forces C1 if there is any positive-arclength conic; that transition cannot lie entirely on C1 because its support function differs from h1 at some open parameter set (chi>0 and h2-h1 analytic nonidentically zero). If an entire smooth positively curved transition arc lay on C1, the actual outward normal/curvature side agrees with C1's and forces its own support value h1 at those normals, contradiction. On each kept arc only its own ellipse is a possible positive-length conic by the same polynomial identity fact. The finite analytic piece partition excludes every other positive-mass conic.

Now verify full actual weak compatibility for ANY matched selected origin pair on either kept arc and ANY PSD shape in the local index product box satisfying (1). In the unit-circle chart of the conic, write its canonical shape as

    T = Delta n n^T + mu I,      Delta>0, mu>=0.

(The canonical anisotropy remains nonzero near Q0 and the shape PSD.) For the matched origin pair p,q, the chord equation is n·z=d for its selected canonical circle points, and the true double-contact polynomial is

    F_Q(z;p,q) = Delta (n·z-d)^2 + mu (|z|²-1).            (2)

This is the exact matched double-root formula previously proved, after the fixed affine adjustment and canonical congruence: on its circle its fourth-root harmonic restriction has the two doubled selected roots, and the shape part is the prescribed T. It is continuous also at p=q. On the exact kept conic arc (2) is nonnegative, strictly positive except at the selected distinct contacts; at these its true arclength second derivative is positive because a nondegenerate chord is not tangent. On all outward-radially-bumped points whose original curve parameter lies in V_i the canonical point has norm >1, so for SPD (mu>0) the second term gives STRICT positivity, independent of the size of the chord or of a coalescent limit. On the retained ellipse itself only chosen roots can vanish. On the compact rest of the actual Gamma the previous far-region positive margin holds by the small bump amplitudes and coefficient continuity. In particular all matched distinct origin requests for shape SPD in the local PSD box are geometrically strict against the entire actual curve (there is no assumption that retained points' outsider set lies only on their atom).

For rank-one Q in this same box, mu=0, so (2) is exactly the physical chord-normal square, nonnegative EVERYWHERE. Its zero chord line meets the strictly convex actual Gamma only in the two selected distinct contacts, so it is also geometrically strict at those contacts, with the same positive second derivative. At coalescent contacts it is the corresponding supporting tangent square and remains weak; exact equal-origin marks have conditional measure zero. Thus we have actual weak compatibility all the way to the physical boundary relation (1). This argument uses outward radial bumps (not arbitrary support perturbations) near the anchor neighborhoods so no positive first-derivative margin at the rank-one tangent-square is needed. It works for origins arbitrarily near the kept arc endpoints; those endpoints themselves are null in the origin law and have flat matching jets, anyway.

This is precisely the universal matched-shape property needed for the pressure coupling later. It pertains to the true weak limits; actual finite-stock full-palette leading equality already established by the exact general theorem includes its independent treatment of true guards, coalescence and near-scale residuals. We do not assert a rank-one shape itself is an admissible finite-stock SPD palette selector before that theorem's approximation.

## 4. An analytic convolution-square ROOT lemma (not a formal series conjecture)

We need the following elementary local analytic fact.

**Lemma.** Let h be a real-analytic function of y near 0 with h(0)=0 and h'(0)>0. There exists a real-analytic function v near 0, positive on a sufficiently short [0,b], such that

    ∫_0^y v(z) v(y-z) dz = h(y)       for all 0<=y<=b.       (3)

Proof: write h(y)=sum_(n>=1) h_n y^n. Seek v(y)=sum_(k>=0) v_k y^k with v_0=sqrt(h_1)>0. By the elementary beta monomial integral,

    ∫_0^y z^j (y-z)^l dz = [j! l!/(j+l+1)!] y^(j+l+1).

Comparing coefficients gives h_1=v_0² and for k>=1,

    (k+1) h_(k+1)
        = 2 v_0 v_k + sum_(j=1)^(k-1) v_j v_(k-j)/binom(k,j).           (4)

This determines all real coefficients recursively, since v_0>0. To prove genuine convergence, analyticity of h gives constants C,R0>0 with

    (k+1)|h_(k+1)| <= C R0^(-k)

after reducing its positive convergence radius if necessary. Also

    sum_(j=1)^(k-1) binom(k,j)^(-1) <= 4/k    for k>=2.

Indeed for k>=4 the endpoint terms contribute 2/k and all remaining binomials are at least k(k-1)/2, contributing at most 2(k-3)/(k(k-1)); k=2,3 check directly. Choose a fixed M>=max(1,v0), and a finite k0>=max(2,4 M/v0) so that when earlier coefficients satisfy |v_j|<=M R^(-j), the nonlinear sum divided by 2v_0 in (4) is at most (M/2) R^(-k) for k>=k0. Choose R>0 sufficiently small, R<R0, so the forcing term C/(2v_0)·(R/R0)^k <= M/2 for all k>=k0, and also |v_j| R^j<=M for the finitely many already determined j<k0 (v0 by choice M; for positive j reduce R). Then induction by (4) gives |v_k|<=M R^(-k) for ALL k. Hence the formal series actually converges absolutely in |y|<R, and termwise convolution on every smaller nonnegative interval is justified by uniform absolute convergence of the two series. Its coefficients match h, proving (3) there. v positive near zero by continuity of v_0>0. This proves a bona fide positive analytic convolution-square ROOT germ; no unproved global positive-definite Fourier square-root assumption is used. We only need the germ on a small initial interval, and later freely change density tails.

## 5. Build exact equal low-tail marginal pressure profiles and ordered full cumulative laws

Use the relative scalar coordinates x,y and increasing analytic function F of §2. Our two atom canonical origin densities will be functions of the nonnegative parameter offsets from their respective anchors p_i0. We first design their CUBES g_i before normalizing the probability law. The conditional unmarked pressure rates of an ellipse group are c_*(g_i*g_i)^(1/5) in the corresponding scalar SUM offset, because f_i³=g_i in the actual guard intensity. All supports will be small proper arcs so the circular convolution is exactly the ordinary line convolution in the chosen local s/y lifts.

Initially design g1 to be the constant 1 on a long enough short parameter support [0,a], with a later tail boost that starts sufficiently far from its left endpoint. Its convolution profile h1(x)=x for x<=a before such boost contributions arrive. To make the second group's scalar pressure density exactly the pushforward of this initial pressure under y=F(x), the required small-y convolution profile is

    h_2^target(y)= F^(-1)(y) / F'(F^(-1)(y))^5.              (5)

It is real analytic near zero by analytic invertibility F'(0)>0, h_2^target(0)=0, and (h_2^target)'(0)=1/F'(0)^6>0. By §4 choose a positive real-analytic germ v with v*v=h_2^target on a sufficiently small nonnegative interval.

Choose b>0 fixed sufficiently small within that interval, with F^(-1)(2b) defined, and set

    r_max = F^(-1)(2b),     x_b = F^(-1)(b),     a=2 r_max.

All can be made so small by b->0 that [0,2a]×[0,2b] is within the local index-rectangle geometry of §§2–3, and the origin support arcs [0,a],[0,b] in their respective canonical charts lie in the exact plateau neighborhoods. Fix such b once. These a,b are the two kept arc lengths used to finalize Gamma in §3; their values are now fixed, and all future density boosts do not change the curve or arcs. In particular the first origin support width a is strictly larger than r_max. Let y0=b/4, and x0=F^(-1)(y0)>0 smaller than x_b.

Define the second cube-density function on its full kept origin arc by

    g2(y)= v(y)              for 0<=y<y0,
           M v(y)            for y0<=y<=b,

and zero off this arc in its canonical coordinate, with a constant boost M>=1 chosen shortly. It is positive and bounded away from zero on its compact support interval, with finite upper bound for any finite M. For every convolution SUM y in [0,b], both input variables lie in [0,y]⊂[0,b], so g2*g2(y)>=v*v(y)=h_2^target(y). On [0,y0], no boosted input contributes except null endpoints, hence EXACT equality there. Its scalar pressure demand density is r2(t20+y)=c_*(g2*g2(y))^(1/5). When converted to the x-like boundary coordinate r=F^(-1)(y) it has density

    R_2(x) = c_* (g2*g2(F(x)))^(1/5) F'(x)
                 on x in [0,r_max] ,                      (6)

zero beyond r_max. Let B(x) be its cumulative measure from 0 to x, with zero for negative x and constant total C2 past r_max. The scaling factor F' is essential here: it is pushforward density in the boundary-comparable coordinate, not a naive equality of profiles in different scalar coordinates.

For the first density initially let g1_base=1 on [0,a], zero elsewhere. Its profile r1_base(s10+x)=c_*(g1_base*g1_base(x))^(1/5) equals c_* x^(1/5) for 0<=x<=r_max<a. Let A_base(x) be its cumulative measure in this first x coordinate and C1_base its total. For 0<=x<=x_b, (5)-(6) and the convolution inequality give

    R_2(x) >= c_* x^(1/5) = R_1_base(x),

with EXACT equality on the entire interval [0,x0]. As M increases, B(x_b)=∫_0^b c_*(g2*g2(y))^(1/5) dy becomes arbitrarily large: for y in a nondegenerate interval near b with y>2y0 (e.g. [3b/4,b]), both inputs lie in the boosted region on a parameter interval of length at least b/4, the positive v has a fixed positive minimum on [0,b], hence g2*g2(y)>=const M². Thus that integral grows at least a positive constant times M^(2/5). Choose a FINITE M sufficiently large so that

    B(x_b) >= A_base(r_max),       C2 >= C1_base.            (7)

This is possible simultaneously, since C2>=B(x_b) and B(x_b) unbounded. The prior pointwise dominance and exact initial equality are preserved for every such M.

Now modify ONLY the first g1 origin tail far to the right of r_max. Choose P strictly between r_max and a, and put

    g1(z)=1 on [0,P),    K on [P,a],                        (8)

zero elsewhere, with K>=1 a finite scalar chosen now. For any sum x<=r_max<P, no boosted input parameter can occur (both are nonnegative and individually at most x). Hence its profile on [0,r_max] remains EXACTLY c_* x^(1/5), and its cumulative A(x) there is exactly A_base(x). Its total pressure mass C1(K)=c_*∫(g1*g1)^(1/5) dx over the compact sum support depends continuously on finite K (the convolution is a pointwise polynomial in K with bounded compact support, then continuous fifth root; dominated convergence on bounded K ranges suffices). It is nondecreasing and tends to infinity as K tends to infinity, because pairs entirely inside the nondegenerate boosted tail produce a positive convolution triangular portion of height order K². At K=1 equals C1_base<=C2. The intermediate value theorem gives some FINITE K with C1(K)=C2 exactly. Fix it and write their common mass C (before normalization).

We have now obtained the following complete cumulative relation on all real x:

    B(x) >= A(x) for every x,
    B(x) = A(x) for every x in [0,x0],
    A(+infty)=B(+infty)=C.                                (9)

Indeed for negative x both vanish. On [0,x_b] derivative dominance holds as above, with exact initial equality. For x between x_b and r_max, B(x)>=B(x_b)>=A_base(r_max)=A(r_max)>=A(x), by (7)-(8). For x>=r_max, B(x)=C2=C1>=A(x), since second profile has ended. The tail boost never changes the prefix profiles or the low cumulative equality. No approximation or limiting equality of profile integrals used here; both (9) and the nonzero equality interval are exact. On [0,x0] the equality interval has strictly positive total mass ∫_0^x0 c_* x^(1/5) dx. The construction used a local analytic convolution-square ROOT only for this prefix; it avoided requiring a transformed convolution square on an entire compact support, which would be a much stronger and generally unjustified deconvolution requirement.

## 6. Normalize to one actual arclength-comparable probability law on the fixed oval

We now have one fixed final Gamma from §3, two exact kept conic arcs of canonical lengths a,b, and the finite positive piecewise bounded cube densities g1,g2 on them. Let raw origin densities be g_i^(1/3) on these arcs. Their integrals m_i are finite and positive. Choose a single fixed positive factor lambda such that lambda(m_1+m_2)<1 (for example 1/[2(m_1+m_2)]). Set actual retained canonical densities

    f_i = lambda g_i^(1/3)

on the two kept arcs, zero elsewhere for that atom. On the complementary nonconic part of Gamma assign a constant positive density relative to actual arclength of total remaining mass 1-lambda(m1+m2). The complement has positive arclength because the retained arcs were chosen small. Distinct atom coincidences and endpoints are null, and no other positive-mass conic exists by §3. The resulting mu is ONE fixed probability law. Since g_i are bounded above and below by positive constants on their entire kept support intervals (v positive on compact [0,b], finite boosts M,K, first density >=1), f_i also have strictly positive lower and finite upper bounds there; their canonical parameter-to-arclength derivatives are positive smooth bounded on compact ellipse arcs. On the complement the chosen constant arclength density is positive. Thus mu is comparable to arclength on all Gamma (a.e., isolated endpoints irrelevant). We do not require continuity across the finite density jumps or exact conic transition endpoints, which are allowed by the established problem hypothesis. This is not a concentration sequence of laws, and all constants chosen above remain fixed.

For this actual law, f_i³=lambda³ g_i, so both scalar convolution expressions scale by lambda^6, and all pressure densities/cumulative masses by lambda^(6/5). Hence the exact cumulative stochastic dominance, exact positive-length equality interval and exact total mass equality (9) all remain valid. Redefine A,B,C and the two scalar rate densities with this common positive scaling. The common actual independent count coefficient is now

    C1=C2=C>0,

where each ellipse group's unweighted local pressure is the ordinary c_* integral of its true full conditional origin convolution (each has only its one kept arc). Its positive equal-prefix mass is

    C_prefix = lambda^(6/5) c_* ∫_0^x0 x^(1/5) dx
             = lambda^(6/5) c_* (5/6) x0^(6/5) > 0.        (10)

The background outside the conic arcs contributes no conic-origin mark to either group; all cross/non-atom requests are handled by the already proved full physical coefficient theorem. This normalization does not introduce an extra guard-density correction: the exact local kernel uses the retained subprobability f_i as chosen, and true outside nearest guards and cross requests were included in the full theorem's reduction.

## 7. Construct one genuine common supply of mass C, using the actual PSD boundary constraint

Use the quantile coupling of the two finite measures of mass C in their boundary-comparable coordinates x and r (r=F^(-1)(y)). On parameter v∈(0,C) with Lebesgue measure dv, choose generalized inverse quantiles

    x(v)=A^(-1)(v),       r(v)=B^(-1)(v).

They have exactly the two corresponding cumulative marginal measures, and (9) implies r(v)<=x(v) for almost every v (standard monotone quantile order: larger cumulative function has earlier inverse quantile at any common mass level). The associated local index pairs

    s=s10+x(v),     t=s20+F(r(v))

lie in their prescribed small support product box. They satisfy t<=f(s) by the increasing F and r<=x, so their unique matrix Q(s,t) lies in the CLOSED normalized PSD disk by (1), regular for both groups and rank one precisely when r=x. Map the measure dv to these actual matrix graph points in X, obtaining a common positive measure nu_common of mass C with the EXACT two scalar marginal pressure demand densities r_i(s_i) ds_i. There are no other graph ambiguity points for these shapes by the global linear inverse argument of §§1–2; they are well-defined actual matched physical matrix coordinates.

This coupling is FEASIBLE for every original continuous shape-price pressure inequality, not just the unit-cost scalar marginal constraints. Fix one group i. Disintegrate nu_common under its scalar coordinate into its marginal pressure density r_i(s)ds and conditional shape probability pi_(i,s) (standard measurable conditional law on compact graph). It is supported on actual matrices in the above local PSD image of the product support, at exact coordinate s. By §3 EVERY possible matched origin mark of this group's entire retained arc is genuinely weak compatible with EACH such shape (indeed geometrically strict for distinct contacts). The corresponding homogeneous local interval cover may be optimally hit in the ordinary unmarked scalar model (one preferred sign), then decorate every selected hit independently from pi_(i,s). All local marks are served with no extra count regardless of shape sample. For any continuous psi>=0 its expected weighted cost per unit tends at fixed s to the ordinary unmarked rate r_i(s) times the expected conditional psi. This is an upper bound on the group's true weighted weak pressure at s. Integrate ds to get

    ∫ P_(i,s)(psi) ds <= ∫ psi dnu_common.

This simultaneously applies to the two groups and to all shape weights, since the conditional shape policy is independent of psi and the universal true physical compatibility was for ALL matched origin marks. Therefore nu_common is a feasible measure for the ORIGINAL continuous weighted weak-pressure LP. Its mass C is the obvious lower bound for either group's unit-price constraint. Thus L=C. By the exact full physical all-pair palette theorem, the actual leading coefficient under this fixed law is indeed this L (the remaining nonconic and cross-atom pairs negligible at the n^(6/5) scale); here the theorem is being used for its actual physical conclusion, not merely an abstract scalar marginal model.

## 8. EVERY optimum places positive mass on the PSD boundary

Let nu be ANY globally optimal feasible measure. Its total mass is L=C. For each group i use a continuous nonnegative scalar weight a(s_i) as a continuous shape weight on compact X. Every local hit at that macro has that exact scalar coordinate, so the local pressure under this weight is exactly a(s) times its ordinary unit count rate r_i(s). Hence all pressure tests imply scalar measure domination

    (s_i)#nu >= r_i(s_i) ds_i.

This uses the full continuous shape-price inequalities but specializes to scalar tests; domination follows by continuous nonnegative tests on a compact circle (approximate compact sets with continuous support neighborhoods). Since both sides have total mass exactly C (C1=C2), each marginal is EXACTLY the corresponding measure, with no surplus or outside-support mass. Consequently almost every nu shape has both scalar indices in the two prescribed small product box arcs, and by the GLOBAL pencil equations of §1 it is exactly their local inverse Q(s,t). No distant/singular lifts or other index pair values can occur in an alternative optimizer.

Transform its two scalar coordinates to x=s-s10 and r=F^(-1)(t-s20), which have exactly the marginals A,B. On these supported coordinates physical PSD condition is r<=x by (1). For every z in the positive-length prefix [0,x0] of exact cumulative equality (9),

    nu{r<=z<x} = nu{r<=z} - nu{x<=z}
               = B(z)-A(z)=0,

because x<=z implies r<=z. Take all rational z in (0,x0), a countable collection. For any point with 0<x<x0 and 0<=r<x there is some such rational z with r<=z<x, so this entire set has nu-measure zero. Thus nu-almost surely among shapes with x∈(0,x0), equality r=x must hold (r>x not allowed by PSD). The measure of x in this interval is precisely the fixed positive mass C_prefix of (10) (marginal AC, endpoints null). At r=x we have t=f(s), and the exact local physical inverse belongs to the RANK-ONE PSD BOUNDARY, by §2. We have proved

    nu{ Q rank one } >= C_prefix > 0

for EVERY globally optimal feasible measure, not just the exhibited quantile coupling. Rank-one matrices form the circle boundary of the two-dimensional PSD shape disk and have zero physical area. Therefore no optimizer is area-AC and no optimizer concentrated on regular SPD matrices can have mass L for this ONE fixed arclength-comparable law. The preceding AC approximation theorem remains compatible: its regular SPD AC feasible masses decrease to L but cannot equal it.

This is a precise fixed-law singular-optimum obstruction. It is not inferred from the earlier varying-law concentration instability, and all marginal equalities used here follow from an explicit positive analytic local convolution-square root, finite tail boosts and common normalization, giving an exact cumulative equality over a continuum of scalar indices. The physical shape boundary inequality was derived from actual projective pencils and both conic selectors were verified against the actual final oval on the ENTIRE matched local product region, including its rank-one boundary.

## Dependencies and limits

- c4_continuous_weak_pressure_lower_final and c4_full_physical_weak_pressure_transport_final: exact full physical coefficient and true continuous shape pressure LP;
- c4_projective_pencil_transversality_final: distinct ellipse centers, real smooth index submersions and transverse lines;
- c4_weak_strict_contact_local_pressure_final and c4_two_atom_exact_max_sharing_final: exact double-contact ellipse formula including coalescence, outward radial/exact conic patch control;
- c4_physical_rankone_concentration_instability_final: support-function splice and global unique near-rank-one projective rectangle (here modified to a fixed-law boundary relation and erased arcs);
- c4_optimal_supply_support_ac_approximation_final: previous AC infimum equality, not attainment;
- c4_irreducible_record_ac_group_attainment_final: exact independent AC attainment, contrasted with the global obstruction here.

New here are the analytic local convolution-square ROOT lemma with convergence proof, exact nonlinear initial pressure-profile matching using it, fixed finite tail gains preserving the prefix while globally stochastically ordering equal-total marginals, and the exact physical rank-one forcing of every global optimum under one fixed smooth oval and comparable law.

## Exact native control

Standard-library Fraction checker: 4,320 exact convolution-root coefficient identities for analytic Möbius-transformed targets y/(1-cy)^11 and arbitrary polynomial germs, including inverse-binomial sums; 303 exact near-boundary interior pencil-side checks and 100 monotone rank-one index checks using rational rotated nonhomothetic ellipse; 3,100 first-tail prefix isolation and 3,100 second-tail monotone/equality bounds by exact compact interval convolution; 500 equal-total ordered finite marginal couplings, 2,215 exact prefix-cut crossing equalities and 21,946 aggregate forced diagonal mass units. Replay python check.py -> MATCH 4320 303 100 3100 3100 2215 21946 500. The actual analytic germ convergence, nonlinear physical F profile equality, continuous tail normalization via IVT, real Gamma construction/selectors and all-optimizer continuous CDF argument are proved analytically above; the finite controls are independent arithmetic demonstrations of their mechanisms, not a claimed numerical physical optimizer.
