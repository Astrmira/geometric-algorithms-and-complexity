# Unified true critical-pair reassignment theorem and approximate common potential

## 1. Complete theorem and proof components

For a finite GP planar stock in the genuine common-(1,1,2) angular window, use the real H dominance order after t=y-hx, exact H longest-chain edge distances, rank maximum b and maximum convex cardinality K=b+2. A genuine rank-critical pair attains H(u,w)+c_u+m_w=b, where the actual L and M credits satisfy c_u<=1,m_w<=2. A genuine polygon-critical pair attains H(u,w)+Q(u,w)=K, where Q is attained by the actual ordinary lower cup and LM-descending upper tail to a common endpoint, each of length at most three. This is not an abstract longest-prefix length specification.

**Theorem A.** Let two original genuine critical pairs (each designated rank or polygon) be assigned their actual H-comparable source/terminal endpoints. Suppose the two swapped assignments are also H-comparable. For positive original H-prefix lengths (automatic for b>=5), their H total reassignment gain is at most ONE.

The proof divides all cases, not only the common-cone case.

1. Two rank-critical original pairs have gain <=0 because their rank endpoint-credit sum c+m is unchanged under a swap and both swapped rank scores are bounded by b.
2. A comparable source pair, or a comparable terminal pair, has gain <=1 by the independent ALL-SIZE human geometric proof in comparable-endpoint-gain-promotion. For comparable sources, the difference between H distances from the predecessor and successor source to the latter author's actual critical terminal is at most two: rank source-credit difference <=1, or shorten the original lower cup to its direct side and retain the actual tail (lose at most two). Its counterpart distance difference is at least one by H concatenation. For comparable terminals, the analogous upper distance difference at the earlier terminal's original critical source is at most two. Rank M-credit difference <=2. For polygon pairs with the successor before the common end, retain the lower cup and use a single LM tail; if the successor is after the end, retain the lower cup's prefix and replace its final endpoint. The sole apparent exception is LM-tail length three: its common end has no H predecessor, since an H-forward edge into it followed by the reversed three-edge LM tail would violate the true second directional bound. Thus the whole lower cup is LM and an H edge from the old end to the successor can be appended, saving the additional one unit. The detailed proof and actual target-promotion controls are separate.
3. If sources and terminals are separately distinct H-antichains, either the original assignment is noncrossed in x order and its swap gains at most zero by the true H-Monge inequality, or it is the crossed original assignment. In the latter the four endpoint x labels satisfy u<v<w<z. A shared source or terminal has gain zero. If swapped endpoints have an equality (a zero-edge swapped assignment) while original prefixes are positive, the comparable-endpoint cases already apply; the four distinct antichain case has strict H comparisons.
4. In the antichain crossed polygon/polygon case, a prospective gain>=2 forces a genuine short-boundary stock of at most fourteen vertices, via retained obtaining lower cups and LM tails to each rightmost endpoint and the true direct-H propagation inequalities E0. Its abstract sector/turn/short-witness model is necessary (never presumed realizable). The complete V2 finite case suite consists of seventeen deterministic CNFs covering n=4..12 unrestricted, n=13 six exhaustive deficiency/last-end branches, n=14 two last-end branches. All were independently solved and every DRUP addition checked by an independent monotone RUP checker; all 17 extracted compact proofs were also verified against just their original clause indices. The theorem follows from UNSAT of the whole necessary superset.
5. In the crossed mixed rank/polygon case, the analogous short-boundary reduction uses an actual L cup of length<=1 and M cap length<=2 for the rank witness, plus the polygon short paths; at most twelve vertices. There are exactly eighteen cases (n=4..12 times the two original-kind orientations). All have the same independent complete CNF and RUP/core verification. This excludes gain>=2 in the remaining case.

The two finite proof suites together are 35/35 checked cases, 1,301,287 total canonical CNF clauses and 507,682 compact proof additions. The canonical models/generators, mathematical necessity derivations, exact per-branch hashes and independent checker sources are separately archived. This is a computer-assisted finite proof for only the crossed noncomparable cases; the remaining comparisons have a human proof. No solver observation or geometry-realizability assumption substitutes for the independent RUP verification.

The one-unit bound is sharp. One actual stock in x order is

    (12,1721),(112,1278),(216,4217),(315,-4500),
    (415,2903),(519,3425),(603,2371),(706,3571),

with l=-100,h=3. Its exact six ranks are (3,3,3,0,1,2) and convex maximum 5. Sources 0,1 and terminals 2,5 are true H-antichains. In their ordered 2x2 matrix the H values are [[1,1],[1,2]] and Q values [[4,4],[4,3]]. Both original crossed assignments 0->5,1->2 are genuinely polygon-critical, as are the swapped pairs, and the H gain is exactly one. This actual non-conic example also gives the exact source-offset obstruction (a common perfect source potential is not automatic).

## 2. Monge sorting improves the two-pair bound to any cyclic reassignment, on antichains

