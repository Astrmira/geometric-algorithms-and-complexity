# C1: arbitrary fixed tame two-dimensional ball families, including unbounded centers/radii and vanishing radii

This removes the compact positive-radius restriction in 364. Normalize real ball powers in their five-dimensional coefficient space; all limiting planes, zero-radius spheres and constants have the same finite stationary-contact fiber property. The result applies to any fixed definable ball-parameter set of dimension <=2, whether bounded or not, and yields the same fixed-law conclusion. Uniform off-image control now additionally restricts the size of the data coordinates; the weak/population statements then remove that restriction by a tail split.

## 1. Theorem

Let Q be any fixed definable subset of R³×(0,infinity) of dimension <=2, in one fixed o-minimal expansion of the real field. It need not be closed, bounded, or bounded away from r=0. Its physical query family is all actual Euclidean balls B(c,r) with (c,r) in Q.

There exists a fixed **closed definable** Y subset R³ of dimension <=1 (possibly unbounded) such that, for every fixed M,delta>0, arbitrary finite stocks of actual labels with ||p||<=M and dist(p,Y)>=delta have strong net size

    C_{M,delta} R [1 + ln B_{s_{M,delta}}(c_{M,delta} R)]
          = o_{M,delta}(R ln R),                              (1)

where R=N/k. Both data bound and exclusion distance are fixed when using this finite-stock theorem.

For arbitrary actual stocks with empirical mu_N weakly converging to mu, without any a priori bounded support,

    limsup tau_Q(P_N,k_N)/(R_N ln R_N)
           <= mu(Y) - liminf mu_N(Y)                          (2)

along every threshold sequence R_N=N/k_N tending to infinity. Thus for every fixed iid law on R³, almost surely all prefix/threshold sequences have leading coefficient zero. Every fixed population probability law likewise has support-point strong nets o(R ln R). This includes arbitrarily singular or atomic laws. No uniform over changing Q or over changing laws is claimed.

## 2. Physical unit coefficient compactification

For a true ball define its coefficient vector

    w(c,r)=(1, -2c, ||c||²-r²) in R^5,
    q=w/||w|| in S^4,
    phi(p)=(||p||²,p,1).

Then the original exact power is w·phi(p)=||p-c||²-r², and the sign of F_q(p)=q·phi(p) is identical, since normalization is positive. The image A of Q on the unit coefficient sphere is definable and has dimension <=2. Its closure K is compact definable. Write q=(alpha,b,gamma), so F_q(p)=alpha||p||²+b·p+gamma.

All q in K satisfy alpha>=0 and Delta=||b||²-4 alpha gamma>=0. If alpha>0 and Delta>0, this is a genuine positive-radius ball, with

    c=-b/(2 alpha),   r=sqrt(Delta)/(2 alpha).

The two maps between this open unit-coefficient region and the physical center-radius space are inverse smooth definable diffeomorphisms. If alpha>0, Delta=0, the zero set of F_q is a singleton (zero-radius limit). If alpha=0,b!=0, the zero set is an affine plane (halfspace limit). If alpha=0,b=0, then gamma=±1, the function is constant nonzero. No unphysical additional zero set occurs at the limits. The new coefficient chart handles arbitrarily large centers/radii and r->0 without changing the sign of any original real ball.

Take a finite definable C² embedded manifold stratification of K, compatible with A and with the genuine positive-radius region. The subset of K outside this region is contained in K\A, whose dimension is strictly smaller than dim A (o-minimal frontier theorem). Hence every dimension-two stratum of K lies in the actual positive-radius coefficient region; lower-dimensional strata may include all the mentioned limit types. If dim A<=1 the whole theorem is simpler, since the query-side dual interval greedy already gives O(R) for any stock even without compactness, but the argument below includes it.

## 3. Finite stationary-contact fibers at every coefficient limit

For q in K and T a two-plane contained in the tangent space q^perp of the unit coefficient sphere, define its limiting stationary real data contacts by the **exact** conditions

    q·phi(p)=0,
    v·phi(p)=0 for every v in T.                              (3)

For every such (q,T), this set has at most two actual positions p. We prove all cases rather than assuming the sphere statement at its degenerate limits.

**Genuine sphere.** If alpha>0,Delta>0 then on F_q=0 one may replace each polynomial F_v by F_v-(v_alpha/alpha) F_q, which is affine in p. The restriction map from T to affine functions on the sphere is injective: if such a polynomial vanishes identically on the sphere, its affine reduction is zero identically, since a positive-radius sphere affinely spans R³; hence v was a scalar multiple of q, and v in q^perp forces v=0. A basis of T thus gives two independent affine functions on that sphere. Their common zero set is empty or an affine line intersected with the sphere, of size at most two (if the linear normals are proportional and the constants inconsistent, there are no common zeros; proportional whole functions are ruled out).

