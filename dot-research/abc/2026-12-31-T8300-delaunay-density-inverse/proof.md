# Expected Delaunay density is necessary for free 3D ball-net hardness (and not sufficient)

This is a bridge from the free C1/C3 strong-net problem to actual geometric graph complexity, hence to one A1/ANN geometric primitive. It is independent of bit precision and of the canonical PT construction. It does not imply high-dimensional ANN latency or precision results.

## 1. Distribution-sensitive strong-net theorem

Let P be a set of N physical points in general position in R³ (no four coplanar, no five cospherical). Let k∈{1,…,N}, R=N/k, and let S_0 be the genuine Bernoulli subset of P at sampling probability 1/k. Denote by
                     D_k(P)=E[e(DT(S_0))]
the expected number of edges in the usual real Delaunay graph of that random subset (for subsets of size ≤3 use all unordered pairs). Then the minimum strong net for all actual ball traces of at least k labels satisfies
          τ_k(P) ≤ C R min{k, 1+ln(2+D_k(P)/R)}.                 (1)
There is one absolute constant, and the same law holds for open or closed balls. It improves the generic logarithmic bound whenever this expected actual graph is sparse. In particular τ_k(P)≥c R ln R along a free hard sequence with R→∞ forces
                     D_k(P) ≥ R^(1+δ(c))
for all sufficiently large R. This is a necessary superlinear expected genuine Delaunay complexity at the natural sample scale R, not simply an adversarial restriction with many edges.

For non-GP stocks the theorem holds for the Delaunay graph of any sufficiently small GP perturbation preserving their finite original trace system; it is not asserted for an arbitrary tie-breaking with fewer edges. No perturbation is used for the stated GP theorem.

## 2. A physical four-conflict-cover lemma

There are finitely many distinct traces of balls on P. Fix one actual bounded sphere representative for each distinct trace, making it strict by an arbitrarily small radius adjustment when appropriate (nonempty open/closed traces permit this on a finite stock). For every possible trace with at least k≥1 labels, retain a representative with the same exact trace. Choose a fixed original seed p_*∈P. Introduce four far-away generic scaffold points enclosing P in the interior of their tetrahedron. Choose them so far that every fixed representative's center is strictly closer to every original stock point than to any scaffold point, and all scaffold points miss every representative. All GP conditions can be maintained by small generic changes. This is solely an auxiliary proof device, never an extra hitting label.

For an original sample S containing p_*, augment it by the four scaffold points to obtain S^+. A true representative ball missed by S has center c. Increase its radius exactly to distance(c,S^+) (possibly no increase). The nearest site s can be chosen from S, never scaffold. Every original true hit is strictly inside this enlarged tangent ball.

The physical Voronoi cell of s in S^+ is a bounded polyhedron because s lies strictly inside the convex hull of the four scaffold points. Its vertices are genuine empty circumsphere centers, each tangent to s and three other sample/scaffold sites by general position. The center c in this cell is a convex combination of at most four actual vertices v_i by Carathéodory. At any p∈P the inside-positive power of the tangent sphere at a variable center z is
                F_z(p)=||s−z||²−||p−z||²
                       =2 z·(p−s)+||s||²−||p||²,
affine in z. Therefore F_c(p)>0 implies F_{v_i}(p)>0 for at least one of the at most four vertices. In particular every true hit of the original missed ball is inside one of those four genuine empty circumspheres (its corresponding conflict list consists of original P labels strictly inside that sphere).

One conflict list contains ≥k/4 actual true hits, regardless of how large its other parts are. If for every Delaunay tetrahedron with conflict set C of size q≥k/4 we insert a physical (k/(4q))-net of all original ball ranges on C, then all k-heavy missed original queries are hit. The standard constant-VC net bound provides that local repair at cost at most
                           C_1 (q/k) ln(2+q/k).                (2)
All samples and repairs consist of real P labels. No proxy labels or weak net points are used. This also works for an originally closed query by the fixed strict trace representative.

## 3. Exact occurrence probabilities and the expected repair

For k=1 use all N labels; assume k≥2 henceforth. Use independent Bernoulli sampling of the remaining N−1 original points with probability p, always keeping p_*. The scaffold is always present. For any set T of four actual sites among P and scaffold, take its unique circumsphere. General position implies no fifth incident site. If some fixed site not in T is strictly inside that circumsphere, T can never be a Delaunay tetrahedron and we ignore it. Otherwise let h∈{0,…,4} be the number of nonfixed original support sites of T, and q the number of nonfixed original sites strictly inside its circumsphere. The exact independent event probability that T is a tetrahedron of DT(S^+) is
                       P_p(T)=p^h(1−p)^q.                     (3)
No approximate radius calculation or abstract sign matrix enters (3). Put p_0=1/k and p=t/k with 2≤t<k. Then
      P_p(T)/P_{p_0}(T) ≤ t⁴ exp(−(t−1)q/k).
Indeed the support exponent h≤4, and (1−p)/(1−p_0)≤exp(−(p−p_0)). For q/k≥1/4, bound the local VC cost (2) times this ratio by
                      C_2 t⁴ exp(−(t−1)/8).
