# Quasianalyticity dichotomy for fixed one-dimensional ball-center carriers
Status: exact class-level theorem in ordinary R³ geometry; analyticity versus smoothness is a genuine strong-net phase boundary. The nonquasianalytic side uses a fixed regular embedded curve on a circular cylinder and actual CONGRUENT unit balls, not shells. This does not assert all nonquasianalytic curves are hard.

## Statement
Let M_0=1, M_j>0 be a log-convex weight sequence with M_j^(1/j)→infinity, write mu_j=M_j/M_(j-1). A scalar function is in the Roumieu class E^{M} on an open interval if its derivatives on every compact obey |f^(j)|<=C A^j M_j for some C,A>0. The Beurling class E_(M) instead requires such a C for every A>0. We use full derivative weights (the analytic sequence is j!, no extra factorial in the definition).

1. If sum_(j>=1) 1/mu_j diverges (quasianalytic), every FIXED curve c:[a,b]→R³ whose coordinates extend as E^{M} functions past the compact endpoints admits, for arbitrary positive-radius balls centered on the curve, strong nets of size O_c(R [1+ln(2+alpha(2R²))]), R=N/k, as in352. In particular no single such curve has a full-log worst-case lower along epsilon→0.
2. If the series converges, there EXISTS one fixed regular embedded curve of the stronger class E_(M), extending past its compact endpoints, lying on the unit circular cylinder. Its selected open unit balls, tangent to the same axis and sharing a fixed common interior point, attain Theta(epsilon^-1 ln(1/epsilon)) worst-case strong nets for every sufficiently small real epsilon. One curve works at all depths; the data stock can change with epsilon.
Thus the existence of a fixed center curve with full-log strong-net hardness within a given Denjoy–Carleman class is characterized exactly by its nonquasianalyticity. This is a quantifier over one fixed curve, not a uniform constant over all curves of the class. In particular the analytic/Gevrey phase is sharp: order 1 is sublog, every Gevrey order sigma>1 already allows congruent full log (indeed Beurling).

Classical analytic input: the Denjoy–Carleman theorem, as precisely stated with full derivative weights in Armin Rainer, *Ultradifferentiable extension theorems: a survey*, https://www.mat.univie.ac.at/~armin/publ/survey-UET.pdf , printed p.13, Theorem 3.6; p.14 Remark 3.8 records a strictly smaller nonquasianalytic weight. We prove the particular smaller-bump construction needed here directly, but do not claim those classical facts as novel.

## 1. Quasianalytic upper: finite-shift Wronskians suffice
Use the fixed function space V=span(1,c_1,c_2,c_3), dimension<=4 as in352. For each independent prefix basis, its Wronskian is a finite sum of products of finitely many derivatives of basis functions. Log-convexity and M_0=1 imply M_r M_s<=M_(r+s), by multiplying the increasing ratios. Thus the n-th derivative of a product of finitely many fixed-order derivatives has a bound C A^n M_(n+D) for some fixed D (sum of derivative shifts); use the Leibniz multinomial rule, absorbed in A. Finite sums of such terms remain in a common finite-shift class after adjusting constants: for shifts D'<=D, the ratio M_(n+D')/M_(n+D) is bounded above independently of n by positive monotonic ratios. This shifted sequence normalized by M_D stays log-convex, grows appropriately, and is quasianalytic since removing finitely many terms from the reciprocal-ratio sum preserves divergence. We do not require the original class closed under differentiation.

The Wronskian is not identically zero. Independence of globally defined functions gives independence of their germs at a fixed interior point by quasianalyticity: a linear combination with all zero derivatives is identically zero. Finite Gaussian elimination on jets therefore gives an adapted basis with strictly increasing finite vanishing orders d_i. The Wronskian normalized by t^(sum d_i - j(j-1)/2) has nonzero limit at the base point as t→0 from one side: factor each function column by t^(d_i), each derivative row of order k by t^(-k), and the remaining entries tend to the leading Taylor coefficient times (d_i)_k. When k>d_i the limit is zero by smoothness, as required by the falling factorial. Its determinant is a nonzero Vandermonde times the leading coefficients. Only finite Taylor jets are needed here; no convergent series or analyticity assumed.

A nonzero function in a quasianalytic class has finitely many distinct zeros on a compact interval lying inside its open domain: infinitely many would accumulate, and iterated Rolle gives every derivative zero at an accumulation point, contradicting quasianalyticity. Consequently all prefix Wronskians have finitely many zeros, so the finite Chebyshev partition and Rolle proof of352 apply verbatim. Nonconstant differences' derivatives also have finitely many zeros by the finite-shift quasianalytic classes, allowing the same tiny constant genericification. The physical halfspace repair and DS3 configuration argument of352 then gives the stated upper. Both Roumieu and Beurling curves satisfy it, since Beurling is a subclass. This proves the entire quasianalytic side.

