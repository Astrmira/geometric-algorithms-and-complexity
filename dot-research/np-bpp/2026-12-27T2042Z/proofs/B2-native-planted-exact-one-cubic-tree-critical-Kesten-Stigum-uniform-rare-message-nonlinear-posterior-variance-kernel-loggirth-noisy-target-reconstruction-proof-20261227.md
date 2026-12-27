# Planted cubic exact-one tree at critical Kesten–Stigum: uniform nonlinear posterior amplification, including rare hard messages

2026-12-27. A different probabilistic tool for actual native B2 selected/unselected material phases. The exact regular-tree broadcast has linear Kesten–Stigum parameter exactly one, yet its true Bayesian posterior second moment has a uniformly POSITIVE quadratic amplification at small information, even for rare, arbitrarily strong leaf messages. Explicit exact two-message variance kernels and a uniform weighted-measure convergence justify this, not an uncontrolled BP expansion. On any fixed planted cubic exact-one graph of logarithmic actual incidence girth, the rooted local cavity tree with independent noise on supplied true target bits has exactly this broadcast law (via analysis-only random ordering). Thus a vanishing erasure sampling rate proportional to inverse girth can give constant soft reconstruction information, unlike the positive hard-certainty threshold. This requires actual noisy TARGET observations, unavailable to a generic solver. No target-free acquisition, general B2 gap solver, or NP inclusion.

## 1. Actual planted tree and posterior parameter

The actual native exact cover inventory has N material variables and N physical rows, both degree three, each row containing three distinct materials. Fix an actual exact-one binary word X. By the genuine cubic counting equation 3*#selected=N, a uniformly random material has type 1 with probability p=1/3, type 0 with probability 2/3. In a rooted incidence cavity tree (omit one of the root variable's incident rows, then each variable has two forward row children and each such row two forward variable children), condition on a parent variable type. At each forward row:
- parent type1 forces both child variables type0;
- parent type0 forces one child type1 and the other type0, and a uniformly random ordering of the child positions chooses which is which with probability 1/2.
The two siblings in a row are NOT independent conditional on the parent; their two allowed patterns are the actual choices. Different ordered row branchings are independent in the broadcast law. The precise fixed-graph realization of this law is Section 6.

Along one variable-to-variable descendant step the type transition matrix (states 1,0) is

    [0  1]
    [1/2 1/2],

reversible for (1/3,2/3), nontrivial eigenvalue −1/2. A variable has four variable grandchildren in a cavity step. Thus the linear Kesten–Stigum branching-times-eigenvalue-square is 4·(1/2)^2=1 exactly. We derive the actual nonlinear correction, not a claim of ordinary linear reconstruction above threshold.

Use the normalized actual binary variable

    G(X)=(3X−1)/sqrt(2),

mean 0, variance 1 under prior p=1/3. For an arbitrary actual observation channel of this type, posterior probability pi=Pr[X=1|observation] is encoded by

    m=E[G(X)|observation]=(3pi−1)/sqrt(2).

Its unconditional law mu has support I=[−1/sqrt(2),sqrt(2)] and mean zero. Let x=E_mu[m^2]∈[0,1] (posterior variance). Conversely EVERY probability measure mu on I with mean zero is a physically legitimate posterior observation law for this binary prior: take the message itself as the observation, with conditional densities relative to mu

    ell_1(m)=1+sqrt(2)m,       ell_0(m)=1−m/sqrt(2).

These functions are nonnegative on I, each integrates to1, and p ell_1+(1−p)ell_0=1. Bayes gives exactly the stated posterior encoding. Thus the uniform small-variance result below needs no Gaussian or small pointwise-message assumption.

## 2. Exact row and variable message aggregation, including true law weighting

Let a,b be independent draws from the unconditional child posterior observation law mu. In a row, the evidence densities for parent type1 and0 relative to mu×mu are, respectively,

    L_1=(1−a/sqrt(2))(1−b/sqrt(2)),
    L_0=[(1+sqrt(2)a)(1−b/sqrt(2))+
         (1−a/sqrt(2))(1+sqrt(2)b)]/2.

