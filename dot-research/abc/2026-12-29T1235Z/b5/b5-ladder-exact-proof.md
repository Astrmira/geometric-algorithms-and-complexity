# Exact capacity t+4 for the dense two-lane ladder candidate

## Result

Continue the specific B5 pure-poset ladder of b5-two-lane-ladder: t=2N paid pairs, N>=4, cross-lane gap-one and gap-two cover comparisons, and a required old clique containing all 2(N−1) degree-two lane-descent words. The hidden bank W has exactly 5N−1 states. The earlier geometric argument gave n<=floor((7N+5)/2). Here we strengthen it to the **exact maximum**

    n_max = 2N+4 = t+4  for N>=4.

This includes an explicit physical planar realization attaining the bound for every N>=4. In particular this natural high-sign-bank candidate with t=8 supports at most K12, not K17. The scope is the prescribed comparison sign bank **and inclusion of every descent old word**, not arbitrary B5 networks with the same budget.

Recall from the preceding note: the mandated comparison plus matching plus suppressed descent support graph H_N is planar and its degree-two-suppressed core is simple 3-connected for N>=4. Whitney uniqueness and the explicit sphere faces therefore give all its possible faces (up to reflection): 4(N−2) quadrangles of types

    F^+_{z,i}=(z_i^+, bar(z)_{i+2}^−, z_{i+1}^+, z_i^−),
    F^-_{z,i}=(z_{i+2}^+, z_{i+2}^−, bar(z)_i^+, z_{i+1}^−)

for both lanes z and 1<=i<=N−2, and two octagons, one on the first two levels and one on the last two levels of both lanes. Their explicit face cycles are in the earlier note and replay. Any additional old vertex must contact poles on one of these physical faces; redundant comparisons only further restrict available geometry.

W consists of 2(N−1) descent singleton states, one for each prescribed descent word, plus monotone cut states (k,l) with 0<=k,l<=N and |k−l|<=1. A cut means x=0^k1^(N−k), y=0^l1^(N−l). Every additional old trace is nonempty, disjoint from every descent singleton, and is thus a subset of the monotone cuts.

Define the two four-state boundary blocks

    L = {(0,0),(0,1),(1,0),(1,1)},
    R = {(N−1,N−1),(N−1,N),(N,N−1),(N,N)}.

We prove that each additional old trace in an actual physical face is either confined to L/R (in an octagon), or belongs to one of four three-state traces, each containing two states in the corresponding boundary block (in a special end quadrangle). In particular the many interior monotone sign states cannot be packed into extra old traces simply because they exist.

## 1. Exact quadrangle trace obstruction, by direct descent witnesses

Consider an F^+_{x,i} face. Its boundary poles are x_i^+, y_{i+2}^−, x_{i+1}^+, x_i^−. Each old contact on this face must be to a subset of these poles, with all contacted poles negative in any word of that old trace. For a fixed monotone cut state, write Z for the full set of boundary poles negative in that state. If some descent singleton state has every pole of Z negative as well, then every possible contact word on the face containing this monotone cut also contains that already occupied descent state. Hence no additional disjoint old trace can contain the cut via this face.

There are four cases for the two x bits and the relevant y bit.

* x_i=1. Then monotonicity gives x_{i+1}=1 and the cover comparison gives y_{i+2}=1. The full negative boundary set is {x_i^−, y_{i+2}^−}. The x descent at i makes both negative (its other lane cut is i), so any contact subset overlaps that descent.
* x_i=0, x_{i+1}=1. Then y_{i+2}=1 by the gap-one comparison from x_{i+1}. The full negative set is {x_i^+, y_{i+2}^−}; the x descent at i+1 exists since i<=N−2 and makes both negative.
* x_i=x_{i+1}=0, y_{i+2}=0. The full negative set is {x_i^+,x_{i+1}^+}; the y descent at i+1 gives exactly the needed two zeros in its x lane (cut i+1), so again the trace overlaps an old descent.
* x_i=x_{i+1}=0, y_{i+2}=1. Now the full negative set is {x_i^+, x_{i+1}^+, y_{i+2}^−}. If i<=N−3, the y descent at i+2 gives all three negative, since its x lane has cut i+2 and its y bit at the descent's earlier index is one. Thus the only possible exception is i=N−2.

