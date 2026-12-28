# Native fixed-gap approximate orthogonal product: full-box local projection support LPs, aggregate width loss, exact coordinate leakage and block attenuation; rotated actual high-girth control

Frozen 2026-12-28. C3. Pure theorem extending the measured Gaussian width near-witness route beyond a small GLOBAL width and beyond truly independent coordinate factors. Credit earlier Graph exact block-local product method, NAV approximate local projector methods and standard support concentration. Peer overlap clear: both confirmed full projected-body LPs plus interval leakage compensation distinct. No raw experiment. No general favorable decomposition or small leakage assertion.

## 1. Actual centered box and measured orthogonal projected bodies

The actual native fixed-gap promise remains exact Boolean YES versus all legal binary words having parity defect at least delta N. Let A be the original square cubic incidence matrix, K=ker_R A, R^2=2N/9, and

    P_full = { h=x-(1/3)1 : Ax=1, 0<=x<=1 }.

It is compact, contains zero, and every h in it has physical centered norm at most R. On YES it contains some true exact target centered h* of norm R. One may work with P any nonempty compact rational subpolytope of P_full obtained by verified target-existence-preserving restrictions: the YES hypothesis remains that P contains such an h*. Every final feasible point below need only lie in P_full, not necessarily preserve those extra pins (the objective is a legal near witness, not an exact target reconstruction).

Choose a MEASURED rational orthogonal decomposition K=direct orthogonal sum of K_j (or decompose the smaller span of P and add zero-projection blocks for the complement). Check rational full-rank bases, pairwise orthogonality and span exactly; every K_j may have growing dimension. Write P_j^{op} for its rational orthogonal projector, and B_j=P_j^{op} P for the local PROJECTED body. These are NOT asserted to be independent coordinate factors of P. Each B_j is a compact convex image of the FULL original measured affine box P. Its support function in direction g is obtained by solving the ordinary actual LP

    max_{h in P} (P_j^{op} g) dot h

and returning the projection q_j=P_j^{op} h of the optimizer. Thus no unspecified local feasible-set or common-section oracle is used. The same full LP computes coordinate ranges

    l_{jv}=min_{q in B_j} q_v,    u_{jv}=max_{q in B_j} q_v

for every actual material v. If desired enlarge these intervals to include 0 (necessary for the optional dropped-block choice when P is a pinned affine restriction). All comparisons are rational. Let U_j be a verified nonnegative squared-radius upper bound of B_j; examples are min(R^2, sum_v max(|l_{jv}|,|u_{jv}|)^2). Each local body has radius <=R since P lies in the physical radius-R ball and projection is nonexpansive. Let W_j>=0 be a certified Gaussian width upper bound on B_j, e.g. via any rational tight frame for K_j and its exact local measurement intervals as in the prior Gaussian theorem. Both kinds of bounds are measured and target-independent; no exact farthest radius calculation is assumed.

If P is an affine restriction h=h0+K' intersect box, h0 orthogonal to K', then h0 lies in K. It can be included as a deterministic singleton block {h0} on span(h0) (if nonzero), decompose K' orthogonally, and all remaining complement projections are zero. Its radius cap is ||h0||^2 and Gaussian width zero. This explicitly accounts for fixed centered offsets instead of losing their energy. When attenuating h0 itself below, the output remains in the original K and P_full after the measured box check, even if it leaves the pinned restriction.

## 2. Local Gaussian support acquisition with no known local target radii

Fix a rational gamma in (0,1/2] and common sampling scale L=ell ln2 with integer ell large enough that L >= (64/gamma) ln(N+1). The local unknown comparator is the projection h_j*=P_j^{op}h* of one fixed TRUE total exact target on YES, with squared norm r_j^2=||h_j*||^2. Orthogonal decomposition gives sum_j r_j^2=R^2. Neither h* nor r_j are known to the algorithm.