This uses actual opposite-pair constraint at parent0, not independent child types. The unconditional evidence density for the pair is

    P_r=(1/3)L_1+(2/3)L_0=1−ab/2.

The outgoing row posterior message about the parent is

    R(a,b)=Q_r/P_r,
    Q_r=−(a+b)/2+ab/sqrt(2).

These formulas follow by E[G(X)|evidence]=sqrt(2)(L_1−L_0)/(3P_r). The OUTPUT MESSAGE LAW mu_r is the pushforward of the actual REWEIGHTED product measure P_r mu×mu, not the unweighted product. Since P_r≥0, E P_r=1, this is an honest probability measure and R lies in I where mass positive. At P_r=0 the event is impossible; define R=0 and the variance term Q_r²/P_r=0 there. The only singular corner is a=b=sqrt(2) and Q_r=0 too.

Next combine the two incoming row observations at the variable. Conditional on the variable's type, these two disjoint branches are independent. Relative to the product of their unconditional posterior laws mu_r×mu_r, the actual evidence density and output message are

    P_v=1+ab,
    V(a,b)=Q_v/P_v,
    Q_v=a+b+ab/sqrt(2),

now a,b independent draws from mu_r before the reweighting. This follows from conditional likelihoods ell_1(a)ell_1(b), ell_0(a)ell_0(b) with the same prior. Again P_v≥0, E P_v=1, V∈I on positive mass. If P_v=0, at the opposite extreme corners (sqrt(2),−1/sqrt(2)) and reversed, Q_v=0 and define zero contribution. Both output laws centered by Bayes (also E[P R]=E Q=0 using E a=0). The new variance y after the row step and x_new after the variable step are

    y = E_(mu×mu)[Q_r²/P_r],
    x_new = E_(mu_r×mu_r)[Q_v²/P_v].

The weights are ESSENTIAL to the following exact formulas.

## 3. Exact positive/nonpositive variance kernels

For x>0 define the probability measure nu on I by weighting the posterior law by its squared message: nu(dm)=m² mu(dm)/x. It captures even very rare messages of large magnitude that dominate posterior variance. Define nu_r similarly from mu_r and y.

### Row kernel
The exact row variance identity is

    y = x/2 + x² E_(nu×nu)[K_r(a,b)]

where

    K_r(a,b) = [3/4 − (a+b)/(2 sqrt(2)) + (a²+b²)/16]/(1−ab/2).

At the singular corner extend K_r to 1/4. To derive the identity directly, subtract (a²+b²)/4 from Q_r²/P_r. Its numerator over P_r is

    ab [F_r(a,b)] + a²b²/2,
    F_r = 1/2 − (a+b)/sqrt(2) + (a²+b²)/8 .

The term E[ab F_r]=0 because each summand factors an unpaired mean-zero coordinate. Replace ab F_r/P_r by ab F_r plus the difference a²b² F_r/(2P_r). This gives the displayed K_r. At a=b=sqrt(2), the original variance contribution zero gives Q_r²/P_r−(a²+b²)/4=−1; ab F_r=−2, and the remaining normalized a²b² coefficient is (−1+2)/4=1/4, consistent with the extension. At a or b=0 the weighted a²b² term simply vanishes.

Set A=1−a/sqrt(2), B=1−b/sqrt(2), so A,B∈[0,3/2]. Write S=A+B, Q=A²+B², P=AB and u=S−P. Then

    K_r = (S/4+Q/8)/u .

For S>0, S/4≤u≤S because AB≤S²/4 and S≤3. Also Q≤(3/2)S, hence

    1/4 ≤ K_r ≤ 7/4.

At A=B=0, u=0 and ratio tends to1/4 since Q,P=O(S²). Thus K_r is continuous at that corner and uniformly bounded. In particular x/2+x²/4 ≤ y ≤ x/2+7x²/4.

### Variable kernel
The exact variable variance identity is

    x_new = 2y + y² E_(nu_r×nu_r)[K_v(a,b)],

where

    K_v(a,b)=[−3/2−sqrt(2)(a+b)+a²+b²]/(1+ab).

At opposite extreme singular corners set K_v=−2. Subtract a²+b² from Q_v²/P_v; its numerator is

    ab F_v(a,b) + a²b²/2,
    F_v=2+sqrt(2)(a+b)−a²−b².

