# A1 — a sharp quadratic true-line beam-state law, even with maximum outdegree two

## 1. Precise result and algorithm

Use the ordinary deterministic accepted-result beam search with fixed capacity b. Maintain a candidate min-queue C of discovered but not yet expanded sites, a result max-heap W of the best at most b discovered sites, and a visited/discovered set. Start with a fixed source in C,W. Pop the best candidate c; if W is full and c is worse than its worst site, stop. Otherwise expand c, scanning its outgoing neighbors in a fixed order. On first discovery of a neighbor compute exact squared Euclidean distance to the actual query; insert it into C and W exactly when W is not full or it is better than the current worst W, and if necessary evict the worst W. Rejected sites are marked discovered, too. Stale C entries are allowed; the stopping comparison prevents them from expanding. Resolve all ties by one fixed total site priority. There is no additional absolute-score threshold or expansion-budget dependence on query. This is a bounded accepted-result heap, not just a capacity bound on live unexpanded frontier sites.

For fixed finite stock N and a true affine line q(x), every pair of squared distance scores differs by an affine function of x. There are at most binom(N,2) distinct nonconstant roots; identically equal scores keep their fixed priority. The complete score order, hence all adaptive queue actions, expansions, final results and heap-admission count, is constant on each open interval and each root point separately. The number of all explicit transcript records is at most O(N²), independently of beam capacity.

This upper bound is sharp for full beam-state/action transcripts (or even the simple joint summary of which selector leaf is expanded and the total number of accepted-heap insertions). There are rational planar stocks of N=5k points for k any power of two >=2, 6k−2 arcs, maximum outdegree two, one fixed source and a true horizontal query line, such that b=2 gives at least k(k+1)=Omega(N²) distinct such joint summaries on open query intervals. All coordinates use O(log k) bits. For every fixed b>=2, the same holds with only 2(b−2) extra sites and arcs, still outdegree two. It is therefore not valid to transfer the greedy width-one O(N+m) one-dimensional local-envelope event bound directly to adaptive accepted-heap beam states.

Important scope: on the displayed controls we witness only 2k distinct expanded-vertex sequences and k+1 distinct unordered final result sets; no quadratic lower bound on these outputs alone, final recall loss, or distance-evaluation count is claimed. This is an explicit state/heap-operation-output lower bound, not a lower bound on computing an implicit representation or a statement that each single query needs quadratic work. The graph is an actual directed geometric search graph; it is not required to give all-start strict site-navigation.

## 2. Rational stations and threshold geometry

Let Y=100k, base=1+Y². Define k anchor sinks A_i=(0,Y−i/Y), i=1,...,k. Their squared site norms give selector positions

x_i=(base−||A_i||²)/2=i+1/2−i²/(2Y²).

Define real query intervals J_i=(x_i+1/100,x_i+9/100). They are disjoint since successive x_i spacing exceeds 0.99. Selectors G_i=(x_i,2Y) are far above the anchors. All query samples have 0<x<k+1.

Use a shared chain B_0,...,B_k at x coordinate 1:

B_j=(1,Y+delta_j/Y),
delta_0=1/10, delta_j=(2k+1−j)/(40k) for 1<=j<=k.

The deltas strictly decrease and stay positive, so the B_j squared distances strictly decrease with j for every horizontal query. At each j>=1, add a sink leaf L_j at x coordinate 1 whose y coordinate is the arithmetic midpoint of B_{j−1},B_j. Hence its score is strictly between those of B_j and B_{j−1} for every horizontal query. Define c_j=(||L_j||²−base)/2. With bar_delta_j the corresponding midpoint delta, c_j=bar_delta_j+bar_delta_j²/(2Y²). It follows directly that

1/100 < c_k < ... < c_1 < 9/100.

Given actual query q=(x,0), cancellation of the common x² gives

||L_j−q||² < ||A_i−q||²  iff  x>x_i+c_j.

The B_0 threshold is delta_0+delta_0²/(2Y²)>9/100, so A_i is strictly closer than B_0 everywhere in J_i. All A,B,L scores are less than the scores of any selector or higher-tree site for x in these intervals: the former squared distance is at most (k+1)²+(Y+1)²<4Y², while the latter vertical coordinate is at least 2Y.

Thus inside each J_i the k separate leaf-anchor comparison roots x_i+c_j divide it into k+1 open intervals, from zero to k strictly closer leaves. Across i these roots are all distinct. The pairwise score roots of the other sites may create further subdivisions, which can only increase transcript complexity. Samples can be taken strictly away from EVERY nonconstant pairwise score root.

