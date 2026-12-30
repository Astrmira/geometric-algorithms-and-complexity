# A4: all-level directional pair-count bounds for fully convex horizontal projections

## Statement

Let P be n generic actual sites in R³ whose horizontal projections are in strictly convex position, no three projected points collinear, no four lifted points coplanar. Fix the downward direction of caps. For integer k≥2 let N_k^↓ be the number of unordered pairs contained in some downward cap with at most k sites. Put r=k−2.

If n>2r+2 (equivalently n≥2k−1), then

    N_k^↓ ≤ 2(k−1)n − 3 binom(k,2).

Of course the right-hand side may be replaced by its minimum with binom(n,2). If n≤2r+3 (n≤2k−1), every pair qualifies, N_k^↓=binom(n,2). The two statements overlap consistently at n=2k−1. In particular the formula gives 2n−3 for two-caps, 4n−9 for three-caps, and **6n−18 for four-caps**. The k=2 and k=3 bounds are sharp for their known ranges (the latter all n≥6 by the previous ear-insertion packet). Sharpness for k≥4 is NOT asserted here. The theorem is restricted to convex horizontal projections; it is not an all-position four-cap bound and does not directly improve the global weighted δ↓ estimate.

The two structural ingredients are:
- the number E_r^↓ of triples whose plane has exactly r other sites strictly below is height-independent for convex projections and equals (r+1)(n−r−2);
- each shallow pair away from the short projection arcs uses at least two distinct level-r lower triples, while a short-arc pair uses at least one. Counting gives the displayed bound.

## 1. Actual cap pair and tie-line depth equivalence

As before, finite downward cap traces can be made strict, with a generic slope tie-free on the finite stock. Write f_i(a,b)=z_i−a x_i−b y_i. All projection-extreme labels can be strictly exposed individually, even after any deletion, since their horizontal projections remain strictly convex.

In a cap of at most k labels containing i,j, delete the other at most k−2 labels in that cap. Then i,j occupy the first two positions. Because both are individually lower-visible in the deletion stock, a slope segment to a slope exposing the second yields a slope tying i,j strictly below all other surviving sites (as in the prior lower-edge argument). Restore the deleted labels. This ties i,j with at most r other labels strictly below. Conversely such a tie has at most r labels below it and at most one more tied third label by genericity. If a third label ties, perturb along the i,j tie-line infinitesimally to move that third strictly above, preserving all strict signs; the slope equality crosses its nonconstant plane restriction. Then perturb off the tie-line sufficiently little if needed or choose a cap intercept at the tied common value, including exactly i,j and the ≤r lower labels. Thus the pair qualifies.

The minimum number of other labels strictly below along a slope tie-line can equivalently be taken over generic (non-third-tie) slopes on that line; at an event with a third tie the number strictly below equals the smaller number on one adjacent side. Consequently a pair is counted iff its minimum tie-line level is at most r.

## 2. Exact invariant count of lower triples

For each unordered triple of labels, its plane is an affine height function on the horizontal plane (projection noncollinearity). Count any site strictly below that plane. Let E_r(h) be the number of triples with exactly r below, for generic height list h and fixed convex projections.

**Claim.** E_r(h) is independent of all generic height choices.

For each four-label subset Q, vertical coplanarity is a homogeneous linear hyperplane in the n real heights. Its equation is Σ_(i∈Q) λ_i h_i=0 for the unique (up to scale) nontrivial affine dependence among its four projected points. All four coefficients are nonzero; in the cyclic order of the four points their signs alternate, since the two diagonals cross in their strict interiors. Distinct four-subsets give distinct hyperplanes (their nonzero supports differ). A path through the height space between any two generic height vectors may be taken polygonal, crossing such finitely many hyperplanes transversely one at a time, avoiding their pair intersections. For example choose a generic intermediate vector so the two joining segments avoid all codimension-two intersections and do not run in a hyperplane; the forbidden choices lie in finitely many proper affine cones/subsets. Only a finite number of crossings are needed.

At one such crossing Q, all four triples inside Q have the same limiting plane. Every outside label is strictly above or below that plane since a tie with an outside label would be another coplanarity hyperplane. Thus these four triples have a common, fixed number r0 of outside labels below in a small neighborhood. For the triple Q\{i}, the signed height difference of omitted site i from the plane of the triple is exactly

    (Σ_(j∈Q) λ_j h_j) / λ_i.

As the crossing flips the numerator sign, two omitted sites change from below to above, two from above to below, because of the alternating two-plus/two-minus signs. Therefore the four triples always contribute exactly two counts at level r0 and two at level r0+1, merely exchanging which triples carry them. No other triple changes its level. Every E_r is invariant across the crossing. This proves the claim.

**Evaluate the invariant.** Label the cyclic projection order 0,1,...,n−1. Choose positive heights recursively superincreasing: for each four-subset with largest label j, normalize its affine coefficient λ_j>0, and choose h_j so its term dominates the sum of the absolute values of the earlier three terms; possible because finitely many subsets and λ_j>0. Then the sign of the lifted dependence is positive for every such ordered quadruple, and the omitted vertex lies below its triple plane iff its position within cyclic order of the four is first or third (negative coefficient).

