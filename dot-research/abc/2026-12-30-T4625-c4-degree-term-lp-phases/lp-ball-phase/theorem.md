# Actual lp-ball strong-net dimension/radius phases on common-base stocks

## 1. Results and scope

Let p>1 be fixed and let L>1 be fixed. A common-base stock in R^d has each nonzero absolute coordinate in s_i L^Z for fixed s_i>0, with arbitrary signs, zero coordinates, correlations and omissions. A physical lp ball has score
    F(x)=sum_i |x_i-c_i|^p - r^p,   r>0,
and its strict interior is F<0. All hitting sets here are **strong** (actual stock labels). This is about axis-aligned fixed lp norm shapes, not rotating their coordinate axes per query. R=1/epsilon.

**A. Free-radius phase.** For every fixed rational p>1, the worst-case strong net size for real lp ball **interiors** on these stocks is
    Theta_{L,p}(R),                           d<=2;
    Theta_{L,p}(R log log(4+R)),              d=3;
    Theta_{L,p,d}(R log(2+R)),                d>=4.
The 3D upper and the fixed-dimensional d>=4 upper can serve simultaneously interior/exterior and strict/closed scores. In d=1 the same is immediate; in d=2 the simultaneous interior/exterior linear claim is made here for even integer p only (the free interior result for every rational p follows from homothetic planar convex bodies). Lower bounds in 3D and d>=4 actually hold for every fixed real p>1, not only rational, and can use a single fixed positive-radius physical common inner core in all queries and arbitrarily tiny positive data stock. We do not infer the 3D upper for irrational p from rational approximation.

**B. Bounded radius-band phase.** For every fixed even integer p>=2, on ordinary common-base stocks the worst-case strong net size for lp balls whose radii lie in an arbitrary fixed ratio-two interval [rho,2rho] is
    Theta_{L,p}(R),                           d<=3;
    Theta_{L,p,d}(R log(2+R)),                d>=4.
These upper bounds serve interior/exterior and strict/closed signed traces simultaneously. The lower for higher dimensions is already for actual **unit lp balls** (radius exactly one), with common physical inner core and arbitrarily small stock. The higher-dimensional unit-radius lower holds for every real p>1. In 3D any factor-two radius palette covering number K gives O_{L,p}(R min{K,loglog(4+R)}) for even p. The 3D bounded-band linear upper is NOT asserted here for non-even rational p: exact near-plane radical cancellations require more than the current polynomial-axis proof.

For p=2 these complete the earlier Euclidean radius packets (the new high-dimensional fixed unit-radius lower is explicit). The essential geometry of the proof is positive common radius plus an extreme-term dominance system, not a different data representation of unrestricted inputs.

## 2. Exact extreme-term dominance for actual translated lp scores

For each coordinate, put g_i=|x_i-c_i|^p-|c_i|^p, T_i=|x_i|^p, signed linear contribution V_i=-p c_i |c_i|^{p-2} x_i (set it to zero if c_i=0), and U_i=|V_i|. Write C=sum |c_i|^p-r^p, so F=C+sum_i g_i.

On each open support/sign stratum, compare magnitudes of just the 2d+1 **extreme** monomials (constant C, pure |x_i|^p, signed linear V_i), ignoring zeros. There is a sufficiently large fixed A=A(p,d)>1 such that if one of these extreme terms has magnitude S strictly greater than A times every other present extreme magnitude, the sign of the complete actual F agrees strictly with the sign of that winner. Proof:

There is a finite constant B_p such that |g_i|<=B_p max(T_i,U_i) for all real x_i,c_i. If c_i=0 this is exact g=T. Otherwise set t=|x_i|/|c_i| and s=sign(x_i c_i). Then g_i=|c_i|^p(|1-s t|^p-1). For t<=1, the mean value theorem gives absolute difference <=p 2^{p-1}t, a constant times U_i. For t>=1, triangle inequality gives |g_i|<=(2^p+1)T_i. Both constants depend only on p. In addition:
- If T_i/U_i is arbitrarily large, t^{p-1}/p is large, hence t→infinity, and g_i/T_i→1 uniformly over the two signs s.
- If U_i/T_i arbitrarily large, t→0, and g_i/V_i→1 uniformly over signs, by differentiability at t=0 of |1-s t|^p, slope -p s.
These statements have no asymptotic assumption on the stock: choose a uniform A so the winner-axis relative error is <1/4 in either case. For every other axis both extremes are <S/A, so |g_j|<=B_p S/A; any competing constant is <S/A. Choose A still larger so their total plus the relative error is <S. If the constant wins, all |g_i|<=B_p S/A and the same conclusion. Thus the sign is exactly determined, not approximated, and zero is impossible in a dominated cell.

