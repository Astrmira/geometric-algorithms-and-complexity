# Exact zero-margin extreme-tip reduction to clipped reverse-Minkowski epigraphs

Fix 1<λ<3, p=(λ+1)/2∈(1,2), q=p−1, and the centered axis-parallel affine ellipses with semiaxes a_s=e^{(λ+1)s}, b_s=e^{(λ−1)s}. The harmless common factor e^c is omitted. We show that the genuine extreme tip of every such ellipse is precisely a one-sided cutoff of an unbounded convex-body chain in the *reverse* Minkowski direction. Its untruncated translated boundaries are pseudo-parabolas (at most two proper crossings). This identifies an explicit residual range family; no epsilon-net upper better than the known VC bound is asserted for the **clipped** ranges.

Define
       t_g²=(2−p)/(p+1),   χ_tip=1/sqrt(1+t_g²)
                            =sqrt((λ+3)/6).
The extreme left/right tips are |x−h|≥χ_tip a_s, distinguished by the faster growth axis. Their actual ellipse incidences, including boundary points, agree exactly with the capped construction below. The earlier wider-slab chain result services |x−h|≤χ_arc a_s with χ_arc²=(λ−1)(λ+3)/(4λ). Since χ_arc<χ_tip, there is also an intermediate annular strip between these two explicit thresholds; we do not discard it.

## 1. Extend the tip support by a concave shape-law generator

Let D(t)=sqrt(1+t²). Choose any cutoff τ∈(0,t_g], including τ=t_g. In the previous one-sided-arc notation at τ let
       u=1/D(τ)+τ²/[p D(τ)^3],
       v=τ/D(τ)−τ/[q D(τ)^3],
       w=τ^{2−p}/[p q D(τ)^3].
Define a real even function F on all t by
   F(t)=D(t)−1                         if |t|≤τ,
        (u−1)+v|t|+w|t|^p            if |t|≥τ.
At τ the value and first two derivatives match the inner branch, exactly as in the retained-arc calculation. The inner branch is strictly convex, the outer F''=pq w|t|^{p−2}>0. Hence F is C², strictly convex, even, nonnegative with F(0)=0, and superlinear as |t|→∞. Its Legendre transform f(y)=sup_t(ty−F(t)) is finite, C¹, strictly convex, even, has f(0)=0, and is strictly increasing for y>0 (F' is continuous increasing bijection R→R). For |y|≤τ/D(τ), the dual maximizer is within [−τ,τ], and
                          f(y)=1−sqrt(1−y²).                 (1)
Proof: this is directly the Legendre transform of D−1 at its own derivative values y=t/D(t). Beyond that y-range, f is strictly greater than its corresponding cutoff height f(τ/D(τ)).

Take P={(x,y):x≥f(y)}, a closed convex epigraph with rightward horizontal recession. For normals n=(-α,β) with α>0 its support is αF(β/α), by the Legendre definition. Put P_s=diag(a_s,b_s)P.

The derivative of the normalized negative-x support along s equals a_s α g(t), t=(b_s/a_s)β/α, where
            g(t)=2pF(t)−2tF'(t).
For |t|≤τ,
            g(t)=2[qD(t)+1/D(t)−p],
and g(0)=0. Its second derivative has sign of (p−2)+(p+1)t²≤0 on this interval. Moreover g'(t)≤0 for t≥0 in the interval, since q(1+t²)−1≤0 there. For t≥τ the g function is the affine tangent continuation of the inner g at τ: its w t^p term vanishes, and matching F through its second derivative gives matching g and g'. Thus g is concave even on the whole line, with linear tails of nonpositive slope on the positive halfline. Therefore −g is convex, even, nonnegative.

For s<t' the support difference h_{P_s}−h_{P_t'} on the open left normal halfplane is the integral of the positively homogeneous convex perspectives of −g, hence is convex. It extends finitely and continuously to the two normals with horizontal coordinate zero (because −g has linear tails), and as +∞ on the positive-x halfplane is a lower-semicontinuous sublinear function. It is therefore support of a nonempty closed convex body W with rightward recession and bounded y span (finite support in both vertical directions). In fact W is the intersection of all the supporting inequalities obtained from this sublinear support; the standard closed-convex conjugacy theorem identifies its support. The closure of P_t'+W then equals P_s by equality of the left-halfplane supports including vertical limits. The sum itself is closed here: f_t' is superlinear in y, W has bounded y span and a global lower x bound (finite support at normal (−1,0)); for any convergent sequence of sums, the component y coordinates are bounded, the component x coordinates are bounded above by the total x minus the other component's lower x bound, and bounded below, so one takes convergent subsequences in both closed components. Thus
                            P_t'+W=P_s                       (2)
for s<t', a genuine reverse Minkowski chain of unbounded bodies. No support value at +x has been subtracted as an undefined infinity; the construction uses only finite left-normal supports and their limits.

## 2. Every translated untruncated boundary pair has at most two strict crossings

The boundary of P_s translated is a graph x=f_s(y−y0)+x0, with f_s strictly convex C¹ and derivative a strictly increasing bijection. Its dual F_s is strictly convex C¹ with derivative also a strictly increasing bijection. Translating modifies F_s by an affine function. By (2) the difference of the two dual functions in the correctly oriented comparison direction is convex. In particular the difference of their derivatives is nondecreasing.

