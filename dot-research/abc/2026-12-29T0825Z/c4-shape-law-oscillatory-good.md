# Oscillatory endpoint curvature need not have bounded variation for linear ellipse nets

A corollary of the individual-law balanced-secant theorem `c4-shape-law-balance.md`: the sufficient endpoint condition only requires the deficit w(t)=m_lambda−g''(e±t) to be **comparable to** a nondecreasing dyadically doubling positive function W(t). The deficit itself need not be monotone or of bounded variation. Indeed the actual drop density is comparable to H(t)=t+w(t), hence also to H0(t)=t+W(t). The latter has the middle-half mass bound from the previous proof; fixed multiplicative comparability transfers it to the actual drop measure. The source's linear-net proof then applies.

For a concrete family, let 0<alpha<1 and beta≥alpha, and set on a sufficiently short interval

    w(t)=c t^alpha [2+sin(t^(−beta))],  t>0,
    w(0)=0,  g''(t)=m_lambda−w(t),  g'(0)=−lambda.

Integrate twice. This fixed C² law obeys the critical curvature and slope budgets after shortening (w is continuous and nonnegative, and at most 3c t^alpha). The deficit satisfies c t^alpha≤w(t)≤3c t^alpha, so the comparison model W=t^alpha is nondecreasing and dyadically doubling. The primal and dual strong-net upper bounds are O(R), and the same inherited hereditary union-complexity conclusion holds.

Nevertheless g'' is **not of bounded variation** near the endpoint when beta≥alpha. Take the alternating points

    u_n=(π/2+2πn)^(−1/beta),
    v_n=(3π/2+2πn)^(−1/beta).

They satisfy u_n>v_n>u_(n+1). At these points w(u_n)=3c u_n^alpha and w(v_n)=c v_n^alpha, so their differences are at least 2c v_n^alpha. The sum diverges because v_n^alpha is comparable to n^(−alpha/beta) and alpha/beta≤1. Thus g'' has infinite total variation and its distributional derivative is not a finite signed measure on that endpoint neighborhood. In particular the third weak derivative is not integrable over that interval.

This exhibits a family of good fixed shape laws rougher than many bad laws excluded by the sharp class-level endpoint theorem. It is the normalized drop distribution, not the mere existence of oscillations or bounded total variation of curvature, that controls this particular secant-balance method. No new necessity theorem for linear nets is claimed.