Again E[ab F_v]=0 and 1/P_v−1=−ab/P_v. Thus the weighted coefficient is (1/2−F_v)/P_v, as displayed. At either singular corner original variance zero gives difference −5/2, while ab F_v=−1/2 and a²b²=1, so K_v=−2 is the correct extension.

For A'=1+sqrt(2)a, B'=1+sqrt(2)b in [0,3],

    K_v = −2 + (A'+B'−3)^2 / (3−A'−B'+A'B').

The denominator equals 2(1+ab) and is positive except the two opposite corners (A',B')=(3,0),(0,3). In a box close to the first, put s=3−A', t=B', 0≤s,t≤1. Denominator is s+2t−st≥s+t, and numerator is (s−t)^2≤(s+t)^2. Hence that ratio tends to0 at the corner. Its coordinate derivatives away from the corner are bounded by 4 there (quotient rule: numerator derivative ≤2(s+t), denominator derivatives ≤2, denominator≥s+t). The other corner symmetric. Outside those boxes the denominator is ≥1: either both A',B'≤2 (write denominator=2+(A'−1)(B'−1)), or one ≥2 and the other ≥1. There the numerator≤9 and derivatives of numerator≤6, denominator derivatives≤2, so coordinate derivative bound24. Continuity at region boundaries gives a global finite Lipschitz bound, for example 40 in EACH coordinate a,b after the sqrt(2) coordinate change. We may use |K_v|≤7 everywhere. It is always ≥−2.

These exact identities already include rare hard messages and cancellation across signed observation values.

## 4. Uniform weak-information limit under squared-message weighting

The row kernel suggests a second-order amplitude correction; the subtlety is nu_r need NOT be a small-support-near-zero law when x is small. A rare hard observation can carry all the variance. We prove the needed uniform transport of the weighted law with an explicit error.

Let T(a)=−a/2. For every bounded Lipschitz function g on I with ||g||_infty≤B and Lipschitz constant L, and x sufficiently small,

    | E_(nu_r)[g] − E_nu[g(T(a))] | ≤ 3000 (B+L) x^(1/8).

Here T maps I to a subinterval of I. To prove, let delta=x^(1/8)≤1/4 and split the product mu×mu by small/large messages (|a|≤delta or >delta, similarly b). We compare

    I_g = E[P_r R² g(R)] = y E_(nu_r)g
    J_g = (1/4) E[a² g(−a/2)+b² g(−b/2)]
        = (x/2) E_nu[g(T(a))].

Elementary estimates uniform over mu:
- Pr[large]≤x/delta², E|a|1_large≤x/delta, E|a|≤sqrt(x), and E[a1_small]=−E[a1_large] by centering. If both messages large their probability ≤x²/delta^4. Both integrands are bounded by absolute constant times B there, because P_r≤3/2 and R²≤2, so their contribution to the difference ≤4B x²/delta^4.
- If a large and b small (and symmetric), P_r≥1/2 and R+a/2=[b(−1/2+a/sqrt(2)−a²/4)]/P_r, so |R+a/2|≤6|b|. Directly bound |P_r R²−a²/4|≤60(|ab|+b²), using |R|≤|a|/2+6|b| and |P_r−1|=|ab|/2. Comparing the corresponding g factors adds at most (3/2)L delta·a²; the omitted b² g term costs at most B b²/4. Integrate over this mixed case, using the preceding independent truncated moment bounds: error ≤61B(x^(3/2)/delta+x²/delta²)+(3/2)L delta x per direction.
- If both messages small, |R|≤(13/2)delta, so all g factors differ from g(0) by at most constants L delta; their variance-weight integral error ≤7L delta x (use y≤x for x≤1/4 from Section 3). Also P_r R²=(a+b)^2/4+O(delta(a²+b²)) uniformly here: write Q_r=−(a+b)/2+ab/sqrt(2) and P_r≥1−delta²/2, giving absolute error ≤3delta(a²+b²). The cross term (.5) E[ab 1_small×small] is at most x²/(2delta²) because truncated independent mean-square equals (E[a1_small])². Thus this case error ≤6B delta x+B x²/(2delta²)+7L delta x.

