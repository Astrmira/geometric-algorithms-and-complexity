# Exact sparse semi-local LCS oracle for inflated three-role clique capacities

**Proved algorithmic acceleration, not a cardinality theorem.** This is an independent implementation and audit of the sparse mixed-difference idea from a concurrent research pass. It accelerates the already proved exact threshold formula for arbitrary pair-generic normalized tropical roots (and thus actual planar triangular-hull stocks with exactly three copoints per inner root). No geometric input realization, ES bound, general macro composition, or new complexity-class result is asserted.

## 1. Coordinates and exact threshold objective

Write normalized tropical roots as (a,b,0), c=a−b; assume all a, all b, and all c coordinates are pairwise distinct. Replace each coordinate separately by its increasing rank in {1,...,N}. A root's three inflated role copies are mutually adjacent. For distinct roots x,y the copy (x,r) and (y,s) are compatible exactly when r is not the unique maximum-difference class of y at x, and s is not that of x at y. Same-role cliques are the following chains:
- role 0: increasing a, decreasing c;
- role 1: increasing b, increasing c;
- role 2: decreasing b, increasing a (the same chains as increasing a, decreasing b).
The chain orientation in role 2 is reversed just for the suffix/prefix oracle.

Cross-role conditions are exactly a_2 ≤ a_0, b_2 ≤ b_1, c_1 ≤ c_0 (subscripts denote the role of the endpoint). The inclusive equality case is important because copies of one root may coexist. Thus choose integer thresholds A,B,C in {0,...,N+1} and independently maximize each permitted pure-role chain:
  L0(A,C): a≥A, c≥C;
  L1(B,C): b≥B, c≤C;
  L2(A,B): a≤A, b≤B.
Any three such chains are compatible. Conversely all compatible chains admit common thresholds between their two sides, including empty-chain extremes, so for each external forbidden set E⊂{0,1,2},
  G(E) = max_{A,B,C} Σ_{r∉E} Lr.
Here G(∅)=G and g_r is the unconstrained maximum length of role r. We distinguish the global G from each g_r.

All three two-coordinate tables are suffix/prefix LCS tables. Let X,Y be two permutations of the N roots and define F(i,j)=LCS(X[i..N−1],Y[0..j−1]) for i,j∈{0,...,N}. For each role use the following (X,Y) orders (↑ increasing, ↓ decreasing): (a↑,c↓), (b↑,c↑), (b↓,a↑). With clip(t)=min(N,max(0,t)), the corresponding (i,j) are
  role0: (clip(A−1), clip(N+1−C));
  role1: (clip(B−1), clip(C));
  role2: (clip(N−B), clip(A)).
This verifies both coordinate reversals and inclusive threshold boundaries.

The semi-local LCS mixed-difference machinery below is classical in spirit; see A. Tiskin, "Semi-local string comparison: algorithmic techniques and applications", https://arxiv.org/abs/0707.3619 . Our contribution here is to derive and check its precise application to the three-role simultaneous threshold objective.

## 2. Sparse mixed differences

Consider the grid DAG with horizontal and vertical unit steps of weight zero and diagonal unit steps of weight one exactly at equal permutation labels. F(i,j) is the longest-path weight from (i,0) to (N,j). For i<i' and j<j', paths from (i,0) to (N,j), and (i',0) to (N,j') meet. In the rectangle of these monotone paths their endpoints are interleaved on the boundary; equivalently their planar embeddings cannot be disjoint. The allowed diagonals are parallel and do not cross except at vertices. Swap tails at a common vertex to obtain two paths from the crossed endpoints with the same total weight. Hence
  F(i,j)+F(i',j') ≤ F(i,j')+F(i',j).
This argument also works with arbitrary nonnegative additive match weights.

At adjacent rows/columns define
  D(i,j)=F(i,j+1)+F(i+1,j)−F(i,j)−F(i+1,j+1)
for 0≤i,j<N. Each D≥0 is an integer in the unweighted case. The sum along row i is F(i,N)−F(i+1,N), which is 0 or 1 because a single label is removed. The sum along column j is F(0,j+1)−F(0,j), likewise 0 or 1. Thus D is a partial permutation matrix with exactly F(0,N)=g_r ones. Since F(N,j)=F(i,0)=0, telescoping reconstructs every value:
  F(i,j) = #{(u,v): D(u,v)=1, u≥i, v<j}.

