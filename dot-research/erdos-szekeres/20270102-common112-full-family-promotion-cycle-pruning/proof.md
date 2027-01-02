# Full critical-family bad cycles cannot exploit a genuine comparable-endpoint promotion

## 1. Hypotheses and integer cycle conventions

Work on the same actual common-(1,1,2) geometric stock, with b the third angular-direction maximum, H height at most b, and true maximal polygon cardinality K=b+2. Take b>=5 so original genuine critical prefixes are positive. The FULL family of true rank/polygon critical pairs is used, or a specified subfamily closed under the promotions used below. An arbitrary subfamily with excluded new true pairs is not covered by the promotion pruning.

An original rank-critical pair (u,w) attains H(u,w)+c_u+m_w=b. An original polygon-critical pair (u,w) attains H(u,w)+Q(u,w)=K, with a real lower cup of length a<=3 and an LM cap tail of length d<=3 to a common final point e, giving H(u,w)+a+d=K. There is no claim that arbitrary near-long endpoint pairs are critical.

Let k be the minimum cardinality of an integer-gain bad simple reassignment cycle over ALL true pairs of the family. Write original pairs (u_i,w_i), distinct source occurrences u_i, and reassignment u_i->w_(i+1), cyclically. Every reassignment is an actual weak H comparison, and the gain G=sum_i H(u_i,w_(i+1))-sum_i H(u_i,w_i) is at least k. One-edge self cycles have gain zero. The earlier physical suffix-switch argument shows that every set of chosen longest reassigned H paths is pairwise physically disjoint in any minimum bad cycle. In particular the physical terminal labels are distinct, and no terminal of one reassigned path coincides with a source of another. The certified one-unit two-pair theorem excludes k=2. For b>=23 the earlier width theorem bounds k<=6.

The prior human comparable-endpoint theorem gives, for every genuine pair (u,w),

    H(r,w)-H(u,w)<=2 for every r<_H u,
    H(u,z)-H(u,w)<=2 for every w<_H z.

Each difference is a positive integer and at least the relevant actual H extension length by concatenation. We first record when a difference of two, or certain differences of one, must be a genuine promotion, and then show how any such chord splits a purported minimum bad cycle.

## 2. Actual promotion at maximal extension loss

For a comparable earlier source r<_H u put D=H(r,w)-H(u,w). If the pair (u,w) is rank-critical, its actual rank bound gives

    D+c_r <= c_u <=1.

Thus D=1, c_r=0,c_u=1, and (r,w) is genuinely rank-critical with the same terminal M credit. If it is polygon-critical, retaining the actual LM tail of length d and replacing the lower cup by the direct lower edge from r to e produces a real polygon of size H(r,w)+d+1. The H upper path concatenated with the LM tail is a strict descending cap; the direct edge is a valid lower side. The bound K implies D<=a-1. If D=a-1 the newly constructed polygon has size K, so (r,w) is a genuinely polygon-critical pair. In particular D=2 forces a=3 and gives a true promotion, and any D=1 for a chosen actual a=2 witness is also a true promotion. These statements concern the ACTUAL longest H distance, not merely the length of one appended path.

For a comparable later terminal z with w<_H z put D=H(u,z)-H(u,w). If the original pair is rank-critical and D=2, the actual rank bound gives D<=m_w-m_z<=2, so m_w=2,m_z=0; the new pair is truly rank-critical. If it is polygon-critical, use the exact three geometric extension cases of the preceding comparable-endpoint theorem. To recapitulate:

* If x_z<x_e, one can take the longest H prefix u->z, retain the actual lower cup of length a, and take a single real LM tail z->e; the size bound gives D<=d-1<=2. Equality D=2 forces d=3 and the new polygon has size K.
* If x_z>x_e and d<=2, replace the last lower cup vertex by z, preserving its length a: every preceding lower vertex has t<=t_u<t_z (all earlier ordinary cup comparisons are LM since there can be at most one final H comparison). Its final comparison is H and larger than the preceding LM slopes. Pair this lower cup with the longest H upper prefix to z, no LM tail. D<=d, and D=2 forces d=2 and exact size K.
* If x_z>x_e and d=3, e cannot have any H predecessor, since a forward H edge ending there followed by the three reversed LM cap edges violates the second angular-direction bound three. Thus the original lower cup is entirely LM. Append e->z (a strict H edge because t_z>t_w>=t_e and x_z>x_e) to obtain a genuine lower cup of length a+1, with the usual lower bound forcing a<=2. Join this to the longest H upper prefix ending at z. Then D<=d-1=2, so D=2 yields size K exactly.