For a triple i<j<k, the fourth sites below are therefore exactly the sites before i and strictly between j and k. Their count equals i+(k−j−1). For fixed r, write the four nonnegative gaps

    a=i, b=j−i−1, c=k−j−1, d=n−k−1.

Their sum is n−3 and the level condition is a+c=r. There are r+1 choices of a,c and n−2−r choices of b,d. Thus, for all generic lifted heights of these fixed convex projections,

    E_r^↓ = (r+1)(n−r−2),    r=0,...,n−3.

This is equivalently the ordered moment-curve height sign pattern but uses no deformation of projections and no assumption of a particular geometric regular triangulation.

## 3. Count transitions on each pair's tie slope line

For a fixed pair i,j, their equality f_i=f_j is a genuine affine line in two-dimensional slope space. Each other site's difference to the common score, restricted to this line, is a nonconstant affine function: if constant, its projected point is collinear with the pair, contrary to the hypothesis. Therefore it changes sign once. Different sites cannot tie at the same parameter on this line, since that would make four lifted sites coplanar.

Let a and n−2−a be the counts of projected labels on the two open sides of the projected chord ij. As slope parameter on the tie-line tends to its two infinities, the number of other sites below the common score tends to these two respective counts (possibly with sides interchanged). By convex projection the counts are exactly the numbers of intervening vertices along the two open cyclic arcs.

On the tie-line, the integer below-count is piecewise constant, changes by one at successive third-site events, and is constant near each infinity. A crossing between levels r and r+1 corresponds exactly to a plane through that pair and the crossing third label with r OTHER sites strictly below, since the crossing site's own contribution changes by one and the other strict signs remain fixed.

Let D_r be the number of pairs whose tie-line minimum is ≤r, thus D_r=N_k^↓ by §1. If n>2r+2, both endpoint counts on one tie line cannot be ≤r simultaneously. A short-arc pair has one endpoint count ≤r, so automatically qualifies and must have at least one r↔r+1 event. Every qualifying pair with both endpoint counts >r must enter the low-level region and leave it again, giving at least TWO distinct such crossings. For a nonqualifying pair there is no required event.

In a convex cyclic n-stock and n>2r+2, the short-arc pairs are exactly unordered cyclic distances at most r+1; the opposite distances do not overlap, so their count is B_r=n(r+1). Summing the preceding lower event counts gives

    2D_r−B_r ≤ total number of r↔r+1 pair-line events = 3E_r^↓.

The equality holds because each lower level-r triple contributes one event on each of its three pair tie-lines, and no event is shared by different third labels on a fixed pair line. Use the exact E_r formula:

    D_r ≤ (3(r+1)(n−r−2)+n(r+1))/2
        = 2(r+1)n − 3(r+1)(r+2)/2
        = 2(k−1)n − 3 binom(k,2).

If n≤2r+3 then each chord has a side containing at most floor((n−2)/2)≤r labels, so every pair has a generic slope far enough on its equality line with at most r lower labels. All binom(n,2) pairs qualify. This includes the overlap n=2r+3 with the preceding argument. Generic n≥3 is implicit; for n=2 the all-pair assertion is immediate.

For k=2,3 the inequality is attained by earlier actual convex projection stocks in the appropriate sizes. For k=4 and larger, the formula gives a natural sharper target than all-position counting, but existence of matching stocks in the nontrivial n-range has not been established by this proof. In particular we do not infer a general weighted depth or general all-projection four-cap theorem.

## 4. Independent exact replay

The companion replay constructs actual integer-coordinate convex projected stocks with several different generic height lists, including the explicit superincreasing reference. It independently enumerates the height signs of every ordered triple/other-site configuration, counts all lower-level E_r, and checks the invariant formula at every level. It also computes each pair's ordered tie-line crossing levels explicitly by rational intersections, checks the below-count update and the endpoint arc counts, and compares the shallow-pair minima to direct independent strict affine-cap feasibility for finite small stocks. This checks the counting argument on genuine physical projections, including varied cyclic convex shapes and large level ranges. No sharpness claim for higher thresholds is based on unsuccessful search.

Replay output: 36 actual integer stocks from six sizes n=5,6,8,9,12,18, two cyclic convex projection families (irregular parabola and rational circle with common integer scale), and three independently generic heights each (the superincreasing reference plus two random integer height assignments). All E_r counts match (r+1)(n−r−2) at every level. There are 90,504 actual lower-triple/other-site sign checks, 21,708 exact ordered third-site crossing events along 1,848 actual pair tie-lines, independently computed endpoint arc counts and pair minima, and 132 direct true capacity-k validations by strict affine feasibility (14,588 subset instances, 1,133,918 exact one-variable eliminations). A total of 178,374 exact assertions passed. The JSON contains every stock's entire E_r and D_r profiles, not only the k=3 or k=4 levels. Run `node A4-convex-projection-all-cap-level-upper-replay.js` to regenerate it.
