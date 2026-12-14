# C1: relative price for one witness, against unrestricted outsider balls

This strengthens [the contact dictionary calculation](../c1-contact-dictionary/README.md). On the **same note 49 chart**, for every grid witness B at depth d≥1 and every m≥1 arbitrary Euclidean reference balls D, let M count distinct B hits p paid for by at least one reference, meaning

    P_D(p)≥0,    P_D(p)<32(−P_B(p)),     P_E(p)=||p−z_E||²−R_E².

All references may be chosen **after** B; their radii are arbitrary positive numbers, but powers are monic, not individually rescaled. The price is relative to the actual inside squared-power margin. It is not the [absolute angular/slack certificate](../c1-all-radii-expiring-cones/README.md).

**Result.** Uniformly over the grid, K≥1 and the witness,

    M ≤ 24m + √(336md).

Thus paying for a fixed positive fraction of the hits of any k-heavy B with k=floor(d/16) requires Ω(d) distinct reference balls even chosen locally. This is sharp: one ball through each requested hit suffices. Individually one arbitrary reference can pay at most O(1+log d) hits of any B and the logarithm is attained for a particular family of heavy witnesses. The collective bound is stronger than adding m copies of the individual bound. These statements concern the original distinct chart labels, not replicated samples or arbitrary free configurations.

## 1. An exact four-coefficient comparison

Use [note 49 §§2–3](../../../notes/49_congruent_balls_tangent_to_a_line.md) before division by the common radius. The radix is b=4096Λ², Λ=K8^d, radius R=Λ b^d, and the grid center for B=(s,t) is (A_s,Rv_t) with A_s the binary digits of s read in radix b. Write θ_i=b^i/16, h_i=1/(K8^i). The only possible hit at level i has coordinates

    p_i=(A_s+θ_i f_i, θ_i² v_w/(2R)),
    f_i=1−h_i²/4−(A_s−A_u)/θ_i ∈ [1/2,1],

where u,w truncate s,t to their first d−i and i digits, respectively (suffixes zeroed). The interval bound follows from 0≤(A_s−A_u)/θ_i≤16/(b−1). There is no hit at ineligible levels. At each hit, h_i²/3 < −P_B(p_i)/θ_i² ≤ h_i² by the same calculation as in [dictionary §3](../c1-contact-dictionary/README.md).

The difference P_D−P_B is affine. In a transverse orthonormal basis consisting of v_t and its clockwise quarter-turn this implies

    (P_D(p_i)−P_B(p_i))/θ_i² = C/θ_i² + b₁ f_i/θ_i + W_i,
    W_i = a cos φ_i + e sin φ_i,

with four real constants independent of i. Here φ_i is the angle from v_w to v_t, namely the sum of 2 arctan h_j over one bits t_j at j>i, numbering from 1 at the most significant bit. Payment forces the displayed sum to lie between h_i²/3 and 33h_i².

If the next such bit j=j(i) exists, φ_i≤16h_j/7≤2/7 and

    cos φ_i ≥ 9/10,        h_j ≤ sin φ_i ≤ 3h_j.

For the lower bound use sin(2 arctan h_j)=2h_j/(1+h_j²). If j is missing then φ_i=0 exactly. On each interval of levels with the same j, W_i is **constant**, even if a and e nearly cancel.

## 2. At most 24 exceptional levels per reference

Split the W term as follows.

* Missing j, or e=0, or |a|>16|e|h_j: if a≠0, |W_i| is between |a|/2 and 5|a|. If a=0 in these cases the term vanishes.
* With j present and e≠0, if |a|<|e|h_j/4 then |W_i| is between |e|h_j/2 and 5|e|h_j.
* Otherwise with j present and e≠0, |a|/(|e|h_j)∈[1/4,16]. There are at most three such j since h_j changes by factors of eight. Keep each such j as a separate class, using its exact constant W_i, possibly zero.

This gives at most five classes, and in each the nonzero |W_i| vary by at most 10Λ. Denote the magnitudes of the other terms by X_i=|C|/θ_i² and Y_i=|b₁|f_i/θ_i. Ignore all zero terms, including when C or b₁ vanishes identically. If all vanish there is no payment.

