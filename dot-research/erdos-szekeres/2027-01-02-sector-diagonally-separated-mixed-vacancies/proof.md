# Mixed boundary-vacancy augmentation via diagonal erosion separation

This extends the separated one-side antichain theorem to arbitrarily many mixed source/sink/outer boundary holes under an explicit cross-category separation. It is a geometric rank-lattice result within the ordinary GP d1 extra-cap sector, not arbitrary mixed vacancy closure.

Use the full a×b ideal lattice L. For an ideal X of row widths x_1,...,x_b, define its diagonal erosion

    E(X)_r=max(0,x_(r+1)−1), r=1,...,b−1;  E(X)_b=0.

Equivalently retain only cells with both coordinates at least two, then subtract one from each coordinate. This definition is symmetric under transposition, even at empty/degenerate boundaries.

Suppose the missing boundary types in an upset U satisfy:
1. Within the nonouter full-width (source) category, distinct holes are incomparable and each directional set difference has at least two cells.
2. Within the nonouter full-height (sink) category, the same condition holds.
3. For any two holes M,N of different categories (source, sink, outer), at least one diagonal erosion fails containment in the other:

       E(M) not subset N  OR  E(N) not subset M.

There is no same-category restriction on outer holes. Small holes in U are arbitrary, and missing types outside U have no effect on the theorem.

**Theorem.** Every actual duplicate excess in U admits an injective assignment to a missing boundary ideal containing its exact outgoing ideal. In particular the Hall inequality in U holds. If the conditions hold globally, the full upward augmentation UA follows.

## 1. Erosion bounds for every simultaneous interlaced spine

Fix a small endpoint D and any simultaneous-interlaced inner w with outer W=(a,w_1+1,...,w_(b−1)+1). Every actual boundary type M potentially appearing on the source/sink spine pair (including W) satisfies

       E(M) subset D subset M.                        (1)

For a source slot S_j(W,D), the right containment follows from interlacing and the strictly extended first j rows. For the left containment, if r+1≤j then M_(r+1)=w_r+1, so E(M)_r=w_r≤D_r; otherwise M_(r+1)=D_(r+1), again E(M)_r≤D_r. The sink case is its transpose. For W itself E(W)=w≤D and the other containment holds. This includes all simultaneous-interlaced choices, whether or not the intermediate small inner parameter is occupied, and whether a boundary slot is missing.

For any repeated D in U, if two holes M,N of different categories occurred on any two of its possible simultaneous-interlaced spine pairs (the choices need not be the same), (1) would give both E(M)⊆D⊆N and E(N)⊆D⊆M, violating condition 3. Consequently the entire possible boundary-hole support of each repeated D is confined to a single category. The local debt requires at least one hole somewhere, so this category is defined uniquely.

If only outer holes support D, local debt for its own-inner choice says W_D is missing and e_D≤1. Its extra label can be assigned to W_D, distinct for distinct D.

If only source holes support D, every sink spine and outer on its simultaneous-interlaced choices is present. The exact prefix-code argument from the separated one-side theorem applies: the source events form a disjoint complete prefix code if D repeats, hence the separation condition forces one mandatory source hole. Also e_D=1. Assign D's extra label to its unique mandatory source M. The same argument for only sink support uses corner order reversed and yields a unique mandatory sink hole. This assigns every extra one candidate missing superset. It remains to prove these assignments do not collide.

## 2. Detour noninterference across categories

Outer assignments are injective by the bijection D↔W_D. No collision can occur across categories. For a fixed missing source M, the mandatory candidate family is the previous ordinary chain plus at most one exceptional plateau candidate. The earlier pair contradictions continue to apply:

* All required source-nonouter intermediate slots of the ordinary pair proof strictly contain M. Other source holes are incomparable.
* All required source-nonouter slots of the exceptional pair proof are either comparable with M, or belong to the special connector prefix W_E'→B_0 with B_0=M minus one cell. Other source holes cannot occur by condition 1.
* All required opposite-side sink spines are simultaneous-interlaced choices of one of the actually repeated endpoints. In the ordinary pair proof the final full cup can use W_s, as noted in the source+outer reduction, so no extra hypothetical inner endpoint is required. In the exceptional+ordinary proof the connector inner E' is obtained by removing one/two distinct removable corners of D_s, and hence is simultaneous-interlaced with D_s. Therefore every required opposite-side slot, and each of these corresponding outer starts, belongs to the possible support of a repeated D whose support is source-only. They cannot be missing by Section 1.

There is one possible kind of extra outer slot not already covered by this support argument. The detour W_s→A_0 for an exceptional+ordinary pair can pass through additional outer types when the plateau end j=b−1, so A_0=W_0 is itself outer. At other j the first row removal reduces height below b and no extra outer slot occurs. In the top-plateau case its outer intermediate inner parameters all have the form

       Z_i=(s,t^(i−1),(t−1)^(j−i),0),   1≤i≤j−1,

and the corresponding outer W_Z satisfies E(W_Z)=Z_i⊆M⊆W_Z. Here M=(a,t^(j−1),0); the containments follow immediately from s≤a−1 and the displayed plateau widths. Also E(M)⊆M⊆W_Z. If such an extra outer slot were missing, the pair M,W_Z would satisfy mutual erosion containment, contrary to condition 3. Thus these extra outer slots are also occupied.

All actual ranks, nested-order arguments and slope-turn intervals of the one-hole ordinary/exceptional exclusion proofs remain valid. They show at most one repeated D can be assigned to M. In the sink case transpose the shape/interference argument. The opposite actual source cap spines are full and hence each repeated second point is a true C-sink by the original whole X-cap bound, exactly as in the separated single-side theorem; we do not invoke any unassumed swapped cap bound. Its ordinary/sink-exceptional pair proof is unaffected, including transposed extra outer slots because the erosion commutes with transposition. Thus each mandatory sink slot also receives at most one duplicate excess.

Combining the three categories proves the claimed injective assignment. One representative of each occupied type uses its own ideal. The argument is local to U: all assigned holes and all actual detour labels are above repeated endpoints in U, so the global conclusion follows under inherited conditions or directly from the constructed global assignment.

## 3. Meaning of the separation and scope

The cross-category condition is natural in the grid geometry rather than a condition on coordinates or metric scales: a source and sink hole can share a possible endpoint only when their shapes overlap enough to contain each other's one-diagonal eroded core. Holes from substantially different regions of the ideal lattice can therefore be combined without cross-interference, even if their categories differ and their count is large. It does not preclude difficult nearby mixed holes; in particular the small-hook/empty-core residues remain outside its scope.

The native verifier independently enumerates all interlaced corner choices and verifies (1) for every source, sink and outer slot; it checks that no two cross-category separated holes share any potential endpoint even when their supporting choices differ, and verifies all exceptional extra outer detours' mutual erosion containments. These are exact finite controls of the analytic mechanism, not a claim of unrestricted mixed UA.
