# C7 — Complete global minimal physical obstruction list through length sixteen

## Statement

A compressed DS3 word avoids five alternating runs on any two distinct labels. It is physically repeat-universal if every finite strictly increasing list of observation times, with any positive number of repeated observations in each compressed run, has one common family of actual degree-at-most-three polynomials with the stated strict winner at each observation. A physically bad word has at least one actual observation clock with no such bank.

The full up-to-six-label theorem, including its latest final-two closure, gives exactly seven minimal bad motifs up to injective relabeling and time reflection:
\[
\begin{array}{llll}
012313040243,&0120302414234,&01231304054253,&01231342050453,\\
012030241545235,&012030414252354,&0120302414525435.
\end{array}
\]
Each is known physically bad by an actual positive comparison dependence, and every motif-avoiding DS3 observation word on at most six labels is repeat-universal.

**New global classification through compressed length sixteen, with arbitrary alphabet size:** in addition to these seven motifs, exactly the following five reflection classes of seven-label sixteen-run words are minimal physical obstructions:
\[
\begin{array}{ll}
0123143545060265,&0123143405065264,\\
0123143452060564,&0123453514060265,\\
0123134254060563.
\end{array}
\]
Every DS3 word of compressed length at most sixteen, regardless of its alphabet size, is physically repeat-universal **iff** it avoids all twelve motifs up to injective relabeling/reflection. No claim here extends sufficiency to arbitrary lengths with seven or more labels, or exact prescribed switches of the surviving language.

The new five representative classes have 8 canonical words, with reflections
\[
\begin{array}{l}
0123143545060265\leftrightarrow0123130405465263,\\
0123143405065264\leftrightarrow0123143405065264,\\
0123143452060564\leftrightarrow0123134205065463,\\
0123453514060265\leftrightarrow0123134506046253,\\
0123134254060563\leftrightarrow0123134254060563.
\end{array}
\]

## Why all larger alphabets reduce to one finite seven-label shape

We use the earlier physical low-cut decomposition theorem: a nontrivial partition of the alphabet into two groups whose binary membership word has at most three switches is physically repeat-universal whenever the two induced/compressed subwords are. This is an actual polynomial separator construction of degree at most three, then addition of a sufficiently small multiple of the within-group banks, preserving strict margins at all finite observations. The theorem includes arbitrary repeated observations. A projection of a DS3 word to a smaller alphabet (with consecutive equal labels compressed) is DS3 and inherits avoidance of every forbidden subsequence.

Consider any DS3 word of length L≤16 with n≥7 distinct labels, avoiding all the stated motifs. We prove positivity by induction on n, with n≤6 settled by the complete six-label theorem.

1. A label occurring once has binary membership at most two switches. A label occurring twice with an occurrence at either endpoint has at most three switches. In either case isolate that label, whose single-label subproblem is trivial, and use the low-cut splitting and induction on the other labels. This treats **any** low-frequency label irrespective of its position.
2. If the first and last symbols coincide, say X, every other label belongs to only one gap between consecutive X occurrences. Indeed two occurrences of another label a in different gaps would give the alternating subsequence X a X a X, prohibited by DS3. If X has exactly two occurrences the endpoint-double case already applies. Otherwise the compressed word has at least two nonempty gaps; their label sets are disjoint. The membership of any one gap's labels is one contiguous block, hence has at most two switches. Split that nonempty group from the rest, both smaller than n, and apply induction via the same actual decomposition. In particular this is an all-alphabet structural reduction, not a heuristic on endpoint frequencies.
3. In the remaining case first and last labels are different, each has multiplicity at least three, and every other label has multiplicity at least two. Consequently L≥2n+2. Since L≤16 and n≥7, the **only** possibility is n=7,L=16: the distinct endpoint labels each occur exactly three times and every other label exactly twice.

This proves that the following finite census suffices for the whole global boundary. It avoids any enumeration of unrestricted words on seven, eight or more letters. For L≤15 the last case is impossible, which also independently recovers the global shortest-obstruction reduction of the prior length-fifteen theorem.

## Exact finite census of the exceptional shape and positive reduction

Represent the first endpoint by label 0, the last endpoint by label 6, and the five double-occurring labels by 1,…,5 in their own first-appearance order (regardless of where 6 first occurs). This is bijective with usual canonical renaming via a final canonicalization, because the endpoint roles are uniquely specified. Start at 0, end at 6, prescribe multiplicities (3,2,2,2,2,2,3), and never allow consecutive equal labels. A DFS appends one label at a time; for each unordered pair it stores the last projected label and the number of projected runs, and rejects as soon as a fifth run would occur. Branches only introduce the next unused double-label, so each canonical word of that shape is counted once. Stored pair states are restored after each branch, and the last endpoint's third occurrence is reserved for the final position. The resulting exact census is 72,783 words (1,994,541 DFS visits).

First reject any word containing a previous ≤6-label motif. It suffices to delete each one of its seven labels in turn and check the compressed projections, since any occurrence of an old motif omits at least one of the seven letters; compressing equal consecutive labels cannot destroy an occurrence whose successive letters are distinct. Exactly 789 words contain an old motif, leaving 71,994.

