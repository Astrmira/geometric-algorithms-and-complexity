# Seven-site collision exclusion: no interior triangular leading cluster with four external sites

This strengthens the universal local direction theorem in `c4-interior-cluster-triangle.md`. In a bounded-ratio two-metric full-pair empty-ellipse sequence of seven distinct general-position sites, an interior collision cluster with exactly three sites at a noncollinear leading scale is impossible. In fact the proof works for any number of sites if one can choose three labels at the three leading triangle vertices and four external physical labels, with the limiting external centers surrounding the cluster center. External labels may themselves coalesce; this includes the 3+2+1+1 degeneration as well as the 3+1+1+1+1 degeneration. No assumption about the two owners of individual crossing edges is made beyond bipartiteness of their crossing graph.

## 1. Reduce the directions to a finite crossing-word chart

By the preceding theorem an interior full-dimensional cluster has exactly three distinct leading hull vertices. Pick one physical label at each and call them 0,1,2 in order CCW. Use a fixed affine map sending their leading edge differences to those of (0,0),(1,0),(0,1), so that the three strict external sectors are

    S0: x<0, y<0;
    S1: x>0, y<0, x+y>0;
    S2: x<0, y>0, x+y>0.

Every external site direction belongs to one of these sectors, and each sector has at least one. If at least four external labels exist, choose four with pattern 2,1,1. By cyclically relabeling the triangle, we may assume the repeated sector is S0. Label external sites 3,4,5,6 with sector types 0,1,2,0.

For directions in distinct sectors, their cyclic determinant signs are fixed:

    det(S0,S1)>0,  det(S1,S2)>0,  det(S2,S0)>0.

For example the possibly nontrivial middle inequality is det((a,-b),(-c,d))=ad-bc>0 because a>b>0 and d>c>0. The others are sums of positive terms. It follows that every mixed oriented triple with one internal and two distinct-sector external sites has its strict sign fixed for sufficiently small scales. Every triple with two internal and one external is also fixed, since that external direction is on the interior side of exactly one cyclic triangle edge (the edge opposite its sector label), and on the exterior side of the other two. The three internal orientation signs are fixed by construction.

Only the mixed orientations involving the two same-sector sites 3 and 6, and the four triples of external sites, remain. Write

    mix = sum_(i=0,1,2) 2^i [ orient(i,3,6)>0 ],
    tbits = sum_(j=0..3) 2^j [ orient(T_j)>0 ],

where (T_0,T_1,T_2,T_3) are (345,346,356,456). These are actual small-scale signs, not just formal leading determinants. They are all nonzero by original general position. For every two pairs ab and cd having four distinct endpoints, the proper-crossing test is the exact usual opposite-side orientation criterion. If their crossing graph has an odd cycle, no assignment of its edges to only two noncrossing metric owners can realize the cover.

We analyze whether the line through the two S0 external labels separates any of the three inner labels.

## 2. Uniform mixed sign: two possibly bipartite words are physically impossible

If all three inner sites are on the same side of the line 3--6, mix is 0 or 7. Allow all sixteen external triple words tbits, even when they are not geometrically realizable. The complete 32-word oriented crossing-graph replay finds an odd cycle in 30 words (8 triples and 22 five-cycles). The only bipartite words are

    mix=0, tbits=9,
    mix=7, tbits=15.

These two words are not physically possible. At a sufficiently small actual scale let O be the barycenter of inner sites 0,1,2, and denote external sites 3,4,5,6 by A,B,C,A' respectively. Their directions relative to O remain in their strict sectors, since O tends to c. The barycenter lies on the same side of line AA' as all three internal sites by convexity, so the sign of det(A−O,A'−O) is the uniform mixed sign. The triangle ABC contains O strictly: its three cyclic directional determinants are positive, and it has positive orientation equal to their sum.

If mix=0 then ray OA' lies strictly between rays OC and OA (in the cyclic wedge from C to A of angle <pi). Such a ray first leaves triangle ABC at the interior of side CA. The putative word tbits=9 requires orient(A,C,A')<0, i.e. A' on the same side of line AC as B; the ray has not yet passed its first exit. Then orient(A,B,A') must be strictly positive, contradicting the same word's negative AB triple.