There is no unaddressed equality e=z: if d=0 then e=w, and otherwise t_e<t_w<t_z. All constructed convex polygons have genuine upper cap and lower cup with common endpoints, so their interiors cannot intersect. The extension statements show that D=2 is always a genuine promotion on the terminal side too. Various D=1 cases promoting at equality of the displayed bounds are also included; rank D=1 with m_w-m_z=1, for example, is genuine. We do not assume every D=1 is genuine.

## 3. Splitting at a true comparable-source chord, not necessarily adjacent

Suppose in a minimum bad cycle that two distinct original sources satisfy u_i<_H u_j. Assume the chord (u_i,w_j) is itself genuinely critical in the family. Put

    D=H(u_i,w_j)-H(u_j,w_j)<=2,
    l=H(u_i,u_j)>=1.

Reindex cyclically so i=0 and j=a with 1<=a<=k-1. Construct two strictly shorter cycles as follows.

A uses the source occurrences (u_0,u_1,...,u_(a-1)), with the NEW genuine baseline pair at u_0 equal to (u_0,w_a), and every other baseline unchanged. Reassignment is the old sequence u_0->w_1,...,u_(a-1)->w_a. In the case a=1 this is the one-edge self reassignment u_0->w_1 of its new baseline, with zero gain. In all cases A has a distinct sources and all reassigned comparisons are old actual comparisons.

B uses the source occurrences (u_0,u_(a+1),...,u_(k-1)), all with their ORIGINAL baseline pairs, including (u_0,w_0). Its reassignment starts u_0->w_(a+1), a real comparison obtained by H concatenation through u_a and the original reassigned edge u_a->w_(a+1), then follows all the old later reassignments back to w_0. If a=k-1, this is the one-edge self cycle at u_0; the weak comparison convention is harmless and the inequality H(u_0,w_0)>=l+H(u_a,w_0) still follows from actual reach. B has k-a distinct sources.

The two cycles share physical source u_0, but each individually has pairwise distinct source labels. They can be considered separately as allowable cycles of the same full difference-constraint family. Their cardinalities sum to k; no requirement says distinct alternative cycles must be vertex-disjoint. Algebraically their gains satisfy

    G_A + G_B
      = G + [H(u_0,w_(a+1))-H(u_a,w_(a+1))]
          - [H(u_0,w_a)-H(u_a,w_a)]
      >= G + l - D >= k-1.

All terms count actual maximum H path lengths. The first difference is at least l by concatenation, even if the relevant original assignment were zero-edge; the second is D. Since both cycle sizes are smaller than k, minimality would give integral gains <=a-1 and <=k-a-1 respectively, total <=k-2. This is a contradiction, including either length-one case with zero gain.

Thus NO such genuine chord exists between any comparable original sources in a minimum bad cycle. In a full family, the actual promotion theorem above then forces

    H(u_i,w_j)-H(u_j,w_j)=1

for every u_i<_H u_j, and the chord must be noncritical of BOTH kinds (not just of the originally chosen kind). In particular (u_j,w_j) cannot be rank-critical, nor possess ANY actual critical lower cup witness of length <=2. It must be polygon-critical with a=3 for its genuinely attaining witnesses. Also the chord has deficit at least one (deficit zero would make it automatically rank-critical, since the true rank bound forces c+m=0). The original pair therefore has deficit >=2, and every such lower-3 witness has d>=1.

The exact terminal analogue follows by reversing the comparison problem: define the reversed H order and distance H'(w,u)=H(u,w), genuine baseline pairs (w_i,u_i), and inverse cyclic reassignment w_i->u_(i-1). The integer gain is identical. In this relabeling an original comparable w_i<_H w_j becomes comparable new sources w_j<_{H'}w_i. A genuine promoted pair (u_i,w_j), transposed, is exactly the chord considered in the splitting proof. The proof uses only actual H concatenation and the previously established terminal promotion conditions; these hold in the original geometry without requiring a new rotated stock to fulfill the same named window bounds. Consequently for all distinct comparable original terminals

    H(u_i,w_j)-H(u_i,w_i)=1,