Define the rational measured cutoff

    T_j = max{ R^2/N^4, 32 W_j^2/(gamma^2 ell) },
    p_j = min{ U_j, T_j }.

Here ell/2<=L, so T_j>=16 W_j^2/(gamma^2 L). The R/N^2 norm floor only makes finite Gaussian coupling uniform and pays negligible total energy if needed. Zero-dimensional projection bodies or verified deterministic singleton blocks can be handled directly, with no width loss p_j for an exactly returned singleton.

For each other kept block take M=2^ceil[(1/2+gamma/16) ell] approximate Gaussian support samples as in the previous proven finite rational algorithm; return the projected optimizer q_j of largest measured squared norm among these samples. The zero vector is also a harmless NON-body candidate when permitted by explicitly enlarged intervals, but it is not necessary: any chosen local projected optimizer exists because P is nonempty. We never need the unknown actual local maximum radius. For a deliberately skipped/paid block q_j can be zero and its attenuation fixed to zero; in that case no sample claim is needed.

The following conditional simultaneous approximation guarantee holds on YES with high probability:

    ||q_j||^2 >= (1-gamma) r_j^2 - p_j                     (1)

for every sampled block. Proof: if r_j^2<T_j, then r_j^2<=U_j and r_j^2<=p_j, so (1) is trivial by nonnegative squared norm. If r_j^2>=T_j, then w(B_j)<=W_j<= (gamma/4) r_j sqrt(L) and r_j>=R/N^2. Use the exact previous small Gaussian support width proof on B_j with comparator h_j* of norm r_j, even if the actual local maximum radius is larger. Full local support at a Gaussian direction dominates the single scalar g dot h_j*. The noncomputed subset of B_j with norm <=sqrt(1-gamma) r_j has Gaussian support mean at most the full local width and Lipschitz constant sqrt(1-gamma) r_j. The same high-tail exponent <=1/2+gamma/32 and low-subset upper exponent >=1/2+gamma/8 hold at thresholds (1+gamma/64)r_j sqrt(L) and (1-gamma/64)r_j sqrt(L). Therefore among M samples high probability some actual local support optimizer has norm>sqrt(1-gamma) r_j. No local true target radius estimate or exact local farthest computation enters the algorithm.

For finite rational Gaussian coupling, the full B_j support has Lipschitz constant at most GLOBAL R. Our lower comparator norm bound r_j>=R/N^2 ensures that direction quantization error o(gamma sqrt(L)/N^2) suffices for the same fixed threshold slack. The explicitly described previous Gaussian grid mesh 2^(-10(ell+ceil(log2 N)+10)) is far smaller; its coupling failure over a polynomial number of blocks and exp(O(ell)) samples is still o(1). We can also use independent separate batches per block. The Gaussian tail failure for a good block is at most 2 exp(-gamma L/16) plus a superexponentially small no-high probability in exp(gamma L/32). There are at most N nonzero-dimensional orthogonal blocks (plus any harmless zero-dimensional ones that can be dropped), and L>=64 ln(N+1)/gamma, so union over all good comparator blocks gives o(1). This proves (1) simultaneously. Width bounds and projected-body support directions are all actual full-box LP operations; no unknown code or hidden factor chart.

For fixed gamma, if ell=O(log N) the total measured sampling and LP cost is polynomial in N and rational decomposition bit sizes. For ell=O(log^2 N) it is quasipolynomial. One may choose ell larger if the measured accumulated width losses need it. In contrast to a cap on global width alone, the penalty scales as sum of truncated W_j^2/L, allowing many small-width projected bodies collectively.

## 3. Uniform measured coordinate leakage and scaling

Form h_sum=sum_j q_j in K. Orthogonality gives ||h_sum||^2=sum_j ||q_j||^2; however h_sum need NOT belong to P_full because local projected choices may be incompatible across coordinates. This is why we do not claim independent product structure.

The actual LP interval sums give deterministic bounds for every possible combination:

    l_v=sum_j l_{jv} <= (h_sum)_v <= u_v=sum_j u_{jv}.

