# General signed eight-pair clique ceiling improves to 17: no all-C hexagon in K18

## Main result

For the actual arbitrary-signed planar free-placement B5 polar network on t=8 paid pairs, with no direct old-old wires,

    16 <= c(8) <= 17.

Together with the previous constructive lower bound 2t, this leaves at most the single K17 gap. This is a general signed theorem, not restricted to pure implication banks. It does not settle the universal conjecture c(t)=2t, or decide whether K17 can be realized at t=8.

The proof has one new short physical separation lemma that rules out **every** all-C hexagon in a hypothetical K18. This supersedes the need for the longer earlier m=9 and two-hexagon sector arguments. The remaining two finite cases are explicitly certified by the independently reproducible b5-t8-lowmatching-sieve (m=10) and b5-t8-all-C-octagon (m=8 single all-C octagon). We spell out how these together prove the general upper.

## 1. A hexagon old has no pure-C quadrangle corner

Assume the normalized drawing of an 18-old clique with eight paid pairs. By b5-t8-all-C-hexagon-triangle, any all-C hexagon H, written cyclically

    A -- a -- B -- b -- C -- c -- A,

has the three actual interior comparison wires a--b,b--c,c--a. Its three old vertices A,B,C have degree three (the global Euler budget below forces this), whose respective third actual contact poles are x,y,z. These poles' negative requirements are pairwise incompatible, each compatible with all three boundary-negative requirements; their coordinates are distinct, outside those of a,b,c. Let G_a,G_b,G_c be the old trace groups which force the respective boundary pole positive. Their corresponding forcing regions R_a,R_b,R_c are actual connected hidden-only subgraphs as in b5-conditioning-forcing-regions, pairwise coordinate-disjoint (since the three boundary positive signs are mutually incompatible). Every group old has a direct contacted literal in its corresponding forcing region.

**Claim.** None of A,B,C can have a pure-C quadrangle corner elsewhere in Q.

It suffices to treat A. Its three contacts are a,c,x. The corner using a,c is already occupied by H, so a pure-C quadrangle must be at one of the other two corners, say with contact poles a,x (the c,x case is symmetric). Its other old vertex U then has exactly the contact word {a,x,u}, with u its third pole. U is different from A by the quadrangle definition and cannot be B or C, whose third poles y,z have distinct coordinates from x, and whose other contacts are boundary poles. Since A and U have disjoint nonempty traces and share requirements a-negative,x-negative, pair consistency of the true hidden bank says c-negative and u-negative must be incompatible: all other cross required pairs hold within at least one of their two words. Thus u-negative forces c-positive, and U belongs to G_c.

Now choose an actual simple hidden-only conflict route P_xy between the incompatible literals x-negative and y-negative. Each boundary negative a,b,c is compatible with both endpoints, so P_xy avoids their paid coordinates by the standard exclusive-neighbor route condition (b5-support-forbidden-bundles, Section 1). It also avoids all old vertices and cannot cross actual contact edges. Hence lies on the exterior disk of H, because all H matching edges leave its exterior and there are no interior hidden vertices. Form the Jordan curve

    A -- a -- B -- y, followed by P_yx, then x -- A.

This curve is simple: the two contact spokes B--y,A--x and the boundary subarc A--a--B are actual disjoint edges except at their designated endpoints; the simple P_xy avoids the boundary coordinates and old vertices, and cannot cross those edges or repeat its endpoints. Choose the side D of the curve which is exterior to H adjacent to a (the other side contains the remaining hexagon boundary c,C,b and the interior of H). The actual C edge a--U is not either H boundary contact at a. It cannot lie in the open face H of Q. It therefore starts toward D and cannot cross the Jordan curve; U is in D. Here U is not any vertex of that curve because it is a distinct old site not among A,B.

