# Exact full path covers and dyadic increments for two geometric families

Scope: ordinary Erdős–Szekeres path dual of main, experiments/erdos_szekeres_20261231/path_dual.md. The general uniform and coefficientwise stretch problems remain open. This packet proves exact path-cover value and an increment on convex-position and recursively low-slope stocks. It gives an actual obstruction to a fixed-fragment proof in the general case. Generic finite controls are evidence, not a general theorem.

## 1. Exact matching formulation, without any geometric conjecture

Let P be an ordered, nonempty, general-position planar stock (n points, zero-based x order). Write U_ij, C_ij for endpoint cup and cap step lengths, u_i=max_h U_hi, v_i=max_j C_ij, H_ij=U_ij+C_ij. A nonempty increasing selected-index path J has score

    L(J)=u_first + sum_(i,j consecutive in J)(H_ij-1) + v_last.

The empty path has score zero. For 1≤q≤n define F(q) as the maximum sum L(J) over at most q pairwise index-disjoint paths, which may omit vertices. Define C(q) as the same maximum over paths covering all n vertices. Put F(0)=0. We use exact q nonempty paths for C(q); allowing at most q gives the same optimum.

Set r_i=u_i+v_i and for i<j put

    w_ij = 1 + (u_j-U_ij) + (v_i-C_ij) >= 1.

The two differences are nonnegative by the definitions of the global ranks. Directly expanding gives

    L(J)=sum_(i in J) r_i - sum_(i,j consecutive in J) w_ij.          (1)

In the bipartite graph with a left and a right copy of every index, include edge i_left,j_right precisely when i<j, of weight w_ij. A path cover of all n points by q nonempty paths corresponds exactly to a matching of size n-q: each chosen successor is unique, each predecessor unique; increasing indices prevent directed cycles. Isolated vertices are singleton paths. Conversely every such matching produces those paths uniquely. Therefore if M_k is the minimum weight of a matching of size k,

    C(q)=sum_i r_i - M_(n-q).                                        (2)

This is an equality of exact values, not a relaxation. Analogous formula with the original ranks applies to any selected subset; one must not recompute ranks on the subset when measuring the full-stock path objective.

For n≥2, r_i≥1 for every vertex (it has an earlier neighbor or a later neighbor). Splitting an existing path at connector ij increases its summed score by exactly w_ij≥1. Thus C(q+1)≥C(q)+1 for q<n. Optional F has the same strict increment: if an optimal q-path solution has a nonsingleton, split it; otherwise, if all q paths are singleton and q<n, add a missing singleton (positive r). If it uses fewer than q nonempty paths, use these operations until q or n vertices have been assigned, never lowering the score, so its maximum is attained with exactly q nonempty paths. This also holds for n=1 with F(1)=0 (no positive increment assertion needed). In particular, an optional optimum F(q) may legitimately be compared with exact cardinality matching C(q).

For arbitrary physical P, the equality F(q)=C(q) for all q is a conjectural structural statement in our current research. Substantial finite controls below support it but the general proof is not known. 

The other prospective statement

    F(2q)-F(q) >= n-q,  1≤2q≤n                                  (3)

is also conjectural generally. Since F(1)=n−1 (all indices achieve it and internal cup/cap vertices are disjoint, so H_ij≤j−i+1), if (3) held it would establish F(2^s)≥(s+1)n−2^s by induction up to n. For q=2^s>n, any collection of n singleton paths has sum Σr_i. The standard Kraft inequality Σ2^(-r_i)≤1 combines with the elementary integer estimate 2^(-r_i)≥2^(-s)(s+1−r_i), which follows from 2^k≥k+1 for every integer k=s−r_i. Summing gives Σr_i≥(s+1)n−2^s directly. Consequently the prospective increment would give the uniform path-dual inequality; it does not follow from the false single D-level doubling recurrence. We neither assert (3) generally nor the original coefficientwise stretch conjecture.

## 2. All convex-position stocks: exact F=C and formula

Assume every point of P is a vertex of its convex hull, including the cases n≤2. There are no three collinear. Except for leftmost p_0 and rightmost p_(n-1), each vertex belongs uniquely to the lower or upper hull chain. Endpoints belong to both.

