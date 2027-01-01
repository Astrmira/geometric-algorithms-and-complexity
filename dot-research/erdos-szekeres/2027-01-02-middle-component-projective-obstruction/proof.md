# Arbitrarily large failure of projective middle-component separation

Status: PROVED all k>=2. Even if the middle graph is a disjoint union of single edges (height two), no convexity-preserving positive projective change of chart can in general make its components consecutive while preserving pinned budget G<=2, or even preserve G up to any fixed additive error. This rules out a geometric shortcut for component composition, not the weighted inequality itself.

## 1. Explicit general-position stock

Normalize anchors a=(0,0), b=(1,0). For any integer k>=2 let D=100k+1 and M=10k+10. For i=1,...,k define two points in positive projective coordinates (r=x/y,s=(1-x)/y)
 p_i=((D-i)M^i,(D+i)M^i), q_i=((D+i)M^i,(D-i)M^i).
In actual (x,y)=(r/(r+s),1/(r+s)), they are
 p_i=(1/2-i/(2D),1/(2DM^i)), q_i=(1/2+i/(2D),1/(2DM^i)).
Thus original x order is p_k,...,p_1,q_1,...,q_k. In scaled Cartesian coordinates X=2D(x-1/2), Y=2Dy they are (-i,M^-i),(i,M^-i), with anchors (-D,0),(D,0).

All old x coordinates are distinct. For any three old labels from distinct heights, the determinant term of the largest height has nonzero integer X-difference coefficient of magnitude at least one, and the absolute sum of the other two terms is <=4k/M times that height, strictly smaller. If the maximal height is repeated, its two points are horizontal and any third has distinct height; they cannot be collinear. If the smaller height is repeated and the largest is unique the same dominance bound works. A triple involving one anchor cannot be collinear with two old labels because all r coordinates and all s coordinates are distinct: within a component p_i and q_i differ, and their coordinate boxes are disjoint between components since M(D-i-1)>D+i. Two anchors and an old point are noncollinear. The full stock is actual GP.

The same coordinate box separation shows every pair from distinct components has coordinatewise comparable r,s (both smaller in the lower-index component). Inside component i, p_i has smaller r and larger s than q_i, making p_i M q_i. These are exactly the k middle comparisons; height two and no isolated labels.

Assign fees t(p_k)=t(q_k)=1 and all other old labels t=2k+2, i.e. strictly greater than the number 2k of old labels. No claim that the mass is extremal.

## 2. Exact original pinned value G=2

In the scaled Cartesian coordinates the entire left p-chain is a strict cup (graph of M^X on its negative integer x values). The right q-chain is a strict cup (M^-X on positive x). Adding a to the left chain keeps it a strict cup: for i>j the required inequality between slopes a→p_i and p_i→p_j is precisely
   (M^(i-j)-1)(D-i)>i-j,
which follows from D>k and M>=2. Symmetrically the right chain plus b is a strict cup. Every old point lies strictly above segment ab, so the maximum cup from a to b has one edge. A cap from a to b can use at most one old left point (otherwise a and its first two left points would form a cup), and at most one old right point (same argument with b). It achieves three edges via a,p_1,q_1,b. Therefore H_ab=4.

The cheap p_k is the first old label, cheap q_k the last, so H_a,p_k=H_q_k,b=2. Every other old point is above the chord p_k q_k (its height is larger), hence maximum cup there has one edge. A cap from p_k to q_k can use at most two left and two right points, including its endpoints, since each side is a strict cup. The sequence p_k,p_1,q_1,q_k achieves three cap edges. Thus H_p_k,q_k=4. Every old point except p_k is above the chord p_k b as well (its height is at least the height of p_k). A cap from p_k to b can have at most two left vertices and at most two vertices from the right chain plus b, again by strict cup convexity. It attains three edges via p_k,p_1,q_1,b, so H_p_k,b=4. Symmetrically H_a,q_k=4.

For any paid sequence J with anchor endpoints, before fees its pinned score is sum(H_ij-1)-1. In any chart, H_ij is at most the number of labels in its x-interval, hence H_ij-1<=j-i, telescoping to an unpriced score <=2k. A paid sequence containing any expensive label thus has negative net score. Only the empty sequence, either cheap singleton, or both cheap labels need be considered. Their net scores are respectively H_ab-2=2; H_a,p_k+H_p_k,b-3-1=2, likewise q_k; and (2-1)+(4-1)+(2-1)-1-2=2. Hence exact original G=2.

## 3. Any convexity-preserving component-consecutive chart has one of two orders

Consider any real projective chart transforming the entire original convex hull with denominator of constant positive sign (so it preserves all finite convex subsets), fixing the two distinct anchors individually, normalized again to a=(0,0), b=(1,0), all old x in (0,1), and old points above ab. If anchors are exchanged or old points below ab, reflect/exchange them first; our construction and fee assignments are symmetric and the conclusion is identical.

In the homogeneous barycentric coordinates [x:1-x:y], the two anchors are [0:1:0] and [1:0:0]. A projective matrix fixing these has first two columns supported in their respective coordinates and third column arbitrary. Its transformed affine positive r',s' chart is
 r'=lambda r+u, s'=mu s+v,