## 3. Degree-two selector tree giving the correct anchor

Let k=2^H. Add a full binary tree whose leaves are the G_i, in increasing order, and whose root is the start. Each internal node associated with a consecutive block [a,b] of indices at depth ell has coordinates

((a+b+1)/2, (H+2−ell)Y).

Its outgoing neighbors are the roots of the two equal-length child blocks. Leaves G_i have the actual x_i and y=2Y as in Section 2. Within every depth all sites have the same y. At each split, the x-coordinate bisector between the children in the ideal (unperturbed leaf position i+1/2) model is exactly m+1 for midpoint index m of the parent block. At the bottom actual leaf shift is at most 1/20000, so the bisector differs by at most 1/20000. For any x in J_i, the midpoint block split therefore identifies the child containing i, strictly. No query interval approaches these split bisectors (the ideal leaves are a half unit from them, and query offset at most .09).

Every deeper tree-layer site is closer to every such query than every earlier-layer site: vertical square separation is at least 5Y², larger than any horizontal square difference, whose absolute value is at most (k+1)². At the root its two children both enter W. Inductively, W consists of the pair of siblings at the current depth, the closer one is popped, and both its children are closer than both siblings, so they replace both in W. Previously unexpanded siblings become stale and have larger scores. This follows the unique route down the tree to G_i with no expansion of an unchosen sibling.

At G_i put the two outgoing neighbors [A_i,B_0]. Both are strictly closer than all tree sites; they replace the two entries in W. A_i is closer than B_0 on J_i, so it expands immediately (sink), followed by B_0. Let B_0's only neighbor be B_1. For each B_j, 1<=j<=k, use the ordered outgoing list [L_j,B_{j+1}] if j<k, and [L_k] if j=k. A_ and L_ sites are sinks. There are (2k−1) tree sites, k anchors, k+1 chain sites and k leaves L, total 5k. Arc count is 2(k−1)+2k+k+k=6k−2. All outdegrees <=2.

## 4. Exact heap dynamics and independent summary values

After A_i and B_0 have expanded, B_1 is admitted because its score is strictly smaller than B_0. At each B_j before exploring its leaf, the two best among all prior discovered sites are exactly B_j and the better of A_i,B_{j−1}: all earlier B and L sites are worse than B_{j−1}, and tree sites are farther still. This assertion includes the possibility that the anchor has already been evicted. W, by its update rule, always represents the two best discovered sites with fixed tie order.

Now L_j lies strictly between B_j and B_{j−1}. It is therefore admitted if and only if its score is strictly below A_i's score (at the threshold itself exact priority decides, immaterial for open intervals). If A_i is already no better than B_j, the cutoff is min(A_i,B_{j−1}), and comparison with B_{j−1} is automatically won; if A_i is better than B_j then the cutoff is B_j, below L_j. This proves the stated criterion in all cases away from equal L_j and A_i.

If j<k, B_{j+1} is strictly closer than B_j, hence admitted and popped next, before any admitted L_j. All earlier L's are subsequently stale. At B_k, L_k expands if admitted, and is then a sink; otherwise it was rejected and the process stops at the next stale candidate or empty queue. By construction this chain behavior is independent of any other stale tree entries.

Let r be the number of leaf admissions, equal to #{j:x>x_i+c_j}. It takes each integer 0,...,k on different open intervals in J_i. Count heap admissions including the initial source: one start, exactly 2H tree-child admissions, two at G_i, k chain successors, and r optional leaves. Thus

admission_count=2H+k+3+r.

Distance evaluations (including start) are always 2H+2k+3 on these intervals, since all optional leaf scores are evaluated even when rejected. The expanded sequence is the route to G_i, then A_i,B_0,...,B_k, followed by L_k exactly if r>0. The unordered returned result set is {A_i,B_k} for r=0 and {B_k,L_k} otherwise. These statements also show why the work-count/output distinction matters.

For each i, the k+1 different r values give k+1 distinct (first expanded selector, total admissions) records. Different i change the selector label. This proves k(k+1) records. It also proves the full adaptive action transcript changes that often. The usual result heap operations include a C insertion and a W insertion (and generally a W eviction) for every admission, so this is not an invented score statistic.

