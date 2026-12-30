# General support-cap law for the finite-aspect density premium of stretched convex bodies

Fix N≥1 and a compact full-dimensional convex plane body K_0 of minimum width exactly two. Use a genuine minimum-width normal as the y direction and translate so its support lines are y=±1 and its true full-width perpendicular chord joins (0,−1) to (0,1). (Existence follows from the previous support difference-body argument.) For L≥1 set K_L=A_L K_0, A_L(x,y)=(Lx,y), the actual horizontal elongation. For 0≤s≤1 define its original upper and lower horizontal cap projection intervals

    I_+(s)=proj_x(K_0∩{y≥1−s}),
    I_−(s)=proj_x(K_0∩{y≤−1+s}).

These are compact intervals containing zero, possibly a single point at s=0. Suppose for some fixed real α>0, c,C>0, and s_0>0, for every sufficiently small positive s≤s_0 we have

    |I_+(s)∩I_−(s)| ≥ c s^(1/α),
    min{|I_+(s)|,|I_−(s)|} ≤ C s^(1/α),             (1)

where the second condition may instead be stipulated for one fixed support side (the proof works whichever side is narrower at the chosen scale). Then the actual open/closed all-rigid-motion piercing density with period-coset budget N has

    ρ_N(K_L) = σ_N [1+Θ_(K_0,N,α)(L^(−α))]
             = σ_N [1+Θ_(K_0,N,α)(κ_L^(−α))],      (2)

where σ_N is the exact infinite-strip optimum from the previous work, and κ_L=diam(K_L)/2 is the **true** aspect of the stretched body (its true minimum width remains exactly two). This is a general local-support-cap theorem, no symmetry or explicit power shape assumed. The lower uses a **one-sided** cap obstruction so a wide or flat cap on the other side does not invalidate it. In particular:

* For a smooth body with unique positive-curvature contacts at its minimum-width supports, aligned by the actual perpendicular chord, both cap spans are order sqrt(s) and overlap similarly, so (2) gives the quadratic correction α=2 beyond just ellipses.
* For power-order α_+,α_- contacts on the two sides with local two-sided cap widths order s^(1/α_±), the smaller exponent (the sharper/narrower cap) governs (2).
* A nonsymmetric triangle with one broad flat side opposite a corner can have α=1; its genuine common cap overlap is linear while only its pointed cap is narrow. The formula is not limited to symmetric diamonds.
* If I_+(0)∩I_−(0) has positive length, the actual body has a true full-width rectangular core, and its stretched finite density infimum is eventually **exactly σ_N**. This separate flat-core statement does not assert a positive (2) correction with any α.

These are fixed-N thin-body results. The constants depend on the actual cap geometry as stated; no uniform nonparametric converse or unrestricted rotating-density limit is claimed.

## 1. True minimum-width and aspect under stretch

For any unit normal v, width(A_L K_0,v)=width(K_0,A_L^T v)=|A_L^T v| width(K_0,A_L^T v/|A_L^T v|)≥2 because L≥1. In the vertical normal the width is unchanged, exactly two. Therefore minwidth(K_L)=2, and the support cap definitions correspond to the genuine minima, not a nonminimal bounding slab. Its original horizontal width w>0 is at least two, and diam(K_L) lies between Lw and sqrt(L²w²+4), hence κ_L is comparable to L with positive fixed constants. Transforming area/density from length normalization is unnecessary here.

## 2. Upper from the actual overlap of the support caps

The cap projection intervals are actual projections of compact convex sets. For x in their intersection, K_0 contains some (x,y_+) with y_+≥1−s and some (x,y_−) with y_−≤−1+s. Their actual vertical segment lies in K_0, so

    (I_+(s)∩I_−(s)) × [−1+s,1−s] ⊂ K_0.

Under A_L this is a genuine rectangle with horizontal length at least cL s^(1/α) and halfwidth 1−s. Take a true minimizing σ_N stock, bounded-witness norm bound M_N=sqrt(64N⁴/3+2). Set s=(2M_N/(cL))^α for sufficiently large L so s≤s_0 and s<1. The actual rectangle now has semilength≥M_N. Contract the strip stock by λ=1−s (or slightly more for strict interior). Its bounded actual point witness at each center/direction has transverse distance≤λ and norm≤λ M_N, so lies within every rigid motion of this rectangle, at its actual offset in K_L. Thus ρ_N(K_L)≤σ_N/(1−s)²=σ_N[1+O(L^-α)]. If the actual overlap at s=0 has positive length, choose no contraction for sufficiently large L and use the true full-width rectangular core, giving exact σ_N (open infimum by an arbitrarily slight contraction). The strip density is always a lower because K_L is contained in the corresponding minimum-width strip.

## 3. One-sided narrow cap forces a finite margin in actual row gaps

