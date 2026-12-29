# Original zero-margin affine ellipse tails, finite stock bits, and a matching primal logarithmic-bit regime

This result returns to the original unresolved full zero-margin primal cost in 05-global.tex. It gives an exact decomposition of every sufficiently extreme-scale trace on an arbitrary finite stock, then obtains a finite-coordinate-bit upper bound; for opposing-axis slopes |λ|<1 with logarithmic coordinate precision the upper and lower orders match.

We use the affine law normalized to g(s)=λs (the same physical scale convention as removing a fixed common factor e^c). The finite-bit statement concerns stock coordinates in this normalized physical plane; it is not invariant if an arbitrary, instance-dependent common similarity e^c is changed while a bit cap in the old coordinates is retained. With unbounded coordinates this normalization is harmless. With any fixed c≠0 the bit estimate also holds with a corresponding fixed additive scale-range term. Reflect s and interchange axes to reduce λ to 0≤λ<3. The physical semiaxes are a=e^{(1+λ)s}, b=e^{(λ−1)s}.

## 1. Exact positive tail is a three-interval point trace

Let P be any finite stock in [−D,D]², D≥1, of distinct sites. Let δ_y>0 be the smallest gap between distinct stock row ordinates when there is more than one row (the one-row case is immediate). Consider an actual axis-parallel ellipse of axes a,b and center (h,v). If it meets P then |h|≤a+D. Multiplying its membership inequality by b² and expanding gives
   r x²−2rh x + y²−2v y + E  < 0   (or ≤0), 
   r=b²/a², E=rh²+v²−b².
Write X(x)=r x²−2rh x and Y(y)=y²−2v y+E. On [−D,D], the range width of X is bounded by
   W = 5rD²+4D b²/a.
Indeed the square term ranges over width rD², and the linear term ranges over width 4r|h|D≤4D(b²/a+rD).

Let m_x and M_x be the actual minimum and maximum of X on this coordinate interval. All rows with Y(y)<−M_x contribute their entire stock row to either an open or a closed ellipse. All rows with Y(y)>−m_x contribute nothing. Every other possibly exceptional/mixed row lies in
   Y(y) ∈ [−M_x,−m_x].
Since Y(y)=(y−v)²+constant, the inverse image of this band is the union of at most two intervals (one on each side of v), each of width at most sqrt(W). In detail, for 0≤u≤u+W the difference sqrt(u+W)−sqrt(u)≤sqrt(W); if the lower band endpoint is negative after shifting by the vertex value, intersect with the nonnegative half-line before taking square roots. If
   5D² e^(−4s) + 4D e^((λ−3)s) < δ_y²,                    (3)
there is at most one distinct stock ordinate in each interval. Hence the exact trace consists of a consecutive band of full rows, plus at most two exceptional rows. On each exceptional row an ellipse intersects in an interval in x, allowing either boundary convention. Full rows are consecutive in the stock's lexicographic (y,x) order, and each exceptional row contributes a consecutive interval there. Thus the entire exact trace is a union of at most three intervals in this one stock order. Equalities in the transition band are included in the two exceptional intervals, so no strictness restriction is needed. Empty ellipses need not satisfy the center estimate.

Because λ<3, the left hand side of (3) tends to zero along s→+∞. The conclusion is uniform over all ellipse translations at each sufficiently large s. It does not require any protected relative interior, exact tip-contact exclusions, or finite aspect bound.

A strong net for all these tail traces has O(R) sites: take every k-th site in the (y,x) order for k=max(1,ceil(n/(3R))). A trace of size at least n/R has a consecutive constituent of at least k sites and hence meets the selection. The stock with a single row has the same immediate interval property.

## 2. Exact negative tail is a one-interval trace

Let δ_x be the smallest positive gap between distinct x coordinates, or handle the single-column stock directly. If 2a<δ_x, an ellipse can meet at most one stock column, and its trace on that column is consecutive by y. Since a=e^{(1+λ)s} tends to zero as s→−∞, this applies uniformly at the negative tail for every λ in the chosen range, even if b diverges. In the lexicographic (x,y) order every such trace is one interval and its strong net cost is O(R).

