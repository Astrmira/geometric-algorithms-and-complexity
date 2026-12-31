# Common-origin rays: sharp ordinary three-ball omission thresholds through four rays, and a dimension-independent bound

A *safe five* is a five-subset containing no exact three-site strict ball trace of the full finite stock. A strict trace admits a ball with all selected sites strictly inside and all unselected sites strictly outside. Closed-ball exact traces on finite stocks are equivalent by a sufficiently small radius increase. Let the stock lie on r distinct rays originating at O, with all non-origin labels assigned to their proper outgoing ray. The origin may be an additional physical label (apex-present case), counted once. No genericity is assumed.

**Theorem A (sharp small thresholds in R^3).** For at most r rays, the least number of sites forcing a safe five is the following, separately for an absent and a present apex:

| r | no apex | apex present |
|---|---:|---:|
|1|7|7|
|2|9|8|
|3|10|10|
|4|12|11|

The bounds for five and six rays are respectively 13 and 15 sites, in both apex cases. The lower endpoints for five and six rays are not established here. In particular **every 15-site stock supported on at most six rays from one origin has a safe five**, whether or not the origin is labeled, and every larger stock inherits it by restriction. This is only a restricted geometric subfamily, not free H(16,3).

**Theorem B (arbitrarily many rays, any Euclidean dimension).** An apex-absent stock of N sites on r rays has a safe five whenever N>=max(12,2r+3). The apex-present case follows by ignoring the apex when N>=max(13,2r+4); Theorem A improves this for small r. The upper bounds in A and B actually hold for strict score traces of the broader class of affine functions minus any one fixed finite convex height on the ray union and its apex. Lower witnesses in A use ordinary Euclidean balls specifically.

## 1. The exact scalar comparison and adjacent pivot relaxation

Translate O to zero. Write each ray as t u_j, t>0, with unit u_j and increasing radii a_1<...<a_m. A ball score is

    f(t u_j)=2 c·u_j t - t^2 - R,   R=||c||^2-r_ball^2.

The score along a ray is concave, so a nonempty selected interval consists of consecutive indices i,...,j. Put g_R(t)=(t^2+R)/(2t). Positive labels require c·u_j>g_R(t), negative labels c·u_j<g_R(t). For any selected t and excluded u, write

    2(g_R(t)-g_R(u))=(t-u)(1-R/(tu)).

Hence the **exact** interval of R permitting independent choice of this ray's slope is

    a_(i-1) a_j < R < a_i a_(j+1),

with the absent lower/upper endpoint interpreted as minus/plus infinity. An empty ray has no R restriction. Indeed the left end is the maximum product over every excluded earlier radius and selected radius; the right end is the minimum product over every selected radius and excluded later radius. Conversely all cross comparisons give a nonempty open slope interval. If the apex is present, it imposes R<0 when selected and R>0 when excluded. The resulting intersection is necessary in general, and sufficient if the ray directions are independent since their dot products with c can then be separately assigned. With any positive score at a selected site, the constructed r_ball^2=||c||^2-R is strictly positive.

For the upper bounds it suffices to weaken the exact interval to

    a_(i-1) a_i < R < a_j a_(j+1).

Sort all the individual ray's adjacent products into one common sequence. Between consecutive distinct thresholds, the pivot on each ray is the unique index p satisfying a_(p-1)a_p<R<a_p a_(p+1), with missing endpoints infinite. Every nonempty selected interval contains the pivot. As R increases from minus to plus infinity, the pivot vector begins with all first labels and increases one coordinate at a time in a merged sequence of ray advances. Equal thresholds, including ties across different rays, cause no issue: a strict selection satisfying the adjacent open inequalities at a threshold also satisfies them in a neighboring open interval. Allowing any order for splitting simultaneous advances only enlarges the collection of abstract triples; no true trace is lost. With a physical apex and R<0, all selected ray intervals are prefixes (first pivot), because all physical adjacent products are positive.