In that final end face, an old word avoiding every descent singleton must use all three indicated negative contacts in the exceptional cut type. Indeed its three two-element subsets are separately covered by descents:
- {x_i^+,x_{i+1}^+} by the y descent at i+1;
- {x_i^+,y_N^−} by the x descent at i+1;
- {x_{i+1}^+,y_N^−} by the x descent at i.
Every smaller subset is included in one of these. Conversely the full three-contact word requires x_i=x_{i+1}=0 and y_N=1, with i=N−2. It excludes all descents, as one can check from their explicit form: an x-descent at j<=i−2 gives both x bits one; at j=i−1 the bit x_{i+1} is already one; at j=i the bit x_i is one; at j=i+1 the bit x_{i+1} is one; and j>=i+2=N is impossible. A y descent at index j has x cut j, so x_{N−1}=0 forces j>=N−1; the only possible j=N−1 makes y_N=0, contradiction. Its monotone cut trace is exactly

    {(N−1,N−2),(N−1,N−1),(N,N−1)}.

It contains two states of R. This is the only nonempty additional trace possible in F^+_{x,N−2}; all other F^+_{x,i} faces admit none.

The lane-swapped argument gives one other right-end quadrangle trace, the swapped triple, also containing two R states. Reverse all indices and complement all signs in both lanes. This transformation preserves the poset bank (reverse of a cross-forward comparison combined with complement gives the opposite-lane cross-forward comparison), the prescribed descent words, and the physical graph. It carries F^+ to F^- at the opposite index end, and cut (k,l) to (N−k,N−l). Therefore the F^- faces have no additional trace except one per lane at their left end. Those two triples are

    {(0,1),(1,1),(1,2)} and {(1,0),(1,1),(2,1)},

each containing two L states.

There are exactly four exceptional quadrangles, with the four respective three-state traces (one per face). This conclusion is about feasible traces, not the capacity to place several old vertices together in a face; it is therefore an upper bound even before enforcing such joint geometric placement.

## 2. The octagons only access four cut states each

