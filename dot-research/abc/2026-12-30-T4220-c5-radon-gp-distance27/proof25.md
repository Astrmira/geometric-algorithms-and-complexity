# Exact saturation at 24 impossible: main seven-stock uniform sign distance at least 25

## Theorem and dependency

Use the same sixteen rational physical sites and fixed north-pole lift as the preceding disjoint Radon-GP-pools24 certificate. That certificate independently verifies seven pairwise disjoint determinant pools and required local quotas $2,4,3,4,4,5,2$, totaling 24, for any **uniform** final rank-five sign table that has a strict triple within every one of the original seven safe five-masks. This packet includes that checker and reruns it as a premise.

We prove the exact total 24 itself is impossible. Thus every uniform physical configuration destroying all seven original safe fives must differ in at least **25 minor signs** from the base table, up to global sign reversal. The result remains scoped to the fixed labeled stock, not arbitrary geometry, coordinate distance, or free $H(16,3)$.

## Complete finite local domains at saturation

If exactly 24 determinant signs differ, the seven disjoint pools must each spend exactly its quota and no minor outside the pools can change. For any pool $H$, at least one of its ten possible triples must become a strict ordinary trace. For such a target $T$, every original $T$-aligned six-point Radon circuit wholly inside the pool must be hit, and each short GP identity wholly inside the pool must have mixed product signs. Both are necessary independently of any exterior completion.

For a non-augmented pool, the quota equals the original number $q$ of disjoint packed circuits for $T$. Exactly one determinant index within each packed circuit must be flipped, and no other index in the pool. Enumerate the $6^q$ choices. Filter each by all within-pool aligned Radon circuits and all within-pool GP relations.

For an augmented pool, the quota is $q+1$. Every possible size-$q+1$ sign set hitting the $q$ disjoint packed circuits is the union of a choice of one index in each packed circuit and one further distinct index $y$ in the pool (the extra may also be in a packed circuit). Enumerate the $6^q$ base choices first. For each, any still-unhit aligned Radon circuit and every GP identity with illegal uniform sign terms must be repaired by $y$. Therefore $y$ must belong to the intersection of their six-index supports, excluding already chosen indices. If there are no such violations then all remaining pool indices may be tried. Test every extra in that intersection and check **all** local Radon and GP constraints again. This intersection test is both a necessary filter and a complete enumeration of the remaining candidates; it is not a heuristic assumption about which extra flip repairs a GP identity. Deduplicate the resulting exact sign sets, retaining every target that they satisfy in this local relaxation.

The seven local candidate domains have the following sizes, in the same pool order as before:
\[
289,\quad477,\quad1644,\quad4749,\quad625,\quad8419,\quad204.
\]
The replay also returns per-target counts, base choice counts, and extra tests. Each domain row consists of an explicit local sign set $D_H$ and the list of possible targets $T$ compatible with its internal pool constraints. Every true saturated final table determines a row in each of the seven domains, with at least one actual target in its list.

## Exterior constraints propagated without heuristic branching

Maintain these domains. Inductively, a true saturated solution would still induce a choice in every domain. For each pool $H$, let $U_H$ be the union of all flipped indices occurring in any current domain row for this pool. A minor not in any $U_H$ is unchanged in every remaining candidate; every minor outside the seven pools is likewise unchanged at total saturation.

For a fixed row $(D_H,L_H)$, an alleged target $T\in L_H$ is impossible if any original $T$-aligned Radon circuit (not merely the within-pool circuits) has no changed index in $D_H$ and no index in the possible union of the other six pools. Indeed every solution picking this row would leave that circuit entirely unchanged. Remove such targets. If no target remains, remove the row.

Independently, consider any original short rank-five GP relation that has potentially flipped indices in only one current pool $H$ (all its other indices cannot be flipped at saturation in any remaining solution). For a row of that pool, evaluate its six signs exactly, using the prescribed flips of this row and unchanged signs everywhere else. If its three signed products coincide, remove the row. Such a relation can be violated only when at least one of its indices is flipped in this row, so the checker visits all relations incident to a row's chosen indices. It tests only those whose potentially changed pool set is exactly $\{H\}$; it never presumes an actual exterior change from a mere possible change. Every such rejection is valid for every completion of the row in the current domains.

Perform these tests repeatedly using the previous iteration's complete domain unions, removing only rows or target entries certified impossible. The inductive invariant is preserved regardless of update order. In the first pass current candidate counts fall to
\[
1,\quad1,\quad2,\quad1,\quad2,\quad1,\quad1.
\]
In the second pass the updated possible minor sets shrink far enough to give
\[
1,\quad1,\quad1,\quad1,\quad0,\quad0,\quad0.
\]
Three empty domains contradict the existence of any saturated final table. There is no unverified solver verdict, no implicit search truncation, and no need to enumerate the enormous full Cartesian product. A zero domain here is a necessary-condition contradiction for exactly 24 uniform sign changes, not a geometric realizability claim about the intermediate surviving rows.

## Exact replay

The entry reruns the preceding full 24-bound verification (all 6188 actual minor signs, 12376 real dependence cofactors, 61880 kernel equations, 680680 GP relations and 17280 local saturation refutations), then regenerates the seven domains and complete two-pass propagation from their explicit packs and enlarged pools. Both the original local domain counts and per-target counts, all extra tests, and the final propagation counts and remaining domains are compared exactly to the expected JSON record.

The GP propagation uses a directly enumerated incidence table: all 680680 common-three/four-variable-label identities and exactly 660 occurrences per minor. Each forbidden product sign triple is an algebraic necessary condition of uniform real determinants. The Radon part enumerates all original compatible six-label sets independently from real base determinants, retaining their six determinant indices. This is all classical finite rank-five convex geometry; no assertion is made about attaining sign distance 25 or about improving the best actual seven-safe stock.
