# A3 additive nearest-tie surcharge and optimal one-selector forest baseline

This extends the earlier general unique-nearest linear-in-beta length tax to ordinary arbitrary nearest ties by using an explicit nearest backbone baseline (not by pretending the other tied nearest edges are optional). It quantifies why the recently proved Delta2 tied divergence does not contradict a tie-regularized bound.

## 1. Statement

Let P be any finite distinct planar stock no three collinear, and F the complete compulsory nearest edge set including all nearest ties. Let F_* be a nearest-selector forest obtained by selecting exactly one genuine nearest neighbor for each station, with no directed cycles of length>=3, and taking the union of selected undirected edges. Let T=W(F minus F_*), W_*=W(F_*), W_0=W(F).

For any strict navigating graph G of cycle rank beta, the same constructive plane repair mechanism as the earlier coefficient64 theorem gives, **with arbitrary ties**,

C_opt-W_* <= (1+64 beta)(W(G)-W_*).

It keeps ALL actual compulsory F, not merely F_*; the omitted edges are charged as part of the residual baseline. If G has unrestricted minimum cost U, equivalently

C_opt-W_0 <= (1+64 beta)(U-W_0) + 64 beta T.

There is a stronger block-local statement: let B_C be residual length relative full F inside bridge-free block C, beta_C its cycle rank, T_C omitted selector weight W((F minus F_*) internal to C), and R_b set of residual bridges relative full F. Then

C_opt-W_0 <= W(R_b)+sum_C [(1+64 beta_C) B_C +64 beta_C T_C].

Omissions among bridges give no penalty (their original edges kept exactly). This yields a finite rank-dependent tie-sensitive bound even when the standard residual ratio with full F is unbounded: its additive term accounts for the weight of ties excluded from a chosen forest backbone. With unique nearest T=0, recovers the prior theorem, and in the unicyclic class use the separate sharp factor2 instead.

There is an optimal, polynomially constructible choice of F_* of maximum total retained weight among all one-nearest-selector forests. Let ell(v)=distance to nearest other station. Form directed graph containing ALL genuine nearest arcs v->w, and let S be its sink strongly connected components. The value ell is constant on each such component, denote ell(S). Then

max W(F_*) = sum_v ell(v) - sum_{sink SCC S} ell(S).

Thus the minimum global tie surcharge T_* = W(F)-sum_v ell(v)+sum_sink ell(S) is given explicitly by these nearest relations. This optimization concerns one-selector forests, not arbitrary spanning forests of F (which can fail the length-bound hypotheses, as the Delta2 counterexample with F itself a tree shows). One may also choose another selector forest to optimize a block-weighted penalty, but no separate optimization claim is made for that objective.

## 2. Directed nearest forest and best selector choice

For every nearest arc v->w, ell(w)<=ell(v), since v is one candidate neighbor of w. If equality, the reverse arc w->v also exists. Hence strongly connected components are exactly the connected components of the undirected equal-level mutual-nearest graph; all other arcs between components decrease ell strictly. A sink SCC contains at least two vertices, since every station has a true nearest neighbor, and no arc leaves the component.

To construct one selector forest with no directed cycles except mutual pairs, an elementary option is pick lowest global label among all nearest choices at every vertex. In a directed cycle of length>=3 all ell must be equal by nonincrease around the cycle, and both predecessor/successor are valid choices at each vertex. The rule would require successor-label less than predecessor-label at every vertex, impossible around a finite cycle (sum strict label inequalities). Thus all functional digraph cycles are 2-cycles, whose underlying undirected edge is only one edge; every functional component with one 2-cycle is an undirected tree. This proves existence. The following optimized choice is better.

In any nonsink equal-level SCC, pick a vertex having an outgoing nearest arc to a strictly lower-level SCC, select that outside neighbor at the chosen vertex, and orient a spanning tree of the mutual-nearest SCC toward this exit vertex (each other vertex selects its parent). In each sink SCC choose a genuine mutual-nearest pair, orient a spanning tree toward one endpoint of that pair containing their pair-edge, and have the root select its paired neighbor (that neighbor selects root). This gives exactly one 2-cycle per sink and none elsewhere, since inter-SCC arcs strictly decrease ell. Every station selects exactly one valid nearest arc.

For any permissible one-selector forest, directed edges carry weights ell(v), one per v. The only undirected double-counts occur at mutual 2-cycles, whose weight equals constant ell of their SCC. Therefore its undirected weight is sum_v ell(v) minus the sum of weights of its mutual root pairs. Every sink SCC requires at least one such pair (a finite functional graph inside it cannot exit, and only 2-cycles allowed). Extra pairs anywhere strictly lower retained weight because ell>0. The preceding construction attains exactly those mandatory sink pairs, proving the formula. SCC, spanning forest choices and weight computations use only actual nearest neighbor lists and are polynomial (nearest lists by direct O(n^2) squared-distance comparisons, SCC and spanning trees linear in arc count). No arbitrary long-cycle selector is accepted.

## 3. Why the earlier length proof extends: the sole nearest-uniqueness obstacle

