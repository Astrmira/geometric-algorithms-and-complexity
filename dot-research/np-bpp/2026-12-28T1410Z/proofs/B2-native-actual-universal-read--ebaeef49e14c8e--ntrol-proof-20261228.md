# Universal read-two material region partition by cubic incidence matching, but no automatic delta-matroid menus

2026-12-28 C7. Constructive complement to the earlier actual small-region high-girth read-three counting lower and nonlinear even-delta boundary solver. Every proper square cubic physical incidence admits a literal read-two actual material region partition WITHOUT pins, via two of three perfect matchings. Regions are genuine cycles (not subgirth small regions). Their local exact/odd boundary menus need not even be delta-matroids; explicit linear connected actual cubic easy-YES control. This is an acquisition of the region occurrence premise only, not arbitrary favorable local menu/solver. No raw.

## 1. Three perfect matchings and exact read-two region acquisition

Let actual square proper incidence graph have N physical row vertices and N physical material vertices, every degree exactly3. It is bipartite (row/material shores). For any set of row vertices S, the 3|S| incident edges all land in its material neighbor set, each neighbor has total degree3, thus |Gamma(S)|>=|S|. Hall supplies perfect matching, mechanically acquire via standard bipartite augmenting path algorithm. Remove its edges; remaining graph is square bipartite 2-regular. Same argument yields second perfect matching, remaining degree1 edges third perfect matching. Distinct actual incidence edge IDs retained, polynomial time, no target/normal labels. This works regardless graph connectedness (each regular component balanced).

Take first two matchings' union. Every row/material vertex degree2, so disjoint simple alternating cycles (proper incidence ensures no duplicate edge between a row and same material). Define one REGION for each such cycle, containing precisely its original row vertices. Regions partition all original row IDs. Each original physical MATERIAL appears in two rows along its own cycle (one incidence from each of first two distinct matchings), hence those two incidence owners belong to SAME region. Its third incidence from third matching lies either in this region too or in one other region. Thus each actual material occurs in at most TWO different regions, no label pin, alias, parity deletion or external graph choice required. All original parity and exact row tables still belong to their region; no paid rows needed for this occurrence property.

This is a universal constructive actual region read-two acquisition for cubic square native inventories. It does NOT say these regions small, their boundary tables explicitly enumerable in polynomial time, or their relations obey delta-matroid exchange. In incidence girth g every alternating cycle length>=g, each such region has >=g/2 row vertices (could have linearly many). Hence consistent with earlier exact small-subgirth-region count n3=n1+sum c_i−sum beta_i: read-two avoid pins here precisely by taking cyclic regions, not small forests.

## 2. Why cycle local boundary truth may fail even weak exchange

Consider a cycle region with k row vertices and k cycle-material variables a_i cyclic, where row i contains a_i,a_(i+1) as its two cycle neighbors. Suppose each third matching incidence goes to an external material b_i not on this cycle, and each a_i third incidence outside this region. Then all variables a_i,b_i are shared boundary bits (b_i distinct by perfect matching). Its exact local boundary relation consists of

    a_i+a_(i+1)+b_i=1 for all i (ordinary integers).

Even its PARITY-only local condition has similar obstruction. The exact tuple f: all a=0, all b=1 is valid. For any index j, tuple g changes just a_j from0 to1 and changes b_(j-1),b_j from1 to0, all others as f. This is also exact (two adjacent rows now their single chosen a), with Hamming difference3. Thus relation not fixed parity, so not even delta-matroid. Moreover it fails even weak symmetric exchange: choose differing coordinate a_j. Possible other differing coordinates b_(j-1) or b_j; flipping a_j and just one b from f leaves the OTHER adjacent row with count2, violates exactness AND required odd parity. Flipping a_j alone also invalid. No valid exchange partner. This proves non-delta property for both exact and parity-only full local menus in this configuration, not just nonmatching-realizability. No general application of even-delta primary edge-CSP to these universal cycle regions. If third matching incidences mostly internal, local witness projection different; verify actual table, no inference either way.

## 3. Explicit actual connected linear YES carrier with that bad menu

For m>=6 divisible3, indices mod m. Actual materials A_i,B_i, original rows
    R_i=(A_i,A_(i+1),B_i),
    U_i=(B_i,B_(i+1),A_(i+4)).
All row slot IDs distinct, all rows distinct (R has two A one B, U two B one A; within type unique third material). A_i occurs in R_i,R_(i−1),U_(i−4), three distinct rows; B_i occurs in U_i,U_(i−1),R_i, degree3. N=2m original rows/materials, connected (each R/A cycle and U/B cycle linked by third incidences). It is even linear: same-type row pair shares at most one same-shore material since m>=6, third label unique; cross pair R_i,U_j could share both A and B only if
    j+4 in {i,i+1} AND i in {j,j+1},
which requires 4 congruent to 0,1,or2 mod m, false m>=6. No highgirth claim.

Actual exact target A_i=1 iff i=0 mod3, B_i=1 iff i=1 mod3. Check R_i: at indices0 or2 one of A_i,A_(i+1) selected, B not; at1 neither A, B1. U_i: at1 or0 one of B_i,B_(i+1) selected, A_(i+4) not; at2 neither B and i+4=0 mod3 gives A1. Thus all actual row sums1, weight N/3 by incidence.

Choose matching1 R_i−A_i and U_i−B_i; matching2 R_i−A_(i+1), U_i−B_(i+1); matching3 R_i−B_i,U_i−A_(i+4). All perfect. First two union precisely the two alternating cycles on R/A and U/B respectively. Partition rows into regions R and U; every material genuinely read in exactly these two regions, all material bits boundary. R region satisfies §2 exactly with a=A,b=B. Its complete exact menu and parity-only menu are not delta-matroids, by explicit f,g and failed exchange above, despite actual globally exact YES and even LINEAR inventory. This shows why universal read-two region acquisition alone is insufficient; nonlinear region menu exchange is a separate genuinely substantive property. No claim every possible matching choice/region partition of this source fails; this explicit valid partition does.

## 4. Scope

Hall matching decomposition gives universal read-two *material-region occurrence structure*. Even-delta backend needs independently verified explicit complete boundary menus with exchange; large cycle regions may have exponential tuples or fail exchange outright. No arbitrary complexity inclusion, no lower on all region methods or solver. No new raw, no new high-girth construction.
