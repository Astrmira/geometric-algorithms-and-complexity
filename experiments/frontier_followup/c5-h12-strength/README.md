# C5: twelve-site complement cap 36 and a stronger clique-containing floor

For sixteen distinct sites in $\mathbb R^3$ requiring a 12-point strong net for balls containing at least three sites, let $G$ be the graph of exact two-site bounded open-ball traces and $H=\bar G$. Then:

1. Every induced twelve-site subgraph of $H$ has **at most 36 edges**, improving the previous 39.
2. If $H$ contains a four-clique then $|E(G)|\ge58$, improving the previous universal 57 bound in this class. The case of a four-clique-free $H$ at $|E(H)|=63$ is not adjudicated here. This does not determine $H_{16}$.
3. Every $H$ edge obeys a combined forced-completion constraint described below. This is independent of the enumeration, and is useful even when many five-vertex tests share a pair of sites.

All claims allow degeneracies. The proof uses the preceding ball-geometry facts: every five-site subset contains a full triple trace; a full triple induces a connected graph in $G$; each common $H$-neighborhood has size at most five and induces maximum degree at most one; a nonedge of $G$ has at most three full triple completions, and when it has three the completing sites are a clique of $G$ (also in the degenerate case).

## Exact induced twelve-site proof

There are two necessary restrictions beyond the common-neighbor rule.

- When a common-neighbor set of an $H$ pair has size five, the induced matching must contain **at most one edge**. Otherwise write two disjoint edges $ab,cd$ in that five-set, with its fifth site $f$. All triples in the five-set must be full traces (adjoin the witnessing $H$ pair to any triple, making every cross pair absent in $G$). So $c,d,f$ complete the $H$ edge $ab$, and must form a clique in $G$, contradicting $cd\in H$.
- Relative to any $H$ four-clique $A$ an outside point with exactly two $H$ neighbors has its corresponding 2-label. Three outside points with the same 2-label are completions of the complementary pair of $A$: for each outside point the five-set formed with $A$ forces some full triple, and its only possible pair in $A$ is this complementary pair. By the three-completion rule these three outside points must be pairwise nonadjacent in $H$.

Both restrictions are inherited when passing to an induced subgraph (counts in the first restriction can become smaller, not larger; any witnessed five remains the true maximum). We already know every induced twelve-site subgraph has at most 39 edges. For $E\in\{37,38,39\}$, use the greedily densest ordered four-block partition $A,B,C$. The densest four-set has outside attachment at most two per vertex (the inherited wheel-free greedy bound). Apply this at both stages. Reverse degree caps are required **only if the two blocks in question tie in internal edge count**, and then they are both densest in the respective residual graph. For example if $e(A)=e(C)$ then both are globally densest in the twelve-set. The 11 possible four-vertex unlabeled graphs are generated exactly by taking orbit minima of all 64 labeled masks under $S_4$.

For each prescribed $(A,B,C)$ and split of $E-e(A)-e(B)-e(C)$ among the three cross joins, enumerate the 4-by-4 join masks with those degree rules, rejecting graph obstructions on the two-block charts first. Quotient only the $B,C$ join by the two independent internal automorphism groups; joins from $A$ stay labeled. Verify the necessary greedy constraints by direct maximum over the four-subsets of the eight-site $B,C$ core and the assembled twelve chart. The two restrictions above are then evaluated on the complete twelve chart.

| $E$ | Assembled twelve charts tested | Common-neighbor / greedy survivors | Survivors after the two geometry restrictions |
|---:|---:|---:|---:|
| 39 | 445,284 | 0 | 0 |
| 38 | 3,181,896 | 0 | 0 |
| 37 | 23,568,372 | 864 | 0 |

Thus 38 and 39 are excluded even by the graph conditions, and 37 is excluded by the extra geometry. No solver tolerances or spatial sample are used. This is an upper bound for induced twelve-subgraphs under the original sixteen-site premise; it is not a general bound for arbitrary 12-point pair graphs without that premise.

## Consequence for any four-clique in $H$

Suppose $|E(H)|\ge63$ and $A$ is a four-clique. With at most 36 outside edges there are at least $63-6-36=21$ cross edges. Each outside point sees at most two $H$ neighbors in $A$. There are therefore at most three bad points (with fewer than two); the preceding good-label category bounds already exclude zero, one or two bad points at this density. For three bad points the cross budget is exactly 21, so all three have exactly one $A$ neighbor and nine outside good points have double neighbors.

Write $e_{GG},e_{BG},e_{BB}$ for the three outside edge types. The complementary-label categories give $e_{GG}\le13$, with equality possible only as $4+5+0$: a $K_4$ and a $K_{3,2}$ plus the internal edge on the two-side. In that equality case every bad point sees at most two vertices in the $K_4$, and at most four in the five-group (full adjacency to its 4-cycle would make a wheel), so $e_{BG}\le18$. Then residual edge count is at most $13+18+3=34$.

Otherwise $e_{GG}\le12$ and $e_{BG}\le21$ by the common-neighbor cap on the three bad pairs with nine available good vertices. To reach at least 36 residual edges would force $e_{GG}=12$, $e_{BG}=21$, $e_{BB}=3$. But every bad pair now shares the third bad site, so shares at most four good sites. The sum of the good degrees of each bad pair is at most $9+4=13$, hence $e_{BG}\le\lfloor3\cdot13/2\rfloor=19$, contradiction. Thus $|E(H)|\le62$ in this class.

## Combined forced-completion condition

For an edge $ab$ of $H$ let $P=N_H(a)\cap N_H(b)$, and define the forced completion set
\[
 Q_{ab}=\{x\notin\{a,b\}: |N_H(x)\cap P|\ge2\}.
\]
For any $x\in Q_{ab}$ choose distinct witnesses $u,v\in N_H(x)\cap P$. The five sites partition as $\{a,b,x\}$ and $\{u,v\}$ with no crossing $G$ edge. Since a full triple must occur in this five-set and must be $G$-connected, the only possible full triple is $\{a,b,x\}$. Consequently $|Q_{ab}|\le3$ and, if equality holds, no edge of $H$ can join any two of its three sites. This argument applies equally to the witnessed subset of $Q_{ab}$ inside any induced subgraph, and can combine completions from many different witnessing pairs. The exact table above used only the two simpler restricted tests, not this stronger union rule.

## Replay

g++ -std=c++17 -O3 core.cpp -o /tmp/c5-h12-strength followed by /tmp/c5-h12-strength. Read CHECK.txt for its finite certificate counts; no geometry is inferred from random point placements.
