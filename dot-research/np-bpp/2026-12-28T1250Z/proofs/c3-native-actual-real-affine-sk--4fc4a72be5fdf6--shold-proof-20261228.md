# Native actual affine partial-reference decoding: independent mixed errors and erasures, exact LP at 5% errors + 20% erasures, and pure-erasure peeling below 27/32

Frozen 2026-12-28. C3. Pure-math addendum to the actual real-affine stationary skinny-tree l1 decoder. Classical LDPC local-optimality and binary-erasure density evolution are explicitly credited; the application here is actual native affine recovery and physical exact verification. No raw experiment, no generic partial target or seed acquisition.

## 1. Mixed error/erasure criterion and exact LP

Let A be the actual simple square cubic incidence matrix, g its incidence girth, and K=ker_R A. Suppose a true affine word x* satisfies Ax*=1. Partition materials into correct observed C, corrupted observed E, and erased U. Observations b on C are exact values of x*, those on E may be arbitrary (including magnitudes chosen after seeing the mark pattern), and observations on U are absent or ignored. For the polynomial exact rational algorithm only the observed values need be rational.

Give each physical material v cost Z_v=+1 on C, -1 on E, 0 on U. Use the previous native real-kernel stationary skinny-tree decomposition: for any nonzero h in K, the root measure is |h_v|/||h||_1, each actual row transports opposite absolute sign masses to distinct other materials, and each nonroot material spawns one partner through each of its two forward rows. For depth k with 4k<g, the actual skinny tree has T_k=3*2^k-2 distinct material coordinates. Its uniformly selected node at each fixed level has marginal |h_v|/||h||_1. These facts were proved independently in the preceding C3 skinny-tree theorem and follow from actual row sign balance and the stationary nonbacktracking flow.

If every physical skinny tree of this depth has strictly positive total cost Z, then the integer minimum over all such tree costs is at least 1. The h-dependent expected tree cost is

    T_k (||h_C||_1-||h_E||_1) / ||h||_1.

Thus for all nonzero h in K,

    ||h_C||_1-||h_E||_1 >= ||h||_1/T_k >0.                 (1)

The zero cost on U is essential: no information from erased coordinates is assumed. Given a possible error/erasure mark mask, the minimum tree cost is mechanically checkable by the prior O(N k) dynamic program with the ternary costs; if the true mark mask is unknown this is only a sufficient condition, not a certificate produced from the received values.

For any other affine x=x*+h, on observing only C union E the triangle inequality gives

    ||b-x||_{1,C union E}
      >= ||b-x*||_{1,C union E} + ||h_C||_1-||h_E||_1
      > ||b-x*||_{1,C union E}.

Therefore x* is the unique optimum of the ordinary LP

    minimize sum_{i in observed} s_i
    subject to Ax=1,
      s_i>=x_i-b_i, s_i>=b_i-x_i for observed i.

No auxiliary variable or mismatch penalty is imposed on the erased materials. Under (1) the objective is coercive on the affine solution space by the same strict uniform inequality, and the feasible true x* directly attains the optimum. Standard exact rational linear programming applies. When x* is Boolean, verify the actual original row counts exactly one and all Boolean entries, giving a true native exact word of weight N/3. Failure to verify is UNKNOWN globally. The algorithm is not given the true sets C and E separately: it only knows which materials were observed, and uses their supplied values.

More generally if all skinny-tree costs are at least m>0, the right side of (1) improves to (m/T_k)||h||_1. If there is additional dense l1 tail noise on the otherwise-correct observed coordinates, comparing the objective to x* exactly as in the earlier robust-tail proof bounds the l1 optimizer error by 2 times that tail norm divided by m/T_k. No noise penalty or bound is needed on the erased coordinates.

## 2. Explicit independent 5 percent errors plus 20 percent erasures

Assume marks on distinct actual materials are independent. For each material the probability of corrupted observation is at most 1/20=0.05 and the combined probability of corruption or erasure is at most 1/4=0.25. In particular independent marks with unconditional error probability 5 percent and erasure probability 20 percent meet the premise; these are fractions of all materials, not a conditional error rate among observed coordinates. The ternary costs stochastically dominate iid Z with

    Pr[Z=-1]=1/20, Pr[Z=0]=1/5, Pr[Z=+1]=3/4.

By independent monotone coupling, failure of the positive-skinny-tree condition is no more likely than in this worst iid law. Error amplitudes are unrestricted after observing support.

Let X_t be the minimum cost of a depth-t skinny subtree rooted at a nonroot material with its incoming row excluded. By the actual full tree property 4k<g and independent marks, child subtrees in any particular radius-2k neighborhood are independent, with recurrence

    X_0=Z,
    X_{t+1}=Z+min(X_t^1,X_t^2)+min(X_t^3,X_t^4),

and the complete material root uses three such independent minima of depth k-1 children instead of two. All displayed random children are iid copies under the worst iid law. The recurrence follows because each forward row chooses one of two other materials, then their optimal subtrees. We do not assume independence across different root neighborhoods.

Take r=3 and M_t=E[r^(-X_t)]. Direct exact computation gives

    m0=M_0=(3/4)/3 + 1/5 + 3*(1/20)=3/5=.60.

A minimum of two independent Z values is +1 with probability (3/4)^2=9/16=.5625; -1 with probability 1-(19/20)^2=39/400=.0975; and 0 with probability (19/20)^2-(3/4)^2=17/50=.34. Therefore

    m_check=E[r^(-min(Z_1,Z_2))]
       =(9/16)/3 + 17/50 + 3*(39/400)
       =3/16 + 17/50 + 117/400
       =41/50=.82,
    M_1=m0*m_check^2.

