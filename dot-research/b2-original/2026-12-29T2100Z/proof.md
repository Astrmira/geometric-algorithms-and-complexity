# B2 native planted regular inventories: exact overlap spectrum and high-girth uniqueness existence

## Scope and theorem

This is a finite probabilistic/combinatorial existence theorem about **a specified legal cover** in a regular incidence inventory. It does not provide a way to find a cover in a supplied inventory, decide any promise, or recover an unknown planted set. Neither the random model nor the switches are used for a decision task.

**Theorem.** For every sufficiently large N divisible by three, there exists a connected simple 3-uniform 3-regular hypergraph with N variables and N rows, Berge girth at least floor(log_2 N /100), and a specified legal cover X of size N/3 which is its only legal cover. The constant 1/100 is deliberately conservative. In the direct planted configuration model before enforcing simplicity/girth, an additional uniform robust overlap statement holds with probability tending to one: for every equal-size set Z!=X, with s=|Z minus X|, the parity residual D(Z) of the original complement convention is strictly larger than s/10000. The robust overlap estimate is used only to prove existence of a high-girth inventory with the specified unique cover.

## 1. Direct planted matching model and exact defect spectrum

Write N=3m. Fix labels X of size m and U of size 2m. Every variable has three distinguishable stubs. Every row has one distinguished X slot and two U slots. Match the 3m X stubs bijectively to the X slots and, independently and uniformly, the 6m U stubs bijectively to the U slots. Each row then meets the specified X exactly once (counting slots); all degrees are three. Repeated incidences are allowed at this stage and removed later.

For any other set Z of size m, let S=Z minus X and R=X minus Z, so |S|=|R|=s. The rows whose X label lies in R form a set A of exactly 3s rows; all remaining rows form A^c. Conditional on the X matching, the 3s marked U stubs from S occupy a uniformly random 3s-subset of the 6m U slots. This observation immediately yields exact slot counting, independently of the particular choice of A.

Write D(Z) for the number of rows with an even number of selected Z slots (the original complement has odd count in these rows). On an A row the Z occupancy is just its selected U count (0,1,2); on an A^c row it is 1 plus its selected U count. Thus the bivariate polynomial

    (q + 2 z + q z²)^(3s) (1 + 2 q z + z²)^(3(m-s))   (1)

counts U slot subsets by selected U-stub count (power of z) and residual D (power of q). The coefficient [z^(3s) q^d] is their exact number for residual d. The coefficient in z alone at q=1 is binom(6m,3s). At q=0 the coefficient is 2^(3s): exactly one chosen U slot on each A row, zero on all others.

Consequently the expected number E_s of other legal covers with this specified overlap distance is exactly

    E_s = binom(m,s) binom(2m,s) 2^(3s) / binom(6m,3s).
                                                               (2)

This is a counting formula in the abstract matching probability space. It is not a test for a chosen inventory or a method of discovering its other covers.

Writing theta=s/m and h(u)=-u log u-(1-u)log(1-u) (all logs natural), its exact exponential rate per m along fixed proportions is

    Phi(theta)=h(theta)-4 h(theta/2)+3 theta log 2.       (3)

The derivative on (0,1) is

    Phi'(theta)=log( 8 theta (1-theta)/(2-theta)^2 ) <=0,

since (2-theta)^2-8theta(1-theta)=(3theta-2)^2. Equality holds only at theta=2/3; continuity and strict negativity on every nonempty nearby interval show Phi is strictly decreasing on [0,1]. In particular Phi(theta)<0 for every theta>0, since Phi(0)=0. This is an exact first-moment overlap exponent, not an algorithm or a claim concerning the distribution of the minimum residual conditional on a different model.

## 2. Robust overlap estimate, including very small trades

Fix delta=1/10000. Among A rows let a count zero chosen U slots and b count two. Among A^c rows let c count one and d count two. The marked-slot count gives a=b+c+2d. The original parity residual is D=a+b+c. By adding one arbitrary slot on every A zero row, retaining one on every A double row, and deleting all marked slots in A^c, we obtain some legal-pattern U-slot subset of size 3s whose symmetric difference in slots is exactly

    a+b+c+2d=2a<=2D.                                   (4)

Therefore the number of slot patterns of residual <=delta s is at most 2^(3s) multiplied by the size of a Boolean Hamming ball of radius floor(2 delta s) in 6m slots. For the expected number of equal-size Z at overlap distance s and D<=delta s,

    E_s(near)<=E_s * sum_{j<=floor(2delta s)} binom(6m,j).
                                                               (5)

We give details uniform over all s, so no unproved exchange of an asymptotic limit and the small-s sum is used.

