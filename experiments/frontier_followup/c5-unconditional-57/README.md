# C5: unconditional 57 exact pair edges for a sixteen-site extremizer

Let $P\subset\mathbb R^3$ be sixteen distinct sites. Define $G$ as the graph of the two-site **full bounded open-ball traces** on $P$. If the minimum strong net for balls containing at least three sites has size 12, then **$|E(G)|\ge57$**. This is unconditional, including coplanar and cospherical data. In particular a site set with at most 56 exact pair edges has an eleven-point net. It does not determine whether a sixteen-site extremizer with required net size 12 exists.

This closes exactly the unresolved five-bad-vertex profile of the preceding 57-edge conditional proof. Below, $H=\overline G$, and $K,D,C,P_4^\triangle$ respectively denote a four-clique, a diamond, a four-cycle and a paw (a triangle with a pendant edge). We use the already proved geometry-to-graph facts: every common-neighbor set in $H$ has at most five vertices and induces a matching with possibly isolated vertices; each induced twelve-site subgraph has at most 39 edges. A greedily chosen densest four-set has outside attachment at most two per outside vertex. In particular this applies to any four-clique and to every diamond in a four-clique-free graph. See the preceding universal 55, 56, and scoped 57 proofs for these imports.

## 1. Two disjoint four-cliques force one missing attachment on the twelve-set side

Suppose $|E(H)|=64$, using the existing universal 56-edge bound. The scoped 57 proof rules out a four-clique-free $H$ and says **for any four-clique $A$** its outside has exactly seven double attachments and five single attachments. This is why every vertex outside a four-clique in this hypothetical graph has at least one neighbor in it. It also gives $e(H-A)=64-6-19=39$.

The induced twelve-vertex graph $H-A$ must contain a four-clique: otherwise a greedy four-block partition puts at most three diamonds of five edges and three joins of eight edges, so its 39-edge equality forces all three diamonds and all three full joins. A full diamond/diamond join is the unique opposite-half template, as proved earlier: the missing-edge pair has two common neighbors in the other diamond. Two full joins through one diamond consequently give six common neighbors from its two internal ones and two from each other block, impossible.

Take a greedy partition of $H-A$ as $X,B,C$, with $X$ a four-clique. Every vertex of $X$ sees $A$, so $e(A,X)\ge4$. Applying the five-single/seven-double profile to $X$ itself yields
\[
 e(X,B)+e(X,C)=19-e(A,X)\le15;
 \qquad e(B)+e(C)+e(B,C)\ge 39-6-15=18.
\]
This was the key strengthening relative to the earlier equality search: there is no need to enumerate the original good/bad assignments or even attach a sixteenth vertex.

For $u=e(B,C)$, the rightmost sum and the greedy join cap $u\le8$ allow only the following charts, since $e(B)\ge e(C)$ and the two connected four-edge types are exactly $C$ and $P_4^\triangle$:
\[
 (D,D,8),\ (K,D,7),(K,D,8),\ (K,K,6),(K,K,7),(K,K,8),\
 (K,C,8),(K,P_4^\triangle,8).
\]
No assumption of symmetry for the attachment bound is made when one later block is not globally densest. In a diamond/diamond chart the entire residual eight-vertex graph $B\cup C$ is four-clique-free by greedy choice of $B$, so an outside degree cap of two there applies both ways. Between two four-cliques it also applies both ways. In any remaining $B,C$ case the enforced degree cap is only from each vertex of $C$ into $B$. For the $X,B$ and $X,C$ joins the enforced cap is from each vertex of $B,C$ into the four-clique $X$, and also the reverse cap when the other block is a clique.

## 2. Exact twelve-site chart exclusion

Use adjacency bitmasks. For each of the eight rows, enumerate all 4-by-4 join masks of the required size with the applicable one-way or two-way degree bounds. Reject intermediate graphs that already violate the common-neighbor condition. Quotient the $B,C$ masks by the independent internal automorphisms of $B$ and $C$, without quotienting the two joins into $X$. This is complete: any permitted reindexing of $B,C$ transports the joins into $X$, which are then enumerated as labeled masks. For each resulting $B,C$ chart and each split of $33-e(B)-e(C)-u$ into $e(X,B),e(X,C)\le8$, test the entire twelve-site graph. When $B=C=D$, require $B\cup C$ four-clique-free, which is necessary in that chart.

| $B,C,u$ | $B,C$ orbits | Fully tested twelve-site charts | Survivors |
|---|---:|---:|---:|
| Diamond, diamond, 8 | 1 | 5,184 | 0 |
| Clique, diamond, 7 | 4 | 20,736 | 0 |
| Clique, diamond, 8 | 2 | 90,720 | 0 |
| Clique, clique, 6 | 4 | 20,736 | 0 |
| Clique, clique, 7 | 1 | 38,880 | 0 |
| Clique, clique, 8 | 1 | 186,624 | 0 |
| Clique, cycle, 8 | 2 | 13,824 | 0 |
| Clique, paw, 8 | 3 | 31,104 | 0 |

The last test needs only the graph property (codegree at most five, and induced degree at most one among common neighbors); it does not use further geometry, completion constraints, or four-clique domination inside the twelve-site candidate. This contradicts the necessary partition. Thus $|E(H)|\le63$ and $|E(G)|\ge120-63=57$.

## Replay

Compile with C++17 and run, e.g. g++ -std=c++17 -O3 check.cpp -o /tmp/c5-core-check followed by /tmp/c5-core-check. CHECK.txt captures the exact chart counts. The analytic geometric imports are stated above and tested in the preceding packets, not recomputed by this small finite graph replay.
