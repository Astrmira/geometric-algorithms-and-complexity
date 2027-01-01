# A unified two-anchor projective Kraft inequality, closing the mixed-side budget-two case

Ordinary Erdős–Szekeres pinned negative-gap budget. This theorem enlarges the preceding projective rectangle proof from one-sided nested triangles to **both sides independently nested**, handling every budget-two mixed-side gap. The one-sided H_ab=4 nonnested case and general pinned budget remain open.

## 1. Pinned geometry and common projective order

Normalize real anchors to a=(0,0), b=(1,0), all finitely many interior points p=(x,y) in strict GP with 0<x<1 and y≠0. Define the two projective views

    A(p)=(u,v)=(y/x,(1−x)/x),
    B(p)=(z,w)=(y/(1−x),x/(1−x)) = (u/v,1/v).

Each denominator is strictly positive. Both maps therefore preserve convex combinations and convex position by normalized barycentric weights. The second map A→B is orientation reversing (Jacobian determinant −1/v³), and its projective homogeneous matrix has negative determinant with positive denominators on this stock. Distinct A horizontal coordinates follow from GP with a, distinct B horizontal coordinates from GP with b.

Call the stock **compatible-order** if the increasing u order in A is identical to the increasing z order in B. Characterize this in genuine physical coordinates:

* Within the above-ab side, let r=x/y,s=(1−x)/y, both positive. Then u=1/r,z=1/s. Their orders coincide exactly when every pair is comparable in the componentwise (r,s) order. This holds exactly when their triangles anchored at a,b are nested (one contains the other point), by the normalized barycentric test q∈triangle(a,p,b) iff r_q≥r_p and s_q≥s_p. Strict comparability is ensured by GP. If two points are incomparable, they and the x-extreme anchors form a convex quadrilateral on that side; conversely such a quadrilateral gives incomparable points.
* Apply identical reasoning to below-ab points after reflection y→−y; both u,z of those points are negative, so this reflection reverses both orders and preserves agreement. Their anchored triangles must likewise be nested.
* Across opposite sides, u and z both distinguish the two signs, so order agreement is automatic.

Thus compatible order is equivalent to the triangles nesting independently on each side. Equivalently U_ab≤2 and C_ab≤2, since a pinned cup goes below the common chord, a pinned cap above it, and a side has an anchored chain of at least three steps exactly when it has an anchored convex four. For nonempty P, compatibility gives H_ab=3 in the one-sided case and H_ab=4 when both sides are represented. Conversely if both sides are represented and H_ab≤4, then U_ab,C_ab≥2 and both equal2, so compatibility is forced. This does **not** classify one-sided H_ab=4 as compatible: it may have a nonnested side.

## 2. Exact anchored ranks in the two views

Define α_p=H_ap−2 and β_p=H_pb−2 as before. The view A sends a to the vertical upward infinity. For any original q with x_q>0, membership q∈conv(a,S) is exactly A(q)∈conv(A(S))+R_{≥0}(0,1): if the weights at a and S are λ and μ_j, normalize ν_j=μ_j x_j/x_q, so Σν_j=1, u_q=Σν_j u_j, and v_q=Σν_j v_j+λ/x_q. Conversely λ equals the vertical shift times x_q, μ_j=ν_j x_q/x_j; since 1+v=1/x, the weights sum to one and recover q. Thus every finite vertex remains extreme in the anchored convex set iff the image points all lie on a strict lower hull chain in u order (cup). The B map gives the same statement for anchor b and lower hull chain in z order by normalizing weights with 1−x. Projective positive-denominator maps preserve ordinary finite convex subsets as well.

Hence α_p is the largest cup step length through A(p) with all vertices having original x≤x_p, equivalently v≥v_p. The transformed p is the minimum vertical point of such a cup; all vertical coordinates are distinct since original x's are distinct. Splitting there, its incoming edges have negative slope and outgoing edges positive. Conversely any incoming cup of negative slopes ending p and outgoing cup of positive slopes starting p automatically use only vertices of v≥v_p (monotonic descent/ascent), and concatenate strictly (negative before positive). The two maxima independently concatenate, so α_p=A^-_p+A^+_p, where A^- is incoming negative-slope cup rank and A^+ outgoing positive-slope cup rank.