The previous coefficient64 theorem (a3-cycle-rank-tax-constant64 and its dependencies) retains all original bridges and all original strong Gabriel internal edges, then uses a small endpoint-cluster guide stock, least-angle visible spokes and high-lift crossing-group repair. Its two geometric premises for base-edge length charging are:
(a) all actual bad non-Gabriel edges have residual cost, so their sum is within the relevant residual budget;
(b) every retained internal base edge length <= that block residual budget, with the special short-parent geometric inequality for compulsory nearest edges used in the refined hull bound. The rest of that proof does not require unique nearest (open disks/rows strict regardless of other ties, actual no3collinear retained).

Under F_* baseline, (a) still holds, since F is strong Gabriel (nearest ties included) and F_* subset F. All retained original bridges and every actual F edge are still retained in the plane construction.

For (b), any original internal edge outside F_* is part of residual budget B'_C and its length <=B'_C automatically, including omitted nearest alternatives. It is treated as a residual base edge in the refined budget-disjointness inequality, even though such an omitted edge is still compulsory in the constructed graph and indeed retained. If a retained edge f=ab is in F_*, orient it from its selected tail b to a, either direction for mutual pair. The F_* component is a nearest-selector tree. After deleting f, the tail side consists of descendants on the b side (if mutual root pair, take its b-rooted side). Along any such descendant direction, nearest distances are nondecreasing: ell(child)>=ell(parent), valid also with ties. Thus each vertex on the tail side has ell>=|f|.

Restrict to original bridge-free block C if needed. In the F_* internal forest, delete f and take the tail's tree side. Every vertex on that side is still a nearest-tree descendant as above. Since f is an original nonbridge, an actual bypass path in G[C] avoids f and must leave this tree side by some non-F_* edge r incident on a descendant. As r goes to another station from its incident vertex, |r|>=ell(descendant)>=|f|. Thus |f|<=B'_C, including tie equality. This is precisely the old nearest-tree argument, with the strict monotonicity replaced by non-strict monotonicity (only the weak length bound was used). No uniqueness assumption remains.

The refined short-parent crossing inequality for a selected edge f=b->a remains strictly valid: for a proper guide contact p, |bx|>=|ba| and |bx|<|bp|+|px|, so |px|>|pa|; same for the other guide end. Neither requires nearest strictness, since the latter strict triangle inequality is geometric under no-three-collinear. Thus all the coefficient64 proof's per-group hull estimates remain valid relative to B'_C. In particular an omitted compulsory f in F minus F_* falls under the retained **residual** Gabriel-edge budget branch (its own residual weight plus Q budget are disjoint), which also remains valid.

Every other analytic step (true guides, first contact, empty wedge same-blocker, all original bridges, high-lift true wedges) applies unchanged. Thus blockwise repair bound W(J)-W_*<=W(R'_b)+sum_C (1+64 beta_C) B'_C. Substitute R'_b cost W(R_b)+T_b, B'_C=B_C+T_C, and subtract T=W(F minus F_*)=T_b+sum T_C to obtain the exact displayed additive tie formula. There is no claim that tied-nearest edges stopped being forced. The old Delta2 divergence stock illustrates: its compulsory nearest graph itself is a spanning tree, but it includes two long edges from one tied station. A one-selector forest necessarily omits one long edge of length~1, so T~1 while the true full-F residual tends0. The new additive correction accurately permits that behavior while controlling the modified residual.

## 4. Native exact controls

check.js is a direct modification of the earlier fully verified coefficient64 rational high-lift construction. It constructs the optimal one-selector forest by mutual-nearest SCCs and outgoing nearest arc trees, verifies every selection and functional-root count, while keeping the FULL compulsory set when sampling feasible inputs and in the retained plane graph. It computes all original and local residual budgets relative to F_*, checks mandatory short-parent crossings where f selected, residual-base budget-disjointness where f omitted, all local hull sizes and true added edges, all navigation rows and plane cut preservation. The replay includes three exact actual tied-divergence stocks (K=10,20,100) with their known unique U graph, and 160 small integer random banks plus the old synthetic conflict-group exercises. It handles14 actual tied-selector graphs, with6 nonzero omitted edge counts (some ties have no omission),147 total accepted graphs,beta aggregate409,357 bad edges,714 guide direction wedge tests,3289 inherited row comparisons,48 selected-nearest parent ball checks and65 residual-base disjoint-budget checks,5336 local budget checks,428 final edge length checks,4128 cut comparisons,8654 original/final rows;6 actual nontrivial crossing groups and all3 synthetic groups. All exact pass.

selector-check.js independently enumerates ALL one-nearest choices on602 additional small physical stocks (149 tied stocks,3610 vertices). It rejects directed cycles of length>=3, checks every valid forest has at least one root per sink SCC, computes extra root pair loss by exact positive radical bounds, and verifies the proposed construction attains exactly mandatory sink roots. 817 selector assignments,815 valid forests,2 rejected long-cycle assignments,59 strictly inferior extra-root assignments,756 optimum-root assignments; maximal16 choices per stock. Both controls are independent corroboration of the structural proof; the formula does not rely on the small number of sampled tied assignment choices.
