# C1: arbitrarily unbalanced lexicographic charts, all radii

Write L=log₂(2N), J=log₂(2L). Take **any** finite hierarchy of N leaves, without unary nodes, with arbitrary arities, child sizes and depth. At each internal node choose the point centers of the recursive construction in [axial](../c1-allball-axial/README.md): one per retained address, polylog radices, polynomial total address count per table, copies at the stated local separations and generic axial factors. Uniform bounds relative to N suffice. Arbitrary bounded-arity center sets in general position are also allowed. Choose generic fixed orientations and sufficiently small recursive similarities as specified below. For the resulting sample and **all** three-dimensional balls,
    
    Σ_{r=1}^N τ_r = O(N L J).

In particular some r on every fixed polynomial band [N^a,N^b], 0<a<b<1, has τ_r=O_{a,b}((N/r)J) by harmonic averaging. This removes the child-size power restriction of the balanced axial result in this placement regime, even at linear depth. No bound for free placements, intermediate scale ratios or arbitrary alignments follows. For arbitrary-radix cylinder centers as in [nested](../c1-nested-arbitrary-balls/README.md) the same placement rule gives that note's O(N L^(3/2) √J) bound **without** its depth term, by retaining its whole-child proof and replacing the partial-child step below.

The two new mechanisms are sibling entropy instead of depth charging for sparse paths, and turning the long, nearly concentric strings of partial-child cuts into linear tests with an order cutoff.

## 1. All halfspaces restricted to subtrees

At each internal node call one largest child heavy, the others light. The heavy edges form chains ending at leaves. Each leaf belongs to at most L chains' top subtrees because a light edge at least halves size. For a chain let o be its terminal leaf, and Y_i the union of the light children at step i in top-down order. Every subtree rooted on this chain consists of o and a suffix of the Y_i.

Choose local orientations so that **any three** vectors from heavy child center to light child centers at **three distinct steps of a chain** are linearly independent. This holds generically: for any one triple independent rotations can make it an orthogonal triple, and only finitely many triples occur. Let d be the unit versions of these vectors. Choose 0<δ<1/10 so that for every unit normal u, at most two steps per chain have any |u·d|≤2δ. Such δ exists by compactness and the triple condition; fewer than three steps need no constraint. This is a placement constant, not a net-size constant.

Require at each step that every descendant x of that light child satisfies

    || (x−o)/||x−o|| − d || < δ.

Write a_i,b_i for the minimum and maximum of ||x−o|| over Y_i. Require b_{i+1}<δ a_i. These are finite open requirements: work bottom-up, shrinking all finished child configurations as much as needed relative to the current center chart. Differences to the terminal leaf converge to the prescribed center differences. Such further shrinkages preserve all internal conditions; final tiny generic perturbations are possible. They are compatible with the sphere occupancy and large-radius halfspace conditions of [nested §§1–2](../c1-nested-arbitrary-balls/README.md) and [axial](../c1-allball-axial/README.md). For nested digit centers one can use the unperturbed local template for the whole-child comparison and its neighborhood exclusions. No assumption on the cost of the precision is made.

A cut u·(x−o)>t on a suffix has the following constant-piece decomposition.

* Where |t|<δ a_i, the cut equals the hemisphere test u·d>0 on all light-child blocks, except for at most two **entire steps**, set aside. These early indices minus the exceptions form at most three intervals.
* At most one step has δ a_i≤|t|≤b_i. Set this step aside too. On each set-aside Y_i the actual query is just a halfspace.
* The remaining late steps with b_i<|t| are all in or all out. Treat o separately.

Each interval of steps intersected with a hemisphere on labels (or no angular restriction) reduces to at most two ordinary 3D halfspaces on predetermined groups. Split indices in a balanced binary tree; use a suffix and prefix of the two children of the smallest containing node, or one singleton node. A leaf of the original sample receives its own block's d. For one prefix group enumerate the steps 1,…,m and map each leaf at step j to K^(−j)d. Among the finitely many hemisphere traces choose a representative normal per nonempty trace, with positive inner products at least γ>0 on its selected labels, uniformly by finiteness. For K>2/γ the test u·z>(γ/2)K^(−k) realizes the hemisphere through step k exactly. For suffixes reverse the indices; no angular restriction uses K^(−j) times a constant unit vector. Empty pieces cost nothing. Total group membership over all chains, including actual Y_i groups, is O(N L²). Terminal singletons need only be considered at threshold ≤1.