Likewise β_p equals B^-_p+B^+_p with B^- incoming negative cup and B^+ outgoing positive cup in B. Here the eligible original x≥x_p translates to w≥w_p. All endpoint conventions include a zero-step half-chain; the two subtracted vertices are the anchor and the conversion from vertex number to step count. These identities require no compatibility assumption yet.

## 3. Synchronized projective dual scans and product Kraft

Assume compatible order and index both A and B by that shared horizontal order. The map A→B reverses orientation while preserving horizontal order, so every triple's cup/cap sign reverses. In each three-point stock i<j<k the long-edge slope lies strictly between the adjacent slopes; the three pair events therefore appear either ij,ik,jk or the reverse. Consequently the slope order in A ascending and slope order in B descending are the same on any pair of events sharing an endpoint (they belong to such a triple). They may differ for disjoint events. This is sufficient for **exact chain dynamic scans**: any monotone selected chain compares consecutive edges sharing its vertex; relative order of those events is unchanged by any interleaving of disjoint events (equivalently follow topological sorts of the same shared-endpoint event order). Similarly A descending agrees with B ascending in all required comparisons. Slopes sharing an endpoint are distinct by GP. All slopes are nonzero since vertical coordinates within A and within B are distinct.

For any ordered pair, slopes in the two views have opposite signs, since v and w=1/v have opposite difference signs while the two horizontal coordinate differences are both positive. Thus negative events in A correspond exactly to positive events in B, and positive A to negative B, in the synchronized respective scan orders.

Run two independent binary-word scans from zero coordinates:

* First phase: scan the negative A slope events in increasing A order. At pair i<j update X_j=max(X_j,X_i+1) for A incoming negative cup rank; simultaneously update Y_i=max(Y_i,Y_j+1) for B outgoing positive cup rank, whose decreasing B slope order is synchronized by the event comparison argument. Record each unit coordinate increase as a zero or one appended to that point's first word. Final word length is A^-_p+B^+_p exactly.
* Second phase: scan the positive A slope events in decreasing A order. At pair i<j update X_i=max(X_i,X_j+1) for A outgoing positive cup; simultaneously update Y_j=max(Y_j,Y_i+1) for B incoming negative cup, whose increasing B order is synchronized. Final second word length is A^+_p+B^-_p.

These are the standard longest-chain recurrences in their respective event families (incoming chains append a last edge, outgoing chains prepend a first edge; each strict comparison processed before the next dependency). They compute exactly the four threshold ranks in Section 2.

After every pair update in the first phase, the two trajectories have X_i<X_j and Y_i>Y_j; in the second phase the reverse strict inequalities. The two trajectories therefore have incomparable lattice positions in that phase. Their binary words cannot be prefixes of each other, since prefix-compatible words trace parts of one coordinate-monotone trajectory. Every unordered pair is updated in exactly one of the phases, by the opposite-sign property.

Associate each binary word to its half-open dyadic interval in [0,1), length 2^(-word length). For each p take the rectangle of its first- and second-word intervals. Its area is

    2^(-A^-_p−B^+_p−A^+_p−B^-_p) = 2^(-α_p−β_p).

Every distinct pair separates in at least one coordinate interval by its comparison phase, so these rectangles are pairwise disjoint. This proves the all-compatible-order product Kraft

    Σ_p 2^(-h_p) ≤ 1,    h_p=α_p+β_p.                     (K)

The proof uses true positive-denominator projective geometry, shared horizontal order and opposite triple/slope comparisons. It does not assert the bound for arbitrary one-sided nonnested stocks; indeed the separate antichain counterexample to such a singleton bound was already exhibited.

## 4. Hull-chain inequality and exact budget-one/two characterization