The sum of these bounds is at most 1000(B+L)x^(9/8), since all exponents with delta=x^(1/8) are ≥9/8. Divide by y≥x/2, and use |(x/2)/y−1|≤(7/2)x from the exact row kernel. The displayed conservative 3000(B+L)x^(1/8) follows. The term P=0 still causes no issue (only in both-large case), and rare hard messages included at full strength.

K_v is fixed bounded Lipschitz, with |K_v|≤7 and each-coordinate Lipschitz≤40 as above. Applying this bound in each coordinate gives

    | E_(nu_r×nu_r) K_v − E_(nu×nu) K_v(T(a),T(b)) |
        ≤ 300000 x^(1/8).

Thus the second-order variable correction can be combined with the row correction uniformly, even for families of posterior laws whose entire variance comes from rare hard observations.

## 5. Positive EXACT combined kernel at criticality and quantitative amplification

Write R0=E_(nu×nu)K_r, V0=E_(nu×nu)K_v(T(a),T(b)). Substituting the row identity and the above transport into the variable identity gives, uniformly in the true centered law mu,

    x_new = x + x² (2 R0 + V0/4) + E,
    |E| ≤ 10^6 x^(17/8)

for x≤4^(−8), a conservative explicit constant. Indeed y=x/2+x²R0, R0≤7/4; y² differs from x²/4 by at most 5x³, multiplied by |K_v|≤7, and the transport error times x²/4 is ≤75000 x^(17/8). The larger displayed bound leaves margin for all inequalities.

The combined coefficient has a particularly useful EXACT pointwise identity. For the same A,B,S,Q,P,u as the row kernel (A=1−a/sqrt(2), etc.), the transformed variable inputs T(a),T(b) give A'=A,B'=B. Thus

    2 K_r(a,b) + K_v(−a/2,−b/2)/4
      = (1/4)[ (2S+Q)/u + (3−4S+Q)/(3−u) ]
      = (3/4)[ 1 + P²/(u(3−u)) ] ≥ 3/4.

The algebra uses Q=S²−2P and u=S−P. On A,B∈[0,3/2], 0≤u≤3/2 (bilinear max at box corners), u=0 only at A=B=0, and limit P²/u=0 there. The combined corner value is 3/4. Hence this positivity is uniform over ALL variance-weighted measures nu, not just one tangent direction. In the limit of uniformly weak messages (nu near a=b=0), A=B=1, u=1, P=1, combined kernel 9/8; rare hard messages can have other coefficients but NEVER invalidate this lower second-order bound.

For example choose fixed explicit tiny x_* = min(4^(−8),(1/(4·10^6))^8). Then for every admissible posterior law with 0<x≤x_*,

    x_new ≥ x + x²/2 .

This is an actual nonlinear amplification at the exact linear KS boundary, with a uniform rare-message remainder. The numerical threshold is deliberately extremely conservative, not an optimized practical constant.

For values above this tiny threshold, note x_new≥y because observing the second independent row's evidence in addition to the first cannot decrease the variance of the conditional posterior mean (iterated conditional expectation/law of total variance). From row kernel y≥x/2. Therefore once some iteration reaches variance x_*, all future iterations retain variance at least x_*/2: a step from ≥x_* cannot fall below x_*/2, and below x_* the small-variance inequality grows. Starting from any strictly positive prior leaf-message variance x_init, as long as it stays below x_* the reciprocal decreases by at least

    1/x−1/(x+x²/2) = (1/2)/(1+x/2) ≥ 1/3.

It must reach x_* in at most ceil(3/x_init) steps (or started above it already); otherwise the reciprocal would become nonpositive. Thus arbitrary nonzero weak truthful observation channels, even erasure with rare exact reveals, amplify to a lasting fixed positive *soft posterior correlation* on the ideal tree at sufficient depth.

## 6. Exact finite tree in ANY fixed actual planted cubic loggirth graph (side information supplied)

