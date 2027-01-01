# Refutation of the straight-line Pascal partition, and unbounded separator complexity

**This refutes PL**, the stronger straight-line partition conjecture of sector-pascal-line-partition-conjecture. It does not refute the unrestricted vertex partition P or the sector cardinality conjecture. In fact the stocks here are ordinary B-only, so their unrestricted Pascal partitions follow already from the classical cup-cap induction. The obstruction comes from geometry of the separator, not from needing negative C edges, unusually large cap rank, or difficulty of finding a combinatorial partition.

## 1. Explicit physical 24-point counterexample

Before a common shear, define three local eight-vertex polygons by the following integer coordinates (in increasing X order):
    Q_1 = ((0,0),(100,-599),(102,602),(200,-498),(202,504),(300,-297),(302,306),(400,0));
    Q_2 = ((0,0),(100,-299),(102,302),(200,-498),(202,504),(300,-297),(302,306),(400,0));
    Q_3 = ((0,0),(100,-299),(102,302),(200,-498),(202,504),(300,-597),(302,606),(400,0)).

Translate Q_i by the respective centers
    c_1=(0,0), c_2=(10^12,10^6), c_3=(2·10^12,3·10^6),
and take their union. Finally shear all points by (x,y)↦(x,y+1000x).

The lower chain of Q_i has four edges, with its unique lowest vertex after i edges; the upper chain has four edges, with its unique highest vertex after i edges. The endpoints are shared and all other y coordinates are strictly negative or positive as appropriate. Their strict convexity is immediate from the displayed slopes and is independently checked in the verifier. Each Q_i is a strictly convex octagon. All nonzero positive internal slopes exceed 1/400, while every intercluster slope lies strictly between 0 and 1/400. The only horizontal local edge is the chord between the two extreme endpoints.

The rank calculation in Section 2 proves global ordinary cup and cap maxima exactly four. The union therefore has largest convex subset size exactly eight: the upper/lower strict boundary chains of any convex polygon have edge counts summing to its vertex count, so both global maxima bound it by eight; each local octagon attains eight. The native verifier independently computes all actual integer pair/triple ranks, the common-endpoint maximum, and 2,024 GP triple determinants, confirming these assertions. The shear makes every slope strictly positive and does not change X order or any triple orientation. Hence all pairs are B, d=1 holds trivially, and the second-view Y-cup maximum is the ordinary X-cap maximum (reciprocal slopes reverse their order). This is a physical sector stock with (a,b,K)=(4,4,8) and even whole X-cap=4, below the D2 extra-cap limit 5.

Any Pascal partition must avoid a convex eight-subset in either part. It must therefore assign both colors to each of the three octagons. A strict separating line, pulled back through the shear, would have to meet each of their convex hulls. All three hulls are within Euclidean radius R=1000 of their respective centers. Suppose a line with unit normal nu=(u,v) met all these disks. Then the center projection differences from c_1 are at most 2R in absolute value. Subtracting the c_2 condition twice from the c_3 condition gives
    |v|·10^6 ≤ 6R,
so |v|≤0.006; using c_2 gives |u|·10^12≤2R+10^6|v|≤8000. Thus u²+v²<1, contradiction. No line can induce a valid Pascal split.

This counterexample satisfies n=24, far below the binomial bound binom(8,4)=70. It explains why near-extremal random rank fits often admit valid straight separators: the geometric obstruction does not require a cardinality violation or sharp census.

## 2. General convex-cluster rank theorem

Let m≥1 and integers a,b≥m+1. For each i=1,...,m, choose a strictly convex K=a+b vertex polygon Q_i with left and right endpoint at y=0, lower chain of a edges strictly decreasing in y for the first i edges and strictly increasing for the remaining a−i, upper chain of b edges strictly increasing in y for the first i and strictly decreasing for the remaining b−i. All lower internal vertices have y<0, all upper internal vertices y>0, and all nonendpoint heights distinct. Such rational polygons exist: choose strictly increasing negative slopes followed by strictly increasing positive slopes on the lower chain with total weighted displacement zero; analogously strictly decreasing positive then negative slopes on the upper chain. Use positive x increments, and perturb the interior x/y coordinates slightly within the strict inequalities to remove equal coordinates and ensure no repeated interior heights. Both chains combine to a strictly convex polygon. The shared endpoints remain fixed.