This follows by splitting the exponential in two; for t≥2, x ln(2+x) exp(−(t−1)x/2) is uniformly bounded on x≥1/4. Summing over all physical T therefore gives
       expected total repair ≤ C_2 t⁴ exp(−(t−1)/8) D_aug,
where D_aug is the expected number of tetrahedra in the genuine augmented sample triangulation at p_0. No assumption on conflict lists being independent of one another is needed.

The augmented Delaunay triangulation has exactly the four scaffold vertices on its hull. If it has V vertices, E edges, and T tetrahedra, Euler's equality and double counting triangular faces give T=E−V−1≤E. Its original-to-original edges are a subset of the true Delaunay edges of S: simply remove the scaffold from their empty-ball certificate. The edges involving scaffold number at most 4|S|+6. Adding the fixed p_* to the original p_0 Bernoulli stock cannot create a Delaunay edge between two old points (an empty witness sphere would also be empty before insertion), and introduces at most |S_0| new edges. As E|S_0|=R,
                      D_aug ≤ D_k(P)+O(R).                     (4)

Choose t=C_3[1+ln(2+D_k(P)/R)] with a sufficiently large absolute C_3. If t≥k/2 then all N labels cost at most 2tR as well as N. Otherwise p=t/k<1/2, and (4) and the exponential repair bound show expected repairs O(R). The expected primary sample size is ≤1+tR. Thus some finite realization has total strong-net cost O(R[1+ln(2+D_k(P)/R)]). Combine with using all N to obtain (1).

The lower bound for D_k(P) in any full-log hard sequence follows directly by taking logarithms in (1). The relevant Bernoulli samples have mean size R. This is an expectation theorem, not a high-probability claim that each sample is dense. The contribution from sizes outside any fixed sufficiently broad multiplicative R-window is negligible even for arbitrary N/R: e(DT(S_0))≤|S_0|²/2 and the binomial squared-size tails are O(R² exp(−cR)), by the exponential-moment bound. Thus rare unusually large samples cannot alone explain the polynomially superlinear expectation.

## 4. Strong physical converse failure on the moment curve

The Delaunay density necessary above is very far from sufficient. Take N distinct real parameters t and the genuine moment curve p(t)=(t,t²,t³). Every pair a≠b of parameters has an actual ordinary sphere whose only incident data sites are p(a),p(b), with every other site strictly outside. To prove this without combinatorial abstraction, let f(t)=t²+t⁴+t⁶ and H(t) its unique real cubic Hermite interpolant matching f and f' at a and b. Since f^(4)(t)=24+360t²>0, the two-node Hermite remainder gives
                  f(t)−H(t)>0 for t∉{a,b},
with equality at a,b. This polynomial is exactly the Euclidean power of some ordinary sphere on this curve: write H=h_0+h_1 t+h_2 t²+h_3 t³, choose center (h_1,h_2,h_3)/2, and squared radius ||center||²+h_0. The equality at two distinct points forces this radius square to be positive. The witness is strictly empty of every other curve point, including in any subset. Hence for every sampled subset the genuine Delaunay graph is complete; in particular D_k(P)=N(N−1)/(2k²)=Θ(R²) for N≥2. The stock is GP: the three-coordinate Vandermonde determinant excludes four coplanar points, while five zero power values of f−H would force a point with zero fourth derivative by Rolle, impossible.

In contrast every ordinary ball trace on the same curve is the negative (or nonpositive) set of a degree-six polynomial with positive leading coefficient. It has at most three connected intervals on the parameter line (count each isolated nonpositive point as a component; each component uses at least two root multiplicities). Its sampled trace has at most three consecutive rank runs. Marking every floor(k/3)-th rank, for k≥3, hits any k-heavy trace: at least one of its runs has length ≥ceil(k/3). For k<3 use all N. Thus τ_k(P)=O(R), despite maximal quadratic Delaunay density.

This counterexample is an important limitation of graph-size-only ideas. A universal equivalence between ball-net hardness and Delaunay density is false; any deeper A/C theory must explain how costly conflict lists overlap or organize across scales, not merely count edges. The expected-density necessity is nevertheless a geometric diagnostic that any purported full-log small-coordinate hard stock must satisfy. It has no direct claim about HNSW graph memory, high-dimensional query execution, or actual ANN throughput.

## 5. Independent exact physical replay

check.js regenerates genuine integer 3D GP stocks with generic exterior scaffold. It evaluates true rational circumsphere powers by Cramer's rule for 1,540 physical tetrahedra. Over 448 original sample subsets it checks actual augmented Euler identities and 4,123 physical original-edge containment comparisons. It independently sums exact Bernoulli event weights from those sample subsets and from physical circumsphere support/conflict sets (18 complete probability identities); 1,938 support-ratio exponent comparisons. For 67 missed true query balls it finds actual convex combinations of four physical Voronoi vertices by integer homogeneous Cramer calculation, checks 268 exact barycentric reconstruction identities, covers 158 actual query hits and checks the four-conflict pigeonhole each time. The counterexample computes independently 607 actual pair-sphere Hermite centers and radii, testing 14,472 strict outside incidences. It checks 13,440 actual curve ball powers and 9,098 strong-net rank tests. All arithmetic in these geometric controls is integral/rational, no floating geometry. These controls corroborate the identities and examples; asymptotic (1) rests on the proof, not finite tests.
