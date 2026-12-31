# C1/C2/C3 addendum. Effective radius-spectrum bins on the fixed smooth cylinder area law

## Theorem and scope

Use the true unit cylinder patch
       F(x,θ)=(x,cosθ,sinθ),  x∈[0,ℓ], θ∈[0,1], ℓ=1/4,
with iid uniform area observations, as in `c1_circular_cylinder_iid_radius_phase`. The query family consists of actual ordinary 3D balls whose radii are in an arbitrary set S⊂(0,∞). Both the radii and S may vary with the sample size; in the upper bound even a sample-dependent choice of S is allowed. This strengthens the earlier fixed radius-side result.

Let k≥C ln N, R=N/k, and let m be an integer within a fixed additive constant of log₂ R. For l=0,...,m define the geometric aspect-bin scale
       T_l=ℓ² 2^{2m−4l}.
Let K_m(S) be the number of indices l for which at least one of these two conditions holds:

* Lower-radius-side bin: 16T_l≤1/4 and there is a radius r∈S with 1−r∈[T_l,16T_l).
* Large-radius-side bin: T_l≥4 and there is a radius r∈S with r+1∈[T_l,16T_l).

The bins in each profile are pairwise disjoint as l varies. The two regimes concern disjoint actual radius sets, so if |S|≤g then K_m(S)≤g, and always K_m(S)≤m+1. Intermediate, ultra-small gap, or ultra-large radius values are represented by a constant number of saturated or bounded-aspect shapes. K_m counts aspect-relevant **geometric radius intervals**, not the number of distinct allowed real values.

There is a universal constant C for this fixed smooth law such that almost surely eventually, uniformly for all thresholds k≥C ln N and all allowed radius sets S,
       τ_k(S) ≤ C R [1+ln(2+K_m(S))].                       (1)
This holds also simultaneously on consecutive blocks at any fixed polynomial bound on offsets and after arbitrary fixed O(log N) erasures, increasing the threshold constant as needed. In particular if there are g permitted radii (even if they depend on N, arbitrarily approach 1, or diverge), the bound is O(R[1+ln(2+min(g,ln R))]). For **one actual radius r_N chosen anew at each N**, the upper bound is uniformly linear, not a constant blowing up as r_N→1 or r_N→∞.

Conversely, define the same m at the threshold with a sufficiently small fixed factor L=2^m=Θ(R) (details in section 4). Whenever
       U=(K_m(S)−1)/ln(eN/L) →∞,
the actual ball family with radius set S needs, with high probability (and almost surely eventually in the uniform regimes stated below),
       τ_k(S) ≥ (L/2)[log₂ U − O(log₂(2+log₂ U))].          (2)
The radii in the construction are actual prescribed members of S, one selected from each occupied bin. Intermediate missing bins do not matter. The output is **not** a strip/ellipse abstraction; every lower query is an exact real free sphere on the smooth cylinder, with the specified allowed radius. The proof does not assume that S contains an interval or that its bin positions are consecutive.

Changing m by any fixed additive integer changes K_m up to at most a fixed factor and additive constant, since the multiplicative bin grid shifts by at most that many half-bin widths, each bin intersects only boundedly many other-grid bins, and only a bounded number of extreme bins enter/leave. Thus upper and lower can be compared at the same mass scale. In particular for threshold k=C ln N, if K_m≫ln ln N, the lower is of order R·log(K_m/ln ln N) when that ratio diverges, versus upper R·(1+ln K_m). For an allowed continuum approaching 1 from below or unbounded above with all sufficiently large radii, K_m=Θ(lnR), giving the matching Θ(R ln lnR) previously proved for free balls on this law. A sparse discrete radius sequence can have much smaller K_m; no lower factor is claimed when its K_m is comparable with or smaller than ln(e k). The unrestricted C1/C2 questions and a sharp answer in every intermediate spectrum remain open.

## 1. True cylinder geometry and two normalized cap widths

Use the exact physical ball condition
       (x-a)²+2ρ(1−cos(θ-b))<H,  H=r²−(ρ−1)²,             (3)
where c=(a,ρ cos b,ρ sin b) is its true center, ρ≥0. On any angular patch coordinate difference of magnitude ≤1,
       u²/2 ≤ 2(1−cos u) ≤u².                             (4)
The entire prior upper pairing result gives a constant number of genuine inner boxes, so external-center cases have the same anchored three-sided rank-block nets with O(R) labels. For the inside-center case a∈[0,ℓ], b (modulo 2π)∈[0,1], and H>0, let
       a₀=min(1,√H),       b₀=min(1,√(H/ρ)),
