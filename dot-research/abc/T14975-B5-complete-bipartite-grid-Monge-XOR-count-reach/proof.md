# B5 complete bipartite crossing grids: exact Monge-or-cut signs, sharp curvature and closed sign counts; four-switch terminal bound

**PROVED.** Take two families of distinct-endpoint carrier wires, p in one group and q in the other, each group internally noncrossing, and every wire of one group crossing every wire of the other exactly once. This is the fully crossed rectangular grid (crossing graph K_(p,q)), not the assertion that the *learned old graph* is bipartite. For any choice of signed contacts, the exact no-self condition is the ordinary binary Monge condition OR a balanced XOR sign matrix. It has a sharp local test on each 2×2 subgrid, a closed exact count of all sign matrices, and an all-size bound of four switches for any reachable literal/old sink. The learned graph can contain other edges and need not have a prescribed ambient H. The result is a signed geometric family theorem, not a general minimum-price result.

## 1. The rectangular crossing order and sign convention

Index horizontal-type wires (rows) i=1,...,p in order bottom to top, oriented from left to right. Index vertical-type wires (columns) j=1,...,q left to right, oriented from bottom to top. The sign M_ij∈{0,1} at their unique crossing records whether these two forward literal states agree (0) or are mates (1). Switching rows/columns toggles the traversal direction bit by M_ij. At each actual crossing the two arms at either pole are adjacent, so every sign choice is a valid physical comparison drawing (whether or not it has old self). Other wires in each group are disjoint.

This grid order is not an additional metric restriction. Given any simple lensless family with those two internally disjoint groups and all cross-pairs crossing, choose a single column as a transversal. The complementary-region dual of a family of disjoint boundary crosscuts in a disk is a tree (each added disjoint crosscut splits one disk region into two and adds one dual edge). Traversing the chosen column crosses each of its p dual edges exactly once, since it crosses each row once. A tree has no trail with distinct edges that visits a vertex twice, so this full trail can exist only when the dual tree itself is a path. The rows thus form a linear chain of separating barriers. Any other column crossing each row once must start at one extreme region and terminate at the other, traversing these barriers in the same or reverse order. Orient the columns consistently from that same extreme region to the other; their own disjointness similarly orders the columns along every row, after orienting rows consistently. Thus the contact orders are exactly those of the rectangular grid. A simple explicit physical realization uses horizontal and vertical lines in a sufficiently large rectangle (or circle), with their endpoints on its boundary. The same alternating boundary matching also has genuine straight convex-circle chord realizations, and their grid contact orders are identical. One can alternatively use the classical lensless motion connectivity theorem of Alman–Lian–Tran 2015 Proposition 2.4.1: the given crossing graph is triangle-free, so there is no triangle motion and the contact orders are unique. The elementary order argument already supplies the required geometry.

Retaining a subset of rows and columns preserves their relative contact orders and signs and yields the corresponding smaller grid. Every literal path in that restricted grid lifts along retained wires through deleted contacts in the full one. In particular a self in a subgrid implies self in the original arrangement.

For i<k, j<l define the usual 2×2 cross difference

    Δ(i,k;j,l) = M_ij + M_kl − M_il − M_kj.

Its possible values are −2,−1,0,1,2. We call the matrix Monge if every such Δ≤0 (with this sign convention). We call it balanced XOR if there exist bits u_i,v_j such that M_ij = u_i XOR v_j. The latter is exactly zero parity on every 4-cycle of the complete bipartite crossing graph.

## 2. Exact four-contact necessity

Every selected 2 rows and 2 columns have crossing graph C4. In the earlier exact simple-crossing-cycle result, a cycle has self iff its intrinsic turn defect count is exactly one. Apply this to the geometric rectangular grid of four crossing contacts, in cyclic traversal order
row i → column l → row k → column j → row i. Relative to the row/column forward orientations, the required traversal from predecessor contact to successor contact on those four wires has bits (0,0,1,1). The four defect bits, at (i,l),(k,l),(k,j),(i,j), are consequently

    M_il,  1−M_kl,  M_kj,  1−M_ij.

Their sum is 2−Δ(i,k;j,l). The 2×2 subgrid therefore has self exactly when Δ=1. This can also be seen directly: if all but one of these four rectangle turns are compatible, follow the rectangle at the single bad turn in its outgoing direction, return to that state's mate, and use the old source/sink reach along its carrier to obtain self. The previous cycle theorem proves the converse on that 2×2 family.

