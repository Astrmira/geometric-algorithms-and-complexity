# Exact extremal rectangle and positroid-cell dimensions for two-block B5 supports

**Scope.** Ordinary circular planar paid-pair geometry; all active sources occur in one contiguous block and all active sinks in the complementary block. The two compatible orders are the source order and reverse sink order. Their support matrix is a monotone interval staircase by the preceding B5 theorem (the general support characterization is the known strong-ordering theorem). Delete isolated labels first. No claim on unrestricted interleavings, nonbipartite supports or a universal dimension–paid-price relation is made.

Let m,n≥1 be the two color masses, N=m+n. Write V for the number of all maximal nonempty all-one rectangles of the staircase, P for the number of distinct row right endpoints and Q for the distinct row left endpoints. Let X=P−1 and Y=Q−1. For fixed m,n define
  d(z)=max(0,z−m+1), e(z)=max(0,z−n+1),
  F(z)=floor((z+2)^2/4)−d(z)(d(z)+1)/2−e(z)(e(z)+1)/2.

**Theorems.** The exact maximum V over all two-block matrices is
  max { F(z) : 0≤z≤2 min(m−1,n−1), z integer }.
For every such H the canonical least positroid L(H) has cell dimension
  dim L(H)=V−P−Q+m+n.
Thus its sharp maximum at fixed m,n equals max_z {F(z)−z−2+N}. Maximizing also over m,n with total N gives the exact formulas
  max V = floor(N²/12 + N/6 + 1/3),
  max dim L(H) = floor(N²/12 + N/2).
The first constant 1/12 controls all the two-block paid-price values because an actual witness with V paid pairs exists. Earlier geometric double-cut corner constructions already give the same leading coefficient; the distinct results here are the sharp finite rectangle and least-cell dimension formulas expressed in canonical support data, not novelty of the quadratic order.

## 1. Dual monotone paths and the rectangle extremum

For row a, let L_a and R_a be the first/last occupied column; both are nondecreasing. Number the distinct R values by p=0..X and distinct L values by q=0..Y in increasing order. Let i_p be the first row with right class p, j_q the last row with left class q, l_q the left value, r_p the right value. The maximal rectangles are exactly
  (p,q) : i_p≤j_q and l_q≤r_p,
with row range [i_p,j_q], column range [l_q,r_p]. Indeed the extreme intersection of a consecutive row range has endpoints L_last and R_first; enlarging the rows to the extreme equal endpoint plateaus gives exactly this rectangle and makes both endpoints maximal.

The row path has one node (p(a),q(a)) per old row. Consecutive nodes increase by (0,0),(1,0),(0,1),(1,1) because each distinct class is encountered in order. It joins (0,0) to (X,Y). The column path has one node (p(b),q(b)) per old column, where p(b) is the first right class with r_p≥b and q(b) is the last left class with l_q≤b. Since no column is zero, both definitions exist. Again steps are the four listed types, starting and ending (0,0),(X,Y). These are the lower (row) and upper (column) boundaries of the concept grid. For fixed p, permitted q satisfy
  min{q(a):p(a)=p} ≤ q ≤ max{q(b):p(b)=p}.
The lower inequality is i_p≤j_q, the upper exactly l_q≤r_p. In particular each vertical grid slice is an integer interval and nonempty, and each horizontal slice is likewise an integer interval and nonempty. This remains true if the support is disconnected; a diagonal step can skip a square and the consecutive slice intervals need not overlap.

Ignoring repeated nodes, a path with D diagonal steps needs X+Y−D steps. Hence D_row≥d=(X+Y−m+1)_+ and D_col≥e=(X+Y−n+1)_+. Each lower path diagonal step strictly increases its minimum q in the next column: across the D distinct columns at which such steps enter, that minimum is at least 1,2,...,D cumulatively. Its excluded node count below the grid is at least D(D+1)/2≥d(d+1)/2. Same argument reversed for upper path, giving at least e(e+1)/2 omitted above. The omissions are disjoint. Therefore
  V≤(X+1)(Y+1)−d(d+1)/2−e(e+1)/2.

