# Mechanical root selection for the low-rank even-direction modulator

A concise acquisition extension to the previous star-plus-extra-net-rank parametric blossom theorem. This works on a VERIFIED actual integer direction representation with every direction one or two times a directed incidence column, each original complete-coin group an independent integer interval. It does not require that the given even graph already contain a full star or a full-rank even subgraph. It does not obtain such a graph representation from an arbitrary raw chart.

## 1. Exact signed parallel aggregation about a candidate root

In one connected component of the complete actual direction graph, choose any vertex o as root. For each nonroot i, collect all doubled directions between o and i. Orient their common unscaled incidence canonically o→i. Each original grouped count has a nonnegative interval [0,S_j] after the verified signed lower-bound translation (retaining its exact prior target shift). Relative to the canonical orientation its doubled contribution is +2b t_j or −2b t_j. Their exact possible total count interval is every integer in

    [L_i,U_i]=[−Σ_opposite S_j, Σ_same S_j].

This follows by the ordinary sum of integer intervals property. For exact backfill rewrite a negative-orientation t_j as S_j−t_j in the contribution, translate the known lower shift L_i, then distribute any desired count in [0,U_i−L_i] among the original disjoint nonnegative intervals by greedily filling each up to its capacity. Restore the complemented original counts and complete-coin bits independently. Thus this aggregation neither invents new integer values nor discards genuine ones. Distinct original ordinary groups between the same endpoints may remain separate; the graph proof handles them as ordinary arcs, not in the doubled star.

Translate the merged interval by its actual lower endpoint L_i to obtain a single nonnegative star count interval [0,U_i−L_i]. Adjust the actual query target by subtracting the known canonical doubled direction 2b L_i. These shifts are exact integer operations on the full represented query coordinates, preserving all original affine offsets and prior translations.

If no doubled direction joins o and i, take L_i=U_i=0. This is a formal fixed-zero count with capacity zero and contributes no actual old-bit choice. There is no phantom positive-capacity arc or assumed available flow. In the b-matching elimination its parity interval simply has width zero and no triangle absorber (C_i=0), exactly enforcing the ordinary divergence at that vertex once the extra net is fixed. Thus a full existing star is unnecessary.

The remaining doubled directions are exactly those whose endpoints are both nonroot; retain them as extra even directions with their actual intervals. Undoubled directions unchanged (apart from already verified signed translations); loops carrying zero divergence may be chosen zero and removed. All graphs and directions refer to the actual normalized integer matrix.

## 2. Actual extra-net rank and root enumeration

For a candidate root o let G_o be the undirected graph of all remaining doubled edges, with every nonroot vertex (and optionally the isolated root) retained. Its unscaled oriented incidence matrix B_o has rank

    r(o)=|V(G_o)|−number_of_connected_components(G_o).

Every connected component's incidence span is its integer zero-sum divergence lattice, with a spanning forest furnishing a primitive integer image basis K_o of r(o) columns. Compute components and this basis directly from actual edges (parallel edges do not alter rank, loops ignored). No unknown target or source signs needed.

Try every actual vertex as candidate root and compute r(o). Select one minimizing the measured rank (ties deterministic). This takes polynomial graph time. Its doubled incident edge groups have the exact aggregation of Section 1; the remaining even net is described by integer image coordinates z∈Z^{r(o)}. The original star-plus-extra parametric blossom proof applies unchanged, including absent star groups: at fixed integer z, extra direction counts admit integer backfill by TU incidence, and ordinary token/absorber degrees have fixed parity under the even net shift. Missing star count width zero is just the fixed-degree special case. Root parity follows from total ordinary token count and target zero-total divergence, not from presence of any particular star edge.

For separate connected components of the complete actual direction graph, choose a root independently and solve independently. All direction edges then remain within their own component; reject incompatible target component sum. A uniform fixed bound on maximum selected r across components suffices for polynomial exact query decision by the previous fixed-dimensional oracle theorem (rank zero star-only capacitated b-matching, rank one elementary interval, higher fixed rank Lenstra). This is a measured root-modulator algorithm, not a proof of universally small rank or of QP complexity at growing rank. For instance the prior depth-two-tree hardness does not imply a favorable root-rank bound, and no such claim is made.

No actual source-to-native compiler, physical high-girth gap, arbitrary graphic representation, or general NP inclusion follows. The extra-net rank minimization is simply a mechanical acquisition step for the already proved conditional graph-direction query solver, with exact signed capacity and affine target bookkeeping.
