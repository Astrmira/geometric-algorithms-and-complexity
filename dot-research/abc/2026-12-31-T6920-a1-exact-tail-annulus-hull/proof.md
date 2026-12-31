# A1: Exact tail-cap cosine hull on a uniform signed quantization grid

2026-12-31. Companion to the projection-box hull and tail-norm radius packets. This is an exact finite-dimensional geometric optimization theorem for a particular certified score metadata format. It is not a general optimization-complexity claim or a production modification.

## 1. Metadata geometry and statement

Let q=(w,q_perp) be a nonzero raw query, r=||q_perp||, Q=||q||². Retain m<D coordinates of a nonzero actual data unit direction, each with a certified sign and magnitude bin
\[
[a_i,b_i]=[k_i/G,\min((k_i+1)/G,1)],\quad G=2^t,\quad 0\le k_i\le G.
\]
An omitted coordinate subspace exists. Reflect visible coordinate i if its recorded sign is negative, absorbing that reflection into the corresponding raw query coefficient w_i. Thus all visible box coordinates z_i have 0≤a_i≤z_i≤b_i. The metadata also gives a certified upper bound T∈[0,1] on the omitted norm, with T² rational, e.g. the dyadic upper code from the previous packet. Set ρ²=1−T². No assumption is made about the unobserved actual direction beyond this box and tail condition; in particular additional top-m selection constraints are not used for the sharpness claim. The result applies also to arbitrary fixed retained coordinate sets.

The continuous ambiguity set of visible projections is the box intersected with the closed annulus ρ²≤||z||²≤1. It is feasible iff ||a||²≤1 and ||b||²≥ρ²: all magnitudes are nonnegative, the minimum and maximum box norms occur at a and b, and the diagonal segment joins their values continuously. If infeasible the metadata cannot certify any rejection. m=0 is separately immediate (unit vectors require T=1).

The exact raw dot maximum over compatible real directions is
\[
H_T(w)=\max\{w\cdot z+r\sqrt{1-\|z\|^2}:a\le z\le b,\rho^2\le\|z\|^2\le1\}.
\]
At every feasible z the maximizing omitted direction is parallel to q_perp and has norm sqrt(1−||z||²), at most T; for r=0 choose any omitted direction of that norm. Thus this really is the continuous unit-vector hull, with minimum −H_T(−w) and real cosine interval divided by sqrt Q. It remains conservative for actual finite-f32 vectors contained in the metadata, but it need not be optimal among only finite-f32 directions.

**Theorem.** The exact hull endpoints can be obtained by the earlier O(m log m) scalar clipping sweep, a second such sweep at radius ρ when applicable, and at worst a finite integer-grid dynamic program using
\[
O\!left(m\log(m+1)+m^2(U+1)\right)
\]
rational/arithmetic operations and O(m+U+1) arithmetic workspace per endpoint, with
\[
U\le\min\{G^2,2G\sqrt m+m\}.
\]
The dependence on G is explicit; this is not a bit-polynomial time claim in an unbounded precision t. The special grid structure is essential to the finite capacity bound.

## 2. Reduction to the inner sphere

First solve the ordinary box∩unit-ball problem without the lower norm constraint, with the exact clipping method in `A1-quantized-projection-box-exact-cosine-hull`. Let z* be a returned maximizing point. Its norm is directly available: in the positive-root case ||z*||²=1−r²/λ², and in the linear case it is either the returned corner norm or 1. A boundary singleton is handled separately.

If ||z*||≥ρ, this is also an annulus maximum. Otherwise take any annulus competitor y. The line segment from z* to y is within the convex box∩unit ball and crosses the inner sphere ||z||=ρ (even if it intersects it at the endpoint y). The ordinary objective F(z)=w·z+r sqrt(1−||z||²) is concave on the closed ball, and F(z*)≥F(y). Thus at a crossing point F≥F(y). Compactness of the box∩inner sphere gives
\[
H_T(w)=rT+\max\{w\cdot z:a\le z\le b,\|z\|^2=\rho^2\}.
\]
This remains correct for r=0 and nonunique ordinary maxima. No claim that the annulus itself is convex is used. Feasible degenerate cases ||a||=ρ or ||b||=ρ have the corresponding boundary singleton; if the first occurs, an ordinary maximizer cannot be strictly inside the inner radius. The cases ρ=0 or T=0 are valid in these formulas.

