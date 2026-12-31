# Exact fractional-transversal projection dual for cube external λ-sink admissibility

This is a new finite characterization for every selected neighbor subset of the centered cube-corner stock. It is the original external λ-sink semantics, not the stricter centered-cube-support surrogate.

Let Y={−1,+1}^d/√d, source 0, candidate set S⊂Y nonempty. For any missing sign corner s∈Y∖S, form the family of nonempty masks

F_s={F=s△y : y∈S},

where XOR means the coordinates on which signs differ. In nonnegative coordinate space define the fractional-transversal polyhedron

Q_s = { a∈R^d : a_i≥0 for all i, sum_{i∈F}a_i≥1 for all F∈F_s, sum_i a_i≥4 }.

It is nonempty (take all weights sufficiently large), closed and convex. Let A(a)=sum_i a_i.

## Theorem

For δ=1−λ^{-2}∈(0,1), the selected set S covers all truly bad external queries iff every missing s satisfies

**dist²((4/(dδ))·1, Q_s) ≥ 16(1−δ)/(dδ²).**

The distance is ordinary Euclidean squared distance in the coordinate-weight space. Equality is safe. Equivalently the exact local critical δ for directions with maximizing sign s is

**δ_s = (8/d) max_{a∈Q_s} (A(a)−2)/||a||².**

Then S is admissible iff δ≥max_{s∉S}δ_s; if no corners are missing, there is no constraint. For an empty selected set the graph is not admissible for any finite λ, separately. In this formulation the auxiliary fractional-transversal constraints come from actual selected difference masks; no new virtual neighbor or arbitrary reconstructed target is introduced.

## Proof

For a nonzero query direction u choose maximizing cube sign s and normalized coordinate absolute weights w_i=|u_i|/sum |u_i|, so w≥0,sum w=1. Every such w is attainable by a unit query direction with sign s (zero-weight signs may be arbitrary). Put m(w)=min_{F∈F_s} sum_{i∈F}w_i and H(w)=1/(d||w||²). The exact radial support formula in proof.md, equivalently the weighted mismatch calculation in sensitivity-threshold.md, says the directional requirement is δ≥H(w)g(m(w)), with

g(m)=8m(1−2m) for 0≤m≤1/4; g(m)=1 for m≥1/4.

This includes the fact that if H(w)≤δ the direction has no bad radius at all, and the open bad interval ensures equality safe. If s itself is selected, m=0 and all its sign directions covered, so only missing s need be considered.

First establish the equality for critical δ_s as the maximum over normalized weights. Given w with m=m(w)>0, put a=w/m. It satisfies all mask-cover inequalities, A=1/m. When m≤1/4, A≥4 and

H(w)g(m) = (8/d) (A−2)/||a||².

When m>1/4, A<4. Scale a further to a'=(4/A)a, so all cover inequalities remain true and A'=4. Then (8/d)(4−2)/||a'||²=A²/(d||a||²)=1/(d||w||²)=H(w)g(m). If m=0 the directional threshold is zero; there are positive thresholds (e.g. uniform weights over all d coordinates for a missing corner) so it does not change the maximum. Thus the max of the fractional objective over Q_s is at least the true local directional max.

Conversely for any a∈Q_s let w=a/A. All actual mask costs are ≥1/A with A≥4. The function g is nondecreasing on [0,∞) (increasing up to 1/4 then constant). Therefore H(w)g(m(w))≥H(w)g(1/A)=(8/d)(A−2)/||a||². Taking sup recovers the reverse inequality. The true directional function is continuous on the compact normalized-weight simplex; Q_s objective is continuous with positive denominator (A≥4), tends to zero at infinity and is positive at some feasible finite a, so its maximum is attained. This proves the exact critical δ_s.

Finally for fixed δ>0 put z=dδ/8. The inequality δ≥δ_s holds iff for every a∈Q_s,

z||a||²−A(a)+2≥0.

Completing the square gives
z||a−(1/(2z))·1||² +2−d/(4z)≥0.
Thus the Euclidean projection of (1/(2z))·1 onto Q_s must have squared distance at least d/(4z²)−2/z =16(1−δ)/(dδ²), and the center is 4/(dδ)·1. This exactly gives the stated condition. Strict failure admits a genuine maximizing sign query and a bad radial interval point that no selected neighbor strictly improves.

## Algorithmic and combinatorial meaning

For a fixed sign s this is an ordinary convex Euclidean projection onto a nonempty rational polyhedron when δ is rational. In principle one can reuse the usual KKT/active-set or exact rational convex quadratic oracle; the dimension is d and constraints are the finite selected masks. This is an alternative exact all-directions oracle to the original bad-ball/sink-polyhedron test, now in *fractional hitting-weight space*. One still needs every missing sign stock, potentially exponentially many in d; we do not assert improved query-time or polynomial-in-d complexity for the entire graph design. The condition is not monotone in a single cardinality parameter beyond the exact local threshold results. Its purpose is to expose the right combinatorial geometry: a sparse integer library of selected directions is admissible precisely when its dual fractional transversal polyhedra stay outside a known Euclidean ball.

The weighted witnesses used in the perfect Hamming code and sensitivity thresholds are special feasible normalized-weight patterns in this representation. Pair structures and singleton degree constraints translate into explicit fractional-cover inequalities. This unifies those concrete calculations without requiring a general unrestricted spherical-code claim.
