# Mixed legal Fourier support: conditional exact acquisition, actual fixed-source lower certificates

A C7 proposal independently checked conceptually by Graph; root acquired and independently replayed the two fixed ordinary source controls below. Scope: mathematical Boolean/Horn least-policy charts, **not** a general solver or sparse-support guarantee.

Let G=F2^a × F3^b. Work over GF7, using characters chi_(u,v)(y,z)=(-1)^(u·y) 2^(v·z), where 2 has order 3 mod7. The two coordinate root sums vanish and |G| is invertible, so Fourier inversion holds exactly. A linear map H=H2×H3 sends original frequencies to compressed frequencies. Restrict the actual oracle to H^T of the compressed product group. Fourier coefficients there are bucket sums of original coefficients. In particular the number of nonzero buckets is a deterministic LOWER bound on the original Fourier support, regardless of collisions, cancellation, or H's rank.

Conditional exact hash acquisition: if support size s≤s0, for each p in {2,3} use identity when the domain is small, otherwise choose finite extension Q=p^k>(d_p−1)binom(s0,2), and enumerate beta in the extension. Hash coordinate vector alpha to sum alpha_i beta^i using the explicit field basis. Each distinct projected frequency pair excludes at most d_p−1 roots; some beta separates all projected frequencies. Independent component hashes then separate all mixed frequencies. The maximum nonzero compressed support count among hashes equals s, and any achieving s is injective on the actual support. For each original coordinate unit shift e_j, take the compressed transform of f(H^T t+e_j). Each bucket coefficient ratio recovers chi_alpha(e_j), hence all frequency coordinates and original coefficients. Check the recovered hash of each frequency. Enumeration, evaluation and exact field arithmetic are polynomial in d,s0. **The assumption is essential**: a small observed maximum is not a certificate of the cap. Any count>s0 does refute it.

For an exact recovered sparse good indicator f=1[actual least closure violates no original clause], if f≠0, recursively select a legal coordinate mode for which the remaining polynomial is nonzero (otherwise the current function would be zero by exhaustion). Exact Fourier restriction combines coefficients; recover a concrete witness and verify all original rows. If f=0, exact NO follows only under the true support cap. Unknown cap doubling may recover YES with time polynomial in true sparsity but cannot certify early NO. Same distinction for near thresholds. For verified exact row Fourier spectra and explicit bank A, coefficients of p*q_r are convolutions on A+supp(q_r); requiring them zero is a linear GF7 system for a support annihilator. Nonzero p supplies a candidate actual good policy, not a general small-bank theorem.

A nonzero K-frequency function has support mass ≥1/K: all its translates span a space of dimension ≤K, choose ≤K translates spanning it, and their supports cover G. To obtain a universal response on ≤ceil(log2 K) coordinate groups, repeatedly distinguish a pair of remaining frequencies by a coordinate and retain a smallest nonempty bucket (at most half). After isolation its frequency coefficient cannot cancel under any fixed outside assignment. Enumerate the retained coordinate groups to obtain a nonzero value. Applied to p*q_r with sparsity≤K s0 under the row cap, this yields conditional exact bounded-edit evaluation constraints, or random sample O(K s0(K ln7+ln(1/delta))) by union over p. Sampled constraints are always necessary; kernel zero proves no witness in the particular bank, not source NO.

## Actual source controls

Input is the two fixed degree-five 3-CNF controls n120, m200, seeds 20261228 and 20261227, original path/hash included in data. Gauge uses minority signed literal (ties sign1). Root groups one of three positive literals, child policies select one of two positive heads, deterministic binary antecedent Horn propagation, negative rows exactly the remaining violations. The code directly independently checks all signed original clauses, not just a transformed equation. No extrapolation from two fixed inputs.

Three predeclared mixed hash shapes (5,3), (7,3), (7,4), domain sizes 864, 3456, 10368. Hash matrices explicitly retained. On each legal policy compute the per-negative-row Boolean truth and global good indicator. Forward unnormalized GF7 tensor transform (powers 4 and 2 for ternary; normalization is a nonzero scalar). Independent verifier uses BigInt synchronous closure and reverse-axis direct matrix DFT; it matches every per-row support count, global count, good count and defect sum. Acquisition and verification each evaluate 29,376 policies and 5,875,200 original clause checks.

| seed | largest domain | true-good count in compressed domain | global sparse support LOWER | maximum single negative-row LOWER | median single row LOWER |
|--|--:|--:|--:|--:|--:|
| 20261228 | 10368 | 6442 | 8928 | 8957 | 8893 |
| 20261227 | 10368 | 7740 | 8897 | 8952 | 8896 |

These are already nearly full compressed spectra, not measured exact original sparsity. In particular these fixed controls falsify an extremely small sparse Fourier bank for the **global good indicator** on the full legal chart, while leaving separate low-sparsity certificate banks or other representations open. Positive good counts also show these are not source gap-NO certificates; the result is a diagnostic, not an algorithmic lower bound. A sparse support oracle could still be useful on other structured domains.

Replay:
```
node replay/actual-source-mixed-legal-fourier-sparsity-diagnostic.js data/actual-source-mixed-legal-fourier-input.json
node replay/actual-source-mixed-legal-fourier-independent-verify.js data/actual-source-mixed-legal-fourier-input.json data/actual-source-mixed-legal-fourier-sparsity-results.json
```
