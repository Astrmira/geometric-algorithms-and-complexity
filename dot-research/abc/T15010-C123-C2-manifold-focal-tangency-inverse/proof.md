# Focal-tangency inverse for actual hard balls on a C² carrier

This uses the simultaneous local mass-cliff guard 307–308 to recover genuine second-order geometric information. Under a local regular-count premise on a fixed smooth carrier, every missed heavy ball has, at almost all actual hits, first-order normal alignment, vanishing normalized inward power, and a positive-semidefinite SINGULAR limit of its restricted tangent-plane power Hessian. In dimension three on a surface, a bounded-radius limiting sphere must therefore be a genuine signed principal-curvature focal sphere, with its remaining curvature sign constrained. This is a necessary condition for actual hard families, not a statement that such families exist on every smooth surface.

## 1. Deterministic stock regularity and statement

Let M be a fixed compact embedded C² submanifold without boundary of Euclidean R^d, of dimension 1<=s<d. Fix positive constants c_-,c_+,r0. Consider any sequence of N distinct physical labels P_N contained in M, with a scale epsilon_N>0 such that

    c_- N r^s <= |P_N intersect closed B(y,r)| <= c_+ N r^s             (1)

for EVERY y in M and epsilon_N<=r<=r0. We only use such regularity above the sampling scale; no assertion at arbitrarily small radii is made. The corresponding compact interior-patch variant holds if all relevant hit neighborhoods lie in charts where the same uniform graph and count conditions apply. A manifold boundary is not silently included.

Let k=k_N, m=m_N, p=p_N be sequences with 2<=m<=k<=N, 0<p<=1 and

    m/k -> 0,        p m -> infinity,       m/(N epsilon_N^s) -> infinity. (2)

Take the SAME combined guard S_N of size O_d(pN) from 308. (Its local-count inequality uses 307 and its actual inner-radius tail uses T12825, both with full simultaneous quantifiers.) Consider ANY actual ordinary open/closed ball or halfspace Q missed by S_N and having H=Q intersect P_N with |H|>=k.

For each x in H let rho=rho_m^H(x) be the distance to the m-th nearest actual label among H, including x and counting ties. We will show that all but an o(1) fraction of H, uniformly over all these missed queries, satisfy the following conclusions as N tends to infinity.

For a ball Q=B(c,r), r>0, put w=c-x, A=1+|w|, F(z)=|z-c|²-r², and use the actual tangent space T_x M with its Euclidean inner product and the vector-valued second fundamental form II_x. Define

    a_x = F(x)/(A rho²),
    b_x = -2 Pi_{T_x}w/(A rho),
    J_x = [I - w dot II_x]/A,                                        (3)

where the bilinear form w dot II_x has matrix entries w dot II_x(e_i,e_j) in an orthonormal tangent basis. The matrix J_x is symmetric. Then uniformly at these retained hits:

    a_x -> 0 (from nonpositive values),
    |b_x| -> 0,
    dist(J_x, {positive-semidefinite singular symmetric forms}) -> 0. (4)

Equivalently the smallest eigenvalue of J_x tends to zero, all eigenvalues are bounded, and no negative eigenvalue bounded away from zero survives. Each unit limiting tangent direction of an actual m-th-distance hit belongs to the kernel of every corresponding convergent limit J of J_x. These are statements about actual point geometry, not estimates inferred from a guessed population of a query's hits.

In particular the physical inward depth t_Q(x)=r-|x-c| and tangent projection of the inward unit normal n=(c-x)/|c-x| satisfy

    t_Q(x) = o((1+1/r) rho²),
    |Pi_{T_x} n| = o((1+1/r) rho).                                   (5)

At these retained hits r cannot tend to zero. For a halfspace written F(z)=n_out dot z-a<=0 (or strict), with unit outward normal n_out and F(x)<=0, replace (3) by

    a_x=F(x)/rho², b_x=Pi_{T_x}n_out/rho,
    J_x=(n_out dot II_x)/2.                                          (6)

