# C2: curved fibres without a common real pole

On the full q-ary subtable of depth m (q=2^20) from [the rotating proof](../c2-rotating/README.md), let t denote vertical leaves, s horizontal addresses. Let x₀' be one height-zero anchor, and D_t the maximum distance to x₀' over rows hit by **some** s at t. It is positive, since every anchor is hit. Assume in each fibre the centres lie in a plane through o_t and the radii satisfy

    R_{s,t}² = |c_{s,t}−o_t|² − β_t,     |β_t| ≥ D_t² exp(−K√m).

Signs and all parameters may change with t, K fixed. Then the **data alone** require Ω_K(m^{3/2}) rational bits. It suffices that a fixed positive fraction of fibres satisfy the hypothesis. In particular a full depth-d even table has cost Ω_K(d^{3/2}) under this condition on its subtable, m=Θ(d).

**Example without a sample hypothesis.** Centres may run over arbitrary circles of radii r_t>0, common query radius R_t within each fibre, as long as

    |r_t−R_t| ≥ exp(−K√m) (r_t+R_t).

Indeed D_t≤2(r_t+R_t) and β_t=r_t²−R_t², so one can enlarge K by a constant. This allows both sides of tangency, vastly differing scales, planes and circle locations unrelated across t. When β_t>0 and centres affinely span their plane, **there is no real pole whatsoever** giving rank ≤2 as in [the moving-pole theorem](../c2-moving/README.md): any such pole must be in the plane or the translated centres already span three dimensions. In-plane the last entry |c−p|²−R², expressed in c−p, has nonzero constant |p−o_t|²+β_t, making the rank three. When β_t<0 this theorem does not require annular conditioning on the sample for the real poles. Tangency and unrestricted radii remain outside this claim.

## A projective denominator without a change of metric

Suppress t. The test is

    |x−o|²+β − 2(c−o)·(x−o) < 0.

Its score is in a three-space of linear forms in X=(1,x,|x|²). We choose another form Q in that space. For β>0 take Q=|x−o|²+β. For β<0 choose p uniformly on the circle of radius √(−β) in the centre plane about o and take Q=|x−p|². This is in the space because p−o lies in the plane. Almost surely it is positive on all finitely many data.

