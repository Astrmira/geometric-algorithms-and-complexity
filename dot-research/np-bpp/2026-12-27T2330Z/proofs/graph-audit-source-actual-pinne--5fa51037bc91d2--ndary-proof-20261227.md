# Single-branch Steiner mask bank can retain actual 3DM choice: three-arm pinned region

## 1. Source promise and scope

Let an actual 3-dimensional matching source have three disjoint parts A,B,C of equal positive size k, with a given list of distinct actual proper triples, each containing one member of each part. Let m be the triple count. Every source vertex occurs in one to three triples (an isolated vertex could be rejected separately). A selected set of triples is represented by bits v_e, one actual material per source triple. It is a perfect 3-dimensional matching iff each source vertex has exactly one selected incident triple.

The construction below is an actual connected positive exact-one REGION with degree-one BOUNDARY materials pinned to stated constants and all private material degrees at most three. It is not a full square regular cubic native inventory. No external NP-hardness statement is needed: the region exactly represents the given bounded-occurrence source. It shows a structural method boundary for the overlapping Steiner mask bank even though every mask has the same retained branching material, and it does not assert a solver lower bound.

## 2. Actual per-vertex tree group gadgets

For every source vertex x, create a separate private row-tree group. Let its incident triple materials (already globally named v_e) be v_1,...,v_d for d=1,2,3. The group has one connector material g_x and fresh degree-one pinned-zero labels as indicated; interior lower-case indexed labels are fresh private degree-two edge materials. All repeated zero symbols below mean DIFFERENT actual material IDs pinned to zero, not one high-degree shared constant.

Degree 1 group: one row (v_1,g_x,z_0).

