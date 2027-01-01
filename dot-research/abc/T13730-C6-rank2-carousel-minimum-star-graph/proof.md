# C6 — complete global geometry of the rank-two Gale minimum-star graph

## 1. The theorem

For N=2m+1≥5 and d=N−3=2m−2, consider every actual labeled GP neighborly d-polytope chirotope modulo overall orientation reversal. Its minimum-distance graph joins vertices exactly when their projective Hamming distance is 3 (the sharp absolute minimum N−d). This entire graph, for EVERY N of this form, is exactly the graph of cyclic orders of N distinct labels modulo rotation and reversal, with a move exchanging adjacent labels in the cyclic order.

Consequences:
1. It is connected and N-regular with exactly (N−1)!/2 vertices and N(N−1)!/4 edges. This proves full labeled actual minimum-star graph connectivity in this complete excess-three dimension family, not just small finite parameter grids.
2. It is bipartite if N≡1 mod 4; if N≡3 mod 4, its exact odd girth (shortest odd cycle length) is m²=(N−1)²/4. In particular the first odd topological obstruction grows quadratically.
3. Its exact graph metric is the finite balanced ternary affine inversion formula in Section 4, valid for all N without a geometric realization oracle.
4. Between actual states, write h for projective chirotope Hamming distance, and s for minimum-star graph distance. Then h/3≤s≤3h. The two metrics are uniformly equivalent in this complete rank-two model.

This concerns endpoint chirotopes with actual realizations. We do not assert that the displayed star path transports every fixed coordinate realization continuously by moving one label, or that arbitrary higher Gale ranks have the same graph.

## 2. Actual rank-two balance is exactly a cyclic regular tournament

Take any real uniform balanced Gale transform G=(g_i) in rank two of an actual GP neighborly even-dimensional polytope. All g_i are nonzero; no two are parallel (even antiparallel), by uniformity. Sort their directions cyclically around the origin. For any label i exactly m among the other 2m vectors have positive determinant det(g_i,g_j), by perfect balance. They form the first m successors in this cyclic order, because a positive determinant is precisely the open angular half-circle after g_i. Thus the oriented pair comparison is the cyclic regular (carousel) tournament T on positions 0,...,2m:

    i → j iff 1 ≤ (j−i mod N) ≤ m.

Conversely every labeled cyclic order gives an actual rank-two Gale configuration with this determinant tournament: equally spaced unit directions in the designated order have no parallel pairs when N is odd, have exactly m successors in the positive half-plane, and sum zero. The affine kernel gives actual GP neighborly d=N−3. One may also use the rational uniform perfectly balanced vectors and positive weights from the preceding rank-two third-distance proof; relabeling their actual cyclic order realizes any prescribed order. These are actual original polytopes, not mere abstract oriented matroids.

The tournament determines the cyclic order uniquely. For positions at shorter circular distance k (1≤k≤m), the two out-neighborhoods have intersection of size m−k, directly from the two half-length cyclic intervals, since each interval is shorter than half the odd circle. Hence the unordered adjacent pairs are exactly those with common out-neighbor count m−1. These pairs recover the underlying cycle. The edge orientation between adjacent positions distinguishes its direction (every successor is an outneighbor). So tournament isomorphism automorphisms are precisely the cyclic rotations. Global reversal of every pair sign reverses the cyclic order (reflections), and no oriented class has an additional symmetry with labels fixed. The complementary-minor identity identifies the Gale projective pair Hamming distance exactly with the original primal projective basis-sign Hamming distance. Therefore the state space is precisely the labeled cyclic-order space modulo the dihedral group D_N, of size N!/(2N).

## 3. EXACT characterization of every minimum edge

Suppose two actual balanced tournaments differ in exactly three directed pair signs after orientation alignment. Each vertex has the same fixed outdegree m. Consequently the directed changed edges in the OLD orientation have equal entering/exiting counts at each vertex (since all of them reverse). With three distinct edges this is necessarily a directed triangle. Choose A,B,C in the OLD forward circular order. For a directed triangle their cyclic gaps a=dist(A,B), b=dist(B,C), c=dist(C,A) satisfy a+b+c=2m+1 and 1≤a,b,c≤m. Indeed all three clockwise edges must point forward or all three backward; the latter requires all gaps >m, impossible.