For affine minus fixed convex height h, write a score f(tu)=s t+f(0)-(h(tu)-h(0)). Define b(a,b)=h(0)-[b h(au)-a h(bu)]/(b-a). This number is the negative of the secant's extrapolated height intercept relative to h(0), nonnegative by convexity. For successive adjacent pairs it is nondecreasing, because adjacent secant slopes of a convex function are nondecreasing. Indeed b(a,b)=a slope(a,b)-[h(au)-h(0)], and the next value at (b,c) minus this one is b(slope(b,c)-slope(a,b))>=0. The same weighted comparison of f(a)/a, f(b)/b shows that with R=-f(0), earlier excluded/later selected requires R>b(a,b), and earlier selected/later excluded requires R<b(a,b). This gives exactly the same adjacent pivot necessary condition (with nonstrict ordering and strict comparisons). At apex selected R<0 all prefixes. Thus the upper proof applies to this broader score class. No arbitrary assumption about the full physical realizability of the pivot model is made.

## 2. Finite proof of the upper thresholds

For a specified length multiset L=(m_1,...,m_r) and optional apex, all merged advance words have m_i-1 occurrences of the ith ray; the kth occurrence increments its kth pivot position. We consider every such word, allowing arbitrary order across rays. With no apex, an abstract triple is allowed at a specified state exactly when each of its nonempty ray portions is consecutive and contains that ray's pivot. With a present apex, triples not containing the apex use the same rule; triples containing the apex are allowed only if all other portions are prefixes. All strict physical triples occur in this superset.

The first complete checker (scan.py) computes each five-subset's maximal consecutive selected run through each pivot. At any state, there is an allowed triple contained in the five-subset iff the sum of those run lengths is at least 3: one can select any smaller nonnegative length up to the local run length, maintaining a consecutive interval containing the pivot. For a five-subset containing the apex, the first state also must have run-length sum at most 1 to avoid an apex-containing three-trace. Thus a five-subset is safe for the complete merged word if it survives these requirements at every visited state. The checker recursively expands every advance order, canonically using the order of first use of equal-length rays; permuting equal-length ray labels preserves all constraints. An exact repeated state (pivot vector, still surviving five-subsets) may be memoized. Empty survivors is a valid abstract failure, not a physical counterexample.

The independent checker (independent.py) uses a different predicate and enumeration. It enumerates every literal triple and all containing five-subsets; at each state computes the forbidden-five bitset by directly checking the triple's consecutive portions and pivots. It chooses each chain's advance positions among the remaining word positions, with no equal-ray symmetry pruning, and intersects allowed-five bitsets throughout the resulting word. It independently verifies the total multinomial number of words and all safe-count histograms. Its selection is strictly stronger than checking a few sample geometric directions.

The simple two-ray shortcut: on one ray choose alternating labels; any pair of such labels has an excluded intermediate label, so a triple contained in the chosen set cannot contain both. On at most two rays select any five among the alternating labels, possible if their total ceiling half-length is at least 5. No triple is possible by pigeonhole. This can be used for any number of rays by taking the two largest capacities (or just one). This proof uses only line convexity.

threshold.py enumerates all positive integer partitions at each upper threshold. It verifies the elementary shortcut or independently applies both full-word checkers. The numbers of enumerated profiles, split into shortcut and complete finite cases, and the numbers of full labeled merge words in the independent finite cases are:

| r | apex | N | shortcut | hard | full words |
|---|---:|---:|---:|---:|---:|
|1|0|7|0|1|1|
|1|1|7|0|1|1|
|2|0|9|4|0|0|
|2|1|8|0|3|16|
|3|0|10|5|3|392|
|3|1|10|2|5|206|
|4|0|12|10|5|6216|
|4|1|11|2|7|506|
|5|0|13|10|8|16296|
|5|1|13|5|8|3752|
|6|0|15|16|10|155904|
|6|1|15|10|10|33096|

