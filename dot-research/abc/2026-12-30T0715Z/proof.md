# The remaining m=7 K17 profiles are impossible

## Result

After the earlier maximum-m<=9 and subsequent m9 exclusion, and the local D0 face exclusions, the possible m=7 profiles are one D1,X2 profile and six D0,X3 profiles (the filter of b5-t8-k17-face-profiles). Here all seven are excluded. Thus, conditional only on the already established previous profile reductions, a hypothetical general signed eight-pair K17 must have **maximum suppressed count m=8**. This does not resolve those m8 profiles.

## 1. Remove D1 and the four D0 all-C octagon profiles

The sole remaining m7,D1 profile has an all-C hexagon H plus two O2,M1,S0 pentagons of weight zero, pure-C deficit one, five pure-C quadrangles and fourteen type-one quadrangles. The unique degree-four old must touch H (saturated all-degree-three H loses three pure-C corners). The local proof of b5-t8-k17-m9-degree4-hexagon-reduction Section 4 applies unchanged: any feasible new missing-pole contact splitting H would leave long faces of total weight zero, impossible since the exact K17 long-face weight is 2+δ+2c≥2. The subsequent missing-contact/comparison-triangle obstruction depends only on the unique degree-four old, the two degree-three neighbors, maximum m ensuring a deletion to degree two is impossible, the absence of singleton-fiber old words, and the deficit one. It does not use m9 or the length shape of the other zero-weight face(s). Thus exactly the same local argument gives two missing pure-C corners, contradiction. In applying it at a nonminimal-D graph resulting from a pure addition below, note that this direct high-degree Section 4 does not use minimum D and the new degree-four old actually lies on the surviving H.

For m7,D0 the six remaining profiles are:
* (a,q,c,δ)=(5,13,0,0), long O1,M2,S1; O2,M1,S0; all-C octagon;
* (4,14,0,2), long two O2,M1,S0; all-C octagon;
* (5,12,1,0), long two O2,M1,S0; all-C octagon;
* (5,14,0,0), long O4,M1,S0 plus O2,M1,S0;
* (5,14,0,0), long O2,M2,S0 plus all-C octagon;
* (5,14,0,0), long two O3,M1,S0.

In the four profiles containing an all-C octagon, any compatible new missing-pole contact would split it into a pure-C quadrangle and an all-C hexagon, increasing D by one and decreasing pure-C deficit by one. The three deficit-zero cases therefore cannot allow such addition. In the deficit-two case the addition would produce exactly the just-excluded m7,D1 profile (H and two zero-weight pentagons, δ1), with its unique degree-four old on H. Thus it too allows no such addition. Maximum m and D0 give contact-irredundancy of every old. The saturated all-C-octagon theorem (b5-all-C-octagon-saturation) forces four distinct degree-three old corners with zero pure-C corners; all these deficits are at most two, contradiction.

The only two numerical profiles left at m7,D0 have deficit zero and respectively an O4,M1,S0 nine-face or two O3,M1,S0 seven-faces. We prove no such face can exist at zero deficit.

## 2. Simplicity of the seven- and nine-faces

These types have respective lengths seven and nine; no S sides. A repeated boundary edge is a bridge splitting the facial walk into two nonempty closed subwalks each length>=4 (no immediate reversal at a hidden pole retaining its matching edge or a degree-three old; simple triangle-free Q). Both lengths are <10, so there is no repeated edge. If a vertex repeats, the seven-face is immediately impossible. In the nine-face the split is into edge-distinct 4+5 closed walks, necessarily simple cycles (a repeated vertex within either would require two closed edge-distinct subwalks of length at least four). A repeated old would require four distinct incident C edges, impossible. A repeated hidden pole h gives two simple cycle lobes sharing only h (if they shared k>=2 vertices, the union has k+2 faces, one containing all nine original facial darts and at least three others of length>=4, contradicting total darts). The four-cycle lobe is all-C: with no S, a cycle using a matching side cannot be a four-cycle (remaining C-side count even, two M would be consecutive absent two distinct old corners, impossible at matching degree one). Thus both old words in that pure-C lobe directly require h-negative and the other boundary hidden pole a-negative.

Choose the separating Jordan curve through h and otherwise inside the common long face, following the first lobe boundary on the face side (same actual repeated-boundary contour as b5-all-C-octagon-saturation). Condition on h-negative and delete its pair and every other globally fixed coordinate. Any possible cross comparator is in the common face and its endpoint in the all-C lobe must be a after h is removed. Choose an old witness from that lobe assigning a-negative; choose any old witness from the other lobe in the same h-negative fiber (at h at least one incident side is a C contact). Combine their sides, satisfying all internal comparisons and every cross comparison through a-negative, contrary to mutual disjointness. Thus both face types are simple actual cycles.

