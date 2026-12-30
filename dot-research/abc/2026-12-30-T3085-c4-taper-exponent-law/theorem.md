# Thin convex taper-law correction: arbitrary power exponents and eventually zero for a flat core

Fix a period-coset budget N≥1 in units vertical halfwidth one. Let σ_N be the minimum density of stocks of at most N distinct cosets of a full-rank planar lattice piercing all closed infinite strips of halfwidth one. Let ψ:[0,1]→[0,1] be any continuous, convex, nondecreasing function with ψ(0)=0. Consider the actual compact full-dimensional convex taper

    K_(L,ψ) = { (x,y): |x|≤L, |y|≤1−ψ(|x|/L) },   L≥1.

It is convex since |x|↦ψ(|x|/L) is convex and its two profile inequalities are convex. Define ρ_N(K) as the infimal density of such periodic stocks piercing every translated and rotated K (open interior or closed body). Let M_N=sqrt(64N⁴/3+2). For L>M_N sufficiently large that ψ(M_N/L)<1,

    σ_N/[1−ψ(1/(12NL))]² ≤ ρ_N(K_(L,ψ))
       ≤ σ_N/[1−ψ(M_N/L)]².                        (1)

The same leading infinite-strip infimum thus has a finite-body premium controlled by the taper at horizontal scale 1/L. In particular for ψ(t)=t^α with **any fixed real α≥1**, the normalized physical density relative to the true minimum halfwidth b_L and actual aspect κ_L=diam(K)/(2b_L) has

    b_L² ρ_N(K_(L,t^α)) = σ_N [1+Θ_(N,α)(κ_L^(−α))].

For α≥2, b_L=1 for sufficiently long bodies; for 1≤α<2 the width normalization only changes a smaller-order term. It follows that every real polynomial correction exponent α≥1 is realized by actual centrally symmetric finite convex shapes. A flat plateau of ψ gives exact eventual σ_N; a positive superflat convex taper gives much faster but still nonzero premium (e.g. exp(−Θ(L^β)) for any fixed β>0). These contrasts strengthen the earlier rectangle/ellipse/needle shape-dependent correction examples. No assertion of unrestricted period-budget finite-shape convergence rates is made.

## 1. Uniform taper upper using actual bounded strip witnesses

A minimizing σ_N periodic stock exists by the previous exact finite-row and compactness theorem. Its true period covolume D≤8N²/√3. The already established geometric bounded-witness lemma says that for every actual center c and unit axis direction u, some actual point has perpendicular displacement ≤1 and total Euclidean displacement norm ≤sqrt(D²+2)≤M_N. This uses a primitive lattice vector from a Minkowski rectangle, the nearest actual periodic row, and a true progression point chosen with the correct axial sign.

Contract this whole stock by λ=1−ψ(M_N/L)>0. For every center/direction apply the preceding witness before scaling at the inversely scaled center. The scaled genuine point has transverse displacement ≤λ and axial displacement magnitude ≤λ M_N≤M_N<L. Since ψ is nondecreasing, the actual taper halfwidth at this axial coordinate is at least 1−ψ(M_N/L)=λ. Hence the stock meets each actual closed rigid motion of K_(L,ψ), and its density is σ_N/λ². A slightly stronger contraction gives strict transverse margin and retains strict axial interior, so hits all open interiors, approaching this same bound. This proves the upper in (1). If ψ vanishes on [0,t0] for t0>0, then λ=1 for L≥M_N/t0, so the upper is exactly σ_N; since K lies in a strip of halfwidth one, σ_N is also the lower. No positive correction remains for a sufficiently long flat core.

## 2. Reverse conversion forces a genuine taper-dependent row margin

Consider any actual stock of n≤N distinct cosets, period covolume D and density ρ, that pierces every closed rigid motion of K_(L,ψ). The stock therefore also pierces every corresponding width-two strip. We may assume ρ≤1; for ρ>1 the desired lower is trivial since σ_N≤1/4 and, by convexity ψ(t)≤t for 0≤t≤1, its denominator β² below is ≥(11/12)². Thus D≥n and the shortest primitive period has length X≥D/(2n)≥1/2 by the elementary row bound. In particular every primitive period v has |v|≥1/2.

Fix any primitive v with normal row period H=D/|v| and largest true projected gap Δ. If H<1, Δ<1 is already enough for the bound below. Else H≥1. Take the transverse center coordinate at the midpoint of an actual largest gap Δ, and the taper axial direction parallel to v. Every true row of the stock is at transverse distance at least Δ/2 from this center. Only rows within transverse distance one can meet K. Since the interval of normal coordinates is closed length two and each coset's actual spacing is H≥1, there are at most three eligible rows per coset, hence at most 3n axial phases modulo |v|. If no eligible rows exist, actual cover fails; coincidences only reduce the count. Each eligible row contains a true arithmetic progression of step v. A maximum circular gap among their axial phases has length g≥|v|/(3n). We are free to choose the actual axial center at its midpoint, while keeping the chosen normal midpoint fixed.

The taper constraint on any candidate hit is

    ψ(|x|/L) ≤ 1−Δ/2,      |x|≤L,