Zero choices/omitted terms use zero-enlarged intervals or are explicitly excluded. Define a nonnegative measured leakage

    eta=max_v { 0, u_v-2/3, -1/3-l_v }.

The physical box around uniform is asymmetric, [-1/3,2/3] per material. Scaling alpha=1/(1+3 eta) is enough for BOTH sides: (1/3+eta)/(1+3eta)=1/3, while (2/3+eta)/(1+3eta)<=2/3. Hence x=1/3+alpha h_sum is exactly in P_full. A sharper exact rational safe scaling is

    alpha = min{1, (2/3)/u_v for u_v>2/3,
                    (1/3)/(-l_v) for l_v<-1/3}.

Even less conservative, compute the actual assembled h_sum and use its actual max positive/negative violations in the same formula (which can only improve over the interval cap). Scaling toward the original uniform vector preserves Ax=1 even if P came from existence-preserving pins; we do not require the near witness to keep those pins.

Using (1), on YES with all blocks sampled,

    ||h_sum||^2 >= (1-gamma) R^2 - sum_j p_j,
    E(x) <= (1-alpha^2) R^2
             + alpha^2 (gamma R^2 + sum_j p_j).            (2)

Thus measured small leakage and aggregate squared-width losses yield a truly feasible actual near-integral energy point, even without exact coordinate factorization. If the bound is below delta N/C (C=18/7 always or 5/2 for incidence girth>6, from the verified actual row pre-round/pipage theorem), actual deterministic rounding gives legal D_parity<delta N, a verified promise YES. On NO no such witness can result. No generic small interval leakage or paid width bound assumed; we explicitly check the certificate.

## 4. Measured block attenuation LP and less conservative actual-candidate LP

A single severe leakage coordinate might make uniform scaling too costly. We can instead attenuate blocks separately by rational multipliers t_j in [0,1], with the fixed offset block included just like any other. Since intervals have been safely extended to include zero, the following ordinary linear inequalities give a verified robust feasibility certificate for ANY choices q_j in their stated intervals:

    sum_j t_j u_{jv} <= 2/3,
    sum_j t_j (-l_{jv}) <= 1/3          for every actual v.

The zero vector t=0 is feasible. Choose t by the exact rational LP minimizing the measured linear loss

    Pay(t)=sum_j [ 2(1-t_j) U_j + t_j p_j ].

High-width or otherwise omitted blocks may be fixed t_j=0; the resulting term 2U_j is a deliberately conservative paid bound (a completely dropped block can instead charge its known upper radius U_j in a separate constant, with the same proof). This is a mechanical acquisition of attenuations from actual interval and spectral-width data, not a guessed common section. The candidate x=1/3+sum_j t_j q_j has exact real row sums and lies in the unit box by the verified LP constraints.

Orthogonality and (1) on YES give

    ||sum t_j q_j||^2 = sum_j t_j^2 ||q_j||^2
       >= (1-gamma) sum_j t_j^2 r_j^2 - sum_j t_j^2 p_j
       >= (1-gamma) R^2 - sum_j 2(1-t_j) U_j - sum_j t_j p_j,

using 1-t^2<=2(1-t), r_j^2<=U_j, t_j^2<=t_j and nonnegative weights. This includes deterministic singleton and forced-dropped blocks under the conservative convention. Consequently

    E(x) <= gamma R^2 + Pay(t).                            (3)

Whenever the measured optimum Pay is small enough that the right side is <delta N/C, we have a genuine target-free near-witness acquisition theorem on YES with the previously quantified sampling success. All conditions in this guarantee use only known intervals/radius caps/width bounds and the common scale ell, not target components. It can choose t=1 in reliable low-leakage blocks while paying/drop others.