Assume one gap c is between 2 and m−1 inclusive (rotate triangle labels to make it c). Set A at position 0, B=a, C=a+b. In the OLD tournament A's out-neighborhood is exactly the contiguous interval of positions 1,...,m, and B belongs to it. The OLD inequality b≤m gives

    a = (2m+1) − (b+c) ≥ m+1−c.

After reversing the directed triangle, A loses only B and gains only C. Its retained old out-neighbors x≤m−c form a NONEMPTY earlier part (since c≤m−1), none equal to B by the inequality. Its retained old out-neighbors y>m−c form a NONEMPTY later part, because that range has c≥2 members and only B is removed. For any such chosen x,y, their three comparisons in the new out-neighborhood are

    x→y (since 1≤x<y≤m),
    y→C (since the forward angle-class gap from C to y is c+y>m),
    C→x (since c+x≤m).

These three signs are unchanged by the triangle flip, as x,y are neither A,B,C. Thus the new out-neighborhood contains a directed triangle. But every out-neighborhood of an actual cyclic regular tournament is a transitive linear order: it is exactly a consecutive block of m positions, with all pairwise forward gaps ≤m−1. Contradiction. This is a genuine geometric-rank-two obstruction; arbitrary regular tournaments were not assumed to be all realizable.

It follows that every gap is either 1 or m. As m≥2 and their sum is 2m+1, the gaps are precisely a permutation of (1,m,m). Such a triangle has a unique adjacent cyclic pair, say A=i,B=i+1, with third C=i+m+1 mod N. Exchanging A,B in the cyclic order reverses exactly those three directed edges and NO OTHERS: their outgoing blocks shift by one, so among all other labels only C changes relations to A and B, while A versus B reverses. This yields a new actual carousel order.

Thus every actual minimum neighbor is exactly one cyclic adjacent exchange, and every exchange yields a minimum neighbor. The N exchanges produce distinct triangle supports (their unique gap-one pairs differ), and no two distinct three-edge supports can be complementary because binom(N,2)>6. The minimum graph is simple and N-regular. Adjacent exchanges on an ordinary line already generate every permutation, hence the cyclic-order quotient graph is connected.

## 4. Complete exact affine inversion metric

Represent the source cyclic order by labels 0,...,N−1 in that order. Let π(i)∈{0,...,N−1} be the assigned target position of token i in one chosen representative of the target (so π is a permutation). Ordinary cyclic adjacent token swaps on the N-cycle move from the source to this target position assignment. Allow all target representatives π' = sπ+a modulo N, where s=+1 or −1 and a is a cyclic shift, to model the dihedral quotient.

For a single chosen target position permutation π', consider its affine lifts f:Z→Z:

    f(i)=π'(i)+N k_i, 0≤i<N,
    f(i+N)=f(i)+N,
    Σ_i k_i=0.

Because the residues are a permutation, f is a bijection of Z; the zero-sum constraint is equivalent to Σ_(i=0)^(N−1) f(i)=N(N−1)/2. The ordinary cyclic neighboring position swap at residues j,j+1 (including N−1,0) lifts to concurrently swapping all consecutive integer indices j+lN,j+1+lN, l∈Z. This is a periodic bijection with zero affine sum constraint, preserved under compositions. In the wraparound case its action on the displayed f-array swaps f(N−1) and f(0)+N, with new f(0)=old f(N−1)−N. This explains exactly how a finite cyclic swap sequence lifts.

Define affine inversion number as the number of inversion pairs (x<y, f(x)>f(y)) modulo simultaneous index translation by N. This is finite since f(i+N)=f(i)+N. For each i<j between 0 and N−1, the possible classes involving those two residues come from i<j+lN, l≥0 or from j<i+lN, l≥1. Since f(j)−f(i) is nonzero modulo N, these count in total exactly |floor((f(j)−f(i))/N)|. Sum over all base pairs to get

    L(f)= Σ_(i<j) |k_j−k_i − 1[π'(j)<π'(i)]|.