For arbitrary t, r^(-min(X,Y))<=r^(-X)+r^(-Y); hence M_{t+1}<=4m0 M_t^2. Put a_t=4m0 M_t. Then a_{t+1}<=a_t^2, and this time

    a_1=(2m0*m_check)^2=(123/125)^2<1.

Thus for t>=1, a_t<=a_1^(2^(t-1)). By Markov applied to the nonnegative exponential moment of the complete root minimum R_k,

    Pr[R_k<=0] <= m0(2M_{k-1})^3
                <= (1/(8m0^2)) a_1^(3*2^(k-2)), k>=2.

All constants rational and exact. Union over N actual material roots, with k=floor((g-1)/4) on logarithmic-girth families g>=c ln N for any fixed c>0, gives probability of any nonpositive skinny tree tending to zero superpolynomially. The preceding LP therefore recovers any fixed true affine word with high probability over this independent mixed support law; observed corruptions can have arbitrary amplitude conditional on the marks, and erased values supply no signal. This is a sufficient universal constant pair, not an optimal error-erasure tradeoff or an adversarial joint-size guarantee.

## 3. Pure erasures: larger threshold and direct peeling

Suppose now there are no corrupted observations and each actual material independently is erased with probability at most rho. Every observed coordinate is a true value from the same affine target. An all-erased physical skinny tree provides a potential local obstruction to propagation. Conversely if no material root admits an all-erased skinny tree of depth k, then elementary one-unknown row peeling completes:

    start with observed coordinates;
    whenever an actual row has exactly one unknown coordinate, set it to
    1 minus the sum of its two known coordinates;
    repeat until no such row remains.

Under the true-affine premise every newly set value is that of x*, by exact induction. If the procedure stops with nonempty unknown material set V, every actual row touching V contains at least two unknown materials (otherwise it would be processed). From ANY root in V, in all three rows choose another material in V, then recursively at every nonroot material use both forward rows and choose another V material. Through depth k, 4k<g ensures all coordinates are distinct. This constructs an all-erased skinny tree of that depth, contradiction. Thus absence of any such tree guarantees all variables are recovered. This also proves uniqueness of an affine extension from those observed values by the same deterministic propagation, or by the sign-flow support theorem. No LP is necessary in the pure erasure regime. Maintaining unknown counts on actual rows gives polynomial (indeed linear number of incidence updates) exact arithmetic; direct final Boolean/row verification remains mandatory for native YES.

It remains to bound the all-erased tree probability. Couple independent erasure probabilities at most rho to iid rho. In the actual radius-2k tree, let Q_t be the probability a depth-t skinny subtree rooted at a nonroot material (incoming row excluded) can consist entirely of erased materials. Its root must be erased, and for each of the two forward rows at least one of its two child subtrees must be all-erased. Independence of the actual disjoint subtrees gives

    Q_0=rho,
    Q_{t+1}=rho [1-(1-Q_t)^2]^2
             =rho Q_t^2 (2-Q_t)^2.

At a complete root of depth k the probability is exactly rho [1-(1-Q_{k-1})^2]^3. For 0<=q<=1,

    max q(2-q)^2 = 32/27,

as follows by differentiating: derivative (2-q)(2-3q) vanishes at q=2/3, and comparison with endpoints gives the maximum. Thus if rho<27/32, the recurrence obeys Q_{t+1}<=(32rho/27) Q_t, with a fixed factor strictly smaller than one. This forces Q_t to zero. For rho>0 choose a fixed t0 (depending only on rho) with 4rho Q_{t0}<=1/2. Since Q_{t+1}<=4rho Q_t^2, the rescaled sequence B_t=4rho Q_t then satisfies B_{t+1}<=B_t^2 and decays double exponentially after t0. For rho=0 there are no erasures, immediate. The complete root probability is bounded by rho (2Q_{k-1})^3, hence for all sufficiently large k is <=constant(rho) exp(-constant(rho) 2^k). Union over N roots, taking k=floor((g-1)/4) on any actual logarithmic-girth family, tends to zero superpolynomially.

Therefore for any fixed pure independent erasure probability strictly below 27/32 (84.375 percent), a supplied partial true affine word can be exactly completed with high probability by elementary actual-row peeling. No assertion is made at equality, for arbitrary correlated erasures of comparable size, or for partial bits not known to be correct.

## 4. Provenance and limits

The skinny-tree decomposition and recursive local-optimality principle are classical in LDPC LP decoding, notably Arora-Daskalakis-Steurer, *Message-passing algorithms and improved LP decoding*, IEEE Transactions on Information Theory 58(12), 2012, primary author PDF https://www.dsteurer.org/paper/lpdecoding.pdf . The pure-erasure recurrence is the usual (3,3)-regular binary-erasure density evolution / peeling threshold; no claim of novelty for that classical threshold. Its application and proof here use the actual physical affine row equations, exact real sign-flow for mixed arbitrary magnitudes, and direct exact-one physical backfill.

Neither independent mixed marks nor correctly observed partial targets have been acquired from an arbitrary native YES inventory. The previously proved expanding logarithmic-girth D=2 Hamming-far seed is exactly a boundary to replacing these premises by vanishing defect alone. The work does not establish a general NP, QP, BPP or arbitrary fixed-gap solver.
