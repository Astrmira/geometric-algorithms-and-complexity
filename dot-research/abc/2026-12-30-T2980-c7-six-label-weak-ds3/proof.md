# All six-letter order-3 DS words admit strict sampled cubic realization

**Theorem.** Every finite order-3 Davenport–Schinzel word on at most six letters is realizable as a strict winner sequence sampled at some increasing real times from real cubics. All coefficients and sample times can be rational. More strongly, all 2,491 canonical six-letter **single-insertion-maximal** DS3 words admit strict realization at the uniform time grid

t_i=-1+2(i-1)/(L-1), 1≤i≤L,

where L is the maximal word's length. Arbitrary other DS3 words are subsequences of these maximal words, so their samples need not be uniformly spaced. This is a finite bound on the general weak realization question posed by Aviran–Onn, DCG 27(3):409–417 (2002), DOI 10.1007/s00454-001-0069-0.

We distinguish full literal whole-axis envelope words (which cannot hide extra strict winners) from strict sampled words (which may). The present theorem is about strict samples only; it does not follow from single-insertion-maximality alone that the literal full envelope word is identical. A nonmaximal given word need not be realizable at *its own* uniform grid. None of these statements decides the unrestricted equal-width marked-pair conjecture.

## 1. Complete finite enumeration

As in the five-label proof, a DS3 word is adjacent-distinct with every unordered binary projection having at most four runs. Any strict cubic sampled word is DS3 by four disjoint crossing intervals if a forbidden five-run pair alternation occurs.

Append unused labels singly until six are present. Extend by any valid insertion of one existing label, in any slot including the endpoints, until no further insertion is legal. Length increases but is bounded by 1+3 binom(6,2)=46, each adjacent transition charging a distinct transition of its unordered binary projection. Thus every DS3 word on ≤6 labels is a subsequence, up to renaming, of a six-label insertion-maximal DS3 word. Given a strict sampled realization for an extended word, retain only the original winning samples and polynomials.

We enumerate every canonical word by first-appearance order. The implementation holds last symbol and run count of each unordered pair, explicitly updates projections when a letter is appended, and rejects any fifth pair run. Starting from empty, append any used label or the unique next unused label, never equal to the previous main-word label. Every prefix of a DS3 word is DS3 and canonical, so the resulting search visits all and only canonical DS3 words exactly once.

There are exactly 862,663 canonical words using six labels. To avoid dependence on a complicated insertion pruning rule, the independent checker tests maximality by **deletion parents**. For every six-letter valid word, delete each entry whose label occurs at least twice and whose deletion does not produce equal adjacent entries. Canonically relabel the deletion (needed if deleting a first occurrence). Every such deletion is again six-letter DS3 by subsequence heredity; it is exactly a word admitting a legal one-letter insertion. Conversely, every legal insertion gives a valid longer word in the same exhaustive tree and its original word in this parent set. Therefore insertion-maximal words are precisely all six-letter words minus this parent set.

This produces 2,491 maximal words, with lengths 16,17,18,19,20,21,22 and counts respectively 16,134,528,1,018,745,49,1. The independent deletion enumeration agrees exactly with the initial separate direct-insertion maximality enumeration. The length bound guarantees termination independently of these observed counts.

## 2. Strict rational physical certificates

Seven witness JSON files encode losslessly compressed ordinary JSON banks, with compression zlib then Base64. Each outer file stores its encoding and SHA-256 of the decoded uncompressed JSON. Each word appears exactly once and each value is [D,0,C] where D=L-1, the zero denotes uniform times T_i/D with T_i=-D+2(i-1), and C holds five vectors of four signed integers (labels B..F). Take p_A=0 and p_X(t)=C_{X,0}+C_{X,1}t+C_{X,2}t²+C_{X,3}t³ for X=B..F. The common baseline and a positive scale were removed from the numerical proposals, preserving all comparisons.

The exact numerator of p_X(T_i/D) over D³ is

((C_{X,3} T_i+C_{X,2}D) T_i+C_{X,1}D²) T_i+C_{X,0}D³.

The checker reads and SHA-verifies all seven packs, confirms disjoint witness keys, independently enumerates the full maximal set by deletion parents, compares equality of the key sets, verifies uniform grid format and integer coefficients, and checks positive winner differences on every prescribed sample against every distinct competing label. All 47,331 sample rows and 236,655 strict comparisons pass. Minimum individual integer numerator gap over its own positive D³ is 4. Thus every maximal word is a genuine strict rational cubic word, and the finite extension argument proves the theorem.

The proposal search used floating LP at the fixed uniform grid, but no numerical tolerance, LP routine, or uncertain geometric condition enters the independent exact verifier.

Run: python3 check.py witness-1.json witness-2.json witness-3.json witness-4.json witness-5.json witness-6.json witness-7.json

Only standard-library Python is needed. Coefficients are degrees ≤3; adding one common cubic avoiding leading-coefficient cancellation if required makes all actual degrees exactly three. Lower-envelope version follows by negating polynomials.

## 3. Independent controls and limitations

The initial direct-insertion enumeration was compared against the previous five-letter reference (17,421/167 keys), then applied to n=6. The new Python deletion-parent enumeration independently recovered the complete n=6 set of 862,663 words and 2,491 maximal keys. A separate Python pass decoded and exact-verified every stored witness pack, matching that entire inventory. The exact sample realization bank itself is constructive.

The theorem does not say that every DS3 word can be realized with every prescribed increasing sample-time list; the five-letter fixed-time obstruction remains a separate fact. It also does not say every insert-maximal sampled word is a literal full envelope word: one-at-a-time insertions may be invalid even when two simultaneous insertions succeed (e.g. between chosen A and B samples in ABAB). Nor does the finite n≤6 proof settle arbitrary alphabet sizes.