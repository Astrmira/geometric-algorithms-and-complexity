# Finite nonstar core menus parameterized only by square contacts

Combine the universal nonstar-core normal form and the local terminal-contact compression theorem. Let B be the set of old vertices lying on some simple four-cycle of H, b=|B|. If b=0 then every bank is a star/neutral or unproductive, and the core is empty. Otherwise b>=4.

For every feasible planar demand H and permitted direct-edge set D there is an exactly minimum-budget normal-form realization whose entire nonstar core has at most

    (3b-7)(b-2)

paid pairs, independently of the total old label count n. In fact for each individual square-edge equivalence class X (edges connected by a chain of common four-cycles) with d_X distinct incident old vertices, all of its nonstar paid coordinates can be limited to

    (3d_X-7)(d_X-2)

pairs.

Proof. In a minimum normal-form realization there is no connected paid-core component on l contact labels using more than C(l)=(l-2)(3l-7)/2 pairs: replace that component using its contact-local compression while leaving the entire outside plane graph fixed. The replacement has no direct old-old wire because no old terminal is contracted; all its remaining paid pairs and equality copies are nonstar. It realizes exactly the former component's old-demand edge set. Since both formerly and subsequently all its old reaches use a nonstar pair, the set E_C represented by the total nonstar core is unchanged, so the residual-cover cost of the normal form is also unchanged. A strict savings would contradict minimum budget.

Restrict the old-hub incidence minor of this optimum to the actual old labels B (no old outside B attaches to a nonstar core). Its simplicity and planarity give sum_components(l_i-2)<=2b-4 if any component is present. Every l_i<=b, hence summing C(l_i) proves the first bound. The identical argument applied only to the components of one square-edge class X and its own old incident vertices gives the second, since no comparison wire joins core components of different classes and their incidences form a plane subgraph of the same old-hub graph.

Consequently the exact core-skeleton minimization can be restricted to a finite menu for each square-edge class depending only on its incident old count d_X. For the class X enumerate all simple signed physical inventories on its d_X old symbols and at most (3d_X-7)(d_X-2) private opposite-pole paid pairs, with all matching edges, no old-old wires, only nonstar paid banks, and exact old-projected edge set contained in X. Include the empty core. This list is finite; the normal-form and local compression results guarantee that some collection of these bounded menu entries attains the exact optimum whenever any realization exists. Identify the old labels across pieces, add the residual H edges as temporary direct old wires, and require planarity on all original actual poles with their actual matching edges. The cost for that choice is the sum of private paid pair counts plus a minimum old-vertex cover of the residual edges outside D. This retains the single global planarity requirement and the single global cover term. It does not claim that independently plane menu pieces combine automatically at shared old terminals, nor that the exact minimum can be found efficiently on arbitrary H. In particular the finite core menu is a geometric inventory reduction rather than a complexity-class theorem.

For the incidence bound one may also substitute the local bipartite refinement (l_i-2)min(a_i,b_i) whenever a given square-edge class is bipartite on its incident old labels. If its part sizes are a_X,b_X, then the class's total core paid count in an optimum is at most 2(d_X-2)min(a_X,b_X) by the same per-class incidence sum. This improves bounded menus for highly unbalanced bipartite blocks.