Conversely fix X,Y≤min(m−1,n−1). Set d,e as above, which do not exceed min(X,Y). Take row path east^(X−d), northeast^d, north^(Y−d), and column path north^(Y−e), northeast^e, east^(X−e). The row path lies southeast of the column path. Duplicate path vertices if necessary to give exactly m and n nodes. Assign
  R_a = max{b : p(b)≤p(a)},  L_a = min{b : q(b)≥q(a)}.
The definitions of column classes recovered from these endpoints agree with the chosen column path: every class is encountered at least once, and endpoint maxima/minima are exactly the corresponding class ends/starts. Row intervals are nonempty since the upper path is northwest of the lower; similarly every column has a row. More explicitly each row coordinate has q≤max upper q at its p, so L_a≤R_a, and each column coordinate has q≥min lower q at its p, giving a row between the two endpoint conditions. Hence these paths encode a valid staircase. The triangular exclusions have equality on both boundaries. At fixed z=X+Y the product (X+1)(Y+1) is largest at the two closest integers; this proves the fixed-m,n V formula.

## 2. The actual least positroid grid is reduced

Use the full (unsuppressed) concept-grid witness from the earlier staircase/least-completion theorem. At each concept put a white input pole and a black output pole joined by its matching edge. Internal comparison edges run from output to input one step left or up. Old source legs connect to the row-path input poles; sink legs from the column-path output poles. Earlier flow-rank proof identifies the boundary positroid of this full grid exactly with the canonical least L(H), not merely a same-H completion. For completeness the count below uses this unsuppressed grid; removing boundary stars can change the interpretation of the paid count but does not enter the reducedness claim.

Each grid node missing either its lower or its right neighbor belongs to the row path, hence bears a source leg: missing lower means q is the minimum row-path q at p; missing right when p=X or q<minimum row q at p+1 means the row vertical portion at p contains q. Similarly any node missing its upper or left neighbor belongs to the column path and bears a sink leg. Thus both poles have degree at least two and every connected component meets a boundary leg.

Consider the usual alternating turn trips of a plabic graph, choosing the orientation (or reversing every trip if the clockwise convention is reversed) that uses cyclic successor at each input pole and predecessor at each output pole. The cyclic order at input is (down, source legs, right, mate); at output it is (up, sink legs, left, mate), omitting nonexistent directions. The boundary coverage just proved ensures no reflection due to a missing direction at either pole. On internal edges the trip can only be one of:
- Westward along rows, alternating input→mate→output and the next left comparison;
- Southward along columns, alternating output→mate→input and the next down comparison;
- Northeastward, alternating east and north comparisons, with no mate traversal.
At a boundary leg it may start, stop or use two adjacent distinct legs, but cannot change its internal type. The three types follow directly from the cyclic rotations: entering input from the right exits to mate; entering output from mate exits left or a sink; entering output from up exits mate; entering input from mate exits down or a source; entering input from down exits right or source; entering output from left exits up or sink.

Each internal trip is monotone and no round-trip is possible. It cannot self-intersect essentially or return to its own boundary label: travel along any grid step changes its monotone coordinate, and a path staying at one node cannot backtrack to the same leg since the cyclic successor/predecessor of a leg differs from it. Two distinct west trips, two south trips, or two northeast trips cannot share an edge in opposite directions. A west and a south trip can share only the matching edge at their row/column intersection, at most once. A west and northeast trip meet essentially only at a horizontal internal comparison, of which the northeast trip uses at most one at any fixed row. The analogous statement holds for south and northeast and a vertical comparison in a fixed column. Thus any two trips have at most one essential intersection.

