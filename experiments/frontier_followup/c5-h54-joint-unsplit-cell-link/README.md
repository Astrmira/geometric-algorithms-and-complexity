# Joint star and linking test on unsplit cells

Use the sixteen-site threshold-three setting of [the linking cap](../c5-h55-linking-cap/README.md). This is a conditional feasibility filter, not an enumeration or a new unconditional missing-pair bound.

For the exact pair graph G, let T contain the triples with two common neighbors in its complement H. These are exact traces. Generate candidate cells as in [the endpoint-star proof](../c5-h56-four-packing-star/README.md); do not triangulate. Use the same facet test and intersection conditions as star2.py. Every G edge, and every endpoint of each missing pair together with its T-completions, must occur in some selected full cell.

Two extra facts for a selected full cell C:

1. C itself is an exact trace: increase its empty circumradius a little. Each three consecutive vertices of each facet form another exact trace. Indeed the facet is exposed by a linear functional; in its plane the three consecutive vertices are strictly selectable by an affine cap (choose a line cutting the two intervening boundary edges for a proper arc; a triangular facet needs no cut). Tilt the exposing functional slightly to refine the facet, keeping the finite strict gap to other cell vertices. On the common sphere the resulting strict cap is realized by shifting the center slightly in that direction and choosing the radius between the two levels. All noncell sites keep their strict outsider gap.
2. For the current collection of certified exact traces (G edges, T, selected cells and their consecutive triples), take each trace U of size ≥3. **Each triangle of U**, even one not known to be an exact trace, is unlinked with every cycle in the union of the complete graphs on traces disjoint from U. This follows from strict convex separation of U from every disjoint exact trace and the same generic perturbation as the linking cap. The triangle bounds a disk disjoint from those edges. It suffices to take the triangles through a fixed vertex of U by linearity. Critically the disjointness test is against U, not its triangle.

Run one simultaneous GF(2) system as in link.py on these data. Potentials have separate keys for each U and its triangle, but edge-crossing variables are shared globally. A failure rejects that partial choice of cells. Also, for every still uncovered target, the intersection of the consecutive-triple lists over every available covering cell is mandatory already. Add these when testing the node. Keep branching by the first covering cell for a minimum-domain target, removing incompatible cells. A successful leaf is only a necessary-condition survivor: there are no claims of realization, global gluing, or completeness beyond these guards.

## Control and replay

The controls are stress inputs, not asserted to survive any separate completion-closure screen. Starting at the H55 linking cap's REPS.txt, enumerate the graphs obtained by removing one H edge, outer order file then lexicographic increasing endpoint pair. Take zero-based indices 234,468,576. All three pass baseline GF(2) and the star test separately. The last fails their combination; two remain. In each output line after the index are two four-field groups (candidate count, DFS nodes, linking prunes, verdict), first without dynamic linking, then with it.

Run with sibling folders on a C++17 and Python 3.10+ host:

    g++ -std=c++17 -O3 ../c5-h56-four-packing-star/cell.cpp -o /tmp/cell-h54
    /tmp/cell-h54 <CONTROL.txt >/tmp/cells-h54.txt
    python3 -B starlink.py CONTROL.txt /tmp/cells-h54.txt | diff - CHECK.txt

For new files use one SURVIVOR and 16 decimal H masks per line, exactly 54 H edges. The initial cell generator expects every five-set to have a connected G triple.
