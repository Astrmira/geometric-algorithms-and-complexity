# Exact insertion chain amplifying the central-label obstruction to six forced points

This independently checked packet gives a nested sequence of true planar K=6 opposite-three-edge-gate stocks with 8,9,10,11,12 inner points and the same six outer vertices up to exact positive coordinate scales. In these stocks the minimum necessary number of noncentral labels over **all** relaxed monotone event-coordinate schedules and fillings is respectively 2,3,4,5,6. At each step one genuine additional point is inserted, and one more point becomes individually forced noncentral (the new bad point need not coincide with the inserted point). In the last stock, all six specified points individually forbid both central colors by their exact original-bound difference-DAG tests. Thus proposed universal ≤4-bad or ≤5-bad central-compression bounds are false, strengthening our preceding physical four-bad result. These remain counterexamples to label compression only, not to the Erdős–Szekeres conjecture.

The exact actual coordinates are included in stocks.json. The independent standard-library checker verifies each true six-vertex hull, all triples in GP, all opposite gates, and exhaustive seven-subset hull counts. The resulting five histograms have no size7 and are (counts for hull sizes3,4,5,6 respectively)

    n_total14: 357,2058,931,86;
    n_total15: 857,3872,1556,150;
    n_total16: 1754,6791,2626,269;
    n_total17: 3369,11312,4317,450;
    n_total18: 5773,18468,6887,696.

Each stock has maximum convexity exactly six because its six hull vertices form a convex hexagon. Each old stock is retained in the next up to a common positive integer scaling as independently checked. The exact central 2-CNF and difference-DAG theorem are those of the previous endpoint closure result. Each stock's specified forced bad points are individually confirmed by both unary exclusions, and deleting precisely those variables makes all other points simultaneously central. A complete legal schedule and all distinct actual labels are rebuilt and checked. Thus the minimum is exact at each step, not a result of numerical search or a specific canonical padding.

## Exact one-insertion census of the last, six-bad stock

The last stock has 18 total points, hence 153 pair lines. Enumerating sectors at every nonparallel pair-line intersection and deduplicating exact sign vectors (as in the independently checked previous four-bad one-insertion packet) gives 9184 intersection vertices and 9609 distinct sector sign cells. Every interior order-type insertion cell is covered: its bounded closure has a vertex because the true hull-edge lines are among the pair lines, and its sector sign vector occurs among the exact intersection sectors. The complete rational sample construction clears denominators and checks all signs. Incident angular orders in the difference DAG are constant on each such cell, since signs determine every triple involving the new point and the relative order of forward angles sharing a point. No disjoint-angle Comparison affects the DAG.

The exact filters retain 8264 interior cells, 6462 satisfying every new pair gate, and 263 preserving no convex seven. The last filter is necessary and sufficient: every possible convex seven after insertion comprises the new point and one of the 218 old convex hexagons, and adding a GP point to a true convex hexagon makes a convex seven precisely when it lies outside exactly one of its six oriented edges (the visible edges form one chain, and the internal vertices of that chain are the old vertices removed by the new hull). The checker enumerates every old convex hexagon and performs this exact sign-bit visibility test. All inserted-point cells passing the filter recover genuine complete integer coordinate schedules with the same six forced-bad points plus every other point central.

Consequently every allowed one-point insertion into this specific six-bad stock still has minbad exactly six. This is not a global bound six or a claim concerning arbitrary multiple extensions or other stocks.

Run python check.py with the standard library only. No floating-point approximation or external optimizer is used in replay. The previous endpoint-closure and exact arrangement-cell lemmas apply verbatim and the included source reconstructs each result from the actual integers.
