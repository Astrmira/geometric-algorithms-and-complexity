# A fixed C-infinity shape law, flat against the critical analytic law, with quartic complete physical palettes on a compact interval

Let actual translated axis-parallel ellipses have one prescribed physical shape per r:
    r(x-h)^2+(y-v)^2 < W(r)
(or ordinary closed), with no free-size dilation beyond that W. The complete shape palette must reproduce every actual stock trace by retaining a subset of r values from the given law.

**Theorem.** There exists a SINGLE positive C-infinity function W on a neighborhood of the compact interval [3/4,1], strictly decreasing with W/r also strictly decreasing (both physical axes monotone), with the following properties.

1. At r=1, W has exactly the same derivatives of EVERY order as the analytic outer-critical baseline W_0(r)=1/(4r). W can be chosen strictly convex. It differs from W_0 in every left neighborhood of 1; in particular it is not analytic there.
2. For every sufficiently large n and every initial left subinterval [1-delta,1] of its domain (however narrow), some n-point stock requires Omega(n^4) distinct actual permitted scales to reproduce all its traces. The same lower holds for only eta-heavy traces for each fixed eta in (0,1), and even if the scale palette may use the whole law domain, not just that subinterval.
3. This matches the general upper O(n^4) from the axis-aligned ellipse VC dimension. The stocks may be entirely rational and all designated witness signs are strict.

One may make W arbitrarily close to W_0 in any prescribed finite C^k norm by making the construction perturbations sufficiently small. Thus C-infinity regularity alone, even at a reference point whose entire formal Taylor jet is that of the simple analytic outer-critical law, cannot ensure cubic complete palettes. The finite-type/analytic hypothesis in the preceding fixed-analytic cubic theorem is genuinely stronger.

This strengthens the previous single C^{1,1} fixed-law quartic example without contradicting its same-hyperbola C² obstruction. The extra mechanism is that the STOCK carrier is allowed to vary with the scale block: a non-axis-aligned parabola becomes arbitrarily close to axis alignment. The one physical shape law does NOT change with the stock. All these are complete trace-palette statements, not point-hitting strong-net lower bounds; the stocks on a given parabola still have at most two trace intervals.

## 1. Nearly axis-aligned parabola and four roots: ratio-node location decouples from width sensitivity

For epsilon>0 use the rationally parameterizable parabola
    X_e(t)=(t²-e t, e t²+t).
Its quadratic-axis vector p=(1,e) and linear vector q=(-e,1) are independent. The normalized ellipse residual on this parabola is a quartic in t. Its leading and cubic coefficients are
    A(r,e)=r+e²>0,
    B(r,e)=2e(1-r).
The base quadratic coefficient from r x²+y² is r e²+1. The two linear coordinate coefficients C,D of an expanded actual ellipse contribute
    (C+eD)t²+(-eC+D)t.

Prescribe four real roots t_i=e z_i, with z_i bounded real numbers. Write T=sum_i z_i. Vieta requires
    eT=sum_i t_i=-B/A=2e(r-1)/(r+e²),
so, since e>0,
    r=R_e(T)=(2+e² T)/(2-T).                               (1)
For bounded T near zero this is strictly increasing and positive. Crucially, as e tends to zero the ratio function tends to
    R_0(T)=2/(2-T),
a nonconstant map whose derivative is bounded above and away from zero on any fixed compact T interval near zero. In particular four-root ratio separations chosen at the z_i scale remain bounded positively relative to their prescribed T separations as e becomes arbitrarily tiny. The stock coordinates themselves shrink in the root parameters, without collapsing these distinct r values.

For the actual physical ellipse with quartic A times the product of the four prescribed linear factors, write s_2,s_3,s_4 for the elementary symmetric sums of the t_i. The complete coefficient match is
    C+eD = A s_2-(r e²+1),
    -eC+D = -A s_3,
    E = A s_4.
The matrix has determinant 1+e²>0; solve C,D uniquely and set
    h=-C/(2r), v=-D/2, W_e= r h²+v²-E.                    (2)
