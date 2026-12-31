# C2 — Unrestricted real-coordinate low physical pair-codegree incidence

Main theorem and precise scope: [global proof](c2_global_precision_free_low_codegree_incidence/proof.md). For every fixed epsilon > 0 there exist constants k0, C_epsilon such that any N distinct real points in three-space and indexed ordinary open-ball traces of size at least k >= k0, with physical point-pair co-occurrence at most lambda, satisfy M <= C_epsilon lambda (N/k) N^epsilon. No bit length, spread, minimum distance, radii, or absolute scale assumptions. This does NOT settle arbitrary small relative row overlaps, general strong nets, or fixed tetrahedral facet independence.

The exact radial sign-transfer proof and companion source are included. The five supporting analytic proofs are preserved as separate dependencies. Two independent mathematical audits examined the local normalization, convex sign transfer, centerpoint/entropy, true geometric shrink, preassigned apex, grid library, and trimming/sampling arguments. A separate native replay reproduced both new check.js result JSON files (only final LF differs).

Reproduce with Node.js:

- `node c2_radial_block_convex_sign_transfer_entropy/check.js`
- `node c2_global_precision_free_low_codegree_incidence/check.js`

Compare each stdout as JSON to the sibling results.json. The finite controls verify the exact local geometric mechanisms, not an asymptotic proof or the full threshold k0. The rich-facet consequence is set out in the main proof section 8.