Any ordered subset is in convex position. Its lower and upper chains between its leftmost and rightmost points meet only at those endpoints. In particular H_ij=j-i+1 exactly. In a cup ending at j, an internal vertex cannot be on the global upper chain: with earlier and later endpoints in P, it is strictly above their chord by concavity of the upper boundary (or the strict supporting-line property). Thus cup internal points come from the lower chain. A longest such cup can start at p_0 and take every lower-chain vertex strictly before j, then j; since p_0,... are lower-hull boundary turns, all internal turns are strict cups, and if j is upper it lies above the corresponding lower boundary continuation (equivalently every retained lower vertex remains on the lower hull of this subset). No longer cup is possible: at most one starting point outside the strictly earlier lower chain is allowed, and such a starting point cannot be earlier than p_0; if it is not p_0, at least this lower vertex is unavailable so it replaces rather than increases that count. Hence

    u_j = # lower-chain vertices strictly before j.
    v_i = # upper-chain vertices strictly after i

by the symmetric cap argument. Define

    alpha_i=i-u_i,
    beta_i=n-1-i-v_i.

These count the strictly earlier upper-only and strictly later lower-only vertices respectively. In particular alpha is nondecreasing, beta nonincreasing. Every nonempty J telescopes:

    L(J)=n−1−alpha_first−beta_last.

Over q disjoint paths, the first indices are all distinct, so the sum of their alpha is at least the sum over the first q indices. Similarly the sum of beta of the last indices is at least the sum over the final q indices. Consequently

    F(q) <= q(n−1) − sum_(i=0..q−1) alpha_i
                    − sum_(i=n−q..n−1) beta_i.                    (4)

To attain (4) while covering **all** vertices, choose the first q indices as first endpoints and last q indices as last endpoints. If 2q≤n, these sets are disjoint; pair the q earlier endpoints with the q later endpoints arbitrarily, then distribute the intervening n−2q points among those increasing paths (each lies between every first and every last). If 2q>n, the intersection of the two endpoint sets comprises 2q−n points, each a singleton path. Pair the remaining n−q first-only endpoints with n−q last-only endpoints, all correctly ordered. Their union plus the singleton intersection covers P. Thus exactly q nonempty paths attain (4), and F=C with equality in the formula.

The marginal in this formula is

    F(k)−F(k−1)=n−1−alpha_(k−1)−beta_(n−k).

For n≥2 it is at least one because alpha and beta count disjoint upper-only/lower-only types among the n−2 internal vertices; their x-intervals can overlap but their types cannot. If 2q≤n, the first marginal from q to q+1 is at least n−2q+1, since alpha_q≤q−1 (p_0 is lower) and beta_(n−q−1)≤q−1 (p_(n−1) is upper). The subsequent q−1 marginals are at least one. Summing yields exactly the claimed lower bound n−q in (3). No assertion is made that every general-position stock is convex.

## 3. All recursively low-slope concatenations

Call a stock low-recursive if it is a singleton or the concatenation of two nonempty low-recursive stocks L,R ordered wholly left then wholly right, with **every cross slope strictly less than every intrastock slope** in either constituent. This permits arbitrary imbalanced recursive trees. It is more restrictive than allowing an arbitrary choice of low/high at every node. Such stocks exist as integer coordinates by translating R far downward and enough to the right, preserving each child and giving strictly smaller cross slopes. Mixed triples have one local and one cross slope and are noncollinear; induction gives actual GP.

For an arbitrary such low join, even if either child is not low-recursive, every crossing cup first uses exactly one cross edge then a cup in R; it cannot have an earlier local edge (larger slope). Similarly each crossing cap uses a cap in L then a cross edge (no later local edge). Thus for a in L, b in R,

    U_ab=1+u_R(b),       C_ab=1+v_L(a).

Any maximizer is attainable by choosing any starting left endpoint for the crossing cup and desired right endpoint for the crossing cap. The global u in L and global v in R stay unchanged; global u at R rises by exactly one over its local u and global v at L exactly one over local v. This holds for singleton constituents too.

For nonempty J, write J_L,J_R for its restrictions (possibly empty). Directly from the path score definition and the rank identities,

    L_P(J)=1+L_L(J_L)+L_R(J_R).                              (5)

