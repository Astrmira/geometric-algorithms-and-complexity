# Sharp endpoint-density crossover in the true physical three-pencil transport

## 1. Result

Take the already constructed real C∞ strictly positively curved oval with exactly three hyperbola pencils (the preceding c4_physical_three_asymptote_interior_final packet). Its full physical continuous weak-pressure LP (T10435) has optimum T, with unique optimizer on the regular SPD interior curve I_12=I_23 and exact index identity I_13=I_12+I_23. Its scalar targets are r,r, and r(s/2)/2, with r(s) proportional to (ell−|s|)_+^(1/5).

Define for this actual fixed-oval LP, for each 1≤p≤∞,

    F_p(δ) = inf { ||dν/d(area_Q)||_p :
                  feasible AC physical shape measure ν,
                  total mass ≤ T+δ }.

The shape-area measure is any fixed Euclidean area on the trace-one SPD plane; equivalent smooth positive coordinate densities on the compact interior chart give equivalent estimates. Then as δ↓0,

    1≤p<7:   F_p(δ) ≍ δ^{−(1−1/p)/2},
    p=7:     F_7(δ) ≍ δ^(−3/7) [log(1/δ)]^(1/7),
    7<p≤∞:   F_p(δ) ≍ δ^{−(2/3−5/(3p))}.                 (1)

In particular F_∞(δ) has the exact exponent 2/3, strictly greater than the exponent 1/2 for the smooth compact scalar targets of the separate abstract nonlinear-interior example. The critical p=7 has a genuine logarithmic loss. This sharpens the lower-only near-optimal density estimate in the previous physical three-asymptote packet. All optimizers and near-optimal supplies refer to the established genuine full weak-pressure LP with all continuous shape weights and actual all-outsider compatibility, not an independent uncolored replacement of more complicated marked capacities.

The underlying theorem is more general for the two-coordinate transport with scalar maps X,Y,S=(X+Y)/2 and the common probability density

    r(x)=c_beta min(x,1−x)^beta,  0≤x≤1,  0<beta<1.

The allowed coordinate domain contains a fixed open neighborhood of [0,1]², and is bounded (for the lower it suffices to trim to this square). The optimum is one and the diagonal law is unique as in the preceding physical variance argument. For beta<1/3 put p_*=(3−beta)/(1−3beta). The sharp near-optimal AC spectrum for mass ≤1+δ is

    1≤p<p_*: δ^{−(1−1/p)/2},
    p=p_*:   δ^{−(1−1/p)/2} [log(1/δ)]^(1/p),
    p>p_*:   δ^{−(1−beta−2/p)/(1+beta)}.

For beta≥1/3 there is no finite-p endpoint crossover; every p including infinity has the first exponent and no log. This generalization is a local index-transport result; the actual constructed physical oval corresponds specifically to beta=1/5. The point of the physical example is that the singular Hölder endpoints are not a free modeling artifact: they come from the actual convolution-and-fifth-root guard pressure of flat positive log-node densities.

## 2. Exact reduction on the actual regular compatibility chart

Use the previous physical construction with ell sufficiently small that the rectangle |I_12|,|I_23|≤ell and a fixed open neighborhood of its closure lie in the regular compatible chart K of trace-one SPD shapes. This is possible with the same construction: K is fixed as a small neighborhood of Q_0 before taking ell smaller. On this chart the inverse shape map from indices is smooth with nonsingular Jacobian, and **every metric in K is weak-compatible with every origin of each respective group at its own scalar index**, as proved by the uniform full-oval contact construction.

Normalize total pressure T to one by dividing all measures by T, and make the affine coordinate change

    X=(I_12/ell+1)/2,   Y=(I_23/ell+1)/2,
    S=(I_13/(2 ell)+1)/2=(X+Y)/2.

Every necessary scalar pressure is precisely the same density r above with beta=1/5. Shape-area and index-area norms on the compact chart and a small buffer are equivalent, and δ/T in place of δ does not change the powers or the log.