Thus every subtree halfspace at threshold s can be hit by O(NJ/s) leaves, simultaneously over all subtrees, by [nested §4](../c1-nested-arbitrary-balls/README.md) at a fixed fraction of s. Its sampled-hull proof works unchanged with a different embedding in each group: the Bernoulli sample is shared by leaf index, and expected repair costs add. Ties or coincidences in a group cause no problem: shift the intercept slightly to make each finite trace strict and perturb to general position preserving a representative for every trace. This lemma uses only the angular and scale conditions, not the digit tables.

## 2. Sibling entropy lemma

Independently of geometry, suppose every designated witness consists of ≤H whole children of one arbitrary node, H≥1, and the local witness systems have uniformly bounded VC dimension. Then the integrated net cost is O(N L ln(2H)), **without** any angular assumptions. More generally the same proof hits any larger queries containing such a heavy part, if a bounded-VC superset of the part in the local chart expands only to leaves in the query.

At threshold s≥1 globally hit every subtree of size ≥s at cost O(N/s) by spacing in depth-first leaf order. For a remaining witness part of size ≥s at a parent of size p≥s, children of size w<s/(2H) contribute <s/2. Use a weighted VC net on the children with s/(2H)≤w<s, of total weight M, hitting all specified local tests of band weight ≥s/2. Expand selected labels to one arbitrary leaf each. This costs zero for M<s/2 and otherwise O((M/s) ln(ep/s)) by the usual VC ε-net theorem. No degree or depth factor enters the constant.

Charge each child once at this node. Its integral is bounded by a constant times

    w ∫_{w}^{min(p,2Hw)} ln(ep/s) ds/s
       ≤ w [1+ln(2H)] ln(p/w).

Indeed the log-length is ≤min(ln(p/w),ln(2H)); use the first bound on the 1 term and the second on ln(p/s). Summing w ln(p/w) over all edges telescopes to N ln N by summing per leaf. Global spacing costs O(NL) integrated and thresholds below one cost at most N. This extends the [flat budget](../c1-weighted-sparse-scale-budget/README.md) to reuse at **every** depth. Nonnegative leaf masses work as well by replacing N ln N by total mass times leaf entropy in the edge charge.

## 3. Assembly

Take the least common ancestor of at least two ball hits. At this node use the separation from [axial](../c1-allball-axial/README.md): at most four uncertain children, with actual halfspace traces on each; remaining included children give a center ball with those uncertain labels deleted. If an uncertain child supplies ≥r/8, §1 applies. Otherwise the definite part supplies ≥r/2. A contributing heavy child of size ≥r/4 is caught by global leaf spacing. Discard the heavy child after this case; light children supply ≥r/4.

Use the all-ball decomposition of [axial](../c1-allball-axial/README.md), on the centers, rather than the intended witness paths alone. It gives a bounded number of simple bounded-exclusive-alternation pieces, rectangles, intervals, and sparse paths of support ≤H=L^{O(1)}. On one center per address, exceptional individual clusters are singletons. Global orders and individual copy groups use each label a bounded number of times. Deleting the heavy child and up to four uncertain labels splits intervals and rectangles into boundedly many pieces and leaves bounded exclusive alternation (two traces change at ≤10 labels). Expand each remaining label consecutively in the relevant orders into its descendant leaves. For simple pieces this does not increase alternation, and rectangles remain rectangles. Light-child membership summed over all nodes is O(NL), so [120 §4](../../../notes/120_all_balls_on_digit_samples.md) gives one O(NJ/r) net for simple, interval and rectangle pieces at any fixed fraction of r.

For a sparse part use §2 with the **entire center ball minus the uncertain and heavy labels** as superset. These local systems have bounded VC dimension since on m labels the number of restrictions is O((1+m)^10) by lifting balls and allowing five deletions. Every selected label of this superset expands to definite hits. Thus no VC bound on path parsing is needed. Bounded-arity charts are themselves sparse. Integrating and including singletons proves the claim (integer thresholds are equivalent by constancy on (r−1,r]).

This does not obstruct [75](../../../notes/75_strips_and_four_dimensional_scales.md) or [93](../../../notes/93_fixed_sequence_unit_balls.md): a long suffix of free bits in their line-prefix tests can include polynomially many distinct children, not polylogarithmically many, and §1 uses dimension three. The sparse path property of [117](../../../notes/117_shared_polylog_thresholds.md) alone would only cover its prescribed tests; the all-ball parsing is essential here.
