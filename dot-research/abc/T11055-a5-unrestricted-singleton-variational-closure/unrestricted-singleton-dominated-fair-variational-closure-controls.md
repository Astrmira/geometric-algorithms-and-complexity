# Reproducible exact controls and dependency manifest

Run `node unrestricted-singleton-dominated-fair-variational-closure-verify.mjs`. Expected output `unrestricted-singleton-dominated-fair-variational-closure-replay.json`:

{
  "projectBanks": 60,
  "repairBanks": 432,
  "typeBanks": 60,
  "tailBanks": 200,
  "weightBanks": 70,
  "checks": 124406
}

All arithmetic in the verifier uses exact BigInt rational operations. The controls exercise:
- 60 actual nonnegative row-one tables projected through disjoint rational orthonormal positive group columns (including 3/5,4/5 and 1/3,2/3,2/3 Perron-vector forms). Verify row margins, precise ProjectFill covariance equality, and nondecreasing raw column energy under filling. The projection identity applies to all such q, not only the true Perron eigenvectors selected by the theorem.
- 70 true row-one banks under arbitrary diagonal contractions, the weighted-elimination case, verifying exact centered covariance compression and the per-column O(1/T) raw-energy gain bound.
- 432 actual nonunit-row tables obtained by moving original row-one scores between rows within fixed columns, then exact proportional shrink and greedy fill with the same margins. Verify the full absolute-entry Gram-change bound and counting of high-error rows.
- 60 actual multitype table banks: affine margin equalization, exact block repetition, type-column expansion 2→3 with per-row type-mass retention and exact common new margins, cubic diagonal retention s³, preserved unnormalized type covariance (hence normalized factor s), extra type damping and independent within-type energy smoothing. All row, column, centered covariance, and contrast identities are exact. These are combined transforms, not unrelated synthetic scalar examples.
- 200 rational geometric-bin margin banks (including escaped first-moment mass in the mean parameter) and exact type damping scalar feasibility controls.
- 124,406 assertions in all.

The analytic proof, not the small finite controls, establishes the local weak limit/Perron localization, unrestricted geometry-to-table reduction and arbitrary integer-sequence guarantee. Principal antecedents (same A5-multiple-dimension-savings archive):
1. `proof.md`: actual sharp physical multipartite decomposition and finite unrestricted lower.
2. `slack-rigidity-effective-weight-variational.md`: exact total real within-pair slack identity.
3. `unrestricted-spectral-transport-arithmetic-bound.md`: actual repaired row-one bank, spectral saturation at e, true height/normalized-cost relation.
4. `unrestricted-positive-transport-spectral-pooling.md`: T11005-type positive marked local limit, full spectral law, Perron/MTP finite-component localization, physical group pullback. The current proof strengthens its finite strict test to λmax and uses retained principal matrices.
5. `dominated-fair-physical-type-variational.md` and `fair-type-free-geometric-counterexample.md`: already-proved nonnegative score construction with actual type free modes, nonscalar whitening, entry-level correction and exact geometry. The current proof supplies the unrestricted reverse and all-sequence real-type padding.
6. `weighted-dominated-fair-physical-cluster-variational.md`, `continuous-effective-weight-schur-transfer.md`, `dominated-fair-replacement-conjecture.md`: historical candidate and its weighted/irregular variants. New exact value characterization uses the same invariant but proves singleton weights suffice; conjecture wording/old formula must remain historical, not silently relabeled.
7. `uniform-transport-majorization.md`, `all-sequences-proportional-upper.md`: known baseline and exact special ratios.

The result resolves the leading unrestricted proportional value in variational form. It does not solve the numerical evaluation of D(μ) at general μ or identify every actual extremal geometry.
