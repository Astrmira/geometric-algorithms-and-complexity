# C1/C3/C4. Iid canonical-box transition at logarithmic thresholds and genuine axis-parallel ellipsoid condition windows

## Result

This is a converse to the capped digital occupancy construction, not a lower bound for free 3D balls. It determines a useful transition within the ordinary axis-parallel box/ellipse counterpart on a particularly simple fixed iid law, uniform measure on [0,1]^d, d≥2.

Take m a positive multiple of d, L=2^m, original sample size N=Lh (h=N/L need not be an integer), and an integer 0≤s₀≤m/d. Put s=2s₀ and write
       U=s/ln(eh).
Use actual iid uniform points in the full cube. There is a fixed family of canonical boxes of volume 1/L, with s+1 consecutive shape layers, and their true inscribed axis-parallel open ellipsoids. Their squared metric condition numbers are all ≤2^{4s₀}. For h≥C_d m, with high probability each such ellipsoid contains at least
       k=floor(c_d h/2),  c_d=vol(unit Euclidean d-ball)/2^d
actual observations, so R=N/k is of order L.

For U→∞, any strong net for just these actual k-heavy ellipsoids must, with high probability, use at least
       (L/2)[log₂ U − O(log₂(2+log₂ U))]                     (1)
labels. The same bound holds for the canonical boxes. This is stronger than a lower for an abstract table or a fixed-occupancy sample: the unconditioned actual iid uniform sample makes *all* the specified equal-volume real ellipsoids heavy at these thresholds.

One may impose any condition κ by taking
       s₀=min(m/d, floor(log₂ κ/4)).
Thus a divergent condition-window lower follows when min(m,ln κ)/ln(eh)→∞. At h=Θ(m) and unrestricted axes, this gives Ω(R ln ln R). With k≥C ln N but subpolynomial k=N^{o(1)}, the ratio to R is unbounded on the fixed uniform law for arbitrary axis ellipsoids; for every fixed polynomial lower threshold k≥N^a the companion capped digital construction gives O_a(R) for the same law even for free axis aspect ratios (see section 5). These statements can be made almost surely eventually and simultaneously on all integer thresholds with the stated regime and polynomial block offsets, as explained in section 4.

This result concerns axes ellipsoids whose aspects may grow, not arbitrary free spheres, bounded-condition families with fixed κ, or the existence of a full-log R ln R lower bound. It does not close original free C1. It shows in particular why simply demanding that a random stock cover every latent box by a linear net at logarithmic thresholds cannot be a general method for solving that question.

## 1. Physical boxes and actual inscribed ellipsoids

Let n₀=m/d. At layer j=-s₀,...,+s₀ take all dyadic boxes with coordinate depths
       l(j)=(n₀+j,n₀−j,n₀,...,n₀).
Their total depth is m; they partition the full cube into L equal-volume boxes at each layer. Each box contains the open ellipsoid centered at its midpoint with semi-axis in coordinate i equal to half its side length 2^{-l_i(j)}. The ellipsoid is strictly inside the corresponding open rectangular intervals, so any of its hit labels belongs to that unique half-open canonical box as well.

Each ellipsoid has true volume c_d/L. Its axis ratio is 2^{2|j|} and its positive squared quadratic-form condition number is 2^{4|j|}. No approximation or limiting geometry is involved. For iid uniform observations the number in each ellipsoid is binomial with mean c_d h. Chernoff and union bound over (s+1)L actual queries show
       Pr(some specified ellipsoid has <c_d h/2 hits)
            ≤ (s+1)L exp(−c_d h/8).                        (2)
Taking the slightly rounded integer k suffices. In particular if h≥C_d m with sufficiently large constant, the failure probability is exponentially small in m.

Now any genuine strong net hitting every one of these ellipsoids must hit every one of the containing canonical boxes. We will use only this necessary condition for label selection. We do not require a ball to realize the whole box trace, nor assert that the optimal ellipse and box cover values are equal.

## 2. Conditional exact switch probabilities on iid paths

Fix t specified sample indices, and set c=t/L. Their labeled positions are t independent uniform points; their digits in the binary coordinate expansions are independent fair bits, both across coordinates and across labels.

Reveal all binary prefixes needed in coordinates 2,...,d, and the first-coordinate bits up to the starting depth n₀−s₀. Before the transition j→j+1, reveal all further first-coordinate bits previously needed, but not the next first-coordinate bit. Membership of every specified point in every current canonical box is now determined.

The next shape removes the last bit of the second-coordinate prefix and adds one new first-coordinate bit. Pair the current boxes whose prefixes differ only in that removed last bit, keeping every other current prefix fixed. There are L/2 disjoint two-input switches. Within each switch region, the t selected labels currently present are assigned to its two output boxes by the independent fair *new* first-coordinate bits. If this region contains n_v labels, the conditional probability that both output boxes are hit is
       1−2^{1−n_v}   for n_v≥1,
and zero for n_v=0. At n_v=1 the formula is zero as it should be. In every case this probability is at most exp(−2^{1−n_v}). The distinct switch regions contain disjoint selected-label sets, so conditional independence of the fresh bits gives, for the event that every next-layer box is hit,
       Pr(full next layer | all revealed past)
          ≤ exp(−Σ_v 2^{1−n_v}).                            (3)
