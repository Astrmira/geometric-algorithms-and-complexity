# C7 — Infinite antichain of minimal actual cubic-observation obstructions; sharp minimal length for every alphabet size

## Main theorem and precise scope

A compressed DS3 word has at most four alternating runs on every pair of distinct letters. It is called **physically repeat-universal** if for every strictly increasing finite real observation clock, assigning any positive number of repeated observations to each compressed run, there is a common family of degree-at-most-three real polynomials whose unique winners at the observations are prescribed. A word is physically bad if it fails for at least one genuine observation clock. Minimality is under taking a proper subsequence and compressing adjacent equal labels, up to injective renaming. This property is hereditary for such subsequences: given any observation clock for a retained subword of a repeat-universal parent, put the omitted observations into the nonempty time gaps or rays and retain the indicated polynomial labels. If some runs become consecutive equal after deletion, their assigned observations can be apportioned to the retained parent runs, introducing additional unobserved samples as needed in the gaps; a run compressed to one can be realized by selecting any one of the matching parent runs and placing its other runs unobserved. Thus a universally realizable parent implies a universally realizable compressed subword. Equivalently, containing a physically bad subsequence certifies a physical negative.

For every n≥5 define m=n−4 and use labels A=0, C=1, D=2, B=3, L_k=k+3 (1≤k≤m). The family is the literal compressed word
\[
 W_n=A\ C\ D\ B\ C\ B\ A\ L_1\ A\ 
      (L_2L_1)(L_3L_2)\cdots(L_mL_{m-1})\ D\ L_m\ B.
\]
The parenthesized pairs are omitted when m=1. It has 2n+2 runs. In particular n=5 gives the first known bad word `012313040243`, n=6 gives `01231304054253`, and n=7 gives `0123130405465263`, each previously established independently.

**Every W_n is physically bad, but every proper compressed subsequence is physically repeat-universal.** Moreover there is an explicit strictly positive linear comparison circuit of exactly 4(n−1)+1 actual rows and rank 4(n−1), valid for every choice of the added observation times inside one fixed old bad-clock gap (and even for the entire old unbounded irregular-clock family). The family therefore forms an infinite antichain of minimal physically bad DS3 words. In particular **there is no finite list of forbidden subsequences characterizing physically repeat-universal cubic observation words for arbitrary alphabet size**. Knowing all minimal patterns on ≤6 letters, or even all through a fixed length, cannot give such a global finite-list characterization.

Finally the minimum compressed length of an inclusion-minimal physically bad word using exactly n distinct letters is **exactly 2n+2 for every n≥5**. This minimum concerns *minimal obstructions*, not all bad words (one can trivially append irrelevant letters to an old bad word). It is an all-alphabet sharp statement. There are no bad words on ≤4 labels by the earlier theorem.

No conclusion here is asserted about a finite forbidden basis for a different model of exact switch clocks or whole-axis unprescribed realizability. In particular physical badness may coexist with feasibility at some other clocks. These statements concern the actual *arbitrary observation with repeats* language.

## DS3 legality

A,C,D,B retain their same pair projections from W_5, easily checked to have at most four runs. Among two chain labels, consecutive labels L_k,L_{k+1} have projection L_k L_{k+1} L_k L_{k+1}; for a gap of at least two in chain indices both occurrences of the earlier chain label precede both of the later, so just two compressed runs occur. A and L_1 have projection A L_1 A L_1. The other L_k occur only after A's last appearance and give A L_k. C appears only before chain labels, so C L_k; B appears before and after all chain labels, so B L_k B. D and L_k for k<m have D L_k D, whereas D and L_m have D L_m D L_m. These exhaust pairs and imply DS3 for all n. A and B each have three appearances, all other labels exactly two, proving the length formula. No consecutive equal labels occur.

## A single base circuit yields an explicit infinite bad-clock family