This produces the true physical residual, not just a polynomial sign realization.

Since t_i=e z_i, the sums s_k are O(e^k) uniformly for z_i in a fixed bounded box. With r restricted to a fixed compact positive interval near one, the displayed equations give
    C=-1+O(e²), D=-e+O(e³),
    h=1/(2r)+O(e²), v=e/2+O(e³),
    W_e=1/(4r)+O(e²).                                      (3)
The constants are uniform for bounded z_i and r in that compact interval. Thus the required width values for ALL selected quadruple nodes converge arbitrarily fast to the baseline actual width W_0(r), while the prescribed four-root R_e(T) nodes stay separated as e->0. This is the key improvement over the fixed hyperbola construction, where changing root separations and width-variation curvature cannot be independently shrunk.

For small e, W_e>0 by (3); in the final stock witness containing negative blocks positivity also follows directly from its negative actual residual. Formula (2) determines physical ellipses exactly.

## 2. Separated finite blocks of ratio values, independently of epsilon

Choose disjoint open intervals
    J_b=(1-2^(-b),1-2^(-b-1)),   b=2,3,...
tending to 1 from the left, and integers m_b tending to infinity, for example m_b=b+4. All chosen ratio nodes of block b will be well inside J_b. Let
    d_b=dist(J_b,1)=2^(-b-1)>0.
For each b select m_b distinct ordered rational numbers z_1<...<z_m in a small bounded neighborhood of a negative value z0 such that all sums T of four distinct z_j have the following properties:
* their images R_0(T)=2/(2-T) are inside the interior of J_b, with positive distance from its endpoints;
* those images are all distinct.

One explicit choice uses four-sum Sidon integer labels L_j=j+M j²+M² j³+M³ j⁴ with M>4m⁴, as in the earlier quartic lower. Choose a rational interior center r_b of J_b and 4z0=2(r_b-1)/r_b. Set z_j=z0+xi L_j for a sufficiently small positive rational xi. Then all quartet sums are distinct by no-carry/Newton-identities and lie in the desired negative interval. All z_j can be kept in a fixed bounded box independent of b.

There are finitely many binom(m_b,4) ratio nodes in each block. Choose a positive radius delta_b smaller than one tenth of their minimum pairwise separation and their distances to the endpoints of J_b in the e=0 limit, and also smaller than d_b. For every sufficiently small positive e, all their actual ratio nodes r_I=R_e(sum_{j in I}z_j) stay inside those limit neighborhoods, and the closed radius-delta_b intervals about r_I remain pairwise disjoint and inside J_b. This follows directly from continuity at e=0 and finiteness for each fixed block. The block separation radius does NOT shrink further when we later make e arbitrarily small.

For each b now choose one sufficiently small positive rational e_b such that the above support disjointness holds and, for every quartet I in its block, the corresponding required actual width from (2) satisfies
    |W_I-W_0(r_I)| <= 2^(-b) delta_b^b d_b^b.               (4)
This is possible by the uniform convergence (3), with delta_b, d_b already fixed independently of e_b. If desired further require the amplitudes arbitrarily small compared with delta_b^2 and any prescribed finite powers delta_b^k; this only calls for making e_b smaller and has no effect on the physical ratio separations. All these nodes, widths and centers are rational for rational choices of z_j,e_b.

## 3. Interpolate the entire countable witness inventory by one smooth flat function

Fix one C-infinity bump psi on R with compact support [-1,1], psi(0)=1, 0<=psi<=1. There are standard explicit such bumps, e.g.
    psi(x)=exp(1-1/(1-x²)) for |x|<1 and zero otherwise.
Define for r<1
    H(r)= sum over blocks b and quartets I
       (W_I-W_0(r_I)) psi((r-r_I)/delta_b).
All bump supports are disjoint, both within each finite block and between blocks, and lie inside their respective J_b. Away from 1 this sum is locally finite. At each actual ratio node r_I, exactly its bump has value one, and the others vanish, so
    W(r)=W_0(r)+H(r)
