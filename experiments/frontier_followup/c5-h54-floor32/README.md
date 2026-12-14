# Every 54-edge graph on sixteen vertices has a 32-edge twelve-set

Here and below “has a 32-edge twelve-set” means at least 32 induced edges. This part is purely combinatorial, with no geometry or genericity assumption. In the H54 problem it combines with the geometric upper bound 33 to leave just two possible values 32,33 of the maximum twelve-set count. This is a necessary condition, not a realization.

Suppose all twelve-sets span at most 31 edges. A graph on n vertices with m edges leaves at least m−floor(2m/n) edges when a minimum-degree vertex is deleted. This expression is nondecreasing in m. Applying the contrapositive successively shows that all 13-, 14-, 15-site subsets have at most 36,42,48 edges respectively: starting with 37,43,49 edges would leave at least 32,37,43.

Thus all vertices have degree at least six, by the 15-site cap. Any two degree-six vertices are nonadjacent, since deleting an adjacent pair would leave 54−12+1=43 edges. No degree-seven vertex has two degree-six neighbors: deleting the three would leave at least 54−(7+6+6)+2=37 edges.

Let l count degree-six vertices and h count those of degree at least eight. Relative to degree seven the total excess is 108−112=−4, so the vertices of degree at least eight have combined excess l−4 and h≤l−4. The independent degree-six vertices send 6l edges to the other vertices. Those of degree seven can receive at most one each, and the remaining h vertices can receive at most their total degree. Hence

    6l ≤ (16−l−h) + 7h + (l−4) = 12 + 6h ≤ 6l−12,

a contradiction.