For even integer p, this control can also be checked algebraically: the intermediate binomial monomial of degree k (2<=k<=p-1) in (x_i-c_i)^p has magnitude
    I_ik = binom(p,k) p^{-(p-k)/(p-1)}
           T_i^{(k-1)/(p-1)} U_i^{(p-k)/(p-1)}.
This identity is exact; the two powers sum to one. If an extreme is the winner, its own intermediate terms are bounded by a constant times S A^{-1/(p-1)}, while other axes' intermediate terms <=constant S/A. For example A=(8 d p 2^p)^{p-1} suffices in the even-p case, including p=2. The complete actual polynomial is retained in every score and exact restriction; no Taylor truncation is used as a sign test.

If no extreme dominates, some pair e,f from E_ext={0,e_i,p e_i} satisfies the near-tie condition
    1/A <= |c_e/c_f| exp((e-f)·z) <= A, z_i=ln|x_i|.
This is an exact cover of all remaining labels. If p=a/b rational in lowest terms, e-f has rational coordinates of bounded denominator b. On a common-base log stock its values are a fixed offset plus integer multiples of ln L/b. Thus any width 2 ln A near-tie band has at most a constant M_{L,p,d} distinct projected levels, with no restriction on labels per level.

## 3. Sharp free-radius 3D upper for rational p

The dominant cells depend on the sparse extreme palette rather than the full expansions. If the winner is constant, comparison with the others restricts each z_j from above. If the winner is k e_i, k in {1,p}, comparisons along its own axis and against the constant constrain z_i to an interval. Each other j is constrained by
    z_j < min_{l in {1,p} present} ((k/l) z_i + b_{jl}),
where the slopes k/l are fixed and offsets depend on query coefficients. Partition the z_i interval by choices of active minimum (at most two for each j). Each piece is an actual 3D axis-parallel box trace after one fixed linear shear (z_i,z_j-(k/l_j) z_i: j!=i). Only a finite map palette occurs. Every piece accepted by the desired signed threshold is a true range subset by extreme-term dominance. Apply the standard strong 3D box epsilon-net theorem of Aronov–Ezra–Sharir (2010), SIAM J. Comput. DOI 10.1137/090762968, primary PDF https://www.math.tau.ac.il/~michas/epsrect.pdf: O(R log log(4+R)). There is no 4D box lift.

For a pair near-tie level plane, multiply its rational normal by a fixed denominator to primitive integer v. Its nonzero coordinates are one coordinate, or two of opposite signs. On integer exponent coordinates write the lattice slice as q=q0+B t, t in Z^2, with B fixed integer kernel basis. This is elementary: if one coordinate is fixed, choose two free unit vectors; if relation is k q_i-l q_j=h with coprime positive integers k,l, choose basis vector (l,k) in the linked coordinates and the remaining unit vector. Coefficients k,l are bounded in terms of rational p. All actual original coordinates on this plane become
    x_i = a_i X^{u_i} Y^{v_i}, X=L^{t_1},Y=L^{t_2},
with fixed positive or negative a_i per sign stratum/plane, and nonnegative integer exponents of bounded size (one variable per original coordinate with that basis). These are actual physical substitutions retaining all coordinate scale factors.

For any rational p=a/b>1 the **complete actual signed lp threshold** restricted to the plane is a semialgebraic set of uniformly bounded Boolean complexity in X,Y. Indeed introduce variables w_i>=0 with
    w_i^{2b}=(a_i X^{u_i}Y^{v_i}-c_i)^{2a}
(one unique nonnegative w_i equals the pth absolute power), and impose sum w_i <, <=, >, or >= r^p. On positive X,Y all expressions are ordinary polynomials of fixed degree; there are only 3 auxiliary variables. Treat a_i,c_i,r^p as free parameters of the finite formula, and eliminate only the w_i via Tarski–Seidenberg (e.g. Basu–Pollack–Roy, *Algorithms in Real Algebraic Geometry*, Theorem 2.94, primary authors' PDF https://perso.univ-rennes1.fr/marie-francoise.roy/bpr-ed2-posted3.pdf). For each fixed rational p and fixed finite basis support this yields one fixed finite Boolean formula of polynomial signs in X,Y and the parameters; specializing parameter values therefore gives bounded number and degrees of atoms independent of the actual query and stock. This is qualitative QE plus a fixed formula, not an appeal to a complexity bound depending on numeric coefficients.

Use the earlier planar common-base **bounded Boolean semialgebraic** theorem (degree/term phase packet): these actual sign traces have strong nets O_{L,p}(R' log log(4+R')) on each entire plane stock in its positive X,Y variables. Both projected exponents need not have been simple originally, and exact equality cases remain preserved because the existential formula with unique nonnegative w_i is equivalent at every label, not merely a continuous approximation.

