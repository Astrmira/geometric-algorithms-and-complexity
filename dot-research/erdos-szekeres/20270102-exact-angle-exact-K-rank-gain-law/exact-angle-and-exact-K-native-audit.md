# Native replay of the exact angular and exact K gain law

The two source/result files exact-angle-and-exact-K-replay.js and exact-angle-and-exact-K-results.json accompany exact-angle-and-exact-K-feasible-deficiency-law.md. They are independent exact BigInt direct geometric controls, not the main proof.

They reconstruct every feasible d from 0 to Dmax+1 at B=1,...,6 (b=2,...,7), using each of K=b+2,b+3,b+5; there are 186 final stocks. In addition to the direct original incoming ideals and actual signed chain ranks, each of the 137 prefix extensions checks both incoming coordinates for every old full-stock and retained-N label. Each of the 485 actual terminal additions independently checks:

- all old incoming ideals are bytewise equal as integer pairs;
- the actual new label's incoming rank places it outside N, while original recomputed |N| is unchanged;
- every actual old-pair/new-terminal determinant is strictly negative;
- ordinary cap maximum increases by one;
- ordinary cup, negative-only cup, exact pure positive cap B and exact rotated cup b all hold.

For each final stock the replay checks strict GP and x/y uniqueness, directly recomputes the exact ordinary cap length K-1, the exact rotated b, retained N membership and deficiency, and the global maximum firstheight gain across the actual N stock (not just the designated target of the positive branch). All checks pass. The true convex maximum K follows from the analytic upper-hull proof using the verified negative terminal triple property; it is not inferred from ordinary cap length alone without that property.

The proof also covers all infeasible d>Dmax+1 by the earliest-external-label cap count; no finite search is used for infeasibility.