# Exact simultaneous endpoint support in a complete critical-arc fiber is two monotone staircases plus a terminal predicate

This is a full-fiber reduction for the already proved three-role endpoint support count, not a solution of the final root-count inequality.

## 1. Exact elimination from the physical compatibility bounds

Use actual scores (a,c,d) with a+c+d=0 and any strictly ordered per-stage stock. Fix a compatible pair e1=(C,d1), e2=(D,A), where the symbols are their respective actual input/output scores and d1<=D. Their canonical role0 rectangle is

    R0={x: a_x>=a0=max(A,−C−D), c_x<=c0=min(C,−A−d1)}.

The entire compatible third-arc fiber consists of ALL original positive e0=(a,c) with a>=a0 and c<=c0, exactly the critical matrix of the restricted actual stock R0. Each unit arc mass is counted once (arbitrary real positive masses work by summation).

Fix any root subset X and the convention IN or OUT for each role. Let v1,v2 be the specified actual endpoint roots of the two fixed arcs. Let <=F_r denote input increasing and output decreasing domination.

For e0 with coordinates a,c, the role1 and role2 canonical rectangles have bounds respectively

    role1: c_cut>=max(c,−D−a),   d_cut<=min(D,−A−c);
    role2: d_cut>=max(d1,−C−a),  a_cut<=min(a,−d1−c).

These follow directly from the two-other-arc canonical formulas; no independent cut assignments are being presumed.

A root x∈X is in the role1 endpoint-restricted set H1(e0) iff x<=F1 v1 and its actual scores satisfy that role1 rectangle's two inequalities. Expanding the max/min yields

    x<=F1 v1,  d_x<=D,  a>=−D−c_x,  c<=min(c_x,−A−d_x).

Similarly the exact role2 predicate is

    x<=F2 v2,  d_x>=d1,  a>=max(a_x,−C−d_x),  c<=−d1−a_x.

All inequalities are inclusive, including exact mixed zero-score boundaries.

Define the fixed candidate sets

    X1={x∈X:x<=F1 v1, d_x<=D},
    X2={x∈X:x<=F2 v2, d_x>=d1}.

Then H1(e0) meets X iff its virtual corner (a,c) belongs to the geometric upset

    W1=union_(x∈X1) { a>=−D−c_x, c<=min(c_x,−A−d_x) },

and H2(e0) meets X iff (a,c) belongs to

    W2=union_(x∈X2) { a>=max(a_x,−C−d_x), c<=−d1−a_x }.

Each is a finite monotone staircase union of F0 upper rectangles in the continuous corner plane. Their intersection W=R0∩W1∩W2 is again such a staircase upset. The notation R0 in this intersection means the same continuous rectangular coordinate region, intersecting actual roots separately when chain rank is evaluated.

For role0 itself, let v0(e0) be its specified actual endpoint. Since its canonical rectangle is fixed, H0 meets X iff

    exists x∈X∩R0 with a_x<=a_(v0), c_x>=c_(v0).

This is purely a terminal predicate. Therefore the EXACT simultaneous three-role endpoint conjunction count inside the entire fixed pair fiber is

    Σ_(original positive e0 with corner in W,
         actual specified endpoint dominating some X∩R0 root) M0(e0).

With fixed pair masses M1,M2 multiply this by M1(e1) M2(e2) for its contribution to the full weighted conjunction count. This formula is for actual canonical endpoint conjunction, not the possibly smaller simultaneous-common-cut event count. It uses the complete original arc fiber, rather than an arbitrary selected subfamily of slots.

## 2. Linear sweep evaluation after stage orders

For each candidate x in Xi define its rectangle lower input threshold s_i(x) and upper output threshold t_i(x) as above. The staircase upper functions are

    f_i(a)=max_(x∈Xi with s_i(x)<=a) t_i(x),

with maximum of an empty set minus infinity. Thus e0 corner belongs to W1∩W2 precisely when c<=min(f_1(a), f_2(a)). For the third terminal predicate use

    g(a_v)=max_(x∈X∩R0 with a_x<=a_v) c_x,

and test c_v<=g(a_v). These are explicit prefix maximum queries.

For unit weights, after the global actual stage orders are available, a full fixed-pair fiber can be evaluated in O(n+H) real arithmetic/comparison operations, where H is its number of positive compatible third arcs (including extracting them from an already indexed input-ordered role0 arc list adds O(g0), absorbed by n for unit weights). For f1, the activation threshold −D−c_x is sorted by decreasing c_x, so a prefix sweep suffices. For f2, the max activation threshold is satisfied exactly when both a_x<=a and d_x>=−C−a; sweep input a increasingly and the two preordered candidate lists, recording when both conditions have become true, then update the prefix maximum output threshold. Query these at the third arcs' input scores in increasing order. The g function may be precomputed at every actual root input score by a single input-order sweep. This gives the count by scanning all compatible third arcs; their specified endpoint's g-value is looked up by actual label.