Suppose b=o(m^{3/2}) data bits, with b=Ω(m) by anchor count. Group the eligible t by dyadic D_t, O(1+b) choices since the maximum is attained by a rational sample pair. Keep a most populous bin T₀. Let H be the union of all rows hit in its fibres. Every x∈H has |x−x₀'|≤2D_t for every t∈T₀. Scale Q separately in each fibre by dividing by

    M_t² = ( |o_t−x₀'| + 2D_t + √|β_t| )².

Then Q≤1 throughout H. For a constant C₁=C₁(K) and all sufficiently large m we have, for any fixed x∈H,

    Pr{ Q_t(x) < exp(−C₁√m) } ≤ exp(−√m).

For β>0 the lower bound is deterministic: if |o−x₀'|>4D_t use |x−o|≥|o−x₀'|/2 and the β term; otherwise use β≥D_t² exp(−K√m). For β<0 let ρ=√|β|. When |o−x₀'|>2(2D_t+ρ), |x−p|≥|o−x₀'|/2. Otherwise M_t/ρ≤3(1+2 exp(K√m/2)). A ball of radius a<ρ/2 about any fixed x cuts at most O(a/ρ) of the uniform circle by chord length. Take a=M_t exp(−C₁√m/2), e.g. C₁=K+10.

Complete Q to a basis Q,A,F of the three-space and divide by Q. As in [the moving proof](../c2-moving/README.md), orient F to retain ≥half the addresses on one side, make comparisons strict by a small positive constant shift and then orient zero coefficients by a small perturbation. We have

    F(x)/Q(x) < L_s(a_t(x)),    a_t=A(x)/Q(x),

with affine L_s. The scores A,F,Q are linear forms in X, **not** necessarily ordinary Euclidean coordinates under inversion. We can take all their coefficients rational of O(b) bits. For each t keep the strict signs on all rows of retained cells, positivity everywhere, Q<2 on H and Q>exp(−C₁√m)/2 wherever the above lower test passed (use a slightly weaker dyadic threshold). These conditions are open. Eliminate the two coefficients of each L_s separately and apply the fixed-dimensional open-sector selection of [the signed proof](../c2-signed/README.md) to the 15 coefficients. No need to preserve the special expression for Q. Thus all positive spans, determinants and later constant-size algebraic expressions have O(b) log range.

## Selecting a path

Use h=⌈C√m⌉, E=exp(h/1000), with C large depending on K and the fixed constants. In particular every successful lower test gives Q≥1/E. Apply the density and span selection of [the signed proof](../c2-signed/README.md) with windows spaced **7h**, using start f and sites i,b₀,j,l,n at offsets h,2h,3h,4h,5h; require total log U increase o(m) through f+6h. The same estimates apply: there are six sites instead of five, the sibling estimate uses at most twelve scheduled steps per window with failure probability ≤8/q per step, total clipped log variation O(b), and all comparison spacings still ≥h.

An extra requirement before grouping is that, for fixed t, **every matched row** x_v=(I_v,t|v) along the horizontal path, and all anchors sampled at potential window starts, pass the lower test. Here and below x_v denotes the physical data point with the indicated label. This requirement does not use the random pole to choose the path or to draw representatives: pre-draw a uniform leaf in every block needed for any scheduled site, independently of the chart. For a fixed path, offset and pre-draw, the required list has O_q(m) entries in H, so the unconditional failure probability over the pole and draws is o(1). To avoid subtracting o(1) from an exponentially small sampling probability, use the following order:

1. Demand the matched-row tests along the whole path. Also demand in each child block of every potential start f that the fraction of **all** its anchor labels failing the lower test be <δ/8, with δ the availability density lower bound of the signed proof (take δ=1/2). This stronger preliminary condition fails with probability o(1) by the same single-row estimate, linearity and Markov over the random pole, then a union bound over O_q(m) blocks. For β>0 it is automatic.
2. The good path event of the signed proof has fixed positive probability for every fixed chart, so it survives intersection with these preliminary conditions. On its good windows, each required representative has availability density ≥δ/4, leaving ≥δ/8 after imposing the anchor test at starts. Now average over the pre-draws as in the signed proof; success costs only exp(−O_q(m/h)). This argument allows the retained address sets and the good windows themselves to depend on the pole.
3. Group by common representative orders and proxy bins in the fixed chart parameters as usual. The polynomial loss of selecting T₀ is harmless. We obtain a T of relative mass ≥exp(−h/10), Θ(m/h) common windows, and t₀∈T. All sampled start representatives are available and pass the lower test throughout T. Every matched x_v has Q_t(x_v)≥1/E at matching t. Every actual test row used for an occupied prefix belongs to H, so Q_t(x_v)≤2 even on a miss. No lower bound on Q_t at a miss is needed.

Use the local chord A₀,B₀ chosen in original Euclidean coordinates at f, and the common signed proxy levels g_v,W_v from the moving proof. For clarity the letter A without subscript denotes a numerator, not an anchor. In particular for v=j,l,n we have W_v/g_v≤exp(o(h)), g_v/W_f≥exp(h−o(h)), and likewise g_l/W_j,g_n/W_l≥exp(h−o(h)). The bracketing and secant proof needs only affine comparisons in the two projected coordinates. Its linear residual

    N_t = Q_t Φ_t(a_t) − F_t

uses the reference secant Φ_t through A₀,B₀. It vanishes on both and satisfies g_v/E≤N_t(x_v)≤E W_v on matches, N_t(x_v)≤E W_f on misses, |N_t|≤E W_v on the sampled start anchors. These bounds hold before choosing a common metric.

## First force radial growth, in the original chart

Write O=(A₀+B₀)/2, ℓ=|B₀−A₀|/2 and R=max |x−O| on the sampled start anchors; ℓ≤R/4. Use the original-chart scale lemma in the moving proof with κ=0.01, grouping by sign and dyadic magnitude c of the quadratic coefficient and dividing by its absolute value. The zero bin is exceptional. Set G_v=g_v/(2cE²), M_v=E²W_v/c (here M_v is a scale, not the earlier denominator normalization). Outside the magnitude exceptions,

    r_v=|x_v−O| > exp(κm) max(R,√M_v),       v=j,l,n.

Indeed the scale lemma bounds the number of **all** prefixes failing this inequality, including the √M_v term, by O((1+b) exp(2κm) M_v/G_v) per bin. Now in this one original chart the residual divided by the coefficient magnitude is

    2P_t·Z_v + σ(r_v²−ℓ²),

where Z_v is the orthogonal projection of x_v−O off the chord and σ is fixed in the bin. Thus z_v=|Z_v|>0 and the planar support S at Z_v/z_v has sign −σ and |S| comparable to r_v²/z_v. Its maximizers all lie in the matching prefix. Apply the signed normal-arc marks at j, and discard the two perpendicular-extreme descendants at j→l and l→n as in the rotating proof. The normal arcs give comparable **absolute supports** throughout this j-prefix. Hence

    r_l²/r_j² ≳ z_l/z_j ≥ G_l/(4M_j),
    r_n²/r_l² ≳ z_n/z_l ≥ G_n/(4M_l).

Both right sides grow exponentially in h. This step precedes any metric freezing: it is not inferred from projection ratios alone. Bins with ≤2 occupied j-prefixes are discarded. As usual all these exclusions have vanishing mass relative to T, costing polynomial multiples of exp(h/10) times either exp(2κm+h/100) q^(−m/2) or q^(−h).

## Flatten only the transported horizontal numerator

Use x₀ a common sampled anchor from the smallest retained start, as in the moving proof. In increasing height order apply its determinant transport to j,l,n of each window with threshold exp(κm/6): at most O(1+b/m)=o(m/h) exceptional windows per path, and after three substitutions the hull multiplier from strictly earlier windows is ≤exp(κm/2). Denominators L_{v+1}(t₀) are now differences of two rational projected coordinates with O(b) bits. Fix one t* for every b₀-prefix before looking at its descendants. The functional A_*−a_*(x₀)Q_* vanishes at x₀ and on the previous normalized vectors has absolute value ≤2E by bracketing and matching. Transport gives

    |A_*(x_v)−a_*(x₀)Q_*(x_v)| ≤ 2E exp(κm/2) L_{v+1}(t₀).

Define H₀(x)=A_*(x)−a_*(A₀)Q_*(x). The shift costs at most 4L_{v+1}(t₀) since Q_*≤2 and both anchors are bracketed. Meanwhile |H₀(B₀)|≥E^(−1) exp(−o(m)) L_f(t₀). The window span bound therefore gives

    H₀(A₀)=0,   H₀(B₀)≠0,   |H₀(x_v)|/|H₀(B₀)| ≤ exp(0.6κm).

This uses no lower bound on Q_* at these future sites.

If H₀ is affine take the identity chart. Otherwise H₀=λ(|x−A₀|²−d·(x−A₀)). Write a=|x_n−A₀| and s=|B₀−A₀|, so a/s≥exp(κm)/4. If |d|≤a/2 then the ratio at n is ≥a²/[2(s²+as/2)], impossible. Thus |d|>a/2 on every surviving path. The antipode p=A₀+d of A₀ on this auxiliary sphere is far from A₀,B₀,x_j,x_l, since r_j≪r_l≪r_n with ratios tending to zero. Use

    y=|d|² (x−p)/|x−p|²,      w=|x−p|²/|d|².

These choices are fixed by the b₀-prefix; if d=0 or p=B₀ the prefix cannot have a surviving path. At the four listed sites w=1+o(1). In particular their pair distances change by factors 1+o(1). The form H₀/w is affine in y, since H₀(p)=0. All residuals N_t/w are quadratic-affine with scalar quadratic term as usual, regardless of whether p is a pole of any original fibre.

Let O',e' be the midpoint and unit direction of the transformed chord. For the linear part u of H₀/w the ratio estimate yields

    |u·(y(x_v)−O')| / |u·e'| ≤ O(exp(0.6κm)) s = o(r_v),     v=j,l.

Consequently projecting onto u⊥ along e' gives projected lengths (1+o(1))r_v. This is the same invertible planar metric change as in the moving proof.

## The second support test

Within each b₀-prefix, group the transformed residuals by their new quadratic coefficients. Use the small-radius and zero-bin count of the moving proof on j,l **only at rows where 1/2≤w≤2 and the transformed half-chord is at most half the transformed radius**. These are prefix-determined row tests, and every surviving path satisfies them. A pole coincident with a different test point is immaterial: only valid rows are evaluated, while transformations of the residual coefficients themselves are always defined. Each valid row separates its entire matching population from outsiders in its bin, because division by w at that row is common to all residuals. Thus even for arc marking one needs only the arcs belonging to valid j-prefixes; other points of the planar polygon may be left in place. If there are at most two valid j-prefixes discard both. Otherwise strict separation makes the polygon two-dimensional.

The zero-bin count and exclusion of transformed squared radii ≤40 times the new M_v cost at most poly(m) exp(h/100) such prefixes per b₀-prefix. The signed arc marks at j cost poly(m) more. All are negligible after summing, since j−b₀=h and T has mass ≥exp(−h/10). All marked lists are determined before sampling a path. Outside them the transformed absolute supports are comparable at j,l while each is comparable to the transformed squared radius divided by the projected length, hence to r_v. This contradicts the already established r_l/r_j→∞ on any window surviving the determinant test. No comparison of unknown query radii or of different poles is being assumed.