For 1<=s<=m the elementary binomial bounds from above and below give

    E_s <= (2 e² s/m)^s.

Here binom(n,k)>=(n/k)^k follows by writing the falling product or comparing each factor (n-i)/(k-i) >= n/k, and the usual upper bound is binom(n,k)<=(en/k)^k. A Hamming-ball entropy bound and h(u)<=u log(e/u) give

    sum_{j<=floor(2delta s)} binom(6m,j)
      <= exp[ 2delta s log(3 e m/(delta s)) ],

including the case of zero ball radius. Indeed the standard sum bound is exp(6m h(j/(6m))); the upper expression follows by monotonicity of x log(6em/x) on the relevant domain. Combine:

    E_s(near) <= [ C_delta (s/m)^(1-2delta) ]^s,
    C_delta=2e² (3e/delta)^(2delta)<20.                 (6)

For the last inequality use e<3, log 90000<17 (e>2), and exp(0.0034)<1.01. For s/m<=1/100 the bracket is <1/2: 100^(2delta)<1.002 suffices. Split these s at sqrt(m). Up to sqrt(m) the bracket is at most C_delta m^(-(1-2delta)/2), and the geometric sum tends to zero. Between sqrt(m) and m/100 the sum is exponentially small in sqrt(m).

For s>=m/100, the type entropy denominator lower bound binom(6m,3s)>= exp(6m h(theta/2))/(6m+1) gives E_s<=(6m+1) exp(m Phi(theta)). For all theta>=1/100 the preceding monotonicity gives Phi(theta)<=Phi(1/100)<-1/100. To check the last strict bound without numerical approximations, the crude E_s inequality and the exact fixed-proportion rate (3) give Phi(1/100)<=(1/100) log(2 e²/100)<-1/100 because 2e³<54<100. The ball factor of (5) has logarithm at most 2delta m log(3e/delta)<0.0034m, using monotonicity of theta log(3e/(delta theta)) on [0,1]. Thus the remaining sum is exponentially small in m. This proves the claimed robust overlap statement simultaneously for every Z of size m, by Markov's inequality for the number of violating sets.

As a further check, in the raw planted configuration the expected number of other exact legal covers is 4/(9m)+O(m^(-2)). Indeed E_1=16m²/binom(6m,3)=4/(9m)+O(m^(-2)); the sum for s>=2 is O(m^(-2)) using the crude bound without the ball factor: isolate s=2, use (2e² m^(-3/4))^s up to m^(1/4), then the exponentially small ranges as above. The leading tiny-distance term represents degeneracies possible in the multigraph configuration, not a result about simple regular samples.

## 3. Short-cycle count for this planted model

For a simple incidence cycle of length 2ell (include a 2-cycle of parallel incidences), its ell variable types form a cyclic word in X,U, with no adjacent X symbols because each row has one X slot. Say the word has a X letters and b=ell-a U letters. Choosing distinct variables and rows, then ordered stubs/slots, gives the exact expected count contribution

    (m)_a (2m)_b (3m)_ell 12^ell
      / [ 2ell (3m)_(2a) (6m)_(2b) ].                 (7)

The six ordered stub choices at each variable and the two allowed ordered row-slot choices (for either XU, UX or UU) give the factor 12^ell. Required matching probability is the reciprocal of the two indicated falling factorials. The factor 2ell removes start/orientation multiplicity. For ell=1 only U is possible, and this correctly counts a pair of parallel incidences by its two edge orientations. As usual impossible variable/row counts contribute zero.

For ell=O(log N), the falling factorial denominators differ from their corresponding powers by a factor exp(O(ell²/m)), uniformly. The power expression for a word is 4^a 2^b. Summing weighted allowed cyclic words gives the trace of the matrix [[0,2],[4,2]], whose eigenvalues are 4 and -2. Thus

    E C_(2ell) <= exp(O(ell²/m)) (4^ell+(-2)^ell)/(2ell).

For fixed ell the limiting mean is exactly (4^ell+(-2)^ell)/(2ell). This explicitly differs from the unconditioned regular configuration because the known X occupies exactly one slot per row.

## 4. Three initial properties simultaneously

Choose integers b=floor(log_2 N/100), g=2b, r=2g and R0=r+g=6b. We require the incidence graph to have girth at least g after repair. Initially the following events all have probability tending to one.

(i) The robust overlap statement of Section 2.