This is not an uncontrolled local weak-limit assumption. Fix any actual cubic exact-one graph and any particular actual exact solution, which may be completely adversarial and need not be random. In its true bipartite incidence graph assume girth g_inc>4d+2. Pick uniformly an actual material root, and omit one of its three incident parent-row branches (any rule, optionally independent uniform). Explore d cavity variable-to-variable levels through the other two rows at each variable. All vertices/rows reached form a genuine regular cavity tree: a repeated vertex or extra edge in this radius-2d exploration would create an actual incidence cycle of length≤4d+2. In particular all depth-d leaf variables distinct.

For analysis choose independent uniform orderings of the two child variable positions at each traversed row. Parent material type determines the UNORDERED actual child type multiset exactly by the planted exact-one condition. Given any exploration history of actual node IDs and TRUE types prior to a new row, its pair type multiset is therefore either {0,0} or {1,0}, respectively; the fresh independent ordering gives exactly the stipulated uniform ordered children (trivial for {0,0}). These ordering coins at distinct newly traversed rows are independent even conditional on all earlier coins, node IDs and types. No draws of distinct original variable IDs from a random supply, no sampling-with-replacement approximation, and no assumption of statistical independence of labels in the FIXED ambient graph. Only the active orientation at each actual row is randomized, and all local type patterns follow the broadcast by iterating this conditional rule. The two child-row branches at each variable have no common actual vertices in the tree, and use disjoint fresh ordering coins; conditional on the variable type their rooted ordered descendant types have the same respective transition laws and are independent. Formal induction on depth follows from this deterministic composition and fresh coins. Uniform root type probability 1/3 follows from the original exact cubic count. Hence the ordered rooted type tree under uniformly random root and these analysis orderings has EXACTLY the broadcast law of Section 1 for EVERY fixed planted labeling satisfying the girth condition.

Supply noisy target observations on the actual distinct leaf variables, independently conditional on their actual planted bits according to the same fixed observation channel. This is a separate input/law assumption; no such observations can be manufactured from an unknown generic source. Their conditional independence on the actual tree and the preceding fresh-order broadcast give the precise law of Sections 2–5. The recursive row/variable formulas are symmetric in their children, so the independent row-position orderings are only for analysis; evaluating the cavity messages on the actual graph need not know the true types or any special row ordering. A finite-depth solver here computes these SOFT posterior scores from the supplied channel and observed leaf values. It is not an unconditional posterior for a uniform global target over all raw solutions, nor a claim about actual BP convergence with loops, unknown target sampling, or inference from ambient graph identities alone.

Consequently for a uniformly random actual root v, the predicted score is m_d(v)=E[G(X_v)|ordered tree leaf observations] under the just proved induced local law. Its actual expected planted correlation (averaged over uniformly random root, optional excluded branch, channel noise, and analysis-only orderings) is

    E[G(X_v) m_d(v)] = E[m_d(v)^2] = x_d

by the Bayesian posterior identity. If supplied leaf channel x_init≥3/d, then the preceding amplification reaches and retains at least x_*/2 by depth d (if already above x_*, same conclusion). In particular independent erasure of true leaf bits with reveal probability p_obs≥3/d has x_init=p_obs and gives this constant soft root correlation with the fixed planted target. For graphs with g_inc=Omega(log N), take d of order log N below the girth cap and p_obs of order 1/log N. One can supply the independent noisy observations on all actual variables and use the corresponding leaf subsets at each root; within each explored tree they are independent as required. Different roots' scores can correlate, so no unwarranted concentration/high-probability accuracy claim for all roots. Soft correlation is not automatically exact cover, or even a distinct MAP classification advantage at this prior. Tree computations at d=O(log N) use polynomially many actual messages/vertices per root; erasure/rational-channel exact finite arithmetic has polynomial leaf-tree bit complexity.

This is an actual highgirth conditional observation-amplification statement on arbitrary fixed planted words, not a target-free solver. The O(N/log N) independently revealed true labels are substantial side information and cannot be guessed quasipolynomially in general. No claim they are available in the reduction image without already solving a hard problem.

## 7. Exact finite-support erasure control and hard-certainty threshold contrast

