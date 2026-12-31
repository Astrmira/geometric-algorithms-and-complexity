# A1 — Monotone graph-metadata precision updates for exact sparse metric closure

## Model

Extend A1-sparse-incremental-interval-metric-closure. We retain a connected sparse graph of true upper distance bounds, a sparse graph of special lower distance bounds, and a complete positive common stock-separation bound a0. Actual stock/query metric feasibility holds. Query prior intervals [l_i,u_i] and the metadata allow all metric completions; exact current coordinate envelopes are held in U, local h seeds, and sparse lower L^s, with final lower endpoint L_i=max(L_i^s,0,a0−min_{j≠i}U_j). The two-pass and arbitrary metric extension proof were given in the dependency.

Here observations may refine precision, not merely read an exact scalar:
 - lower a query upper bound u_i and/or raise l_i (including an exact read);
 - decrease a stored upper-graph edge length or add a new valid upper edge;
 - increase a stored special lower bound or add such a valid lower edge;
 - raise the common positive separation certificate a0.
All changes maintain genuine feasibility. Bounds are **only tightened**. Deleting/loosening edges, lowering a lower bound, or undoing query evidence are different operations and cannot be handled by this monotone argument without rollback or rebuilding.

**Claim:** all these updates can be batched and maintain the exact envelopes under the new metadata using only affected-region propagation on the sparse graph. No explicit all-pairs shortest paths or lower-constraint closure matrix is needed. In particular this supports conservative stock edge precision used by quantized metric sidecars; exact scalar distances or binary score kernels are not conflated.

## 1. Update the upper envelope

Let G_old, G_new be the two upper graphs. Newly inserted edges are regarded as changing an old absent infinite edge to a finite bound. Every common upper edge weight stays the same or decreases. Let U_old be the previous exact upper shortest-path envelope from all old query upper seeds.

Initialize a decrease-only Dijkstra pass on G_new with:
 - every newly decreased query upper seed (i,u_i,new);
 - for each newly added or decreased upper edge ij of final weight w, candidates U_old(i)+w at j and U_old(j)+w at i.
Retain U_old as the initial label vector and expand only strict improvements as in the earlier proof. The resulting labels are precisely U_new.

Proof: every seeded path corresponds to an old admissible upper-source path followed by a new edge, or a new query upper source, hence is an admissible new path (possibly longer than the new optimum). Subsequent relaxation along new edges cannot under-estimate true shortest envelope values. Conversely take a new shortest source-to-vertex path. If it starts at a newly decreased source, that source is initialized directly. Otherwise if it uses no changed upper edge its value is at least U_old at the vertex. Otherwise take the first changed upper edge along the path: the unchanged prefix from an old upper source has length at least U_old at its initial endpoint, so the corresponding seed is no larger than the path value there. Propagation along the remainder realizes an equally good or better label. Pruning a nonimproving vertex is valid for unchanged old envelope paths, but a subtlety is that U_old need NOT be Lipschitz for new shortened edges. Those very edges have already received both endpoint seeds. More directly, any new improving path can be decomposed at its changed edges; take its **last** changed edge whose starting prefix is not an improvement, if any. Its endpoint seed is no larger than that path value; after it all traversed vertices that matter are strictly improved or a nonimproving unchanged edge cannot create an improvement. Thus a standard full Dijkstra starting from the initial U_old labels would generate exactly the same improvements as the seeded pass with old nonimproving vertices not expanded. Dijkstra finalization on nonnegative new weights settles each changed vertex once. This argument also covers new edges and batches of multiple changes.

## 2. Update genuine local lower seeds

After U_new is available, all h contributions can only increase:
 h_i=max(0,l_i,max_{j:ij specified lower edge}(A_ij−U_j)).
For every increased query lower interval endpoint update its own seed. For every decreased U_j scan the incident lower edges in the NEW graph, increasing neighbors' candidates using their final lower bounds. For each added or increased lower edge ij of final weight A, update at both endpoints A−U_j,new and A−U_i,new, respectively. No prior maximal seed contribution is invalidated, so these local max updates yield exactly the new seed vector h. Double touching an edge is harmless and only increases accounting by a constant factor.