the chord (u_i,w_j) is never genuine, and both deficits are respectively >=1 and >=2. Noncriticality is in the original physical rank/polygon model.

## 4. Depth-minimizing choice of a bad cycle

Among all minimum-cardinality bad cycles over the FULL family, choose one minimizing the integer sum of Hin(u_i)+Hout(w_i). This finite minimum exists. The preceding depth-two endpoint-promotion theorem proves the following facts using actual convex-extension witnesses: every genuine source has Hin<=2; if Hin=2, choose an H-minimal ancestor r at distance two, and the promoted (r,w) is genuine with H(r,w)=H(u,w)+2. Every genuine terminal has Hout<=2; if Hout=2, a corresponding H-maximal successor z at distance two gives a genuine (u,z) with H(u,z)=H(u,w)+2.

If some selected source u_i has Hin=2, take its promotion r. If r is another selected source, the genuine comparable chord contradicts Section 3. Otherwise replace the one baseline pair (u_i,w_i) by (r,w_i), with source occurrence u_i replaced by r. All source occurrences are still distinct. The incoming cyclic reassignment keeps the same terminal w_i; the outgoing cyclic reassignment from r reaches w_(i+1) by actual concatenation via u_i and increases H length by at least two. Its baseline length increases exactly two. Thus the new cycle gain is no smaller than G, and it is another minimum-cardinality bad cycle with strictly lower sum of endpoint depths, contradiction. The new source cannot equal a different reassigned terminal in a minimum bad cycle, but even if such an equality arose during the formal replacement, it would already contradict the earlier disjointness lemma; it is not needed as an assumption to form the simple source cycle.

For a selected terminal of Hout=2, replace it by its promoted H-maximal successor and modify the incoming reassignment by actual concatenation through the old terminal. The source labels do not change; the baseline increases exactly two, and incoming reassignment increases at least two. If the new terminal equals another terminal, the resulting bad cycle is still a simple cycle on source labels, although repeated physical terminal labels would immediately violate the earlier minimal-cycle disjointness property. Otherwise, or without that observation, the depth sum strictly falls, contradiction. Therefore all sources and terminals in the depth-minimum bad cycle have depths at most one.

The same reasoning removes any available **length-one genuine promotion** to a strictly smaller-depth endpoint when its distance increase equals the appended H length (one). For length-one source promotions with a different already selected source the chord split handles collision; terminal repeat is handled as above. Thus the surviving positive-depth endpoints cannot be genuinely promotable by this exact one-step mechanism. We do not assert that every endpoint at depth one is promotable.

## 5. Finite model consequences and limits

For the full family, a hypothetical obstruction can be taken with k<=6 (b>=23), physically disjoint long reassignments, and endpoint depths at most one. Within each endpoint set it has no strict H chain of two edges. For every comparable endpoint pair the associated original-to-cross deficit gap is exactly one, the cross deficit is >=1, and no actual rank or polygon reward may attain the true threshold at that cross pair. Comparable sources require actual lower cups of length 3 and terminal tail length >=1 on the later source's original polygon-critical witness. These are stronger conditions than the old bound of two on a comparable swap, and they apply to nonadjacent endpoints too.

Incorporating these restrictions into the finite middle-layer model is sound for the full critical family: a genuine cross chord in even the retained finite reward witnesses would be genuine globally if the exact truncated long deficit is compensated by its reward. The cross deficit for a comparable chord is <=3 and hence exact in that model. Accordingly the actual restricted rank and polygon credits must each be STRICTLY below their corresponding cross critical thresholds. For arbitrary non-closed subfamilies one cannot assume the new true chord is a member, or minimize over its promotion, so this pruning is not justified in that scope.

The theorem is purely analytic; no finite experiment is needed for it. It does not claim that all remaining finite models are impossible, nor that every approximate offset exists, nor that a general central six-deletion result follows.
