# Stronger equality-stock obstruction to middle-component projective concatenation

Status: PROVED all k>=2. Strengthens es-middle-component-projective-obstruction by making the original weighted stock an exact budget-two equality stock of total dyadic mass 2, with all positive natural fees. Its original entire old set is even in convex position. Every convexity-preserving positive projective chart making its k disjoint nontrivial middle components consecutive has exact pinned value k+1, not 2. This does not refute the weighted inequality; it refutes the proposed equality-only simplification.

## 1. Actual stock and fees

Use D=100k+1,M=10k+10, and write d_i=k-i+1 for i=1,...,k. Replace the deviations i in the previous obstruction by d_i:
 p_i=( (D-d_i)M^i,(D+d_i)M^i), q_i=( (D+d_i)M^i,(D-d_i)M^i)
in (r,s) projective coordinates. In scaled Cartesian coordinates X=2D(x−1/2), Y=2Dy they are (-d_i,M^-i),(d_i,M^-i), with anchors (-D,0),(D,0). The old x order is p_1,...,p_k,q_k,...,q_1.

Exactly the same GP determinant-dominance and coordinate-box proof from the preceding obstruction applies (all old X integers of magnitude<=k, height ratio M, each component has exactly two horizontal points, r,s coordinate boxes strictly separated, anchors no collinearity). The complete middle graph consists only of p_i M q_i, k pairwise disjoint edges.

Pay symmetric fees t(p_i)=t(q_i)=t_i where
   t_1=k-1, t_i=k-i+1 for i>=2.
All positive integers. Each side has mass sum_{j=1}^{k-1}2^-j+2^-(k-1)=1, hence total mass exactly 2.

## 2. Entire old stock convex and exact original G

The left chain in original x order decreases exponentially in height with strictly increasing negative slopes. Its mirror right chain has strictly increasing positive slopes, and p_k q_k has slope zero. Thus the ENTIRE old stock is a strict lower cup. Every old interval is consequently convex, and for original indices u<v,
   H_uv=v-u+1.
This remains true in ANY new convexity-preserving chart using its new x order, since every old subset is convex.

We give exact anchored ranks A_i=alpha_i=H_ai−2, B_i=beta_i=H_ib−2. For p_1, A=0. For p_i i>=2, all earlier old points are higher than p_i and before it, so above the chord a p_i; the lower cup has one edge. Since every old triple is a cup, a cap from a can use at most two old vertices and achieves two edges via a,p_1,p_i. Thus A(p_i)=1 for i>=2. For p_i→b, a cap uses at most two old vertices and attains two edges via p_i,q_i,b (horizontal then negative). Every cup ending at b must have all its slopes negative because all old points have positive y and b has zero; thus all its old heights are strictly decreasing. Starting at p_i, it can use at most one label from each component i..k, giving at most k-i+1 edges including the final edge to b. This is attained by p_i,p_(i+1),...,p_k,b: p-chain slopes increase, and for a nontrivial last p-edge its slope is −(M−1)M^-k while p_k b has slope −M^-k/(D+1), strictly greater. Hence B(p_i)=k-i+1 for ALL i. By mirror symmetry, A(q_i)=k-i+1 and B(q_1)=0, B(q_i)=1 for i>=2. These ranks exactly satisfy A+B=t_i+1.

The empty path has G=2: all old points above ab, cup direct, cap at most three edges (at most two old vertices; any three old vertices form a cup) and achieves three by a,p_1,q_1,b, so H_ab=4. For every old connector u<v, B_u+A_v>=H_uv. Inside p-chain this follows from B(p_i)=k-i+1>=j-i+1; inside q-chain mirror. Across p_i to q_j the original positional difference is 2k-j+1-i, so
 B(p_i)+A(q_j)=2k-i-j+2=H_(p_i,q_j).
Thus the exact potential criterion yields G<=2. Equivalently for any nonempty paid sequence with m labels, each interior gap H−1<=B_i+A_j−1 and its two endpoint gaps are A_first+1 and B_last+1; summing, subtracting the constant one and all fees A+B−1 gives <=2. So G=2 with exact mass 2.

## 3. Every component-consecutive chart: two orders, lower bound k+1