On the other hand, R_c is entirely on the opposite side of this Jordan curve. Indeed R_c is connected and contains the c coordinate, whose actual c pole is strictly on that opposite side. It cannot visit the a coordinate, by disjointness from R_a. It is coordinate-disjoint from P_xy: each of its defining signed conflict routes has endpoint c-negative (because the group's forced sign is c-positive); an intersection with the x--y path would, by the usual signed concatenation or reverse-complementation, give an incompatibility between c-negative and either x-negative or y-negative. Both pairs are feasible. No such R_c route passes through any old vertex or crosses any actual old contact edge. Therefore R_c misses the entire delimiting Jordan curve. Its connectedness confines it to the c side.

By the forcing-region theorem, U in G_c has a direct contact to some actual forced-negative pole of R_c. This would connect an old vertex strictly inside D to a physical pole strictly outside it by an actual contact wire, crossing the Jordan curve. Impossible. This contradicts the chosen pure-C quadrangle. The same argument for the candidate c,x angle uses the y--z or z--x conflict route as appropriate to separate the opposite adjacent sector; more explicitly use P_xz and boundary arc A--c--C, and R_a on the other side. Rotating labels proves the claim for B and C.

This proof requires no assumption about how the three different conflict routes intersect each other. One actual route is enough for the separating disk. It uses signed forcing regions, not an unsigned contact-graph realization.

## 2. A hypothetical K18 has no all-C hexagon at all

The general 13/5 face bound and exact Euler identity give

    n=3t−4−D−X−b,       n<=2t+(3/2)X.

For t=8,n=18 this forces D+X+b=2 and integer X>=2, hence D=b=0,X=2. The drawing Q is connected, each of the r=18−m remaining old vertices has degree three, and all face-length excess sums to four. Write the joint weight of a face F as

    w_F = S_F + O_F − 2 M_F = ell_F − O_F − 3 M_F,

where O counts old corners and S/M the suppressed and matching sides. Globally

    sum_F w_F = 2m+3r−4t = 2n+r−4t.

Every quadrangle has weight zero except a pure-C quadrangle, whose weight is two (its two old corners). For each degree-three remaining old the general pure-C corner theorem permits at most one such corner. If there were even a single all-C hexagon, Section 1 shows its three distinct olds have zero pure-C corners altogether. Thus the sum of all quadrangle weights is at most r−3. Consequently the sum of long-face weights must be at least

    2n+r−4t−(r−3) = 2n−4t+3 = 7.

By the arbitrary-signed small-face bounds of b5-pure-twenty-eight-elevenths (Sections 1 through 4), for each long face of length five through eight the weight is at most its excess ell−4, with the sole exception of an all-C hexagon whose weight is three (one more than its excess of two). Since total excess is four, there can be at most two all-C hexagons, and the sum of long-face weights is at most 4+2=6. Contradiction. Therefore a hypothetical K18 has no all-C hexagon.

## 3. Reduce to the two exhaustively certified cases

For clarity we derive the remaining face-count conditions without using the prior longer hexagon exclusions.

The necessary support-count bounds m>=8 and m<=10 were proved in b5-t8-lowmatching-sieve, Section 1, using the triangle-free Q quadrangle capacities and small-face S/M excess bound. In particular m=7 would force four pentagons with no S sides, whose total weight cannot supply the required long-face weight; m<=6 already fails the quadrangle count. The long faces have total excess four, and S−M difference at most four across them (the length-five, six, seven, eight individual bounds are respectively 1,2,3,2); quadrangles have zero S−M difference. Thus 2m−16<=4.

If m=9, r=9. Without any all-C hexagon, the sum of long-face weights is at most four. But at most floor(9/2)=4 pure-C quadrangles occur, so their total weight is at most eight, whereas the total weight 2m+3r−4t=13 requires long-face weight at least five. Contradiction. This is a shorter general m=9 exclusion than the prior detailed sector cases.

If m=8, r=10, there are F=22 faces. Let L be the number of long faces (at most four), a,b_1,c_0 the counts of the three quadrangle types, and x the total S sides on long faces. Because m=t=8 and each quadrangle has equal S and M side counts, the long M side count is also x. Thus

    b_1+2c_0=16−x,     a+b_1+c_0=22−L,
    a=6−L+x+c_0 <=5,     x+c_0<=L−1.

The total global weight is 14, and the quadrangles contribute exactly 2a. Hence the exact long-face weight (retaining the c_0 term) is

    w_long=14−2a=2+2L−2x−2c_0.

Since no all-C hexagon can occur, w_long<=4, so x+c_0>=L−1. We get equality x+c_0=L−1 and a=5, w_long=4. Every long face attains individually its excess-length bound. Also x<=L−1, which suffices for all the following contradictions (no assumption c_0=0 is needed until L=1):

* L=4: all four faces are pentagons of weight one. Each has one old corner, one M side, two S sides (w=5−O−3M=1, O<=2 and no bridges). This needs four long M sides, but x<=3.
* L=3: lengths five, five, six. Each pentagon must have weight one and uses two S sides, already four long S sides, but x<=2.
* L=2: lengths five, seven or six, six. If a pentagon occurs, its two S sides exceed x<=1. Otherwise each six-face has weight two: w=6−O−3M=2, O<=3, gives O=1,M=1,S=3, already exceeding x<=1.
* L=1: x+c_0=0. Therefore x=c_0=0 and the single long face is a length-eight face with no M or S side (an all-C octagon). This is the exact profile of b5-t8-all-C-octagon: a=5,b_1=16,c_0=0.

The last case m=8 is excluded by that standalone finite certificate: all 130 support types, exact possible physical matching-pair placements, signed trace branches, type-one side allocations and pure-C five-partner-block corner realizations checked, with zero survivors/inconclusive.

Finally m=10 is excluded by b5-t8-lowmatching-sieve: among 975 initial total support banks, all 574 m=10 types were eliminated (48 by the coarse packing bound, the remaining 526 by the exact signed support/mate search), zero inconclusive. That proof uses the independently proved no-F-K4, square-side matching exclusion and other physical necessary support constraints.

These exhaust m. Hence K18 cannot occur. The older general bound c(8)<=18 follows from 13/5 and normalization, and the known constructive K16 provides c(8)>=16. Thus 16<=c(8)<=17 as claimed.

## Verification and limitations

This final reduction consists of a new direct Jordan/forcing-region obstruction and elementary exact face counts. Its only finite dependencies are the two frozen standalone complete certificates named above, with independent exact replay and recorded search limits; there is no new enumeration in the final step. In particular no inference is made that either of their finite banks characterizes all real signed networks. They check necessary conditions and exhaust their respective impossible subcases. The theorem does not determine c(8) exactly, or imply a general result for larger budgets.
