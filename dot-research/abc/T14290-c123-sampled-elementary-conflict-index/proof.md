# 286. Sampled exact-or-approximate nearest-neighbor index with bounded elementary conflict lists

This theorem combines the sharp relative-clearance dictionary of 281–282 with a bounded-dimensional LP-type sampling argument and the small exact coverage certificate of 283. It provides a static sample-based nearest-neighbor search rule that either certifies an exact nearest neighbor or guarantees the prescribed approximation factor. The expected number of stored conflict incidences is near-linear in stock size for fixed dimension/clearance, and a single sample satisfies a uniform high-probability raw-vector distance-count bound over ALL queries. It is not a measured production index, not a claim of faster asymptotic fixed-dimensional ANN than the classical algorithms, and not a statement about conflict lists of arbitrary Delaunay cells.

Let P be N distinct points in fixed dimension d>=2, choose 0<eta<1, delta=1-eta, and let A=O_d(delta^(-(d-1)/2)) be the number of fixed angular samples of 282. Let Q be a uniformly random m-element subset of P (without replacement), 1<=m<=N. Store true elementary tangent balls or through-site open halfspaces from the 282 optimization, not their Voronoi-vertex/hull-facet replacements.

The key distinction is that the elementary region conflicts are controlled by the actual optimization's LP-type violators. Arbitrarily replacing these regions by larger true Delaunay cells need not preserve that conflict bound. We will not use such replacements in this theorem.

## 1. Elementary regions and their exact conflict membership

Fix p∈P, and write H for its N-1 original relative Voronoi inequalities, each labelled by a distinct other point q,

    2(q-p)·a <= ||q-p||².

For any optional subset R⊂H and any fixed sampled Lorentz direction (plus possible permanent narrow cone), solve the symbolic boxed problem of 282. Its exact eventual value and unique affine optimizer

    a_R(T)=a_0+T a_1

define a bounded-combinatorial-dimension LP-type problem on H, with dimension at most d. The hard box and any narrow cone are fixed independently of R. If a_1=0, retain the finite elementary ball B(p+a_0,||a_0||); its center is nonzero because the eventual positive Lorentz value is strictly positive. Otherwise retain the elementary open halfspace

    a_1·(z-p)>0.

Both regions are genuinely empty of the old sample labels R together with p. Indeed eventual feasibility gives the actual ball inequality for all constraints in R in the finite case, and gives nonpositive dot products with a_1 in the recession case. The through-site halfspace need not be an exposed hull facet of the sample: it can be any true empty supporting halfspace from that recession direction. For each retained region define its conflict list to be the ORIGINAL labels of P lying strictly inside it.

The LP-type violation predicate for a label q in the full set H is precisely whether its affine inequality fails at a_R(T) for all sufficiently large T. By the uniqueness/locality proof of 282 this is equivalent to a strict improvement of the abstract minimization value (a decrease of the maximal quadratic value) when adding q. In the finite case the condition is exactly 2(q-p)·a_0>||q-p||², which is precisely true ball conflict membership. In the recession case every true interior label satisfies (q-p)·a_1>0, which makes the leading coefficient of the constraint violation strictly positive and therefore is an eventual violator. Boundary labels with zero dot may or may not be eventual violators from the intercept, but they are NOT interior halfspace conflicts. Thus in every case the elementary conflict list is a subset of the LP-type violator set, and equality holds in the finite case.

Both actual region membership and eventual violation are exact arithmetic sign tests. In particular there is no numerical large-T approximation or weakening of strict emptiness.

## 2. Coverage of all sample-empty shrunk balls, without any rank assumption on Q

For p∈Q choose R=Q without {p} in every fixed angular program of 282, and collect its O_d(A) elementary regions. The bounded-cell envelope, constant-facet cone, midpoint determinant and direct symbolic unbounded analysis of 281–282 prove the following: if x is any query with p a true nearest sample site, D_Q=||x-p||>0, then the entire open ball B(x,eta D_Q) is covered by these elementary regions. The small subcover bound of at most d follows by the same inversion and Helly argument (all complementary halfspaces contain zero).

These elementary conclusions do not use pointedness or affine full-dimensionality of Q. Every relative Voronoi polyhedron of distinct labels contains zero strictly, even if it has lineality. Its finite box truncations are compact convex bodies with zero interior; every symbolic recession slope is a real feasible recession direction, and the direct radial-envelope proof of 282 section 5 remains strict. Pointedness in 282 was needed ONLY to decompose regions into actual full-dimensional Voronoi-vertex spheres and extreme hull-facet halfspaces. Here those decompositions are not performed. A nonzero lineality slope is allowed and yields an empty through-site halfspace with every sample point on or outside its boundary. Thus arbitrary nonspanning random subsamples are allowed. All nearest ties are handled by closed relative cells. If D_Q=0 the nearest original point already has distance zero and no shrink coverage is needed.

## 3. A finite-population expectation and tail for one LP-type optimizer

Let M=|H|=N-1, r=m-1, and choose a uniform r-subset R of H. Denote the complete eventual violation set of its optimizer by V(R)⊂H without R. Every subset has an inclusion-minimal basis of size at most d. For r<M the standard sampling exchange identity gives

    E |V(R)| <= d (M-r)/(r+1).                                   (1)

