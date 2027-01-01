# Stronger singular prefactor cap from exact adjacent-two projection

The earlier singular-weight theorem established that the normalized high-arity prefactor of the positive two-neighbor kernel diverges as a weight approaches zero, with power exponent bounded between 1/(6 log 2) and log_2(3/2). A genuine geometric observation allows a stronger general upper: **a coordinate with exactly two consecutive guard intervals can be projected away exactly as a singleton** in an already disjoint sum-window pack, by replacing either interval with their common endpoint. This allows a larger minimum side length in the guillotine induction and improves the arity base, not only a numerical constant.

Fix a finite positive moving-average support S with normalized weights w and shortest maximal consecutive support-run length p≥2. Write μ=min_s w_s>0, B=ceil(1/μ)−1≥1, and
  h=(p+3)/2,  a=(p+1)/2,
  s=max{2, ceil(log_h(4(p+3)(B+1)))}.
Both h,a>1. Let Γ_d be the true ordered iid sum-window motif coefficient for d≥2, as in the preceding support-symbolic theorem.

**General theorem.** For every d≥2,
  (p+1)^d Γ_d ≤ a^s.                                    (1)
If η(S)=1/(p+1) (the earlier exact aligned-run class), this bounds its true normalized high-arity prefactor by
  a^s ≤ C_p (B+1)^β_p,   β_p=log a/log h∈(0,1).          (2)
For nonaligned supports (1) is a stronger finite bound relative to the coarse (p+1) arity rate; it does not replace the independently sharp support-specific η rate by a worse equality.

**Two-neighbor corollaries, p=2.** At positive weights (1−λ,λ), 0<λ≤1/2, write P_±(λ)=liminf/sup_d 3^d Γ_d(λ). The earlier genuine lower prefactor divergence persists, and the new upper is
  1/(6 log 2) ≤ liminf_(λ↓0) log P_-(λ)/log(1/λ)
  ≤ limsup_(λ↓0) log P_+(λ)/log(1/λ)
  ≤ log(3/2)/log(5/2) ≈0.442507.                        (3)
At λ_d=(1/2)e^(−τd), the universal joint lower rate improves to
  liminf_(d→∞) −log Γ_d(λ_d)/d
     ≥ log 3−log(3/2) min{τ/log(5/2),1}.                (4)
In particular no endpoint rate log2 is possible below τ=log(5/2) by this bound, superseding the previous threshold log2. The upper construction from replicated dimers remains as before, and no exact crossover or prefactor power is claimed.

## 1. Exact projection of two consecutive open intervals

Consider a pack of pairwise disjoint open real Minkowski sum intervals in t≥2 dimensions. Suppose one coordinate ranges over a prescribed contiguous index set of length two. Its two open guards touch at a common breakpoint x. Shrink either selected guard in this coordinate to the point x and retain the actual open guards in every other coordinate. The resulting open interval remains a **subset** of the original sum-window: the deleted guard's closure contains x, and the other coordinates supply a positive nonempty open interval, so endpoint equality does not introduce any closed endpoint.

The shortened windows are thus pairwise disjoint. Moreover projection to the remaining coordinates is injective, because any two tuples with identical remaining coordinates would give the exact same nonempty open shortened interval translated by x. Therefore the entire number of pack requests is at most the lower-arity optimum on the other coordinates. This also holds for a one-coordinate singleton by choosing any point of its closure. In the induction below the parent has at least s+1≥3 axes, so the projected problem has at least two axes; there is no false one-axis half-density assumption.

In particular a contiguous box of side length two in some coordinate is a true projection terminal, independently of widths, weights or where the two touching guards lie in a larger physical stock. This is stronger than counting both slices at full capacity.

## 2. Exact multiple-slice separator for general support

Use the previous support-gap width-debt argument. If r_i denotes the number of selected requests on slice i of a fixed coordinate, the coefficient of its physical gap g_t is
  Σ_(u∈S:t−u∈I) w_u(r_(t−u)−1),
where I is the current contiguous slice range. Every gap is positive. If all these coefficients across all coordinates are nonnegative, disjoint-window length debt forces every coefficient zero; the triangular recurrence from the first slice (using the minimum support offset) yields all r_i=1. This is a matching with all side lengths equal.

