# Completeness of the padded-arc consistency cut

Let a finite set of closed arcs modulo 1 be represented by real intervals, each of length ≤1/2, with at least one anchor of length strictly <1/2. Empty interval already gives one-cut certificate. If the whole family has no common point, **one of the one-/two-/three-window strict obstructions in the main proof always exists**, after choosing real integer lifts. This is a complete elementary Helly-type test in this restricted family, not merely a sufficient inequality.

Proof: choose a short anchor I=[a,A]. For any j with interval J=[b,B], a lift J+k intersects I iff

    ceil(a−B) ≤ k ≤ floor(A−b).

If none exists, choose k=floor(A−b)+1. Then b+k>A and B+k−1<a (otherwise shift k−1 intersects I; b+k−1≤A by definition). This gives the exact two-window obstruction. If one exists it is unique, because the sum of the two arc lengths is less than 1. Lift each J uniquely and clip to I. The intersection of these ordinary closed real intervals is empty iff their maximum left endpoint exceeds their minimum right endpoint. If empty, choose B=[b,B] furnishing the rightmost obstruction to the left (minimum clipped right), C=[c,C] furnishing the left endpoint to the right (maximum clipped left). Since each individually meets I, the two extremal endpoints are not from I: B<c. Also A<b+1 and C<a+1 because each of B,C meets I and their lengths plus the short I length are strictly less than 1. Apply the three-window formula in the ordering [b,B],[a,A],[c,C]. This is the requisite triple strict obstruction.

Computing the obstruction after interval endpoints are available requires only one pass, O(number of arcs), with exact rational comparisons and integer floors/ceilings. In the metric chart, the rational t=0 tangent is always available, so choosing the largest lower/smallest upper bounds leaves every motion interval of width ≤1/2−κ|v−u|. Therefore any genuine nonzero-motion interval is shorter than a semicircle. If all available intervals are exactly semicircles, the short-anchor hypothesis cannot simply be dropped: arcs [0,1/2], [1/2,1], [1/4,3/4], [3/4,5/4] have pair/triple intersection, but all four have empty common intersection. This is an exact boundary counterexample; it does not occur if at least one chosen motion window is strictly shorter.

The exact branch generator may use distinct descriptors of the same underlying crossing in different metric frames, since all are simultaneous necessary arcs. No unjustified identification of frames or axis representatives occurs.