Leaf erasure probability p (reveal actual bit with probability p, otherwise no information) gives posterior message law mu with mass 1−p at 0, p/3 at sqrt(2), 2p/3 at −1/sqrt(2), and x=p. For one row, the two child true types have unconditional pattern (0,0),(1,0),(0,1), each probability 1/3. No observed child gives message0; one observed child1 fixes parent0; one observed child0 gives posterior parent1=1/2, hence m=1/(2sqrt(2)); both observed give definite parent value. Thus exact row law, with values indexed by s=sqrt(2)m,

    s                 0          −1           1/2             2
    probability       (1−p)^2    2p/3         4p(1−p)/3       p²/3 .

Its variance y=p/2+p²/2 exactly. For the following variable step, Q_v²/P_v on pairs of these four s values is

    [ 0       1/2     1/8      2  ]
    [ 1/2     3/4     3/8      0  ]
    [ 1/8     3/8     9/16     3  ]
    [ 2       0       3        6  ] .

This follows directly from formula (s+t+st/2)^2/(2+st), with zero at impossible denominator. Multiply this table against the product of the displayed four EXACT probability masses to obtain

    x_one_full_step = p + p² − p³.

This independently checks the rare-erasure second-order coefficient 1 (not the uniformly weak 9/8). The general kernel identity gives the latter at a=b=0, where A=B=1. For erasure, variance-weighted nu masses are 2/3 on sqrt(2), 1/3 on −1/sqrt(2); combined kernel expectation is exactly 1 at the quadratic coefficient: whenever at least one message sqrt(2), A or B zero gives 3/4; both −1/sqrt(2) give A=B=3/2, combined coefficient3; weights 8/9 and1/9 yield 1. Parent independent finite-support controls at several positive x were consistent; the exact table and polynomial here require no numerical fitting.

Contrast with purely logical hard-certainty reconstruction through the same erasure tree, not soft probabilities. Let a_t be probability root bit is definitely known by upward feasibility messages conditional on its true type1, and b_t analog conditional on type0. At leaves a_0=b_0=p. A forward row with parent1 (both children0) determines parent precisely if both known0; a row with parent0 (one child1) determines parent if that child1 is definitely known. If the latter remains unknown, other child not1 (possibly known0), both parent phases remain logically possible. With two independent child rows, a cavity variable is determined if at least one row determines it; if neither definite each still allows both and no hard determination. Thus exact recurrence

    a_{t+1}=1−(1−b_t²)^2,
    b_{t+1}=1−(1−a_t)^2.

In particular a_{t+2}≤8 a_t² and b_{t+2}≤4 b_t²; for p≤1/16 both conditional hard-certainty probabilities tend to zero, rapidly. One can give the exact positive threshold: write x=1−a in the two-step recurrence, whose nontrivial fixed point is

    x = (2x²−x⁴)^2,
    1 = x^(3/2)(2−x²)  for x>0.

The function x^(3/2)(2−x²) increases on (0,sqrt(6/7)), decreases from its maximum to 1 at x=1 (differentiate), so has exactly one interior root x_c<sqrt(6/7). This gives a_c=1−x_c≈0.15256 and b_c=1−x_c²≈0.28184 (numerics illustrative). The monotone two-step a recurrence has stable basins 0 and 1 separated by a_c: for a<a_c it decreases to0, for a>a_c increases to1; b recurrence is conjugate by b=1−(1−a)^2, threshold b_c. Since initial a=b=p, for p<a_c both hard-certainty probabilities tend0; for p between these thresholds there can be parity-alternating type-conditional certainty. In particular no vanishing erasure rate attains persistent hard logical determination, whereas the soft Bayesian variance result above amplifies p of order 1/log N on the actual loggirth tree. This is a difference between posterior information and exact unit-certainty messages, not a proof of exact full source decoding.

## Scope

The nonlinear coefficient uniform positivity is a true small-information critical broadcast statement, not a heuristic weak-Gaussian expansion: the squared-message law transport explicitly covers rare hard reveals. Its finite physical transfer assumes actual tree neighborhoods and independently supplied truthful noisy seed channel on the unknown planted target. It says nothing about finding those seeds from a raw arbitrary B2 stock, or arbitrary highgirth graphs whose target does not exist. No exact target acquisition, generic fixed-gap solver, or NP inclusion.