For each of the finite pair normal directions partition the whole finite sign-stratum stock into its parallel plane level classes and take the planar nets at common absolute threshold r_* for all classes with size n_i>=r_*. Sum over classes gives O(n/r_* log log(4+n/r_*)). A true signed trace is a union of finitely many true dominant-box pieces and the true restrictions on at most M_{L,p,3} near-tie levels per pair. Thus r_* approximately epsilon n divided by this fixed decomposition constant makes some true piece heavy and pierced. Points on original coordinate planes or axes have lower-dimensional lp restrictions: for rational p the same fixed semialgebraic formula plus planar bounded-Boolean common-base theorem suffices in 2 variables even for exteriors. This proves the 3D free-radius upper in A.

For a **planar lp ball interior alone**, arbitrary planar stocks already have linear nets: these balls are homothets of one fixed convex body, forming a pseudo-disk family, and the primal pseudo-disk O(R) strong epsilon-net theorem applies. For a primary short proof/reference of the primal result see Mustafa–Dutta–Ghosh, *A Simple Proof of Optimal Epsilon Nets*, Combinatorica (2018), DOI 10.1007/s00493-017-3564-5, conclusion on primal pseudo-disks, primary PDF https://lipn.fr/~mustafa/Research/Papers/simpleproofepsnets.pdf; also the earlier Pyrga–Ray theorem cited there. In d=1 the assertion is elementary for intervals. For rational p in fixed d>=4, the same finite-QE family in data and query parameters has bounded VC dimension (finite bounded-degree sign formula; polynomial sign-pattern bound in fixed parameter dimension) and hence O_{d,p}(R log(2+R)) strong nets by Haussler–Welzl. This also serves signed exterior traces. No such claim for irrational p is needed to establish A.

## 4. Fixed radius-band 3D upper for even integer p

Scale all radii in [rho,2rho] to [1,2]. Define directional density as before on every coordinate-support/sign stratum, now for **all separable monomials** 0,k e_i, 1<=k<=p, and interval width 2 ln A(p,3). On a common base M is a fixed constant; for this proof one could more generally assume finite bound M. Divide central/far parts at B=5. A physical lp ball of radius<=2 has each coordinate span <=4. Thus a far same-sign coordinate |x_i|>B can only contribute log values in one width ln((B+4)/B) interval, containing <=M distinct coordinate levels. Each level restriction is a signed (possibly degenerate) 2D lp score; since p is even, it is a polynomial with all monomial exponents along nonnegative coordinate axes. The previous Newton-boundary linear theorem gives O(M r^{-1} n_i) on each plane stock at absolute threshold r. Far exterior labels can be hit by M+1 representatives from distinct levels when available (a closed ball hits at most M), else decompose by the <=M levels. This is the exact far-stock argument of the Euclidean radius-band packet. Zero coordinate strata likewise give 2D separable polynomial signs with linear bounds.

In a central 3D sign stratum all |x_i|<=B. A query that has a label in its closed ball has |c_i|<=B+2 for all i, so the linear extreme magnitudes t_i=p|c_i|^{p-1} have a uniform upper bound and |C|=|sum |c_i|^p-r^p| is bounded. If the ball contains no closed central label, the interior/closed score is empty while exterior is all labels, dealt with by a representative. If |C|<1/2, then sum |c_i|^p>=1/2, and some t_h>=p(1/6)^{(p-1)/p}=:t_min>0. This is the analogue of the Euclidean large-linear-coefficient condition.

For a dominant extreme term e use u=ln(|c_e|/A). Each competitor f imposes (f-e)·z+ln|c_f|<u. The leading powers x_i^p all have coefficient exactly 1, so for a non-leading winner group their comparisons as
    W0(z)=max_{j}(p e_j-e)·z <u.