For any p_i<p_j in original x order choose a maximum convex subset of the interval with these two endpoints (size H_ij). Transform under A and B. They remain in convex position by positive denominator. In A, endpoint p_j has the smallest v since it has largest x, so is on the lower hull of the finite subset (a supporting horizontal line from below). The full A lower chain is eligible for α_j, because all original x≤x_j. In B, endpoint p_i has the smallest w, so the full B lower chain containing p_i is eligible for β_i. Under compatible order the horizontal extrema of the finite subset coincide as labels in both views, and the projective orientation reversal maps the A upper hull chain exactly to the B lower hull chain: any intermediate upper-chain vertex is above the chord of the horizontal extrema in A, hence below that chord in B, with horizontal order unchanged, and convex position excludes missing boundary vertices. The two A hull chains share just their extremal vertices, so their summed step counts equal the polygon cardinality H_ij. Thus

    H_ij ≤ β_i + α_j.                                     (H)

No relation between original x-order and shared projective horizontal order is assumed in this argument; only endpoint vertical eligibility uses original x.

Define G as in the earlier pinned mass packet: maximum over increasing interior sequences J, including empty, of Σ_(edges along a,J,b)(H−1)−1−Σ t_i, with positive integer costs t_i≥1. Empty score H_ab−2, singleton p score1+h_p−t_p. For any nonempty J=(i_1,...,i_k), the score is exactly

    1+ Σ_(i∈J)(h_i−t_i)
       + Σ_(i,j consecutive in J)(H_ij−1−β_i−α_j).

By (H), every pair term is at most −1. Consequently:
* G≤1 iff stock is one-sided compatible (empty baseline1) and every t_i≥h_i. Necessity follows from empty/singleton; sufficiency gives all nonempty scores≤1−(k−1). Then G=1 exactly.
* G≤2 iff every t_i≥h_i−1 (compatible stock already gives empty baseline≤2). Sufficiency gives nonempty score≤1+k−(k−1)=2, necessity singleton. If both sides are represented, empty baseline2 ⇒ G=2 exactly. If one side, classify further using G1 criterion: all t_i≥h_i gives G1; if a cost equals h_i−1 (and still ≥1) then that singleton yields G2. No positivity adjustment is needed beyond the given t≥1.
* By (K), for G=1 the mass T=Σ2^(-t_i)≤1, and for G=2 it is ≤2Σ2^(-h_i)≤2.

In particular **every actual two-sided gap with G_ab≤2 has T≤G_ab**: both side chains force H_ab≥4; empty sequence in the budget forces H_ab−2≤2; hence H_ab=4, compatible order and G=2. The mixed-side budget-two branch is closed completely, even if the interior is nonconvex. One-sided nonnested H_ab=4 remains open; the convex-interior theorem of the other packet covers its convex subfamily.

## 5. Exact controls

The replay constructs integer GP original points by choosing nested positive (r,s) integer pairs separately for each upper/lower side, applying inverse projective coordinates with signs and common denominator, merging in actual x order, rejecting any zero triple. It independently constructs both projective views with exact integer denominators, checks identical horizontal orders and opposite pair slope signs, computes both views' independent sign-restricted cup ranks by exact slope sorting, checks equality with synchronized two-coordinate scans, and verifies every pair's prefix incompatibility. It checks the anchored rank identities α,β from full original slope-sorted rank matrices, all hull inequalities (H), exact dyadic rectangle mass (K), and actual pinned DP for minimal costs max(1,h_i−1) as well as max(1,h_i). These attain G2 at the mixed stocks, and other G1/G2 cases as stated. Default has 1,344 actual stocks including 1,152 with both sides represented, 738,192 GP triple checks, 108,160 pair-event prefix separations and hull checks respectively, 64,896 independent rank comparisons. All pass; 28 stocks attain mass2 at the G≤2 threshold. Small mode is quick. No inference about arbitrary larger G is made from the controls.

The proof also gives an alternative unified derivation of the previous one-sided nested product Kraft; it is not limited to the original one-pole projective chart, since the two maps here have positive denominators for both sides of the anchor chord.
