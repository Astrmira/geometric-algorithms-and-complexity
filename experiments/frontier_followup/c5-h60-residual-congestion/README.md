# C5 H60: dense diamond-free R8 resource restrictions

Assume the original sixteen-site case with a 60-edge K4-free complement H. The [disjoint-three-diamond exclusion](../c5-h60-three-diamonds/README.md) implies that the eight-site residual R after ANY two disjoint diamonds A,B is diamond-free. Let e be the A–B join (\(4,5,6\)) and let \(d_A,d_B\) be deficits from 16 attachments to R. Then
\[
 |E(H[R])|=18-e+d_A+d_B.
\]
Every residual vertex can have at most four neighbors among the eight diamond anchors, at most two in each diamond. We prove further e4 and e5/6 subcase reductions, not a full remaining join exclusion.

## 1. Exact dense residual census

Select a densest four-block of R, then its complement. Their internal edge counts satisfy \(a\ge b\) and \(a\le4\) because R is diamond-free. Use the existing greedy wheel-free criterion to restrict each vertex outside the first block to ≤2 neighbors into it, and use the reverse cap **only for a tie** (both are then maximally dense). Enumerate all four-vertex mask orbit representatives, all cross masks of the required size modulo independent internal automorphisms, verify that the selected first block is actually densest, and apply diamond-free plus the inherited local geometry checks. These are exact finite checks, representative chart counts, not counts of pairwise nonisomorphic full R graphs.

| R edges | Retained chart orbits | Balanced 4+4 bipartite charts | Charts with no triple sharing four internal neighbors |
|---:|---:|---:|---:|
| 14 | 85 | 8 | 72 |
| 15 | 3 | 2 | 0 |
| 16 | 1 | 1 | 0 |

At 15 edges the two balanced charts are \(K_{4,4}\) minus one edge. The one other chart is \(K_{3,5}\): the three identical 5-neighborhood rows have masks 236, and the remaining five rows have mask 19, exactly two complementary independent sides. At 16 the sole chart is \(K_{4,4}\). The greedy two-block estimate \(|E(R)|\le4+4+8=16\) already excludes larger counts. The output includes the whole nonbalanced 15-edge mask and explicit 14-edge shapes, so these assertions are independently checkable.

## 2. Residual shared-neighbor congestion

For a subset \(S\subset R\) of size s, let \(k_S(v)=|N_H(v)\cap S|\) for each of the eight external anchors v. For any pair \(u,w\in S\), the global common-neighbor cap five limits the number of anchors that can serve both:
\[
 \sum_{v\notin R}\binom{k_S(v)}2
 \le \sum_{\{u,w\}\subset S}(5-|N_{H[R]}(u)\cap N_{H[R]}(w)|).
\]
Since \(k\le1+\binom k2\) for every nonnegative integer k, this also upper-bounds external attachments to S by 8 plus the displayed capacity. In particular **any triple with four common internal neighbors needs at least one external deficit** (upper ≤11 vs requested 12 if all its sites have four anchor adjacencies). A triple sharing five internal neighbors attaches at most 8, needing at least four deficits.

- \(R=K_{4,4}\): each of the two independent parts has all six pairs sharing four internal neighbors, so at most 14 anchor adjacencies per part, and the total deficit from 32 is at least 4. For e4,R16 the deficit budget is 2, for e5,R16 it is 3: both impossible. For e6,R16 the required deficit is 4; both sides must saturate their congestion upper bounds. No e6 exclusion follows.
- \(R=K_{4,4}\) minus one edge: the triple avoiding its endpoint on each side still shares four internal neighbors. These triples are disjoint. There must be at least two deficits. This excludes e4,R15, where the budget is only 1.
- \(R=K_{3,5}\): the size-three part shares five internal neighbors and needs at least four deficits, beyond the allowed \(e-3\le3\) when R has 15 edges. Hence impossible at all e=4,5,6.
- e4 therefore has **exactly 14 residual edges, both diamond deficits zero**, and no R triple sharing four or five internal neighbors. This leaves 72 resident representative charts before further strong attachment tests. This does not say all 72 are distinct or extendible.

Replay: compile g++ -O3 -std=c++17 r8.cpp -o r8 and compare ./r8 output to R8.txt. The imported test implementation is included in ddbase.cpp. The 14/15/16 case counts and greedy selection invariants are explicit; no completion solver or coordinate fit is used for these conclusions.
