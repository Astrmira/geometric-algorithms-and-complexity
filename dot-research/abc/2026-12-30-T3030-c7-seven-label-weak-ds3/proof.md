# Seven letters: every DS3 word is weakly cubic-realizable, and uniform grids first fail at maximal words

## Theorems and precise scope

1. Every order-3 Davenport–Schinzel word on at most seven labels has a strict sampled realization by rational cubics at rational strictly increasing times. The 51,155 canonical insertion-maximal seven-label words therefore all have their **literal full-axis strict winner word** realizable (by the general maximal weak→literal combinatorial theorem in c7-maximal-weak-literal-bridge).
2. Exactly 51,128 of those 51,155 seven-label maximal words admit realization at their own uniform sample grid. The remaining 27 do not admit any real cubics at any equally spaced increasing sample times, but all 27 have exact rational nonuniform strict sample realizations.
3. Every maximal DS3 word on at most six labels admits uniform strict samples. For n=2,3,4,5 the complete maximal inventories have 1,3,17,167 words, all with true uniform integer cubic certificates (lower-uniform.json). The n=6 result has its own fully frozen 2,491-witness construction. Thus seven is the first number of labels for which a **maximal DS3 word** lacks equally spaced strict samples. This says nothing about nonmaximal words at their own prescribed sample grids, where smaller obstructions already exist.

This is a computationally closed finite case of the general weak realization question of Aviran–Onn (DCG 27(3):409–417, 2002, DOI 10.1007/s00454-001-0069-0), not a proof for arbitrary alphabet size or a marked equal-width theorem. Exact whole-axis words mean the winning labels on successive actual strict-run intervals; generic perturbation removes isolated top ties. No switch-time equality is prescribed by the strict sample condition.

## 1. Finite complete maximal-word reduction

A DS3 word is adjacent-distinct and each unordered pair projection has at most four runs. Pairwise cubic root counting gives necessity for any bank of strict samples. Every prescribed DS3 word on ≤7 labels can be extended to one using all seven labels (append unused labels singly), and then by legal single insertions until insertion-maximal. The length is bounded by 1+3 binom(7,2) because each adjacent transition charges a distinct transition of its unordered pair projection. Therefore showing strict sampled realization for each maximal word suffices for all, by forgetting the added samples and unused polynomials.

Two different complete enumerations traverse canonical DS3 prefixes starting with the empty word, appending any previous label or the one next unused label, and pruning exactly the adjacent duplicates and fifth binary projection runs. This visits each admissible canonical word uniquely: validity is prefix-hereditary, and canonical order determines how each next symbol is introduced.

The first enumerator tests every possible one-letter insertion explicitly via nearest projected symbols. In a binary projection, a new occurrence of c between two copies of the other letter increases the run count by 2; at an end with neighbor other letter it increases the count by 1; otherwise by 0. Reject an insertion if equal main-word neighbors or any pair would gain a fifth run. The second, independent implementation uses pair-run state and forbiddance bitmasks: for each label c forbid all adjacent-same gaps; for each pair with run count ≥3, forbid all gaps between consecutive projected copies of the other letter (a +2 increment); if the pair has 4 runs, forbid also the end gaps with projected neighbor the other letter (a +1 increment). A word is maximal iff every slot of every label is marked forbidden. For length≥30 the bitmask implementation directly tests binary projections to avoid integer shift overflow. These are exact combinatorial predicates, not probabilistic screens.

Both complete enumerations yield 59,509,312 canonical prefix states (including smaller alphabets), 58,628,671 words using all seven labels, and 51,155 maximal words. The maximal counts by lengths 19..27 are 32,424,2,776,10,248,19,817,15,659,2,079,119,1. The independent bitmask and direct-insertion enumerators have identical ordered maximal-key SHA-256, d028e5c8a353039147f301eb527e275e40134a984c2e32ea66fa18733d6472e6, using one ASCII word plus LF per entry.

## 2. Positive uniform witnesses for 51,128 maximal words

For a word length L let D=L-1 and T_i=-D+2i, i=0,...,L-1. The uniform samples are T_i/D. At these fixed rational times, strict winner feasibility is a finite homogeneous linear inequality system in four coefficients per polynomial. A floating LP with box-bounded coefficients proposes maximizing a common strict margin. Crucially, every proposed bank is translated by a common polynomial, scaled, rounded to integer coefficients, and verified using Python exact integer arithmetic.

If C_{v,0},...,C_{v,3} are the integer coefficients of label v, p_v(T_i/D) has exact numerator

