# A constructive all-weight direct count and EX379 route for nested pair palettes

## Model and exact hypotheses

Fix any strict consistent three-stage rank stock and nonnegative integer role1/role2 widths u_x,v_x. As in the direct fractional chain-cover theorem, let R(S) be the set of positive pair cells (j,k) simultaneously compatible with a nonempty role0 chain S. In particular R_x=R({x}) is the singleton eligibility palette of root x. Let d_x=u_xv_x. This result gives a global integer cover for the following precise geometric class, not for all stocks:

(N) The finite sets R_x are totally ordered by inclusion (equal palettes allowed).
(J) For every pair of distinct role0-comparable roots x,y and every cell in R_x intersect R_y, the two-root role0 chain {x,y} is jointly eligible at that cell.

Both hypotheses are exact decidable properties of the actual chain tables. Condition J is not merely graph adjacency of the root comparability order: it explicitly excludes the shared-cut obstruction. By the proved pair-cell interval/circle graph theorem, J implies every role0 chain whose individual roots are eligible at a cell is jointly eligible there (pairwise intersecting closed cut intervals have a common cut). It suffices in the actual construction to test J only among roots assigned the same rank slot.

## A weighted rectangle bound for the opposing order

Define the NW order x ≺ y if I_0(x)<I_0(y) and I_1(x)>I_1(y). This is a strict partial order, and for every pair of distinct roots either they are comparable in this order (one direction) or they are role0 comparable. Therefore an antichain of this NW order is a genuine role0 chain.

Define the weighted end rank
  h_x = max_{NW chains C ending in x} sum_{y in C} d_y.
If d_x=0 its eventual assignment interval is empty, causing no issue. We claim for every root

  h_x <= |R_x|.                                             (1)

Fix a NW chain C ending at x. Every y in C has I_0(y)<=I_0(x) and I_1(y)>=I_1(x). Thus any role1 chain using only C starts within the permitted stage1 range for the role0 singleton x, and any role2 chain in C ends within the permitted stage0 range.

Order C by increasing stage2. For y in C, define p_y as the maximum weight u of a role1 chain in C ending at y, and q_y as the maximum weight v of a role2 chain in C starting at y. Such chains include y, and their shared stage2 comparison is equality at y, allowed for the different role copies. Together with role0 singleton x they are compatible by the preceding outer bounds. Therefore the integer rectangle

  (p_y-u_y, p_y] × (q_y-v_y, q_y]

of u_y v_y positive pair cells lies in R_x. It may be empty for zero width. The rectangles are pairwise disjoint. Indeed for y before z in stage2, exactly one of I_1(y)<I_1(z) or I_0(y)<I_0(z) holds, since the two outer orders reverse on a NW chain. In the first case y,z are role1 comparable, so p_z>=p_y+u_z and their first rectangle intervals are disjoint. In the second case they are role2 comparable, so q_y>=q_z+v_y and their second intervals are disjoint. All inequalities hold with zero weights as well. Thus |R_x|>=sum_{y in C}d_y. Maximize over C to obtain (1).

This proof needs only actual strict stage orders, not a generic graph list-coloring assertion.

## Constructive direct cover

By N, list all positive pair cells in an order q_1,q_2,... so that every R_x is an initial segment. Such an order exists by sorting membership in the nested palettes (e.g. decreasing number of palettes containing the cell). Assign root x to the d_x distinct cells whose positions in this order are

  h_x-d_x+1, ..., h_x.

All are in R_x by (1). If y ≺ x, then h_x>=h_y+d_x since its maximizing NW chain can extend to x. Their assignment intervals are therefore disjoint. Consequently the roots assigned to any one cell form an antichain of the NW order, hence a role0 chain. They are individually eligible at that cell; J and the common-cut interval Helly argument show the entire chain is jointly admissible. Empty-assigned cells supply the empty chain.

We have constructed an explicit integral pair-cell chain cover: each cell receives one allowed chain, each root occurs exactly d_x times. Therefore by the earlier exact direct height formula,

  Vol D(w,u,v) >= sum_x w_x u_x v_x

for every nonnegative real role0 weight vector w. This is not a single weight instance.

Moreover this is an actual EX379 operational route in the precise sense of the preceding cell-wire equivalence. In each cell's direct-sum supply tensor select the branch extending its assigned chain, then erase surplus wire factors if using a maximal branch. The product of the selected cell branches contains exactly the independent d_x root payload wires, and the target I(q) is an exact local restriction of T(q) for every payload q, already at tensor power M=1. No additional shared information or unmanaged selector cost is used.

## A slightly weaker algorithmic sufficient condition

Even without N, form the weighted rank strips
  S_t={x: h_x-d_x<t<=h_x},  t=1,...,max h_x.
Each strip is a role0 chain by the same argument. If the distinct strips can be matched injectively to pair cells in their full joint palettes R(S_t), the same exact integer cover follows. The bipartite matching condition can be checked from the pair staircase formula alone. In particular |R(S_t)|>=t for every t is sufficient: process the strips in increasing t and choose an unused eligible cell (at most t-1 are previous). The nested-palette theorem proves this latter condition in its scope, since each root of S_t has |R_x|>=h_x>=t and all first t cells are common; J gives full joint eligibility. Neither matching nor the simpler size test is asserted for arbitrary stocks.

## Genuine prime examples and exact controls

These conditions are not confined to the earlier small two-way module compositions. The companion checker finds and freezes an actual unit nine-root prime (no proper outgoing one-way module of size 2..n-1) and an actual weighted seven-root such prime. In the nine-root unit example the singleton palette sizes in input order are (12,4,9,1,12,6,12,9,2), the weighted NW ranks are (3,2,3,1,4,2,4,3,1), and just four distinct pair cells carry the assigned role0 chains, exactly covering all nine roots. The seven-root example has integer u=(1,4,1,2,2,4,3), v=(1,4,4,3,1,1,3), palette sizes (64,64,16,8,32,64,64), ranks (23,22,4,6,8,12,31); its complete 31-cell assignment and coordinates are in control.json.

Here outgoing one-way module means a proper nontrivial root subset A such that for every outside root y the outgoing forbidden class C[x,y] is constant over x in A. The finite checker exhausts all proper subsets for the prime certification with actual strict argmax classes. The condition is stated to distinguish these genuine examples from previously solved bounded macro composition, not as a claim of new module theory.

In all 2,800 seeded true additive stocks n=4..10 (unit and an independent integer weighted palette each), 4,034 satisfied N and J. Every such instance was constructed and independently checked by exhaustive admissible chain masks, covering 60,917 assigned cell choices exactly. Failed hypotheses are not counterexamples to the desired inequality; they are simply outside this sufficient construction.
