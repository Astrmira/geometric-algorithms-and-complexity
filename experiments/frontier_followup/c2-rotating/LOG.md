# Logarithmic windows: Ω(d²/log d) on the same rotating fibres

This strengthens the [rotating-line bound](README.md) to **Ω(d²/log d)**, with the identical hypotheses and one-sided corollaries. It replaces the random path and secant estimates there. The rest is the same two-chord argument, with changes detailed below. No assumption is added on how a line rotates. Natural logarithms are used.

Assume b=o(m²/log m), with the same q=2^20, anchors and coordinates as before. Put h=⌈C log m⌉ for a sufficiently large *fixed* C. In [m/2,9m/10] place Θ(m/h) windows of length 10h. For a window starting at f, its four sites i,h₂,j,l are to be selected one each in the bands

    [f+2h,f+3h), [f+4h,f+5h), [f+6h,f+7h), [f+8h,f+9h).

The following quantities are for a fixed vertical leaf t until the grouping step.

## Two true spans and their cheap proxies

On a horizontal block I, write L for anchor a-span and S for the span of the slopes of their actual supporting lines L_s. Put U=LS. All three quantities are monotone. The sum of U over the children is ≤U by disjoint ordered spans, and all internal quantities have O(b) log range. For a cheap proxy take one predetermined anchor from each child, use their a-span L̂, and for Ŝ take the largest minus smallest slope of secants between these representatives. Put Û=L̂Ŝ. These are positive and bounded above by the true spans/products. The actual anchors of any child having two siblings on both sides have **both** spans bounded by the proxies of the parent: bracket by representatives, and bracket supporting slopes by secants from the two earlier and two later representatives. This is why it is harmless that the proxies omit extreme slopes.

Write U_v=U(I_v) etc. At a visited block I_v define its severity

    M_v = log[L_v/min_{child K} L̂(K)] + log[S_v/min_{child K} Ŝ(K)].

For a uniform horizontal path, conditional on arrival at I_v, with probability at least p=1/(2q) the next two steps satisfy

    log(U_v/U_{v−2}) ≥ M_v/2.

Indeed take a child realizing the larger log loss, then one of its interior children as above. This argument does not suppose that the two minima occur together.

## Why a band supplies a usable site

Fix a band [a,a+h), and set u=a−h+1. With probability 1−o(1) simultaneously over all scheduled bands,

    D_v=log(U_v/U_u) ≥ h/2       (a≤v<a+h),

by the child-sum bound and Markov applied to U_u/U_a, whose expectation is at most q^(−h+1). Call a position bad if M_v>D_v/2. We show that only a small fraction can be bad. The difficulty is that D_v is known only after revealing the future of this path.

### Retrospective threshold by a forward scan

Fix the actual scale of the terminal block **by a union bound**, not conditioning: there are O(1+b) integer guesses z=floor(log U_u), with a universal constant from the bit bound. For a fixed guess, use the predictable trials

    M_v > (log U_v−z−1)/2,       log U_v−z ≥ h/2

in decreasing v of one parity. As before, a trial succeeds if its actual two-step drop is at least M_v/2. If the guess is right, every bad position in that parity is tried. Also every success at a tried position drops log U by at least (D_v−1)/4 ≥ D_v/5 for large m. Hence the number of successes is ≤C₀ log m by the geometric decrease from O(b) to h/2. This bound is deterministic for the right guess; it need not hold for wrong guesses. The probability of ≥h/10 trials and ≤C₀ log m successes for **any** guess, parity or band is o(1). Indeed for the first r=⌊h/10⌋ trials, the expected exponential of minus their success count is ≤(1−p+p/e)^r by conditional expectation (if trials stop early pad by successes). Multiply by exp(C₀ log m) and union bound over polynomially many choices, taking C large. So each band has ≤h/5 bad sites. The same trial argument with one-step events of conditional failure probability ≤8/q shows that at least half of every band has I_v and I_{v−1} each with ≥4 siblings on both sides in their parents (apply to individual steps with failure threshold 1/5, then union bound). Thus a nonbad site with both interior conditions exists in each band.