There is also a useful strictly less conservative ACTUAL candidate postprocessing after local projected points have been obtained. Do not demand safety for every possible q_j: use their actual signs. Put V_j=||q_j||^2, rational and nonnegative. Solve

    maximize sum_j V_j t_j
    subject to 0<=t_j<=1,
               -1/3 <= sum_j t_j (q_j)_v <= 2/3 all actual v.

This LP is always feasible (zero t) and may exploit cross-block cancellation that worst interval sums discarded. It gives a truly feasible x as above. Weighted Cauchy-Schwarz/Jensen gives the exact lower bound on its norm

    ||sum t_j q_j||^2 = sum_j V_j t_j^2
                  >= (sum_j V_j t_j)^2 / sum_j V_j

when sum V_j>0 (otherwise all are zero). In practice compute the actual squared norm directly and keep the best verified feasible x among the interval-LP solution, actual signed candidate-LP solution, and scaled combinations. The signed linear objective is not claimed to exactly optimize the convex quadratic on t, and it may yield a worse squared norm than some other feasible attenuations; choosing best measured output avoids any false guarantee. The interval-LP certificate (3) already provides the conditional completeness bound. Any actual feasible point with verified energy below threshold suffices regardless of which method produced it. No claim of generic small Pay or optimization of arbitrary convex norm.

## 5. Strict rotated product control on earlier actual U=0 source, nonzero leakage

This is a reused analytic carrier, not a new raw run. Start from the earlier actual source of t modules

    x_i+x_i+y_i=1,  z+z+y0=1,  x_i+z+u_i=1,

with 21m proper occurrence-cloud completion, m=2t+1 logical rows, and exact-repeat cyclic high-girth lifts of width L with real/GF2 equal base nullities. That proof turned repeated logical slots into distinct actual clones, 3d clones per label and 2d private groups, full independent private parameters. For this control impose ONLY the verified canonical private member pins p_G=0 (swap identical compressed partner classes target-safely) and the necessary shared z=0 pin (repeated scope class). Do not additionally pin the other x_i even though their Boolean bits are necessarily zero; keeping them yields a growing real residual nullity. This choice preserves at least one true exact word. The Gaussian equality-class and compressed-scope parser of the preceding carrier proof obtains the private pairs; among repeated logical-class scopes the shared z has highest occurrence multiplicity t+2 vs the x_i labels' 3 for t>=2 (strict for sufficiently large t). One could equivalently supply this verified canonical branch. All these restrictions remain in the full affine box.

The pinned logical real box is now the exact product of independent x_i in [0,1/2], y_i=1-2x_i, u_i=1-x_i, z=0,y0=1. Each group mate q_G=1-v, fixed p_G=0. Let g_i be the actual homogeneous direction of increasing x_i, with y_i derivative -2 and u_i derivative -1. These directions have disjoint physical support and norm

    ||g_i||^2=5L [3*1^2+1*2^2+1*1^2]=40L.

Indeed there are 3d_v L heavy clones and 2d_v L unpinned complement mates with derivatives opposite to v, so every v's squared variation weight is 5d_v L. d_{x_i}=3,d_{y_i}=d_{u_i}=1. Thus these independent rank-one supports can be acquired from the actual pinned orthogonal-projector support graph, as in the prior localization control, no logical directions supplied to the blind algorithm. They can differ by sign depending on basis extraction; orientation can be fixed by a known actual coordinate derivative and measured intervals.

For the centered physical vector h=x-(1/3)1, an exact calculation gives

    h dot g_i = L[3(5x_i-7/3)-2(5y_i-7/3)-(5u_i-7/3)]
              = L(40 x_i-15).

Therefore the coefficient of h along g_i is c_i=x_i-3/8, ranging in [-3/8,1/8], whose midpoint is -1/8 and halfwidth 1/4. The remaining fixed orthogonal offset h0 corresponds to x_i=3/8 for all i, a feasible actual pinned point. This identifies the actual affine projected metric, not just a logical variable weighting.

