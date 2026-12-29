# Original minimum-D m8,D1 sole O3,M1,S1 profile is impossible

## Result

The last original D1 profile, index24 (one long length-eight face O=3,M=1,S=1, δ=0, five pure-C and fifteen type-one quadrangles), is impossible. Together with the separate other D1 and D2 exclusions, a hypothetical normalized extremal eight-pair K17 with maximum m=8 must have original minimum D=0.

We also establish that an augmented D1 zero-deficit profile of this geometric type is impossible **if its unique degree-four old is the middle old of the surviving MS gap shape**, without assuming any high contact irredundancy in that middle-old case. For an augmented drawing where the high old is at an endpoint of the MS gap, the proof below still uses high direct boundary irredundancy and is not claimed unconditionally.

## 1. Simple actual eight-cycle

The face length is eight. Repetition of an edge is impossible: the repeated edge would be a bridge, splitting the boundary minus its two darts into two closed nonempty subwalks each length at least four (simple triangle-free graph, degree-three or higher olds and hidden matching edges forbid immediate reversal), exceeding six. Any repeated vertex would split it into two simple four-cycles, meeting just at that vertex (a second common vertex gives the previous Euler/dart contradiction). Since M and S counts are one each, one cycle is pure-C and the other type-one. If the repeated vertex is hidden h, condition on h-negative and use the Jordan contour through h otherwise inside the long face separating its two lobes. The pure-C lobe has an old witness setting its only other hidden pole negative; choose also an old witness from the type-one lobe with h-negative (there is a directly incident old/S word at h). Every surviving cross comparator has its pure-C endpoint negative, so sidewise splice witnesses both olds, contradiction.

If a repeated vertex is an old, it would have to be the unique degree-four old and both four-cycles would meet at that old (degree three cannot use four distinct C edges). Take a separating contour through this old, otherwise lying in the common face, with one four-lobe on each side. No paid pair crosses the contour (the shared vertex is old and no matching edges cross the open face). Choose the other old of the pure-C lobe, assigning both its hidden poles negative. Choose the S word of the type-one lobe. Every original cross comparison must lie in the common face and has a pure-C side endpoint among the two boundary hidden poles, both negative. The two chosen witnesses sidewise combine to satisfy both these old words and every comparison, contradiction. Thus all boundary vertices are distinct.

## 2. Exhaustive local mixed-degree shape and compatibility consequences

In the original minimum-D1 realization, every direct old boundary contact of this simple sole long face is irredundant. At degree three this follows from maximum m; at the degree-four old a redundant deletion leaves degree three, lowers D and merges the long face with a quadrangle into a longer face without creating any all-C hexagon, so retains saturation vacuously and contradicts minimum D.

Any compatible new contact cutting off a pure-C quadrangle across a zero gap is impossible at δ0, since the addition increases D by one and adds two pure-C old corner incidences, giving negative deficit. Thus pure-add saturation holds.

There are only two gap shapes with three old corners, one M and one S: M|empty|S and MS|empty|empty, up to rotation/reversal. Use the exact F,E,K,T,I,D and two-end first-interior clauses with the high-aware word rules from b5-one-degree4-all-C-octagon-saturation (two possible extra duplicate contacts at high old, exact three-contact full word rules only for low; at the high old a full word is known only if both extra duplicate contacts known). Matching propagation and boundary-contact irredundancy are included for the original minimum-D test. The previously proved semantic-opposite comparator budget separator is also applicable to K17. The companion script exhausts both shapes at each of the three possible positions of the high old.

In every high placement, M|empty|S is unsatisfiable. MS|empty|empty retains necessary Boolean models; write its actual boundary

    A -- p -- q -- b -- B -- u -- C -- v -- A,

M=p--q, S=q--b, with old boundary requirements (v,p),(b,u),(u,v). In each high placement the following six opposite queries have unsatisfiable branching trees of one node:
    K(b,A), K(u,A), K(p,B), K(v,B), K(p,C), K(b,C).
Together with each old's own boundary requirements, this forces compatibility of every whole word A,B,C with all four p,b,u,v-negative requirements. No assertion is made about compatibility with q-negative (p,q are opposite).

For the separate weak test where C is the degree-four old and its boundary contacts may be redundant, omit all high redundancy clauses (including matched-endpoint ones). The same six complementary queries are unsatisfiable. Thus the all-word compatibility with p,b,u,v also holds in that augmented case.

## 3. The physical sector rules around C

Regardless of whether C is low or high in the preceding exact compatibility pattern, compare its word with neighbor B across u. Since B's whole word is compatible with both C's direct boundary negatives u,v, disjointness forces some required negative x of C other than u,v incompatible with some direct required negative y of B. Both x and y are compatible with every boundary negative p,b,u,v. Therefore a simple actual signed conflict route P_xy avoids all boundary paid coordinates, including q's coordinate (p's mate). Neither endpoint may be another boundary pole: a negative at any of p,b,u,v compatible with the other whole word cannot be in the incompatible pair; q-negative in either B or C would be incompatible with its own p-negative compatibility. Thus the actual x/y contact spokes are exterior. The route cannot enter the open face (no interior comparator endpoint can be visited), and appending its old-contact edges makes the simple Jordan curve C--u--B--y--P_yx--x--C cutting off the u exterior sector. The same construction at shared pole v with neighbor A uses another incompatible-extra pair, giving the v exterior sector.

By the unconditional particular-route sector lemma b5-exterior-sector-direct-route-strengthening, a distinct exterior old directly contacting u cannot force v-positive, and one directly contacting v cannot force u-positive. The other two actual boundary olds A,B themselves are whole-word compatible with u/v negatives, so cannot force the prohibited positives either. These sector conclusions do not require any comparator between u,v or any contact irredundancy: a forced-sign partner's chosen actual conflict route avoids the shared pole by endpoint compatibility and is disjoint from the separator's extra-conflict path by signed intersection.

If C has degree three, for either extra-plus-boundary pure corner its partner would have to force the opposite boundary positive by disjointness and pair consistency. This is impossible by the two sector rules, so C loses its pure-C capacity, contradicting δ0. This excludes both high-at-A and high-at-B positions in the original minimum-D1.

If C has degree four, it must attain two pure-C corners because δ0, and each of its other three corners lies on a quadrangle (the face considered is the sole long face). The generalized degree-four three-quad obstruction, proved in b5-exterior-sector-direct-route-strengthening, requires only the two sector rules just established, not an all-C hexagon: the boundary-extra pure partners must force the other extra positive, and the extra-extra pure partner forces one boundary positive. The type-one-square/alternating-pure-rectangles contradiction then applies with no high irredundancy assumption. Thus two pure-C corners impossible. This also excludes the weak middle-degree-four augmented case.

All three positions of the unique high old are therefore excluded in the original minimum-D1. Combined with the separate original D2 and other D1 exclusions, and the earlier m7/m9/higher exclusions, only maximum-m=8,D=0 profiles remain. The possible nonminimum-D endpoint-high augmentation is not included without its missing compatibility conditions.
