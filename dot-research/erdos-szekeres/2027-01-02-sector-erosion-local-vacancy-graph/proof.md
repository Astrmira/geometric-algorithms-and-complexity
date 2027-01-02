# Local vacancy-graph separation: comparability is harmless at erosion distance

This is a strict strengthening of the mixed diagonal-erosion theorem. It replaces global antichain assumptions by a local condition on potentially interacting holes. We retain original GP d1 extra-cap sector assumptions, the full ideal lattice, and diagonal erosion E as defined in the preceding packet.

Define a graph on the missing boundary types in any upset U: join M,N if

    E(M)⊆N and E(N)⊆M.

Call these pairs erosion-near. The graph is undirected; its definition needs no actual coordinates. The following conditions involve only its edges:
* No edge joins different boundary categories (source, sink, outer).
* A source-source edge, or sink-sink edge, joins incomparable shapes with both directional set differences of size at least two.
* Outer-outer edges are unrestricted.

There is NO restriction on a nonedge: in particular source holes or sink holes may be comparable elsewhere in the lattice, and their global sets need not be antichains. Small holes and types outside U are unrestricted.

**Theorem.** Under these local graph conditions all duplicate excess labels in U have a distinct upward assignment to missing boundary types. The full UA follows when the conditions hold globally.

## 1. Supports and prefix codes localize automatically

For every small D and every boundary slot M on any of its simultaneous-interlaced source/sink/outer choices, the previous theorem proved

    E(M)⊆D⊆M.

Consequently the entire possible missing-slot support of D is a clique in the erosion-near graph (two holes need not arise in the same interlaced choice). By the cross-category condition, all holes in that support have one category. If that category is outer, its own outer must be missing, and the local debt e_D≤1 directly gives injective own-outer assignment.

For source-only support, any actual source spine is nested. If two missing slots occurred on that spine, they would be comparable and also erosion-near, contrary to the local source-source condition. Thus at most one occurs on each interlaced choice. If D repeats, the local debt implies e_D=1 and indeed one missing slot on every choice. The source event cylinders are therefore pairwise disjoint and form a complete prefix code. The sibling-leaf argument gives a mandatory event: otherwise a pair of sibling cylinders would yield two distinct supporting holes with one directional cell difference ≤1, and those holes are erosion-near since they both support D. This is forbidden. Thus a repeated D uses its unique mandatory source hole. Sink-only support is identical after reversing the corner order. We have used only local graph conditions, not a global antichain.

## 2. Pair-detour interference is always erosion-near

It remains to show uniqueness of the mandatory assignment even when there are comparable source holes elsewhere. The key new observation is that **every boundary slot N used in an actual ordinary/exceptional pair contradiction about a fixed source hole M is erosion-near to M**, or is M itself. This is independent of whether N is missing. The same holds for sink holes by transposition.

Here are complete containment checks for all such paths.

(a) Ordinary pair. For any candidate D_h the ordinary source prefix W_h→A_h has all states N satisfying M⊆N⊆W_h. Since E(W_h)=D_h⊆M, monotonicity of erosion yields E(N)⊆M, and E(M)⊆M⊆N. This covers both candidate prefixes and their nested detour edges A_s→A_r. The opposite sink cups in the refined proof use the actual own outers of repeated candidates, and their slots support that same D_h with M; hence they are near by the support-clique observation. Auxiliary inner h=s−1 is not needed in the final contradiction, using instead common short cap from W_s.

(b) Exceptional+ordinary pair. Use the single-hole proof's notation D_0,D_s,W_0,W_s,A_0,B_0,E'. Here M is a mandatory source hole for D_0 and D_s, B_0=M minus one cell, B_0 contains D_0, and E'⊆D_s⊆M. Every state N of the prefix W_0→A_0 lies between M and W_0; every state of the detour W_s→A_0 lies between M and W_s. Thus E(N)⊆E(W_0) or E(W_s), equal to D_0 or D_s, and both are contained in M; E(M)⊆M⊆N. This proves nearness including the possible extra outer intermediate slots in the top-plateau case, without a special outer formula.

Each state N of the remaining suffix B_0→D_0 satisfies D_0⊆N⊆M. The source occurrence of M for D_0 gives E(M)⊆D_0⊆N, while E(N)⊆N⊆M. Hence it too is near.

Every state N of the exceptional connector prefix W_E'→B_0 satisfies B_0⊆N⊆W_E'. Thus E(N)⊆E(W_E')=E'⊆D_s⊆M and E(M)⊆D_0⊆B_0⊆N, proving nearness. Moreover M\N has at most one cell since B_0=M minus one.

Finally the opposite cup spines from W_0,W_s,W_E' used in the actual proof are all simultaneous-interlaced choices for D_0 or D_s (E' removes one/two distinct corners of D_s), and their slots are near by common support. All stated containments hold for the outer starts themselves and are preserved by transposition.

Thus if any required boundary type other than the intended missing M were absent, it would be an erosion-near vertex:
* A different category is forbidden by the graph cross condition.
* A same-source hole on the ordinary prefix, exceptional prefix/detour/suffix is comparable to M and forbidden.
* A same-source hole on the exceptional connector prefix differs from M in at most one cell in the M\N direction, also forbidden.

These are all possible interfering holes. The exact previous geometric detour contradictions apply unchanged, so two ordinary candidates cannot both repeat, and an exceptional+ordinary repeated pair cannot coexist. At most one duplicate class uses any mandatory source hole. The sink proof transposes this interference classification, using the full original X-cap to force true sink endpoints, as before. It does not assume an extra cap in the transposed view.

The outer assignments remain injective, and all three assignment categories are disjoint. This proves the theorem.

## 3. Graph interpretation and scope

A particular duplicate class's possible vacancies lie in one clique, hence one connected component, of the erosion graph. The theorem says isolated vacancy vertices and all components whose local edges satisfy the above conditions are completely chargeable, even if their global positions interlace. For example a sequence of far-separated comparable source vacancies is not prohibited, whereas it could not be covered by the earlier global antichain hypothesis. Arbitrary near components containing difficult edges remain open; we do not infer arbitrary component-level closure.

The exact checker verifies (i) erosion-nearness of all intermediate detour states, including those not themselves canonical simultaneous-interlaced slots for a repeated endpoint; (ii) all sibling hole pairs are near by common support; and (iii) actual shape families of comparable far holes exist. The geometry argument, not finite enumeration, proves arbitrary dimensions and vacancy counts.