Degree 2 group: three actual rows forming a path,

    (v_1,p,g_x),
    (p,q,z_0),
    (v_2,q,z'_0).

The two end rows are positive-shore and the middle negative-shore in the row-tree bipartition.

Degree 3 group: five actual rows forming a path,

    (v_2,u,g_x),
    (p,u,z_0),
    (v_1,p,q),
    (q,s,z'_0),
    (v_3,s,z''_0).

The first, third and fifth are positive-shore; second and fourth negative-shore. Every source triple material has exactly one occurrence in this group, every private edge material exactly two, and every row contains at most ONE source triple material (or high branch label later). All rows have proper distinct material IDs.

For all three group types, summing the positive exact row equations minus the negative ones cancels every internal edge bit and yields exactly

    sum_{i=1}^d v_i + g_x = 1.

With g_x=0, the actual Boolean group has an exact extension iff exactly one of its v_i is one. To verify sufficiency explicitly: degree one is immediate; degree two with v_1+v_2=1 uses p=1−v_1, q=v_1; degree three with v_1+v_2+v_3=1 uses u=1−v_2, p=v_2, s=1−v_3, q=v_3. All these private bits are Boolean and satisfy every group row. The equality also completely characterizes the mod-two extension given all boundary values and g_x, by solving successively along the path.

## 3. Three connector arms with one shared retained branch

Introduce a single private material r. In each of the three source parts p, enumerate its k source vertices x_1,...,x_k and construct a separate row path with 2k+1 actual rows. Consecutive rows are joined by fresh degree-two private edge materials. Call the odd-index rows positive and even-index negative.

- The first positive endpoint row has labels (r, fresh pin-one boundary, first chain edge).
- Each of the remaining k positive rows contains one different group connector g_(x_j), together with its two incident chain edges if interior; the final positive endpoint has its one chain edge, its group connector g_(x_k), and a fresh pin-zero boundary.
- Every negative row has its two incident chain edges and one fresh pin-zero boundary.

All pinned leaves are separate original degree-one material IDs. Use the SAME r in the first row of each of the three arms, and no other row. Its actual degree is three. Connect each g_x to the one designated occurrence in its vertex group from §2. Thus every g_x has degree two, as do all private chain/group edges. Every source triple label v_e appears once in each of the three parts (in its three incident vertex groups), so degree exactly three. All remaining materials are degree-one pinned leaves. No original row contains more than one degree-three material (r or a v_e). The actual rows are proper and distinct, and the full incidence is connected (the three connector arms meet at r, every group is attached, and source triple labels attach their three group rows).

The signed arm identity sums the k+1 positive rows minus k negative rows; its RHS is 1. Every chain edge cancels. Boundary pins contribute exactly one at the first positive row and zero elsewhere. Therefore

    r + sum_{x in part p} g_x = 0.

For actual Boolean exact words this forces r=0 and every connector g_x=0 for all parts. Conversely with these bits zero, the connector chain has a unique alternating Boolean exact backfill: its first chain edge is zero, the next one, and so on, ending with the incoming chain edge one at the last row (which has group g=0 and pin0). Thus the independent groups exactly impose one selected incident triple per source vertex. Any perfect source matching extends to an exact original region word under the specified pins, and any such exact word decodes to a perfect source matching using its actual v_e values.

Before stretching the number of actual rows/materials is O(k+m); each vertex group has at most five rows, each connector path length 2k+1, and degrees are bounded. No private leaf is hidden: all degree-one labels are the stated boundary pins. Their values are required in this theorem, and are NOT enforced by unconstrained original rows alone.

## 4. The entire pinned odd chart and actual same-branch mask bank

Take D={all source triple materials v_e}. Delete these degree-three material vertices, retaining all rows and the pinned boundary leaves. The remaining actual incidence graph is ONE tree: each part connector is a path, each vertex group a path attached by its one connector edge, all three arms joined only through the retained material r, and all other removed-source ports terminate at their original row vertices. Thus D is an explicitly verified private material-feedback set, not necessarily minimal. In the retained tree, r is the only degree-three MATERIAL vertex (row vertices may branch); every other retained private material has degree two.

For a fixed triple label v_e, its three actual incident row terminals lie one in each arm. Their unique Steiner subtree in the retained tree necessarily contains r, with exactly one path along each arm from r to the terminal. The terminal rows are leaves of that subtree; every other touched row has two path edges within it; every included private degree-two material has both original incidences within it; and r has all three original incidences within it. No boundary leaf belongs to the subtree. Thus the mechanical raw structural check of the preceding Steiner-mask theorem passes for every v_e. The resulting physical mask contains v_e, r and those private degree-two path materials. Re-add v_e to the three terminal rows: every touched original row has exactly two mask bits. Therefore these are true odd-chart masks, their restrictions to D are the distinct unit vectors, and every mask has the SAME retained branch material r. Their Steiner subtrees pairwise intersect at r, so an actual vertex-disjoint batch can contain at most one of them. This does not mean a sequence of single batches cannot make many moves.

The full pinned odd chart is exactly an affine space on the m triple bits. Indeed over F2 every group parity identity gives its unique connector bit g_x=1+sum_{incident e}v_e; this has a unique private path parity backfill. Within any part, summing these connectors yields k+sum_all triples v_e, because each triple has one vertex in the part, so every connector arm parity condition is consistent with the same bit

    r = k + sum_e v_e   (mod 2).

Given this r and every g_x, the connector row path has a unique parity backfill, solving from its first row with endpoint pins. Thus every binary triple assignment extends to exactly one original binary word that satisfies all row parities with the stated pins. There are no other free bits (all private path values were uniquely determined). Its affine tangent rank is exactly m, and the m raw Steiner masks form a basis of that entire actual pinned homogeneous direction space by their D-unit restrictions.

Consequently exact-one search over arbitrary overlapping XOR combinations of these particular masks is exactly the original source perfect-matching choice. One retained branching material, a true feedback forest, and even a complete mechanically acquired unit-coordinate mask bank do not by themselves remove that nonlinear global source choice. In the pinned region there is no assumption that the all-ones physical word respects the boundary pins; all odd-chart statements here use the genuine pinned affine chart just proved.

## 5. Robust pinned row-count transfer and growing-girth stretch

For any actual binary physical word respecting ALL stated boundary pins, let U be its total absolute count excess sum over original region rows of |row count−1|. For each vertex group, the exact signed incidence cancellation without presuming row correctness gives

    |sum_incident triples v_e −1| <= U_group + g_x,

since the signed row residual is sum_incident v_e + g_x−1 and g_x≥0. For each connector arm the signed residual is r+sum_{x in part} g_x, hence its nonnegative sum of g_x values is at most U_connector. Adding over all groups and arms, whose actual row ownership sets are disjoint, shows the true source absolute incidence-count defect satisfies

    sum over source vertices x of |sum_{e incident x} v_e−1| <= U.

This is an all-binary-word lower transfer UNDER the actual boundary pins. If a source has a positive defect gap, the un-stretched region retains a constant-factor gap relative to this linear region size under those pins. No gap relative to unconstrained boundary assignments or ordinary full-native legal parity is asserted.

One may stretch the true region to growing girth while preserving its pinned exact/odd response. Replace EACH degree-two private material joining two old original rows by a new complementary path of L extra actual rows, where L is positive and even, and L+1 successive edge materials t_0,...,t_L: t_0 in the first old endpoint row, t_L in the second, and fresh rows (t_i,t_(i+1),fresh_zero_pin_i) for i=0,...,L−1. Each internal row exactness enforces successive complementary bits, so t_0=t_L because L is even. This holds for ordinary Boolean exactness and over F2 parity under pinned zero. Every original endpoint material value therefore has a unique actual chain backfill; all auxiliary edge materials degree two, all auxiliary pins degree one. Distinct old edge replacements use disjoint fresh labels. All rows remain proper distinct, and original high labels v_e,r keep degree three.

Deleting D still yields one retained tree, just with each private edge subdivided. Every T_v path is stretched accordingly; the unique same-branch mask topology and true parity rank/response basis remain valid. The signed group/connector identities continue to hold for arbitrary defective expanded words under the pins: extend the alternating signed sum through each stretch internal to that group or connector, with alternating signs, so new internal edge terms cancel and the even number of new row RHS terms has sum zero. For a connector-to-group edge stretch, assign its entire new row chain to the connector ownership set. Start with sign negative relative to the positive connector endpoint, alternate through L even rows, ending sign positive; the final edge into the group has coefficient +1 in the connector signed sum, so take its actual group-end value as g_x in BOTH identities. The group endpoint row still contributes this same g_x with positive sign. All new pins zero. Thus groups and connector augmented row ownership remain disjoint, their displayed identities hold with actual group-end material bits, and the same source defect ≤ U transfer is valid.

Every incidence cycle in the stretched region must traverse at least one full stretched private-edge chain: the original high materials v_e,r have no row containing two of them, so the graph after removing all private degree-two edge chains is acyclic (a union of stars and leaves); each new intermediate row has only its two path incidences plus a leaf pin and cannot offer a cycle an exit in the middle of the chain. A full chain between old row vertices has 2(L+1) incidence edges. Therefore actual incidence girth is at least 2(L+1). Choosing L even of order log(k+m) makes the lower bound logarithmic in the expanded region size O((k+m)L). This is a REGION with pinned degree-one leaves and degree-two internals, not a full regular native high-girth graph. The stretch enlarges the size by L, so the displayed constant-factor un-stretched relative source gap becomes at best an inverse-log relative lower from this proof; no fixed positive relative stretched gap is claimed.

All source representation, odd-chart, physical mask and robust signed-count statements rely only on the explicitly given actual rows and actually pinned boundary constants. No hidden target, randomized construction, external complexity result, general NP inclusion, source hardness theorem, or solver lower bound. No raw stock rerun.