For any such polygon an X-cup has all its internal vertices on the full lower hull. Indeed at an upper hull vertex with X between its two chain neighbors, the segment joining those neighbors lies strictly below that vertex (upper hull concavity and strict convexity); this contradicts an internal cup turn. Similarly all internal cap vertices must lie on the full upper hull. Therefore the full cup and cap maxima are exactly a and b, respectively.

More specifically, the following exact strict-sign ranks hold:
    negative-only cup = i, positive-only cup = a−i,
    positive-only cap = i, negative-only cap = b−i.

For the negative-only cup, every internal vertex must have a strictly lower later vertex. A lower-chain vertex at or after the unique minimum has no strictly lower later vertex in the whole polygon, including endpoints and upper hull. Thus its internal vertices belong to the i−1 vertices strictly before that minimum, and the total length is ≤i. The lower decreasing prefix attains i. For the positive-only cup, every internal vertex has a strictly lower earlier vertex, so it belongs strictly after the minimum and the upper bound is a−i, attained by the lower increasing suffix. The upper-hull arguments reverse y and prove the two cap formulas. The horizontal chord joining the left/right endpoints cannot occur together with any other edge of an X-monotone chain. Thus if negative is replaced by nonpositive in these formulas, the same ranks hold because i,b−i≥1.

Now translate tiny homothetic copies of these polygons to centers c_1,...,c_m in increasing X order, with strict separation of X intervals. Choose the centers so every intercenter slope lies in (0,eta), where eta is smaller than the least positive edge slope inside any local polygon. For sufficiently small cluster scales, every intercluster slope lies in that same gap. All coordinates can be chosen rational and GP; e.g. use centers on a strictly convex positive power curve as in Section 3, so no three centers are collinear. Triples with two points in one cluster and one outside cannot be collinear because internal and intercluster slope ranges are disjoint. Triples in three distinct clusters inherit the strict center orientation for sufficiently small scales. Triples in one cluster are GP by strict convexity.

Any increasing-slope cup spanning distinct clusters with first cluster i and last cluster j>i has at most j−i intercluster edges. All internal edges in its first cluster must have nonpositive slopes (below the first intercluster edge), and all internal edges in its last cluster must be positive and above the intercluster gap. There can be no internal edge in an intermediate cluster, since its slope would lie outside the gap between its incoming/outgoing intercluster slopes. Consequently its length is at most
    i+(j−i)+(a−j)=a.
Likewise a cap can have only positive internal slopes in the first cluster and nonpositive in the last, so length ≤i+(j−i)+(b−j)=b. Single-cluster chains obey the same maxima. The actual global cup/cap maxima are exactly a,b, witnessed in every cluster. The maximum convex size is exactly K by the same argument as Section 1. Finally shear by a sufficiently large positive slope to ensure all edges positive, simultaneously preserving X order, orientation and convexity. We obtain a B-only extra-cap sector stock of mK labels such that each of the m clusters individually is a convex K-subset.

For completeness, these stocks always have an unrestricted Pascal partition: let A be all starts of full a-edge ordinary X-cups, and let B be the other points. Then B has ordinary cup≤a−1. A cannot have a full b-edge cap, because at its last vertex q a full a-cup starts. Comparing the last cap edge slope and first cup edge slope, either the cup extends left or the cap extends right, violating the global maximum. Thus A cap≤b−1. Since all edges are B after shear, these imply exactly the two desired sector subproblems (including their reduced convex limits and extra-cap conditions). This argument is the classical cup-cap partition, not a new proof of P on stocks containing C edges.