If the winner's magnitude is bounded away from zero, u lies in a fixed bounded interval, yielding only O(M) fixed masks (W0 values in that interval are among the finite projected levels of p e_j-e). Remaining competitors are at most 3 (constant and/or other linear terms). If the winner is constant but |C|<1/2, or is linear so small that dominance over C forces |C|<1/2, a distinct large linear term t_h>=t_min exists (choose the "small" threshold below t_min/2 and A/(4B)). Joint leading-power comparisons and this competitor reduce via the preceding radius-band packet's exact winner-mask split using
    W0-W1=max_j(p e_j-e_h)·z, W1=(e_h-e)·z,
    W0<u, W1+ln t_h<u.
The bounded interval of ln t_h admits O(M) possible masks; on each mask the joint group becomes a single one-sided threshold on W0 or W1. At most 2 other comparisons remain. If winner is a leading power e=p e_i (coefficient 1), all other leading-power comparisons are fixed, and one more comparison has a bounded offset: the constant if |C|>=1/2, or that large linear term otherwise. It gives O(M) possible fixed masks. At most 3 remaining variable bounds. These are precisely the same finite mask / <=3 one-sided scalar projection cases as Euclidean, with p e_i replacing 2 e_i. Exponent-rank stretch of the scalar functions to three-dimensional halfspaces gives O(M n/r) fixed-mask net cost.

For each near-tie plane full actual F is now polynomial because p is even. In the positive two-axis kernel basis of §3 every original variable depends on only one of X,Y via nonnegative integer powers. Therefore the full score is a **separable polynomial with all exponents along positive coordinate axes**, hence all support points on Newton boundary. The projected difference level density is inherited from the original full separable exponent palette along the plane. The earlier planar Newton-boundary theorem gives a linear O(M n_i/r) strong net for all signed near-plane restrictions, not the loglog Boolean bound. Sum over all disjoint levels for each fixed direction. There are O(M) true near-plane pieces per query, similarly O(M) far strata splits, and a fixed number of dominant split pieces. Take r=ceil(epsilon n/[C(M+1)]), with the trivial entire-stock handling when r=1. This gives O(M^2 R), hence O_{L,p}(R) common-base fixed-band case in 3D. Union over factor-two radius cover K and combine free upper as stated.

For p rational but not even, the exact near-plane radical sign can still be semialgebraic, but the finite-degree Boolean formula obtained through QE is not shown to retain boundary Newton supports. Thus this section's linear upper is not asserted for them. For irrational p the extreme sign lemma is true but gives no finite algebraic cancellation analysis. These are explicit scope boundaries.

## 5. Free-radius 3D lower for every real p>1, physical exact strict signs

Choose one fixed Lambda=L^H>0 sufficiently large, to be specified, and ordinary rank rectangle stock pairs (u,v) with u<=0 (or <=-D for any prescribed D), v arbitrary finite integers. Embed the entire stock in actual positive coordinates
    x=Lambda^u, y=Lambda^{u+v-K}, z=Lambda^{u-v-K},
using one sufficiently large integer K for all queries. Distinct rank pairs remain distinct. Choose M>=8 max{1,p-1}, M>=p, and Lambda>max{8,2M}. For each desired rectangle [a,b] x [c,d] in rank coordinates, set
    c1=M Lambda^b, T=p c1^{p-1},
    C=T Lambda^a/8, U=T Lambda^{K-d}/8, V=T Lambda^{K+c}/8,
    B2=(U/p)^{1/(p-1)}, B3=(V/p)^{1/(p-1)}.
Use physical center (c1,-B2,-B3), radius^p=c1^p+B2^p+B3^p-C>0 (C/c1^p<=p/(8M)<1). The actual complete lp ball score is
    F=C+(|x-c1|^p-c1^p)
       +((y+B2)^p-B2^p)+((z+B3)^p-B3^p).

For every x>=0 convexity gives |x-c1|^p-c1^p>=-T x. The other two terms are nonnegative and at least U y and V z by their convex tangents at zero. If u<a, C/(Tx)=Lambda^{a-u}/8>1; if v<c or v>d then the corresponding Vz/(Tx)=Lambda^{c-v}/8 or Uy/(Tx)=Lambda^{v-d}/8>1. Thus F>0. If u>b then x>=Lambda^{b+1}>2c1, so its own difference is nonnegative and C>0; again F>0.

If inside, x<=c1/M. The exact derivative integral gives
    |x-c1|^p-c1^p <= -T x (1-1/M)^{p-1} <= -(7/8) T x