It remains to solve a linear objective on a sphere-intersection with a one-sided magnitude box.

## 3. Nonnegative Lagrange multiplier regime

The box linear maximizers have every positive-w coordinate at b_i and every negative-w coordinate at a_i. Zero-weight coordinates can vary freely. Let v− be this box-maximizing vector with zero-weight coordinates a_i, and v+ with them b_i.

If ||v−||≤ρ≤||v+||, a continuous segment between these two box linear maximizers attains radius ρ, with their common objective value.

If ||v−||>ρ, and min norm ||a||<ρ, the vector
\[
z_i(\lambda)=\operatorname{clip}(w_i/\lambda,a_i,b_i)
\]
varies continuously toward a as λ increases, with limiting v− as λ decreases to zero. Choose λ>0 with ||z(λ)||=ρ. The root exists by continuity and may be a plateau. For every sphere competitor z', the clipping signs give (w−λz)·(z'−z)≤0, and λz·(z'−z)≤0 since both have norm ρ. Thus z is a linear maximizer. The case ||a||=ρ is the singleton above.

For the exact sweep, maintain rational C=sum(clipped endpoint²), P=sum(free w_i²), S=sum(clipped w_i endpoint). A positive root in a breakpoint interval solves λ²=P/(ρ²−C) when P>0 and ρ²>C, and the exact objective is S+sqrt(P(ρ²−C)). A plateau with P=0,C=ρ² is allowed, with objective S. Positive rational breakpoints are checked using squared endpoints exactly as in the earlier sweep. Complexity O(m log(m+1)) arithmetic. These cases cover every instance with ||v+||≥ρ.

## 4. Negative preference regime: extreme squared coordinates

Now suppose ||v+||<ρ. Then attaining norm ρ requires increasing some negative-w coordinate above a_i, even if all nonnegative-w coordinates have already reached b_i. At any linear maximizer all nonnegative-w coordinates must be at b_i. In fact, if some such coordinate i has z_i<b_i, some negative-w j must have z_j>a_j: otherwise the squared norm would be at most ||v+||²<ρ². Transfer a sufficiently small positive mass from z_j² to z_i², staying in both squared intervals. This increases or preserves i's term and strictly increases the negative-w j term because z_j strictly decreases. The total squared norm is unchanged, contradicting maximality.

Fix all nonnegative-w coordinates at their upper endpoints. For negative-weight coordinates write c_i=−w_i>0 and X_i=z_i². The remaining problem minimizes the concave function
\[
\sum_i c_i\sqrt{X_i}
\]
over the compact nonempty polytope with a_i²≤X_i≤b_i² and one equality specifying its total. A minimum is attained at a vertex: every point is a convex combination of vertices, and concavity makes at least one of those vertex values no greater. Every vertex has at most one coordinate strictly between its squared endpoints; otherwise a small opposite perturbation in two interior coordinates expresses it as a nontrivial midpoint of feasible points. This conclusion does not require strict concavity or an assumption about a unique minimizer.

The possibility of all-endpoint vertices is included. There is always at least one nondegenerate negative-weight bin when ||v+||<ρ and the sphere is feasible.

## 5. Uniform-grid exact dynamic program

Let H=G²(ρ²−||v+||²)>0 be the rational squared-mass deficit. For each nondegenerate negative-weight bin i, the full increment in integer units is
\[
d_i=G^2(b_i^2-a_i^2)=2k_i+1
\]
and its full objective-cost increment is c_i(b_i−a_i)=c_i/G. Discard degenerate bins. We need full increments for some bins and at most one partial increment, with total exactly H.

For each possible partial index j, run a standard finite 0/1 dynamic program indexed by integer mass s=0,...,floor(H), over the other bins. Its state is the minimum rational full-cost increment among endpoint choices totaling s; states may be unreachable. Initialize cost[0]=0, all others unreachable, and for each other bin update in descending s to preserve 0/1 choices. A full endpoint choice can never exceed H, so truncating the state range loses no feasible vertex.

For every reachable s with 0≤H−s≤d_j, the objective-cost increment for the partial j is
\[
c_j\left(\sqrt{a_j^2+(H-s)/G^2}-a_j\right).
\]
Add it to the minimum rational full-cost state. Take the least of these candidates over all j and s. Equality at 0 or d_j is allowed, so pure all-endpoint vertices are included by selecting any eligible bin j as the nominal partial one. This enumerates a vertex-optimal solution by the previous structural lemma. All comparisons of candidates are comparisons between a rational plus a nonnegative rational radical, which are exact by elementary sign-aware squaring. Subtract the optimal increment from w·v+ to obtain the exact maximum linear value. This may contain one negative radical; adding rT gives at most two scalar radicals.

There are at most m partial-index choices, each with at most m full-bin updates and O(U+1) states, where U=floor(H). The memory can be reused per j. Feasibility gives H≤Σ d_i and ρ²≤1 gives H≤G². Moreover, because the original box is feasible, Σ k_i²/G²=||a||²≤1:
\[
\sum_i d_i\le2\sum_i k_i+m\le2G\sqrt m+m.
\]
This proves the stated capacity and arithmetic bounds. An implementation may use min(H,G²,Σd_i) prospectively or use a cheaper conservative radius/box test and reserve this exact annulus solve for unresolved candidates. No general complexity or runtime claim outside the uniform-grid sidecar is made.

For exact controls below, finite sums of radicals are compared without floating approximations. One can recursively represent any expression in the real multiquadratic algebra generated by the finitely many nonnegative rational radicands, split as A+B sqrt(d), and compare signs: when A and B sqrt(d) have opposite nonzero signs, compare A²−dB² in the algebra with one fewer generator. This is valid even when fixed radicands are algebraically dependent; the step compares their true real values. In this packet each compared optimum has a constant number of radicals.

## 6. Actual strict improvement over both independent bounds

Take actual raw finite vector b_data=(1,2,2) and query q=(−2,−1,3), m=2, G=4. The actual unit data direction is (1/3,2/3,2/3), so the certified retained bins are [1/4,1/2]×[1/2,3/4], and the dyadic upper tail code T=3/4 is valid. Then ρ²=7/16. The ordinary box maximizer is its lower corner (both visible weights negative), with raw maximum −1+3 sqrt(11/16). The independent box-linear and residual-cap upper bound is −1+3(3/4)=5/4. But the exact joint hull requires an additional squared mass 2/16. Its minimum cost is attained by increasing the second coordinate from 1/2 to sqrt(3/8), keeping the first at 1/4 (the two possible vertex costs compare strictly). The joint raw maximum is
\[
7/4-\sqrt{3/8}<5/4
\]
and is also strictly below the ordinary box maximum. It is a true continuous compatible unit vector: the omitted coordinate is 3/4, and the three squared coordinates sum to 1. The actual original raw vector score is safely enclosed. Dividing by ||q||=sqrt(14) gives the corresponding real cosine comparison. This demonstrates a strict extra improvement even after independently intersecting the ordinary exact box hull with a tail cap.

The actual pinned f32 intervals may be formed only using the preceding outward E64(D) and RN32 adapter with all its guard conditions. The pure real hull does not replace exact f32 score ranking, current metadata, or eligible-candidate coverage. It is safe under real mathematical containment; no production code or retrieval performance has been changed.

## 7. Independent exact replay

Run `node replay.js`; the complete JSON is archived as `data.json`. The script includes the prior scalar clipping solver, a separate radius-ρ sweep and exhaustive positive-root active assignment control, and independent brute enumeration of every negative-regime nominal partial index and other endpoint subset versus the integer-mass dynamic program. Direct feasible projected rational samples are checked against both simpler bounds and the exact joint optimum. Constant-size radical expressions are compared by exact rational multiquadratic sign recursion, including dependent radicals.

Archived run: 1,249 box/query/tail cases (393 infeasible), 428 unchanged ordinary optima and 428 inner-sphere cases (24 linear corners,167 positive multiplier roots,237 negative-preference DP, no separate fixed branch because the preceding ordinary test already handles it). 13,923 positive active enumerations (178 valid), 38,712 independent negative vertex enumerations, 29,935 DP states and 13,557 reachable transitions. 48 denser high-grid negative cases with G=16..128, maximum state span 189, and 158 negative fractional-deficit cases. 17,350 actual feasible rational projected sample checks. 300 actual integer-valued finite-f32 raw direction/query cases with exact signs, magnitude quantization, norm and outward dyadic tail code, providing 600 two-sided actual real score containment checks. There were 425 strict upper improvements over the ordinary full-box hull and 765 strict improvements over the separate box-linear/tail bound. This is a mathematical arithmetic test bank, not a distributional benchmark. Total assertions 21,996.