A lifted neighboring exchange changes L by precisely one, removing the inversion class of its adjacent indices when it is a descent and adding it otherwise. To see there are no hidden changes, the swap on indices preserves the relative order of ANY pair except the periodic translated copies of its own adjacent pair; the other pairs correspond bijectively under the swap and retain inversion status. These exceptional translated copies form one inversion class. Whenever f is not increasing, there exists an adjacent descent; if all adjacent indices increase, f is a strictly increasing bijection Z→Z, so f(i)=i+c, and the affine sum rule forces c=0. Hence the algorithm repeatedly taking an adjacent descent sorts every lift to the identity in exactly L(f) steps; projection gives a valid finite cyclic swap sequence.

Conversely any finite cyclic swap sequence from target π' to the source identity can be lifted BACKWARDS from the affine identity by the corresponding adjacent position exchanges. It produces some affine lift of π' with zero affine sum, and its L is at most the number of swaps (one-step change bound). Thus the exact cyclic swap distance to π' is min L(f) over all balanced integer shifts k. A walk in the cyclic-order quotient lifts to a cyclic swap path by starting at a representative and selecting the corresponding adjacent pair at each step (rotations/reflections preserve adjacency). Its final representative is one of the 2N permitted target permutations. Conversely all such cyclic swap paths project to graph paths. Therefore we take the minimum over those target representatives as well.

The infinite lift minimization has the following exact finite compression. If a balanced integer vector k has gap M−m0≥3 between maximum and minimum, pick one maximizing index A and one minimizing index B and change k_A→k_A−1, k_B→k_B+1. The single A,B absolute term decreases EXACTLY 2: its signed position difference in magnitude starts at ≥3, and even after the move is ≥1, so the offset 0/1 cannot reverse its direction. For any other index C, at least one of its distances in k-value to A or B is at least 2. Moving that extremum one unit inward towards k_C decreases its corresponding absolute term exactly one (again the offset 0/1 cannot cause a reversal). The other affected term is 1-Lipschitz and can increase by at most one. Thus the net change for the two C-pairs is ≤0. All other terms are unchanged, so L strictly decreases by at least 2 while preserving sum zero. Starting from any lift, iterating this argument must stop and leaves gap≤2. An integer vector of sum zero and gap≤2 is either the all-zero vector or has values in {-1,0,1}: any nonconstant vector must contain a negative and a positive entry. This proves no optimal value is lost in the exact finite restriction.

Combining gives the theorem's metric formula:

    s = min_(s0=±1,a in Z/N,k in {-1,0,1}^N, Σk=0)
             Σ_(i<j) |k_j−k_i − 1[π'(j)<π'(i)]|,
    π'(i) = representative in 0..N−1 of s0 π(i)+a mod N.

The formula is exact and geometrically valid; no efficiency claim about finding its optimum for large N is required.

## 5. Quadratic odd girth and parity transition

In the full permutation space of cyclic token swaps, each adjacent exchange is a transposition and reverses permutation parity. Since N is odd every rotation is even; each reflection consists of m disjoint transpositions, hence has parity (-1)^m.

When m is even, all dihedral representatives of a state have the same parity, so the quotient is bipartite. When m is odd, the length of any odd closed walk in the quotient is at least the minimal number of cyclic adjacent swaps that reaches a reflection from the source identity: lift the walk beginning at the identity, its endpoint is in the dihedral group, and its odd parity excludes rotations. All reflections have the same cyclic token swap distance from identity because for odd N they are conjugate by a cyclic rotation (a cycle automorphism sends adjacent swaps to adjacent swaps). It suffices to compute it for π(i)=−i mod N.

For this reflection use affine lifts f(i)=−i+N k_i, with Σ_i k_i=N−1 from the affine normalization rule. (These k_i use −i rather than the residue representative, a harmless shift of notation.) The length formula now reads

    L(f)= Σ_(i<j) |k_j−k_i−1|.

