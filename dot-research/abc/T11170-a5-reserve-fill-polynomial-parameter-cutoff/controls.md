# Reserve-fill polynomial cutoff controls

Run `node reserve-fill-polynomial-parameter-cutoff-verify.mjs`.

{
  "reserveBanks": 72,
  "tailBanks": 140,
  "quotaBanks": 72,
  "gridBanks": 100,
  "checks": 69006
}

All arithmetic is exact BigInt rational. The verifier constructs 72 genuine row-one transport banks with nonuniform retained within-bin margins, explicit high-margin tail columns, some no-tail cases, and some target column counts larger than the original (general Reserve lemma). For each:
- integer enlarged type quotas are actually rounded and checked;
- exact per-column addition margins and type reserve shares are computed;
- every row and column of the reserve-filled true table is verified;
- the precise centered row-type linear map is checked per row and its full covariance by independent matrix multiplication in unnormalized coordinates (the normalized Map follows by diagonal congruence);
- actual type raw energy retention s_a α² is checked.

Additionally 140 independent rational cutoff positivity cases check the tail mass compensation, rare bounded-bin count, bin width and h_i≥ρ/4 inequalities, and 100 exact candidate-specific grid denominator bounds remove the global lcm. Total 69,006 exact assertions. The actual score-table controls test the general lemma with its explicit nonnegative reserve assumptions; the scalar controls independently test the uniform asymptotic positivity estimate used to enforce those assumptions.

The polynomial numerical bounds are proved analytically; no practical SDP family enumeration or runtime claim is made. This is a separate supplement to the already-frozen effective approximation proof, not a replacement or modification of that file.