# Optional maximum-length quota filter using compressed first-component states

This packet implements the exact online first-component status/cutoff recurrence from c7-inside-gap-packing-cutoff. It is an additive necessary saturation filter for ordinary DS3 words at length exactly the already established abstract upper U(n). It is NOT permitted as the zero-cut test at length U−1, where a decomposable cut can be allowed (and candidate conflict clique structure instead applies). Native mask4096 asserts n<=31, L=U[n] from the repository abstract bounds table.

## State and implementation

For each active old label x record gpStatus[x] (0 empty; 1 one component; 2 multiple) and gpCut[x] (count of active latest observations <= the end of its first component; 0 if empty). At next observation y the old active order is recovered by sorting old latest positions; for y itself use its previous raw recent position, recorded before updating. The new active count includes a fresh surviving label and removes an actually retired old label. A newly added final reservation keeps that label active. Advance other labels by the exact cutoff recurrence; reset y's new open gap. The call wrapper copies and restores these arrays for each retirement/reservation child independently, and may be disabled (no changes) when mask4096 is absent.

Closure of an old repeated label is allowed only if gpStatus=1 (a singleton actual gap counts as one component). Every prefix with an active multiple gap whose first component contains no active label (gpCut[x]=old recency rank[x]+1) is rejected early, since no future observation can connect that first component to later components. This is precisely the earlier necessary condition for an indecomposable eventual closed gap. The two state bytes per active label are appended to the existing suffix quotient key when mask4096 is active; the proven transition depends only on those bytes, active latest order and selected label/actual retirement. Existing existential memo caching of complete dead continuations is thus valid with simultaneous mask4096+32 (still excludes mask4 whole-prefix triple ledger). Positive witnesses retain ordinary DFS printing, cap behavior unchanged.

## Independently replayed quota state controls

check.js keeps the original DFS reference, then adds a literal gap-component scanner (mask4096 in this JS-only control) and an independent compressed updater (mask8192 in this JS-only control; native uses 4096 for compressed). At each compressed state the checker compares every active gap's status/cutoff to literal computation from the prefix itself and active recent labels. Both use the same early-no-live-first and closed-gap restrictions. It also runs with the expanded exact quotient memo on the compressed mode. Complete branch-allocation counts (not distinct word census) agree with the original on four upper-target banks:
* n4 L12, 16 terminal branches, visits original399/raw366/compact366/compact-memo320, 864 explicit compressed state checks;
* n5 L17, 1 branch, 22/22/22/22, 57 checks;
* n6 L22, 4 branches, 1076/1034/1034/816, 3468 checks;
* n7 L27, 1 branch, 14407/13447/13447/7195, 52538 checks.
The supplied control.json is deterministic and includes memo/closure/early-dead counters.

quota31-gap.cpp is the optional native code including all prior flags and mask4096. It has not yet been compiled in this packet; independent root native replay is required, particularly with combined mask32 and delayed final paths, before any native efficiency claim. No exhaustive n31/163 search is performed or claimed.
