# Six thin H-chain components: exterior credit from convexity of the six centers

## Hypotheses and result

Consider the real GP common-(1,1,2) stock with rank maximum b and actual convex maximum b+2. Assume it consists of precisely six pairwise H-disconnected components, each a total H chain of at least THREE physical vertices. Each component therefore has a unique actual H-minimal point r_i, a unique H-maximal point z_i, and one nonempty H-chain of internal points, with first and last p_i,q_i. There are exactly O=12 exterior points, no isolates, and the six internal chains are a minimum H-chain partition because taking one internal point per component gives an H-antichain of size six.

Assume a **thin cluster turn-stability** condition: there are six GP center points c_1,...,c_6 in increasing x order, all actual cross-component x orders agree with this order, and every triple formed from three DISTINCT components has exactly the same orientation sign as the corresponding ordered triple of centers. All cross comparisons are real LM: this already follows from the H-disconnection and the x order, with strict thresholds. One sufficient geometric setup is that the centers form a strict H-antichain separated from both angular thresholds, and each cluster is uniformly sufficiently small around its given center, with actual vertices forming a positive H chain. This preserves all cross-sector signs, orders, and distinct-cluster triple signs by continuity and strict center GP. We only assume the exact turn-stability condition, not an unquantified approximation for arbitrary large components.

**Theorem.** On this scope n<=6b-5. More precisely the six actual internal chains satisfy

    sum_i Ehat_P(p_i,q_i)>=23=O+11.

This is an additional natural case of the exterior credit approach with six H-disconnected lanes, not the previous two-component product restriction. It handles arbitrary center turn patterns of the stated scope, without assuming all cross slopes collectively above or below intra-component LM slopes.

## 1. Physical transfer of a center polygon to a short reward

For a fixed center index i define g_i as the largest cardinality of a convex-position center subset whose leftmost member is c_i, treating a two-point subset as cardinality two and a lone point as one. Use any attaining such subset with at least two members and let c_j be its rightmost member. Split its actual convex polygon boundary into ordinary lower cup and upper cap in increasing x order. If cardinality is two, use the same one-edge comparison as both sides. For cardinality >=3, each strict chain consists of distinct center labels and they only share first and last endpoints; the sum of their edge counts is exactly the polygon cardinality g_i.

Construct a real ordinary lower cup from r_i (the H-minimal vertex of the leftmost cluster) through the corresponding intermediate clusters, using any one actual point in each lower-side intermediate cluster, and finishing at r_j (H-minimal vertex of the final cluster). All involved pre-final comparisons cross DISTINCT clusters and are real LM. All consecutive turns of the chain agree with the original center lower cup by the turn-stability condition; no choice of points in the same cluster is involved in these turns. Now append the actual H comparison r_j->z_j in the final cluster. It has slope strictly above every LM cross edge and so preserves the strict increasing-slope lower cup, adding exactly one edge. This construction works also in the size-two case: one LM comparison then the final H edge is a genuine cup.

Construct a real LM cap-tail starting at z_i (H-maximal vertex of the leftmost cluster), through the center cap's intermediate clusters using any one actual point there, and ending at z_j. Its strict descending-slope turns again agree with the center cap by actual turn-stability, and every edge crosses components so is LM, not H. For a two-center subset this tail is just one true LM edge.

Both chains now have the SAME actual final endpoint z_j, lower starting at r_i, tail starting at z_i. Hence by the exact short polygon credit definition,

    Q_P(r_i,z_i)>=g_i+1,
    E_P(r_i,z_i)>=g_i-1.

No orientation preservation for triples with multiple points from a cluster was assumed: the sole added intra-cluster H edge has its required turn simply by the strict H/LM sector comparison. The actual H prefix through each leftmost cluster is available; the two chains are legitimate physical upper/lower sides and the existing common-(1,1,2) directional bounds force them to fit the allowable short lengths. We did not replace a protected actual path by an abstract polygon drawing.

For g_i=1 the trivial bound E_P(r_i,z_i)>=0=g_i-1 applies. Since r_i<_H p_i<=_H q_i<_H z_i, one real H extension on each side gives

    Ehat_P(p_i,q_i)>=2+E_P(r_i,z_i)>=2+g_i-1.

The actual extensions remain positive even if the interior chain is a singleton.

## 2. A simple six-center convex count

There are exactly six GP centers, ordered by x; we claim

    sum_{i=1}^6 (g_i-1)>=11.

For each of i=1,2,3,4 there are at least two subsequent centers; any three distinct GP planar points lie in convex position. Thus g_i>=3 and g_i-1>=2 for those indices. The fifth has g_5>=2 (one later point), and the sixth g_6=1. This alone gives total >=9.

Any five planar GP points contain a convex quadrilateral (the classical elementary ES(4)=5 case). There must be at least two distinct possible leftmost center indices of such convex quadrilaterals among our six centers. Otherwise choose the sole index that can be leftmost and delete that center. The remaining five still contain a convex quadrilateral, whose leftmost center is DIFFERENT, contradiction. Each such leftmost belongs to the first four indices (in fact first three); its value g_i is >=4, contributing at least one more than the preceding base bound. Therefore total >=9+2=11, as asserted. This proof does not require a classification of the possible six-center order types, or any assumption that every center subset of size four is convex.

## 3. Count and scope

Summing the actual propagated credits over six real internal chains gives total >=6*2+11=23. The actual exterior count is O=12. The previous six-chain inequality |I|+sum Ehat<=6(b+1) now yields

    n=|I|+12<=6(b+1)-23+12=6b-5.

No large b threshold or finite certificate beyond the familiar five-point fact is needed.

The thin turn-stability hypothesis is substantive. For H-disconnected components of nonnegligible size, replacing the first center by its H-minimal point can raise the first lower slope while replacing it by its H-maximal point can lower the first upper slope; either may spoil an inherited turn. Thus general arbitrary H-disconnected components are NOT claimed here. Likewise if some component has multiple internal lanes or multiple exterior endpoints, the exterior count/required charge differs and the present proof alone is insufficient.

## 4. Native actual control

The exact replay constructs six tiny physical H-cap clusters around a six-point GP H-antichain with fixed center credit (3,3,2,2,1,0), sum 11. Each cluster has variable number >=3 of actual real vertices from an increasing concave local H chain; intercluster spacing and threshold gaps keep distinct-cluster turns strictly equal to their centers. It independently checks full GP, directional rank/convex maximum, actual exterior counts, every transferred E(r_i,z_i) and actual propagated lane credit. Twelve default stocks satisfy the required actual b+2 model (34 combinations outside this model excluded); the minimum actual charge gap is zero. A true small choice of lengths (3,4,5,6,7,8) has n=33,b=7,convex9 and credit exactly23. All controls use actual integer coordinates, not a center-only abstract polygon assumption. The theorem itself is the analytic transfer and six-center count above.
