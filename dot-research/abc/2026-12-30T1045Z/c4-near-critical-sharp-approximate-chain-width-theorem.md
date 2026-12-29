# Sharp scale-span saturation of approximate Minkowski width near the outer affine law

This combines the local differential cap repair with a new reset mechanism using exact Minkowski erosion. Fix 2≤λ<3, E=3−λ, and K_s the centered planar ellipse with semiaxes exp((λ+1)s), exp((λ−1)s). For an interval of parameter length L∈[0,∞], seek a family of compact convex approximants V_s with
    (1−δ)K_s ⊆ V_s ⊆ K_s,       0<δ<1,
whose Minkowski-summand width is small (equivalently partition finite lists into that many comparable chains). Shapes V_s need not be ellipses or smooth. Define W(L,E,δ) as the smallest possible number of chains covering such a replacement family on the entire interval, allowing infinite L. For finite lists its universal worst bound is the same, since the lower bound below is a finite substock.

**Theorem.** With absolute constants,
    W(L,E,δ) = Θ(1 + (E²/δ) min{ L, log(2+E²/δ) }).
For the full unbounded parameter line, the optimal order is Θ(1+(E²/δ) log(2+E²/δ)), independent of how far the shapes span. In particular any fixed positive relative inside-clearance budget admits a finite-width replacement for the entire law, even below the previous one-chain threshold. When δ≥α_λ the earlier global quadratic repair already gives W=1.

This is a sharp statement about inscribed shape-chain approximation, *not* a strong-net lower bound. It yields new uniform robust strong-net upper bounds, given at the end.

## Pair obstruction for every possible approximating convex body

For parameters separated by t>0 normalize the earlier ellipse by an invertible linear map to the unit disk K. The later L_t has axes
    A=e^((λ−1)t), B=e^((λ+1)t), B=A² e^(E t).
Put r=1−δ. Suppose some approximants K' and L' with the required support squeeze obey K'≼L'. Absorb the translation in the summand M so L'=K'+M. Since rK⊆K' and L'⊆L_t, every m∈M satisfies m+rK⊆L_t, i.e. M⊆L_t⊖rK. Since K'⊆K and r L_t⊆L',
    r L_t ⊆ K+(L_t⊖rK).                                  (1)
This necessary condition is valid even for noncentrally symmetric approximants and summands.

Use the exact erosion tip support Y_r=h_(L_t⊖rK)(e_long). By scaling the prior unit-disk opening formula,
    Y_r=B−r                                           when B r≤A²,
    Y_r=sqrt((B²−A²)(A²−r²))/A                        when B r>A².
In the second branch the derivative in r has magnitude at most its bound at r=1:
    |Y'_r|/B≤sqrt(1−e^(−4t))/(A sqrt(A²−1))≤sqrt(2),
using 1−e^(−4t)≤4t and A²−1≥2t (λ−1≥1). In the first branch the derivative has magnitude 1; the two formulas and derivatives agree at B r=A². Thus Y_r−Y_1≤sqrt(2) δ B. Evaluating (1) at the long tip gives rB≤1+Y_r, so a necessary condition for the increasing comparison is
    d(t):=(B−1−Y_1)/B ≤ (1+sqrt(2))δ.                  (2)

The reverse comparison is impossible whenever rB>1, by widths in the long-axis direction (translation cannot change width). This separately rules out either orientation of comparison for the forbidden distances used below.

From the exact relative opening-deficit identity,
    d(t)=(1−e^(−Et))² / [A²(1−1/B+Y_1/B)].
For 0<t≤1, use 1−e^(−Et)≥Et/2, A²≤e⁴ and 1−1/B+Y_1/B≤2(1−1/B)≤8t. It follows
    d(t)≥ E² t/(32e⁴).
For t≥1 use 1−e^(−Et)≥E/2, A²≤e^(4t), and the denominator's parenthesized factor ≤2, giving
    d(t)≥ E² e^(−4t)/8.
Assume δ/E²≤2^(-20) and put t0=10000δ/E², T=(1/4)log(E²/(32δ)). Then t0<1<T. For t in [t0,1], the first lower bound exceeds 3δ since e<3; for t∈[1,T], the second bound is at least 4δ. Both violate (2). Also t≥t0 implies rB>1 since t0≥2δ and λ+1≥3. Hence no two approximants at a parameter separation in [t0,T] are comparable in either direction. Take an equally spaced finite stock with step t0 fitting a subinterval of length min(L,T). Every pair is forbidden, giving an antichain of size
    1+floor(min(L,T)/t0).
When δ/E²≤2^(-20), T is comparable to log(2+E²/δ); constants are absolute. When δ/E² is larger, the theorem's stated expression is bounded by an absolute constant and the trivial lower W≥1 suffices. This proves the sharp lower order for all regimes, including intervals shorter than one step.

## Upper construction: local cap flow plus erosion resets

The upper tools are both actual support-function constructions. Recall the differential support minorant from c4-quadratic-affine-chain-repair-theorem.md: on the affine ellipse flow there are centered convex increments G_s satisfying
    (1−α_λ) d h_(K_s)/ds ≤ h_(G_s) ≤ d h_(K_s)/ds,
