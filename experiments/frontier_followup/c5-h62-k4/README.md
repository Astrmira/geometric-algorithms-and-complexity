# C5: 59-edge floor when the exact-pair complement has a four-clique

Let $G$ be the exact two-site bounded open-ball trace graph of any sixteen distinct sites in $\mathbb R^3$ needing twelve points in a strong net for balls containing at least three sites. Let $H=\bar G$. If $H$ has a four-clique then $|E(G)|\ge59$. This is independent of generic position and is not an existence result. It uses the preceding unconditional 58 floor, the induced twelve-site H-edge cap 36, and the prior geometric complement restrictions.

## Every four-clique would have exactly four singly attached exterior vertices

To exclude equality at $|E(H)|=62$, take any four-clique $A$. There must be at least $62-6-36=20$ A-exterior edges. An exterior vertex has at most two such neighbors. Call it good if it has two, bad otherwise. Thus at most four are bad. The earlier label-category counts exclude two or fewer bad vertices at this edge count. For three bad vertices, there are at most 21 A-exterior edges, so the exterior needs at least 35 edges. The nine good vertices have $e_{GG}\le13$. At equality 13 their groups are $K_4$ and $K_{3,2}$ plus the internal two-side edge, so $e_{BG}\le18$ and the exterior has at most 34 edges. If $e_{GG}\le12$, the crude cap is $e_{BG}\le21$. When the three bad vertices have two internal edges, one pair has an internal common neighbor, reducing that pair's good-neighborhood union cap from 14 to 13, hence $e_{BG}\le20$; when they have three internal edges the cap is 19. If they have zero or one internal edge, 21 gives at most $12+21+1=34$. All remaining three-bad cases also give at most 34 exterior edges.

Thus every four-clique, not just the initially chosen one, would have exactly four singles and eight doubles outside, no zeros, and 20 A-exterior edges. The exterior has exactly 36 H-edges. The previous bad-degree budget gives $e_{BB}+e_{BG}\le28$, so $e_{GG}\ge8$.

## Exact 4-bad label completion

Use the six two-labels on $A$ (at most three good vertices per label), with H-edges between good vertices permitted only for complementary labels and within equal labels of size two. The three-completion geometry forbids an internal H-edge in a label of size three. Enumerate size vectors summing to eight, quotient by the 24 label reindexings of $A$, and enumerate all allowed labeled good-good edges with count 8…12. In the assembled 12-site core and all partial extensions require:

- the common-neighbor induced matching and codegree-five condition;
- for every H-edge, the forced triple-completion union has at most three sites and is H-independent at saturation;
- every already seen four-clique has no unattached outside vertex, at most four single and eight double attachments, and the three-label restriction.

These are necessary inherited properties; each retained partial labeling need not be realizable. The second check is the exact union over all pairs in the common neighborhood, equivalently sites seeing at least two common neighbors. For the four bad vertices enumerate all 11 unlabeled H-graphs and all individually allowed masks into the good core (a single attachment to A and any eligible subset of its eight good vertices). The depth-four extension verifies inherited properties on each prefix and achieves exactly $36-e_{GG}-e_{BB}$ bad–good edges or rejects. Counts of retained labeled good cores at $e_{GG}=8,9,10,11,12$ are $92,17,5,0,0$; the 1,254 DFS nodes give zero completions. Consequently $|E(H)|\le61$ in this class.

Run node check.mjs for exact mask replay. This packet does not claim the four-clique-free upper bound or settle the unrestricted net extremum.