## 3. Exact local zero-deficit saturation check

An addition from a boundary old to the other boundary contact of a neighbor across a zero-S/M-free gap would cut off a pure-C quadrangle. It increases D by one and adds two pure-C old corners, making the total zero deficit negative. Thus all such candidate additions are either physically blocked by interior comparator chords, incompatible with the old word, or duplicates of its third actual requirement.

Use the independently replayed F,E,K,T,I,D exact occurrence constraints from b5-exact-interior-entry-face-exclusions and b5-four-old-single-run-saturation, including actual matching propagation, comparison redundancy, pure-add saturation, the semantic-opposite comparator cycle separator (applicable to K17), and the two-end first-interior rule. There is one M side and all other gaps are empty, so up to rotation the only two patterns are M|empty|empty and M|empty|empty|empty. Both necessary relaxations admit a Boolean model, but forced consequences are obtained by adding one negated-consequence clause and exactly exhausting each small tree.

For three olds write the actual face as

    A -- p -- q -- B -- u -- C -- v -- A,

M=p--q. Its saturated necessary system forces I(u,v), whole-word missing compatibility between A and u-negative and B and v-negative, and compatibility of C's full word with both p-negative,q-negative. Each of the five complementary query checks is unsatisfiable (branch counts 7,1,1,1,1).

For four olds write

    A -- p -- q -- B -- u -- C -- w -- D -- v -- A,

M=p--q. Its saturated necessary system forces I(u,w), compatibility of B with w-negative and v-negative, compatibility of D with u-negative, and of C with v-negative. Each of these five complementary queries is unsatisfiable (branch counts 35,3,3,3,3). The companion standalone script generates the base local clauses, both first-entry constraints, and all ten negated-consequence queries, with no limit reached. All these clauses are necessary for the actual simple face; hidden coordinate identities beyond the given matched pair can only add constraints omitted by the test.

## 4. Pure-C corner impossibility at the middle old

For the three-old face, let x be C's third contact. Its own direct boundary negatives are u,v. Because A's whole word is compatible with u-negative and directly requires v-negative, disjointness of A,C implies a conflict between x-negative and some directly required y-negative of A. Both are compatible with u,v and p-negative (C compatible with p, A directly requires p). Thus their simple actual conflict route avoids the paid coordinates of u,v,p (and q as its mate), all boundary coordinates, and is entirely exterior. Likewise with B's word, using q-negative instead of p-negative. For a pure-C partner U across C's (v,x) corner, pair consistency says U forces u-positive. The exterior Jordan curve C--v--A--y--P_yx--x--C cuts off sector v containing U by its actual v--U contact. The connected u-positive forcing region lies on the other side: it contains u, misses v's coordinate because the actual comparator u--v forbids joint positivity and their negatives are jointly feasible in C, and misses P_xy because u-negative is compatible with both endpoints. It avoids actual contact interiors. U cannot contact its required forcing-region pole. The (u,x) corner uses neighbor B and the v-positive region in the same manner. Thus C has zero pure-C corners, contradicting total deficit zero.

For the four-old face let x be C's third contact; C's own boundary negatives are u,w. Because B's full word contains u and is compatible with w-negative, its disjointness with C implies some required literal y of B conflicts with x-negative. Both x and y are compatible with u,w and v-negative by the five forced compatibility conditions (and their direct requirements). Their conflict route therefore avoids u,w,v coordinates. The only possible remaining boundary coordinate is the matched p,q pair, whose poles admit no effective actual comparator (tautology); hence no comparator in the open face can be traversed, and the route is entirely exterior. This reasoning also covers y=q or an extra literal physically at some allowed boundary pole. Similarly for D, whose full word contains w,v and is compatible with u-negative, while C compatible with v-negative. Any conflicting y of D and x also give an exterior route avoiding u,w,v. Use the shared-u arc C--u--B or shared-w arc C--w--D with the chosen direct neighbor contact and these exterior routes to make the same physical Jordan separation as above. The actual I(u,w) separates the two required forcing regions: a pure-C partner across (u,x) would force w-positive and lie in the u-cut-off sector; across (w,x) it would force u-positive and lie in the w-cut-off sector. In either case the opposite forcing region avoids the shared-pole coordinate by the incompatible positive pair and jointly compatible negatives, and avoids the conflict path by endpoint negative compatibility. Thus both pure-C corners are impossible, while the (u,w) corner is already in the long face. Again C has zero pure-C corners, contradiction at zero deficit.

This eliminates the two last m7,D0 profiles. Together with Section 1 it excludes the entire maximum-m=7 case. Coupled with the separate m9 and higher exclusions, the hypothetical normalized general eight-pair K17 now has maximum m exactly eight. All assertions remain within actual geometric signed plane reachability, and the remaining m8 cases are open here.

