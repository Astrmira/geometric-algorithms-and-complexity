# C5 H60: the four-edge join between disjoint diamonds is impossible

In the inherited sixteen-site, bounded open-ball exact-pair setting, suppose the complement H has 60 edges and is K4-free. No pair of disjoint diamonds can have a four-edge join. This closes the entire e=4 branch of the prior join trichotomy. The e=5 and e=6 branches, and the separately treated K4 branch, are not ruled out here.

## Reduction and exact exhaustive order

Use [the dense residual reduction](../c5-h60-residual-congestion/README.md) including its premise that three disjoint diamonds are impossible. If e=4, the residual graph R on eight vertices has exactly 14 edges, has no diamond, and no triple in R has four common internal neighbors. Every residual vertex is adjacent to exactly two of the four vertices of each anchor diamond. The imported r8.cpp enumerates 72 representative residual charts; R8.txt is its exact output, from which the program selects the 72 charts with 14 edges and no offending triple. This is chart coverage, not an assumption that all representatives are nonisomorphic. Relabeling any covered R preserves both separate attachments and the later join. The anchors are the fixed labeled four-vertex mask 62 (all but edge 01); every specific diamond is isomorphic to this mask.

For each R, add just one diamond and allow each residual vertex any of the six possible two-anchor types. Use the preexisting monotone safe predicate from [reciprocal diagonal completions](../c5-reciprocal-diagonal-completions/README.md). First test every one-vertex and two-vertex attachment while retaining the entire already known R. In the complete assignment search, reject only if the current partial graph fails the same predicate, or if a candidate type conflicts with a previously assigned type according to their exact two-vertex prescreen. Choosing the unassigned vertex with the smallest feasible remaining type list is only a branching order; all surviving types are branched. All unassigned vertices retain their edges in R. The tests remain necessary under edge addition as well as when further vertices are appended: witnessed common-neighbor, forced-completion and partner obligations persist, and any enlargement beyond their size cutoffs already violates the cap. This proves the rejection filter does not discard any valid full chart.

Only eight of the 72 residual charts support any one-diamond attachment, with exactly four labeled attachments per active chart. For each such R take the Cartesian square of its one-diamond attachment solutions: any feasible A and B must each survive separately. The final loop uses **every** four-edge 4×4 join bitmap (1,820), without requiring matching canonical choices between the two independently labeled anchors. Thus it checks 8×4²×1,820=232,960 final charts. Each has exactly 60 edges. None passes the inherited safe predicate; the subsequent full-graph K4, disjoint-pair join and induced-twelve deletion guards never have to decide any chart.

It follows that at H60 in the K4-free case every disjoint diamond join is e=5 or e=6. This is a finite necessary-condition exhaustion, not a coordinate fit or completeness claim for the safe predicate.

## Replay

Compile and run:

    g++ -O3 -std=c++17 r8.cpp -o r8
    ./r8 | diff - R8.txt
    g++ -O3 -std=c++17 attach.cpp -o attach
    ./attach | diff - ATTACH.txt

The source ddbase.cpp is the already-used integer bitmask implementation; neither replay uses SAT/UNSAT or numerical optimization.