by the choice of M (Bernoulli for p>=2, monotonic powers for 1<p<2). For y>=0,
    ((B2+y)^p-B2^p)/(Uy) <= (1+y/B2)^{p-1}.
The stock is finite, y,z scale as Lambda^{-K}, while B2,B3 scale as Lambda^{K/(p-1)} uniformly over finite endpoint choices with T_min>0. Choose K once so both corresponding ratios y/B2,z/B3 are small enough that the right side <=2. Then inside F/(Tx)<=-7/8+1/4+1/4+1/8=-1/4. This is a strict true distance comparison, not a polynomial approximation.

The common core follows as in the Euclidean construction. For w within Euclidean distance 1/4 of q0=(0,-1,-1), w_x lies in [-1/4,1/4] and the other coordinates lie in [-5/4,-3/4]. Since c1<=M and C bounded, the x-axis and constant contribution is bounded above by fixed constants depending on p,M. With B2,B3>=5 by sufficiently large K, their axis differences are negative, and for example
    (B2+w_y)^p-B2^p <= - (3/4) p (B2-5/4)^{p-1}
                         <= -(3/8) U
once B2 sufficiently large depending on p; similarly V. With K larger once more, U+V uniformly dominates the preceding bounded terms, so the common fixed Euclidean radius-1/4 ball around q0 lies strictly inside all queries. The stock can simultaneously be made arbitrarily tiny by shifting u negative and increasing K. No common radius is imposed in this lower.