Whenever k_i,k_j have the same parity their difference is even, so the absolute summand is at least one. Write e,o for the counts of even and odd k_i. Then L≥binom(e,2)+binom(o,2)≥binom(m,2)+binom(m+1,2)=m².

For equality let t be the odd member of {m,m+1}, set a0=(t+1)/2, c0=(t−1)/2, b0=N−t, and choose the sorted k-array with a0 entries 0, b0 entries 1, c0 entries 2. Its sum is b0+2c0=N−1 and its two parity counts t,N−t are m,m+1. Every same-parity term is exactly one (difference zero or two), and every opposite-parity term is zero (sorted difference one). Thus L=m² exactly, and the affine descent proof realizes a cyclic adjacent swap sequence of precisely this length to the reflection.

When m is odd, this projects to an odd closed walk of length m². Every odd closed walk in a simple undirected graph contains an odd cycle no longer than the walk. Conversely we proved every odd closed walk has length at least m², hence the actual graph's odd girth is m². For m even the bipartite proof suffices; the reflection distance m² itself remains valid as a metric fact in the nonquotiented full permutation space.

## 6. Uniform Hamming/graph metric comparison

Let h be the projective Hamming distance of two actual labeled balanced tournaments. Choose the global orientation of the target which realizes that smaller mismatch count. Each actual minimum graph edge changes three comparisons, so the projective Hamming triangle inequality gives h≤3s.

For the reverse, let h_r count mismatch pairs incident to label r. Some r has h_r≤2h/N. Cut the two oriented circular orders at that common label r; it sits first in both linear lists. In each list the next m labels are r's out-neighbors and the last m are r's in-neighbors. Exactly h_r labels change their membership between these two blocks. For every pair of labels whose block memberships are both unchanged, relative linear order can reverse only if they lie within the same block (otherwise it is fixed by the two blocks). Within one common block the tournament pair comparison itself gives that linear order, so inversions among such labels account for at most h. All pairs with at least one membership-changing label number at most h_r(N−1), an upper bound even including pairs that cannot invert. Therefore ordinary linear adjacent sorting transforms one circular list to the other with at most h+h_r(N−1)≤3h inversions/swaps; these are also legal cyclic swaps. Thus s≤3h. This comparison is uniform, although the best constants and exact all-N diameter are not claimed here.

## 7. Exact independent finite controls

check.js is standalone, with no external data or numerical solving. For N=5,7,9 it independently enumerates the full labeled cyclic-order quotient graph by BFS (canonical representative starts at label zero and chooses lesser of its two orientations). It verifies every root-to-state projective tournament Hamming distance directly and confirms the complete minimum-neighbor equivalence and exact degree N, as well as universal metric comparison. Vertex-transitivity follows by arbitrary label permutation, so root distances supply all graph-distance possibilities and diameter at these finite N; a shortest odd cycle can be transported to include the root, so same-parity edge checks in BFS give its exact odd girth. The exact finite counts are:

| N | vertices | edges | degree | diameter (finite control) | odd girth |
| --- | ---: | ---: | ---: | ---: | --- |
| 5 | 12 | 30 | 5 | 3 | infinite |
| 7 | 360 | 1260 | 7 | 6 | 9 |
| 9 | 20160 | 90720 | 9 | 11 | infinite |

Compare the new exact affine inversion formula using all balanced ternary shifts and all dihedral target representatives against every distance at N5 and N7, and 31 deterministic BFS positions at N9 (403 total metric checks). Every check matches. The same checker constructs and performs exact affine adjacent-descents to sort the reflection from the displayed three-layer k arrays at every odd N=5,...,51, all ending at the affine identity in exactly m² steps. control.json records each full census distribution and every reflection check. All are exact integer finite computations, serving only as supplementary checks of the analytic all-N proof.

The theorem is a complete rank-two model; it is not a claim of general-rank realizability, all-N chirotope spectrum, or unrestricted facet-independent-set C6 resolution.
