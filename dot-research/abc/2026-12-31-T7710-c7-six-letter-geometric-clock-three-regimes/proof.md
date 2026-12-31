# C7 — Six cubics, one observation per run: three exact geometric-clock regimes

## Statements and clock conventions

For $R>1$, let $L_6(R)$ be the maximum length $L$ of a word on at most six labels, adjacent labels distinct, for which six actual real univariate polynomials of degree at most three have the prescribed unique top scores at the **consecutive** times $1,R,\ldots,R^{L-1}$. Unobserved intermediate winners are unrestricted. This is NOT compression of a long sampled track after dropping selected samples or repeated labels. Multiplying all times by a positive constant or translating them does not matter, by affine change of variables.

**Theorem.** The full six-letter maximum, not just the feasibility of a proposed word, satisfies:

| Range of $R$ | Exact maximum |
|---|---:|
| $1<R\le 11/10$ | 22 |
| $19/10\le R\le21/10$ | 21 |
| $R\ge 3$ | 20 |

In fact the unique abstract length-22 word is impossible for every $R\ge 7/4$. No statement about the missing intervals, monotonicity, or the exact locations or number of transitions is made. The all-input one-sample capacity (largest length of a fixed word realizable at **every** increasing tuple of that length) is exactly **20** on six labels. The same upper bound applies even if one can choose the word separately for each tuple, since a single common geometric schedule defeats every length-21 word. This extends the previous sharp capacity through five letters, and does not settle it for arbitrary $n$. The unrestricted whole-axis six-letter extremal is a different quantity.

## Why it suffices to exhaust a small explicit inventory

A sampled winner pattern cannot contain any label pair forming an alternating subsequence of length five: four sign changes force four distinct real roots of one nonzero cubic difference. Strict winners exclude identical curves for such a pair. The word therefore is a DS3 word. Canonical label names are in order of first appearance. A direct DFS maintains the number of runs in each unordered pair projection (at most four); a second, structurally different counted automaton maintains, for every ordered pair, the length of the greedily matched alternating forbidden subsequence. These implementations share the mathematical DS3 definition but not their state representation, search order, or transition test. Their lengths-by-count output is identical.

There are 862,663 canonical words using exactly six labels; 61 have length 21 and just one, **0102030404321515253545**, has length 22; none is longer. The checker compares the entire 62-word suffix set from the DFS against the explicit certificate manifest, not only its size. Fewer than six labels cannot supply a missed long word: any such word can be prefixed with each unused label once to make a longer six-effective-letter DS3 word (or use the earlier direct five-letter enumeration, whose maximum is 17; at length 21 on five labels the proposed prefix would force a six-letter length-22 word whose first label never repeats, unlike the unique one). Thus $L_6(R)\le22$ always, exclusion of the longest word gives $L_6(R)\le21$, and excluding all 62 gives $L_6(R)\le20$.

## Winner inequalities and exactly reconstructed dual certificates

Set score 0 identically zero by subtracting the first cubic. For a word $w$, each observation $i$ and each rival $b\ne w_i$ supplies a row $a_{ib}(R)$ with the vector $(1,R^i,R^{2i},R^{3i})$ in the winner's block, its negative in the rival's block, omitting block 0. There are 20 real unknown coefficients in the five other cubic scores. If and only if this *single joint system* $A(R)x>0$ has a solution, the word has a valid sampled realization. The order of rivals is increasing per observation; manifest row identifiers are zero based.

Each exclusion supplies $s\in\{17,21\}$ comparison rows and $s-1$ pivot columns (found modulo a prime but checked exactly). Signed maximal minors $y_j=(-1)^j\det M_{\widehat j}$, oriented by a common sign, annihilate all 20 columns as polynomial identities; the latter verification includes columns outside the square pivot minor. On the claimed interval all $y_j$ are strictly positive, so $y^T A x=0$ contradicts a strictly positive margin in each row. These are mathematical infeasibility witnesses, not failed optimization attempts.

Efficient exact univariate computation: evaluate determinants at the integer $B=2^{80}$, then decode coefficients as balanced digits. Every minor and every bordered annihilation determinant has order at most 21, its entries are zero or signed unit monomials, so its coefficient magnitudes are bounded by $21!<B/2$ by Leibniz expansion. Decoding and the zero-polynomial test are therefore injective, not randomized identity tests. Modular pivot selection never substitutes for exact rank or sign. Strip all powers of $R$ and $R-1$ (strictly positive for $R>1$); shift $R=3+u$. The remaining polynomials have nonnegative coefficients and positive constant at $u=0$, proving exact exclusion on the **entire unbounded real interval**. For the solo length-22 exclusion use $R=(7+u)/4$ and clear positive denominators in the same way.

## Actual primal witnesses in the small and middle regimes

The manifest supplies two 20-row bases, for the length-22 word above and the length-21 word **010202131414325253545**. Let $M$ consist of the selected comparison rows. Replace column $j$ by a column of ones to get $M_j$. Define the joint score vector $x_j(R)=\sigma\det M_j(R)$ with a constant orientation sign $\sigma\in\{-1,1\}$ chosen at an indicated rational interior or endpoint. No division is needed. The checker reconstructs and validates **every** margin $a_{ib}(R)x(R)$, not merely the basic equalities, so these witnesses are actual coexisting cubic polynomials at every allowed clock ratio.

After stripping the known positive factors, for each margin $p(R)$ of degree $k$ on $[a/h,b/h]$ compute
\[
(h(1+u))^k p\!\left(\frac{a+b u}{h(1+u)}\right).
\]
Nonnegative integer coefficients with positive constant and positive leading coefficient prove positivity on the entire closed interval; a possible $R-1$ factor only excludes $R=1$ itself. This verifies 110 comparisons for the length-22 small-ratio witness and 105 for the length-21 middle witness. Pairing with the upper certificates proves the first and second rows of the theorem.

## Universal lower bound of 20

The sharp whole-axis arbitrary-switch-clock construction already proved in `c7-sharp-arbitrary-clock-cubic-capacity` gives a fixed six-letter word of length $4(6-1)=20$ for **any** 19 increasing prescribed switches. Place them in the gaps between any given 20 sample times. For completeness: use scores $A=0$ and $Z=Q(t)=\prod_{j=1}^3(t-c_j)$, where the three middle clocks are the alternating anchor changes. Give each of four challengers $B_i$ its own pair of disjoint early roots defining $P_i=(t-b_{i1})(t-b_{i2})$, and its own later disjoint pair of clocks. Set $B_i=P_i L_i$, where $L_i$ is the secant of $Q/P_i$ through the later pair. On $[c_3,\infty)$, $Q/P_i=u\prod_{j=1}^2 (u+a_j)/(u+e_j)$, $u=t-c_3,0<a_j<e_j$, is increasing strictly convex. Its secant produces exactly the prescribed late pulse above $Z$, while $B_i$ is above 0 before $c_3$ precisely in its designated early pulse. All pulse windows in each group are disjoint, so the same bank realizes every comparison jointly. This proves $L_6(R)\ge20$ for every ratio and establishes the lower half of universal one-sample capacity. No restriction on hidden winners between consecutive samples was used for any upper bound.

## Replay

Run `node check.mjs` (Node 18+, no dependencies, no network). The five JSON lines in `results.jsonl` report the independent enumeration, all large-ratio dual circuits, the two joint primal certificates, and the additional longest-word obstruction. All large-coefficient computations use deterministic BigInt arithmetic. Enumeration is finite and concerns exactly six effective labels. The proofs do not establish asymptotic free-time cubic behavior or replace whole-axis strict comparison by pairwise feasibility.