For genuinely H-comparable crossed chains between two respective H-antichain source and terminal orders, the curves intersect in the dominance plane and can exchange their suffixes by true H comparisons; hence H is Monge on every finite such rectangle. All rows and columns of an original inversion rectangle are actually comparable by dominance between its extremes; no complete R,T cone is needed. Gain is nonnegative and additive over adjacent Monge cells, so monotone under enlargement of a finite inversion rectangle.

If an inversion of rows i<j and columns a>b is swapped, all inversions of the resulting assignment are enclosed in inversion rectangles of the previous assignment. Inversions not involving i,j do not change. For a new earlier-row inversion at i with its new smaller column b, use the old same row with larger a; for a new later-row inversion ending at i, use the old row j with column b. For the new earlier-row inversion at j, use old row i with the larger column a; for one ending at j, use old j's smaller column b. The original inversion i,j disappeared. Induction encloses every later inversion in some ORIGINAL inversion rectangle. Thus if every original inversion's H gain is at most one, every inversion swap during any sorting also has gain <=1.

Selection sorting the assigned terminal multiset requires at most k-1 actual inversion swaps for k original pair occurrences. Every such swap remains H-comparable. Every other comparable reassignment also sorts through nonnegative-gain Monge swaps to the same sorted pairing. Hence the total gain of any reassignment of the original k-pair multiset is at most k-1. Source/terminal repetitions are allowed; equal rows or columns add zero Monge differences. This uses separate source and terminal antichains throughout even though Theorem A itself permits comparable endpoints.

Let U be the set of distinct true critical sources of such a chosen antichain family, m=|U|. For each chosen genuine pair (u,w) impose on offsets s:

    s_v-s_u <= H(u,w)-H(v,w)+epsilon
    for every v in U with H(v,w) finite,
    epsilon=1-1/m.

Every simple difference-constraint cycle of length k<=m corresponds to a reassignment of its assigned terminal multiset along the cycle. By the preceding result its gain is at most k-1, so the sum of the cycle's right-hand sides is >=-(k-1)+k epsilon=1-k/m>=0. No negative cycle exists. Add a zero-edge supersource and choose shortest path potentials. Therefore rational offsets exist (one may multiply all values by m to work integrally). This accommodates any mixture of genuinely critical kinds, and omits impossible H comparisons.

On any active vertex v set

    F(v)=max_{u in U, u<=_H v}( s_u+H(u,v) ).

For every chosen genuine original pair and every vertex v on ANY of its actual longest H-prefix variants,

    0 <= F(v)-s_u-H(u,v) <= epsilon < 1.

The lower inequality is its own source term. Any violation of the upper one could be propagated along the rest of that true longest H path to give a violation at the selected terminal, impossible by the offset constraint. Along an actual critical edge F jumps by at least one by H-concatenation; along one same-prefix edge it jumps by at most 1+epsilon<2. Across one entire actual original prefix its total excess over the H edge length is at most epsilon. Thus a single ordinary integral rounding floor(F+constant) gives every actual critical edge jump one or two, and along any one longest prefix there is AT MOST ONE rounded jump-two edge. Different genuine longest variants may place that one jump at different depths, so this does not make the entire union of jump edges sparse automatically.

In the actual nonconic eight-point sharp example above, the first crossed original pair forces s_1-s_0<=-1+epsilon, the second s_0-s_1<=epsilon, whence epsilon>=1/2. Our m=2 bound is exact. For a purely abstract Monge test of the k-1 sorting gain bound, matrix H(i,j)=min(i,j) on 0..k-1 with cyclic shift assignment j=i+1 mod k has every original inversion gain one and total sorting gain k-1. We do not claim this abstract extremal family is a genuine geometric critical-pair family.

## 3. A genuine at-most-twelve-point central prefix separator for antichain families and large b

This is a useful consequence, not the original six-point goal. Every true rank critical h>=b-3 and every true polygon critical h>=b-4, since rank endpoint credits total at most three and Q<=6. Also all H lengths <=b. Thus each offset constraint weight is at least -4 (plus nonnegative epsilon). The shortest-path solution from the zero supersource can be chosen with

    -4(m-1) <= s_u <= 0

for every source: remove nonnegative cycles from a shortest path so its nonzero edges number at most m-1. The original supersource edge is zero. Take b>=4(m-1)+7 and K0=1. For every source u and every original selected longest prefix length h, the integer depth k_u=K0-floor(s_u) obeys 1<=k_u<=h-1. Indeed k_u>=1 and k_u<=1+4(m-1) while h-1>=b-5. If b>=4(m-1)+10, use K0=3 instead; then every chosen depth lies in [3,h-3], giving the stronger central allowance Hin,Hout>=3. More generally any integer level satisfying these depth bounds can be used.

Let C_K be the union, over every selected original pair (u,w), of all its active prefix vertices v with H(u,v)=k_u. It meets every original longest H prefix, since along a longest path its prefix distances equal its successive integer edge counts; otherwise replace a prefix to contradict maximality. Every selected vertex is H-internal; for the stronger central allowance it has actual H predecessor and successor chains of length at least three.

Write alpha_u=s_u-floor(s_u) in [0,1). The approximate error bound gives each selected v belonging to u

    K0+alpha_u <= F(v) <= K0+alpha_u+epsilon < K0+2.