agrees exactly with every prescribed actual width W_I.

Extend H by zero at and to the right of r=1, and outside the union of blocks on the left. For any fixed nonnegative integer k, a point on a level-b support has, by (4), derivative magnitude
    |H^(k)(r)| <= ||psi^(k)||_infinity 2^(-b) delta_b^(b-k) d_b^b.
For all sufficiently large b>k this is at most C_k d_b^b. On that block |1-r| lies between d_b and 2d_b. Hence for every fixed k and every fixed positive integer q, H^(k)(r)=o(|1-r|^q) as r tends to 1 from below. In particular all derivatives tend to zero and their successive difference quotient limits at 1 are zero. Induction on k proves the extension is genuinely C-infinity with every derivative at 1 zero. No numerical smoothness inference is made from the finite interpolations.

Furthermore choose e_b sufficiently small that every amplitude respectively times ||psi||, ||psi'||/delta_b, and ||psi''||/delta_b² is below a fixed tiny constant. This is possible by (3) simultaneously with (4), and disjoint supports mean the global C^0,C^1,C² perturbation obeys those bounds. On [3/4,1] the baseline W_0=1/(4r) is positive, has derivative uniformly negative, its quotient W_0/r=1/(4r²) has derivative uniformly negative, and its second derivative is uniformly positive. Thus W remains positive, both W and W/r remain strictly decreasing, and W remains strictly convex. By adding any finite additional derivative norm conditions before choosing the e_b one can also guarantee arbitrary closeness in that prescribed finite C^k norm. A neighborhood extension is already given by W_0 plus zero bump extension at either endpoint.

This is exactly one fixed smooth physical shape law defined by the whole countable set of finite witness banks. All stock banks below use this same W. There is no per-stock retuning of the law.

## 4. Quartic necessary complete palettes in each arbitrarily late block

For block b put two actual stock sites at a tiny gap around each root cluster center t_j=e_b z_j on its parabola X_(e_b). Choose the positive rational gap parameter eta in z-coordinates small enough that the clusters z_j +/- eta are disjoint, and the four-sum gap intervals
    (T_I-4 eta,T_I+4 eta)
are pairwise disjoint and remain in the prescribed ratio block under R_(e_b). This is possible since all center sums are distinct. The physical t gaps are just e_b times those gaps. There are 2m_b distinct stock points, even though their coordinates are extremely small (the curve is injectively parameterized since its quadratic and linear vectors are independent).

For any four distinct ordered cluster labels i<j<k<l, take the actual quartic boundary polynomial with roots precisely e_b z_i,e_b z_j,e_b z_k,e_b z_l, construct its physical ellipse by (2), and use its parameter r_I=R_(e_b)(T_I). The entire fixed W law was built to have exactly this required width at r_I. The leading coefficient of that quartic is positive. Hence its strictly negative root intervals give exactly the desired two disjoint negative stock blocks, between the inner gaps of clusters i,j and k,l, with all stock signs strict. These are physical permitted ellipses at their actual fixed-law r values.

Conversely any actual ellipse with axes aligned to the coordinate axes which realizes the designated trace must have one quartic real root within each of the four CLOSED physical gap segments in the parabola parameter t. This follows by continuity across each required membership change under either ordinary boundary convention. There are exactly four such distinct roots, so their root sum is the actual quartic sum constraint -B(r,e_b)/A(r,e_b). Dividing by e_b, the sum lies in the corresponding closed interval [T_I-4eta,T_I+4eta]. By strict monotonicity of R_(e_b), its r value lies in the corresponding disjoint ratio interval. This reasoning does not depend on the particular W law of the reproducing ellipse, so allowing every r of the fixed W domain, or even a free-overall-scale ellipse family, cannot make two of these mandatory traces share a ratio parameter.