Every feasible physical weak-pressure measure necessarily has each of these three marginals dominating r, by the scalar-index test weights in the previous proof. Conversely, **on K** every positive measure with these three scalar dominations is feasible for the *full weighted* local pressure LP. To see this, fix any nonnegative continuous shape weight ψ and one group g. A local scalar interval optimum can use any one shape in the K fiber of its scalar index s, because all origins of that group are compatible there. Its weighted pressure is therefore at most r(s) ψ(x) for every x in that fiber. Disintegrate a candidate supply μ supported in K over its g-index with projection μ_g and conditional means barψ(s). At almost every relevant s, averaging the preceding pointwise bound gives P_(g,s)(ψ)≤r(s)barψ(s). Since μ_g≥r(s) ds, integrating yields

    ∫ P_(g,s)(ψ) ds ≤∫barψ(s) dμ_g(s)=∫ψ dμ.

The disintegration is needed only almost everywhere on the pressure support, and that support is absolutely continuous with respect to μ_g by domination. Thus all the required continuous weighted inequalities hold, not only scalar test inequalities. The physical feasibility of the constructive upper below follows from this exact observation.

For the lower we need not suppose an arbitrary feasible measure is supported on K. Its marginals still dominate r. For total mass≤1+δ, restrict the finite coordinate indices to [0,1]² (equivalently the above small rectangle). Writing the original normalized mass as 1+e with 0≤e≤δ, at most 2e mass is removed because each of the first two target measures has all of its unit mass in [0,1]. Every remaining graph lift is the unique ordinary SPD matrix in the coordinate chart by the inverse directional-form identity; in particular S=(X+Y)/2 holds there. Denote this restricted measure by μ'. Its mass is at least 1−δ. Each of its three scalar projections differs from the target probability r(x) dx in total variation by at most 3δ (original excess ≤δ plus deleted mass ≤2δ). All three variables now lie in [0,1].

## 3. Multiscale lower via localized Jensen defects

Write beta as in the theorem and put gamma=(1−beta)/2. For 0<t≤1/2 consider the convex function

    phi_t(x) = (t−x)_+²,     0≤x≤1.

It satisfies 0≤phi_t≤t². The pairwise Jensen defect

    ∫ [ (phi_t(X)+phi_t(Y))/2 − phi_t(S) ] dμ'

is nonnegative since S=(X+Y)/2 exactly. Because the three projected measures each differ from r dx by at most 3δ in total variation, their identical target contributions cancel and this defect is at most 6δ t². On X,Y≤t it equals (X−Y)²/4 pointwise. Consequently

    ∫_{X,Y≤t} (X−Y)² dμ' ≤ 24 δ t².                     (2)

This is stronger than only the global second-moment bound for interior concentration. The small endpoint factor t² is legitimate because we first removed the ≤2δ exterior mass; a convex test on a larger untrimmed domain would generally have a larger bound.

The target mass of S in [t/4,t/2] is at least c t^(beta+1). Hence whenever t≥K δ^(1/(beta+1)) for a sufficiently large fixed K, μ' has at least c' t^(beta+1) mass on that annulus. There X,Y≥0 and X+Y≤t, so (2) applies. By Markov, choosing a sufficiently large fixed C we may keep at least c'' t^(beta+1) of that mass in

    t/4≤S≤t/2,   |X−Y|≤ C sqrt(δ) t^gamma.                (3)

Indeed the mass with larger difference is at most 24δt²/(C²δ t^(2gamma)) = 24 C^(−2) t^(beta+1). The index-area of (3) is at most C' sqrt(δ) t^(1+gamma): in coordinates (S,D=X−Y), (X,Y)=(S+D/2,S−D/2) has absolute Jacobian one.

Let g be the index-area density of the restricted AC measure. For finite p≥1, Hölder on (3) gives

    ∫_(3) g^p ≥ c_p δ^{−(p−1)/2}
                    t^[ beta p−gamma(p−1)+1 ]
              = c_p δ^{−(p−1)/2} t^a(p),

where

    a(p) = [(3 beta−1)p+(3−beta)]/2.                      (4)

