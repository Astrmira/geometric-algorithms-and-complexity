# Exact actual orientation-state split search, and counterexample to universal low-point progress

The preceding complete strict orientation criterion identifies every infinitesimal safe two-clone direction at a point p. We can enumerate all these directions exactly without constructing large coordinates at each split.

For fixed p and any two other indices i<j, the sign of slope(p,j)−slope(p,i) (slopes viewed with x increasing, even for incoming edges) is exactly the orientation sign of the sorted triple {i,j,p}. For both points before p and both after p this follows from the weighted-average identity for the long edge; for one before/one after it is the ordinary cup/cap sign. GP implies distinct slopes. Thus the exact sorting permutation of slopes at p is recoverable from the actual x-ordered triple sign table.

A gap g between the n−1 sorted old slopes (including g=0 and g=n−1) denotes theta above precisely the first g slopes. Let L=max rank of incoming slopes, R=min rank of outgoing slopes, L2=max rank of last-edge dangerous incoming two-caps, R2=min rank of first-edge dangerous outgoing two-caps, with empty lower sets −1 and empty upper sets n−1. The safe gaps are exactly g>L2, g<=R2, and (g>L or g<=R).

Replace p by two consecutive clone indices p,p+1. Every new triple with at most one clone copies the old projected sign. For triple (h,p,p+1), h<p, its sign is positive iff rank(s_hp)<g. For triple (p,p+1,k), k>p+1, its sign is positive iff rank(s_p,k_old)>=g. These are precisely the signs of an actual sufficiently small rational/real split in the nominated open slope interval. Therefore any finite sequence of such symbolic splits starting from an actual stock is itself actually realizable by choosing each displacement sufficiently small. This is not an arbitrary signotope generation.

From the exact triple signs, compute longest cup and cap paths for all endpoint pairs by ordinary dynamic programming over the last two vertices. Canonical minimal legal labels for fixed integer costs are

    E_j=max(u_j, max_{i<j}(E_i+U_ij+C_ij−1−t_i)),
    D_min=max(0,max_j(E_j+v_j−t_j)).

These are exact because each E_j must satisfy precisely the incoming lower constraints and increasing any E_i only increases downstream lower constraints; choosing minimal E gives minimal required D. For any larger D use F_j=D+t_j−E_j. Consequently a proposed safe split of a point of cost one can be tested with arbitrary reoptimization of all labels: replace its cost by (2,2), compute D_min on the new actual orientation stock, and accept iff D_min<=the old budget D. This is strictly stronger than testing a fixed clone label pair and binary retiming.

## Explicit initial dead-end: no cost-one point can split

Take actual integer points x=0,1,2,3,4,5 and y=(63869,36454,5288,6943,48327,11994), costs (1,5,5,2,2,5). GP and no-four-cap hold. Canonical E=(0,1,1,2,3,3), D_min=2. The only cost-one point is p=0. The slope order at p is (2,1,3,5,4); all safe strict infinitesimal gaps are g=0 or1.

For g=0, the new costs (2,2,5,5,2,2,5) give minimal E=(0,1,2,2,3,4,4), v=(2,2,2,2,2,1,0), D_min=3. For g=1, minimal E=(0,1,2,1,3,4,4), same v and D_min=3. Thus neither direction can preserve D even with unrestricted label reoptimization. Since no other cost-one point exists, the broad assertion that every stock with a cost-one point has some cost-one point admitting such a split is false. This is an explicit actual stock, not merely a greedy-strategy failure or a signotope-only obstruction. It does not refute mass inequality, and does not exclude a sequence that first splits higher-cost points.

## Further greedy controls and scope

The replay exhaustively enumerates all safe gaps for each cost-one point at every step and accepts only those with reoptimized D_min<=original D. It greedily selects a feasible move by minimal resulting D, maximum v, point index, gap. Across 297 actual integer GP/no4cap stocks and four cost modes (1,188 initial legal tables), it evaluates 15,874 directions, accepts 2,005 greedy moves, fully removes cost-one points in 1,046 tables, and gets stuck in 142 (these latter do not by themselves prove no alternative earlier split order). The search stops after finding five initial dead-end tables, which do refute universal immediate progress. The explicit example above is one of them; its two gaps can be replayed independently.

This symbolic method accelerates exact actual clone research, but neither greedy success prevalence nor local dead ends settle the original full weighted conjecture.