Otherwise a negative coefficient removes the entire literal set T=(t−S)∩I of slices and carries at most B selected requests, because min weight μ times the removed count is strictly less than the sum of corresponding weights ≤1. Its complement consists of z nonempty contiguous surviving components. Let ℓ=|T|. If z≥2, then ℓ≥p(z−1): between successive surviving components, all removed runs are complete original support runs (clipping only occurs at the outer boundary), each of length≥p. If z=1, then at least one slice is lost; if z=0 the whole axis is removed. We do not need to assume a single contiguous separator when S has holes.

## 3. Enlarged-base finite induction

Write c_t=2^(−s)(p+1)^(−(t−s)) for t≥s. For every all-side-lengths≥3 box of positive true guards in t≥s, prove
  P≤c_t∏_(j=1)^t(m_j+p)−B.                             (5)
Use the unrestricted arbitrary-positive-consecutive-width bound P≤2^(−t)∏(m_j+1) already proved for t≥2.

At base t=s, the difference between unsubtracted target and that arbitrary-width bound is at least
  2^(−s)[(p+3)^s−4^s] = h^s−2^s.
The product difference is coordinatewise increasing because p≥2 and all lengths≥3. Since h≥5/2 and s≥2, h^s−2^s≥h^s[1−(4/5)^2]=(9/25)h^s≥B by our chosen h^s≥4(p+3)(B+1). This proves (5) at every base size with all dimensions≥3.

For t≥s+1, induct in t and total size. Stop a branch as soon as one coordinate has length 0,1,or2, holding all other dimensions≥3:
- At an empty axis the target is nonnegative: its unsubtracted value is ≥p h^s/(p+1) times [(p+3)/(p+1)]^(t−s−1)≥B. Thus zero pack fits.
- At length one or two, use §1 (or the single interval projection). Remaining dimensions are all ≥3 and arity t−1≥s. Since c_(t−1)=(p+1)c_t and the omitted padded factor m_j+p≥p+1, the projected bound implies (5) directly.
- In a matching of size L≥3 with all lengths L, the unsubtracted target is
    [((L+p)/2)^s] [((L+p)/(p+1))^(t−s)]
    ≥ (h^(s−1)/2)(L+p) = [h^s/(p+3)](L+p) ≥B+L.
  Thus the matching also fits.

Otherwise use §2's negative coefficient and split by removing its ℓ slices, at most B requests. If z≥2, the surviving padded split factors sum to m_axis−ℓ+zp≤m_axis+p. Sum inductive child bounds; each subtracts B. Adding the deleted count ≤B leaves at most c_t parent padded volume−(z−1)B≤desired value. All children retain other dimensions≥3, and any small split length is a valid projection terminal.

If z=1, the unsubtracted volume loss is at least c_t∏_(other)(m_i+p)≥h^s/(p+1)≥B, with the first inequality from ℓ≥1 and others≥3. This pays all B deleted requests while retaining the single child's negative subtraction. If z=0, P≤B, while the unsubtracted target at original all lengths≥3 is at least h^s[(p+3)/(p+1)]^(t−s)≥2B, so desired RHS≥B. Every branch strictly decreases a side length or arity; no heuristic termination assumption is needed.

This closes the stronger finite recurrence for arbitrary real positive weight magnitudes and arbitrary multi-run supports with shortest positive run length p≥2.

Normalize over k-site motifs, side lengths m_j=k−q. The limit at d≥s yields
  Γ_d≤2^(−s)(p+1)^(−(d−s)).
For 2≤d<s, use the true arbitrary-width upper Γ_d≤2^(−d) directly. Thus (1) in all d≥2. The ceiling implies a^s≤max(a², a [4(p+3)]^β_p)(B+1)^β_p, a fixed C_p. No effective use of a noncomputable weight is needed for the analytic argument.

For p=2, h=5/2, a=3/2 and B=ceil(1/λ)−1. Taking log as λ↓0 proves (3) with the prior lower. For λ_d=(1/2)e^(−τd), log B_d/d→τ for τ>0, and s_d/d→τ/log(5/2) (τ=0 has bounded s). Combining (1) and direct Γ_d≤2^(−d) gives (4) including the transition point. This is a universal restriction on possible crossover curves, not a proof of SC or SC+.

## 4. Controls and scope

The native exact checker verifies the projection of two consecutive intervals on true rational physical stock boxes (including injection and subset of original open windows); it verifies all enlarged-base padded inequalities at representative p,B,d, the exact support multiple-run cut inequality, and actual finite packed counts in random true weighted stocks with contiguous and separated multi-run supports. This theorem does not treat shortest run p=1 (where the prior arbitrary-width/coarse support bound is already suited to that case). It does not claim a sharp prefactor or imply any new unrestricted ellipse identity. No external priority claim.
