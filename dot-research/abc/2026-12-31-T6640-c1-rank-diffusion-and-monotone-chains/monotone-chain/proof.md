# C1/C3: arbitrary nonalgebraic coordinate-monotone stock chains have sublogarithmic strong nets for all bounded-format separable tests

## 1. Theorem
Let P consist of N labelled planar points in an order in which X coordinates are monotone and Y coordinates are monotone, each direction independently increasing or decreasing. A coordinate may be constant and ties are allowed. The positions may lie on an arbitrary monotone graph, with no smoothness, algebraic, curvature, spread or precision restriction.

Take any fixed uniformly bounded-format semialgebraic family of separable tests
\[
 X\in I,\quad Y\in J,\quad F(X)+G(Y)<0
\]
with each coordinate domain a bounded union of intervals and isolated points. This includes full axis-parallel ellipses of arbitrary aspect and true arbitrary balls on the parabolic cylinder p=(X,Y,Y^2/2); no coordinate-unimodality of F or G is needed. Bounded format means bound on the entire parameter/predicate degree-size/quantifier format, so there are uniformly bounded numbers of monotonicity and domain pieces on each axis. The weak boundary convention also works.

At every threshold k with R=N/k>=1,
\[
   \tau_k(P)\le O_{\rm fmt}(\min\{N,\ R[1+\ln\ln(4R)]\}).
\tag{1}
\]
In particular a single such stock cannot obtain the full-log all-threshold profile, and its all-scale cost is O(N ln(2N) ln ln(4N)) instead of the unrestricted benchmark Theta(N ln^2 N).

More generally suppose disjoint coordinate-monotone chains P_1,...,P_q of masses m_i cover all but fraction mu of an arbitrary stock (they may use different increasing/decreasing orientations). Set Z=\sum_{i=1}^q sqrt(m_i/N). Then at every threshold
\[
 \tau_k(P)\le O_{\rm fmt}\!\left(\min\{N,\,
 R Z^2[1+\ln\ln(4R\max(1,Z))]+\mu R[1+\ln(2+\mu R)]\}\right).
\tag{2}
\]
This is an instance-adaptive upper bound, with a power-1/2 mass-sum effective chain count Z^2<=q. In the empty chain-list case only the ordinary VC tail term is used. Therefore on any fixed polynomial threshold window [N^a,N^b], 0<a<b<1, a stock cover by q=o(ln N/ln ln N) arbitrary monotone chains plus o(N) uncovered labels has total cost o(N ln^2 N). In particular this is true for any bounded number of nonalgebraic coordinate-monotone arcs, or any family whose mass can be approximated arbitrarily well by a bounded chain count independent of N.

The result concerns the two-coordinate separable test family, and is not an assertion about unrestricted free 3D balls on arbitrary spatial support or arbitrary rotations of ellipse axes. It is an upper bound, not a claim of tightness even on one monotone chain.

## 2. Piece alternations on one arbitrary chain
Reverse the order and/or reflect coordinates so X is nondecreasing. Y is either nondecreasing or nonincreasing. For each query split its declared X domain into the O_fmt(1) intervals of continuous monotonicity of F, retaining finite singleton cut values as their own pieces and excluding undefined positions. Split its Y domain into its given O_fmt(1) intervals and singletons (no need to make G monotone). Take each product domain piece and restrict the **true original query** to that piece; the predicate on it is exactly F(X)+G(Y)<0 or the weak counterpart. Each original query is the union of O_fmt(1) such true pieces. On a monotone chain the labels whose coordinates lie in one fixed interval of X and one fixed interval of Y form one consecutive subinterval of the stock order (possibly empty); this follows from monotonicity and remains true for all endpoint conventions or coordinate ties. Hence every piece has a contiguous stock domain. Classify these actual piece traces according to F's monotonic direction (increasing or decreasing; constants assigned either).

Consider two pieces A,D in the same direction class. Outside the overlap of their contiguous stock domains, at most one of these two **piece traces** is present. Thus their private membership directions can contribute at most two outer intervals of exclusive signs. On the overlapping stock interval, all actual X coordinates belong to the intersection of the two X domain intervals, and both F functions are monotone in the same direction on the entire such common real interval. Both Y domains are valid on the overlap. At each fixed Y=y, their accepted X sections on this common interval are nested initial intervals (or nested final intervals). Consequently two directions of private membership cannot coexist at the same Y. The real Y values admitting each private direction on the common domain are obtained by eliminating X from the two actual bounded-format predicates and the common domain constraints. These are disjoint univariate semialgebraic sets with a uniformly bounded number of interval and point components, including coincident branches, poles, degree drops and weak/strict endpoints. Ordering the overlap by its monotone Y coordinates therefore gives uniformly bounded exclusive alternation. Direction reversal of the stock Y order does not change its length. Equal ordinates may be refined consistently because they can never support both directions of private membership. Combine the overlap and the two outside domain intervals to obtain a uniform forbidden private alternation length s_fmt on the entire chain for either direction class of piece traces.

The comparison uses full restricted **piece traces**, not only a chosen marked subset. It intentionally does not assert that a private label of A's piece is private relative to the whole original query D: this is not needed. The net problem is on the family of actual pieces, each contained in its own original query. The ordered-packing competitor is precisely its full piece trace. Once a net hits every heavy piece it hits every heavy original query by the constant-piece pigeonhole. This avoids the incorrect inference that two queries independently clipped to different domains are globally nested at each Y.

