# A1: additive unordered top-k swap-regret certificate adaptivity without a k factor

This extends the full-sphere approximate certificate theorem to actual unordered sets of k returned IDs, as opposed to a single maximum. It uses a swap-regret error criterion meaningful for score approximation and avoids replacing per-item coefficient bound B by kB. It is not a Recall@k theorem: many near-tied IDs may be interchangeable at small swap regret.

## 1. Definitions and theorem

Let finite affine scores f_i(w)=c_i+b_i·w, ||b_i||≤B, over a full residual sphere S^{d−1}. For an unordered size-k set I of distinct item IDs (1≤k<n) define its swap regret

    R_I(w) = max(0, max_{i∈I,j∉I} [f_j(w)−f_i(w)]).

Zero swap regret means I is a genuine top-k set, with arbitrary tied choices allowed. Additive tolerance δ means every selected item scores at least every excluded item minus δ. This does not force fixed tie-breaking or an internal ordering of selected IDs.

A δ-certificate S,I consists of fixed coordinate probes S and a single unordered set I having R_I≤δ on every compatible actual sphere query. Let C_{δ,k} be the worst (over the whole domain) minimum cardinality of such a certificate. Let D_{ε,k} be minimum deterministic worst-case probes to return an ε-swap-regret set.

For ε>8δ≥0, C=C_{δ,k}≥1, the previous sphere bound holds unchanged:

    D_{ε,k} ≤ min{ d, C(2C−1)+ceil(80 B² C/(ε−8δ)²) }.

In particular for δ=0 the parameter is exact top-k certificate complexity. There is no extra factor k in B or the tolerance threshold. For C=0 the common δ-optimal set already suffices. The same any-max coordinate measurement and known affine offsets conventions apply.

## 2. Compatible spread certificates: direct swap continuity

Use the preceding sphere theorem's observed set A, residual radius r, m remaining coords, known spread sphere completion z, source δ-cert S_z,I, later actual consistent x and a fixed target δ-cert S_x,J. Assume their coordinate assignments agree wherever both specify a value. Define W and E as before, with

    E = Σ_{k∈S_z\(A∪S_x)} z_k² ≤ C r²/m,

and O the omitted x energy outside A∪S_x. We prove

    R_I(x) ≤ 4δ + 2sqrt(5) B sqrt(E).

This uses only per-item score coefficient norms.

If I=J, R_I(x)≤δ already. Assume otherwise, so the swap parts I\J and J\I are nonempty and of equal size. If W lies outside the sphere (E>O), construct the same actual sphere point v matching S_z by replacing its assigned coordinates and rescaling the remaining residual. Its distance to x is at most sqrt(5E). The swap regret is the maximum of zero and affine score differences, each with linear norm≤2B, so it is 2B-Lipschitz. Thus R_I(x)≤δ+2sqrt(5)B sqrt(E).

If W lies in the ball, source and target δ-certs extend to their corresponding closed ball slices by affine inequality/convex hull. In particular R_I(W)≤δ. Let W0 be x on A∪S_x and zero elsewhere; it is the midpoint of x and x′ reflected on omitted coordinates, both actual sphere points in the target certificate S_x. Then ||W−W0||=sqrt(E), and R_I(W0)≤δ+2B sqrt(E).

For any p∈I\J and q∈J\I, the affine difference g=f_q−f_p is a source crossing pair, hence g(W0)≤δ+2B sqrt(E). It is the negative of a target crossing pair at x′, so g(x′)≥−δ. The midpoint identity gives

    f_q(x)−f_p(x) ≤ 3δ+4B sqrt(E).

Now inspect any source crossing pair i∈I, j∉I.

- If i∈J and j∉J, the target certificate gives f_j−f_i≤δ.
- If i∈I\J and j∈J\I, the displayed swap bound applies.
- If i∈I∩J and j∈J\I, choose p∈I\J. Target ordering gives f_p−f_i≤δ, and the swap bound gives f_j−f_p≤3δ+4B sqrt(E). Sum.
- If i∈I\J and j is outside both, choose q∈J\I. Target ordering gives f_j−f_q≤δ, and swap bound gives f_q−f_i≤3δ+4B sqrt(E). Sum.

All source crossing gaps are therefore at most 4δ+4B sqrt(E), within the claimed bound. This proof handles arbitrary overlaps of I and J, including complete ties. It does not convert swap regret to sum-of-k score error, which would introduce an unnecessary k multiplier.

## 3. Two actual sphere completions with disjoint approximate top-k choices

At any observed sphere fiber define its center z0 by zero-filling unmeasured coordinates. Let I0 be any true top-k set for the known center scores c'_i=f_i(z0) (the center may not itself lie on the sphere, but these scores are affine and known).

If no common ε-swap-regret set exists over the actual compatible sphere points, in particular some actual point x violates I0: R_{I0}(x)>ε. Reflect every unobserved coordinate to get another actual sphere point y.