Hence any no-self full grid must satisfy

    Δ(i,k;j,l) != 1       for all i<k, j<l.             (L)

This is necessary for arbitrary sizes and all actual geometries in this crossing family, not only elementary neighboring rows/columns.

## 3. A purely combinatorial exact classification of condition (L)

For any two ordered rows i<k, consider their difference vector d_j=M_ij−M_kj∈{−1,0,1}. Condition (L) says that for j<l it cannot have d_j−d_l=1. There are two possible types of decrease: 1→0 or 0→−1, both forbidden; and 1→−1, allowed. If the sequence contains 1 before −1, **any** occurrence of 0 anywhere would cause a forbidden positive-one difference: a zero before the 1 also precedes the −1, a zero after the −1 also follows the 1, and one between causes both. Thus a row-pair difference vector which contains a zero must be nondecreasing. If the difference has a 1 before a −1, it has no zero and the two rows are complementary in every column. The same statement holds for ordered column pairs, by transposition.

If no rectangle has Δ=2, condition (L) immediately says all Δ≤0; this is the Monge alternative.

Otherwise choose i<k and j<l with Δ=2. Their submatrix is necessarily [[1,0],[0,1]]. Call the two rows A and B. By the preceding observation A and B are complementary in every column; likewise columns j and l are complementary at every row. Any other row R therefore agrees at j,l either with A or with B. Suppose it agrees with A there but differs from A at a column c. The ordered difference of rows R and A (whatever their row index order) has zeros at j,l and is nonzero at c. It contains a zero, so it must be nondecreasing. This forces c strictly outside the interval [j,l] (between two zero values a monotone sequence stays zero).

But R agrees with B at c, since A,B are complementary. Its ordered difference with B has a zero at c and has opposite nonzero values at j,l. Again it must be nondecreasing. Those opposite values must then be −1 at j and 1 at l, and any zero lies strictly between j and l. This forces c strictly inside the same interval, contradiction. Therefore R equals A everywhere. The argument interchanging A and B proves that every row which agrees with B at j,l equals B everywhere. All rows are thus copies of one binary row or its complement. This is precisely a balanced XOR matrix.

Conversely, a Monge matrix automatically satisfies (L). A balanced XOR matrix has even parity in every 2×2 submatrix, hence Δ∈{−2,0,2}, so also satisfies (L). This proves exactly

    (L)  iff  Monge OR balanced XOR.

No probabilistic assumptions or finite enumeration are used in this classification.

## 4. Geometric sufficiency for arbitrary p,q

If M is balanced XOR, label each row/column's forward or reverse sheet by its corresponding gauge bit u_i or v_j. Their adjusted states coincide whenever they cross, since M_ij is exactly the XOR of those bits. Thus every literal movement and switch stays on a globally consistent sheet, while every old source and its own sink mate lie on opposite sheets. No self occurs.

Now suppose M is Monge, not necessarily balanced. The physical rectangular grid has a literal pair at each crossing. Collapse the matching edge at each crossing to its physical four-port vertex, keeping the two state names and all port labels. Each interior crossing's cyclic departure labels have exactly two changes, because the two equal-label arms are adjacent. Every old endpoint has its unique port on the boundary. Every literal crossing state is productive (it lies on one of the two full carrier traversals). Bounded elementary faces are precisely the rectangles between neighboring rows and neighboring columns.

The defect count of such a face is

    d(f) = 2−Δ(i,i+1;j,j+1).

Indeed this is the four intrinsic turn defects computed in Section 2, or directly the fact that its small turn requires sign1 for the two main diagonal corners and sign0 for the other two. The Monge condition therefore gives d(f)≥2 for every bounded elementary face.

By the ordinary signed planar face-curvature theorem of the companion packet (general arbitrary-degree proof), this suffices for no-self. To make the central geometric reasoning explicit in the grid setting, here is a direct specialized proof. Any self would yield a simple rectilinear polygon with exactly one defect: take a shortest literal self walk and the subwalk between its first repeated physical crossing and the repeat, removing no same-state repetitions (shortestness precludes them). The repeated states are mates; since internal crossing vertices are all distinct and no immediate reversal of a comparison edge is a literal move, the projection is a simple closed orthogonal polygon. At the closure its two distinct ports have the same departure state; other corners are compatible. Old endpoints in this grid have degree1, so a polygon cannot close at an old root with two different ports. Thus the first repeated physical vertex in any self path is a hidden crossing. Any polygon with one defect conversely would give a self by traversing its other compatible turns to the mate at the closure.