where x is actual axial displacement from this center. Since ψ is continuous nondecreasing and all primitive gaps already satisfy Δ≤2, the allowed |x| form a closed interval [0,L s_*] (possibly length zero), where s_* is the largest t∈[0,1] with ψ(t)≤1−Δ/2. If 2L s_*<g, the entire actual allowed axial interval lies strictly inside this open phase gap around the chosen midpoint. Then the closed body misses every stock point in all eligible rows, and the remaining rows fail transversely. This is an actual empty translated/rotated taper; hence cover implies

    s_* ≥ g/(2L) ≥ |v|/(6nL) ≥ 1/(12NL).

By monotonicity and continuity, ψ(1/(12NL))≤1−Δ/2. Thus every primitive row gap satisfies

    Δ ≤ 2[1−ψ(1/(12NL))] = 2β.

It also holds in the H<1 branch because β≥1−1/(12NL)>1/2. Expanding the entire actual stock by 1/β now makes all primitive row gaps at most two, hence it is a true all-real closed strip cover by the bounded-witness lemma. Its physical density β²ρ must be at least σ_N, proving the left side of (1). All axial/normal quantities used here refer to the same actual chosen center and row progressions. We did not demand independent real phases or a finite angular discretization.

## 3. Arbitrary real power exponent and actual minimum-width normalization

For ψ(t)=t^α, α≥1 fixed, (1) yields relative excess Θ_(N,α)(L^(−α)) above σ_N in vertical-halfwidth units: both denominator factors tend to one and ((1−s)^{-2}=1+Θ(s)) for s→0. The lower excess is strictly positive for every finite L. To express this in terms of the true minimum halfwidth b_L, note first that vertical width is exactly two and hence b_L≤1.

For α≥2 and L sufficiently large, K contains the entire centered unit disk. Indeed for |x|≤1 we have (|x|/L)^α≤ x²/2 (as soon as L^α≥2), while 1−sqrt(1−x²)≥x²/2. Thus its actual taper halfwidth≥sqrt(1−x²), proving unit disk containment and b_L=1. This includes the smooth power tapers of high arbitrary exponent.

For 1≤α<2 put q=2α/(2−α)>α and

    C_α=(1−α/2) α^(α/(2−α)).

The maximum over x≥0 of x^α/L^α−x²/2 is exactly C_α L^(−q): the positive critical point has x^(2−α)=α/L^α, and substitution gives this value; endpoints are smaller, since the expression tends to −∞ as x grows. Then for large L the body contains the centered disk of radius r=1−C_α L^(−q)>0. For |x|≤r,

    sqrt(r²−x²) ≤ r−x²/(2r) ≤ r−x²/2
       ≤ 1−(|x|/L)^α.

Thus r≤b_L≤1, and b_L²=1−O(L^(−q))=1−o(L^(−α)). Rescaling the actual body to true minimum halfwidth one multiplies its piercing density by b_L² (scaling space by 1/b_L reduces density by b_L²), so the positive Θ(L^(−α)) premium proved in vertical units is unchanged at leading order. Finally the body contains (±L,0) and lies in [-L,L]×[-1,1]; its diameter is between 2L and 2sqrt(L²+1), hence κ_L=diam/(2b_L) is asymptotic to L. This proves the statement in true aspect and true minimum width for every fixed real α≥1. It includes a centrally symmetric diamond with α=1 (first-order premium), while ellipses have the previously proved quadratic behavior. This is an actual convex-body construction for all real exponents, not interpolation of symbolic complexity classes.

## 4. Superflat and flat cores

If ψ vanishes on a nontrivial initial interval, eventual exact equality was proved in §1. For any fixed β>0 one can instead choose a positive superflat convex taper ψ(t)=c exp(−1/t^β) at sufficiently small t>0 with ψ(0)=0, then extend by its tangent line at a small t0 to t=1 and multiply by a constant to keep ψ(1)≤1. The exponential is increasing and convex near zero: its second derivative there has the sign of β−(β+1)t^β>0. The tangent-linear continuation preserves convexity and monotonicity. For large L this shape contains the unit disk, since ψ(t)=o(t²) near zero and for |x|≤1 its taper ψ(|x|/L)≤x²/2. Hence true minimum width equals two. The upper/lower in (1) give a positive relative premium exp(−Θ_(N,β)(L^β)) (the Θ is in the negative logarithm, not a matched constant inside the exponent). Thus no single universal polynomial correction order follows from a shared thin-limit constant; the full taper profile matters. Other ψ functions may be read through the explicit two evaluated bounds rather than asserting a rate without regularity.

## 5. Independent exact controls

The replay uses genuine rational periodic two-coset rectangular stocks and actual lattice points. For several integer powers α and long radii L it tests finite empty real power tapers at a deliberately undercontracted strip optimizer near a true normal gap, reconstructs both physical gap midpoints, and enumerates all potentially contained real lattice points using exact integer-power membership tests. It also reconstructs actual bounded strip witnesses at many rational directions and centers, applies the stated controlled contraction, and verifies literal strict finite convex-taper inequality for powers α=1,2,3,4,6. Additional rational normalization checks include a diamond and the α=3/2 shape on actual disk sample points with rational powers, and flat-core controls. The analytic proof handles all real α and all actual orientations; these are independent finite controls, not a sampled approximation to the result.
