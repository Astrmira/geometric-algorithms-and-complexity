# C7: exact cubic realizations of a 1,000-word hard maximal DS3 benchmark

## Result and scope

All 1,000 distinct target words in the attached bank admit strict sample realizations by rational cubics. There are 297 with 9 letters and 703 with 10 letters. Each word is a maximal order-3 Davenport–Schinzel word on its own alphabet: adjacent equal symbols are forbidden, and the projection onto any pair has at most four alternating runs. Each such word in the bank is therefore also a literal whole-real-axis lower-envelope word of some arbitrarily nearby generic rational cubic stock.

The target bank intentionally emphasizes long maximal extensions having difficult seven-letter projections, rather than a uniformly random sample of DS3 words. Numerical search first tested nonuniform sample times, using earlier hard projection timing patterns when available, and a fixed relative-leading-coefficient linear program. Six remaining targets were solved by allowing unrestricted relative leading coefficients and further nonuniform sample grids. Five separately challenging targets are attached with independent literal root-isolation proofs. The mathematical verification does not depend on how a numerical candidate was selected.

This is finite constructive evidence, not a claim that every order-3 word is cubically realizable, not an unrestricted equal-width marked-pair theorem, and not a new asymptotic lower bound. It does strengthen the positive benchmark substantially beyond earlier small-alphabet controls. A failed linear program at a prescribed time grid or fixed leading coefficients is not a free-time impossibility certificate.

## Exact data and verification

Each row of the nineteen bank files is
    [word, D, T, C, G]
where D is a positive integer, T is the vector of strictly increasing integer time numerators, C is a vector of four integer coefficients per letter (ascending degree), and G is the minimum raw strict gap. The physical sample times are T_i/D. All inequalities are checked without tolerance, using integer powers:

    V_j(T_i) = sum_{k=0}^3 C[j][k] T_i^k D^(3-k).
    V_j(T_i) - V_word[i](T_i) > 0 for all j != word[i].

The program also checks every pair projection and tests every single-letter insertion at every non-repeating slot against the DS3 conditions. All such insertions fail. It rejects duplicate words, repeated times, malformed coefficients, and a mismatch in the minimum raw gap.

Run:
    python check.py bank-*.json

Each file's exact SHA-256 and replay statistics are given in manifest.json. The complete aggregate was checked independently by JavaScript BigInt and native Python integers, with identical counts:

- 1,000 banks; 36,272 strict sample times.
- 316,604 strict comparisons.
- 290,035 prohibited non-repeating single-letter insertion slots.
- Minimum raw integer gap 100541775639917407501263614.
- Largest coefficient bit length 41.

## Why maximal strict samples prove literal whole-axis existence

Fix a finite bank. Strict evaluation inequalities at finitely many rational times define an open coefficient neighborhood. Choose a rational perturbation inside this neighborhood avoiding all polynomial equalities that make a difference have repeated roots, two distinct difference-root events coincide, or leading coefficients coincide. These exclusions are finite proper algebraic sets in the full coefficient space (one can, for each degeneracy separately, choose a stock avoiding it). Hence the perturbed stock has a unique winner on each open interval between simple crossing events; its compressed whole-axis word is finite, and every pair has at most four alternating runs because two distinct cubics have at most three crossings. The strict sampled target remains a subsequence of that literal word.

Suppose the literal word were strictly longer. Fix the target embedding. An exterior nonempty gap permits insertion of the neighboring literal letter, unequal to the target endpoint. An internal gap between distinct selected letters a,b either contains a third letter, which can be inserted singly, or consists solely of a,b. In the latter case its alternating path has length at least three edges, and we can insert a doubly alternating expansion ab -> abab.

For order 3 this double expansion is itself excluded by single-letter maximality. Indeed, the pair(a,b) projection gains exactly two alternating runs, so the original projection had exactly two runs. In particular no a occurs after the selected b, and no b before the selected a. From the valid longer word with ab replaced by abab, delete its second b (the new terminal b of the expansion). The result is exactly the original word with one a inserted after the chosen b, with no equal adjacency since the next original letter cannot be a. This result remains DS3 as a subsequence, contradicting prohibition of single insertions. This argument is specific to order 3 and handles the otherwise overlooked endpoint-only gap.

Consequently a target admitting no single insertion is inclusion-maximal among DS3 words on its alphabet, and the perturbed word must equal the target. For a separate computational control, all 35,272 possible internal doubly alternating expansions were checked directly and found invalid; run python double-check.py bank-*.json. Five separate witnesses already have no perturbation needed, directly checked by rational isolation of every pairwise real root and exact winner evaluation in every root-complement interval.