For a simple orthogonal polygon on grid lines, assign each turning vertex σ=+1 if convex, −1 if reflex. Let t=1 if its used perpendicular arms are NE or SW (these turns require crossing sign1), and t=0 for NW or SE turns. Straight boundary vertices are not turns. At a polygon corner v let ε_v be the number of inside neighboring unit cells in its NE/SW quadrants minus those in its NW/SE quadrants. If convex the polygon contains one quadrant; if reflex it contains three, the missing quadrant being between the two used arms. Hence ε_v = (2t_v−1)σ_v. At straight boundary vertices ε=0, as at interior crossings or exterior positions. The simple polygon has total signed right-angle turning Σσ=4 and the ε coefficients sum to 0, because each interior unit cell contributes one coefficient +1 at each of its NE/SW corners and −1 at its other corners. Consequently if every turn were compatible (s=t at all corners), the sum Σ ε s would be

    Σ ε t = (Σσ + Σε)/2 = 2.

A single defect means s=1−t at that corner; it changes the sum by ε(1−2t)=−σ, so the actual sum is either 1 or 3. But this same sum is the sum of all adjacent Monge differences Δ over the unit cells inside the polygon (discrete double telescoping). Each Δ≤0, hence the sum is nonpositive, a contradiction. This is the grid instance of the signed Gauss–Bonnet identity and proves sufficiency without a local finite-state extrapolation.

Combining Sections 2–4 yields the exact arbitrary-size theorem:

    no-self iff every 2×2 subgrid is no-self
            iff no ordered 2×2 rectangle has Δ=1
            iff M is binary Monge or balanced XOR.

The reduction requires the full crossing bipartite family and its induced grid topology. It does not assert general pair or 4-carrier local sufficiency outside this family; the arbitrarily long single-defect crossing cycles give a counterexample to such a general claim.

## 5. A deeper global curvature mechanism and exact enumeration

For binary Monge matrices let adjacent mixed curvature be

    δ_(u,v) = −Δ(u,u+1;v,v+1) >= 0

for 1≤u<p, 1≤v<q. All are nonnegative integers. Their sum telescopes to

    D = M_(1,q) + M_(p,1) − M_(1,1) − M_(p,q) ∈ {0,1,2}.

Thus a Monge sign grid has at most two total integer units of excess face defect d(f)−2. In particular all but at most two of its elementary bounded faces have exactly two defects. The sign matrix admits the exact representation

    M_(i,j) = a_i + b_j − c − Σ_{u<i, v<j} δ_(u,v),

where a_i=M_(i,1), b_j=M_(1,j), c=M_(1,1), and a_1=b_1=c. It is determined by its first row, first column, and at most two unit suffix-rectangle steps. This explains the severe restriction on nonbalanced sign holonomy in a complete crossing grid.

We give a closed count for all distinct no-self sign matrices, including their labels/order (no quotient by row/column color flips). Put r=p−1, s=q−1, and

    A_r = 2^p − 2p,    A_s = 2^q − 2q.
    D0 = 2^p + 2^q − 2,
    D1 = 4 [ s(2^(p−1)−1) + r(2^(q−1)−1) − rs ],
    D2 = rs + r² A_s + s² A_r − 2 binom(r,2) binom(s,2).

Then the number of binary Monge matrices is D0+D1+D2, with Dk the number of matrices of total curvature D=k. The number in the intersection of Monge and balanced XOR is D0+rs. The number of no-self grid signs is exactly

    N(p,q) = 2^(p+q−1) + D1 + D2 − rs.

### 5.1 Count D0

Curvature zero makes M=a_i+b_j−c. Both a and b cannot be nonconstant: their binary values would give one entry with a+b=0 and another with a+b=2, impossible for two values differing by two in a binary matrix. Hence the matrix has either identical rows (2^q choices), or identical columns (2^p choices); the two constant matrices were counted twice. Count D0 follows.

### 5.2 One curvature unit

There is one cell (u,v) with δ=1. The corner constraint for D=1 has four binary solutions: one off-diagonal corner 1 and three zeros, or both off-diagonal corners 1 and exactly one diagonal corner 1. They occur with equal total counts over all possible cell positions. Indeed transposition or the 180-degree rotation preserves the Monge property and exchanges the two off-diagonal or two diagonal positions; complementing all entries together with reversing the row order also preserves the Monge property and takes a single off-diagonal 1 to a triple-one pattern. These bijections preserve D and redistribute the cell position within its full domain.

