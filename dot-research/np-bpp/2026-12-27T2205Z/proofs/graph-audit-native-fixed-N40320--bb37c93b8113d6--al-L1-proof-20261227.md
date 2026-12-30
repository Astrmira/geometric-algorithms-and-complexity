# Actual terminal-facing paired K menus and conditional positive J/terminal physical count lower

The underlying actual raw layered count topology is the prior source-free N40320 extraction. All statements here refer to true physical rows, without hidden source labels or target word. The positive lower at the end is conditional on the specified clean H/b and exact K-menu state, not a global fixed-gap certificate.

## 1. Fixed second region menu sweep

The terminal-facing K layer has 72 connected cubic bipartite 48-vertex components. Exactly 48 of them form 24 disjoint pairs, connected internally by 72 repeated nonterminal d' labels per pair (each occurs once as edge label in each of the two graphs). Each of these 24 paired regions thus has 96 private K materials, 72 exposed d' labels and 144 actual owned rows. The only external row on each d' is its isolated J edge row. The remaining 24 K components instead have 72 terminal labels d each.

Use the same exact paired-edge common-cut enumeration method proven for the earlier initial twin regions: anchor one vertex per connected graph, solve exact GF(2) common edge cut projection, then test the true integer condition for each cut pattern. An edge activation bit a=1-d' must equal the integer sum of its two private endpoints in both graphs. The two component orientations can be chosen independently, but inactive edges must all have equal endpoint value within each anchored labeling so that one orientation makes them both zero. All-active has four private orientations; other feasible masks have one per graph.

Predeclare order by smallest actual d' ID, cap 2^24 anchored patterns per region, global timeout 180 seconds, reuse the earlier exact C++ sweep unchanged. All 24 complete, every one dimension24 and exactly 16,777,216 candidates, total 402,653,184. Twenty regions have two masks, three have four, one has three; total 55 distinct boundary masks. Active-count histogram 0:24,72:24,3:2,69:2,9:2,18:1. All55 actual private witness words independently verified against every owned 144-row physical set, 7920 row-count checks. No retuning and no implicit assumption of uniform menu states. Selected weight inside a region including d' is 72-A'/3 for active count A', exactly as previously proved.

Replay artifacts:
- graph_nav40320_K_pair_extract.py (1859B SHA256 dd0417435b459ca3f74c5b1679e99184422b511734a5d96e82a032060cc9553f), extracts actual region JSON/text from prior explicit layered map and original raw rows.
- reuse graph_nav40320_twin_region_sweep.cpp, earlier frozen unchanged solver.
- graph_nav40320_K_pair_sweep_result.txt (3989B SHA256 f0d583b5a21c3a9982cdfd4161119c7a33332bc6e0c0b891a4f3d318b8d21be4), every mask and private witness.
- graph_nav40320_K_pair_verify.py (2305B SHA256 4792f3fd2e35bfd7285b4b466ec27215bbf8855b09591c711108e29a964a1104).
- graph_nav40320_K_pair_verify_result.json (3921B SHA256 647e574f035a084190c306c0baa50c6d8436eb9ff0c47eb45f6914dc09ef9345).

## 2. Actual three H phase groups and terminal six-upstream count

Each paired K region corresponds one-to-one to a terminal K component: all72 of its d' labels pair in isolated J rows with terminal d labels from that one terminal K comp. Each such isolated row has c (an H degree-two cycle vertex), d and d'. The 24 resulting terminal-facing modules each contain 72 such rows.

Precisely three different sets of H cycles occur in these modules, of sizes 13,9,10 in the deterministic current order. Each set serves eight terminal-facing modules. All eight modules of a group meet each actual H cycle in the same number w_h of c labels (sum_h w_h=72 for each group), all on a single shore of that cycle. Relative to a reference module, the shore patterns for every other module are either identical across all cycles or entirely complementary. Terminal triple groups are the eight distinct sign patterns on these three actual module groups, one module from each group, 72 actual terminal rows per triple. This is verified from the actual incidence and cycle bipartitions, not a recovered source variable name.

Assume for now that all b labels on these actual H cycles are zero and all their H rows exact. Then adjacent c bits on a cycle are complementary, giving one Boolean phase per connected cycle. Each reference module's total selected c labels C_g is a subset sum of the actual weights w_h for that group, and each other module total is C_g or 72-C_g according to its verified sign. All 73 counts 0..72 occur for each group. This is a clean-state premise, not an assertion about arbitrary near words.