(ii) Connectedness. Any connected component with 3s rows must contain s X variables and 2s U variables, by the respective stub/slot degree count. If disconnected, some such component has 1<=s<=m/2. Count all possible closed variable-and-row sets of that shape. The expected count is

    binom(m,s) binom(2m,2s) binom(3m,3s)
      / [binom(3m,3s) binom(6m,6s)]
      = binom(m,s) binom(2m,2s)/binom(6m,6s).

The numerator/denominator are obtained independently from the two matchings. For s<=m/10 this is bounded by (e³(s/m)^3)^s, whose sum tends to zero by the same split at sqrt(m). For m/10<=s<=m/2 its entropy exponent is at most -3m h(1/10), up to a polynomial factor. Thus there is no proper component with high probability.

(iii) The number C of simple cycles shorter than g is O(2^g log N), and any two distinct such cycles are at distance greater than r from each other. The count follows from Section 3 and Markov, since g=O(log N). For the separation, explore the matching neighborhood of each vertex to radius R0, exposing all its internal edges (it suffices to expose stubs up to depth R0, which may also discover the next layer). The cubic degree bounds the number of exposures by O(2^R0). Conditional on any exploration history before a fresh matching, the appropriate remaining slot/stub set is uniform and has cardinality Omega(N), since only o(N) exposures have occurred. The probability that the fresh endpoint belongs to an already discovered vertex is O(2^R0/N). For any two exposure indices the probability both are such collisions is bounded by the square of this quantity by conditioning. A union bound gives probability O(2^(4R0)/N²) of at least two collisions for a fixed root. Across the 2N roots this is O(2^(4R0)/N)=o(1), because 2^(4R0)<=N^0.24. If two distinct short cycles were at distance at most r, root at an endpoint of a shortest connecting path on the first cycle; their union and a shortest connecting path fit in this root's radius-R0 ball. They contain two independent cycles, so full exploration of this connected union must have at least two collisions. This contradicts the verified event. The argument includes short parallel-pair cycles in the multigraph.

Select one initial configuration having all three properties. This is a probabilistic existence argument, and no certifier for property (i) is needed.

## 5. Dispersed same-color switches preserving the specified X and connectedness

Choose one edge e_j on every initial short cycle. Choose a partner f_j of the same X/U variable color with both endpoints at initial graph distance greater than r from every vertex of every initial short cycle and from every previously chosen partner endpoint. This is possible for all C groups: the number of excluded vertices is

    O(C g 2^r)=O(2^(g+r) g log N)=o(N),

because g+r=6b<=0.06 log_2 N; there are N X-colored edges and 2N U-colored edges. Each group is the four endpoints of e_j,f_j. The original groups are mutually at distance greater than r, and the two edges within a group have their endpoints initially far from each other.

Now perform the ordinary cross-switch in each group, replacing e=(u,v), f=(u',v') by (u,v'),(u',v), respecting the two sides. Because both variable endpoints have the same color, every row continues to have exactly one X incidence. Any new edge joins vertices in the same group. Therefore in every partially modified and final graph any two distinct groups remain at distance greater than r: a path from one to another must contain an original-edge-only segment from one group to a different group, between its last exit and first entry. That segment had length greater than r already in the initial graph. This reasoning also shows that before its own switch the two edges of a fresh group are at distance greater than g: an old-only path is long by choice, while a path using an earlier new edge must first reach a distinct group, at distance greater than r>=g.

The chosen edge e still lies on its original short cycle (the other groups are disjoint from it). The partner f is not on any current short cycle, since it was initially on none and no earlier switch creates a new one. Explicitly, a new short cycle using exactly one fresh edge would yield an old path between far endpoints. If it uses both fresh edges, its remaining two paths either connect the old e endpoints and the old f endpoints, or cross-connect far endpoints. In the first case the old alternative f path has length at least g-1, because f lay on no old cycle shorter than g. In either case the new cycle is not shorter than g. Thus each switch destroys its designated short cycle and creates none shorter than g.

The switches preserve connectedness. A connected cubic bipartite multigraph has no bridge, by degree balance on one side of a cut: a single crossing edge would imply 3(|L intersect A|-|R intersect A|)=+1 or -1. If deleting two nonbridges e,f disconnected it, both would cross a cut and every cycle containing e would also contain f (cycles cross a cut an even number of times). But the designated short cycle containing e avoids f. Thus deleting the two edges does not disconnect, and their addition cannot do so. Inductively the final graph is connected.

After all C switches the graph has girth at least g and the specified X remains legal. For sufficiently large N, g>4 excludes parallel incidences and any two rows sharing two variable labels; in particular it is a simple 3-uniform 3-regular hypergraph. The incidence girth bound gives Berge girth at least b.

## 6. The final inventory has no second legal cover

