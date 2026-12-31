# Effective finite cutoff: independent exact controls

Run `node effective-finite-sdp-approximation-of-A5-verify.mjs`.

{
  "tailBanks": 55,
  "occupiedBanks": 55,
  "roundBanks": 90,
  "repairBanks": 90,
  "gapBanks": 200,
  "checks": 38302
}

The verifier uses exact BigInt rational arithmetic throughout. It exercises:
- 55 genuine rational margin distributions with exact mean μ, including explicit astronomically far margin slots with tiny positive count and nonzero mass. The scaled-down geometric-bin and threshold-ladder parameters are chosen to materialize the exact inequality controls without expanding the full ε-driven huge cutoff. It checks the three discarded count bounds separately, the combined p≤ρτ/32, and retained type mass/count lower bounds.
- 55 adversarial occupancy controls filling all but one of N+1 half-open threshold bands, including boundary equalities, verifying the pigeonhole selection.
- 90 exact positive rational type proportion and margin approximations respecting the original mean, including the adjusted last margin's explicit denominator divisor P n_last.
- 90 genuine rational row-one multitype table banks undergoing an actual column removal/addition, changed type margins and trim/fill. It checks full entry mass change, raw type energy/covariance perturbation and normalized individual-energy bounds. This is a deterministic control of the rationalization stability lemma.
- 200 exact strict damping-gap and uniform grid-error inequalities.
- 38,302 exact assertions in total.

The analytic proof provides the explicit computable finite parameters and the two-sided invariant bound. The tests do not enumerate the astronomically large final family, solve its SDPs, or assert an efficient cutoff. The finite fragment theorem's separately frozen verifier covers the actual colored-slot, network rounding and fixed row-type alternatives used in the final step.