Now deliberately rotate disjoint pairs of equal-norm directions g_i,g_j by the same small rational angle: choose a fixed positive rational s0 and rational cosine c=(1-s0^2)/(1+s0^2)>0, sine s=2s0/(1+s0^2)>0 (take s0<1), so c^2+s^2=1. The new block directions are c g_i+s g_j and -s g_i+c g_j, still rational, orthogonal and of the same norm. Pair as many module lines as possible, leaving an odd one unchanged. Include h0 as its fixed orthogonal singleton block. These rotated blocks overlap the physical supports of the two original separate modules, so unlike an exact product in actual coordinate blocks, arbitrary independent choices of their projected intervals need NOT respect the original box.

In a pair, the original coefficients c_i,c_j form exactly the product [-3/8,1/8]^2. The projected coefficient interval on either rotated line has center given by the orthogonal rotation of (-1/8,-1/8) and halfwidth (c+s)/4. Combining arbitrary individually permitted projected coefficients by inverse rotation yields each original coefficient in the interval about -1/8 of halfwidth (c+s)^2/4=(1+2cs)/4. Thus the original interval can overshoot by cs/2>0. Each such worst endpoint combination is genuinely attainable as a pair of independent local projected choices, though not simultaneously by a point of the original box. Equivalently the assembled x_i can go below zero or above 1/2 by cs/2. The maximum logical-coordinate derivative magnitude is 2 (y_i), and each actual clone/complement mate has the same absolute slope as its logical value, so every actual physical coordinate of the assembled x lies within [-s,1+s]. Other fixed coordinates do not violate. This is an exact measured nonzero leakage bound on the actual rotated projection bodies, persisting through the repeated high-girth lift.

Each local rotated body is one-dimensional; farthest direction is obtained exactly by two actual support LP endpoints (no randomness or width assumption needed), with true fixed-offset block included. Thus the sum of their squared local norms is at least R^2, by comparison to any preserved true binary target decomposed in the same orthogonal lines. Uniform scaling alpha=1/(1+3s) therefore gives a genuinely feasible original actual box point of energy

    E <= (1-alpha^2)R^2 <= 6s R^2 = (4/3)s N,

using (1+3s)^(-2)>=1-6s. Choose any fixed rational positive s0 small enough that s<3 delta/(4C); then the actual deterministic energy rounding produces a verified legal near witness of D<delta N. This strict control has growing real nullity, real coordinate-overlapping decomposition and NONZERO independent-combination leakage, but measured sufficiently small. No hidden origin label data is needed to rotate a measured support-block basis. The original source is of course easier to solve by direct low-tail pins; this demonstrates the compensation scope, not an algorithm lower bound or method necessity. No large physical lift is actually executed.

Contrast the earlier shared-a nuisance carrier: setting the small-radius nuisance block components to zero can make t_i=1/4 regardless of a, and then choosing a at a Boolean endpoint violates s_i=a-t_i or r_i=1-a-t_i bounds. Indeed in that carrier h dot g_i=L(20t_i-5), g_i has squared norm20L, so zero projected nuisance coefficient means t_i=1/4. The nuisance radius mass can be o(N) there due to massive repetition of the shared coordinate, yet simply dropping them need not give an approximately feasible point coordinatewise. Thus low paid radius alone, without the actual leakage or attenuation certificate (or another exact recourse), does not imply a valid independent-product assembly.

## 7. Scope

Prior Graph exact independent-factor Gaussian method is the zero-leakage case. Prior NAV grouped local projector / near methods concern approximate operator tail and linear subspace nets, whereas the present local bodies are exact LO projections of the FULL original actual P and their local optimizer norms are recovered without knowing target components. Uniform rescaling and block attenuation guarantee true original feasibility even when independently optimized projections are incompatible. Standard convex support and LP arithmetic principles credited; no general good factor decomposition, small width sum, low paid radius, or small leakage assumed. No raw experiment and no general NP/QP/BPP inclusion. Root's actual fractional half controls and radial traps are separate negative diagnostics, not used for this theorem.