## 2. A smaller compact bump from nonquasianalytic weights
Assume sum 1/mu_j<infinity. Choose positive numbers l_j increasing to infinity so slowly that sum l_j/mu_j<infinity. For example choose increasing cutoff indices where the tail of the reciprocal-ratio sum is at most 2^(-s)/(s+1)^2, and let l_j=s on each successive cutoff block (finite initial block harmless). Then the block contributions are summable. Set

    a_j=l_j/mu_j >0, T_j=prod_(i=1)^j 1/a_i = M_j / prod_(i=1)^j l_i.

The widths a_j are summable. Also (T_j/M_j)^(1/j)→0, since the Cesaro averages of ln l_i tend to infinity. We need no log-convexity of T.

Construct a compact smooth bump by infinite convolution of probability box densities b_i supported on intervals of length a_i, and one initial box b_0 of fixed length 1. The infinite convolution exists as the law of a sum of independent uniformly bounded variables, since the support halfwidths sum absolutely. For derivative order j, differentiate boxes 1 through j once each in the distributional sense, giving signed two-atom measures of total variation 2/a_i. The remaining b_0*b_(j+1) is continuous and bounded by 1, convolved with the probability law of the remaining tail. Thus the j-th distributional derivative is continuous and has uniform bound 2^j T_j. Since this holds at every order, the full convolution has a C∞ density with exactly these ordinary derivative bounds (successive continuous distribution derivatives give ordinary derivatives). It has nonnegative integral1 and compact support. Translate a point of positive value to zero, rescale its domain to lie in [-1,1], and normalize its value at zero to 1. We obtain a fixed compact smooth function psi with psi(0)=1,

    ||psi^(j)||_infty <= C^(j+1) T_j.                       (2)

For any fixed scaling and translation of this bump, (T_j/M_j)^(1/j)→0 gives all Beurling derivative norms finite. The next step controls a countably infinite collection of increasingly tiny supports, not just separate bumps.

## 3. Arbitrary-depth physical banks on the fixed unit cylinder, with distinct vertical parameters
Take the actual unit cylinder center chart

    c(u,v)=(u,v,Z(v)), Z(v)=sqrt(1-v²), g(v)=Z(v)-1,

near v=0, e.g. |u|,|v|<1/8. It has negative uniformly bounded g_vv, so351 supplies uniform constants kappa, K, L_min, L_max, beta on this fixed chart. Its tangent-to-axis radius sqrt(v²+Z(v)²) is identically 1, and all sufficiently near chart centers' balls contain q=(0,0,1). The chart has no u-dependence in its transverse component. All physical signs in351 can be applied with zero mixed error term.

Choose disjoint small open vertical intervals J_d⊂(0,1/8) accumulating only at 0 for d=1,2,..., each with positive length. For depth d work entirely inside J_d. Use the vertical code of351 shifted by v_base,d strictly inside J_d, with scale nu_d>0 small enough that all code values v_t and a surrounding margin lie in J_d. The anchor values w=v_(w_index) are the UNPERTURBED codes. The quantities h=nu_d B_v^(-i) and h_min=nu_d B_v^(-d) as in351. Enlarge the constant B_v once so that B_v>=5 and

    K/[2 L_min] * [2/(B_v-1)]² <= beta/8.

Instead of query vertical coordinate v_t, choose all distinct parameters

    v_(s,t) = v_t + eta_s,   eta_s=s delta_d,
    0<=eta_s<= h_min/[8(B_v-1)], delta_d>0.

Choose delta_d small as needed to stay within J_d. Distinct t fibers have original code separation at least (1-1/(B_v-1))h_min, so their perturbed groups disjoint. Distinct s within a t fiber are separated by delta_d. In the matching vertical block, |v_(s,t)-w|<=2h/(B_v-1). Outside, it is at least h/2 (subtract the maximal eta from the outside bound). Therefore all strict in/out tangent estimates (2) of351 still hold with a genuine sphere center (u_s,v_(s,t),Z(v_(s,t))).