Use dyadic t from a fixed small positive constant down to the least scale ≥K δ^(1/(beta+1)). The corresponding S-annuli are disjoint except endpoints (irrelevant for AC). If a(p)>0, summing gives the first power δ^{−(1−1/p)/2}. If a(p)=0, there are Θ(log(1/δ)) equal-order contributions, giving the extra [log(1/δ)]^(1/p). If a(p)<0, the last scale is comparable to δ^(1/(beta+1)), giving the exponent

    (1−1/p)/2 − a(p)/(p(1+beta))
      = (1−beta−2/p)/(1+beta).

For p=∞ use mass/area in (3): it is at least c δ^(−1/2)t^(beta−gamma). If beta<1/3 the last scale gives δ^{−(1−beta)/(1+beta)}, and otherwise a fixed t gives δ^−1/2. This proves the entire lower spectrum. It is a simultaneous multiscale estimate, not the maximum of just two one-scale inequalities; in particular that would miss the critical logarithm.

## 4. Adaptive symmetric regularization: cutting the correct endpoint scale

We construct feasible AC measures with matching cost/exponent. Put ε>0 small and

    t_0=A ε^(2/(1+beta)),    gamma=(1−beta)/2,

where A is a sufficiently large fixed constant. The mass of r below 2t_0 and above 1−2t_0 is O(t_0^(1+beta))=O(ε²). Choose three smooth nonnegative partition factors on the closed interval [0,1], χ_L,χ_R,χ_C summing to one, with χ_L vanishing for x≥1/4 and identically one near zero, χ_R reflected, and χ_C supported away from both endpoints. The left density is c_beta x^beta χ_L(x), the right is its reflection, while the central density is continuous and piecewise smooth with just a derivative discontinuity at x=1/2. Its weak second derivative is a finite signed measure.

Take a smooth cutoff χ(v) equal to zero for v≤1 and one for v≥2, with values in [0,1]. Replace the left density by

    rho_e(x)=c_beta x^beta χ_L(x) χ(x/t_0),                (5)

and similarly at the right endpoint. This discards a total mass O(ε²), leaving the central component unchanged. Near the left use adaptive bandwidth a(x)=x^gamma. The reason for this specific power is the exact endpoint identity

    a(x)² c_beta x^beta = c_beta x,                      (6)

which eliminates the otherwise logarithmically divergent second-order regularization error. The right component uses a(x)=(1−x)^gamma; the central component uses bandwidth one.

Choose independent noises Z_1,Z_2 with an even smooth probability density k supported in [−1,1]. Conditional on the left latent parameter u from (5) place the actual index pair at

    X=u+ε a(u) Z_1,    Y=u+ε a(u) Z_2.

Then S=u+ε a(u)(Z_1+Z_2)/2 exactly. The two coordinate noises and the sum noise are all symmetric with support [−1,1]. Use the reflected operation for the right component and the constant-width version in the central component. For A chosen large enough and ε small, on x≥t_0/2 in the left support neighborhood,

    ε a(x)/x = ε x^(gamma−1) ≤ 1/4,  and  ε|a'(x)|≤1/4,

because ε t_0^(gamma−1)=A^(gamma−1) and gamma<1. Thus the scalar perturbation maps preserve the positive side, are uniformly monotone there, and the generated coordinates are within [0,1] (central support is bounded away from endpoints). The total two-dimensional measure has mass one minus O(ε²). We prove next that each marginal still differs from the target by only O(ε²) in total variation.

## 5. Exact quadratic L1 error for the variable-width scalar pushforwards

We supply the analytic regularization estimate so the cost claimed below is not inferred from a constant-bandwidth heuristic; constant bandwidth would incur a larger endpoint deficit for this r.

