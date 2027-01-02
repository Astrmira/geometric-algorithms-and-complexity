
# Every binary full-row order word occurs in a true equality stock

**Theorem.** In the original common-(1,1,2) setting A=a=3, b>=3, K=b+2, let w be any binary word of length b-2. There is an explicit integer-coordinate GP stock of n=6b-5 points with all six directional ranks exactly (3,3,b,1,1,2), convex maximum exactly K, and one complete six-type row at each beta=b-1,...,2. The x-order of these rows is precisely the prescribed w, using the two row orders from the companion theorem. All cross comparisons between any distinct complete rows are H. Thus even equality stocks permit arbitrary numbers and placements of the order0/order1 transitions; no cost per transition or forced missing row can be deduced merely from these two-state phases, the true rank constraints, and the true convex cap.

This is a many-family sharp lower construction (and obstruction to a local upper-bound strategy), not a counterexample to W=6b-5 and not a proof of its general upper bound. It strengthens the initial near-equality variant by realizing the exterior L rank one exactly and adding the seventh boundary point.

## 1. Explicit blocks and strict integer embedding

Put k=b-2>=1 and r=k+2=b. Work in ordinary x order with slope cuts l=-1 and h=1. There are r blocks numbered i=0,...,r-1. Their local x coordinates are 64j starting at j=0. Their local y-coordinate lists are:
- top block i=0: (0,1,0), a three-point cap;
- for each interior block i=1,...,k, use
  order0: (-11,-5,10,-10,-3,-2) if w_i=0,
  order1: (8,4,-1,10,-6,-10) if w_i=1;
- bottom block i=r-1: (0,-160,-159,-127), a four-point cup.

Take B=10^6(r+1)^2 and place the local point j of block i at
 ( B*i+64j, B*(4ri-i^2)+local_y(i,j) ).
All coordinates are integers and all x coordinates distinct. Every cross-block secant differs from the center secant of slope 4r-i-i' by less than 1/4: the horizontal perturbation has absolute value <=320 and the vertical perturbation <=170, so the deviation is at most (170+1280r)/(B-320)<1/4. Center cross slopes are >1; therefore every cross-block edge is H. For a triple with three increasing block indices i<i'<i'', the first center slope exceeds the second by i''-i>=2, so every all-H triple actually turns cap. Two points of the same block and one of another block cannot be collinear because all within-block slopes are below 1 and cross slopes are >1. The small within-block lists are GP, as can be checked by their explicit strict turns below. Thus the entire stock is strictly GP, with no boundary-parallel comparison.

For the six-point interior lists every within-block slope lies strictly between -1 and 1. So every local edge is M. Both lists have cup maximum 2 and cap maximum 2 (lengths counted in edges). Direct determinant signs in increasing triple order 012,013,... give respectively
 10000001100001111110
 and
 01111110001110000001,
where 1 is cup and 0 is cap. Neither sequence has a pair of consecutive triples along a four-point x-increasing subsequence of the same sign, and both signs occur. The top list is a strict M cap with cup max1 and cap max2. The bottom list's consecutive slopes are -160/64,1/64,32/64, strictly increasing. The initial edges from point0 to points1,2 are L, point0→3 and all comparisons among points1,2,3 are M. No other local edge is L; no boundary equality. Hence the bottom list is a full ordinary four-point cup, every cap has at most one edge, L cup max1 and HM (here M) cap max1.

## 2. All real ranks and the convex cap are exact

No cup can contain two H edges, whether they are consecutive or not: in an increasing-slope cup the H edges would be last and consecutive, contradicting the all-H turn property. A cup which crosses blocks has only a local LM segment in its first block followed by one H edge directly to the terminal block. Thus the ordinary cup rank is exactly 3, attained by the bottom list (also by local two-edge cups followed by H).

The literal alpha rank (longest LM cap-in) is purely local, with max2. The old rotated-rank identity is a=max_v(alpha(v)+Hin(v)), where Hin indicates any actual incoming H edge. This yields a=3 because any interior block has both alpha2 and incoming H. The M-only cap rank d=2, and both exterior cup ranks are exactly one.

For a vertex in block i<r-1, its actual outgoing HM cap rank is precisely beta=r-i. The cap may start with one H per successive later block and then attain the last block's one-edge M cap; every choice of a point per intervening block gives an all-H cap. This realizes r-1-i+1=r-i edges. Any other outgoing HM cap can take H edges only in its initial portion, then an M cap within a terminal block. If the terminal block is j<=r-2, its length is at most j-i+2<=r-i, including the zero-H case. If terminal is the last block, its local M cap length is at most one, giving the same bound. For bottom vertices beta<=1. The other rotated-rank identity b=max_v(beta(v)+Lout(v)) gives exactly r: no Lout except in the bottom block, where beta<=1 and b>=3. Every interior vertex is thus nonexceptional alpha<=2,2<=beta<=b-1, and every top vertex is exceptional beta=b.