Thus at least binom(m_b,4) scales are required for the stock bank in block b. Since m_b tends to infinity, for any desired n=2m choose a sufficiently late block with m_b>=m and restrict to any m of its consecutive root clusters; every required quartet witness is among that block's interpolated nodes, and all disjoint window arguments remain valid. Choose the block sufficiently late that J_b lies inside the requested arbitrarily narrow initial subinterval near1. Restrict the four labels to fixed positive-fraction subwindows near the beginning, both sides of the midpoint, and end of the ordered list to force its two negative blocks to include an arbitrary fixed eta fraction of the stock, retaining Omega_eta(m^4) quadruples. An extra site handles odd n by considering restrictions of all reproduced traces to the original even stock.

All stock and selected witness parameters in this lower can be rational. There is deliberately no bound on their required bit length (the flat construction uses extremely small epsilon). The result is asymptotic in n over arbitrary precision real/rational stock.

The unrestricted axis-parallel ellipse VC upper four (separate previous theorem) yields O(n^4) possible stock trace labels by Sauer. For this fixed law retain any one actual permitted scale for each obtainable label, proving matching quartic complete palette upper. This is all for the same function W, whose smoothness and monotone-axis properties were proved in §3.

## 5. Why this exactly escapes finite-type/analytic cubic results

All derivatives of H=W-W_0 vanish at r=1. The function rW(r)-1/4=rH(r) has the same infinite-order flatness there. If H were identically zero in some left neighborhood, then the actual W law there would equal the fixed analytic baseline 1/(4r), which by the earlier analytic cubic theorem has O(n³) complete palettes on that interval. But we have just proved the quartic mandatory window lower for arbitrary n using blocks inside every such interval, contradiction. Thus the flat function rH(r) is nonzero while all its derivatives at 1 vanish. The finite-dimensional function span in the earlier finite-type criterion therefore contains a nontrivial infinitely-flat member at the reference point. This is why the fixed compact analytic result is not contradicted. Real C-infinity differentiability does not imply finite type: the difference here is explicitly exhibited.

The earlier fixed C^{1,1} hyperbola quartic construction showed such a phenomenon already for opposing axes but had a concrete C² obstruction at its reference point. Here the STOCK carrier varies to be ever closer to axis alignment, allowing W's perturbation amplitude to vanish faster than every prescribed ratio-window separation power. It thereby supplies a single genuinely C-infinity law, though for the monotone-both-axes shape regime near an outer-critical affine law, rather than the preceding opposing-axis law. We make no claim that the same flat construction stays opposing-axis.

## 6. Exact rational witness and amplitude controls

The standard-library Fraction replay constructs four finite blocks with indices b=2,5,10,20 and stock sizes 12,16,20,24 respectively. It takes exact rational four-sum Sidon z centers in each specified ratio block, computes all e=0 node separations and chooses a rational support radius delta_b. It then chooses an explicit tiny dyadic e_b, verifies every actual rational ratio node stays sufficiently close to the e=0 location and every radius-delta_b support is disjoint and lies strictly inside its block, and checks the required flat amplitude inequality (4) as an EXACT rational inequality as well as a simple C^1 smallness bound |amplitude|/delta_b.

After constructing the rational stock gap clusters on the actual tilted parabola, it checks every mandatory four-sum ratio interval for pairwise disjointness and every designated ellipse's full physical stock incidence signs using the exact r,h,v,W from (1),(2). Its finite interpolation data are concrete support-compatible inputs to the smooth bump construction; the infinite-block flatness is proved analytically above, not inferred from a finite plotted approximation. The code does not need to approximate psi at witness nodes, where its value is exactly one by definition, and all other bump supports miss those nodes.

Replay exit 0: four finite block controls (indices 2,5,10,20, stock sizes 12,16,20,24) supply 790 exact interpolation-node amplitude/support bounds and disjoint mandatory ratio-product/sum windows, 17,380 strict actual physical stock signs, of which 349 designated traces are at least half-heavy. The smallest used dyadic carrier tilt has exponent 787 at block 20 and its maximum stock-coordinate bit length is 2,596, demonstrating the intended flat tiny-tilt mechanism. The infinite bump law is established by the analytic derivative estimates, not a numerical sample.