## 3. Central scale bins: O(R log M) from the source's local counting and shared randomized repair

For completeness the following upper argument does not require the opposing-axis global hypothesis of the source scale-bins theorem. Only the already established local linear private-alternation counting for an affine slope of magnitude below three is used.

Restrict the remaining scales to M occupied unit bins. Normalize each bin by a fixed common diagonal stretch. The local source 05-shape-law strict-budget geometry applies uniformly in λ, since g'=λ and g''=0 and the unused curvature budget is positive. Its bounded patch/group cover and arbitrary-marks counting lemma give the following representative bound: in one bin any collection of ranges of size [k,2k) with pairwise trace intersection below t=ceil(ζ_λ k) has O_λ(n/k) members. This is the source §"Local counting from a bounded number of cuts" primal count: for each range keep a patch with a fixed positive fraction of its members; trim t from both ends for private guards; the constant-color count bounds the number of low-overlap representatives. The group boxes have bounded overlap so their local n budgets sum to O_λ(n). The argument depends only on the one bin's shape slope and curvature budget, not on monotonic motion of axes across bins. Take ζ_λ small enough for the fixed patch fraction and skip bounded k separately by selecting all sites.

For any fixed doubling layer [k,2k) choose a maximal global pairwise-low-intersection representative stock. It has O_λ(M n/k) members by summing the one-bin bound. Every range in the layer shares at least t members with some representative E (including E itself). All induced intersections with E are a fixed-VC-dimension class, and the absolute threshold t implies a relative threshold at least ζ_λ/2.

Take C_λ (n/k)(1+ln(M+1)) independent uniform samples from P, allowing repeats and then deduplicating. For each representative E, the number of samples in E has binomial mean at least C_λ(1+ln(M+1)). Conditional on that count, the samples in E are independent uniform on E. Chernoff and the ordinary random VC epsilon-net theorem at fixed relative threshold ζ_λ/2 imply that the probability they fail to hit some induced intersection of that threshold is ≤1/(M+1), choosing C_λ sufficiently large. Repair each bad E with a deterministic constant-size VC net on E at the same relative threshold. By the representative count, the expected total repair size is O_λ(n/k), and all queries in this layer are now hit. Hence some such net has cardinality O_λ((n/k)(1+ln(M+1))). This proof does not mistake hitting a representative for hitting every neighboring range: it explicitly demands a relative net on the representative and repairs only that condition.

Sum the doubling layers from k=ceil(n/R), giving O_λ(R(1+ln(M+1))). If k=O_λ(1), taking all n sites is already O_λ(R). The unrestricted VC upper gives the further truncation by ln R. Since a finite stock has finitely many distinct traces, infinite families cause no sampling measurability problem; select finite trace representatives. Split open/closed families if required for the source local counting, which affects only constants.

Combining with Sections 1–2 gives an original zero-margin primal upper in terms of any stock-derived finite central scale span:
   P ≤ O_λ(R[1+ln(1+min(M,R))]),
where M counts the occupied unit bins between the two explicit tail cutoffs.

## 4. Finite-coordinate-bit consequence

Assume all stock coordinates in the normalized physical plane are rationals with at most B binary bits each in numerator and positive denominator. Then D≤2^B and every distinct coordinate gap is at least 2^(−2B). For fixed λ<3, condition (3) holds for all s≥C_λ(B+1); the negative tail condition holds for all s≤−C_λ(B+1). Thus at most O_λ(B+1) central unit bins need processing, and
   P_B(R) = O_λ(R[1+ln(1+min(B,R))]).                     (4)
This is a worst-case primal bound under finite point-coordinate bits; query centers and permitted scales are still unrestricted real numbers. It genuinely concerns all original strict/closed zero-margin incidence traces, including extremely tip-heavy queries.

## 5. Matching logarithmic-bit lower when |λ|<1