This proof uses the entire bounded-format hypothesis; just two arbitrary monotone real functions can have arbitrarily many mutual crossings. No restriction on the complexity of the monotone **stock** curve is used.

## 3. Strong nets by ordered packing
Apply the common ordered-packing/sampling lemma from c1_cone_radial_pivot_rank_localization, Section 3 (or c1_twoaxis_stationary_rank_localization, Section 4), with the monograph 11-precision.tex Ordered Packing lemma. There are only two direction classes, each on the whole fixed chain order of N labels. Piece traces are a uniformly bounded-VC family, since the original bounded-format predicates are restricted by two extra interval endpoints per axis. Choose the piece threshold h=c_fmt k since every k-heavy query has a piece with at least that many actual hits.

For completeness, an additive approximation subsample of size n=O_fmt((N/h)^4) preserves all restricted h-heavy pieces at size >=n/(2N/h). Within doubling size bands [t,2t), choose maximal pairwise full-trace intersections <t/4^{s_fmt} in each of the two direction classes. Ordered packing bounds the total count by O_fmt((n/t)(1+ln n)^{s_fmt}). Every unrepresented piece has a constant relative intersection with one representative in its band. A round of O_fmt(n/t) independent uniform draws has probability at least 1/2 of giving a constant-density relative net inside any representative. O_fmt(1+ln ln(4N/h)) rounds of the same sample positions and deterministic constant-size repairs on failed representatives produce a net of O_fmt((n/t)(1+ln ln(4N/h))) labels in expectation; sum over doubling t. All selected labels map back to original stock positions. This gives (1), with the option of taking all labels or of ignoring a group when its threshold exceeds its size.

For the all-integer-threshold sum use \sum_{k=1}^N N/k=O(N ln(2N)) and ln ln(4N/k)<=ln ln(4N).

## 4. Partial chain decomposition law
If the tail stock T of size mu N has >=k/2 hits, an ordinary VC net on T at that threshold costs O_fmt(mu R[1+ln(2+mu R)]), allowing zero cost if |T|<k/2. Otherwise the hit count in the disjoint chains is at least k/2. For nonempty chains put \lambda_i=sqrt(m_i/N)/Z. These sum to one. Some chain contains at least h_i=k\lambda_i/2 actual hits. Apply (1) to that chain at threshold h_i, ignoring h_i>m_i and using all m_i labels when h_i<=1. Its inverse density satisfies
\[
 R_i=m_i/h_i=2RZ\sqrt{m_i/N},\qquad
 \sum_i R_i=2R Z^2,\qquad R_i\le 2RZ.
\]
Hence the sum of chain-net purchases is O_fmt(R Z^2[1+ln ln(4R max(1,Z))]), yielding (2). Positive weights on finite distinct sites can be handled by rational multiplicity approximation exactly as for the earlier ordered packing estimate, with true labels projected back.

For q=o(ln N/ln ln N) and mu=o(1), Z^2<=q, R=N/k lies in a fixed polynomial range tending to infinity, and \ln\ln(4R\max(1,Z))=O(\ln\ln N). The bracket in (2) is o(ln N) uniformly throughout the window. Summing its harmonic weight O(N ln N) proves the asserted integrated obstruction. The same implication holds when for every fixed small mu>0 there is a bound q(mu) independent of N: first apply (2) with this fixed mu and let N grow, then let mu go to zero.

A further necessary condition for any stock paying >=cR ln R is that no union of few large coordinate-monotone chains can account for nearly all its mass at this threshold. Quantitatively (2) forces either Z^2(1+\ln\ln(4R\max(1,Z))) \gtrsim c\ln R or mu bounded below by a constant depending on c and the format. This condition is independent of coordinate precision, and complements the intrinsic anti-diagonal condition on the individual expensive traces. The latter demands local countermonotone hit order; the present theorem shows a single global arbitrary monotone chain cannot by itself sustain the full-log price.

## 5. Genuine separator against stronger pseudodisk claims
One must not infer ABA-freeness or even ABAB-freeness for the hard pieces. Two actual axis-parallel ellipses on the same decreasing stock chain, with all points northeast of both centers (same hard quadrant), already produce four alternating private labels.

Take ellipse A the unit circle centered at (0,0), and B the ellipse with center (-164/1000,141/1000), horizontal semiaxis 1148/1000, vertical semiaxis 887/1000. At the four stock points
\[
 (1/10,1),\ (2/5,915/1000),\ (4/5,611/1000),\ (9838/10000,168/1000)
\]
X strictly increases and Y strictly decreases. Both coordinate differences from each center are positive. The exact rational power signs of A and B alternate as (+,-),(-,+),(+,-),(-,+), with no zero. Consequently bounded alternation, not an incorrect two-boundary-intersection argument, is needed. This independent control retains all points in the same actual monotone domain; it is not an artifact of clipping or opposite quadrant orientations.

The continued exact replay uses arbitrary irregular monotone stocks with extremely uneven coordinate gaps, rational-pole/discontinuous separable profiles and true ellipse and parabolic-cylinder ball membership. It checks actual domain intervals, piece coverage, full-piece private alternations, and this strict four-label physical separator.