with the b₀=1 convention at ρ=0. Working in normalized latent x/ℓ and θ coordinates, the outer box containing the query has side lengths at most constant multiples of a₀,b₀; there is also a true **inner box** with each side at least a fixed positive multiple of the corresponding a₀,b₀. This follows by (3)–(4): use a small fixed fraction of both unconstrained halfwidths in each coordinate, then clip at the fixed patch boundaries containing the center. The min-with-domain operation and the fixed axial scale ℓ only change constants. The rectangle can include the boundary because its inner inequalities are strict for the whole closed box.

For all actual heavy queries, the uniform relative box concentration applied to this actual outer cover implies
       a₀ b₀ ≥ c ε,  ε=k/N=1/R,                            (5)
with universal c>0. We do not assume that the inner rectangle already contains many samples at this point; elementary occupancy will supply them. At ρ=0 use a full-angle strip as before.

The objective is to show that every positive r has only a fixed number of possible useful lower-bound side-length profiles (A_*,B_*), with product ε, such that
       a₀ ≥ c' A_*,  b₀ ≥ c' B_*.                          (6)
Then the true inner rectangle contains a dyadic grid cell at one of those shapes.

Here ε below a fixed constant can be assumed; bounded R is handled by the same argument with constant-size cell lists and constants enlarged.

### Small radial center 0<ρ≤1/2, r≥1

Here H≥ρ(2−ρ)≥ρ and b₀=1. Equation (5) gives a₀≥cε. Use the universal strip profile (A_*,B_*)=(ε,1).

### Small radial center 0<ρ≤1/2, r<1

Put t=1−r. Positivity of H implies 0<t<ρ; write z=ρ−t. The exact factorization
       H=z(2−t−ρ)
gives H comparable to z, with universal bounds 1≤2−t−ρ≤2. Consequently a₀ is comparable to √z and b₀ to √(z/ρ), because z≤ρ≤1/2 and any clipping at one changes only fixed constants. The heavy condition is z/√ρ≥c₁ε.

Use the single radius-specific profile
       A_*=√ε (t+ε²)^{1/4},   B_*=√ε (t+ε²)^{-1/4}.       (7)
Their product is ε and B_*≤1. From z≤ρ and z≥c₁ ε√ρ we obtain ρ≥c₂(t+ε²), hence √z≥c₃ A_*. For the other width, if ρ≤2(t+ε²) then z/ρ≥c₁ε/√ρ≥c₄ B_*². If ρ>2(t+ε²) then z=ρ−t>ρ/2, so b₀ is bounded below by an absolute constant and again dominates B_* up to a constant. Thus (6) holds even as the permitted radius approaches 1 from below with arbitrary precision.

### Radial center >1/2, bounded radius r≤3

Since H>0 gives ρ<1+r≤4, the two clipped widths a₀,b₀ are comparable by universal factors; (5) implies both are ≥c√ε. Use the universal square profile (√ε,√ε).

### Radius r>3 and ρ≤(r+1)/2

For 0<ρ≤(r+1)/2, |ρ−1|≤(r−1)/2, so H≥(3/4)r² and H/ρ≥1. Thus both widths are one after clipping; a square profile suffices.

### Radius r>3 and ρ>(r+1)/2

Put P=r+1. Then P/2<ρ<P. Use
       A_* = min(1,√ε P^{1/4}),   B_* = ε/A_*.              (8)
If H≥1, a₀=1; b₀≥cε by (5) and also b₀≥min(1,1/√P). If A_*=1, this gives B_*=ε directly. Otherwise ε√P<1, so B_*=√ε/P^{1/4}≤1/√P. If H<1, b₀ is comparable to √(H/P), a₀=√H, and their product gives H/√P≥cε. It follows that a₀≥c A_*. If A_*<1 the same comparison gives b₀≥c B_*; if A_*=1 use again b₀≥cε from (5). This proves (6).

No quantity in (6) depends on r beyond choosing (7) or (8). In particular the lower branch is uniformly controlled even when a permitted radius nearly touches 1; the earlier fixed-gap assumption is not needed when only finitely many profiles are used.

## 2. Count only the effective profiles, and repair by actual stock labels

For any of the target shapes (A_*,B_*) above, choose dyadic cell side lengths in intervals [c' A_*/8,c' A_*/4] and [c' B_*/8,c' B_*/4]. Each true inner rectangle with (6) contains a whole such cell (with room at the boundaries). The corresponding total depth is m+O(1), mass Θ(ε), and there are O(R) full grid cells for that profile. For bounded R the same constants give a finite list.

For the lower-side profiles (7), if t lies in the geometric bin [T_l,16T_l), the possible A_* values (and reciprocally B_* values) vary by at most an absolute factor two. Their rounded dyadic depths therefore have only O(1) possibilities per occupied bin. Values t below T_m=ℓ²2^{-2m}=Θ(ε²) saturate at the universal strip profile up to constants. Values above the first eligible lower bin are bounded below by a fixed positive constant, and hence give a fat square profile up to constant depth shifts. The threshold edges contribute only O(1) further choices.