Use the original monograph 05-prescribed.tex balanced split/merge combinatorial construction, requiring actual axes a_i decreasing and b_i increasing. For any fixed real |λ|<1, a choice of equally spaced parameters in the suitable orientation makes each successive horizontal decrease and vertical increase a factor at least eight. Normalize the first axes to one; this entails a common similarity and parameter shift compatible with g(s)=λs. For T=⌊log₂(R/2)⌋ shapes the construction uses N'=4r 2^(T−1) records per copy, r=⌊(log₂ T)/8⌋, and every set of at most N'/4 records misses a child of size 2r. These are the source's purely combinatorial bounds; bounded T is handled by separated singleton tests.

We check that the *same strict geometric table* needs only O_λ(log R) coordinate bits for every real fixed |λ|<1, not just rational exponents. Let c=59/100 and use the source bit-coordinate recipe:
   x=∑_{i=1}^T (a_i/c)u_i,
   y=∑_{j=1}^{T−1}(b_j/c)v_j+η.
Take distinct offsets η in [0,b_1/(4c)] mutually separated by at least b_1/[4c(N'+1)]. Each designated level block fixes its prefix of x and high bits of y. Its variable spans are bounded by (a_i/c)/7 horizontally and (b_i/c)/2 vertically by factor-eight separation and the initial offsets. Put the ellipse center at those retained starts plus half the full possible variable spans. Included points have normalized coordinate magnitudes at most 1/(14c) and 1/(4c), with squared sum <1/2 uniformly. For a wrong prefix or bucket the retained start differs by at least the corresponding a_i/c or b_i/c by leading-bit dominance with factor-eight weights. Because variable offsets are in [0,span] and the center is at half span, the normalized magnitude is at least (1−1/4)/c>1.25 on the wrong coordinate. Thus all true and false signs have uniform positive geometric slack. Rounded points with coordinate errors ≤min(a_T,b_1)/100 retain that slack. Round at a still finer dyadic grid below the above minimum offset gap divided by 100 to keep sites distinct.

All smallest axes are at least exp(−C_λ T), largest coordinates at most exp(C_λ T), and log(N'+1)=O(T+log r). Hence the dyadically rounded rational stock coordinates have O_λ(T)=O_λ(log R) bits. No rationality of λ is necessary: only the real shape law axes are used before this robust rounding. Query axes and centers remain the actual legal original values; they do not need a bit bound.

Replicate the balanced construction by ⌊R/2^(T+1)⌋ horizontal translations of separation ten. Horizontal stock spans and all horizontal semiaxes in a copy are bounded by constants (a_1=1), so distant copies are strictly excluded. Translation magnitudes O(R) add only O(log R) bits. The global threshold is at most r, and each copy requires more than N'/4 marks, so the total cost is Ω(R r)=Ω(R ln ln R). The same established balanced probabilistic bit assignments are used; no new unverified random lower-table claim is made.

Consequently, for any fixed inner opposing-axis slope |λ|<1 and budgets in the range C_λ log R≤B≤C' log R (for appropriate fixed constants), the original zero-margin primal worst cost is Θ_λ(R ln ln R) by (4) and this rounded lower. For |λ|>1 the original tip-based lower uses a different scale-span condition; this note does not claim matching logarithmic-bit lower in that range. Nor does (4) settle the unrestricted B→∞ primal question.

## 6. Independent exact physical controls

The companion Fraction checker uses seven rational slopes from 0 through 29/10, both tails and both boundary conventions, independently computes every physical ellipse trace, and verifies the claimed lexicographic bounds. It includes exact rational two-partial-row boundary examples using a rational circle parameter and checks both open and closed traces. All 147420 physical signs (939 nonempty queries) pass. Separately six rounded balanced product geometry controls at slopes 0,1/4,3/4 and T=4,5 yield all 270336 exact rational physical signs, including 9216 true signs and strong residual margins preserved after dyadic quantization. The source combinatorial split/merge existence (for its asymptotic T) is not replaced by these small geometry checks.