This holds regardless of whether earlier layers were completely covered and regardless of how concentrated their selected-label counts were.

The switch counts have sum t. Convexity of 2^{-x} and Jensen imply
       Σ_{v=1}^{L/2} 2^{1−n_v} ≥ L·2^{-2t/L}=L·2^{-2c}.
Multiplying the conditional upper bound in (3) over the s transitions (and even ignoring the initial layer's occupancy requirement),
       Pr(these t specified actual labels hit all boxes)
          ≤ exp(−s L 2^{-2c}).                              (4)

This is a direct independent-digit bound for an unconditioned uniform stock; it does not assume any fixed numbers in the elementary boxes. For comparison, the exact largest conditional success probability at one layer for fixed t is attained by balancing the switch counts as evenly as possible. In fact for integer a,b differing by at least two, replacing them by a+1,b−1 with a<b increases (2^a−2)(2^b−2) when a,b≥2, since it decreases 2^a+2^b at fixed sum; zero-count cases follow directly. This observation provides a finite exact check of the conditional experiment, though Jensen suffices for (4).

A second exact control: in dimension two with the full m transitions and t=L, a successful selected sample has one point in each box of every layer. Its unlabelled paths form a binary-switch permutation, one of exactly 2^{mL/2} choices. At each stage each of L/2 pairs has precisely two possible bijections and each prescribed sequence yields a unique pair of words per starting node, because the butterfly path between the two coordinate words is unique. Thus the number of successful ordered word-pair samples is L! 2^{mL/2}. This also shows directly why a perfect size-L digital selection is unusually restrictive on a sparse random stock.

## 3. Union over choices gives the logarithmic obstruction

A cover using at most t labels extends to one using exactly t when t≤N. Consequently (4) and the elementary binomial bound give
       Pr(some cover ≤t)
          ≤ exp{L[c ln(eh/c)−s 2^{-2c}]}                    (5)
when t=cL and c≥1 (integer rounding of t only changes c by at most 1/L). This is already an explicit finite sufficient bound.

Let U=s/ln(eh) tend to infinity, and write v=log₂ U. For example take
       c_floor=(v−4 log₂(2+v)−4)/2,
and t=floor(c_floor L) for sufficiently large U, so t≥L and t≤N (indeed c_floor=O(log m) while the assumed h≥C_d m). Then
       s 2^{-2c} ≥ 16(2+v)^4 ln(eh),   c≤c_floor,
whereas c ln(eh/c)≤c ln(eh)=O(v ln(eh)). The right-side exponent in (5) is at most −L ln(eh) eventually, in fact much smaller. Thus with high probability no cover of t labels exists. This yields (1), and the true ellipsoid lower follows on the event in (2). For bounded U a trivial necessary L-box count is still available, but no divergent factor is asserted from this proof.

For the familiar logarithmic threshold h=Dm and the full shape range s=2m/d, we have v=log₂ m−log₂ ln m+O_d(1). Hence the lower is (1/2−o(1)) L log₂ m. Since R=Θ_d(L), this proves a real Ω(R ln ln R) lower for unrestricted axis ellipsoids on an iid uniform stock at those thresholds.

The dependence on shape condition is explicit: only this window of s+1 different axis profiles is used. A fixed κ gives bounded s and no divergent lower. If κ grows but ln κ is only comparable to ln h, this theorem likewise gives no divergent factor. If min(m,ln κ)/ln h tends to infinity, the true ratio of net size to R diverges as in (1).

## 4. Uniform thresholds, same actual input, and almost sure interpretation

For a specified N,k, choose m divisible by d as large as possible with L=2^m≤c_d N/(2k), when this gives a positive m. This ensures c_d h/2≥k and
       L=Θ_d(N/k),   h=Θ_d(k).
Let the shape condition select s₀ as above. The estimates (2) and (5) then apply to the actual threshold k, not only to a separately prescribed canonical k. If no positive m exists, R is bounded and no asymptotic assertion here is needed.

For every fixed offset exponent B, for k≥C_d,B ln N, the heaviness error (2) is summable after taking a union over polynomially many offsets, all at most logarithmically many possible m and s₀, and all integer k≤N; choose C_d,B sufficiently large.

For all settings with U above a sufficiently large fixed constant where the first-moment bound was derived, (5) gives failure at most exp(−L ln(eh)). It is uniformly summable over the same possible choices: s≤m and U=s/ln(eh)≥U_* imply ln h≤m/U_*, so L=2^m≥N^{γ} for some absolute γ>0 depending at most on U_*. A union bound and Borel–Cantelli yield the almost-sure eventual statements simultaneously in the indicated regimes. In particular along any sequence k≥C ln N with ln k=o(ln N) and arbitrary axis aspect ratios, U→∞ and the ratio diverges on the **same** underlying iid infinite sequence. The proof needs no independent redraw for different thresholds.

This does not contradict linear upper nets on a fixed polynomial window, because there ln h is proportional to m (or larger), and the lower ratio U is bounded. Nor was the zero-measure query family of the canonical pointwise worst-case construction used here.

## 5. Matching qualitative upper comparison for true axis ellipsoids

For arbitrary **diagonal** positive definite quadratic forms, coordinatewise rescale the product marginals by the square roots of the diagonal entries. This changes neither their doubling constants nor product structure, and makes the query a sphere in the rescaled coordinates. The physical orthant/centered-interval argument in `c1_c2_porous_product_capped_digital_nets` therefore gives its inner-box constant **independent of all diagonal aspect ratios**. More precisely, there are at most 2^d orthant-centered pairs of outer/inner boxes covering the product support hits and preserving mass comparison, by applying that argument separately to each nonempty orthant. Thus the companion no-query-VC transfer using heavy actual outer boxes applies. For any fixed atomless compact product doubling law, including the uniform cube, all freely shaped axis-parallel ellipsoids have:

* actual iid O_{a,d,ν}(R) strong nets throughout every fixed polynomial threshold window k≥N^a, without a shape condition;
* ideal O(R) support nets and the deterministic single CRT stock/nested order O(R) at all thresholds;
* at k≥C ln N, an actual inner axis box in every heavy ellipsoid with ≥c k actual stock labels, by the same outer-box relative concentration and binomial occupancy lower bound for an elementary latent box.

For d=2,3, Aronov–Ezra–Sharir's strong ε-net upper bound for axis-parallel boxes is O(R ln ln R); use the actual inner box with threshold c k to apply it to the actual stock. This is an established general box-range upper bound, not a new theorem of this packet. It gives matching Θ(R ln ln R) for arbitrary axis ellipsoid shapes on the iid uniform cube at k=C ln N, compared with the lower above. The deterministic CRT stock for the same law stays linear. At thresholds k=N^a with fixed a>0 the capped digital representative construction is linear even for those arbitrarily shaped axis ellipsoids, while for subpolynomial k≥C ln N no fixed linear constant works on the uniform iid law, by (1). The exact growth in every intermediate subpolynomial regime, and the corresponding true free-ball problem, are not settled.

## 6. Comparison with previous work

The canonical dyadic rectangles themselves are classical; see Pach and Tardos, *Tight Lower Bounds for the Size of Epsilon-Nets* (SoCG 2011 and its journal version), [authors' journal manuscript](https://users.renyi.hu/~pach/publications/EpsilonNetAMS041311.pdf) and [conference manuscript](https://users.renyi.hu/~pach/publications/scg106-pach.pdf). Their related uniform-random result at threshold of order log log n uses dyadic x-projections with arbitrary y-projections; their canonical equal-volume rectangle construction also uses a fixed-occupancy random distribution. The use of independent fresh bits and the binary canonical shape family is thus not claimed as a new general idea. The present calculation directly uses unconditioned iid labels at larger k where *every* canonical box or its inscribed physical ellipsoid is genuinely heavy, gives the Jensen-bound dependence on the number of available consecutive shape transitions versus ln(eh), and explicitly preserves real ellipsoid condition constraints in dimensions d≥2. It is recorded primarily as a rigorous converse/transition for our preceding capped-profile method, not a priority claim on all random-net lower bounds.

For the standard strong-box upper used in section 5, see Aronov, Ezra and Sharir, *Small-Size ε-Nets for Axis-Parallel Rectangles and Boxes*, SIAM J. Comput. [DOI 10.1137/090762968](https://epubs.siam.org/doi/10.1137/090762968).

## 7. Independent exact controls

The accompanying replay contains:

* 657,799 exact switch-count allocations, including 634,584 elementary integer balancing comparisons for the product numerator of their conditional cover probabilities.
* Six exhaustive ordered independent word-sample experiments with up to 1,048,576 complete samples each. They verify the exact balanced conditional-product bound and the full t=L binary-butterfly permutation formula. The m=2,t=4 complete-window count is 384 of 65,536 ordered samples, agreeing with 4!·2^4.
* Four finite-grid pseudorandom distinct actual stocks, two in d=2, two in d=3, on which the inscribed true-ellipsoid powers and dyadic containment are checked using integer coordinates. They have respectively 12, 2,304, 320 and 1,536 real ellipsoids and condition exponents log₂ κ=4,16,8,4. Their minimum actual ellipse occupancies are 51,112,92,57. There are 784,320 local real ellipse-power comparisons, plus 3,840 full cross-cell signs in the small bank, all strict, and 4,172 actual queries. The small bank's exact set-cover dynamic program independently checks the actual ellipse versus containing-box cover relation; it happens to have both minima equal to four. These small controls verify geometry/transfer, not a finite witnessed divergent ratio.
* Exact BigInt sufficient first-moment exponent comparisons for giant abstract switch depths m=2^20,...,2^200 with h=64m; the certified lower ratios increase without needing to materialize those stocks.

The iid claims are proved analytically, not inferred from these pseudorandom tests. The source of the impossibility is specific to covering many anisotropic shape layers with a sparse uniform stock. In particular this must not be advertised as a lower bound for ordinary Euclidean balls in the free 3D C1 problem.