Use the canonical corner pattern with only the lower-left corner equal to 1, so c=0, a_p=1, b_q=0. For i>u,j>v the subtractive step is 1, hence a_i+b_j≥1. Taking j=q forces every a_i=1 after u. For those rows the columns j≤v must then have b_j=0, to avoid an entry 2. In the opposite upper-right block i≤u,j>v there is no subtractive step, so no pair of a_i,b_j may both be 1. All remaining requirements are automatic. The freely varying top row-anchor bits a_i (except a_1=0) and right column-anchor bits b_j (except b_q=0) therefore obey the simple condition: one of these two whole free sets is all zeros. There are 2^(u−1)+2^(q−v−1)−1 choices. Summing over u=1,...,r, v=1,...,s and taking the four corner-pattern bijections gives

    D1 = 4[ s(2^r−1) + r(2^s−1) − rs ].

### 5.3 Two curvature units

Now the two diagonal corners are zero and the two off-diagonal corners are one. In the prefix-anchor formula c=0, a_p=b_q=1. If one cell (u,v) has δ=2, the entire suffix-suffix block forces both corresponding anchors to be1; the opposite anchors must be0 to avoid 2 in the other blocks. Thus there is exactly one matrix for each position, giving rs.

Otherwise choose two distinct unit cells. The first-column anchor a_i is forced0 before/equal the first row threshold, forced1 after the last row threshold, and may vary only between them. This follows by applying the formula at the last column, where b_q=1: subtractive count 0 forces a_i=0, count 2 forces1, and count1 permits either. Similarly b_j is forced0 before/equal the first column threshold, forced1 after the last, and free only between.

If the two cells have the same row u and different columns v<z, the row anchors are all forced, and every one of the z−v intermediate column anchors is freely 0 or1 (all remaining blocks give an anchor value or a fixed bit). Count 2^(z−v). The same-column case similarly contributes 2^(w−u) for row indices u<w.

For distinct rows and distinct columns, write u<w and v<z for the two row and column thresholds, in either pairing. In the rectangular middle block i∈(u,w],j∈(v,z], the subtractive count is 1 if the two curvature cells are (u,v),(w,z), and 0 if they are (u,z),(w,v). Every other block gives a binary entry automatically from the forced/flexible anchor ranges already described. In the first pairing the middle block equals a_i+b_j−1; we need no pair both0. In the second pairing it is a_i+b_j; we need no pair both1. Accordingly all middle rows or all middle columns must have one fixed common bit of the appropriate value. Both pairings have count

    2^(w−u) + 2^(z−v) − 1.

Sum over the two pairings and all row/column pairs. Use

    Σ_{1≤u<w≤r} 2^(w−u) = Σ_{d=1}^{r−1}(r−d)2^d
                        = 2^(r+1) − 2r − 2 = A_r

(and correspondingly A_s). The total is

    rs + r A_s + s A_r
       + 2[ A_r binom(s,2) + A_s binom(r,2) − binom(r,2)binom(s,2) ]
    = rs + r² A_s + s² A_r − 2 binom(r,2)binom(s,2),

as stated. All counted entries are uniquely specified by their boundary anchors and curvature cells, so there is no duplicate counting between cases.

### 5.4 Balanced XOR and intersection

There are 2^(p+q−1) balanced XOR matrices, since the p+q row/column bits specify each with exactly the common complement ambiguity. If one side's bits are all constant, these are precisely D0 (identical rows or identical columns). Otherwise normalize the row bits to u_1=0. For any two rows with different bits and two columns with different bits, their Δ has magnitude 2; its sign depends on the order of the two different row bits and the two different column bits. If the row bits contained both an increasing and a decreasing different-bit pair, one would give positive Δ with any nonconstant column pair. Thus a balanced Monge matrix with nonconstant rows has row bits nondecreasing (u_1=0), with one cut position. The same condition then forces all column bits v_j nondecreasing, with one cut position. Conversely these monotone row and column bit sequences give Δ≤0. There are rs such nontrivial choices. This proves the intersection count D0+rs and the union formula.