Focus on the left component (5). For |ξ|≤ε let F_ξ(x)=x+ξ a(x), and let h_ξ be the actual scalar density of (F_ξ)#(rho_e(x) dx). On a fixed neighborhood of its support (with left bound t_0/2) F'_ξ is bounded above and away from zero by the inequalities just proved. The densities are smooth with compact support for fixed ε, and depend smoothly on ξ; the underlying cutoff is flat at its support endpoints. For an integer k, differentiating against smooth test functions gives the distribution identity

    ∂_ξ^k h_ξ = (−1)^k ∂_y^k [ (F_ξ)#(a^k rho_e dx) ].   (7)

Both sides are actual smooth densities/derivatives here, so the identity is classical on the image and extends by zero. One can justify this also by the smooth inverse formula on the compact support neighborhoods.

At ξ=0, (7) for k=2 and identity (6) imply

    || ∂_ξ² h_0 ||_1 = || (a² rho_e)'' ||_1 ≤ C,          (8)

uniformly in ε. Indeed a² rho_e=c_beta x χ_L(x) χ(x/t_0). Away from the transition t_0≤x≤2t_0 its nonzero second derivatives are uniformly bounded on the fixed outer cutoff. Within the inner transition, differentiating xχ(x/t_0) twice gives 2χ'/t_0+xχ''/t_0²=O(1/t_0), integrated over length t_0, hence O(1).

For the fourth derivative in (7) at any |ξ|≤ε, put

    w(x)=a(x)^4 rho_e(x)
        =c_beta x^(2−beta) χ_L(x) χ(x/t_0).

For 0≤j≤4, on its support and derivative support,

    |w^(j)(x)| ≤ C_j x^(2−beta−j),

since derivatives of the inner cutoff occur only when x is comparable to t_0, and those of the outer cutoff away from zero. Also for j≥1 up to the needed finite degree,

    |∂_x^j F'_ξ(x)| ≤ C_j ε x^(gamma−j−1) ≤ C'_j x^(−j).

It follows by differentiating the reciprocal of the bounded positive F'_ξ that |∂_x^j(1/F'_ξ)|≤C_j x^(−j). The pushforward density in (7) is w(x)/F'_ξ(x) at y=F_ξ(x). The y-derivative operator is (1/F'_ξ)∂_x. Applying it four times, the product derivative estimates bound every term by C x^(2−beta−4)=C x^(−2−beta). The change of variable dy=F'_ξ dx has bounded factors. Thus

    sup_|ξ|≤ε || ∂_ξ⁴ h_ξ ||_1
         ≤ C ∫_(t_0/2)^(1/3) x^(−2−beta) dx
         ≤ C' t_0^(−1−beta)
         = O(ε^(−2)).                                   (9)

Smooth compact cutoffs ensure there are no omitted distribution terms at the support boundaries.

Use Taylor through order three in ξ as an L1-valued function. The integral remainder is bounded by C |ξ|⁴ ε^(−2) by (9). For any of the three symmetric noises above, set ξ=ε Z with |Z|≤1. Its first and third moments vanish. Averaging the expansion and using (8),(9) gives

    || E h_(ε Z) − h_0 ||_1 ≤ C ε².

The right endpoint is obtained by reflection, with identical proof. For the central component the perturbation is ordinary translation of a function whose distributional second derivative is a finite signed measure. For such a function the centered difference f(x+h)+f(x−h)−2 f(x) is its second derivative convolved with the nonnegative tent kernel of total mass h², in the sense of distributions, and has L1 norm at most h² times the derivative's total variation. Averaging any symmetric noise of size≤ε therefore costs O(ε²) in L1 as well, including the central cusp of r. Adding the discarded O(ε²) tail mass proves that each of the actual (X,Y,S) marginals of the constructed joint measure differs in total variation from its full target r(x) dx by O(ε²).

The cancellation (6) is essential: a generic endpoint bandwidth exponent greater than gamma could regularize but impose a larger density norm; using gamma without the exact second-order calculation would produce an unjustified logarithm in the mass budget.

## 6. Joint density size and exact positive repairs in the physical chart

For the left component the two-dimensional density at (x,y) is

    g_e(x,y)= ∫ rho_e(u) [ε a(u)]^(−2)
                      k((x−u)/(ε a(u))) k((y−u)/(ε a(u))) du.

Where nonzero, u and x are comparable and x≥c t_0; this follows from ε a(u)≤u/4. Thus rho_e(u)≤C x^beta, a(u) is comparable to x^gamma, and the contributing u interval has length≤C ε x^gamma. Consequently

    g_e(x,y) ≤ C ε^(−1) x^(beta−gamma),
    |y−x| ≤ C ε x^gamma,   x≥c t_0.

