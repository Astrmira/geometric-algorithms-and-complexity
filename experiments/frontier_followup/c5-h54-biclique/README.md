# H54 without four-cliques: no complete bipartite 4 by 4

For sixteen distinct sites in Euclidean three-space with minimum strong net twelve at threshold three for bounded open balls, let H be the graph of missing exact pair traces. Assume H is K4-free and has **at least 54 edges**. Then H contains **no K4,4 even as a noninduced subgraph**. In particular every eight sites span at most seventeen edges, and at seventeen they pack two disjoint diamonds.

This is an analytic cut, not an H54 enumeration or a claim that H54 is realizable. Unlike the [H55 core argument](../c5-h55-core/README.md), it does not need the twelve-site linking census or residual chart search. It also excludes the bare sixteen-edge bipartite anchor.

## Contact rules

Suppose S and T have four sites each, all sixteen cross pairs belonging to H. Write O for the other eight sites, E for their internal edge count, M for their contacts to S and T. Each part induces a matching by the [common-neighborhood rules](../c5-h12-strength/README.md); at least one part, say T, is independent by K4 freedom. Write m=0,1,2 for the number of S edges. For x in O let a,b count its neighbors in T,S respectively.

A site with a≥2 extends S: every triple consisting of it and two sites of S is exact because it has two common H neighbors in T. Likewise b≥2 extends T. By [four-site extender parity](../c5-four-site-extenders/README.md), in either direction at most two sites extend, of which at most one contacts the extended part. In fact:

* For m≥1 there is at most one S extender, since any S edge already has both remaining S sites as completions (all S triples are exact), leaving room for only one more. For m=2 there is no S extender: three completions of either S edge would have to form an independent set in H, but include the other edge.
* If a≥2 then b≤1: the two T neighbors have common neighborhood including S and x, so the five sites induce at most one edge. For m≥1 this forces b=0. Likewise if b≥2 then a≤1.
* Any pair in one part already has four common neighbors in the opposite part. Hence two distinct rows into the same part intersect there in at most one site. In particular, a row with four neighbors there precludes any other row with at least two.
* If x sees all T then each neighbor y of x in O with b(y)≥1 extends T, using x and one S neighbor of y as common neighbors. This applies also with S,T interchanged.

Use baseline two per row. Call a≥2 rows the T-heavy family and b≥2 rows the S-heavy family. They are disjoint. Either family gains at most three above its baseline: a row with four neighbors on its heavy side stands alone; otherwise at most one row sees three there, any other sees two, and at most one row contacts the opposite side. Gain three requires a single (4,1) row or its reflection. Rows in neither family give no gain.

We use the local [eight-site classifications](../c5-h58-r17-and-seven-join/README.md) and [rigid join](../c5-h58-four-diamond-packing/README.md): E≤18 with equality only at the m=2 shape, and seventeen edges without two disjoint diamonds require the m=1 shape. Seven sites span at most fourteen edges: fifteen would force a diamond by averaging on four sites (15·6/21>4); the three remaining sites each see at most two vertices of a diamond by the five-site trace requirement, giving at most 5+6+3=14. Thus every vertex of O has degree at least E−14 in O.

## Eliminate the three anchors in descending order

**m=2.** No T-heavy row exists. The S-heavy family gains at most two: for b=4 one must have a=0, and b=3 also forces a=0, since three S sites contain an edge and any T neighbor would complete a K4 with it and x. Hence M≤18. The total 18+M+E forces M=E=18. Every exterior row has b≥1, and one has b≥3 (two b=2 rows together gain at most one). The opposite eight-set is also of type m=2; denote its parts S',T' with T' independent. By the reverse no-heavy rule every site of S sees at most one T'. As each T' site sees S, these incidences are a perfect matching. The row x with b≥3 therefore belongs to S'. Choose a matched S edge pq seen by x and let y in T' see p. Row y has b=1 so must have a=1 for equality. Let t be its T neighbor. Now x and t have common neighbors p,q,y inducing at least the two edges pq and py, impossible.

**m=1.** Now E≤17. The T-heavy family gains at most two since a≥2 forces b=0. The S-heavy family gains at most two as b=4 forbids a positive a by K4 freedom. Thus 17+M+E≥54 forces M=20,E=17 and maximal gains with no deficits. In particular some x has a=4, and all other rows have b≥1. All its neighbors in O extend T, at least three, impossible.

**m=0.** Here E≤17 and M≥21. At least one family gains three, so after swapping parts x has (a,b)=(4,1). Since M≤22 we have E≥16. Every other row with b=0 has a≤1 and costs at least one unit of deficit. If there are no deficits and M=21, every neighbor of x in O extends T, at least three since E≥17. Otherwise (M=22 or a deficit exists) both families must gain three. Thus some y has (a,b)=(1,4). This y already extends T and has a T contact. Every nondeficient row other than x,y has (a,b)=(1,1). Such a row adjacent to x would be a second T extender with a T contact, impossible. Therefore x has at most one neighbor y plus at most 22−M deficient neighbors. But its degree in O is at least E−14≥24−M, a contradiction.

The classification of eight-sets now gives both advertised corollaries.
