# Leading boundary width two: an exact prefix-trie certificate and physical obstructions

This packet concerns the genuinely unclosed leading boundary width two in the original stretch coefficient target. The old dot packet 2027-01-01-anchor-boundaries-and-mixed-gap-three already proves both boundary widths at most one, so D=2 with an interior zero-cost label follows from it and is not a new closure here.

We prove a new explicit sufficient condition for the width-two boundary (mass and, under a stronger condition, all coefficients), and record several exact actual counterexamples to universalizing plausible simpler reductions. The general width-two boundary remains open.

## 1. Actual boundary and exact rank phase

Take a legal table as in main stretch.md on a GP x-ordered stock. Let z be the first zero-cost label, with E_z=2,F_z=D−2 (D≥2). Restrict to all labels strictly before z and z itself; every legal condition remains valid. The right boundary version follows by half-turn and exchanging E,F. Our leading target is

    sum_(i<z) binom(N−t_i,A−E_i) ≤ binom(N,A)+binom(N,A−1)
                                     = binom(N+1,A),
    sum_(i<z) 2^(−t_i) ≤ 2.

For D=2 and only this rightmost zero anchor, the anchor contributes its own remaining level binom(N,A−2), so the leading coefficient target implies the full stretch inequality.

Let r_i be the slope of iz. Split old pairs i<j into R if r_i>r_j, M if r_i<r_j (distinct by GP). Since r_i is the weighted average of slope ij and r_j, R means slope ij>both radial slopes and M means slope ij<both. Each R-only cap can append z as its last edge, whereas any cap to z contains only R old edges: along a cap ending at z every earlier edge is greater than its following radial slope. Thus if b_i is longest R-only cap starting i, C_iz=b_i+1. Let a_i be longest R-only cup ending at i. Then E_i≥a_i and the i,z legal inequality gives

    F_i−D+1 ≥ H_iz−2 ≥ b_i.

Since u_z≤2, every increasing radial subsequence of old x order is a strict cap: otherwise a cup triple on that subsequence can append z, yielding a three-edge cup into z. In particular pairwise M-comparable labels form an actual strict cap chain.

Process only R edges in ascending slope order, updating the incoming cup rank at its right endpoint and outgoing cap rank at its left endpoint, recording 0 for each unit incoming increment, 1 for outgoing. As usual equal slopes cannot be incident. Let W_i be the resulting prefix word, with exactly a_i zeros and b_i ones. Every R pair is prefix-incompatible because at its own update the two grid prefixes are strictly componentwise opposite ordered; all later appends preserve incomparability. Thus labels with prefix-comparable W_i have an M pair. Along any root-to-leaf branch of the binary prefix trie of these words, all the labels whose words occur on that branch form an actual M cap chain. Multiple labels with equal words are allowed.

Define residual nonnegative integer capacities

    e_i=E_i−a_i,  f_i=F_i−D+1−b_i,  L_i=e_i+f_i.

Then |W_i|+L_i=t_i+1.

## 2. Exact ungraded prefix-trie sufficiency

Suppose for every trie branch (it suffices to check branches ending in an actual maximal word) the labels I on the branch satisfy

    sum_(i in I) 2^(−L_i) ≤ 1.       (K)

Then the leading boundary mass bound holds.

Proof: assign each label a secondary dyadic binary interval of length 2^(−L_i), such that secondary intervals of labels on any common branch are disjoint. Use a recursive buddy allocator on the primary trie. Initially [0,B) is free, B=2^max L_i, with integer block lengths; request sizes B·2^(−L_i). At a trie node allocate all its labels from the free pool inherited from the ancestors. Allocate a request by taking a *smallest* free dyadic block at least the request size, bisecting as needed and keeping the unused half at each step. At every stage at most one free block of each size exists: before selecting the smallest sufficiently large block, no smaller block that could be generated (of size still at least the request) is present. If total free length is at least a positive request power of two, some free block has at least that size, since distinct strictly smaller powers sum to less than the request. By (K) each branch has sufficient total length. Recurse independently on the two children with an identical copy of the remaining free pool; labels on different primary branches need not use disjoint secondary blocks.