For finite p,

    ||g_e||_p^p ≤ C_p ε^(1−p) ∫_(c t_0)^(1/2)
                          x^[beta p−gamma(p−1)] dx.        (10)

The same holds after reflection for the right endpoint; the central component has density O(ε^−1) in a tube of width O(ε). Formula (10) reproduces exactly a(p) of (4): bounded integral when a>0, logarithm when a=0, and power t_0^a when a<0. Since t_0∼ε^(2/(1+beta)), after putting ε∼sqrt δ these are the powers and logarithm in the claimed spectrum. For p=∞, the pointwise estimate yields O(ε^−1) if beta≥gamma (equivalently beta≥1/3), otherwise O(ε^−1 t_0^(beta−gamma)), which is the endpoint exponent already obtained below.

It remains to satisfy the LP dominations, not just approximate scalar distributions. For each of the three marginals X,Y,S let its deficit be the positive part of target density minus the above actual scalar density. Each deficit has mass O(ε²) by the exact L1 proof, is supported on [0,1], and is bounded above by the target density itself, hence uniformly bounded. (No L∞ approximation rate of the marginal error is assumed.)

For the X deficit add its product with a fixed smooth probability density in Y supported in [0,1]; for the Y deficit do the reverse. For the S deficit choose coordinates (s,z) with X=s+z,Y=s−z. The domain buffer around [0,1]² contains these pairs for every s∈[0,1] and sufficiently small fixed |z|, so use the product of its scalar deficit density in s with a fixed smooth probability density in z supported in that interval. Push under this invertible linear coordinate map. The resulting ambient density is bounded (constant Jacobian), its S marginal is exactly that deficit, and its total mass equals the deficit mass. Combining the three positive lifts increases mass by only O(ε²) and does not decrease any already adequate marginal. The lifts' joint L∞ norms are O(1) independent of ε, so they do not alter any divergent L^p bound (p=1 is the trivial total-mass order).

For the actual physical C4 example the resulting measure is supported entirely in the fixed compatible SPD index chart. Therefore the scalar repairs really satisfy all full weighted weak-pressure LP inequalities by §2, not merely an outer relaxation. The total mass is ≤1+C ε². Choose ε=sqrt(δ/C) sufficiently small. This proves the upper for the complete spectrum; the smooth coordinate change back to physical matrices and the fixed total pressure T only alter constants. With beta=1/5 its critical a(p)=7/5−p/5 is zero exactly at p=7, and all expressions reduce to (1).

There is no claim that a near-optimal AC bank of discrete shapes of a specified very small size attains an identical density norm; this is a statement about the continuum physical pressure transport and its achievable regularizations.

## 7. Exact finite controls

check.py independently checks the endpoint cancellation and local scalar intensity expansions for beta=1/5 using rational algebra. With q rational, ε=q³, x_0=q⁵, and u=v⁵, the adaptive bandwidth u^(2/5)=v². For a locally exact endpoint density u^(1/5), the scalar density integrals for continuous uniform noise (coordinate) and triangular noise (sum of two independent uniforms divided by two) have rational polynomial antiderivatives in v. Their contributing root endpoints solve v⁵±ε v²=x, enclosed by certified rational bisection. It checks 31 coordinate and 31 sum density values, including the O(ε⁴ x^(−11/5)) residual beyond the cutoff where the second derivative cancels; all errors include the explicit antiderivative endpoint uncertainty. It also verifies exactly the cutoff mass scaling, the multiscale annulus variance balance and the p=7 exponent identity with rational powers (161 controls). These are finite controls of the mechanism; uniform L1 Taylor estimates with smooth cutoffs, real physical chart dominance and the complete spectrum are established by the argument, not extrapolated from numerics.

Dependencies: the physical three-asymptote interior LP example established in the previous packet, and T10435 for the precise continuous weak-pressure model and its physical interpretation. No additional oval shape or independent-guard assumption is introduced.
