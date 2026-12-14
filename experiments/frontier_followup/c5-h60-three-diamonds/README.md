# C5 H60: exactly two is the maximum packing of disjoint diamonds

Stay in the original sixteen-site C5 setting, let H be the complement of the full exact two-site trace graph, and assume H is K4-free with 60 edges. A diamond is a \(K_4\) minus one edge. We prove that **three vertex-disjoint diamonds are impossible**. Thus by the [H60 equality results](../c5-h60-equality-structure/README.md) the packing number is exactly two if this equality graph exists; in particular the remaining eight-site induced graph after ANY two disjoint diamonds is diamond-free. This packet does not by itself exclude the remaining two-diamond join sizes 4, 5 and 6.

## Reduction to seven near-full joins

Any diamond is globally densest among four-sites in the K4-free graph. The inherited greedy wheel-free bound gives each outside vertex at most two neighbors into it. This bounds its join to any four-block above by eight, irrespective of reverse degrees. The [prior H60 deeper classification](../c5-h60-deeper-structure/README.md) excluded join sizes 3,7,8 between **any** disjoint pair of diamonds: its applicability is to the original full equality graph, not a bound inferred from small partial charts. Thus those joins are in \(\{4,5,6\}\).

Four disjoint diamonds would give at most \(20+6\cdot6=56\) edges, impossible. Given three disjoint diamonds A,B,D, the residual four-block C is diamond-free, so has at most four edges. The total is bounded by \(15+|E(C)|+3\cdot6+3\cdot8\). It follows that C has three or four edges. For three residual edges all six joins reach their maxima. For four residual edges there is exactly one unit of deficit: either one diamond joining C drops from 8 to 7, or one diamond-pair join drops from 6 to 5. There are three unlabeled 4-site types with three edges and two types with four edges. This leaves exactly seven type/defect choices. No assumption about G triangle availability beyond the inherited graph restrictions is added.

## Exact complete finite replay

The verifier selects C's unlabeled type by comparing all 24 permutations on its 4-sites. For each C-to-diamond join require degrees at most two **from C into the diamond**, leaving reverse degrees unconstrained except where independently implied. It takes orbit minima under the diamond's internal automorphisms alone for each C attachment; the labels of C are globally fixed across all joins. This is safe because there has not yet been any constraint between the diamond allocations, and all such later joins are tried in labeled form. The identical diamond blocks can be permuted before enumeration:

- With no defect, their C-attachment representative indices may sort in order.
- If the sole C-to-diamond join has size 7, that diamond can be last and the first two indices can be ordered.
- If the sole diamond-pair defect is size 5, it can be the first-pair join and those two indices can be ordered; the third is not constrained relative to them.

For each exact pair of C attachments, precompute all third joins compatible with the C+two-diamond induced 12-chart. Then assemble the full four-block chart, testing all possible labeled compatible joins. The checker uses only monotone inherited pair-codegree/induced matching, K4, forced-completion, triangle-injectivity, and [reciprocal diagonal completion](../c5-reciprocal-diagonal-completions/README.md) rejections on induced or edge-partial prefixes. A prefix can also omit edges from already placed vertices, since these rejection witnesses are monotone in adding edges; a common-neighbor set already of size five cannot grow in a legal chart. The final redundant all-12 cap and all-disjoint-diamond test are included. In all seven cases the solver encounters no complete candidate, even before those final guards. No heuristic pruning or physical-coordinate sampling occurs.

Compile g++ -O3 -std=c++17 three.cpp -o three, run ./three, and compare stdout to CHECK.txt. Source ddbase.cpp supplies the inherited local tests. The existing 4/5/6 search is not used as a proof in this packet.