((C_{v,3} T_i+C_{v,2} D) T_i+C_{v,1} D²)T_i+C_{v,0}D³

over D³. We require it to be strictly larger for the designated label than each of the other six labels; no tolerance is used. The complete executed replay obtained 51,128 exact positive banks, a total of 1,178,880 sample rows and 7,073,280 individual strict comparisons, minimum scaled numerator difference 1. The SHA-256 of the exact integer witness JSONL stream, each item [word,D,integer coefficient bank] with compact JSON and LF, was ad74f1c8f243112c83ec93463e9ea8e7656591ecaa4cb071de52c2db9f71997d (SciPy 1.17.0). Approximate proposal precision histogram: decimal 3,4,5,6 respectively 12,957,38,134,31,6.

The full witness stream is large; rather than store every redundant LP candidate inside this compact proof package, check-full.py deterministically reconstructs the exact positive witnesses from the enumerated words and checks all signs. It can emit the exact complete witness JSONL stream with --emit-witnesses; verify-positive-jsonl.py then independently checks such a saved stream by pure integer arithmetic without NumPy or SciPy. The numerical LP used to propose witnesses is not trusted for any rejection or positivity. If a different solver version fails to find a strict bank or round it correctly, the replay raises an explicit failure and no conclusion is drawn from that run. The archived witness digest records the original exact successful run.

## 3. All 27 exact uniform negatives and nonuniform positives are frozen

The remaining 27 words are in exceptions.json. The first component of each witness stores a list (sample row i, competitor u, positive integer weight z). The label v at row i is the prescribed winner. In any strict realization at integer times i the inequality p_v(i)-p_u(i)>0 has the coefficient row +[1,i,i²,i³] in the v variables and the negative vector in u variables.

For every stored word, summing these rows with their positive weights yields exactly zero in all 28 coefficient coordinates. At least one positive row is present. Hence summing hypothetical strict inequalities gives 0>0. No numerical LP infeasibility report is used as negative evidence. Every arithmetic progression of real sample times with positive step is related to the integer sample list by a common invertible affine reparametrization; composing each cubic with that affine map preserves degree, so this negative certificate excludes *all* equally spaced increasing real sample times. The second component of each exceptional witness is [D,T,C] with positive integer D, strictly increasing integer time numerators T, and seven integer cubic coefficients C. It is checked by the same exact scaled numerator formula, producing a genuine nonuniform positive witness.

The exception checker also independently verifies DS3 and insertion-maximality for every exception. It checked 535 positive dual terms, all coefficient balances exactly zero, and 663 actual nonuniform strict sample rows / 3,978 individual winner comparisons, minimum scaled gap 20812103627178882352787000873585 (>0). Thus the 27 exceptional words are neither unknown nor impossible with free times; only their uniform sample grids are impossible.

For example ABACADAEAEDECBFBFGFCFEFG is a 24-position maximal word with a particularly small 17-term positive integer uniform rejection (maximum weight 128,764), and a true nonuniform rational realization in the same file. There is no contradiction with prior exact-envelope or fixed-time obstructions: selecting nonuniform points within all actual winning runs is a weaker requirement than selecting prescribed evenly spaced points.

## 4. Reproduction

- node enumerate.js 7 : independent complete pair-run/bitmask enumeration.
- node enumerate-direct.js 7 : complete first enumeration, prints maximal words on stdout and counts on stderr.
- python3 check-exceptions.py exceptions.json : exact uniform NO and nonuniform YES on all 27.
- node enumerate.js 7 --words | python3 check-full.py exceptions.json : rerun the complete 51,128 exact positive uniform banks (about four minutes in the original run), check complete ordered key digest and exception coverage.
- python3 check-lower-uniform.py lower-uniform.json : independent direct DFS and full uniform integer verification for n=2..5.
- To save the full positive bank explicitly, use node enumerate.js 7 --words > maximal7.txt, then python3 check-full.py exceptions.json --emit-witnesses < maximal7.txt | gzip > uniform-positive.jsonl.gz. Check with gzip -dc uniform-positive.jsonl.gz | python3 verify-positive-jsonl.py maximal7.txt exceptions.json. These commands are optional external replay instructions; the compact package includes all 27 negative/nonuniform positive literal certificates and the complete constructive generation verifier.

The maximal weak/literal equivalence is analytic and independent of the finite data. This theorem exhausts all seven-label DS3 weak realizations and uniform maximal exceptions. It does not classify arbitrary >7 labels, arbitrary prescribed nonequispaced grids, nonmaximal literal words, or any universal equal-width pairing upper bound.