In the left octagonal face, all available poles lie at levels 1 and 2 of both lanes. Suppose a monotone cut does not lie in L. If k,l>=2, its first two levels in both lanes are zero. These restrictions occur identically in the descent singleton with descent at index 3 in either lane (it exists for N>=4). If just one of k,l is >=2 and the other is <=1, the offset condition |k−l|<=1 forces (k,l)=(2,1) or (1,2). The first-two-level restrictions of (2,1) coincide with the y-lane descent at index 2 (its x lane has cut 2; y's first two bits are 0,1); the swapped case is the x-lane descent at index 2. In every case the monotone cut's complete assignment on the left boundary poles agrees with an occupied descent singleton. No contact word within that face can include the cut without also including the descent. Hence every additional old trace in the left octagon lies in L. The reverse-complement symmetry proves the analogous statement for the right octagon and R.

For N>=4 the four-state blocks L and R are disjoint. The four exceptional quadrangle traces described above each belong to one endpoint side, contain exactly two states in that side's block, and none in the other block. Every possible additional old word touches its assigned block in at least one state. These are all faces of H_N by the previous embedding theorem.

Consequently at most four disjoint additional traces can be assigned to either end. Moreover, if four were assigned to one end, each must intersect its four-state block in a different singleton. No exceptional quadrangle word could occur among them (each consumes two block states). Thus all four would be in that end's octagon and each would have an actual singleton trace on the full W.

## 3. Four singleton old words cannot coexist in one endpoint octagon

Consider the left endpoint. The minimal-1/maximal-0 criterion from the previous note makes the necessary singleton contacts:
- Cut (0,0) (all coordinates one): x1^− and y1^−.
- Cut (1,1): x1^+, x2^−, y1^+, y2^−.

For (0,0), flipping either minimal one x1 or y1 alone gives an alternative valid filter, so both indicated contacts are mandatory; for (1,1), all four indicated extremal contacts are similarly mandatory. Any additional singleton contacts cannot remove these necessities.

The left octagon has oriented boundary

    (x1^+,x1^−,x2^+,x2^−,y1^+,y1^−,y2^+,y2^−).

The path x1^−--O_00--y1^− through the (0,0) old vertex is a simple crosscut of the open octagon between the two indicated endpoints. It separates the interior disk into two regions. The (1,1) old vertex needs contacts from both boundary arcs: x2^− and y1^+ on one, x1^+ and y2^− on the other. Its required edges share neither endpoint of the crosscut. Wherever O_11 lies within the octagon, some required contact would cross the O_00 crosscut (or pass a nonincident vertex), impossible in the actual plane drawing. This argument is unchanged if the original boundary S edges are unsuppressed into their two contact arcs, or if redundant comparison wires remain.

Thus the (0,0) and (1,1) singleton labels cannot both lie in the left octagon simultaneously. Four assigned additional old traces at the left end would require exactly these two, contradiction. So at most three are assigned to L. Reverse-complement gives at most three assigned to R. Therefore total additional old count is at most six, and n<=2(N−1)+6=2N+4.

## 4. Matching construction in the original actual physical drawing

The upper is sharp. Retain the explicit sphere embedding of H_N and unsuppress every S edge into its specified descent old vertex and two original contacts. In the left octagon insert three additional old vertices using the following actual marginal contacts:

    O_00: x1^−, y1^−;
    O_01: x1^−, x2^−, y1^+;
    O_10: y1^−, y2^−, x1^+.

Their traces in W are respectively the singleton cuts (0,0),(0,1),(1,0). Indeed these are exactly their poset minimal-1/maximal-0 necessary and sufficient sign specifications; they also exclude all descent states. Draw the O_00 two-contact path first. It divides the left octagon into two disks. All three required contact poles of O_01 lie on the first disk boundary (x1^−, x2^−, y1^+), and all three of O_10 on the other disk boundary (y1^−, y2^−, x1^+). Each three-edge star can be inserted entirely inside its own disk, without crossing any existing original wire. The mandatory comparison edges and matching edges are on the kept face boundaries, and no redundant comparisons need be added.

Place the reverse-complement image of this triple in the right octagon. Their traces are the three distinct mirrored cuts (N,N),(N,N−1),(N−1,N). For N>=4 the two endpoint triple trace sets are disjoint. They are also disjoint from every prescribed descent singleton, which lie outside the monotone cuts. Thus all 2N+4 old vertices have nonempty pairwise-disjoint positive traces in W. The exact signed implication criterion for this arbitrary-sign B5 geometric model gives every old pair constraint and no old self constraint, so the construction is a true exact projected clique. The actual pole graph is plane by the explicit facial insertions. It attains the upper.

## 5. Exact replay

The standalone companion uses the earlier literal sphere face formulas and sign-bank description, not numerical coordinates or a planarity heuristic. For N=4,...,32 it enumerates every feasible contact subset of each prescribed physical face (25,056 patterns). It confirms 638 nonempty distinct per-face trace identities disjoint from all descent states: exactly 116 end-quad triples and 522 octagon trace identities across 29 lengths, with all 1,740 other quadrangles empty of such traces. Each end quad triple meets its corresponding four-state block in exactly two states and no other block; all nine distinct octagon trace types are confined to their own endpoint block. It verifies the left octagon O00/O11 endpoint alternation for every length. Finally it actually unsuppresses all S paths, inserts all six chosen extra old stars into the explicit faces, verifies oriented darts, vertex rotations and Euler characteristic of the entire actual plane graph in all 29 lengths (10,788 darts, 3,248 vertex links), and checks 1,160 singleton traces and 54,520 ordered trace-disjointness relations exactly. All constructed clique sizes equal 2N+4. The proof of embedding uniqueness and feasible bank counts are the analytic results of b5-two-lane-ladder, independently replayed there.

**Scope.** The exact t+4 capacity holds only when this two-lane gap-one/gap-two sign bank and every prescribed descent word are retained. It is a particularly stringent failed design for a super-2t clique: there are almost (5/2)t feasible states and all mandatory signed comparators are genuinely plane, yet the hidden graph's fixed facial structure leaves almost all interior states unusable by any further old terminal. This is a geometric obstruction rather than failure of the algebraic bank or a brute-force impossibility for all networks.