For any upper cap between endpoints in distinct blocks i<j, its H prefix has at most j-i edges and is followed by its terminal block's local LM cap of at most c_j edges. The lower cup between the same endpoints uses at most u_i+1 edges, its initial local cup then a single cross H edge. Here u_0=1, u_i<=2 for intermediate blocks; c_j<=2 for intermediate blocks and c_(r-1)=1. Consequently their convex polygon has at most
 (j-i)+c_j+u_i+1 <= r+2=K
vertices: if both blocks are at the extremes, the two endpoint local bounds are one; if just one is extreme, the block distance loses one; if neither is extreme, the distance loses two. Single-block convexity is at most four for the interior full M stocks, and at most four for the boundary blocks. Hence the global convex bound holds. Equality is attained by taking a top-root outgoing local M cup of length one followed by an H edge to a terminal z in the last INTERIOR block, and an upper cap from the same root with one H edge per level through that terminal block to a starting point of a two-edge local M cap ending z. The H prefix has k edges, cap suffix two, and the lower cup two, giving k+4=r+2 actual convex vertices. The lower cup's internal top point is disjoint from the upper cap's interior by the actual cap/cup side or by its block memberships.

The number of real points is 3+6k+4=6b-5. Since every interior block has a constant beta rank, it is the only nonexceptional full row at that level. The remainder has exactly seven points, all deficits zero.

## 3. The inherited rank-separator labels give the stated orders

It remains to verify that the two local M stock lists are indeed the two types of full row in the actual old separator, not merely arbitrary x-orders of six unlabeled points. All relevant separator computations in an interior block are local: no L compares interior points with other blocks, every external pair is H, and no special H edge from beta<=1 can enter an interior block (there is no such H source outside the bottom block). The original forced-inversion set and its transitive closure are local on M edges: any initial middle-cap witness lies within one block; the intermediate x indices between both endpoints of such a comparison lie in that same block; the closure cannot progress through the pure H cross-block comparisons. This remains true after reflection used to build the other inversion set.

For direct reproducibility, within one block compute R0 as the set of second edges of M-M cap triples, add (p,q) if a preceding s<p has (s,q) in R0 and the triple s,p,q turns cap, then take the directed transitive closure R. The old maximal-low bits are its complement on local M pairs, and maximal-high are the complement of the reflected-axis R after reversing pairs. In each interior block every beta>=2, giving the same initial j upper margin 2; the initial i margin is 1[alpha>=2]. The original forward/backward longest-chain recurrences for maximal-high/low therefore stay entirely local. For the two explicit lists, lexicographically ordered pair bits are:

 order0 High "001010111111011", Low "111111000000110";
 order1 High "010011001001111", Low "111110111111000".

Using the above elementary local closure and rank recurrence (or direct exact replay), the local annotations (alpha,i,j) in x-order are
 order0:
   (0,0,0),(1,0,1),(1,0,2),(2,1,1),(2,1,2),(2,2,2);
 order1:
   (0,0,0),(1,0,1),(2,1,1),(1,0,2),(2,1,2),(2,2,2).
These give exactly T0,T1,T2,I11,I12,I22 and T0,T1,I11,T2,I12,I22 respectively. They are independent of the choices in other blocks. Every desired word is therefore realized, and all four adjacent state transitions, including either alternating switch, can occur as often as desired without either a missing type or any extra point deficit.

## 4. Native controls

The integer replay constructs actual points rather than treating row labels as user input. It recomputes all six rotated directional ranks and exact convex max, GP, original separator labels, each complete beta-row order, and every adjacent row transfer (the all-ones H matrix). It uses the exact finite palette only as an additional independent check. Small mode exhausts all 30 binary words of lengths 1..4, with one long alternating word (length12), 110 complete rows and 45 physical switches. Default exhausts 254 words of lengths 1..7, plus alternating words of lengths 12,20,32, verifying 11,411 actual vertices over 1,602 complete rows and 703 physical switches. The longest control has n=199, b=34, convex maximum 36, and all six ranks exactly [3,3,34,1,1,2]. The all-size proof is the construction above, not an extrapolation of these controls.