To construct this sparse support without forming the full grid: compute all suffix values H[i]=F(i,N) by a backward Fenwick maximal-chain sweep on positions in Y. If H[i]=H[i+1], row i of D vanishes. For each of the at most g_r exceptional rows compute F(i,j),F(i+1,j), all j, by a forward sweep of Y; restrict to roots whose X-position is at least i or i+1, and use Fenwick prefix maxima of their X positions. Their difference is a monotone {0,1} sequence starting at zero and ending at one. Its single rising step gives v+1. Each sweep takes O(N log(N+1)) time and O(N) working storage. Total time is O(N(g_r+1)log(N+1)) and storage O(N+g_r).

## 3. Compress thresholds and maximize the coupled objective

Each support entry (u,v) contributes one to a rectangular domain in the two physical threshold coordinates. The exact change coordinates, including where the step ceases, are:
  role0: A=u+2, C=N−v+1 (both decreasing tests);
  role1: B=u+2, C=v+1 (decreasing B test, increasing C test);
  role2: A=v+1, B=N−u (both increasing tests).
For A, B, C separately collect these change coordinates from the two relevant roles, together with threshold 0, sort and deduplicate. Between consecutive captured coordinates every role's value is constant. The three compressed axes have O(G+1) entries because g_r≤G. Construct their three pairwise tables by rectangle-difference additions of each unit support and a 2D prefix sum; this costs O((G+1)^2) space and time, plus O(G log(G+1)) endpoint lookup.

For a fixed A and E, the objective as a matrix of B,C adds a B-only term, C-only term, and either L1(B,C) or zero. Since L1 is a suffix/prefix table with precisely these two axis orientations, this matrix has the same four-entry inequality of §2. Its rightmost maximizing C-index is nonincreasing with increasing B. To prove this, if a lower row's rightmost maximizer c' were strictly larger than an upper row's rightmost maximizer c, the four-entry inequality together with both max inequalities would force c' also to maximize the upper row, a contradiction. This remains true for any restricted contiguous row and column ranges.

Find all row maxima by divide-and-conquer: scan the middle row over its current column interval, then restrict upper rows to the interval from the maximizing index to its right endpoint, and lower rows to the interval from the left endpoint to the maximizing index. At each recursion depth, intervals overlap only at boundaries, so total scans O((G+1)log(G+2)). Over all A and the seven nontrivial masks E, cost O((G+1)^2 log(G+2)). Because G≤3N, this is within O(N(G+1)log(N+1)) for nonempty stocks. Return maximizing thresholds per mask; recover actual chain witnesses by one Fenwick longest-chain sweep with predecessor indices in each corresponding prefix/suffix rectangle, O(N log(N+1)) time per witness family. The complete unweighted exact oracle therefore uses
  time O(N(G+1)log(N+1)), space O(N+G²).
This can be substantially smaller than an uncompressed cubic threshold search when G≪N.

For arbitrary nonnegative additive weights w_r(x), the same Monge inequality, unrestricted threshold formula, row maxima algorithm, and Fenwick reconstruction remain true. However D need not be a unit partial permutation. The checker uses all N+2 threshold indices and computes all F rows in O(N²log(N+1)) time/O(N²) space in the weighted case; optimization remains within that bound. No claim of the sparse G complexity is made for arbitrary real weights, nor for nonadditive child profiles G_child(E) in a macro composition.

## 4. Independent reproducibility

Run node check.js (fixed integer pseudorandom seed). Compare control.json. All accepted stocks are pair-generic. The code independently compares every role table entry via sparse reconstruction against full suffix/prefix row sweeps, compares all eight capacity masks against exhaustive triple-threshold optimization, and for small stocks against an exhaustive subset oracle that charges every selected root its allowed roles determined directly by pair classes. It also checks every adjacent Monge inequality, reconstructs actual maximizing role chains and verifies their pairwise compatibility whenever at most 200 copies (large witnesses have chain/threshold checks), checks weighted additive cases, and tests exact balanced three-level structured stocks with N=k³ and G=3k.

The result is 762 unweighted stocks, 937,692 full table comparisons, 781,572 unweighted Monge checks, 6,096 exhaustive threshold mask comparisons, 1,984 direct subset mask checks, 6,090 reconstructed mask witnesses and 158,503 direct witness compatibilities. The weighted additive control has 104 stocks, 19,656 Monge checks and 1,408 direct mask checks. At N=27,000,G=90 the three sparse matrices each have only 30 entries and each compressed axis 61 values; 180 exceptional-row sweeps and 161,347 score evaluations suffice. These are operation counts, not hardware latency measurements.

The global cardinality conjecture for three-copoint stocks and general three-color macro anti-blocking volume superadditivity remain unproved. The latter involves a different, nonadditive clique-profile objective; one must not use this fast oracle as if it had solved that composition.