For two translated graph functions f_1,f_2 with duals F_1,F_2 such that F'_1−F'_2 is nondecreasing, fix y and u=f'_1(y). Since F'_1(u)=y, comparison of inverse functions gives
 f'_1(y)<f'_2(y) iff F'_1(u)>F'_2(u);
 f'_1(y)>f'_2(y) iff F'_1(u)<F'_2(u).
As u=f'_1(y) increases strictly in y, the sign of f'_1−f'_2 can switch only from positive to negative (allowing a zero interval), or remain constant. Thus f_1−f_2 first increases and then decreases, at most two strict zeros with sign change. Reversing the comparisons gives the same statement. Coincident intervals or tangencies do not change the proper-crossing bound. This is an independent direct pseudo-parabola proof which does not invoke a pseudodisk theorem for unbounded bodies.

## 3. Exact cap identity in physical coordinates

By (1), the left cap of the unit disk, shifted so its leftmost tip is at the origin, equals
                  P ∩ {x≤1−1/D(τ)}.
Indeed if |y|≤τ/D(τ) the left graph is exactly f(y), and values |y| beyond that range have f strictly above the chosen cap height. At heights below this cutoff the disk's right boundary is irrelevant (it is at x≥1), so every point of the clipped epigraph is exactly a point of the original cap and conversely. After scaling and translating, the affine ellipse left cap x−h≤−a_s/D(τ) is precisely the translate of P_s clipped at its original vertical boundary line x=h−a_s/D(τ). The reflected statement handles the right tip.

At τ=t_g this gives the entire extreme tip beyond χ_tip a_s, χ_tip²=(p+1)/3=(λ+3)/6. All signs are exact; no parabolic approximation or Taylor truncation is used. Halfplane clipping is essential, since the unbounded epigraph also contains points far to the right of the original ellipse.

A valid approach to the remaining primal net problem may therefore study **capped pseudo-parabolas generated by this specific reverse chain, with each cap position tied to its scale**. A bound for ordinary untruncated planar pseudodisks does not imply a bound for these clipped ranges, which may have four boundary crossings. We explicitly preserve that distinction.

## 4. Quantitative four-crossing localization for arbitrary original ellipses

There is also a simple independent geometric localization useful for global scale comparisons. Normalize the smaller-scale ellipse to the unit disk (via its axes), leaving it centered arbitrarily. For a parameter gap Δs, the larger ellipse has axes L=e^{(λ+1)Δs}, H=e^{(λ−1)Δs}, L≥H. If H≥4 and the boundaries have four proper crossings, then **every common point** of the pair lies within one distinguished horizontal tip cap of the larger ellipse, of relative depth at most 4/H²+2/L.

Proof: all crossing points lie in a unit disk, so each coordinate spans ≤2. Place the larger center at origin. Four crossings cannot all lie on one closed quadrant of the large ellipse: its circle parameterization in its own axes gives for any other axis-parallel ellipse a degree-four equation in e^{it} with equal leading and constant coefficients (or degree at most two when that leading coefficient vanishes). Four roots in one closed quadrant would have angular sum strictly between two consecutive multiples of 2π, contradicting product one. Thus they straddle x=0 or y=0 strictly. If they straddle x=0 then every crossing has |x|≤2. With L≥H≥4, the large-ellipse boundary heights |y|≥H sqrt(1−4/L²)>2 are on a common sign branch, since the y-span is≤2. On that branch over |x|≤2 its second derivative has absolute value bounded by H/L² (1−4/L²)^{−3/2}<1. The unit disk's upper graph has second derivative≤−1, its lower graph≥1 on their common horizontal domain. The large branch lies inside the unit disk wherever it is at most the upper and at least the lower graph; each of these inequalities defines an interval (convex sublevel or concave superlevel), so their intersection is connected and only two strict crossings are possible. Continuity handles endpoints of the disk graph domains. This contradicts four. Therefore the crossings straddle y=0 and all have |y|≤2. Their x signs are the same and |x|≥L sqrt(1−4/H²) for each. Every common point is within x-distance≤2 of these crossing points, because it also belongs to the same unit disk, so its relative horizontal position has magnitude ≥sqrt(1−4/H²)−2/L, on the same side. The lower bound is positive for L,H≥4. Using 1−sqrt(1−z)≤z gives the claimed relative cap depth.

In particular exclusive chords of the two ellipses crossing in their interiors force four proper crossings (strict private endpoints and alternating directions), so the large chord's endpoints cannot both lie in any fixed central ε-away-tip slab once Δs is sufficiently large depending only on λ,ε: its crossing point would lie in that slab by convexity but also in the above tip overlap. This is a rigorous scale-locality statement for original zero-margin geometry, not yet a full heavy-trace net bound.

## 5. Replay

The companion exact rational replay checks the Legendre-matching support and generator derivative signs (with rational p), actual cap boundary equivalence across several values of τ, and algebraic inequalities in the four-crossing localization. The analytic proof gives all real λ in the stated interval and the entire scale path.