**Plane limit.** If alpha=0,b!=0, parameterize the actual affine plane F_q=0 by x in R² using an orthonormal basis, with origin the closest point on the plane to the ambient origin. Restriction of F_v takes the form

    a ||x||² + d·x + e.

The kernel of restriction on the ambient coefficient space is exactly span{q}: a polynomial vanishing identically on the plane must have a=0, and then the affine form must be a multiple of its plane equation. Consequently the restriction on T subset q^perp is injective, and its two basis functions are independent radial quadratic/affine polynomials on the plane. If both quadratic coefficients vanish, two independent affine equations have at most one joint solution (or none). Otherwise eliminate the quadratic term to get a nonzero affine function; if constant nonzero there are no solutions, else its zero set is one line. The other polynomial with nonzero quadratic coefficient restricts on that line to a genuine nonzero one-variable degree-two polynomial, since its leading coefficient is a times squared line speed. Hence again at most two real solutions. In particular there is no hidden one-dimensional stationary fiber on any limiting plane.

**Zero-radius and constants.** If alpha>0,Delta=0, F_q=0 is a single point, so the stationary fiber is at most one. If alpha=b=0, F_q=0 is empty. These cases need no regular tangent formula.

Thus the actual stationary positions have uniformly finite fibers in (q,T) for every compact coefficient limit, even though those positions need not be bounded as q approaches a constant.

## 4. Exceptional image and the local off-image theorem

Define the image Y using the construction of 364 on the compact K in its coefficient coordinates. On each dimension-two stratum of K (which is in the genuine positive-radius region), move by the above diffeomorphism to physical (c,r) coordinates. Include the real stationary data images of spacelike PSD-singular contacts and of the null transition points, exactly sets (A),(B) of 364 §2. Their dimension is <=1 by its rank and boundary arguments. Normalizing the physical power multiplies it by a positive smooth function of q. At a stationary boundary contact F=dF=0 the Hessian is merely multiplied by that positive factor; tangent definiteness type and real contact conditions are invariant. Therefore the earlier smooth-stratum classification is applicable without any mismatch of sign or definiteness.

For each dimension-two S in K let Gamma_S be the frontier of its definable tangent graph in K×Gr(2,5). Its dimension is <=1. Every limiting T lies in q^perp, by continuity of tangent planes to the unit sphere. Include all stationary real images (3) over Gamma_S; their dimension is <=1 by the finite-fiber theorem §3. Let Y be the closure in R³ of the finite union of these three types of sets. It is definable, closed and of dimension <=1. It may be unbounded; no compactness of Y is asserted or needed.

At a regular two-dimensional stratum point, use the local geometric proofs of 364 §3 on the genuine-ball side, with actual F signs unchanged. If a smooth point lies in another stratum's closure the frontier condition excludes this in dimension two, as before. Lower-dimensional query strata, including limit parameters not in the original family, are handled by definable dual interval greedy; the sign function F_q(p) is definable throughout coefficient space. Restricting to A or enlarging to that entire local sign family can only make the hitting problem easier or harder respectively, so an upper hitting the larger represented family transfers to all original physical balls. The selected labels remain actual data points, not coefficient points.

At a lower-dimensional anchor q0 in K, treat data bounded by ||p||<=M (enlarge M slightly for any perturbation). Fix delta>0 and take the compact set of p in this data ball with F_{q0}(p)=0 and dist(p,Y)>=delta/2. Over all two-plane limits T incident at q0 the restricted differential d_q F_q(p)|_T is bounded away from zero by compactness: a zero would satisfy (3) over a limiting plane, and therefore place p in Y. The same holds with half the positive lower bound for all p sufficiently near the zero set in power value, still with good separation, by compactness and continuity; if there is no such p the local annular class is empty. Since the powers are linear in q and phi(p) is bounded on the data ball, labels with F_{q0}(p) below a small negative tolerance are universally included for nearby q, and those above positive tolerance universally excluded. Thus exactly the uniform transverse estimate needed in 364 §§5–6 is obtained, using a compact power-zero data set rather than an anchor Euclidean sphere. No actual radius or center is required for q0.