All sites are distinct: tree layers have distinct heights, same-depth tree centers are distinct, anchors at x=0 have distinct y, and B/L at x=1 alternate strictly in y. Every coordinate has rational numerator and denominator polynomial in k, since Y=100k, deltas denominator O(k), x_i denominator 2Y², and H=log2 k. The pairwise roots likewise have polynomially bounded rational numerator/denominator. Between any two consecutive leaf thresholds there exists a rational sample of O(log k) bits avoiding O(N²) pair roots: e.g. use one of O(N²+1) distinct rational subdivisions of that interval. This establishes a robust open-interval result, not only isolated ties.

## 5. Fixed larger capacity and a separate high-degree control

For b>2 let d=b−2. Before the selector-tree root put a prefix chain of d high sites P_j=(0,(H+3+d−j)Y), j=1,...,d, starting at P_1. Give P_j two neighbors: a small dummy sink D_j=(0,j/(d+1)) and the next P_{j+1}, or the tree root for j=d. The prefix y strictly decreases to the root's y; all dummy scores are strictly smaller than every remaining tree, anchor, B and L site throughout all displayed query intervals. At each prefix expansion the dummy and next lower prefix site are admitted, the dummy expands immediately, and the next prefix then expands. All previously expanded prefix sites remaining in W are worse than the next prefix; the newly admitted dummy cannot be evicted in favor of any nondummy. At the root, W has exactly the d persistent dummies and two remaining slots (indeed root and nearest prior prefix). Each subsequent two-best dynamic admission behaves exactly as the b=2 argument after omitting those persistent dummies. This gives 2d extra sites and 2d extra arcs, maximum degree still two, and adds 2d to the admission count and the distance-evaluation count. Therefore the same k(k+1) state summary values are realized for each fixed b>=2 (even when b=O(k), preserving the quadratic order in total stock size).

As an independent simpler construction, one can replace the binary tree by a single high start of height 3Y and outgoing list [G_1,...,G_k], k arbitrary >=2. The nearest selector is uniquely G_i on J_i. Both A_i,B_0 are closer than all G_ hence clear the two result slots after G_i expansion. The same chain proof then holds. In the fixed increasing-order scan of G's, all G up through i+1 are admitted (up to k): the pair G_{i-1},G_{i+1} has x-bisector <=x_i, so G_{i+1} beats the old second; all later are farther than G_i,G_{i+1}. For i=1 the second slot is filled by G_2 because the start is farther; for i=k there is no i+1. Thus the total admissions in this star control are 1+min(k,i+1)+2+k+r. This simpler sparse but high-degree version is not needed for the stronger degree-two theorem.

## 6. Reproducible exact checks

The primary replay constructs the degree-two tree exactly on the rational plane, enumerates all nonconstant global pair roots, explicitly verifies the k² leaf-anchor roots are distinct, chooses a rational sample inside every one of the k(k+1) leaf-threshold intervals avoiding ALL roots, and directly runs the candidate queue plus size-two accepted-result heap with self-contained true squared distances and deterministic priority. It independently checks actual expansion lists, accepted/rejected leaf decisions, total admissions, final unordered top-two results, and distance evaluations.

Six degree-two banks k=2,4,8,16,32,64: 5,586 distinct query samples, 67,935 exact pair checks, 5,460 distinct designated roots across banks, 305,052 independent leaf-anchor comparison checks, 537,516 actual admissions, 358,860 expansions, 690,042 distance evaluations. Largest bank k=64 has 320 sites, 382 arcs, 4,160 distinct joint summaries, 128 expanded sequences and 65 final result sets on the displayed samples.

Six wider-heap degree-two banks b=3,5,10 with k=4,8: 276 query samples, 4,622 exact pair checks, 240 designated roots, 1,968 independent leaf comparisons, 7,524 admissions, 6,012 expansions, and 8,508 distance evaluations. Persistent dummy set and full final result set verified.

Eight independent star banks k=2,3,5,8,12,20,32,48: 4,104 exact query samples, 32,580 exact pair checks, 3,974 designated roots, 157,734 independent comparisons, 333,798 admissions, 178,124 expansions, and 485,514 distance evaluations. All three replays confirm their separate formulas; these finite checks supplement the structural proof.

Files: A1-width-two-beam-quadratic-line-transcript-replay.js and -data.json (degree two); -wider-replay.js and -wider-data.json; -star-replay.js and -star-data.json. The data JSON is compact; parse and compare semantically with deterministic Node output.