By separate coordinate rank mapping all planar rectangle trace systems are transferred exactly to these actual lp balls on one common-base stock. Invoke Pach–Tardos Theorem 4 (JAMS 2013 DOI 10.1090/S0894-0347-2012-00759-0, primary PDF https://cs.nyu.edu/~pach/publications/EpsilonNetAMS041311.pdf), giving Omega(R log log R) strong lower for rectangles. This proves the 3D lower for every real p>1.

For the exact rational replay only, one can replace the divisor 8 in C,U,V by any fixed D>=8 and choose Lambda>D and Lambda>=2M; all margins remain valid. For even p choose Lambda=B0^{p-1}, D=8^{p-1} so B2=c1 B0^{K-d}/8 and B3=c1 B0^{K+c}/8 are rational. This is allowed by fixing a common-base sublattice. For p=3/2 choose Lambda and M perfect integer squares; c1^p rational, B2=(U/p)^2 and B3=(V/p)^2 rational, C and radius^p rational. True distance signs involving sqrt of rational values are rigorously enclosed by dyadic rational intervals. The analytic proof itself does not require rational centers or radii.

## 6. Full logarithm in fixed radius d>=4, even with a common physical core (all real p>1 lower)

Pach–Tardos Theorem 2 is the fixed **upper** anchored 4D box lower. After increasing coordinate ranks to powers of a fixed Lambda=L^H>8, every such true box trace is a strict positive-coefficient halfspace a·x<1, using a_i=Lambda^{-b_i}/8. Inside sum<=1/2; outside a term>=Lambda/8>1. This is their classical rank stretch (Lemma 2.3). In d>4 append fixed power coordinates and extend normals a by zeros. Original stock may be taken finite, all x_i positive bounded. We now transfer these halfspace signs to actual **unit lp balls** without changing labels, using a fixed global further scaling by a power of L.

For any one fixed nonzero a>=0, put
    K_a=(sum a_i^{p/(p-1)})^{(p-1)/p}>0,
    v_i=(a_i/K_a)^{1/(p-1)} >=0.
Then ||v||_p=1, v_i^{p-1}=a_i/K_a. Scale all physical data x to s x where s=L^{-N}->0; choose actual unit-radius ball center -t v with t=1-s/K_a in (1/2,1) for small s. Its score on that label is
    ||s x + t v||_p^p -1
    =sum_i |v_i+s(x_i-v_i/K_a)|^p - 1.
At s=0 its derivative in s is
    p sum_i v_i^{p-1}(x_i-v_i/K_a) = (p/K_a)(a·x-1).
This uses differentiability of |z|^p at zero for p>1 (derivative zero), so zero coefficients cause no exception. Each target halfspace trace has positive strict margin for every finite label. Hence for all sufficiently small s the sign of the actual unit ball score agrees exactly with the target sign, simultaneously across the whole finite stock and finite set of lower queries. Take a sufficiently small common-base power s; this preserves the permitted coordinate lattice. No query-dependent scaling or approximate incidence is used. The data can be arbitrarily close to origin.

There is one fixed common positive-radius physical core for these unit lp balls. Let q0=(-delta,...,-delta) for a small fixed delta>0 depending only d,p. Since ||v||_p=1, one v_j>=d^{-1/p}; for t>=1/2 choose delta<=d^{-1/p}/4. Then t v_j-delta>=d^{-1/p}/4 and the decrease from (t v_j)^p to (t v_j-delta)^p is at least
    c_{d,p} delta, c_{d,p}=p (d^{-1/p}/4)^{p-1}>0,
by the derivative integral. Every other coordinate can increase its absolute power by at most delta^p (if t v_i>=delta it decreases; otherwise its new absolute value <=delta). Thus
    ||q0+t v||_p^p <= t^p-c_{d,p}delta+(d-1)delta^p
                    <= 1 - c_{d,p}delta/2
for fixed sufficiently small delta because p>1. This slack is uniform over all a and all t in [1/2,1]. By the lp triangle inequality a fixed small lp ball around q0 lies in all actual unit query balls; equivalently it contains a fixed positive-radius ordinary Euclidean ball. This proves the strong Omega(R log R) lower on tiny common-base stocks with fixed unit radius and fixed core, for all real p>1 and d>=4. The matching upper for rational p given in §3 proves the asserted phase.

The replay for even p uses a rational normal ray to certify exact scores, not irrational roots: choose Lambda=B0^{p-1}, write representative a_i proportional to rational alpha_i^{p-1}, and find rational lambda close to the unique positive root H lambda^p+8p s lambda^{p-1}=1, H=sum alpha_i^p, by rational bisection. Use center -lambda alpha and radius exactly 1. Expanding at small s gives the same halfspace margins. Directly verify every strict real score and common core sample afterward. The analytic lower above applies all real p>1 independent of this exact rational control convention.

## 7. Ordinary linear lower with fixed radius

As before, place m common-base points in arbitrarily small positive convex-curve position in a physical coordinate plane, e.g. p_j=(h L^j,h L^{-j},0,...) with h a very small power of L. Each has a supporting functional ell_j pointing outward with ell_j(p_i-p_j)<0 for all i!=j. For fixed p>1 take a unit lp vector v_j realizing the dual norm: ell_j(v_j)=||ell_j||_*. The true unit lp ball centered at p_j+v_j lies entirely in the closed halfspace ell_j(x-p_j)>=0 by the dual norm inequality. Thus all other p_i are strictly outside and p_j on its boundary. Move the center slightly toward p_j by a positive distance along v_j, maintaining all finite other exclusions and obtaining strict inclusion of p_j. Create k distinct labels in each group by replacing its third coordinate by very small distinct powers (in d>=3); choose them small enough uniformly to preserve all strict signs. For d=2 one may simply use m isolated such labels and epsilon=1/m to show linear worst case, or take tiny relative-scale clusters preserving exposed-ball signs within a permitted coordinate chart when available. The lower order Omega(R) for usual asymptotic worst case in d<=2 also follows from disjoint ball intervals on a coordinate line with groups of labels at suitable far slabs/power coordinates. For d=3 bounded-radius tiny-stock exact linear worst order follows directly from the third-coordinate cluster construction. This lower is strict true fixed radius geometry.

## 8. Independent controls

The Python script tests actual even power p=4,6,8 physical 3D lp scores with exact Fraction expansions and direct evaluations, extreme domination versus the sum of all omitted intermediate monomials, fixed-mask compression to <=3 one-sided halfspace tests, and exact complete positive-axis polynomial restriction on actual near-tie planes. It verifies true rectangle-ball lower masks for rational centers of even p=2,4,6,8 and actual p=3/2 balls via rigorous adaptive dyadic intervals for each square root in the exact 3/2-power distance formula. Positive radius and strict common physical core samples are checked independently. Separate 4D unit lp controls for p=2,4,6 use rational ray centers, radius exactly 1, and physically evaluate all anchored-orthant signs with a fixed common sample core.

Primary mathematical inputs are PT true rectangle/upper-orthant lower, AES 3D boxes, 3D halfspace strong linear theorem, planar pseudo-disk and bounded-VC theorem, and basic real closed field quantifier elimination. Replay does not claim to computationally prove these general theorems. The result is about fixed lp norm axis chart and common-base stocks, not arbitrary free stocks, arbitrary rotations of lp norm, or irrational-p upper in 3D.