For the large-radius profiles (8), each bin for P=r+1 similarly varies A_* by at most a factor two (including the min-with-one cap). Values P above the last bin saturate the other strip profile up to constants; the boundary near P=4 contributes O(1). Thus the total number of rounded grid profiles for all allowed radii is
       O(1+K_m(S)).
All possible profiles for *arbitrary* radii, independent of S, number only O(1+m), since total depth differs from m by only a fixed constant.

For uniform samples all these O(R(1+m)) possible elementary grid cells at threshold k have Θ(k) expected occupancy. For k≥C ln N, simultaneous binomial lower tails give at least c₂k surviving actual labels in each cell eventually almost surely, for polynomially many offsets and fixed O(log N) erasures (choose C large enough). Union over integer thresholds and N is summable. The event is independent of the radius set S later chosen.

Now retain only the relevant O(R(1+K_m)) cells from the available shape profiles for the particular S. Select t=O(R[1+ln(2+K_m)]) uniform sample labels (with replacement, deduplicating). A cell with at least c₂k labels is missed with probability ≤exp(−c₂ t/R); hence the expected number of missed relevant cells is O(R). There exists an outcome with that many misses up to constants. Repair each missed cell by adding one of its actual labels. If the proposed t is larger than the whole stock, taking all labels is already within this upper bound. All required inside-center balls are hit, because each contains one of these cells. Add the O(R) rank-block nets of the four anchored orientations for the exterior-center cases as in the previous packet. This yields (1).

This reasoning avoids paying one full linear net per radius, and does not require a common absolute bit budget or any fixed radius clearance. It also shows that a fixed bounded continuum satisfying the previous one-sided gap condition has K_m=O(1), recovering its linear upper. When K_m grows, the additional cost is logarithmic in the number of effectively different aspect bins, not the ratio of extremal physical radii itself.

## 3. Arbitrarily skipped canonical shape layers still enforce the fresh-bit lower

The earlier canonical switch argument was stated for consecutive layers, but its exact conditional bound applies to any increasingly ordered subset l_1<...<l_g of the m+1 possible depths. Before transitioning from selected l_i to l_{i+1}, reveal all intermediate new first-coordinate bits except the *last* one. All earlier selected-layer-cover events are determined by previously revealed coordinates, so conditioning on these intermediate bits causes no dependence on the fresh final bit. In the target layer l_{i+1}, the first-coordinate prefix of length l_{i+1}−1 combined with the full designated second-coordinate prefix has total depth m−1. There are L/2 disjoint groups. Their current label counts are known given all revealed bits so far, and the last first-coordinate bits divide each group independently into its two output target boxes. Exactly the same Jensen switch inequality holds:
       conditional Pr(complete target cover) ≤ exp(−L 2^{-2t/L})
for t specified selected labels, even if arbitrarily many intervening depths were skipped. Multiplication over the g−1 selected transitions gives the previous first-moment bound with s=g−1.

Thus no condition on the gaps between chosen log aspect layers is required by the random canonical covering obstruction. This is why the number of occupied geometric bins, rather than their contiguous span, is relevant.

## 4. Exact real physical cylinder balls with any prescribed radii in the occupied bins

Let L=2^m, ε_lat=1/L, and take the binary canonical boxes in the latent normalized rectangle, with first depth l and second depth m−l. Their physical x and angle halfwidths are
       A=ℓ/(2·2^l),   B=1/(2·2^{m-l}),
so (A/B)²=T_l by definition. For each occupied bin choose a single permitted radius r, fixed for all boxes of that shape. The following choices give true balls of **exactly this chosen radius**, not approximations by smaller/larger allowed-radius values.

Fix η=1/16 and set the desired ball surplus H=η A², positive. The center axial and angular coordinates are the box midpoints a,b.

* For a lower bin, t=1−r∈[T_l,16T_l) with 16T_l≤1/4, so r≥3/4. Take
       ρ=1−√(r²−H).
  The square root is real, ρ>0, and H=r²−(ρ−1)² exactly. Moreover
       ρ=t+H/(r+√(r²−H)).
  Since H=η T_l B² and B≤1/2, we obtain T_l≤ρ<17T_l. Such radius values may be arbitrary real numbers in the bin, however sparse S is; the formula requires no continuous freedom to choose r inside its interval.
* For a large-radius bin, P=r+1∈[T_l,16T_l) with T_l≥4, hence r≥3. Take
       ρ=1+√(r²−H).
  This has exactly the same desired surplus, and T_l/2≤ρ<16T_l, since P−ρ=H/(r+√(r²−H))≤H/r≪T_l.

