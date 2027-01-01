# Complete isolated-insertion saturation of the explicit outer-isolate equality family

Status: PROVED all k>=2, with the original outer isolate chosen sufficiently far out in the projective chart (a condition compatible with its earlier construction). Every GP insertion of a further middle-isolated interior point, forbidden as a written paid label and with all old fees unchanged, raises the maximum pinned score from exactly 2 to exactly 3. This is a rigorous positive saturation statement for the equality-with-one-outer-isolate family, not a general height-two saturation assertion. It does not cover new M interactions or opposite-side insertions.

## 1. Old family and unchanged-rank hypothesis

Use the preceding actual equality stock es-one-outer-isolate-equality-many-overlaps. Old core A-view centers u_i=k-i+1, v_i=10k²+u_i², tiny anti-diagonal M pairs p_i,q_i sorted in original order p1,q1,...,pk,qk, all cross R. The added old outermost isolated z lies strictly between p1,q1 in original x, at r,s coordinates lambda times center1, with lambda sufficiently small. Thus actual old order p1,z,q1,p2,q2,...,pk,qk. Original total mass exactly2, G=2, and every fee t_i=alpha_i+beta_i−1. Exact old scan words are:
  core W1_p_i=V and W1_q_i=empty;
  core W2_p1=V,W2_q1=HV;
  middle p_i,q_i W2=H^iV for 2<=i<k;
  final p_k,q_k W2=H^k;
  z W1=H,W2=VV.
The second-phase V rank Y=B^- is at most one for every core label and exactly two at z. The source/sink core M pairs are the only M edges, z isolated. The q_i total dyadic mass alone is exactly one (fees q1=1,q_i=i for middle, q_k=k−1).

Insert any one actual GP interior point w above chord ab with x between anchors, middle-isolated with respect to EVERY old label including z. It is forbidden as a paid label; all old costs stay fixed. Suppose the new G^-<=2. Every old singleton score still has its old anchored ranks available, and its old fee was exact h_i−1. Thus new h_i<=t_i+1=old h_i, and monotonicity forces equality. In fact each of the four sign-restricted projective cup ranks (the two coordinates in each of the two scans) is unchanged individually: adding a GP point cannot decrease any such maximum chain length in the same chart, and their total is h_i. Their exact old word counts remain, though we do NOT assume arbitrary old bit orders unchanged.

At old q_i, W1 is still empty. Its W2 starts H, because each keeps its incoming M edge and mandatory pole precedence. They are internally compatible old labels; hence their full actual rectangles remain pairwise disjoint, and total dyadic area sum_q 2^-h=1/2. They tile the entire (*,H) sheet exactly by finite prefix extension (all rectangles within it). New w, compatible with all q_i, has actual rectangle disjoint from that sheet. Therefore its W2 is nonempty starting V.

Old p1's first and second words remain V,V (each coordinate counts fixed, only one possible order), so its rectangle fills the (V,V) quadrant. To be disjoint from p1, w's W1 must be nonempty starting H. Old z's W1=H,W2=VV remain unchanged by their single-type counts. Disjointness from z thus forces w's second word to start VH (not empty, not just V, nor VV). These are exact actual scan prefix constraints:
    W1_w starts H; W2_w starts V then H.

## 2. Physical location and the outer chart scale

Write (r,s)=(x/y,(1−x)/y) as usual. Since w is isolated, it is coordinatewise comparable to both endpoints of each M pair. It must be comparable in the SAME direction to both (otherwise it would lie coordinatewise between the two incomparable endpoints). Every pair of different components is box-ordered, so w lies in some coordinatewise gap between them, including the old isolated outermost z. Coordinate equalities are excluded by GP with anchors.

Its first-phase H increment requires an old compatible L source from a strictly inner label earlier in original x. Its second-phase V increment requires an old compatible R target from a strictly inner label later in original x. Its second-phase H increment requires an earlier strictly outer compatible R source. Thus w is inner to old z (otherwise outer to all and no H in W2), and there is a first core component j strictly inner to w. Such j exists by the first H or second V.

If any old inner sink q_i (i>=j) precedes w in original x, the compatible L event q_i→w updates Y_qi to at least1 in phase1, contradicting its unchanged empty W1. So w precedes every such q_i. But W1_w starts H, requiring some earlier inner label. The core order is grouped, and the first inner group j has p_j before q_j. Hence precisely
    p_j < w < q_j
in original x. In A-view horizontal order, w is farther right than p_j (outer to both of group j), and if j>=2 farther left than q_(j-1) (inner to that entire outer group). Its A vertical v_w=s_w/r_w is strictly between v_qj and v_pj (original x inverse v).

We additionally choose old lambda sufficiently small to ensure the following uniform strict secant comparison for every possible j>=2 and w meeting these restrictions:
   m_A(w,q_(j-1)) > m_A(w,z).