For completeness, count pairs (R,q), |R|=r and q∈V(R). Write T=R union {q}. Then q is an extreme label of T: removing it changes the abstract value. Every extreme label belongs to every basis of T, because retaining a basis omitting q would retain the value. So each (r+1)-subset T has at most d such labels. Dividing the pair count by the number of size-r subsets yields (1). For r=M the violation set is empty and the same bound is valid. This is the familiar LP-type/violator-space sampling lemma (see Gärtner–Matoušek–Rüst–Skovroň 2008, Lemma 20 and Corollary 21, https://arxiv.org/pdf/cs/0606087); we provide the exchange proof to pin its exact finite-population scope.

Here is a stronger tail sufficient for one sample to work uniformly for all queries. Suppose r>=4d. After selecting R, select a uniform subset R_1 of it with r_1=floor(r/2) labels and let R_2=R without R_1, r_2=ceil(r/2). For each fully selected R fix ANY one of its bases B, as a deterministic function of the full sample (or condition on a chosen outcome of a randomized basis solver). Conditional on R and that basis, the split is uniform; the probability B⊂R_1 is

    product_{i=0}^{|B|-1} (r_1-i)/(r-i) >= 4^{-d}.

Indeed r_1-d+1>=r/4 for r>=4d. On this event, B⊂R_1⊂R, hence by monotonicity the values on R_1 and R coincide, so their unique symbolic optimizers and their complete eventual violation sets coincide. Also R_2 avoids V(R_1), since R_2's labels belong to R and cannot violate its optimizer. Consequently for any integer h>=0,

    4^{-d} Pr_R(|V(R)|>=h)
       <= Pr(|V(R_1)|>=h, R_2 avoids V(R_1)).

In the joint experiment R_1 is uniform of its size in H, and conditional on it R_2 is uniform of size r_2 in H without R_1. Given any R_1 with at least h violators, the hypergeometric avoidance probability is at most

    (1-h/(M-r_1))^{r_2}
       <= exp(-r_2 h/(M-r_1))
       <= exp(-r h/(2M)).

The impossible-cardinality case has probability zero, which satisfies the same bound. Thus

    Pr_R(|V(R)|>=h) <= 4^d exp(-r h/(2M)).                         (2)

This proof makes no independence assertion between the basis and the full sample; the random split is made AFTER that sample and basis are determined. There are no assumptions of distinct bases, distributional general position, independent sampling with replacement, or random input points. If r<4d the trivial bound |V(R)|<=M-r is sufficient and m is dimension-bounded. The exponential tail is the standard bounded-basis sample-splitting mechanism, stated here for the symbolic Lorentz optimizer and its physically exact conflict subset.

## 4. All-sites and all-directions storage/tail accounting

Now each p∈Q is random as a sample member. Conditional on this membership, R=Q without {p} is precisely a uniform r-subset of H=P without p. The angular palette, hard cones and Lorentz objectives are fixed independently of the sample. Let C(p,j) be the size of the elementary region's conflict list for direction j. From section 1 and (1),

    E[C(p,j) | p∈Q] <= d (N-m)/m.

Sum this expectation over p∈P, each present with probability m/N, and the A sample directions. We obtain the sharper total-incidence bound

    E sum_{p∈Q,j<=A} C(p,j) <= d A (N-m).                          (3)

This is an incidence count of labelled list entries: repeated original labels in different lists are counted repeatedly. It bounds expected conflict-label storage, with P's vectors stored once, and additional O(m A) region metadata. It does not count physical disk pages, storage-engine reads, or cache reuse. If m=N all conflict lists are empty.

For a failure probability beta∈(0,1), and r>=4d, define

    h_beta = ceil((2(N-1)/(m-1)) ln(4^d m A/beta)).

By (2) and the same conditional membership accounting, a union bound gives

    Pr(exists p∈Q and direction j with C(p,j)>=h_beta) <= beta.   (4)

One can cap the deterministic list bound by N-m. The point of (4) is that with probability at least 1-beta over the ONE chosen sample, every stored conflict list has the asserted bound simultaneously, before any query is given. Thus the query bound below is uniform over arbitrary or adaptively chosen query points. It is not the false assumption that the sample site selected by a query is a uniform sample member. Conversely (3) is an expectation, not a deterministic near-linear bound on the realized storage for every sample. Markov on (3) gives the usual separate storage high-probability bound at a chosen tradeoff; for instance a constant probability bound O_d(A N) is immediate, not the same event as (4).

To construct the index one may compute each symbolic optimizer in expected O_d(m+1) geometric operations by 282 and then scan the original N labels to build its exact true conflict list. This gives expected O_d(m A (m+N))=O_d(A m N) construction arithmetic, plus writing recorded list entries. It is a straightforward explicit realization, not an optimized range-reporting algorithm. The sharper incidence expectation concerns stored output, not the number of membership tests in this naive build.

## 5. Exact-or-approximate query algorithm with only d conflict lists

Given any x, find an exact nearest p in the sample Q, e.g. by m exact vector-distance evaluations. Let D_Q=||x-p||. If D_Q=0 report p exact. Otherwise use the fixed-radius test/subcover extraction of 283 on this sample site's A elementary regions at radius eta D_Q. By section 2 the test succeeds and returns at most d of those physically empty regions that cover the WHOLE open target. This is expected O_d(A+1) metadata/geometry operations (not vector reads from every conflict list). No search of the original stock has yet occurred.

Scan only the conflict lists of these at-most-d regions, and compare exact distances from x of every listed original point and p. All duplicate labels can optionally be deduplicated, but the incidence bound already counts them. Let b be the smallest exactly computed distance, and let q_best be a minimizing candidate. Every original point with distance strictly less than eta D_Q lies in the covered open target, hence in at least one scanned conflict list. Two cases follow.

- If b<=eta D_Q then q_best is a TRUE exact nearest neighbor of x in P (ties allowed). Any point strictly closer than b lies in the open target and would already have been scanned, contradiction. The equality case may admit unscanned points at the same distance, but the returned label is still a valid nearest neighbor; we do not promise listing all ties.
- If b>eta D_Q, no original point can have distance less than eta D_Q. Therefore D_*:=dist(x,P)>=eta D_Q, while b<=D_Q because p was included. So b<=D_*/eta: the returned candidate is a certified 1/eta approximate nearest neighbor. It might in fact be exact, but this test alone need not establish that.

Both correctness statements are deterministic for any sample and its exactly built index; only work/storage bounds are randomized. The algorithm can always return one of the two certified outcomes, not merely a probabilistic recall statement. The full geometric subcover and complete conflict lists justify these guarantees. A separate exact sample-nearest oracle may replace the brute sample scan; its costs/guarantee must be included separately.

On the simultaneous event (4), the number of original-label exact distance evaluations per query, including a brute m sample-distance scan, is at most

    m + d min(N-m,h_beta).

This bound does NOT multiply conflict vector reads by A: the small geometric subcover step chooses at most d lists. Metadata work is separately expected O_d(A+1) per query for that subcover, plus the arithmetic of distance evaluations and ordinary list/index traversal. For fixed d,eta and fixed (or inverse-polynomial) beta, choosing m on the order of sqrt(N ln(2+N)) balances the brute sample scan and the uniform list bound; the total exact vector-distance count is O_d(sqrt(N ln(2+N))) on the good event, expected conflict-label storage O_d(N), and construction arithmetic with the naive scans O_d(N sqrt(N ln(2+N))). More generally keep explicit A dependence in the metadata/storage/build and in the logarithm of h_beta. These are mathematical counts of vector evaluations and metadata tests, not a count of physical block I/O, cold/warm cache misses, or observed runtime. They also do not state that any high-dimensional A is small.

An optional engineering variant can check the actual built list lengths and resample if they fail a predetermined tail budget, preserving deterministic correctness and controlling accepted samples. Such rejection sampling adds construction cost and is not needed for the theorem.

## 6. Relation to established sampling and ANN

Classical fixed-dimensional ANN already achieves much stronger worst-case query bounds for the approximate-only problem. In particular Arya, Mount, Netanyahu, Silverman and Wu, *An Optimal Algorithm for Approximate Nearest Neighbor Searching in Fixed Dimensions*, JACM 45(6) (1998), 891–923, https://doi.org/10.1145/293347.293348 (primary PDF https://web.cs.ucdavis.edu/~amenta/w07/nnoptimal.pdf), proves linear-space, logarithmic-query ANN for fixed dimension and approximation, also with approximate k-nearest queries. Har-Peled's approximate Voronoi decomposition (FOCS 2001, *A Replacement for Voronoi Diagrams of Near Linear Size*, primary PDF https://graphics.stanford.edu/courses/cs468-06-fall/Papers/07%20har-peled%20-%20focs%202001.pdf) and the subsequent AVD literature provide other near-linear approximate proximity indexes. In the plane the ordinary exact Voronoi diagram itself already has linear size and logarithmic location. We make no asymptotic superiority claim over these.

Random-sample conflict structures and the associated sampling arguments are classical in computational geometry, notably Clarkson–Shor, *Applications of Random Sampling in Computational Geometry, II*, Discrete & Computational Geometry 4 (1989), https://doi.org/10.1007/BF02187740. The contribution here is the specific coupling of the sharp angular elementary-empty-region cover with a bounded-basis optimizer's actual physical conflict lists and the at-most-d covering certificate. It yields a simple exact-or-approximate hybrid with explicit total incidence and vector-evaluation budgets, rather than a better general ANN complexity theorem. It deliberately avoids appealing to conflict bounds for arbitrary selected true Delaunay vertices or facets.

Native controls exhaust small physically realizable sample/subsample banks, exactly verify finite-ball conflict equality, recession conflict inclusion, exchange counts and split-basis implications, and replay static axis-direction/query-aligned certificate searches plus explicit exact and genuinely approximate outcomes. Their small finite palettes test the construction pieces; the global angular completeness is the analytic 282 theorem. They are not a benchmark.