Consider an actual covering stock of n≤N distinct period cosets, density ρ. We may assume ρ≤1 (since σ_N≤1/4, larger density trivially meets the asymptotic lower). Its period covolume D≥n. A shortest primitive vector has length X≥D/(2n)≥1/2 by the strip row bound, because any actual K_L cover gives a strip cover. Let v be any primitive period, H=D/|v| its true normal row period and Δ≤2 its largest real consecutive row gap. For H<1, Δ<1 already gives a fixed positive margin. Suppose H≥1, and write s=(2−Δ)/2≥0. If 2s is bounded below by any fixed small positive constant the desired lower s≳L^-α is trivial for large L. Otherwise assume 2s<s_0/2 and consider an arbitrarily small ε>0 with 2s+ε≤s_0 and ε sufficiently small.

Select the actual large row gap and a target orientation with major axis along v. Suppose first we use the upper cap as the narrower cap. Translate K_L normally so that the lower boundary row of this gap is at y=−1−ε in body coordinates, strictly outside the entire shape. The upper boundary row is then at

    y=Δ−1−ε = 1−(2s+ε).

All rows below the first are excluded, and every potentially eligible row is at or above the second, within the actual upper cap of depth t=2s+ε. Since the total allowed normal height is two and H≥1, at most three genuine rows per coset (at most 3n total) can meet the body. The axial coordinate of every actual point of that cap lies in the interval L I_+(t), of length L|I_+(t)|. On a fixed true row, points are a progression of step v, so as we vary the horizontal translate of K_L the set of axial translation phases allowing any such hit is contained in one circular interval modulo |v| of length at most L|I_+(t)| (or the full circle if the interval is longer). This is just the translated cap-projection bound; the actual row could have an even shorter slice. If the at most 3n such intervals fail to cover the entire circle, some real axial translation yields an empty rigid motion of K_L, because every other row is already excluded normally. Thus covering forces

    3n L |I_+(2s+ε)| ≥ |v| ≥1/2.

If the lower cap is narrower, reflect the role of the two rows (upper row placed above y=1+ε), obtaining exactly the same inequality with I_−. Since cover is required for **both** these independently chosen normal translations, the smaller of the two cap lengths at t must satisfy it. This is a one-sided true-row argument, not a claim that the centered maximum gap midpoint sees two equally narrow caps. Apply the second hypothesis of (1) and take ε↓0:

    3N L C (2s)^(1/α) ≥ 1/2,
    s≥ (1/2)(1/(6NC))^α L^(−α).

The proof needs no continuity beyond the stated cap estimates; alternatively cap widths are right-continuous by compactness of nested caps. In the earlier large-deficit and H<1 branches the same bound (possibly reduce its positive constant and take L large) follows immediately. Thus all actual primitive gaps have Δ≤2(1−d_L) with d_L=c' L^-α>0 for a fixed c'>0. Expand the entire stock by 1/(1−d_L) to obtain actual row gaps≤2 and hence a true all-real strip cover by the previous bounded-witness lemma. Its density (1−d_L)²ρ is at least σ_N. This proves ρ≥σ_N/(1−d_L)²=σ_N[1+Ω(L^-α)]. Both open and closed covers obey the argument because an uncovered residue in the axial circle gives no point even in closed caps. Combined with §2 this proves (2).

## 4. Concrete classes

For the smooth two-sided local support graphs y_+(x)=1−a_+ x²+o(x²) and y_−(x)=−1+a_- x²+o(x²), a_±>0, each cap (unique support point, by strict convexity near contact and compactness away from it) has width of order sqrt(s) and contains a centered interval of that order. Their overlap does too. Standard Taylor expansion at a C² contact of positive curvature gives exactly these local forms. More generally two-sided power contacts 1−y_+(x) comparable to |x|^α_+ and y_−(x)+1 comparable to |x|^α_- yield intersection width and min width of order s^(1/min(α_+,α_-)) for s→0. Thus the sharper contact exponent controls.

An explicit nonsymmetric triangle example is K_0=conv{(0,1),(-5/2,−1),(3/2,−1)}; its horizontal base length four exceeds the two side lengths sqrt(41)/2 and 5/2, so the minimum altitude (and hence width) is exactly two. Its top cap at depth s≤2 has horizontal interval [−5s/4,3s/4], length2s, while the bottom cap contains the full base interval. Their overlap is precisely the top cap. Thus α=1 despite the flat bottom. Horizontal elongations retain the actual min width. A contrasting nonsymmetric smooth-cap example is the body −1+(x²/2)≤y≤1−(x²/4): it contains the unit disk (both profiles lie outside it on |x|≤1), so its true minimum width is two; both cap lengths and overlap are order sqrt(s), hence α=2. Another has top profile 1−x²/4 and bottom −1+x⁴/4; the same unit disk inclusion holds, but the upper cap is narrower at small s and α=2 still governs (1). These examples have different one-sided widths without requiring central symmetry.

## 5. Independent controls

The exact rational replay builds these actual asymmetric triangle/quadratic/mixed-power and flat-bottom profiles, verifies actual cap intervals and overlap rectangles, and uses actual undercontracted rectangular two-coset stock row patterns to construct true one-sided-cap missed bodies (excluding a wide opposite cap by normal shift). All candidate point memberships in the finite body boxes are checked with exact rational polynomial inequalities. Additional actual bounded strip witnesses verify finite interior rectangle and cap-profile hits on genuine shapes. The analytic all-row proof, not this finite orientation bank, establishes the theorem.