Both slopes are positive because the old earlier outer labels precede w original. This is possible: the numerator v_q(j-1)−v_w is bounded below by the strictly positive fixed old ratio gap v_q(j-1)−v_pj, and its denominator u_q(j-1)−u_w is at most the fixed total old-core horizontal range. Take the finite positive minimum of these lower bounds over j=2..k. Meanwhile v_z fixed at center1 and v_w bounded, and u_z→infinity as lambda→0 while u_w≤old outermost core u. Hence the maximum possible m_A(w,z) tends to zero uniformly. This scale choice is compatible with all earlier old-family inequalities and GP conditions; old z x stays between p1,q1.

## 3. Case j>=2 impossible only by scan rank forcing

All old labels in components i<j precede w and are outer to it; hence all their pairs into w are R events, H/X increments at w. The old z is also an earlier outer R source into w (since p_j occurs after z for j>=2). Because at least one core slope m_A(w,q_(j-1)) is larger than m_A(w,z), in phase2 descending A order an incoming R event from a core outer label occurs before the one from z. The FIRST H increment at w must occur at such a core event (any R event updating a previously zero X_w raises it to at least one). The actual W2_w starts VH, so at that event its current Y_w is at least one. The same R event updates Y of the earlier outer core label o to at least Y_w+1>=2. But every old core label's final Y rank originally <=1, and its unchanged rank was necessary under G^-<=2. Contradiction.

## 4. Case j=1 impossible by a sharp local slope trichotomy

Now w is between p1,q1 original, strictly outer to all core and inner to z. Its ONLY possible incoming R (=phase2 H) event is from z, and W2_w has an H, so z precedes w original. Exact old/new order segment:
    p1 < z < w < q1.
In A-view horizontal order q1 < p1 < w < z (here order refers to u), with vertical values v_q1<v_w<v_z<v_p1 from original x order. In particular the positive A slopes
    m = slope(q1,w),   l = slope(w,z)
exist. The old M edge q1→p1 is high positive, and p1→z is negative, so q1,p1,z is a strict upper cap.

If m<l then q1,w,z is a strict lower cup at the same endpoints. Together they give four actual convex vertices with original x-extremes p1,q1. Thus H'_(p1,q1)>=4, exceeding the old tight B_p1+A_q1=2+1=3. The old paid pair (p1,q1), with each singleton exact price, now has score at least three. Equality m=l would make q1,w,z collinear and is excluded.

Hence under unchanged G^- we must have m>l. In the descending phase2 scan, q1→w (R pair w→q1 in original order, updating V/Y at w) is then processed BEFORE w→z (R pair z→w original, updating H/X at w and Y at z).

Let m0=slope(q2,q1)>0 (k>=2), the existing R event updating Y_q1 from Y_q2. If m<m0, that old event is processed first and gives Y_q1>=1. Consequently q1→w updates Y_w>=2; when w→z is later processed, Y_z becomes >=Y_w+1>=3, contradicting old z's unchanged rank two. Equality m=m0 would make q2,q1,w collinear, forbidden. Thus the only remaining possible inequality is m>m0.

But then q2,q1,w is a strict lower A cup. The chain q2,p2,p1,w is a strict upper A cap: first q2→p2 is a steep positive M edge greater than the following compatible positive old A edge p2→p1; last p1→w is negative since w is original right of p1 and A-horizontal right of p1. Both chains have the same endpoints q2,w and strict opposite chord sides. Their union contains five distinct actual convex vertices, with original x-extreme old endpoints p1,q2 (all intermediate indices lie between; z need not be used). Hence H'_(p1,q2)>=5, exceeding the old tight B_p1+A_q2=2+2=4. The old paid pair (p1,q2) therefore has score at least three. Contradiction in the last case.

This exhausts every hypothetical isolated insertion preserving G^-<=2. On the other hand adding one point which is NOT a written paid label increases the score of any fixed old sequence by at most one: all consecutive-endpoint x-intervals partition the interior x order, the new point lies in exactly one gap, and any convex maximum using it can delete it and lose at most one vertex. Thus G^-<=old G+1=3. Combining, exact G^-=3 for every isolated GP insertion as claimed.

## 5. Native controls

The independent exact integer-homogeneous replay constructs the old family, including z's far-right A chart. It verifies the extra uniform scale inequality by conservative rational core bounds. It inserts a range of exactly isolated rational points in all component gaps, both close to original core edges and at intermediate coordinate scales, discards only non-GP placements, computes all old rank/connector tables and G^- with w high-fee unselectable (unpriced total bound ensures no selected w). It checks all such controls return exactly three; in the case old singleton ranks unchanged it also independently verifies a paid-pair witness. This is a finite replay of the actual theorem, not the universal proof itself.
