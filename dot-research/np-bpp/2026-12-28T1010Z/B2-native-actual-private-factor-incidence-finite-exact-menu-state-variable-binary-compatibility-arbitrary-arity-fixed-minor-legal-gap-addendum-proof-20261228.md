# Finite exact menu states on the actual factor-incidence graph: arbitrary arity, measured explicit menu size

2026-12-28 C7. Addendum to the immediately preceding private-factor incidence boundary-copy theorem, exact stem `B2-native-actual-private-factor-incidence-quotient-bounded-arity-response-menu-edge-relaxation-boundary-copy-actual-row-owner-weight-excluded-minor-width-legal-gap-proof-20261228.md`. This improves its bounded-arity expanded-primal DP. No new minor theorem, no generic factor or menu acquisition.

## 1. Actual data and binary incidence CSP

Keep the mother's verified actual class-literal reduction, partition of original physical row owner IDs into factors B, disjoint private interiors, and complete local feasible boundary menu M_B with a verified full local private witness for each pattern. Every original physical row belongs to exactly one factor, and every nonprivate logical class in that factor is one of its boundary classes J_B. A literal is the class phase or its complement according to the actual verified label, or a verified constant. Let F be the actual bipartite factor-incidence graph, with one vertex for each shared boundary class c and one vertex for each factor B, edges (B,c) for c in J_B. There may be arbitrary boundary arity k_B.

Assume these complete menus are supplied explicitly, or have been independently acquired and verified complete. The exact relationship is crucial: M_B is the set of all feasible assignments on J_B extending to a local assignment satisfying all original owners in B. A stored witness per attainable pattern suffices, not every possible private extension.

Do NOT construct a primal clique of the boundary variables. Instead give the shared variable vertex c domain {0,1}, and the factor vertex B domain M_B (one state per actual local feasible boundary pattern). For every incidence (B,c) require only the binary compatibility constraint

    state(B)[c] = phase(c).

An original exact assignment induces a feasible assignment of these states because the menus are complete. Conversely, a solution gives consistent boundary phases and independent stored private backfills. Every actual original row then has exact count 1, since no physical owner is shared and no private variable crosses factors. If any menu is empty, there is already no original exact solution. This is merely the standard finite constraint-table dual encoding, applied to the verified actual owner quotient.

## 2. Owner-local deleted incidence relaxation

Retain the complete full menu domain even after incidence deletion. Remove a set E' of binary compatibility edges. The relaxed state at B still assigns its deleted boundary incidences, but these phases are private local copies and need not agree with the global phase at c. Equivalently, this implicitly performs the mother's existential projection onto retained neighbors, with an exact preimage recorded automatically by the full chosen state.

For any satisfying relaxed assignment, backfill the original physical class labels using global phases c (choose arbitrary phases for isolated shared vertices) and the private witnesses selected at B. Every row whose original boundary literals all agree with the selected factor state remains exact. A deleted edge (B,c) can spoil only actual rows of factor B containing a literal of c. Thus with the exact observed owner cost

    w(B,c) = number of original physical row owners in B containing class c,

the total number Q of actual nonexact rows is at most the sum of w over deleted incidences. Complements and repeated occurrences are harmless here: replacing a global phase changes all actual literals of that class consistently; a repeated class within one owner is counted once. Total weight is at most 3N since the N proper cubic rows each have three material positions. Overlapping paid owners only make this upper bound conservative.

An original exact assignment is feasible in every relaxation, so exact infeasibility of a relaxed incidence state CSP certifies original exact NO. Feasible relaxation yields a measured physical Boolean word satisfying all nonpaid owners. The monotone legal trim from the mother gives a legal word with actual D <= 2Q (for the native square cubic stock, N divisible by 3). In particular, there is no assumption that the relaxed result already has legal weight.

## 3. Width DP without an arity factor

Let a tree decomposition of the retained incidence graph have width w. For each bag, DP stores the values of the vertices themselves: a Boolean phase at a shared-class vertex and one full menu index at a factor vertex. Require each retained binary compatibility edge at a bag containing its endpoints. Standard introduce/forget/join transitions retain exactly the feasible assignments on the bag extending into its subtree; running intersection makes the chosen menu index coherent wherever the factor vertex appears. No simultaneous storage of k_B separate class vertex assignments is needed when B appears but those class vertices do not. A witness is reconstructed from backpointers, giving one actual state per factor and one actual phase per shared class.

With K=max(2,max_B |M_B|), any bag has at most K^(w+1) states; a straightforward exact DP takes K^O(w+1) times a polynomial in the given input, including explicit pattern and witness lengths. Lookup of state(B)[c] is actual table access. Costs and constraints can be processed in the polynomial prefactor; empty menus reject. For isolated factor vertices choose any feasible state, so the claim includes complete deletion of all incidences at a factor.

Fix excluded graph H and accuracy epsilon>0. By the verified Demaine–Hajiaghayi–Kawarabayashi edge-partition theorem cited in the mother, any measured H-minor-free F has a polynomially constructible partition of its edges into t parts, each removal leaving treewidth O_H(t). With t>6/epsilon fixed, choose a part of least original owner weight, at most 3N/t. Use its bounded-width retained graph and the above incidence-state DP. The algorithm returns either a sound original exact NO via an empty relaxed CSP, or a legal original physical word with D <= 6N/t < epsilon N. On the promised exact-YES vs D>=epsilon N problem, this decides both sides, since a fixed-gap NO cannot admit such a legal word. Outside the promise, a near word need not be exact. Always verify every final original physical row and the weight.

For fixed H and epsilon, this is deterministic polynomial in the entire explicitly given menu/owner input. In particular if the sum of all explicit menu and witness sizes is polynomial in N, then the promise algorithm is polynomial in N even when boundary arity grows without bound. This is the genuine strengthening of the mother's k=O(log N) expanded-primal bound. We do not claim implicit large menu acquisition, bounded domain after arbitrary projection, or an arbitrary raw graph-minor certificate. If menu sizes are exponential, the theorem's input/time may of course be exponential.

## 4. Calibration: sparse high-arity menu versus large primal clique

Use the mother's planar simple factor-network source: one shared Boolean class per network edge, plus added private boundary leaf classes so each factor has k boundary classes, and for each pair of distinct boundary classes impose an exact-one row on those two and a fresh row-private slack. The complete factor boundary menu is exactly the zero pattern or one of the k unit patterns, k+1 states. The local slack on each pair is uniquely determined. As the network is simple, distinct factors share at most one boundary class. Additional boundary leaves are isolated across factors. Thus the factor-incidence graph is a subdivision of the planar factor network with added leaves, while the ordinary retained class primal includes K_k. Stable owner disjointness and physical private-cloud backfill in the literal positive cubic occurrence compiler were proved in the mother; no new physical stock or lift is asserted.

Here a complete menu with witnesses has size polynomial in the actual logical row count O(k^2) per factor (naive explicit k+1 witnesses each of length O(k^2) is still polynomial). Choosing k to grow much faster than log N at the mother’s physical scaling (for example one factor size parameter k proportional to the number of network vertices, both growing) still yields polynomial menu-state DP for fixed H and epsilon. The expanded-primal width estimate would grow with k. This is an easy structured YES family, not a lower bound on other algorithms.

The takeaway is exact binary compatibility on the true factor-incidence graph with domain size measured by the number of attainable profiles, rather than by 2^arity. Standard finite-table CSP and minor partition facts credited. No generic small explicit menu, quotient acquisition, raw highgirth solver, or NP claim.

