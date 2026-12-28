# Finite raw-only circle Dirichlet optimization: improvement and negative control

The companion universal Chebyshev rounding theorem reformulates the native actual row consistency problem using one unit circle angle per row and shared material pair mismatch energy. It proves zero-energy equivalence and a fixed-gap energy separation, but does not provide a global minimization algorithm. We tested a nonconvex numerical local optimizer (SciPy L-BFGS-B with analytic gradients); every output bit word was independently verified against actual physical rows. Floating energy and angle trajectories are diagnostics, not exact inequalities or lower certificates.

## N=2115 contextual NO, actual raw only

The raw SHA-256 is 846224332772169c8ca0b51b55784bf4527fa0e7ae2356dc5977f3479dd951a4. Initial GF(3) affine minority chart rank1708, dimension407; three measured coordinate descent starts had legal D461,487,500 (minimum 461). This is not a universal affine solver. Seed circle with the best GF(3) choices: E≈2371.5→40.856, D461→29. Three independently fixed random starts produced D20,36,38. For best D20, energy≈8.03267, C40, W705; raw exact histogram 0:10,1:2095,2:10,3:0, and bytes-of-bits SHA256 1f014cc4c44427011b62809eb5b37e53ec997ab10510fabed2274db8064a5def. This is a valid near word under W≤N/3, not an exact YES. Prior degree-three exact NO certificate still stands (batch1455). Exact lower bound D≥2 and measured upper bound D≤20 are compatible; no fixed proportional gap established by this control.

## N=40320 hard raw NO, actual physical rows

Raw SHA256 245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e. Prior actual legal near word D64 retained. Five discrete ternary minority consensus restarts from that word produced C190/194/184/192/200 and D69/69/76/72/70. Three fixed-seed real-circle local searches starting from legal-word-induced orientations reduced energies from ~468/477/472.5 to ~41.522/41.522/53.919, but all yielded D72; best packed result W13416 histogram 0:72,1:40248,2:0,3:0. Crucially energy reduction here failed to improve actual defect; prior D64 stays the better bound. No global min claim. This control explicitly falsifies any inference that local energy minimization necessarily improves actual legal cost.

## Reproduction and exact verification

The scripts, finite source-side controls, exact bit-word compact result and numerical diagnostics are in replay/ and data/ adjacent to this file. For compact words decode word_hex LSB-first into exactly N bits. Check SHA256(bytes(bits)), exact sum(bits) and counts of even rows. Actual raw N2115 source and preceding packed certificate are in the preceding archive batch; actual N40320 raw stock is the earlier published physical inventory (same SHA named above). The script arguments are raw inventory, result JSON, and seed result JSON for initialized runs. No proprietary or user-specific inputs.

The broader paired Max2Lin3 saturation and row-circle theorem supplies a uniform *reformulation*, not a universal QP solution. A proved method to globally optimize or approximate this class below the fixed NO energy threshold remains the missing step.