Fix the horizontal radix B_x as in351 for this d and h_min. The data stock of rectangles uses u_s=alpha_d A_s, theta=alpha_d B_x^i/16, m=1-beta h², z=theta²/(2L), p=(u0+theta m,-z g'(w),z). At true actual query center c(u_s,v_(s,t)), its direct signed unit-ball power is exactly351 expression (4) with v_t replaced by v_(s,t) and the last u-error term identically zero. The same signs follow for every sufficiently small alpha_d>0. In particular arbitrarily reducing alpha_d causes no loss of the strict table: horizontal normalized differences are unchanged; the only remaining alpha-dependent normalized error, the nonnegative theta² term, is bounded above by the same small constant and tends to zero. The defect sign lower for outside already discards this nonnegative term. Thus alpha_d is entirely free to satisfy the forthcoming regularity constraints. The finite query set for this bank has all distinct vertical parameters even for the same t; it does not depend on alpha_d in its v values.

This establishes real congruent-ball incidence banks with arbitrary horizontal compression and prespecified distinct v nodes. No need to make their v nodes depend on their eventual horizontal amplitude.

## 4. Glue one fixed Beurling center curve through every bank
For each d, pick a common rho_d>0 so the closed intervals [v_(s,t)-rho_d, v_(s,t)+rho_d] for this finite bank are strictly inside J_d and pairwise disjoint. Across depths they are disjoint as well. These radii can be fixed completely before alpha_d. Put

    H_d = inf_(j>=0) [(rho_d/d)^j M_j/T_j] >0.              (3)

Positivity follows because the j-th root as j→infinity tends to infinity by the strict-smaller property in §2; the positive sequence tends to infinity, so its infimum is attained among finitely many indices (j=0 gives 1).

Choose alpha_d still smaller so max_s |u_s| <= 2^(-d) H_d, and small enough for the physical signs and any desired strip bound. Such positive alpha_d exists because finite A_s fixed. On the open extended v domain define

    u(v)=sum_(d,s,t) u_s psi((v-v_(s,t))/rho_d).

All supports disjoint, so each nonzero term is isolated and at the prescribed node u(v_(s,t))=u_s exactly. The function is smooth away from 0 and identically zero near and below the outer left side of the support bank. By (2)–(3), on the d-th group every derivative is bounded by

    |u^(j)(v)| <= 2^(-d) C^(j+1) d^(-j) M_j.              (4)

For every fixed j this tends to zero as d→infinity. Extending u and each derivative by zero at 0 gives actual C∞ smoothness: derivatives are continuous at 0, and inductively the derivative of the preceding extension at 0 is zero by the mean value theorem on (0,v), using continuous value at 0 and the derivative's sup tending to zero. There is no hidden analytic claim at the accumulation point.

For every A>0, all d large enough have C/d<=A, so (4) gives an A^j M_j bound uniformly on their supports. The finitely many earlier banks each satisfy a bounded A-norm because of (T_j/M_j)^(1/j)→0 and their fixed rho_d; take the finite maximum. Therefore u is in Beurling E_(M) on an interval extending past both chosen compact endpoints. We may further shrink amplitudes to make any finite collection of C^k seminorms as small as desired, while preserving the exact table signs.

The fixed center curve is

    gamma(v)=(u(v),v,sqrt(1-v²)).

It is embedded and regular since its second coordinate is exactly v. The other cylinder coordinate is analytic. In the nonquasianalytic case every analytic function on an open interval belongs to E_(M) on each compact: monotonic mu_j combined with convergence of sum 1/mu_j implies mu_j/j→infinity (the block from ceil(j/2) through j contributes at least (j/2)/mu_j, tending to zero). Hence for every A>0, M_j/j! eventually dominates A^j up to a positive constant, by multiplying the ratios mu_j/j. The Cauchy factorial derivative bound for real analytic functions on a compact interval then implies the Beurling condition. Thus gamma itself is a Beurling regular embedded curve.

At every node of every depth its exact center is the true unit-ball center of §3. Main note49 §4/45 §2 or arXiv:2612.15139v2 §2 transfers these actual aligned dyadic rectangle tables to the full-log strong-net lower for every sufficiently small real epsilon. This uses the appropriate finite data stock at that threshold; there is just one fixed gamma containing all banks. The usual upper applies. All query balls are actual radius1 with the same x-axis tangent, and all centers near q so it is a common interior point. This completes the nonquasianalytic side.

## 5. Additional consequences and precise limits
For M_j=(j!)^sigma, the sum is sum 1/j^sigma. Thus every sigma>1 admits a fixed Gevrey-sigma curve (even Beurling), radius1 balls and common line; sigma=1 analytic (or its smaller Beurling class) satisfies the sublog upper. This is not an assertion about each curve in a nonquasianalytic class: planar curves still linear. It characterizes exactly the possibility of full-log hardness on a single fixed curve. Nor does the theorem compare different curves chosen afresh for each epsilon.

The same interpolation argument works inside any fixed C∞ center surface with a point of nonzero normal curvature using351's graph c(u,v), with its varying actual tangent radii. Use the same distinct v perturbations, shrink alpha_d to control the mixed u-error and preserve all signs, and smooth graph composition. This gives a fixed C∞ curve arbitrarily C^k-close (for any fixed finite k) to its planar v-slice, supporting full log. A merely C² center surface yields only a C² curve by this argument. The unit cylinder construction above is stronger for regularity and congruence and does not need any ultradifferentiable composition closure theorem, as Z(v) is independent of u.

This is separate from C1 polynomial simultaneous stock window and C2 short-bit questions. The amplitude choice (3) can be extremely tiny and is not a low-bit construction. No claim is made that all individual quasi-analytic curves have a linear net rather than352's almost-linear bound.

## Native controls
The independent exact outward-dyadic interval script checks depths 1–4 on the actual unit cylinder. It separates all perturbed vertical query nodes, certifies pairwise disjoint support intervals across distinct banks, evaluates direct true unit-ball powers at a finite positive alpha_max, and separately checks the exact normalized formula with its sole alpha-dependent square contribution allowed anywhere between zero and its alpha_max value. Thus the control certifies signs also for arbitrary smaller positive alpha, including amplitudes too tiny to materialize at a fixed dyadic precision. This is a geometric finite control; the Beurling derivative bounds and infinite gluing are established by §§2,4, not by truncating their all-order requirements.