Both checkers agree on positive minimum safe-five counts in every hard case. The finite histograms are in threshold.replay.json. Taking fewer rays only lowers the relevant table threshold; taking more sites retains a safe five of a subset. The latter monotonicity is elementary for exact traces: a trace of the enlarged stock restricts to exactly the same selected triple in any subset containing that triple. One may preserve the apex label and every occupied ray when reducing to the table size, since the threshold exceeds the number of rays.

For context the additional all-16 scan considers both apex cases and every profile through nine rays. There are no abstract failures through six rays. At seven rays the only apex-absent abstract-failure profiles are (2,2,2,2,2,2,4) and (2,2,2,2,2,3,3); with apex, only (2,2,2,2,2,2,3). They admit abstract merged words with zero safe fives. This is not asserted for actual balls. The full 16-site independent enumeration of the non-shortcut profiles visits 3,138,090 labeled words across 94 profiles; 85,326 words have no safe five in the relaxation. The proof of Theorem A uses the smaller exact threshold checks, not these larger supplementary data.

## 3. Universal dimension-independent theorem by five finite subprofiles

The independent full-word checker proves the following five apex-absent length profiles always contain a safe five, with their exact minimal abstract-safe counts across all words:

| profile | labeled merge words | minimum safe fives |
|---|---:|---:|
|(2,2,5)|30|1|
|(2,4,4)|140|2|
|(2,2,3,4)|420|1|
|(2,2,3,3,3)|5040|1|
|(3,3,3,3)|2520|8|

Both checkers repeat these cases in threshold.py. A larger physical stock containing one such truncated subprofile inherits a safe five. Here these are statements about arbitrary radii in each selected substock; deleting a label need not preserve the original adjacent-product sequence.

Assume N>=12 and N-2r>=3. If the longest ray has at least seven labels, alternating choices on it and any other ray suffice; for one ray the hypothesis gives at least twelve labels. If the longest has five or six and any other has at least three, the two-ray shortcut suffices. Otherwise all other rays have one or two labels. The excess N-2r>=3 permits at most one singleton (none if longest has five); N>=12 ensures at least two other two-label rays, yielding (2,2,5).

It remains that every ray has at most four labels. Write a,b,c,d for the numbers of length four, three, two, and one. The excess is 2a+b-d>=3. If a>=2, there must be a third ray of length at least two: otherwise a=2,b=c=0,d<=1 and N<=9, contradicting the hypothesis. Select (2,4,4). If a=1, b>=d+1. If b>=3, take four length-three subrays. If b=1, d=0 and N=7+2c>=12, so c>=3; take (2,2,3,4). If b=2, d<=1 and N=10+2c+d>=12, so c>=1; truncate one length-three ray to two labels, take one original length-two, the other length-three, and the length-four ray. Finally if a=0, then b>=d+3. If b>=4 use four length-three rays; otherwise b=3,d=0, and N=9+2c>=12 implies c>=2. Take (2,2,3,3,3). These cases exhaust all profiles. This proves Theorem B independent of ambient dimension and independent of the full 16-site bank.

## 4. Exact ordinary ball realization on positive simplex rays

The interval test in Section 1 is sufficient not just for independent rays but for d+1 directions u_i spanning R^d with one strictly positive linear dependence sum_i w_i u_i=0, whenever the requested nonempty trace occupies fewer than d+1 rays. The common scalar R can be taken positive when the apex is absent or unselected: every finite lower/upper bound apart from the apex condition is a positive radius product, so any nonempty open R interval intersects the positive half-line. When the apex is selected take R negative sufficiently close to zero. All nonempty selected ray intervals must then be prefixes, so no positive lower bound is required; also g_R(t)>0 at every positive radius.