For both cases the true sphere hit (3) with the chosen real radius cannot leave its canonical box: |x−a|≥A gives score≥A²>η A²; |θ−b|≥B gives angular score≥ρ B²/2≥A²/4>η A². Conversely throughout a box of halfwidths A/64 and B/64, the score is at most
       (1+17) A²/64² < η A²
using (4). Thus each query contains a fixed positive fraction (at least 1/64²) of its canonical parameter box and misses all labels outside it. Each ball is a positive-radius actual free sphere centered at (a,ρ V(b)), including the specified r∈S. Small-radius bins also yield a common strict axial point as in the preceding near-one construction (ρ bounded by <17/64, r≥3/4), though no common axial point is claimed for the large-radius subset.

This is an exact arbitrary-real-radius construction. For rational stereographic t instead of θ, use its exact bounded quadratic chord comparison; the physical halfwidth B refers to t and the corresponding geometric bin scale changes by only a fixed normalization factor. Taking the same small constants works (chord coefficient between 3 and 4), and the construction remains true-ball. The rational replay chooses exact radii already in the bins; the proof above covers every permitted real radius occupying one.

With h=N/L≥C m sufficiently large, binomial lower tails and union bound make all selected shape queries at least k-heavy for k≤c₃ h where c₃>0 is a universal small constant from the inner box area. Choose m with L maximal dyadic ≤c₃ N/k to ensure this, so m differs from log₂ R by only a fixed amount and h=Θ(k). A real net hitting all these exact spheres must cover every canonical box at each of the K_m(S) chosen layers. By section 3 the previous random switch exponent now depends on s=K_m(S)−1. The union bound over all t=cL selected label subsets gives
       Pr(such a cover)≤exp{L[c ln(eh/c)−s 2^{-2c}]}.
The asymptotic choice of c from the preceding packet yields (2). The same uniform summability argument applies whenever s/ln(eh) is large.

If S is allowed to depend on the actual sample, the lower can also be taken on a suitable universal good event if its K_m is sufficiently large: one may require the actual inner boxes to be heavily occupied for all canonical shapes, and run the first-moment union bound over the at most 2^{m+1} possible subsets of canonical layers. This extra factor is negligible against exp(−L ln(eh)) in the divergent regime; the witnesses themselves can then use arbitrary allowed radii in the bins because the same real inner rectangles are contained for all such chosen radii. This observation requires no union over uncountably many real r. It is not needed for the fixed-S lower, but addresses the genuine adaptivity distinction.

Finally, all radii in a single occupied bin are almost equivalent for this construction because H can be tuned by the true center radial coordinate while that prescribed radius remains exact. The proof does not interpolate missing radius values. The only role of the occupied bin assumption is to bound ρ/A²B^{-2} by fixed constants.

## 5. Exact controls

The replay checks the analytic profile cases at rational parameters with extremely fine shape/radius scales and the genuine sparse-bin physical lower geometry.

* 4,249 actual (r,ρ,ε) profile cases, of which 3,352 satisfy the cap heaviness inequality used by the control; 336 strip, 2,044 square, 388 lower and 584 upper target width certificates using exact fourth-power comparisons to avoid square roots. There are 1,492 exact effective-bin-to-rounded-profile controls and 40 extreme saturation cases.
* Two true cylinder stocks in the rational t parametrization, on 64,000 and 204,800 pseudorandom finite-grid labels, with **nonconsecutive** selected shape lists [0,4,6] and [0,2,5,8]. They realize 192 and 1,024 actual prescribed-radius queries drawn from both the very-large and near-one-below bins, with exact bin-membership inequalities, 1,011,200 real reduced-power signs, 56 independent complete 3D sphere sign checks, and 4,864 strict inner-corner comparisons. The common axial point is strictly inside all 640 lower-radius witness balls; it is not asserted for the upper-radius subset. Minimum physical query occupancies are 20 and 11. These are physical transfer and bin-selection controls, not asymptotic lower measurements.
* Two exhaustive skipped-layer word-cover experiments (m=2,t=4 and t=5, covering only levels 0 and 2) over 65,536 and 1,048,576 ordered samples respectively, with exact endpoint cover counts 576 and 57,600, validating the fresh-final-bit conditional probability bound even when the intervening layer is not required.

The replay constructs rational allowed-radius squares satisfying the indicated actual bin inequalities, and checks their physical queries. The analytic construction in section 4 is what treats every arbitrary real permitted radius in an occupied bin via its exact real square root. It does not substitute a new radius for one chosen by the problem.

The unrestricted free C1/C2/C3 questions, and the missing logarithmic factor between the effective-spectrum upper and lower at sparse intermediate bin counts, remain open. Here the cylinder area law is fixed, the sphere radii are genuine, and the upper and lower statements carefully distinguish raw palette cardinality, occupied aspect bins, and the underlying random sample threshold.