Apply the same finite reference tangent neighborhood projection argument in the ambient R^5 coefficient space. The linear projection onto a two-plane near each limiting tangent is a local C² diffeomorphism on the relevant dimension-two stratum pieces. Definable finite-fiber cell decomposition splits these into finitely many genuine two-dimensional graph sheets, and lower-dimensional remainders. Classify each bounded annular good p by the sign and magnitude of a dominant component on the reference tangent; derivatives of F_q(p)=q·phi(p) on the sheets then have that fixed sign throughout the relevant patch. Vertical cell decomposition and clipping produce the same uniformly definable one-variable threshold functions, with bounded pieces and pair crossings under shifts, as in 364 §6. Lower-dimensional remainders use dual interval greedy. A finite tangent neighborhood cover handles all incident queries because any sequence of their omitted tangents would limit to a covered tangent. Hence the local partial-envelope net upper is valid at every singular/limit parameter, with constants depending on M,delta. We stress that a degenerate limit does not introduce spurious query radius changes: all F signs used for original A are identical to their physical ball powers.

For closed traces at a nonphysical anchor, no global coherent site perturbation is required. In each transverse graph orientation, closed cap membership in the open vertical query interval is y<=g_p(x), or full/empty clipped values, after reflecting as appropriate. Choose finitely many original actual trace representatives for that cell and orientation. Shift every representative's y slightly downward in its own fiber, keeping x fixed and inside the open cell, to turn all included threshold equalities into strict inclusions, preserving all strict excluded inequalities for that representative. Domain membership is unchanged. These are auxiliary planar queries, not new original centers; only their exact original label comparisons are needed. Different orientations need not shift the same physical center consistently because their nets are separately constructed and then unioned by the usual heavy-class split. The tame graph domains and uniform shifted-crossing bounds remain unchanged. Use the ordinary open partial-envelope theorem on these shifted representatives; its selected labels then hit all original representative traces in this class. Singleton base-parameter pieces use their extreme threshold directly, whole/none labels are handled separately, and lower-dimensional query pieces use exact interval endpoints. For open threshold membership use the partial-envelope theorem directly. The regular physical pseudo-disk and causal-flow classes can still use 360/362's actual site perturbations in their genuine local center/radius coordinates. Thus no unjustified uniform physical site perturbation at a point-sphere or constant limit is invoked. Repeated labels are handled either as distinct pieces in the graph theorem or by the earlier local genuine-ball perturbation.

Finally take a finite subcover of compact coefficient K by all these local query neighborhoods, at fixed M,delta. This proves (1). The domain is compact even when the original physical parameter family is not. When Y is empty, read the exclusion as vacuous.

## 5. Weak limits and unbounded data

Apply 363's three-class argument with an additional tail included in the bad stock. For fixed M,delta and 0<eta<1/2 divide the actual labels into
- A0: p in Y (no coordinate bound);
- G: p notin Y, dist(p,Y)>delta and ||p||<=M;
- B: all remaining p notin Y.

The exact Y labels have O(R) strong nets by the definable curve order argument of 363 §2, which never required boundedness of the curve. The good labels have (1). Use the unrestricted actual ball upper for B, at thresholds ceil(eta k),ceil(eta k),ceil((1-2eta)k), respectively. As before the normalized good and on-Y costs vanish. The bad count fraction is bounded by

    mu_N({dist(p,Y)<=delta}) - mu_N(Y) + mu_N({||p||>=M}).

Both the delta-neighborhood of the closed Y and the ambient tail set {||p||>=M} are closed. Therefore the normalized limsup is at most

    [mu({dist(p,Y)<=delta}) - liminf mu_N(Y)
            + mu({||p||>=M})]/(1-2eta).

Let delta decrease to zero, M increase to infinity, and eta decrease to zero. Continuity from above for a finite probability measure gives mu(Y) from the closed neighborhoods even if Y is noncompact, and tail mass tends to zero. This proves (2). If a positive normalized limsup is considered, the trivial N upper first forces k->infinity along its subsequence as in 363; all bounded subratios and empty class nets are already handled there. The coefficient-one bad-class upper is the previously known main 09-switch.tex b=1 profile. No hidden boundedness of the data law is needed. Almost-sure empirical weak convergence and the strong law for the indicator of the fixed closed Y give the iid conclusion on one event for all sequences. The population theorem is the same VC uniform ball sampling transfer from 363 §5.

## 6. Scope

This takes the two-parameter tame-family theorem to arbitrary original physical scales, including sequences escaping to infinity, genuine flat halfspace limits, and shrinking balls. It does not claim that every freely varying finite stock in such a fixed family has a sublog net, since its data can approach Y without being on it or escape every compact data set. In particular the original arbitrary finite-stock C1 and the precision C2 remain open. The hypothesis of a fixed definable query family of dimension <=2 is substantive, not automatic for every physical ball family. The complete physical family in R³ has four degrees of freedom.

The key new geometry beyond 364 is the stationary-fiber theorem on the normalized physical coefficient boundary, notably the two-independent-radial-quadratics argument at an actual affine plane. Native controls independently verify exact true-ball power conversion along the three escaping/degenerating regimes and stationary constraints at representative plane, sphere, point and constant limits.