where lambda,mu>0: their signs are positive because the physical affine denominator is positive at both fixed anchors and the vertical coordinate has positive sign on old points. The normalization of the third homogeneous coordinate absorbs common nonzero factors. This shows component boxes remain comparable and each p_i still precedes q_i in new actual x'=r'/(r'+s') order.

Each original midpoint of component i in the r,s-plane is C_i=(D M^i,D M^i) on the diagonal ray. The transformed C_i midpoint lies between p_i',q_i' and its new x' coordinate strictly between the distinct endpoint x's: x' is a quotient of linear forms with positive denominator at both ends, hence a positively weighted average. As a function of c=D M^i this coordinate is
   f(c)=(lambda c+u)/((lambda+mu)c+u+v).
On this interval, the denominator remains positive because points on the diagonal segment are convex combinations of midpoint endpoints and all denominators at them are positive. Its derivative has constant sign (numerator lambda v-mu u). Thus f(c_i) is strictly monotone in i or constant. If all M components are consecutive in new x order, their x intervals are disjoint; their interior midpoint x's must be distinct and occur in precisely that block order. Constant is impossible. Therefore there are only two such orderings:
   forward p_1,q_1,p_2,q_2,...,p_k,q_k;
   reverse p_k,q_k,p_(k-1),q_(k-1),...,p_1,q_1.
Both arise from genuine positive charts: taking s'=s+L with sufficiently large L places labels in increasing r order (forward), while r'=r+L places them in decreasing s order (reverse). No unselectable label or abstract order type is used.

## 4. Exact value after separation: G=k+1 in every such chart

First prove a convex certificate depending only on the actual points, not the particular chart. In the r,s-plane consider the list p_1,q_1,p_2,...,p_k in increasing r. It is a strict lower cup. The p_1 q_1 slope is -1; q_1 p_2 is strictly positive. The latter slope has form (D(M-1)+2M+1)/(D(M-1)-2M-1). Consecutive p_i→p_(i+1) slopes are
   [D(M-1)+(M-1)i+M]/[D(M-1)-(M-1)i-M].
Their denominators are positive and they strictly increase with i. At i=2 the numerator offset 3M-2 exceeds 2M+1 since M>3, so the q_1 p_2 slope is smaller than the subsequent p_2 p_3 slope, when k>=3. At k=2 no further comparison is needed. The lower cup has k+1 old vertices.

Adding actual anchor a to this cup gives k+2 vertices in convex position. This follows from the vertical-infinity epigraph identity for r,s coordinates: a=(0,1,0) in homogeneous r,s coordinates. A finite old point lies in the original convex hull of a plus other old points iff its r,s-image lies in their finite convex hull plus the upward vertical ray (normalize original barycentric weights by positive y). Every point of a strict lower r-cup is extreme in that epigraph. The same identity also shows that any convex set containing a has its finite old part a lower r-cup: an upper-chain nonextremal point belongs to the convex epigraph of the others. The mirror statement for anchor b uses lower s-cups with r as the vertical coordinate. These facts concern convex subsets of the actual original stock and remain valid under any convexity-preserving chart.

In the forward block order, all vertices of our convex certificate with a occur before or at p_k, so H_a,p_k>=k+2. The only point strictly between p_k and b is q_k, giving H_p_k,b=3 (a triangle). Paying just p_k (fee1) thus gives G>=H_a,p_k+3-4>=k+1.

For the exact upper, every r-cup in the old stock contains at most k+1 points: all cross-component r-slopes are positive (boxes coordinatewise ordered), and the only intra-component r-slope is -1. A strict cup may therefore select both labels of at most one component, as its first two vertices only; all other components contribute at most one. The vertical-infinity identity implies H_a,i<=k+2 for every old i in ANY chart. In forward block order H_p_k,b=3, H_q_k,b=2, H_p_k,q_k=2. Therefore the two cheap singleton scores are at most k+1 and k, and their paired sequence has net score H_a,p_k-2<=k. Empty G=2 (convexity with both anchors does not depend on chart; here a and b remain x-extremes). As in Section 2 no path selecting an expensive label can exceed zero, since the unpriced score <=2k. Thus G=k+1 exactly. Reverse block order is the r/s and a/b reflection, exchanging the two cheap labels, so it has exactly the same value.

The separation penalty min_over_component_consecutive_charts G - G_original = k-1 is unbounded. In particular no exact or O(1)-loss projective contiguity transformation exists even for a middle graph of disjoint edges.

## 5. Native verification

The independent exact homogeneous-integer control builds all points with M=10k+10, checks every orientation and middle comparison, original and both physically instantiated positive chart orders, the r-horizontal strict-cup certificate and every H maximum via ascending/descending slope edge DP. The pinned optimum is recomputed independently by a weighted path DP; a cheap-only exhaustive four-state check confirms all other paths are suppressed by the universal 2k bound. It verifies all-size formula at its finite designated banks; the proof above is arbitrary k, not an inference from them.