Retain only windows where I_f itself has ≥4 siblings on both sides, L̂(I_f)≥exp(−o(m)) L_f, and log(U_{f+10h}/U_f)=o(m). The first condition loses only 8/q expected fraction. For the second, if log(L_f/L̂_f)>ρ m then an interior next step pays this loss with probability ≥1/2. The expected number of such windows is O(b/(ρ m)), as is the deterministic number failing the last condition at tolerance ρ m, by telescoping. For slowly vanishing ρ these are o(m/h). Averaging fixes one path working on ≥90% of windows for a positive fraction of vertical leaves.

## Group and certify

For every visited parent and its children group by the order of their representatives and the dyadic bins of their proxy spans. The costs are polynomial: signs and magnitudes follow by bounded-degree tests on u,V after clearing a-differences as in the main note. The exponent depends only on fixed dimensions and degrees, not on C. In particular one may group all pairwise differences and all differences of secant slopes. Take T of relative size at least m^(−K) and select retained windows and nonbad sites using a single t₀ in T. The true quantities S,U and the actual L_s **need not transfer**. Further increase C if needed so m^(K+10) q^(−h)=o(1); the selection proof holds for that fixed C.

Use the same global chord as in the main note; for the local chord take two representatives in I_f at mutual distance ≤diam(I_f)/4 **with projected separation ≥exp(−o(m))L_f**. To ensure this, at the window start also require min L̂(K) over children K of I_f to be ≥exp(−o(m)) L_f. This costs o(m/h) windows by the two-step trial for M_f with tolerance ρ m and the identical telescoping expectation. Choose two representatives from alternating children as in the main note; an intervening child gives the separation for t₀, and the proxy minimum transfers to T.

For each chosen site define, using only the proxies at t₀,

    g_v = (min L̂(K))(min Ŝ(K))/8    (children K of I_v),
    W_v = 8 Û(I_{v+1}).

Also use W_f=8 Û(I_{f+1}). Then for every previous tested site w or the current start f,

    g_v/W_w ≥ exp(h/4)/64,

since g_v=U_v exp(−M_v)/8 ≥ √(U_v U_u)/8 and W_w≤8U_u. Also W_v/g_v ≤exp(o(m)) by the retained window's total U range.

The quotient inequalities of the main note now hold with parent anchor radius R taken over **I_v** instead of I_{v+1}. Here f in subscripts denotes window start, not the vertical coordinate f(p). To see this, detrend by the reference secant in the (a,f) plane. All anchors in I_v have supporting slopes bracketed by the outer secants of the parent representatives, and lie within their a-span. Their deficits in absolute value are bounded by the parent proxy product by comparing to a reference endpoint. The matching point has a between the nearest outsiders. Compare its f to the nonhit line of a representative two siblings to the left of I_v; this representative and its slope also lie within those same bounds, so its deficit is at most the parent proxy product at the test location. For a miss, the two reference lines dominate their secant off the reference interval, while inside they are within W_f by the same argument at I_f (globally, both reference endpoints are in I_f as well).

For the lower bound if a≥a_A, use the matched line in a sibling left of I_{v−1} with two whole siblings K₁,K₂ in between, in that order. At the rightmost K₁ representative this line is below the chain, and its slope is below the minimum K₁ representative secant slope. Subsequent chain slopes are at least the maximum K₁ representative secant slope, giving a deficit ≥Ŝ(K₁)L̂(K₂) at A, persisting along the reference secant. Reflect for a<a_A. All proxy factors transfer within two via dyadic grouping; the constants above allow this.

Use the main note's magnitude, arc and two-extreme counts verbatim with these g,W. The only bracketing change for the rotation estimate is that |u·(p_v−O)| is bounded by L̂(I_{v+1}) at the current t, hence by twice L_{f+10h} at t₀. Together with the local chord separation at t₀ transferred by the intervening child proxy and |A−B|≤2R_v, this gives the same exp(o(m))R_v bound after division by |u·e|. There are Θ(m/h) retained windows, so the chosen global log r increase is O(bh/m)=o(m). The frozen metric contradiction follows unchanged.