where α_λ=(3−λ)²/[(λ+1)(sqrt(2)+sqrt(λ−1))²]≤E². Positive integration gives valid Minkowski increments. If a starting approximation V_a at parameter a has relative loss at most δ/2, for a≤s≤a+ell define
    V_s=V_a + integral_a^s G_t dt.
It remains inscribed and the support loss divided by h_(K_s) is at most
    δ/2 + α_λ [1−h_(K_a)/h_(K_s)]
        ≤ δ/2 + E² (λ+1)(s−a)
        ≤ δ/2 + 4E² ell.
Thus choose ell=δ/(16 E²), so the entire block maintains relative loss at most δ.

The key is that even though the global exact K_s themselves are incomparable, widely separated blocks can be stitched by erosion with very small relative loss, not by carrying all earlier scales. If b is the end of one block and a≥b+G the next start, with V_b already squeezed into K_b, define
    M=K_a⊖K_b,
    V_a=V_b+M.
The erosion M is nonempty, compact convex, centered (both ellipses nested at their common origin because λ>1). Thus V_b≼V_a and V_a⊆K_a. Its relative support loss is bounded by the exact opening deficit of K_a by K_b plus previous relative loss times the support ratio:
    1−h_(V_a)/h_(K_a) ≤ d(a−b)+δ h_(K_b)/h_(K_a)
                       ≤ d(a−b)+δe^(−(λ−1)(a−b)).
Here d is the *maximum* relative support loss, not merely the long-axis value; equality to that value is proved in c4-near-critical-singleton-relative-clearance-theorem.md. In particular for t≥1,
    d(t)≤2 E² t² e^(−2t) ≤ 2 E² e^(−t),
using the exact formula, B/(B−1+Y_1)≤2, A≥e^t and t²≤e^t. Take
    G=max(2, log(32E²/δ)).
For all t≥G the jump loss is at most δ/16+δ/4<δ/2. Consequently each next block starts with the required fresh δ/2 loss budget; the construction does not accumulate an error across arbitrarily many jumps.

Partition the interval into consecutive blocks of length ell, and color their indices cyclically with M=1+ceil(G/ell) colors. Successive blocks of a color are separated from preceding end by at least G. For each color build its own chain by the preceding local integrations and erosion resets. For a finite interval start each color with an exact first K_a, so each color's entire family obeys the squeeze. If fewer blocks occur than colors, use one chain per block. This gives
    W≤min(1+ceil(L/ell), 1+ceil(G/ell))
     = O(1+(E²/δ) min{L,log(2+E²/δ)}).
For an infinite sequence in either direction, the same construction can be defined from the negative infinite end by summing all preceding centered convex increments (the fixed erosion increments at jumps plus the differential increments within blocks). Every term is a support function of a body containing zero; their sums converge uniformly on the direction circle because all tails before a parameter b are bounded by h_(K_b), which tends to zero as b→−∞ (both λ−1 and λ+1 are positive). The finite-start constructions are squeezed and differ from this sum by vanishing support errors, so the limit retains every inclusion and summand relation. Half-open block conventions avoid assigning any parameter twice. This proves true global chains, not just per-pair approximate comparisons.

## Robust geometric net consequences

For robust primal traces with relative inside clearance strictly greater than δ, a common tiny homothetic shrink of the approximants V_s gives exactly the same finite point traces as the original ellipses. The included sites remain strictly inside, and all original excluded sites (including boundary exclusions under open convention) become strictly excluded. Thus apply the finite-width net theorem for arbitrary planar convex bodies to the actual repaired chain cover. For R=1/ε, the primal net cost is bounded by
    O(R log(2+min{W,R})),
where the standard ellipse finite-VC bound provides saturation at R. For the unbounded law this simplifies to O(R[1+log min{R,1+E²/δ}]). The dual robust deep-point subproblem has O(R min{W,1+log R}) by the corresponding dual-width bound and finite-VC saturation. The proof uses only finite witnessed incidences under the same relative inside-margin condition; it does not assert this for arbitrary zero-margin original deep points. Nor does optimal approximate width imply a lower bound on the robust net order. The unrestricted inner affine global primal order remains an independent open problem.

## Independent exact rational replay

For λ=3−1/m, normalize separation t=m log(q), q rational, so axes A=q^(2m−1), B=q^(4m−1) and B/A²=q. The standard-library Fraction controls use m=1,2,4,8 and four actual finite sampled shape stocks. They check every pair separation of those stocks by exact rational squares in (1), namely rB>1 and (rB−1)²>Y_r², and independently the analytic opening-deficit lower inequality. Each such checked separation accounts for every pair of that displacement in the actual stock via diagonal normalization. For the upper reset, four actual large-gap shapes verify the rational deficit envelope ≤δ/16, previous-shape support ratio ≤1/4, and exact opening support inequalities at 101 rational normal components, including the tip. The local implementation verifies the rational support-ratio budget corresponding to the valid differential envelope. No numerical tolerance, search or unproved growth assumption.
