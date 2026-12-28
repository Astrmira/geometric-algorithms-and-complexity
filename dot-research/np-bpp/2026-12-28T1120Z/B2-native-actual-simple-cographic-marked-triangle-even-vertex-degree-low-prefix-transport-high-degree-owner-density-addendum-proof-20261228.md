# Even vertex degrees, bounded low prefixes, and high-degree material density

2026-12-28 C7. Compact follow-up to actual simple cographic marked-triangle degree6 bounded-diameter theorem. Same connected simple graph G on actual material edges, distinct marked original triangles, every actual edge belongs to exactly3 marked triangles, verified full cut-space chart for cographic interpretation. No generic solver.

## 1. Parity excludes degree 7 as well

For any graph vertex v, count incidences of marked triangles through v with actual edges incident v. Each such triangle uses exactly TWO incident edges at v; each incident edge belongs to exactly THREE marked triangles, necessarily through v. Thus

    3 deg(v) = 2 * (# marked triangles incident to v),

so every degree is EVEN. The preceding transport theorem was stated maxdeg<=6 and its pure contraction bound first failed at 7; actual marked coverage parity also excludes degree7. Consequently any connected simple actual marked-triangle stock of maximum degree<=7 has maxdeg<=6 and diameter<=12, hence bounded size as previous. Degree8 is the first uniform maximum degree not excluded by these two arguments; do not claim existence of growing degree8 full cographic family.

## 2. Short low-degree geodesic prefixes

In arbitrary connected G with these marked triangles (no assumption global max degree bounded), let H={v:deg(v)>=8}, L=V\H (all degrees <=6 by evenness). If H empty, previous bounded size. If H nonempty, every low vertex u has distance <=13 to H.

Proof: take a shortest path from u to H of length ell>=1, all vertices except last in L. Its prefix ending at last low vertex w adjacent H has length ell−1 and is a genuine shortest path between u,w in the FULL graph (any shorter u-w path would shorten route to H). For every edge x,y of this prefix, both endpoints have actual degree<=6 in the full G, and at least three common neighbors in that same full graph (marked triangle condition). Define the old lazy measures mu_v on each low vertex v and ALL its actual neighbors: mass 1/7 on each neighbor, remaining at v. This is valid even when some neighbors high (only center degree<=6 matters). For low-low edge the exact previous explicit neighbor routing gives W1(mu_x,mu_y)<=6/7 using full graph distances, common neighbor masses cancel identically; no bound on common neighbors' own degrees needed. Point mass to low vertex measure costs deg/7<=6/7. Along the low prefix glue these couplings in full metric, so distance ell−1<=12/7+(6/7)(ell−1), giving ell−1<=12. If ell=1 trivial. Thus every low vertex within a path entirely in induced low subgraph of length<=12 of some low vertex adjacent to high. This does NOT assert all connected low components have diameter<=12 in their induced metric; shortcuts through high could exist. The prefix used is a shortest full-graph route to H, so argument valid.

## 3. Actual material edge density incident to high vertices

Let C_6=1+6 sum_{j=0}^{11}5^j, breadth-first ball upper bound of radius12 in any maxdegree6 simple graph. Every low vertex lies in such an induced-low ball centered at a low neighbor of H, by §2. Therefore

    |L| <= C_6 |{low vertices adjacent to H}|
        <= C_6 |E(L,H)|.

Let E_H be actual graph edges with at least one endpoint in H (actual material IDs), E_LL others. Each low degree<=6 gives |E_LL|<=3|L|. Hence actual total N=|E| satisfies

    N = |E_LL|+|E_H|
      <= 3C_6 |E(L,H)|+|E_H|
      <= (3C_6+1)|E_H|.

Thus whenever H nonempty, at least 1/(3C_6+1) of ALL actual material edges incident to degree>=8 vertices. In particular growing connected stock families in this simple marked-triangle cographic scope (beyond previous absolute size bound) necessarily have this high-degree incident material mass; if overall maxdegree bounded by Delta, additionally |H|>=N/[(3C_6+1)Delta]. Constants deliberately coarse. No conclusion that H itself small or that conditioning on H solves remaining low constraints, no general cographic/NP result.

No new stock. Pure extension of marked coverage and elementary transport identities.