Use the old bad-clock certificate for W_5 on actual times t_0<⋯<t_11. Concretely t_0=0, with successive gaps B_0^e in exponent order
\[
         e=(10,8,4,5,6,1,7,3,2,9,0),\qquad B_0\ge4 .
\]
The earlier `c7-globally-shortest-physical-clock-obstruction` packet proves the following literal 17-row circuit strictly positive and rank sixteen throughout that real half-line. Row indices (zero-based, each observation's four rival labels ordered increasingly) are
\[
     5,21,18,20,43,36,0,9,4,26,14,47,28,42,35,27,13.
\]
Each such row is the actual difference of winner and rival cubic scores at its observation. Take positive coefficients y from its signed maximal minors, or from its proved positive cofactor family, so their weighted sum of comparisons is identically zero for any five cubic polynomials. The checker below independently constructs the coefficients at concrete base clocks and verifies every monomial moment identity; the base theorem supplies the continuum.

For label L=4 in this base dependence the resulting signed coefficient mass b_i is nonzero at **exactly** t_6,t_7,t_8,t_10,t_11, with signs (−,+,−,+,−); this follows directly by decoding the listed rows:
- t_6 A compares against L, negative;
- t_7 L compares against A, positive;
- t_8 A compares against L, negative;
- t_10 L compares against D and B, positive;
- t_11 B compares against L, negative.
All other rows omit L.

The four vanishing moments of the L signed measure on these five distinct times imply its one-dimensional Vandermonde dependence. The weights are a scalar multiple of the order-four divided-difference weights, with signs reversed. Consequently
\[
 \boxed{\qquad
   \frac{b_{10}}{-b_{11}}
      =\prod_{r\in\{6,7,8\}}
                \frac{t_{11}-t_r}{t_{10}-t_r}.
       \qquad}
\]
This is just the ratio of two products of Vandermonde differences, canceling their common (t_11−t_10) factor. In particular b_10>0 and b_11<0.

For each m≥2 insert the 2(m−1) new observations L_2,L_1,…,L_m,L_{m−1} at **any** strictly increasing times in the open time interval (t_8,t_9). Keep the core twelve observations at precisely the old t_i, using L_1 at t_7 and L_m at t_10. This is exactly W_n at a genuine strictly increasing clock. No infinitesimal or numerical limiting clock is required. For m=1 take the base clock directly.

Adapt the base 17 comparison rows by interpreting L as L_1 whenever it occurs at t_6,t_7,t_8, and as L_m at t_10,t_11. Every adapted row is still a literal required strict winner comparison in W_n. Keep the same positive coefficient y. For any family of n cubic scores let
\[
             Q_k=f_{L_{k+1}}-f_{L_k},\qquad
             R=f_{L_m}-f_{L_1}=\sum_{k=1}^{m-1}Q_k.
\]
The sum S of adapted old comparisons with coefficients y is the original identically zero sum computed using L_1 as the old L score, plus exactly the changes at t_10,t_11. Hence for **all coefficients**, without any feasibility assumption,
\[
     S=b_{10}R(t_{10})+b_{11}R(t_{11})
       =\sum_{k=1}^{m-1}
          \left(b_{10}Q_k(t_{10})+b_{11}Q_k(t_{11})\right).
\]

### Direct strict-root contradiction

For any supposedly realizing bank, Q_k has sign (−,+,−,+) at the four successive observations ξ_0<ξ_1<ξ_2<ξ_3 for the two consecutive chain labels. These are exactly L_k,L_{k+1},L_k,L_{k+1} in the word. It follows that Q_k has degree exactly three, positive leading coefficient, and three simple roots r_1<r_2<r_3 strictly in the successive three brackets. We have
\[
   ξ_0\ge t_7,\quad ξ_1>t_8,\quad ξ_2>ξ_1,\quad ξ_3\le t_{10}.
\]
Thus r_1>t_7>t_6, r_2>t_8>t_7, r_3>t_8, and all three are strictly below t_10. Both Q_k(t_10) and Q_k(t_11) are positive. The map r↦(t_11−r)/(t_10−r) is strictly increasing on r<t_10, so
\[
      \frac{Q_k(t_{11})}{Q_k(t_{10})}
       =\prod_{j=1}^3\frac{t_{11}-r_j}{t_{10}-r_j}
       >\prod_{r\in\{6,7,8\}}
                   \frac{t_{11}-t_r}{t_{10}-t_r}
       =\frac{b_{10}}{-b_{11}}.
\]
It follows that every chain term in S is strictly negative. Since every adapted old comparison would be strictly positive with positive multiplier, S would be strictly positive. Contradiction. This proves physical badness directly for arbitrary inserted times.

### Stronger linear certificate and full row rank

One can avoid any argument about the realized roots and derive the actual new positive row circuit itself. For each chain pair use the four distinct points ξ_0,…,ξ_3 above. Let ℓ_j(t) be the cubic Lagrange cardinal basis polynomial of those four points:
\[
           ℓ_j(t)=\prod_{h\ne j}\frac{t-ξ_h}{ξ_j-ξ_h}.
\]
Every cubic Q satisfies Q(t)=Σ_j ℓ_j(t)Q(ξ_j). Set
\[
        γ_j=b_{10}ℓ_j(t_{10})+b_{11}ℓ_j(t_{11}),
        \qquad σ_j=(-1)^{3-j}.
\]
The actual required comparison at ξ_j is σ_j Q_k(ξ_j), with σ sequence (−,+,−,+). We prove the fixed scalar coefficient −σ_jγ_j is strictly positive for every j.

At t_11>ξ_3, the sign of ℓ_j(t_11) is exactly σ_j, because all numerator factors are positive and precisely 3−j denominator factors negative. At t_10≥ξ_3, either ℓ_j(t_10) has that same sign or is zero. When nonzero, its ratio at the two times is
\[
         \frac{ℓ_j(t_{11})}{ℓ_j(t_{10})}
             =\prod_{h\ne j}\frac{t_{11}-ξ_h}{t_{10}-ξ_h}.
\]
All remaining denominator factors are strictly positive: if t_10=ξ_3 and nonzero then necessarily j=3. The three selected ξ are componentwise at least (ξ_0,ξ_1,ξ_2)≥(t_7,ξ_1,ξ_2), strictly above the old ordered (t_6,t_7,t_8). Thus this ratio is strictly greater than b_10/(−b_11). It follows γ_j has sign −σ_j. If ℓ_j(t_10)=0 (possible only when t_10=ξ_3 and j≠3), then γ_j=b_11ℓ_j(t_11) immediately has that same strict opposite sign.

Therefore
\[
      S+\sum_{k=1}^{m-1}\sum_{j=0}^3
              (-σ_jγ_j)\,\big(σ_j Q_k(ξ_j)\big)=0
\]
as an identity for all coefficients. This is an explicit positive Farkas dependence of the actual adapted 17 rows and four consecutive-label pair comparisons per adjacent chain link. The old rows have positive y and every new multiplier −σ_jγ_j>0. There are exactly 17+4(m−1)=4(n−1)+1 distinct rows (the new rows involve distinct adjacent chain pairs and times, none among the adapted old rows).

Gauge f_A to zero, leaving 4(n−1) real coefficients. If every row of this new support evaluates to zero, each adjacent-pair cubic difference Q_k vanishes at its four distinct ξ observations, hence is identically zero. All chain scores coincide. The adapted old rows then reduce exactly to the full rank sixteen old circuit, forcing all five effective scores to be equal (zero in the gauge). Thus the new support has full column rank 4(n−1), and its one-dimensional dependence is strictly positive. In particular every strict subset of its rows is linearly independent. This is a constructive whole family of actual full-rank positive comparison circuits, strictly stronger than an isolated infeasible clock for each n.

## Every proper subword is universal: explicit low-cut decompositions

We only use the earlier low-cut physical decomposition (two alphabet groups with at most three binary membership switches, with repeat-universal projections) and trivial single-label bases. A single label of multiplicity one has at most two membership switches, and a label appearing twice with at least one endpoint occurrence has at most three. We may repeatedly isolate such labels. All statements below concern compressed projections; operations of deleting labels and compressing commute.

Write P_{a,b}=L_a L_{a+1} L_a⋯ L_b L_{b-1} L_b for any contiguous chain range, with the singleton convention P_{a,a}=L_a. Every such chain projection is repeat-universal: its initial label L_a occurs twice at an endpoint (or is a singleton), so isolate it by a low cut; the remainder is the same form for the shortened chain. Likewise A P-type variants
\[
        A L_1 A L_2 L_1\cdots L_r L_{r-1} L_r
\]
are universal, because A occurs twice at the initial endpoint and removing it gives the chain; empty chain ranges just produce A. We now treat *all* single-label deletions of W_n.

* Delete A. The new first label C occurs twice; isolate it. D then occurs twice at the first endpoint; isolate it. The two first surviving B appearances become consecutive and compress, leaving B at both endpoints with the remaining chain in between. Isolate B and peel that chain.
* Delete B. The new last L_m appears twice at that endpoint, so isolate it. The new last D appears twice at the endpoint, so isolate D. The two remaining C appearances now become consecutive and compress to a singleton, so isolate C. The first A and its later appearance before the chain compress to one, leaving the A-plus-chain form with the remaining L_1,…,L_{m-1}; peel A and the chain. This also covers m=1 (empty chain after deleting L_m).
* Delete C. Its omission compresses the first two B occurrences to one, leaving B twice including the last endpoint. Isolate B, then isolate the last endpoint L_m, then the last endpoint D, reducing to the A-plus-shortened-chain form as above.
* Delete D. Split the remaining alphabet into G={A plus all chain labels} and O={C,B}. Their membership compresses to G O G O, precisely three switches: initial A, the core C/B/C/B block, all remaining A/chain visits, then final B. The G projection is the universal A-plus-chain form after compressing the first two projected A's, and the O projection compresses to C B C B. The actual low-cut decomposition proves this full deletion word positive.
* Delete any chain label L_k, including the first or last. Let G={A,L_1,…,L_{k−1}} and O={C,D,B,L_{k+1},…,L_m}, both nonempty. Removing L_k disconnects the chain: every visit of a chain label before k is earlier than every visit of a chain label after k (their only possible overlap was through L_k). Its binary membership compresses to G O G O: initial A, the core C/D/B/C/B visits, all remaining A and left chain visits, then the right chain and D/B tail. If k=1 the two remaining A copies in the G block compress; if k=m the right chain is empty and the final O block still contains D/B. The G projection compresses to the universal A-plus-left-chain form (or singleton A). In the O projection C occurs twice at its initial endpoint, then D twice at the initial endpoint after C is removed. Isolate them both; the earlier two B visits compress to one, leaving B at both endpoints around the right chain. Isolate B and peel the chain, with empty-chain case trivial. Hence the O projection is also positive, and the three-switch macro split gives the full deletion word.

These arguments do not assume any classification of words on n−1 labels beyond the elementary low-cut theorem.

It remains important to examine deletion of a **single observation/run**, rather than just a whole label. Every proper subword arises from at least one such deletion followed by further deletions and compression, and physical repeat-universality is hereditary. If one deletes a visit of a double-occurring label, that label becomes a singleton and can be isolated; the complementary word is the already universal full-label deletion. If one deletes a noninitial visit of A or a nonfinal visit of B, the corresponding surviving label has at most two visits including its endpoint, hence is isolated by a low cut; again the remaining word is its universal full-label deletion. If one deletes the initial A run, the new first label C is double-occurring, so isolate C. The remainder is a subword of the already universal word obtained from W_n by deleting C entirely (with the initial A omission), hence positive. If one deletes the final B run, the new last L_m is double-occurring, and its isolation leaves a subword of the already universal full L_m deletion. Compression can only lower these membership run counts. Thus every one-observation-deleted word is repeat-universal, proving that **every proper compressed subsequence** of W_n is.

For n different these words use different numbers of labels. A minimal bad word cannot contain a smaller genuinely bad word by the just-proved hereditary property. Thus the W_n give infinitely many pairwise noncomparable minimal bad words. A finite forbidden-subsequence basis for the DS3 repeat-universal observation language would have to contain a motif equivalent to each minimal bad word, since otherwise its minimality would be contradicted (patterns not DS3 are irrelevant to DS3 words). This is impossible.

## Sharp lower bound on the length of any minimal bad word with n letters

The general low-cut argument supplies the matching lower bound without enumeration. In a minimal bad word there can be no singleton or endpoint double label, because isolating it splits off smaller repeat-universal projections, contradicting badness. Its first and last labels cannot coincide either: for any repeated endpoint label X, any other label belongs to a single gap between consecutive X occurrences (otherwise X a X a X violates DS3). If X occurs twice the endpoint-double argument applies; otherwise the nonempty gap-label sets are disjoint. Split one gap group from the rest with at most two membership switches, again universal by minimality of the original word. Hence first and last labels differ and each must occur at least three times. The other n−2 labels must each occur at least twice, requiring length ≥3+3+2(n−2)=2n+2. Our W_n achieves this for each n≥5, as claimed.

## Independent exact replay and dependencies

Run `node check.mjs` (Node 18+, no dependencies). It verifies the structural family and every prescribed low-cut full-label deletion certificate for n=5,…,64, and each single-observation deletion against its appropriate already-positive projection. It then independently forms the original exact positive cofactor weights at B_0=4,5,11, confirms the five-site L sign pattern and weight-ratio identity, selects three different increasing rational patterns for the inserted observations in the fixed open gap, constructs the actual positive Lagrange multipliers, and verifies every label's four exact moment annihilation identities. For n≤16 it independently recomputes the entire new comparison-matrix rank over suitable primes. No approximate LP or inference from simulation is involved.

The 60 structural sizes check 2,070 full-label deletions, 85,270 explicit low-cut steps, and 4,260 one-observation deletions. The 36 actual positive-circuit banks (twelve sizes up to 64, three distinct rational time patterns) have 2,784 comparison rows, 2,172 new positive chain multipliers, 2,892 exact signed-moment identities, 24 independent full-rank modular checks, and 21,900 total assertions. The analytic proof covers **every** n≥5 and every allowed inserted clock over the continuum of old negative base clocks, not just these sizes and times.

Only the established base W_5 physical circuit and the already proved actual low-cut gluing theorem are dependencies. The complete-six inventory, any numerical search, and the finite length-sixteen classification are not premises of the infinite extension, except for contextual comparison of known minimal words.