If mix=7, ray OA' lies strictly between OA and OB. It first exits at side AB. Word tbits=15 requires orient(A,B,A')>0 (still on the triangle side), so orient(A,C,A') is strictly negative, contradicting that word's positive AC triple. These arguments use only actual finite-scale sector signs and apply even if the two S0 external sites have the same limiting center.

## 3. Nonuniform mixed sign: a line through a shrinking triangle is forced radial

Suppose the three mixed signs are not all equal. Then the line through actual A,A' meets the interior of the small triangle of labels 0,1,2. Pick a point x_t in that intersection. As the inner cluster collapses, x_t -> c, while A tends to a remote center a != c. Thus along any subsequence the unit direction of A'−A must tend to one of

    +(a−c)/||a−c|| or −(a−c)/||a−c||.

This requires no lower bound on ||A'−A||, which may shrink to zero at its own scale. It follows simply because the line through A,A' contains x_t and the unit direction of A−x_t has the indicated radial limit. The two directions may be handled by passing to subsequences; both are excluded below.

Let d0=a−c lie in S0, where its two coordinates are strictly negative. Denote the other external limiting directions by d1 in S1 and d2 in S2. If A'−A points asymptotically along +d0, the external oriented triple signs are necessarily tbits=13: the 345 and 456 triples are positive by the cyclic sector determinants, while

    sign orient(A,B,A') = sign det(d1−d0,d0) < 0,
    sign orient(A,C,A') = sign det(d2−d0,d0) > 0.

The last two signs reverse for direction −d0, giving tbits=11. These sign controls are valid also when A'−A tends to zero, by dividing its vector by its norm.

The signed heights of the three inner sites above the directed line AA' are

    h_i(t) = det(A'−A, p_i(t)−A).

Their signs are exactly the mixed bits. Their differences, divided by epsilon_t ||A'−A||, converge to the determinant of the unit radial direction with their corresponding leading triangle edge differences. For the +d0 case,

    h_1−h_0 > 0  (leading det(d0,(1,0))>0),
    h_2−h_0 < 0  (leading det(d0,(0,1))<0)

for every sufficiently small t. Hence the strict order is h_1>h_0>h_2; the only possible positive bit subsets are mix in {0,2,3,7}. The −d0 case has reverse order h_2>h_0>h_1 and mix in {0,4,5,7}.

The exact graph replay of all sixteen words formed by eight possible mix values and tbits=11 or 13 finds five-cycles in 12. Its four bipartite words are

    (mix,tbits)=(2,11),(3,11),(4,13),(5,13).

All four violate the corresponding strict signed-height order: at tbits=11 the sets 2 and 3 are forbidden, and at tbits=13 the sets 4 and 5 are forbidden. Thus every physically permitted mixed case has an odd crossing cycle.

Both uniform and nonuniform branches are impossible. This rules out the indicated whole interior cluster collision stratum, with all relative collapse rates of external pairs, all allowed orientations, and both owner choices. The only use of a numerical ratio bound is uniform ellipticity, needed to force the strict visibility sectors in the previous analytic theorem.

## 4. Exact replay and scope

Run `python3 c4-seven-interior-triangle-odd-cycle-replay.py` using standard library only. It encodes the oriented triples directly from the proved sector signs, recomputes all 21 pair edges and their crossing graph for all 48 words, and for every excluded word emits and verifies an explicit 3- or 5-edge odd cycle. The only six bipartite words are independently ruled out analytically above. `c4-seven-interior-triangle-odd-cycle-result.json` records all 48 checks. A separately coded JavaScript enumeration obtained the same six exceptional words and counts.

This is a collision-stratum exclusion, **not** a new numerical global ratio bound. Boundary-center clusters, collinear leading internal clusters, nested full-dimensional clusters with fewer than four external labels, and configurations where limiting centers are not in general position still require their own analysis. More generally the present proof excludes any interior triangular leading cluster with at least four outside physical labels and the stated surrounding condition, by choosing a seven-label induced subset.