For each remaining word check all 21 ways of merging two labels into a macro. If the compressed macro word is DS3 and contains none of the seven old forbidden patterns, it is repeat-universal by the complete ≤6 theorem. Its two-label child is also repeat-universal because it has at most four alternating runs: one may directly use a signed polynomial with one simple root between each consecutive pair run. Replace the merged macro polynomial by the two macro-plus-child polynomials with a sufficiently small common positive factor for the child scores. On each finite observation list all originally strict macro comparisons have a positive minimum margin, hence remain strict, while the child differences have their prescribed pattern. The other polynomials are unchanged. This proves the original fine word repeat-universal under arbitrary repeats.

Exactly 71,986 of the remaining words pass this positive single-merge test. The only eight that do not are the eight canonical words listed at the start. No claim that failure of a merger is a bad-clock criterion is made: the next section independently gives genuine physical negative certificates for all eight via the five reflection classes.

## Explicit actual bad clocks, reconstructed without a numerical LP tolerance

For a word W with seven labels and strictly increasing integer times t_i, gauge the score polynomial f_0 to zero. There are 24 unknown real coefficients of the other six cubic scores. For every observation i form its six comparison rows against the rival labels in increasing numerical order, skipping the winner. The row for winner a versus rival b is the coefficient vector of f_a(t_i)−f_b(t_i). Thus row index 6i+j is zero-based in a total of 96 rows. An actual strict bank would make every such row evaluation strictly positive.

For each of the five representatives below, the specified 25 rows have rank 24 and a strictly positive null dependence. The independent replay constructs the 25×24 exact monomial comparison matrix, takes the signed 24×24 maximal minors (fraction-free integer elimination), chooses their common sign, verifies all 25 are strictly positive, and independently tests all 24 linear identities. Rank 24 is also independently confirmed by modular column elimination, and the nonzero minors suffice over the reals. The dependence proves the true bad clock by summing the strict inequalities to zero; no approximate LP feasibility result or external numerical solver is used by the certificate.

* 0123143545060265: times [0,8,8200,8204,8460,8716,8780,9292,9420,11468,11472,11984,11988,11996,12004,16100]; support rows [73,12,55,8,57,7,13,83,86,20,26,58,89,54,46,3,52,61,39,66,33,65,6,95,0]; largest signed cofactor bit length 399.
* 0123143405065264: times [0,531441,532170,532413,532414,532495,591544,5374513,5394196,6988519,6988546,6995107,6995116,6995119,6997306,7174453]; support rows [2,39,0,6,94,54,74,83,19,13,45,37,33,7,26,65,64,95,71,61,4,88,44,86,49]; largest signed cofactor bit length 648.
* 0123143452060564: times [0,27,19710,21897,22626,22707,22708,4805677,5337118,5337127,5337370,5337373,5343934,5402983,5580130,7174453]; support rows [58,14,19,39,92,33,50,6,93,42,65,8,26,66,4,31,88,7,89,83,61,86,77,95,0]; largest signed cofactor bit length 622.
* 0123453514060265: times [0,531441,532170,532413,538974,539055,598104,2192427,2192428,2369575,2371762,2371789,2371792,2371801,2391484,7174453]; support rows [52,66,73,0,77,1,55,13,45,40,83,88,34,89,2,95,19,46,6,27,65,56,7,86,21]; largest signed cofactor bit length 658.
* 0123134254060563: times [0,16384,17408,17664,18176,22272,22288,24336,24340,24341,24373,32565,32693,32701,32703,32767]; support rows [31,26,64,13,77,65,34,94,19,15,56,58,88,6,45,38,52,7,89,83,66,40,95,87,0]; largest signed cofactor bit length 410.

Each reflected word is bad by reversing and negating the observation times and considering f_a(−t) with canonical label renaming. Each contains no previous forbidden pattern by the certified projection screening. It has length sixteen; any proper shorter compressed subsequence must either contain a previous motif (which is impossible because the entire word avoids them), or be repeat-universal by the preceding structural reduction for length ≤15 and the full ≤6-label theorem. This proves these are genuinely minimal obstructions, not just five more negative examples. A word containing any of them (or any earlier bad motif) is physically bad: assign the bad clock to the selected observation indices and fill all other required observations strictly between or outside those times; any supposed bank would realize the impossible subword. Repeated observations can only include that same contradiction.

## Independent replay

Run `node check.mjs` (Node 18+, no dependencies). It performs the entire fixed-multiplicity exact DFS of the exceptional seven-label shape, tests all one-label projections for the old motifs, tests all single-merger macro words, independently constructs the five explicit positive 25-row dependencies at actual integer clocks, and confirms that their reflection closure equals the complete eight-word residual. The expected census and all integer bad times and support rows are present in the source and results. Completeness for arbitrary alphabets with length ≤16 rests on the preceding analytic low-cut induction, not on a larger-alphabet enumeration.

The earlier seven-motif physical certificates and complete six-letter language are dependencies and are not recomputed in this compact local checker. The new certified result adds exactly five reflection classes at the shortest still-open length sixteen; the total through length sixteen is now twelve. Length seventeen and beyond on ≥7 labels remain outside this classification.
