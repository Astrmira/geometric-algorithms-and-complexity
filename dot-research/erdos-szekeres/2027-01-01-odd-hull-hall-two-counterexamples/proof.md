# Two natural odd-hull Hall conjectures are false, even at h=K

Status: **both conjectures withdrawn by exact counterexamples**. Ordinary planar general-position geometry. This does not refute Erdős–Szekeres or the proved sharp h=K three-copoint stratum. The two Hall models were attempted in sequence and are deliberately preserved here as a discovery/falsification record, not assumed premises.

## Definitions and proposed implications

Let P be a finite planar point set with no three collinear, H the labels of its convex hull, h=|H|, and K the largest cardinality of a convex-position subset of P. For x∈P, let m_P(x) be its number of copoints (inclusion-maximal convexly closed subsets not containing x). Concretely, the copoints attached to x are exactly the inclusion-maximal sets among the two closed halfplane traces bounded by each line xy, with x removed. Each trace can be tilted toward the included boundary label y to separate x from it strictly. Conversely, a maximal closed set not containing x has a strictly separating halfplane which may be advanced to have boundary through x, and then rotated to its first additional label; thus this finite mask characterization is exact. The elementary rotating-line description gives an odd number of copoints at every root. Deleting points other than x does not increase their number: maximal runs in the cyclic add/remove event sequence can disappear or merge, not split.

For an inner x, consider odd hull sets S⊂H of size at least 3. The proposed **strong balanced-hull Hall model** permits S if m_{S∪{x}}(x)=|S|. Equivalently every halfplane through x avoiding S on its boundary has floor(|S|/2) or ceil(|S|/2) labels: the events alternate. Necessarily |S|≤m_P(x). The proposed **weak containment-hull Hall model**, after the strong model failed, permits S if |S|≤m_P(x) and x∈conv(S). In GP the latter containment is strict interior. The strong condition implies interior containment and is genuinely stronger.

If every inner label admitted an injective assignment to distinct permitted S with h=K, hull labels could receive their own singletons. Then N≤2^{K−1}, and for each odd threshold r, N_{m≤r}≤Σ_{j≤r, j odd} C(K,j). This was the motivating root-level compression, not a proof. Hall's condition is necessary for either matching: every set U of inner labels must have at least |U| distinct allowed codes in its union.

## Counterexample 1 (the strong balanced condition)

Consider the following 16 integer points indexed 0 through 15:
[["0","0"],["1","720"],["2","820"],["3","836"],["4","839"],["5","10080"],["6","10096"],["7","10099"],["8","10220"],["9","10223"],["10","10236"],["11","163792"],["12","163795"],["13","163808"],["14","163877"],["15","2785926"]].

This is the classical binary blocks Erdős–Szekeres extremal configuration (a simple explicit strict slope-separated realization). Independently of the classical proof, all 560 triple determinants are nonzero and exhaustive testing of all 65,535 nonempty subsets gives exactly 16, 120, 560, 1119, 802 convex subsets of cardinalities 1 through 5, and none larger. Its CCW hull is H=(0,4,10,14,15), hence h=K=5.

For U={5,6,7,8,9}, every strong allowed code is among the same four masks 13,14,21,22, with bit positions referring to this ordered hull list. In fact each of those five roots has precisely those four codes. The exact rows (including true m_P values) are:
[{"x":5,"m":3,"allowed":[13,14,21,22]},{"x":6,"m":5,"allowed":[13,14,21,22]},{"x":7,"m":3,"allowed":[13,14,21,22]},{"x":8,"m":3,"allowed":[13,14,21,22]},{"x":9,"m":3,"allowed":[13,14,21,22]}]
Therefore five rooted points have only four possible codes. In particular the sole root with m=5 in this group cannot take the whole five-element H under the balanced requirement, even though every inner point is in conv(H). The first conjecture is false on a classical sharp ES configuration.

## Counterexample 2 (even mere containment)

A much smaller and geometrically transparent obstruction refutes the weaker model. Let H be the four cyclic diamond vertices (-6,0), (0,-6), (6,0), (0,6). The three inner points are x=(1,-1), y=(2,-3), z=(3,-2). Their coordinates satisfy u>0, v<0, u-v<6, so all three lie strictly in the same cell of the hull diagonals. Each is contained in exactly two hull triangles, {0,1,2} and {1,2,3}, and no other odd hull subset can have size at least 3.

All 35 triple determinants are nonzero. The exhaustive independent convex-subset census among 127 nonempty subsets is 7,21,35,15 at sizes 1,2,3,4 and zero beyond. Thus h=K=4. The three inner points have respective m_P=5,3,3. Their complete weak code lists are all {7,14} in hull bit encoding. Hall's inequality fails 3>2.

The root with m_P=5 is not part of the previously proved m=3 injection theorem and may have m_P>K. The other two points alone fit the two triangles. The obstruction therefore identifies a higher-layer grading issue, rather than overturning the sharp three-copoint theorem. Allowing all hull subsets containing a root cannot extend that theorem to the higher strata. A successful full root-level encoding needs nonlocal or composite labels, or a different invariant; the replacement must not be silently substituted for these refuted statements.

## Replay

Run `node check.js`. All determinants, hull orientations, copoint masks, subset enumerations, and containment tests use integer arithmetic. General-position hull membership is exact: adding a root to a hull-subset leaves its hull size unchanged precisely when the root is interior. For the strong condition the maximal-halfplane-mask characterization is applied directly to every odd hull subset plus x, not inferred from a numerical balanced-event heuristic. Expected JSON is in control.json.