For p=1 or q=1 all sign matrices are balanced and Monge, and the same formula with r=0 or s=0 gives 2^(p+q−1), as expected. In the balanced square p=q=m, the nonbalanced Monge possibilities are only O(m² 2^m) plus lower terms, whereas all balanced signs number 2^(2m−1). Thus the exact noncoherent sign possibilities in such a grid have only a much smaller combinatorial entropy; this follows from curvature concentration, not an empirical coverage fraction.

## 6. Exact four-switch bound for all reachable states and terminal reach

Use the separate incidence graph of a wire arrangement, with 0-cost movement along a directed wire and cost1 for switching at a contact, as in the fully-crossing four-local packet. For a small subgrid with at most three rows and three columns, enumerate every binary sign matrix and retain all no-self cases by literal BFS. The independent 0/1 integer state-distance computation gives **every reachable literal incidence state or old sink distance at most four switches**. This is an exact finite local lemma: all 1×1 through 3×3 sizes are checked, total sign assignments in each exactly 2^(pq). It is not a sampling result. The complete replay records histograms of maximal state and old sink distances.

Now take any no-self p×q grid. All its induced subgrids are no-self. Inductively, along any directed path from a fixed old source x, every visited incidence state has a route from x with at most four switches. Ordinary movement preserves the bound. At any switch take the at-most-four-switch route to its predecessor incidence by induction. Its switch sequence alternates between row and column wires, so it uses at most five wires, at most three in the source's group and two in the other (or fewer). Add the next target wire: this uses at most **three rows and three columns** in total, since an actual switch always goes to the opposite group. Retain those wires as a subgrid; the predecessor route and final switch contact are preserved exactly. That subgrid is no-self and the finite lemma gives an at-most-four-switch path to the target incidence. Lift it to the full grid using retained transport, as before. Terminal arrival at an old sink is ordinary movement along the last wire and preserves the bound. The induction gives the result for any finite directed walk.

This yields an exact old reach formula: for a no-self full grid, its learned old relation is the union of the learned old relations of all induced subgrids with at most 3 rows and 2 columns, or at most 2 rows and 3 columns. A route of at most four switches uses at most that number of wires, so every learned old edge already occurs in one such subgrid. Conversely every such edge lifts. The bound four is sharp even on 3×3: the Monge matrix

    [ [0,1,1],
      [0,0,0],
      [1,0,0] ]

has old reach from the left endpoint of its first row to the right endpoint of its third row whose minimum switch cost is exactly4 (the native separate incidence distances explicitly certify that pair). Hence the terminal reach bound here is not simply the two-switch bound of the fully crossing family. These are complementary exact local mechanisms.

The same small-grid lemma also supplies an independent route to 2×2 no-self sufficiency if desired: any grid with all 2×2 restrictions no-self has every induced ≤3×3 restriction no-self, by the exact finite 3×3 table. The same global switch-prefix induction then applies, and any self would have a ≤4-switch witness on at most five wires in one such small subgrid, a contradiction. The main proof in Sections 3–4 is stronger mathematically because it exposes the Monge/cut and geometric curvature structure without such an argument; the additional finite-distance lemma yields the exact old reach bound.

## 7. Native exact controls

The independent replay enumerates all sign matrices through 2×2, 2×3, 3×3, 3×4, 3×5 and 4×4 (default), testing condition (L), exact cut/Monge class, closed sign count, and literal BFS on every matrix (including all invalid ones). It independently constructs actual convex-chord rectangular crossing networks with comparison-pole rotations, checks outer face/Euler and compares their old relation to a separately indexed rectangular grid literal BFS. Large valid signs are generated from cloned smaller binary Monge matrices, independent balanced row/column gauges, and double-corner Monge arrangements. The finite switch-cost lemma uses an additional incidence-state 0/1 graph rather than the collapsed contact BFS.

Default matrix counts:

|p×q|all signs|no-self|balanced XOR|Monge|intersection|
|---|---:|---:|---:|---:|---:|
|2×2|16|12|8|11|7|
|2×3|64|30|16|26|12|
|3×3|512|78|32|64|18|
|3×4|4096|176|64|140|28|
|3×5|32768|372|128|290|46|
|4×4|65536|386|128|297|39|

All classifications and exact formulas agree. Large grid controls include 1,000 valid matrices through 26×26, and 306 actual physical signed comparison networks totaling 36,568 paid pairs and 276,798 plane darts, with exact old reach agreement. The separate small-grid switch bound and sharp old endpoint pair are explicit in the result.

Only ordinary B5 signed geometry is involved; no external conjecture resolution or general ambient-H price conclusion is made.