By A. Postnikov, *Total positivity, Grassmannians, and networks*, Theorems 13.2 and 12.7 (https://math.mit.edu/~apost/papers/tpgrass.pdf), the graph is reduced and its positroid-cell dimension equals the number of disk faces minus one. No internal component lacks boundary, so this is also E−V_internal. There are V matching edges, V−P vertical comparison edges (since each column is a nonempty interval), V−Q horizontal comparison edges, and N boundary legs. Internal poles number 2V. The dimension is consequently V−P−Q+N, as claimed. The use of Postnikov's result is only its reducedness and dimension theorem; the specific concept-grid monotonic trips and counts are established here.

## 3. Jointly optimal total masses

Let z=X+Y and t=max(0,z−(N−2)/2). Since d+e≥2t, the two triangular penalties sum to at least t²+t. Then
  V ≤ (z+2)^2/4 − t² − t,
  dim ≤ z²/4 + N−1 − t² − t.
For z≥(N−2)/2 their real-valued maxima occur at z=2(N−2)/3 and z=2(N−3)/3 respectively; the latter is used in this branch only if N≥6. The resulting upper bounds are N²/12+N/6+1/3 and N²/12+N/2. For z≤(N−2)/2, both expressions are increasing and their bounds at the endpoint do not exceed those upper bounds: for V the difference is (N−2)²/48, for dimension (N−6)²/48. Integrality gives the displayed floors.

For attainment choose m=floor(N/2), n=ceil(N/2); for V use z=floor(2(N−2)/3), and for dimension z=max(0,floor(2N/3)−2). For either z let X=floor(z/2), Y=ceil(z/2), and take the extreme paths in section 1. Substitution in F(z), distinguishing the six residues N mod 6, gives each claimed floor exactly (N=2,3,4,5 can also be read off directly). The balanced masses also maximize both fixed-z formulas by convexity of the integer triangular penalties in m,n.

The sharp quadratic implication for actual paid-pair cost remains restricted to two-block H. In a particularly clean balanced family N=6r, choose m=n=3r, X=Y=2r−1, d=e=r−1. This is the double-cut corner concept grid. Then
  V=3r²+r,  dim=3r²+3r.
For its exact paid price, the only one-row rectangles lie at coordinates (r+j,j), j=0..r−1: the first row of their p class is also the last row of their q class; similarly one-column rectangles are exactly (j,r+j), disjoint. Every one-row rectangle is covered by the nontrivial concepts immediately left and above. Their column ranges overlap because the upper path first traverses r vertical steps, so the starting column of q+1 occurs no later than the ending column of p−1. Both neighbors are nontrivial since their p−q is r−1. The reverse statement holds for one-column concepts using the lower path and down/right neighbors. Therefore no residual demand remains outside the nontrivial rectangles. The previous exact B5 price theorem gives h=V−2r=3r²−r=N²/12−N/6. This supplies the earlier known asymptotic lower order in the present canonical dimension setting; the exact largest h at fixed N is not asserted.

## 4. Independent native controls

The attached replay enumerates all 494 nonzero-row/nonzero-column monotone interval matrices with m,n≤4, verifies the full actual rotation system and signed two-state BFS, computes every old pair, runs every alternating trip and certifies no unused round-trip dart / essential self or double crossing, and constructs the least Grassmann necklace and affine inversion dimension separately by the interval-rank formula. For these small stocks the two maxima agree with the finite exhaustive enumeration. It also checks 500 random larger active matrices and 648 exact extremizers (both objectives for each m,n≤18). Total 179,598 trip darts, 62,286 essential internal intersections, and 26,210 concepts. The six balanced dimension extremizers N=6,12,...,36 have (V,dim,h)=(4,6,2),(14,18,10),(30,36,24),(52,60,44),(80,90,70),(114,126,102). All are actual plane graphs. No finite control substitutes for the path and trip proof above.

## Boundaries of the conclusion

The exact dimension formula refutes any universal leading bound dim(L(H))≤k(n_ground−k)/4+O(n_ground) even among two-block supports: at k=N/2 we obtain dim=N²/12+O(N)=k(N−k)/3+O(N). Solving more general circular interleavings may require new geometry. No bound on general B5 follows from the separated extrema alone, and neither a universal least-completion optimum paid witness nor a universal conversion from cell dimension to paid pairs has been proved. Those remain separate conjectures.