Use the same arbitrary-chart proof as in the preceding obstruction: fixing anchors and taking a positive convexity-preserving projective chart (above chord, all x between anchors) acts by r'=lambda r+u,s'=mu s+v with positive lambda,mu. Each component's midpoint C_i=(D M^i,D M^i) lies on the diagonal ray, whose transformed x coordinate is a fractional-linear monotone function of c_i=D M^i (or constant). The midpoint x lies strictly inside its component's interval. If all component intervals are disjoint, the constant case is impossible and the component order is monotone or reverse. Each p_i still precedes q_i. Thus only forward p_1,q_1,...,p_k,q_k and reverse p_k,q_k,...,p_1,q_1; both realized by sufficiently large positive r/s translations.

The forward large convex certificate in the actual r,s-plane is now p_1,q_1,q_2,...,q_(k-1),p_k. Its first slope is -1. Consecutive q_i→q_(i+1) slopes, i=1,...,k−2, are
   [D(M−1)−(M−1)d_i+M]/[D(M−1)+(M−1)d_i−M]
and strictly increase as d_i decreases, all positive and less than one because d_i>=3 and M/(M−1)<2. The last q_(k-1)→p_k slope is
   [D(M−1)+M+2]/[D(M−1)−M−2]>1.
For k=2 there are no intermediate q-edges. Hence a strict lower r-cup of k+1 old points. Adding a gives convex k+2 points by the previously proved vertical-infinity epigraph rule (a is positive vertical infinity in the r,s-plane).

In forward block order, all of these points occur at or before p_k (and include p_k), so H_a,p_k>=k+2. The endpoint gap p_k→b contains only q_k, hence H_p_k,b=3. Since p_k costs one, paying just p_k yields G>=k+1. In reverse grouping the mirrored s-cup certificate with b yields the same lower bound at cheap q_k. These proofs hold for every positive chart with the stated orders, not only for one instantiated translation.

## 4. Exact upper G=k+1 after separation

As observed in Section 2, the old set stays convex, hence for any transformed ordered indices u<v, H_uv=v-u+1. Thus for any paid sequence of at least two old labels, the interior gap sum(H−1) telescopes to j−i between first and last paid indices. Extra intermediate paid labels contribute only positive fees and can be omitted. An optimal paid sequence therefore uses the empty path, one singleton, or two endpoints. The two-endpoint net score is
   H_ai+H_jb+(j-i)-3-t_i-t_j.

In the forward grouping, let r be the component index of paid i and s>=r the component index of paid j. A convex subset with anchor a corresponds to a lower r-horizontal cup of the old labels (epigraph identity). Every cross-component r-horizontal slope is positive, and the only intra-component slope is -1, so such a cup can include both labels from at most one component, otherwise the second negative edge would be after a positive cross edge. Thus its size in a prefix using r components is <=r+1 old vertices, giving H_ai<=r+2. By the mirrored anchor-b lower s-cup rule, a suffix using k-s+1 components gives H_jb<=k-s+3. A singleton in component r hence has score <=(r+2)+(k-r+3)-3-t_r<=k+1 since t_r>=1.

For two distinct paid indices the positional difference is <=2(s-r)+1. Substitution yields net score <=k+(s-r)+3−t_r−t_s. We have t_r+t_s>=s−r+2 except possibly r=1,s=k. In fact if r>=2 then t_r+t_s=2k-r-s+2>=s-r+2; if r=1,s=1 then 2k-2>=2; and if r=1,2<=s<=k-1 then t_r+t_s=2k-s>=s+1. In the exceptional r=1,s=k, the displayed bound misses by only one, recovered as follows: if first endpoint i=p_1, it is the first old point, so H_ai=2, one less than the bound r+2=3; if i=q_1, it is the second old point, so j-i<=2(s-r), one less than the positional bound. Thus every two-label paid path has score <=k+1. Empty score stays 2, as convexity with both anchors and their extreme roles are preserved. The mirror argument gives the exact same upper for reverse order. Combining Section 3, every such chart has G=k+1.

Thus even restricting to exact mass-two equality stocks (no isolates, actual middle matching graph, all old points convex), the minimal projective component-separation penalty is k−1, unbounded. This further rules out a potentially tempting path through equality reduction, without undermining either the proved height-two no-isolation bound or the open weighted pinned conjecture.

## 5. Native control

Independent homogeneous-integer orientation and ascending/descending edge DP checks the original exact h profiles, every exact H for all old intervals, all potential inequalities, dyadic mass via integer scaling, and original + both transformed pinned path optima. Direct exact r,s determinants verify the explicit large cup certificate. Both transformed orders are physically realized by positive translations. Arbitrary k theorem is the proof above, not the finite control list.