A pair of positive magnitudes within a factor eight of each other occurs at most once for X,Y (their ratio changes by a factor at least b/2 between any two distinct levels). For X,W or Y,W it occurs at most once per class since b/2>64·10Λ. Charge at most 11 levels altogether for such possible cancellations. No assertion about signs is needed.

At every remaining paying level the largest term exceeds the others by a factor at least eight, so the absolute sum lies between 3/4 and 5/4 of that magnitude. The magnitude must lie in [4h_i²/15,44h_i²]. The ratio of endpoints after division by h_i² is 165. For X or Y there is at most one such level each, because b/(2·64)>165. In the first class, W has nonzero variation factor at most ten, hence can win on at most two paying levels since 64²>10·165. The same two-level bound holds on each of the at most three constant classes. Thus at most 11+2+8≤24 levels have been charged, including all cases with no next one bit.

The only remaining payments have e≠0, a next one bit j, and

    4/75 ≤ |e| h_j/h_i² = |e| K 8^(2i−j) ≤ 88.

In particular with one real center u_D=−log₈(|e|K) they satisfy

    |2i−j(i)−u_D| ≤ 3.                         (*)

## 3. Why many references cannot multiply the logarithmic gain

Let the one bits of t be j₁<…<j_s, with j₀=0. The levels with next bit j_l form the disjoint integer gaps [j_{l−1},j_l). For one fixed center at most four levels in each gap satisfy (*). To see the individual O(log d) bound, list the distinct end bits j for which (*) holds in increasing order. Each has j≥u_D−3. For consecutive entries j,j' we have i'≥j, hence j'−u_D≥2(j−u_D)−3. At most seven integer endpoints lie in [u_D−3,u_D+3]. Beyond this interval the positive excess j−u_D−3 at least doubles; after one more integer step it is at least one. Whenever there is a payment of type (*) the center lies in [−d−3,d+3], so the excess is at most 2d. This proves the individual bound.

Collect the nonexceptional paid levels across all references, with duplicates counted once, and call their number U. Thus M≤24m+U. If U>0, call a gap I=[a,j) of length ℓ dense when it contains at least Uℓ/(2d) of these levels. Nondense gaps together account for at most U/2, so the dense gaps have total length at least U/2. Every responsible center for a level in I lies in the closed interval

    E_I=[a−4ℓ,j+2ℓ].

Indeed 2i−j runs from a−ℓ to j−2, with error at most three, and ℓ≥1. Since a center pays at most four levels per gap, E_I contains at least Uℓ/(8d) centers counting reference multiplicities.

Choose a pairwise disjoint subfamily of dense enlarged intervals by repeatedly taking a longest interval and removing all that intersect it. Each removed interval is contained in the concentric triple of a chosen interval. As the original dense gaps were disjoint and their union covered by these triples, the chosen original lengths sum to at least U/42. Summing their center counts gives m≥U²/(336d), as required.

## 4. Attaining the individual logarithm

Choose s=0 and t with one bits exactly at powers of two up to d. For j=2^l≤d, l≥3, the level i=j/2+1 has t_i=0, hence is eligible, and its next one bit is j. In fact B is heavy since only O(log d) levels are lost. Let J rotate the transverse plane counterclockwise by 90 degrees. Choose e=1/(64K) and reference center (0,R(v_t+e Jv_t)), radius R√(1+e²). Its constant power term equals that of B, and the normalized power difference is exactly e sin φ_i. For the indicated levels

    h_i² ≤ e sin φ_i ≤ 3 h_i²

because 2i−j=2. With the inside power bounds of §1 this means P_D≥0 and P_D<32(−P_B), as required. Thus one nongrid ball really can pay Θ(log d) hits. No exact one-hit grid assertion extends to all balls.

The [exact controls](check.py) check the tilted-reference powers at both endpoints of the finite-radius loss interval (they are affine in that loss), enumerate the next-bit gaps and center tests through d=10, and stress larger collective profiles. They do not replace the uniform proof.