The same conclusions (4) and the same kernel-direction assertion hold. Its inward depth is o(rho²) and its normal's tangent projection is o(rho). These halfspace assertions are included because the 308 guard controls both classes simultaneously.

The fixed smooth geometry and regular counting are essential hypotheses here. The result is not an unrestricted C1, C2 or C3 closure.

## 2. Uniformly localized m-th-hit neighborhoods for most hits

Choose a positive sequence delta_N decreasing to zero sufficiently slowly that (m/k) delta_N^(-d) tends to zero; for example delta_N=(m/k)^(1/(2d)). For a particular hit set H of positive diameter D, use any one hit as origin. The entire H lies in the physical ball of radius D. Cover this ball by O_d(delta_N^(-d)) half-open cubes of diameter at most delta_N D. Discard hits in any cube containing fewer than m hit labels. At most O_d(m delta_N^(-d))=o(k)<=o(|H|) hits are discarded, regardless of the distribution of query hits. Each remaining hit belongs to a cube with at least m hits, so

    rho <= delta_N D.                                                (7)

Also rho>0 because P_N has distinct positions and m>=2. Since D<=diam(M), these rho tend to zero uniformly. For balls D<=2r, hence rho/r<=2 delta_N tends to zero, EVEN IF the query radius tends to zero or infinity. These are the retained hits to which all subsequent arguments refer.

For large N every such rho is <=r0. It cannot be below epsilon_N, because then the closed epsilon_N-neighborhood of x would contain at least m stock labels but (1) would bound that number by c_+ N epsilon_N^s, contradicting (2). Thus we may use the upper count in (1) at radius rho to get

    m <= c_+ N rho^s,
    rho/epsilon_N >= [m/(c_+ N epsilon_N^s)]^(1/s) -> infinity,
    p N rho^s >= p m/c_+ -> infinity.                                (8)

All three bounds are uniform over the retained hits and actual missed queries.

Use also the actual inward-radius estimate of 308 section 3 at rank m. Since p m tends to infinity, at every actual hit x, t_Q(x)<= (1+o(1))rho (the bound is immediate at a closed-boundary hit with zero depth). For a retained hit in a ball this and (7) imply

    |w|/r = 1 - t_Q(x)/r -> 1                                         (9)

uniformly. In particular w is nonzero eventually, so the normal n in (5) is well-defined. Notice that this conclusion is not based on an assumed query radius lower bound or on hit mass being approximately uniform in H.

## 3. A fixed chart patch of inside labels is impossible at this local scale

Compact embedded C² regularity gives uniformly sized graph charts over each tangent space. More precisely there is a fixed r_g>0 such that for each x in M the part of M in a sufficiently small fixed physical neighborhood of x is represented by

    X_x(u)=x+u+g_x(u),   u in T_x M,
    g_x(u) in (T_x M)^perp,
    g_x(0)=0, D g_x(0)=0,
    g_x(u)= (1/2) II_x(u,u) + o(|u|²),                                (10)

with the remainder uniform in x and in directions as |u| tends to zero. We use (10) on arbitrary fixed bounded multiples of rho, available by (7). This follows from the local inverse-function graph representation at every point and a finite cover of the compact embedded manifold by smaller chart subpatches, on which tangent projections are uniformly invertible close to their centers and second derivatives are uniformly continuous. Compact embeddedness also excludes another sheet of M in the chosen uniform local neighborhoods: use smaller chart neighborhoods and the positive distance from their compact subpatches to the complement of a larger chart. Orthogonal tangent projection sends X_x(u)-x exactly to u. The norm of II_x is uniformly bounded.