Alternatively sorting the two computed rectangle threshold lists and binary searching the prefix maxima is an exact O(n log n+H log n) implementation for any finite number of arcs. The formula itself also applies to general nonnegative real weights and endpoint masses. No general arbitrary-weight global running time beyond the explicit arc-list method is claimed.

## 3. Two important cases where each staircase collapses to a single rectangle

If X is an ordinary role0 chain, its a and c scores increase while d decreases along that chain. In W1, the input lower threshold −D−c_x decreases along X and the upper threshold min(c_x,−A−d_x) increases. Thus candidate rectangles are nested by expansion, and if X1 is nonempty its union equals the rectangle of the LAST feasible candidate in that chain. In W2, the lower threshold max(a_x,−C−d_x) increases and upper threshold −d1−a_x decreases, so candidate rectangles are nested by contraction and its union equals that of the FIRST feasible candidate in that chain. An empty candidate set gives the empty region.

More strongly if X is any subset of R0, not necessarily a chain, then a_x>=A and c_x<=C for every member. Using −d_x=a_x+c_x, the W1 bounds simplify to

    a>=−D−c_x, c<=c_x;

and W2 to

    a>=a_x, c<=−d1−a_x.

Each family is nested (W1 expands with c_x, W2 expands as a_x decreases), so the unions are single rectangles attained by maximum c in X1 and minimum a in X2 respectively. Hence in either of these cases the entire nonterminal condition W is just one actual-coordinate rectangle, and its original positive arc list is an exact critical restriction of that smaller rectangle. The terminal hit may still have its witness in the full R0, even outside that smaller rectangle.

In particular, if W is a single rectangle, the simultaneous conjunction mass in the fiber is at least the ordinary role0 chain maximum of X∩W: use the one-sided endpoint rank transport in the restricted rectangle W to the maximum X∩W chain. These selected roots' arcs lie in W, and their actual specified endpoints F-dominate them; as X∩W⊂X∩R0, they meet the remaining terminal predicate. This is a scoped full-fiber lower estimate, not a general lower bound for arbitrary staircase W or all X roots.

## 4. Arbitrary staircase corner measure is bounded by actual upset chain rank

A useful comparison for the full-fiber geometric corner measure holds for every finite union U of F0-upper rectangles. Let μ(U) denote total original positive critical arc mass whose virtual corner (input,output) lies in U. Then

    μ(U) <= ℓ(S∩U).

Here ℓ is maximum actual ordinary role0 chain weight. To prove it, discard empty/redundant geometric rectangles and sort the inclusion-maximal remaining rectangles as R_i={a>=s_i,c<=t_i} with s_i and t_i simultaneously strictly increasing (ties can be discarded by containment). Their successive overlap with the previous union is exactly a single rectangle:

    R_i ∩ (union_(j<i)R_j) = R_i ∩ R_(i−1).

This uses the monotone order of both thresholds. All actual sets in question are F0-upsets. The earlier all-loop/critical endpoint work proved that their actual chain-weight rank ℓ is supermodular on the lattice of upsets (by the antichain bipartite exchange argument). Therefore adding R_i to the previous union increases ℓ by at least ℓ(R_i)−ℓ(R_i∩R_(i−1)). Both terms are ordinary rectangular chain maxima and equal their critical corner masses by the exact telescoping identity. Sum the induction and use ordinary inclusion-exclusion of μ to obtain the inequality. This works for arbitrary weights and all boundary equalities.

The argument does NOT give equality on arbitrary staircase unions. Nor may one use endpoint domination in an arbitrary union as if it were an exact rectangular restriction. Nonloop arcs and their virtual corners outside a staircase may cause a genuine discrepancy. The sharp equality/defect payment across full compatible fibers is still open.

For the W in Section 1 this supplies an upper comparison of all nonterminal-filtered third-arc mass with actual ordinary chain weight in W. Together with the exact endpoint prefix predicate and the rectangular lower subcase of Section 3, it gives a concrete complete-fiber target for proving further mixed-role partition/capacity inequalities.

## 5. Exact controls

220 actual stocks (110 unit, 110 positive integer-weighted), 960 roots, 1,197 positive compatible pair fibers, 70,547 nonempty root-subset/fiber cases, all eight convention choices (564,376 cases). The checker compares the complete staircase prefix-max count to the direct canonical predicates for every actual compatible third arc, with 1,199,192 exact arc tests. It verifies collapse to single rectangles in the chain and inside-R cases (455,936 special checks), and independently tests the corner mass versus actual upset chain rank inequality for every resulting staircase (564,376 checks). All assertions pass. The checker uses sorted prefix maxima and binary search for the exact evaluation; the linear sweep variant in Section 2 is the elementary monotone-list optimization described there.