The resulting binary rectangles (the primary W_i cylinder, the secondary assigned cylinder) are pairwise disjoint: if primary intervals overlap, their labels lie on a common branch, hence secondary intervals are disjoint. Their total area is sum 2^(−|W_i|−L_i)=sum 2^(−t_i−1)≤1. This proves the desired bound. For fixed primary words and secondary lengths, (K) is also necessary for any such product-rectangle allocation, since each branch must use disjoint secondary intervals. It is an exact representation criterion, not a general consequence of legal geometry.

## 3. Graded prefix-trie sufficiency

Suppose additionally that residual lengths are nondecreasing along strict W-prefix inclusion, and for every trie branch I and all integer T≥0, 0≤A≤T,

    sum_(i in I:L_i≤T) binom(T−L_i,A−e_i) ≤ binom(T,A).       (G)

It is sufficient to check T up to max L_i on the branch, since larger T follows by convolving with an additional binomial factor. Then the full leading coefficient target follows, not just dyadic mass.

Indeed assign secondary words with exactly e_i zeros and f_i ones, incomparable along every common primary branch. Traverse the primary trie from root to leaves, labels with equal W in nondecreasing L. Ancestor lengths never exceed subsequent lengths by hypothesis. Maintain all already assigned secondary prefixes along the current branch. At a request length T=L_i, zero count A=e_i, each previously assigned prefix s contributes exactly binom(T−|s|,A−number of zeros in s) forbidden extensions. They are disjoint. Inequality (G) at this T,A includes the current request, so at least one word of its prescribed counts remains. Assign it and recurse on children with separate copies of the prefix inventory; siblings can reuse the secondary words. This yields the required product rectangles with exact counts.

Flatten any pairwise disjoint finite collection of dyadic rectangles to a single prefix code preserving total zero and one counts per rectangle. At a recursive node, if some remaining first-coordinate word is empty and some remaining second-coordinate word is empty, these two rectangles intersect (unless they are the same complete rectangle and hence the unique label). Otherwise at least one axis has a nonempty remaining word at every label. Split on that axis's next letter, append that letter to the single output prefix, and recursively remove it from the corresponding words. A singleton can consume all remaining letters. This is a direct guillotine proof; the earlier pinned-prefix-profile-strong-kraft packet uses the same known elementary flattening. Pairwise disjointness guarantees termination with a prefix-free code. Here each label has exactly E_i zeros, F_i−D+1 ones, total length t_i+1. Counting extensions to N+1 and zero count A proves the coefficient target.

The monotonicity in this sufficient condition is not dispensable just from branchwise coefficient feasibility. Abstract primary words empty, 0, 1; residual counts (1,1),(1,0),(0,1). The two separate branches each have graded feasible prefixes (the mixed word chosen to start opposite the child singleton), but no global assignment can make the same mixed root word incomparable with both singletons. This is an abstract allocation counterexample, not an actual stock claim.

## 4. Actual laminar obstruction; no budget drop; no fractional D0 split

All following stocks have x=0,1,...,n−1 and exact listed integer heights; the verifier recomputes every cup/cap rank and table condition.

(a) The R-word laminar criterion (K) can fail even with one zero boundary. Take
    y=(-67359,44508,4605,47147,19713,37283,30053,45293,79552,9992),
    E=(2,2,1,2,3,3,2,3,5,2), F=(4,4,3,3,3,3,2,2,1,0), D=2.
The nine R words are (111,110,110,100,101,010,01,001,000), with residual L=(2,2,0,1,2,2,1,1,2). The branch 110 contains labels 1,2 with residual mass 1/4+1=5/4. The actual table itself has no asserted coefficient violation.

(b) Deleting the sole last zero anchor need not reduce actual optimized budget to one. Take
    y=(7987,12628,85813,53801,45447), E=(0,1,2,4,2), F=(3,2,2,1,0), D=2,
    t=(1,1,2,3,0).
The four-point remaining stock has exact reoptimized D_W=2 by the ordinary endpoint path DP.

