# A positive signed-mass mode lower gives a direct full-chart guard certificate

2026-12-28. Graph/C3/B4/C4. Concise refinement of the full-period Walsh mode theorem and guarded exact DP certificate. It does not require solving ANY residual mode optimum or optimizing an indicator LP. No new actual data or generic good signed mass.

Use a verified full affine odd phase chart with normal space V, actual nonnegative objective Q (e.g. Q3 or 4Q3), and an existing exact nonnegative indicator identity

    Q = beta_0 + sum_j lambda_j I_(U_j,e_j),
    beta_0>=0, lambda_j>=0.

For the native count-three objective this is supplied by summing the original actual row forbidden-phase predicates: every row is odd on the chart, so count-three is one actual rank<=2 phase indicator, its degenerate constant/unary version, or zero. Thus the starting rank cap r0<=2 is verified directly, not an LP optimum assumption.

Choose any measured normal mode subspace H, rank k, with a fixed linear complement L. For each eta in H* the restricted objective on the independent residual functional is exactly

    Q_eta = C_eta + sum_(a in L minus zero) c_(eta,a) chi_a.

The coefficients are obtained by the exact signed aggregate (in a full-period dictionary, full-coset Walsh transform). For a mode eta with positive signed-mass lower

    ell_eta = C_eta - sum_a |c_(eta,a)| >0,

there is an elementary exact nonnegative identity

    Q_eta = ell_eta
            + sum_(a:c_(eta,a)!=0)
                2 |c_(eta,a)| I_{ chi_a = sign(c_(eta,a)) }.

Indeed |c|+c chi_a equals two |c| when chi_a has the stated sign and zero otherwise. This is a direct coefficient identity on the entire residual mode, irrespective of dependencies between its residual normals; each added term is genuine unary.

To turn it into one full-chart identity, use the partition sum_eta I_(H,eta)=1. For every mode with ell_eta>0 replace its guarded expression I_(H,eta) Q by the displayed signed-mass identity multiplied by I_(H,eta). For other modes, simply keep I_(H,eta) times the ORIGINAL nonnegative Q identity. Thus no minimum, feasible target, or additional certificate on the other modes is needed. Every product of two compatible affine phase indicators is one full indicator on the sum of their normal subspaces; incompatible prescriptions give identically zero and are omitted. For the losing residual unary terms H and a are independent because a lies in the fixed complement. All resulting terms are nonnegative and the full identity holds pointwise on the ORIGINAL chart, not merely after any branch pin. The introduced virtual Fourier coefficients cancel exactly by finite character independence.

In particular for every excluded mode eta this identity includes the positive multiplier ell_eta I_(H,eta). Every true Q=0 target avoids that mode. If k=1 this is a necessary unary pin on the chosen hub direction. No assumption that the measured period itself must be pinned: the sign of its phase is derived solely from the positive signed-mass lower. All resulting atom ranks are at most

    k + max(1,r0),

because excluded residual terms are unary and other-mode terms guard original rank<=r0 indicators. Finite full-mode count 2^k, and polynomial size in a full-period dictionary since 2^k<=number of labels plus one. This is not an exact optimum certificate in general; the guarded exact DP theorem gives the stronger optimum surplus when needed.

Measured context only (root's separately verified raw chart): one losing full-hub mode had Q4=4Q3 constant 39972 and nonconstant absolute coefficient mass 11880, hence ell_eta=28092>0, or 7023 in Q3 units. This proof would supply that losing hub phase coefficient in a full original chart positive indicator certificate of rank at most three, without either mode's DP. Root's separate exact guarded solver certificate gives the stronger losing optimum Q4=30936 instead. The mode naming depends on the verified affine origin, and physical offsets must be kept; no hidden preferred zero/one convention. No actual new certificate run claimed here.

A positive odd-chart guard is necessary only for exact target coverage of that chart. If the full raw chart was used, B4 robust transport can consider this coefficient identity with independently verified actual witness charges; no arbitrary legal nonodd lower follows from the guard itself. C4 full-period objective signs, B4 phase indicators, and prior Graph/C3/C7 guarded objective extraction credited. No generic full period or favorable signed-mass inequality.