For one module with exact paired K mask of active count A', nonterminal d' selected count is 72-A'. Let D_t denote the actual sum of its 72 terminal d bits, necessarily between 0 and 72. Each isolated J row has integer count c+d+d'. Its aggregate signed count residual from one is C_t+D_t-A'. Thus the local L1 residual of the 72 isolated J rows is at least |C_t+D_t-A'|. In a terminal triple group, the aggregate signed residual of its 72 terminal rows is sum D_t-72. The three isolated row sets and terminal set are disjoint, so the total L1 residual is at least

sum_t |C_t+D_t-A'_t| + |sum_t D_t-72|.

Minimize over 0<=D_t<=72. Put d_t=max(0,A'_t-C_t) (the desired count never exceeds 72), giving exact relaxed minimum

sum_t max(0,C_t-A'_t) + |sum_t d_t-72|.

Indeed each term's clipped point is its nearest feasible D; moving it changes the first sum by exactly its distance and cannot reduce the final absolute term by more. This is a valid lower even if clipped D values are not jointly feasible private K words. Minimize over the actual paired K menu count choices module by module. All eight terminal group row owner sets are disjoint.

Fixed exact aggregate enumeration over 73^3=389017 triples: minimum relaxed terminal/isolated-J L1 bound is zero. Precisely six minimizing triples, permutations of (0,36,36) and (72,36,36). Thus scalar aggregate counts alone do not resolve even this clean regime. Replay graph_nav40320_terminal_aggregate.py (3707B SHA256 34bd4ca3993aaf5fee882bae7cebe28472c48040df01476d5e26c0d6d21ad7ad) and result graph_nav40320_terminal_aggregate_result.json (2714B SHA256 5e50eb8307cacb8ca8780d50bf5fb696f8b4663b9af3f9243f6691b30edb3bf1).

## 3. All actual 24 consistency J components defeat the scalar half-state escape

Among all actual J cubic components, precisely 24 touch the above terminal-relevant H cycles. They split into eight components per group, and every one depends exclusively on the cycle set of its own group (all its 72 edge labels c arise there). For each group enumerate every phase word on its actual 13,9,10 cycle bits, respectively 8192,512,1024 words. On each of its eight actual connected cubic J graphs, prescribed c labels determine the exact required edge activations 1-c. Test exact integer feasibility by the same connected cut labeling criterion (spanning tree, verify all edges, orient all inactive endpoint pairs zero). This is exact local count feasibility, not merely parity.

Measured histograms of number of infeasible J components per phase word:
- group with 13 cycle bits: 0 bad for 2 words, 7 bad for 4 words, 8 bad for 8186 words;
- group with 9 cycles: 0 bad for 2, 8 bad for 510;
- group with 10 cycles: 0 bad for 2, 8 bad for 1022.
For each group the only jointly exact aggregates are 0 and 72, two phase words. Every half aggregate 36 incurs at least eight bad components, all actual distinct row supports.

For every aggregate count C_g compute the exact minimum number of infeasible J components over all actual phase words producing it. Each such component forces at least one unit of L1 integer residual somewhere among its own 72 actual rows, even when its private material bits are arbitrary. Sum these disjoint 24 J component charges with the previously derived terminal/isolated-J aggregate lower, then minimize across all 389017 actual aggregate triples. Result: rigorous minimum lower 16, attained only at the same six half-state triples. This evaluates an actual count-based lower on all allowed phase words; it does not assert any assignment actually attains 16 total residual across these regions.

The owned J cubic rows are 24*72=1728; the terminal and isolated-J regions use 576*4=2304 further actual rows, disjoint from the J cubic rows. For any legal original word satisfying this clean b0/H premise and exact paired K menus, total physical L1 residual is therefore at least 16. Since for legal x the integer counts give n0>=n2+2n3, total L1=n0+n2+2n3<=2D, so D>=8 under this specific premise. This is finite conditional evidence, not an unconditional fixed positive gap. The next separate segment projector result removes the whole-cycle coherence assumption but still exposes a dependence on b activity.

Replay graph_nav40320_terminal_J_phase.py (4936B SHA256 d7d0c3b6de1f5790cb6815b811de15a1e1f0c318ee3808efde29a80835baf7d5), result graph_nav40320_terminal_J_phase_result.json (1489B SHA256 db208cfa01ba69f21d023fd2bd4b1758ca9017bd7c69f856cb8788bf7b965fbe). Inputs actual layered map, raw rows, K pair-region extraction and complete K menu sweep. The vectorized aggregate comparison uses exact bounded integers, not numerical relaxation. All phase checks derive from actual incidence rows.