When both sides nonempty, cross connector H_ab−1=1+v_L(a)+u_R(b) supplies exactly the omitted terminal/start terms of the two local paths. When only L is met, the last vertex has global v one more than its local v; when only R is met the first vertex has global u one more. Empty J scores zero, not one.

For 1≤q≤n, let k_L=min(q,n_L), k_R=min(q,n_R). In an optimal q-path collection, the number of nonempty local paths in each child is at most its k. By (5), and nondecrease of the child's F as path count grows, its total score is at most q+F_L(k_L)+F_R(k_R). This upper bound is attained: choose exact k_L and k_R nonempty optimal local collections (possible by the marginal argument; singleton case direct). Since max(k_L,k_R)≤q≤k_L+k_R, pair exactly k_L+k_R−q local paths across the two children, all other local paths remaining on a single side. Each cross pair concatenates left path then right path, and the disjointness is preserved. There are exactly q global nonempty paths; (5) gives

    F_P(q)=q+F_L(min(q,n_L))+F_R(min(q,n_R)).                   (6)

If every child optimal collection can cover all its points, the constructed global collection also covers all P, proving F_P=C_P. Induction starts with one singleton, so this gives an exact all-q recursion for all low-recursive stocks.

For (3), assume n≥2q. Formula (6) gives increment q plus the sum of the two child increments between min(q,n_child) and min(2q,n_child). For each child:
* if n_child≤q, that increment is zero, which is at least n_child−q;
* if q<n_child<2q, its n_child−q individual marginal increments are each at least one;
* if n_child≥2q, its increment is at least n_child−q by induction.
Summing gives total at least q+n_L−q+n_R−q=n−q. The singleton base has no applicable q. This establishes (3) in the stated class and exact F=C independently of the conjectures in unrestricted geometry.

## 4. Fixed-fragment connector augmentation fails

A tempting proof of general F=C is to start from paths covering P minus one point i, retain every path fragment strictly left and right of i, and re-pair these fragments optimally, inserting i in exactly one resulting connector. If the best score including i were always at least the best original score with the same fragments, this would solve single-point insertion by re-pairing. This stronger local lemma is false.

Take P with x=0,...,11 and y coordinates

    [838215,919687,852230,793349,883974,116658,
     823311,404452,275131,240426,853497,271874].

All 220 integer triple determinants are nonzero. Omit index i=5. Consider the partition of all other vertices into J1=[0,1,6,7,8,10,11] and J2=[2,3,4,9]. Their left fragments end at A=[1,4] and right fragments begin at B=[6,9]. Keeping the four fragments exactly fixed, the old connector contributions (H_ab−1 per connector) sum to 8 for pairing A→B and 6 for pairing A→reverse(B). Trying both pairings and either connector spliced through i, the four sums are [7,7,6,6]. All fragment-internal and external start/end contributions stay identical. Thus insertion strictly loses at least one in this fixed-fragment optimum. This is not a counterexample to general full-cover equality: on this same stock direct flow and full matching give identical values [11,22,30,37,42,45,47,49,50,51,52,53] for q=1,...,12. A successful proof must allow larger augmenting changes of the path fragments and selected endpoints.

## 5. Reproducibility and limits

The native JS replay uses exact integer BigInt triple determinants and slope ordering, computes all endpoint ranks, and two different integer flow networks:
* optional path packing by vertex-capacity-one split nodes, source/start, connectors, end/sink and empty path arc, giving F;
* matching on predecessor/successor copies with min cost w (2), giving C.

For n≤9 it independently enumerates all increasing path subsets and partitions into exactly q disjoint nonempty paths by subset dynamic programming, both optional and full. Both network objectives match the independent partition values. In each convex stock it additionally checks the explicit rank formulas and every H, then formula (4). In each low-recursive integer stock it checks formula (6) directly. General random GP stocks are controls only; no assertion of a general theorem from these data.

Small replay: 27 stocks per family (convex, low-recursive, generic), 990 triples each, 162 q levels each, 75 increments each, 24 exhaustive partition controls each. Default: 500 stocks per family, 351,000 triples each, 7,000 q levels each, 3,380 increments each, 160 exhaustive partition controls each. Both replay modes include the actual 12-point connector counterexample. All tested full-cover and increment values agree/deliver bounds; the remaining unrestricted theorem is explicitly open.