For each ray choose its independent slope within the strict interval of allowed slopes; every slope can be chosen positive since all g_R(t)>0, and an empty ray permits arbitrarily negative slopes. There is at least one empty ray by hypothesis. Lower just one such slope to enforce sum_i w_i s_i=0, preserving its strict upper bound. Since the directions have rank d, this single linear relation is exactly the image of the center dot-product map. A real center thus realizes all adjusted slopes. A positive selected score guarantees r_ball^2>0. This proves the exact common-R catalogue for traces of fewer than d+1 labels in this model (even more generally fewer than d+1 occupied rays). A finite trace containing only the apex is also realized by the same negative-near-zero choice. Empty traces are trivial.

For d=3 use four integer ray vectors v_i=(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1), equal squared norm 3 and sum zero. All three-site traces occupy at most three rays, so the criterion is sufficient. For physical points t v_i the same radius-product inequalities hold in normalized score with R=(||c||^2-r_ball^2)/3. Let slopes s_i=2c·v_i/3; sum_i s_i=0, and the exact center is c=(3/8)sum_i s_i v_i, using sum_i v_i v_i^T=4I. For at most three rays on the coordinate axes, independently assign slopes, with c_i=s_i/2. These choices give rational centers and squared radii for rational input radii.

## 5. Actual sharp lower endpoints and independent controls

The following literal integer stocks give no safe five; assign each row to successive coordinate axes for at most three rays, or the four integer tetrahedral rays above for four rays. If apex=1, add O=(0,0,0). Every row lists actual strictly increasing coefficients t, not an abstract event order.

| rays | apex | N | lists of radial coefficients | exact traces |
|---|---:|---:|---|---:|
|1|0|6|[9,26,56,86,91,95]|4|
|1|1|6|[3,5,7,9,14]|4|
|2|0|8|[20,23,38,54];[13,15,60,67]|16|
|2|1|7|[29,71];[35,41,52,99]|13|
|3|0|9|[39];[14,37,72,79];[17,26,37,83]|29|
|3|1|9|[5,18];[24,45,61];[40,50,60]|34|
|4|0|11|[45,53];[18,29,49];[29,84,97];[12,44,100]|70|
|4|1|10|[33];[16,20];[51,68,90];[61,77,90]|55|

controls.py computes all exact scalar intervals and constructs rational literal balls using Section 4, checks every squared distance, and independently enumerates every support-minimal signed circuit of the physical lifted score rows (including the ball-sign row) in circuits.py. Gordan's alternative excludes exactly the infeasible strict score signs, even in the low-rank one-axis and two-axis cases. The full circuit result agrees on all eight stocks, giving respectively 35,35,94,32,94,58,600,214 circuits and 24,24,128,91,261,306,770,550 direct physical distance checks. Every one of their five-subsets contains a verified physical triple. Thus the no-safe-five lower stock is genuine, not only a feasible abstract cover. By restriction, each sharp lower witness supplies failures at all smaller sizes at least five (preserving the apex if present); at sizes below five no five-subset exists. This proves sharpness for r=1..4.

The exact common-R relaxation is still not sufficient on arbitrary seven rays. Three rational unit-direction controls in controls.py have the seven-ray exceptional distributions above, with actual realizable radii making the full exact scalar-interval relaxation have zero safe fives. Nevertheless each physical stock has hundreds of literal safe fives, and independent signed circuits agree with the actual score-ray catalogue. Thus the seven-ray failures are not examples closing free H(16,3), and merely sharpening adjacency to all cross products cannot eliminate these three abstract distributions. The palette of actual 3D center projections is the missing condition.

## Reproduction

Python standard library only. Run from the packet directory:

    python threshold.py
    python scan.py 0
    python scan.py 1
    python independent.py
    python controls.py

threshold.replay.json and controls.replay.json contain all exact results. The optional full sixteen-site scan produces results0.json, results1.json and independent.json. Manifest pins source and deterministic output. All proofs concern ordinary finite geometry, and the free H(16,3) remains unresolved.