Suppose a distinct legal cover Z of the final inventory is supplied. It necessarily has size m. Form the trade graph between the removed X labels and the added U labels: at every changed row, join its unique removed X label and its unique added U label. Every changed variable belongs to exactly three such rows. Thus the trade graph is cubic bipartite, with simple edges because the final incidence girth exceeds four. Each connected component can be toggled by itself, giving a legal cover relative to X: every changed row has its two altered labels on the same trade edge, so there is no residual interaction between components. The two parts of any component have equal size s.

Fix a nonempty such component, and let Z* be the set obtained by toggling only it, still legal in the final graph. Its connected incidence support consists of the 2s changed variables and its 3s changed rows (with the two corresponding incidences retained at each such row), hence has 5s vertices. The trade graph contains a cycle, and its cycles give incidence cycles of twice their length. As the final Berge girth is at least b, this yields 2s>=b, so s tends to infinity along these stocks.

Let q be the number of switch groups containing any changed variable of this component. If a switch group contains no changed variable, the two swapped same-color variables have equal membership in Z* (their membership is the same as in the specified X); that switch cannot change the row residual of Z*. Any other switch affects at most two rows. Consequently in the *initial* chosen configuration

    D_initial(Z*) <= 2q,                               (8)

since the final residual is zero.

If q>=2, choose one changed variable from each of these groups. They lie in the connected 5s-vertex incidence support, and are pairwise at distance greater than r even in the full final graph, hence in the support. Their support balls of radius floor(r/2) are disjoint, and each has at least floor(r/2)+1 vertices along a support path to another chosen variable. Therefore q<=5s/(floor(r/2)+1)<=10s/r, so (8) gives D_initial(Z*)<=20s/r. If q<=1, then (8) is simply <=2. For sufficiently large N both alternatives contradict the robust initial estimate D_initial(Z*)>delta s: r tends to infinity in the first case, and s>=b/2 tends to infinity in the second. This contradiction proves uniqueness for the final supplied X.

No search for Z was used or proposed. If a second legal cover existed, the above necessary structure would contradict the existence properties. The switch proof uses the short cycles and color-labelled regular configuration, not access to unknown other covers.

## 7. Independent finite controls

The two companion JS replays use integer/BigInt arithmetic and explicit finite combinatorial controls.

- \`B2-planted-unique-high-girth-count-replay.js\` independently multiplies the full slot polynomial (1) and checks it against 69,167 literal abstract U-slot selections at all distances s for m=1,2,3. Each selection verifies exact defect parity and the canonical slot symmetric-difference bound (4). Nine named values m=1,2,3,6,10,30,60,100,300 give exact rational expectations from (2) and the leading single-trade term. At m=300 the total expectation is approximately 0.00149512; its single-distance term approximately 0.00148395. This small-space count does not enumerate candidate solutions in a supplied incidence inventory.
- The same replay independently checks all 4,320 labelled colored matchings at m=1 for cycle lengths 2,4,6 using actual incidence multiplicities; their expected cycle counts are respectively 6/5, 6, 24/5 and agree exactly with (7). It checks the cyclic-word transfer spectrum for 12 lengths. 
- \`B2-planted-unique-high-girth-switch-replay.js\` reconstructs one fully named finite planted fixture with m=2000, N=6000, given legal X: 2 parallel-pair cycles and 4 incidence 4-cycles. Its six literal same-color switch groups are initially separated by graph distance greater than six; all six preserve connectedness and the known legal X and remove exactly one short cycle each without introducing another. Final girth is at least six and every distinct pair of groups remains farther than six. On 262 predetermined balanced perturbations, 81 intersect at least one group, and all verify the sharper localized residual bound |D_initial-D_final|<=2q. This tests the mechanism of (8), not uniqueness by search or the asymptotic probability proof.

## 8. Relation to earlier work and limits

Earlier B2 native row-type work used *unconditioned* regular matchings and a global positive-defect existence proof. Here the model is conditional only on one explicitly specified legal cover, with two independent colored pools and a different exact overlap polynomial. Earlier \`B2-given-legal-cover-trade-distance\` established local trade structure; Section 6 uses it and rederives the short fact needed. Main \`paper/geometric-transversals/chapters/20-connected.tex\` already contains high-girth switching techniques; the switch operation itself is not claimed new. The new aspect in this proof is dispersed **same-color** repair plus the exact robust planted overlap estimate, which together preserve uniqueness. The result establishes native high-girth stocks with a specified single legal witness. It proves neither a universal property of all legal inventories, nor uniqueness under arbitrary repair, nor any solver.

The explicit small girth constant is only a sufficient existence regime; no optimal value is claimed.