## 3. Unbounded geometric separator complexity

The preceding construction can require an arbitrary number of separating lines, and an unbounded polynomial degree, even though an unrestricted partition exists.

Fix a positive integer d and m≥D=binom(d+2,2). Choose centers
    c_j=(L j,H j^(d+1)),  j=1,...,m,
where H>0 and L is sufficiently large that all intercenter slopes are in the chosen gap (0,eta). These centers have strictly increasing X, positive slopes and strict convexity. In particular no three are collinear. Choose small cluster scales as in Section 2.

**Line arrangements.** Since no three centers are collinear, sufficiently small closed disks around them have the property that no line meets any three disks. This follows by compactness: if lines met disks of radii tending to zero around three fixed noncollinear centers, normalize their normal to length one and take a convergent subsequence of normals and bounded offsets, obtaining a line through all three centers. There are finitely many triples, so a common positive radius works. If a partition is specified by any arrangement of s lines, with arbitrary coloring of its open cells (and any boundary convention disjoint from stock points), each convex K-cluster must have both colors, and hence some line meets its convex hull. Each line can meet at most two clusters. Therefore s≥ceil(m/2). This defeats every fixed number of linear cuts independent of a,b.

**Polynomial threshold separators.** Any D centers are unisolvent for real polynomials of total degree ≤d. Indeed on c_j the monomial x^r y^s becomes L^r H^s j^(r+(d+1)s). For r+s≤d these exponents are pairwise distinct (since 0≤r≤d). A nonzero linear combination of D monomials with distinct nonnegative exponents has at most D−1 distinct positive roots: divide by the smallest power, differentiate, and apply Rolle's theorem inductively to the remaining at most D−1 terms. Hence a nonzero polynomial cannot vanish at D distinct positive j values.

For sufficiently small cluster scales, no nonzero polynomial of degree ≤d can have a zero set meeting any D cluster hulls. To see this, assume for some fixed D-subset there are polynomials with zeros in each corresponding shrinking disk. Normalize their coefficient vector in the monomial basis to Euclidean norm one. Pass to a convergent subsequence; the normalized limit is nonzero, and continuity of polynomial evaluation at bounded converging points makes it vanish at all D centers. Contradiction. Finitely many D-subsets give a common positive radius threshold, compatible with the earlier geometric constraints.

If a polynomial sign induces a valid Pascal partition, every cluster has both colors, so continuity along a segment joining opposite signs in that cluster gives a zero inside its convex hull. If a stock point is assigned a color by a zero convention, a cluster containing such a point already meets the zero set; the same necessity holds. Thus its zero set must meet all m hulls. No nonzero polynomial of degree≤d can do so. The final shear preserves polynomial degree under inverse substitution, hence the lower bound transfers to the actual B-only sector coordinates. Taking a,b≥m+1 and d maximal with binom(d+2,2)≤m proves a necessary degree Ω(sqrt(m)) along these stock families, not merely a failure of one-line separation.

The partition P remains combinatorial and may well hold universally for d=1. The theorem shows any inductive repair requiring a geometric separator of fixed descriptive complexity is false, even for the classical ordinary subclass.

## 4. Exact replay and history

The explicit three-octagon counterexample and a general m=2,...,8 rational polygon-bank construction are independently checked by the verifier. It computes all local sign ranks (including horizontal chord), all global cup/cap ranks and every triple determinant, and checks the ordinary unrestricted partition in Section 2. For the explicit example it also computes the common-endpoint convex maximum and the exact radius contradiction. The arbitrary-degree and unbounded-family results are the analytic proofs above, not inferences from finite tests.

The earlier sector-pascal-line-partition-conjecture packet is retained as historical conjecture and exact positive controls. Its assertion PL is now refuted; P and the actual sector cardinality bound are not refuted. Our earlier 33,792 exact positive extra-cap random stocks lacked this coordinated multiple-large-convex-cluster obstruction.