Here is a consequence of the actual local mass-cliff guard. At any retained hit x, for any fixed constants M0,a0>0, it is IMPOSSIBLE (for all sufficiently large N uniformly) that a physical ball of radius a0 rho centered at some y in M with |y-x|<=M0 rho has its entire intersection with M contained in Q. We need not have the entire physical ball contained in Q: its actual stock labels lie on M. Indeed the lower count in (1) at center y is at least c_- N(a0 rho)^s by (8), and these labels all occur in Q intersect closed B(x,(M0+a0)rho). By the metric-neighborhood inequality (1) of 308, their number is at most

    C p^(-1)[1+ln(1+p |P_N intersect closed B(x,C'(M0+a0)rho)|)].
   
The upper count in (1) of this packet at center x bounds the stock mass here by C_1 N rho^s for large N. Multiplication by p gives an impossible inequality

    c_- a0^s z <= C[1+ln(1+C_1 z)],       z=pN rho^s -> infinity.      (11)

This uses no lower bound on the empirical mass fraction of H near x: the actual inside patch would itself force that mass. It is also valid for the open convention, since the forbidden patches below have strictly negative power.

A fixed-radius patch in scaled tangent coordinates corresponds to such a physical stock-label patch. Precisely, suppose a power sign is negative on all X_x(rho v) with |v-v_0|<=a0, where |v_0|<=M0. Set y=X_x(rho v_0). The graph estimate gives |y-x|<=C M0 rho. All actual points of M within distance (a0/2)rho of y lie on the same local chart for sufficiently small rho, and their orthogonal tangent coordinates differ from rho v_0 by at most (a0/2)rho. Hence they satisfy that strict negative power. Equation (11) rules out such a fixed patch. This is the bridge from local geometric sign to the actual finite stock, not an assumption that tangent-plane points are themselves labels.

## 4. Restrict the genuine power at the m-th-hit scale

For balls, use the exact square-norm power, not the distance-to-tangent-plane proxy. In an orthonormal basis of T_x M, put u=rho v and substitute (10):

    F(X_x(rho v))
      = F(x)-2 w dot(rho v+g_x(rho v))
                + rho² |v|² + |g_x(rho v)|².

The cross term u dot g vanishes exactly because g is normal to T_x M. Dividing by A rho² gives

    F(X_x(rho v))/(A rho²)
       = a_x + b_x dot v + v^T J_x v + e_x(v),                       (12)

where a_x,b_x,J_x are exactly (3), and e_x(v) tends uniformly to zero on every fixed bounded v-region across all retained hits and queries. Indeed the second-order normal remainder is multiplied by |w|/A<=1 and the squared graph-height term is O(rho²)/A. The matrices J_x are uniformly bounded by the curvature bound and 1/A<=1. The coefficient a_x is nonpositive even with strict trace semantics.

For halfspaces the same graph substitution, divided by rho², yields (12) with the coefficients (6) and uniform o(1) error. Again a_x<=0 and J_x are uniformly bounded. We treat both using the same argument.

First b_x are uniformly bounded. If not, choose a sequence of retained hits with |b_x| tending to infinity and let v_x=-b_x/|b_x| in their chosen orthonormal tangent coordinates. On |v-v_x|<=1/4 the linear term is <=-3|b_x|/4, while a_x<=0, J_x are uniformly bounded, and the remainder is o(1). Thus all this fixed-radius scaled chart patch satisfies strictly negative power for large N. Section 3 rules it out. Having bounded b_x, if a_x tends to minus infinity likewise the fixed patch |v|<=1/4 has strictly negative power, impossible. Therefore a_x are bounded below as well.

Take any subsequence of retained hits from arbitrary varying queries; by further subsequence in their orthonormal tangent coordinate bases the bounded coefficients have a limit a,b,J. We do not require the tangent bases themselves to have been chosen by a global chart. Uniform convergence in (12) on fixed bounded regions implies

    f(v)=a+b dot v+v^T J v >=0                                       (13)

on, for instance, the open disk |v|<2. Otherwise a strict negative value lies in a small fixed-radius patch of strict negativity, whose actual-power versions for large N contradict section 3. Because a<=0, (13) at zero gives a=0. If b!=0 then v=-t b/|b| for sufficiently small positive t gives a negative linear term dominating the quadratic term, contrary to (13); so b=0. Finally J must be positive semidefinite, since any negative direction gives strict negativity arbitrarily close to zero.

It remains crucial to show singularity of J, rather than just semidefiniteness. By definition of the m-th-hit radius rho there exists an ACTUAL hit y at physical distance exactly rho from x (with ties allowed). It lies in the same local graph chart by (7). Write y=X_x(rho v_x^*). Orthogonal decomposition in (10) and its O(rho²) height imply

    |v_x^*|² + |g_x(rho v_x^*)|²/rho² = 1,
    |v_x^*| -> 1.

Pass to a further subsequence with v_x^* converging to a unit v_*. The actual hit y satisfies F(y)<=0, so the uniform expansion (12) and a=b=0 give

    v_*^T J v_* <=0.

Since J is positive semidefinite this value is zero and J v_*=0. Thus J is singular; the same argument applies to any choice of m-th-distance hit direction that converges along a corresponding subsequence.

Every possible coefficient limit has now been shown to have a=b=0 and J positive-semidefinite singular. Compactness of the bounded coefficient arrays proves the UNIFORM conclusions (4) over all retained hits and missed queries: any failure would supply a subsequence of arrays with a contrary convergent limit. This compactness argument does not require prior convergence of the actual sphere centers, radii, or tangent charts, nor any finite-order nondegeneracy of M.

The depth and normal statements follow directly: -F(x)=t_Q(x)(r+|w|) for balls and -F(x)=t_Q(x) for halfspaces. For balls, (3), (4) and (9) imply (5). Formula (6) gives the halfspace version.

Finally if a subsequence of actual query balls has r tending to zero, then |w|<=r tends to zero for every hit. The curvature bound gives J_x tending to the identity, contradicting (4) and the existence of a retained hit. Thus vanishing query radii are excluded by the actual second-order mechanism, rather than assumed away.

## 5. Focal geometry for two-dimensional carriers in R³

For a C² surface M and a sequence of retained hits, consider bounded actual query radii. Taking a subsequence gives x -> x_* in M and r -> r_* finite. The preceding exclusion yields r_*>0. The actual centers c=x+w are then bounded; take c -> c_*. Equations (4),(5),(9) give

    |c_*-x_*|=r_*,
    c_*-x_* = a_* nu(x_*),      a_*=+r_* or -r_*,

where nu is either continuous choice of unit normal in a local chart. Let S_x denote the symmetric shape form nu(x) dot II_x as defined by vector-valued graph expansion (10); its eigenvalues are the signed principal curvatures kappa_1,kappa_2 in this convention. By continuity of the C² charts and (4), the actual limiting form

    I - a_* S_{x_*}

is positive semidefinite and singular (we multiplied by the positive scalar 1+r_*). Hence some index i satisfies a_* kappa_i(x_*)=1 and the other index j satisfies 1-a_* kappa_j(x_*)>=0. This is a genuine signed principal-curvature focal center c_*=x_*+nu/kappa_i, with the appropriate one-sided second-order contact restriction. It neither identifies which particular global component of a focal surface is realized, nor asserts that its occurrence alone is sufficient for hardness.

If the actual radius tends to infinity, use a subsequential limit of the unit inward normals w/|w|, which is a unit normal to M at x_* by (5). The matrices (3) then converge to minus that normal dotted with II_{x_*}, which must again be positive semidefinite singular. Thus at least one principal curvature at x_* is zero. In particular, on a compact surface whose shape form is nonsingular everywhere, this infinite-radius possibility is ruled out. The halfspace version similarly requires its outward normal to be a surface normal and its signed second fundamental form to be positive semidefinite singular.

When the bounded-radius focal point is nonumbilic, J has rank one. For every actual query hit y in a fixed multiple of the local m-th-hit radius of x, its scaled tangent coordinate v obeys actual power <=0. Formula (12) and the convergent coefficients then imply that v approaches the kernel line of J uniformly at such bounded scales: if the other eigenvalue is lambda_+>0, then in the limiting positive-eigenvalue direction squared coordinate is at most o(1)/lambda_+. Thus these local hit portions have vanishing relative transverse width around the principal kernel line. This is a local necessary direction of concentration associated with actual focal geometry, not an assertion that a whole missed query follows one global curvature line.

## 6. Full-log hardness and iid regular laws

If a sequence of actual k-heavy ball families has tau>=c R ln R, R=N/k tending to infinity, choose p=ell ln R/k with sufficiently small fixed ell>0 so that the combined guard of 308 costs <=c R ln R/4 and p<=1. Then the residual family of queries missed by this guard still has hitting number at least 3c R ln R/4, by the same union-of-nets argument as 307. Take m=ceil(k/(ln R)^a), any fixed 0<a<1. This has m/k tending to zero and p m tending to infinity. When in addition m/(N epsilon_N^s) tends to infinity, ALL remaining queries simultaneously have the second-order focal necessity on all but o(1) of their actual hits, as proved above. The remaining family can also be intersected with the own-boundary carrier conditions of 305/306 at their stated guard costs if desired; none of those further guards is needed for (4).

For a fixed iid law on compact boundaryless embedded C² M with density bounded above and below by positive constants relative to s-dimensional volume, the deterministic regularity premise (1) holds almost surely for all sufficiently large integer sample prefixes with

    epsilon_N = (A log(2+N)/N)^(1/s)

for a sufficiently large law-dependent constant A, and suitable c_-,c_+,r0. For completeness, compact smooth charts give uniform population mass Theta(r^s) in small balls centered on M. At each dyadic scale r_j=2^(-j) r_0 down to the first scale just below epsilon_N, choose a maximal r_j/64-separated net of M. The disjoint small centered balls and the uniform lower mass imply its cardinality O(r_j^(-s)); maximality gives coverage. For dyadic r_j in this range every count in each centered ball of radii r_j/4 and 2r_j has binomial mean Theta(N r_j^s). Choose r0 small enough for the population mass bounds on the doubled ball. Given arbitrary center y in M and r in [r_j/2,r_j], choose a net center within r_j/64 and sandwich the closed r-ball between the corresponding r_j/4 and 2r_j closed balls. Binomial Chernoff bounds on these finite centered balls yield upper/lower empirical counts within fixed constant factors with failure at most exp(-c' N r_j^s) per centered ball. The number of centers over all such scales is O(N log(2+N)) (in fact smaller), and the smallest N r_j^s is at least a large constant times log(2+N). Choosing A sufficiently large makes the failure probability O(N^(-3)), summable. The Borel–Cantelli lemma proves the claimed simultaneous regularity for all sufficiently large sample prefixes (no independence between different prefixes is required). The iid density makes samples distinct almost surely.

In particular for any polynomial threshold window k>=N^b with fixed b>0 and R tending to infinity, m above satisfies m>>log N. Conditions (2) hold on these almost-sure regular prefixes for every sequence of such k with R tending to infinity (guards may be chosen separately at each k). In a two-sided polynomial window, e.g. N^b<=k<=N^(1-b), the scale estimates are uniform throughout the window. Thus if a family carrying the full logarithmic lower order existed on this smooth sampling regime, after a small guard its entire residual hard family would have the actual focal constraints on almost every hit. This necessity does not assert existence or resolve the arbitrary fixed C² law case at critical k comparable to log N. The sampling-scale restriction is explicit; earlier fixed analytic surface theorems can address other regimes by different mechanisms.

## 7. Independent controls and scope

The independent exact rational controls use actual graphs over tangent planes, including paraboloid nonfocal, focal, indefinite and parabolic examples, true spheres with finite and growing radii, exact square powers, true comparison distances and halfspace signs. They check the restricted quadratic expansion, transverse-sign patches, PSD kernel rank-direction concentration in actual focal perturbations and the vanishing-radius obstruction. These controls illustrate the analytic limiting argument; they do not assert the example banks are actual full-log-hard families.

The new structural contribution is the combination of true finite local rank scale, uniform actual-stock mass-cliff violation of any negative chart patch, and the existence of a real m-th-distance hit, which forces the limiting tangent Hessian to be SINGULAR as well as positive semidefinite. No claim of external open-problem resolution or literature priority is made.