The common baseline a0 need not be part of h even when it increases: the same closed formula for the final lower endpoint uses the current a0 and currently maintained two U minima. The stock remains feasible, so its new upper shortest path distances satisfy D_new,ij≥a0 for distinct i,j; this is precisely the condition justifying the separate baseline formula. Special lower edges below a newly raised baseline may remain as redundant valid constraints.

## 3. Update the sparse lower envelope under shortened upper paths

The new sparse lower envelope is max(0,max_j(h_j,new−D_new,ij)). Its labels only increase because sources h grow and path weights decrease. Initialize an increase-only max-heap pass on G_new with:
 - all newly increased h seeds;
 - for every newly added/decreased upper edge ij of final weight w, candidates max(0,L^s_old(i)−w) at j and max(0,L^s_old(j)−w) at i.
As before retain old labels, propagate label minus new edge weight, and expand only genuine increases. This yields the exact new sparse envelope.

Proof is the sign-reversed path argument: any candidate corresponds to a valid old source/old path value continued along a genuine new upper edge, or to a newly raised seed. It therefore cannot exceed the true new lower envelope. Every new improving maximizing path starts with an improved seed or includes at least one changed upper edge; its prefix before the first such edge is dominated by the old L^s at that endpoint. Old L^s may cease to be Lipschitz along decreased upper edges, but both seeds of those edges have been explicitly initialized. Thus ignoring a nonimproving old vertex cannot miss a later improvement: any first later improvement from it must cross a changed edge (seeded) or go through a genuinely improved intermediate label; unchanged-edge propagation satisfies the old Lipschitz inequality. Nonnegative edge weights mean the propagated label never increases along a path; the largest valid tentative label finalizes optimal, settling every genuinely changed vertex once. Clamping at zero is safe throughout because all negative propagated labels are immaterial to a zero-based maximum.

Final exact L_i is evaluated with current baseline and tournament exclusion minimum as before. Query interval refinement or reading a new exact distance fits the same case. Feasibility ensures all these closed intervals remain sound and tight for the current metric-completion uncertainty class.

## 4. Cost and controls

Maintain sparse adjacency lists plus maps to the changed edges and a choice of indexed min/max heaps. Let Δ_U, Δ_L be the changed upper and lower edge sets, Δ_q the refined query coordinates, P_U/P_L the truly decreased U and truly increased sparse L vertices, H_+ the increased seeds. Per batch, the explicit initialization and lower-edge metadata work is bounded linearly by |Δ_U|+|Δ_L|+|Δ_q| plus sum_{i∈P_U} deg_L,new(i). Upper propagation scans at most sum_{i∈P_U} deg_U,new(i), and lower propagation at most sum_{i∈P_L} deg_U,new(i). Heap and top-two-minimum tournament operations give a logarithmic factor in stock size; seed insertion costs O(|H_+|+|Δ_U|+|Δ_q|) and maintaining changed-edge adjacency dictionaries is additional ordinary logarithmic key-update work. This is affected-region work with no universal worst-case locality (a global cascade is possible). The lazy final-baseline floor and ranked-readiness structures from the earlier packet require no full candidate update solely when a0 changes. Any further production locking or concurrent index-version protocol is separate.

The independent native replay creates 160 genuine Manhattan metric stocks with sparse initial upper bounds; then executes 2,880 batches of exact conservative refinements, often including multiple changed entries. After every batch it independently recomputes complete D, complete lower A including new baseline, complete propagated M and tight U/L, and checks every stored/lazy endpoint against those fresh formulas. It separately checks the actual Manhattan metadata remains feasible, each changed-label count exactly matches old/new stored arrays, and heap finalization remains valid. It includes 752 new upper edges, 1,289 upper edge decreases, 700 new lower edges, 110 lower increases, 1,081 query interval refinements, 624 baseline increases. There are 16,188 exact endpoint checks and observed affected-region counts in data.json. These are genuine geometric integer controls, not a production throughput benchmark.

This extends the exact uncertain-stock metric model, not fixed-Euclidean necessity. No data product, ANN storage format or kernel is modified. The result enables safe progressive interval precision using only monotone evidence.