Thus C_K lies in at most two successive integral F levels. F increases by at least one under every actual H comparison. Each individual level is an H-antichain of internal H vertices, and such antichains have size <=6 (ordinary LM cup and cap edge lengths <=2 by the one-H-edge directional extensions; the cup-cap theorem gives binomial(4,2)=6). Hence |C_K|<=12. Furthermore if p<q are selected, any physical intermediate H vertex would give F(q)-F(p)>=2, contradicting their common open-width-two F range. Comparable selected vertices are actual H covers, so the entire cut is H-order-convex and any subset remains order-convex.

There is a sharper comparison description. If p,q are selected by sources u,v respectively and p<_H q, then

    K0+alpha_u+1 <= F(p)+1 <= F(q) <= K0+alpha_v+epsilon.

Consequently alpha_v-alpha_u >= 1-epsilon=1/m. This applies to EACH possible selected owner on either point, including multiple prefixes/sources. Comparability is only across the two adjacent integral F levels and strictly from smaller to larger source fractional phase. It does not assert every such phase-ordered pair is physically comparable.

For a family consisting of every genuine critical pair (when its source and terminal sets really are antichains), this C_K is a real deletion reducing both the full maximum rank and maximum convex cardinality. For an arbitrary chosen antichain-source/terminal subfamily it only hits the specified prefix collection. In a stock with comparable endpoint families one cannot use the Monge sorting step on the entire family without another argument. The bound twelve is scoped and does NOT close the general six-cut or W(b)=6b-5 conjecture.

## 4. Exact refinement of the two-layer candidate via bipartite cover

Fix any such C_K (or other candidate set meeting all specified longest prefixes whose H-height is at most two and every comparable pair is an actual H cover). Every original maximum H prefix intersects C_K in either one or two vertices. If it contains two, they are comparable and because they are an H cover they are consecutive on that path. Define M (mandatory physical vertices) to consist of points v in C_K for which SOME actual original maximum H prefix has C_K intersection exactly {v}. Define G on C_K by including every undirected pair {p,q} that occurs as a real consecutive critical edge in at least one of the original chosen prefixes, with both endpoints in C_K. Any such edge's witnessing prefix has no third point of C_K (H-height two). Conversely every two-point intersection is such an edge. Thus these singletons and edges describe the complete intersection family, not just chosen representative paths.

The exact optimization if only vertices of C_K may be deleted is

    min |D| = |M| + minimum vertex cover size of G[C_K minus M]
            = |M| + maximum matching size of G[C_K minus M].

The first equality is immediate because all singleton witnesses force membership of M and every unhit edge is a two-vertex witness that requires one endpoint. Conversely these conditions hit every original path. The second is König's theorem: G edges run between the two adjacent floor F levels, hence bipartite. Each subset of C_K remains order convex. This refines the twelve-point deletion without reconstructing a global graph separator and counts only real physical points. It is also possible to independently check it by enumerating subsets of at most twelve candidate vertices.

The mandatory test is exact: for each original pair include every actual critical H edge belonging to its longest-path DAG. Delete C_K other than v in that DAG. Then a surviving path via v exists iff there is reach from its source to v and from v to its terminal. This is the singleton condition; no ordinary nonmaximal paths are included. The pair-graph test checks actual critical edge membership. For any resulting cut recompute all original H distances on the actual depleted stock (and, when the chosen family equals the full critical pair collection, recompute the full directional rank and convex cardinality). As a quick sufficient bound, the matching size is at most floor((|C_K|-|M|)/2); therefore |M|+|C_K|<=13 is enough for a true at-most-six-point restricted cut. If all mandatory points lie in one side, that whole side alone is a six-cut. These are sufficient conditions, not proved universally true. A sparse real nonconic example has a three-point two-layer candidate with comparable selected vertices, and some choices of level are refinable to two, demonstrating that this extra matching step can be substantial. Others have mandatory vertices in both sides. The general proof of six remains unresolved.

## 5. Native actual controls

The accompanying exact BigInt replay independently reconstructs every true selected rank/polygon-critical pair on the canonical/hybrid/phase/sparse and genuine eight-point nonconic stocks. It chooses source and terminal antichain subfamilies, checks real finite H distances, each two-pair bound, the difference constraints, every actual active vertex and every critical edge error/jump bound. It constructs the actual two-layer candidate for safe parameters (and multiple levels when the exact offset system is obstructed), checks order convexity and the comparison-phase staircase, and verifies the refined exact matching cut and actual post-deletion longest-chain ranks. Small candidate subsets are independently enumerated against their exact singleton/pair witnesses. Full-family cases recompute both original geometric maxima. A separate abstract Monge sample checks the inversion rectangle containment under all selection swaps, plus the exact cyclic-shift extremal test. These finite controls are supplemental to the mathematical and computer-assisted proof above.

    node replay.js small
    node replay.js default

The completed theorems are the one-unit genuine two-pair H reassignment bound, the approximate antichain-family source potential, the specified twelve-point central cut and its exact bipartite refinement. The unrestricted common-(1,1,2) six-point deletion conjecture is NOT claimed.