Claim: no single size-k set I can meet ε/2 swap regret at both x and y. Suppose otherwise. For each a∈I0\I and b∈I\I0, center ordering gives c'_a≥c'_b. Since a is excluded from I and b selected, its regret bounds at x and y give

    f_a(x)−f_b(x)≤ε/2,
    f_a(y)−f_b(y)≤ε/2.

Their sum equals 2(c'_a−c'_b)≥0 by reflection. Therefore

    |f_a(x)−f_b(x)|≤ε/2

for every swapped such pair.

For any a∈I0,b∉I0, we now show f_b(x)−f_a(x)≤ε:
- if a∈I, b∉I, the direct ε/2 cross bound of I suffices;
- if a∉I, b∈I, the swapped pair bound suffices;
- if both in I, take any a′∈I0\I (exists when b∈I\I0); use f_a′−f_a≤ε/2 from I's regret bound and f_b−f_a′≤ε/2 from swap proximity;
- if both outside I, take any b′∈I\I0; use f_b−f_b′≤ε/2 and f_b′−f_a≤ε/2.

If I=I0 the conclusion is immediate as well. Thus I0 has swap regret≤ε at x, contradiction. This proves disjointness of the entire collections of ε/2-acceptable sets at two actual consistent sphere completions, without imposing a unique tie priority.

## 4. Adaptive procedure and convex-domain variants

Execute the same known spread-completion algorithm as the preceding δ-certificate theorem. Check first for a common ε-swap-regret set over the current actual fiber. If none, choose the δ-certificate of its spread sphere completion (size≤C). If m<80 B² C r²/(ε−8δ)², read all remaining coords. Otherwise probe its new coordinates as a spread round.

If a later compatible point x has source selected set regret>ε/2 for any prior spread round, the preceding compatibility lemma implies conflict with its fixed δ-cert assignments (otherwise margin≤4δ+2sqrt(5) B sqrt(Cr²/m)≤ε/2). This charges a newly probed coordinate of its target certificate. Whenever current fiber still lacks a common ε-set, the previous section gives two actual consistent points with disjoint ε/2-acceptable set collections. Every prior spread round charges at least one such target cert, neither wholly measured yet (otherwise its δ-set would be a common ε-set). Hence at most 2(C−1) completed rounds before an unresolved stage, and ≤2C−1 total spread rounds at ≤C probes each; fallback has the same bound as before.

This proves the sphere theorem for unordered top-k sets. The additive tolerance is swap gaps, not score-sum error or exact recall. In actual unit-vector ANN each swap inner-product gap≤ε implies the selected squared distance exceeds that of an excluded item by at most 2ε; a uniform multiplicative guarantee additionally needs nonzero nearest-distance margins.

**Full unconditional convex domains:** choose zero-fill rather than spread, W is the true reflection midpoint with E=0. The inside compatibility proof above gives R_I(x)≤4δ with no dimension term. Reflection of unseen coordinates keeps the actual point in the convex domain; the same center/disjointness argument and charging prove D_{ε,k}≤C_{δ,k}(2C_{δ,k}−1) for ε>8δ. This requires coordinatewise centered reflection invariance and convexity, as in the predecessor.

**Exact top-k and homogeneous sphere:** a size-k unordered set I is genuine top-k iff it maximizes the affine sum score F_I=Σ_{i∈I} f_i among all size-k subsets. This exact equivalence holds at every compatible query, hence for entire exact certificates and exact adaptive probe tasks; no algorithm must enumerate the sum labels efficiently for the information-theoretic statement. Therefore the full-ball exact quadratic theorem applies directly to exact top-k any ties, and the homogeneous sphere linear-rigidity theorem applies directly to those sum labels for exact top-k. In the latter case for 1≤k<n the coordinate support of all k-sum differences equals that of original item differences (one-item swaps with k−1 other IDs expose every pair difference); thus its high-dimensional active-support conclusion is on the actual items. This reduction is for **exact** order semantics only; the direct approximate proof above avoids a k factor from sum scores.

## 5. Independent exact controls

True rational sphere points and reflected completions, actual affine score stocks and arbitrary unordered size-k sets (k=1,2,3) are generated. The replay enumerates every valid exact/δ approximate certificate of both actual completions, checks all compatible pairs using exact squared inequalities for the inside/outside margin, and checks the reflected disjointness of approximate sets by independently enumerating all candidate ID sets and all swap bridges. It also computes the exact summed-coefficient affine labels of every size-k subset and exhaustively verifies their one-label certificate condition against the direct top-k pair condition for all coordinate masks.

MATCH:
- 220 actual affine sphere/query top-k banks including 64 true score-tie banks.
- 7,931 compatible top-k certificate pairs (1,151 exact), 4,662 inside unions and 3,269 outside unions, 1,209 cases of actual source regret>δ; all 7,931 unified margin checks.
- 313 actual approximate-disjointness cases and 1,510 independently examined candidate sets, 36 nontrivial actual reflected swap bridge checks.
- 16,288 exact k-sum vs direct certificate equivalence verifications.
- 37,626 exact assertions. These are synthetic true score/geometry controls, not measured ANN recall.