(c) Even a fractional decomposition of that leading stock into budget-zero substocks with total coefficient two is false. Take
    y=(21175,85613,99325,56833,54602,45371),
    E=(0,1,1,3,2,2), F=(3,3,2,2,1,0), D=2,
    t=(1,2,1,3,1,0).
The only zero anchor is the last. Its removal leaves five labels; among all 2^5 subsets, the actual reoptimized budget-zero feasible subsets are exactly those of size at most two. (The verifier computes every subset, not just fixed potentials.) Consequently the dual assigning 1/2 to every label has value 5/2 and is feasible for ordinary fractional D0 cover: any allowed subset costs at most one in this dual. Thus no total coefficient ≤2 cover exists, and in particular no partition into two D0 substocks. The total actual original mass is 23/8<3. This is a new one-sided D2 obstruction, not the earlier general D3 fractional decomposition counterexample.

## 5. Actual adaptive deletion Hall obstruction

Another candidate is to use the full ordinary forward rank words (all pairs including z; in this subsection use H=1,V=0), pad internally to E,F in any order and externally to desired grade A at N+2. Delete one V anywhere, hoping to inject the old-label copies into length N+1 grade A. Allow each copy every possible internal padding order independently; this still fails on a genuine five-point stock:

    y=(60877,46937,11697,14501,6169), E=(2,1,3,3,2),
    F=(2,2,2,1,0), D=2, t=(2,1,3,2,0).

The ordinary scan words are 00,01,100,101,11; true endpoint ranks are u=(0,1,1,2,2), v=(2,1,2,1,0). At N=A=3 there are four old copies (label, prescribed external tail) (0,1),(1,11),(2,empty),(3,0). Their exact unions of deletion neighbors, including ALL permitted internal padding orders, are respectively

    {0111}, {0111,1011}, {1011}, {1011,1110}.

Three first copies already have just two neighbors; all four have only three. The actual target capacity is four, and actual coefficient is four, so there is no true inequality violation. Only this plausible constrained injection method fails.

Allowing one adjacent unequal-bit swap *after* deletion repairs this specific example; exploratory native random controls over 38,944 real one-zero legal tables and 562,556 grade tests found no failure for the expanded method. This is explicitly empirical, not a theorem and not part of the frozen deterministic controls below.

Even this expanded method cannot be justified by prefix-word counting alone. In an abstract length-12 grade-7 source bank, take all words not beginning HH and with ≤3 H among the first six bits. Since
    sum_(j≤3)(binom(6,j)−binom(4,j−2))·binom(6,7−j)=330,
the source size equals the full length-11 grade-7 capacity binom(11,7)=330. Deleting one V can increase the first-six H count by at most one and an adjacent swap by at most one. Hence all target neighbors have ≤5 H in their first six bits, at most
    sum_(j≤5) binom(6,j) binom(5,7−j)=325 <330.
Literal enumeration in the verifier finds 255 neighbors, even smaller. This is an abstract obstruction with the correct head exclusion, not a claim that the source bank arises from actual geometry.

## 6. Relation to pinned G2 and scope

The leading boundary width two reduces exactly to a special earlier pinned G≤2 coefficient target by adding a synthetic far left anchor a whose slopes to all old labels and z are strictly smaller than all current secant slopes. Then H_ai−2=u_i on the old stock (any cup can prepend a, no cap can), H_az≤4, and the existing potentials A_i=E_i, B_i=F_i−D+1 satisfy A_i≥H_ai−2, B_i≥H_iz−2 and B_i+A_j≥H_ij, sum A_i+B_i=t_i+1. All old points are below chord az; reflect if desired to obtain the no-L edge class of the pinned one-sided model. This reduction alone does not settle that class. Our trie criteria exploit the special radial structure and certify many actual tables while being strictly conditional. The independent native replay constructs actual auxiliary intervals/graded prefixes and flattens them, not merely checks numerical aggregate mass.

No assertion here settles the full width two, general D2, or full ES. The old leading/trailing width-one and mixed interior gap closures retain their original exact scopes.
