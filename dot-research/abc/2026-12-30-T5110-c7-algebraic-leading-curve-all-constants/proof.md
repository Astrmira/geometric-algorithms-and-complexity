# Whole-axis linear cubic envelopes on every fixed algebraic leading curve, for all constants

## Theorem

Let Gamma be a fixed real algebraic curve in the three-dimensional leading-coefficient space (A,B,C). Choose N real cubic polynomials

    p_i(t) = A_i t^3+B_i t^2+C_i t+D_i,

whose leading triples (A_i,B_i,C_i) belong to Gamma, with arbitrary real constants D_i. Then the number of maximal open strict-winner intervals of their upper envelope on the **whole real axis** is O_Gamma(N). In fact a degree-d algebraic curve admits a bound O_d(N), independent of the chosen coordinates and constants. Consequently the literal compressed winner length and every family of disjoint closed-span forward equal-width marked pairs are O_d(N), for **all** old constants and all new offsets. This is stronger on this class than the previously obtained generic old-constant marked-pair bounds; it does not use the equal-width condition.

For polynomial or rational leading graphs B=B(A), C=C(A) with degrees bounded by d, the proof gives O((d+1)^2 N) by elementary one-variable root counts. It also gives a finite-stock criterion for arbitrary leading triples, in Section 5, with no fitting by algebraic curves.

This is a restricted-leading-stock result, not an unrestricted linear bound for arbitrary cubic banks.

## 1. An interval-domain envelope lemma

Consider any functions indexed by a finite stock, each eligible only on one open interval of time (possibly unbounded). Assume on every common eligible domain the difference of any distinct pair is strictly monotone (its direction may depend on the pair). Thus that pair crosses at most once during simultaneous eligibility. In either of the following two cases the restricted upper envelope has O(n) pieces, including its availability changes and any strict-winner boundaries:

**Nested domains.** Every two eligibility intervals are nested, including equal intervals. The compressed winner word is order-two Davenport–Schinzel. In an ABAB pattern, the inner-domain label occurs twice, so both labels are eligible throughout the three alternating sampled occurrences from the first to last occurrence of that inner label. This requires two crossings, impossible. The word has at most 2n-1 runs. The eligible union is one interval, because intervals are nested.

**Endpoint-ordered finite domains.** The intervals can be listed so that both left and right endpoints are weakly increasing (or both weakly decreasing, in which case reverse the list). Empty intervals are omitted. Equal endpoints are permitted; strict noncontainment is not needed. Choose greedily a cut at the smallest right endpoint c of an unprocessed interval. Mark processed every remaining interval (l,u) for which l<c<=u. All other remaining intervals start at or after c. Repeat.

Every interval is processed at a cut in its closure. If I=(l,u) is processed at c, the preceding cut, if any, is at most l, since otherwise I would have been processed earlier. The following cut, if any, is the right endpoint of an interval J starting at or after c>l. Endpoint order implies its right endpoint is at least u. Thus I meets at most two open bins of the cut partition (the bins immediately before and after c). This proof includes weakly equal left or right endpoints. No nonempty interval can have both endpoints strictly inside one open bin, since a selected cut is in its closure.

Within one bin, each participating eligibility domain therefore restricts to the whole bin, a prefix or a suffix. Split into these three categories. Each category separately is DS2: an ABAB pattern among prefixes has both labels eligible across its first three occurrences; for suffixes use its last three; for full domains use either. Every category's eligible union is connected and its winner word has at most twice its label count. For m participating labels the total number of category switches and availability endpoints inside the bin is at most 2m+3. Overlay these three category words. Between successive overlay endpoints there are at most three fixed eligible candidates, whose pair differences cross at most once there. Thus at most four pieces per overlay cell; a safe bound is 24m pieces for that bin when m>=1. Sum over bins using the at-most-two participation of each label. There are at most 48n pieces, and O(n) cut and eligibility endpoints as well.

Within any such band a top tie away from eligibility boundaries cannot occur without a winner change: a distinct pair difference is strictly monotone across that point. Positive-length ties are excluded by that same assumption. Thus the piece count also controls uncompressed maximal strict intervals, after accounting for the O(n) eligibility endpoints. The lemma uses no comparison-polynomial assumption beyond the monotonicity on overlap.

## 2. Smooth leading graphs with finitely many monotone derivative-root branches

First suppose leading values lie on a graph (A,B(A),C(A)) on a real parameter interval, with B,C continuously differentiable. Discard redundant duplicate leading triples, retaining the highest constant; if even that constant is tied, keep a representative for an upper bound on the original strict words.

The mixed derivative governing differences is

    K(A,t)=3t^2+2B'(A)t+C'(A).

Indeed for a<b the difference of the two cubic derivatives is

    p_b'(t)-p_a'(t) = integral_a^b K(v,t) dv.

This is independent of the arbitrary constants D_i. Write Delta(A)=B'(A)^2-3 C'(A).
Partition the parameter interval into finitely many open subintervals and exceptional single parameter values so that on each open piece either Delta<=0 everywhere, or Delta>0 and the two root functions

    r_-(A)=(-B'(A)-sqrt(Delta(A)))/3,
    r_+(A)=(-B'(A)+sqrt(Delta(A)))/3

are each strictly monotone or constant. The finiteness of such a partition is a hypothesis for the present section and is proved for algebraic curves in Section 4.

If Delta<=0, K is nonnegative for all A,t, and every difference derivative is nonnegative. Since its t^2 coefficient is 3(b-a)>0, it cannot vanish identically on an interval. Hence the difference is strictly increasing on the entire real axis, including the possible double-root cases. This is one full-domain band.

If Delta>0, give every label in the open parameter piece three eligibility domains:

    (-infinity,r_-(A)),  (r_-(A),r_+(A)),  (r_+(A),infinity).

The respective signs of K are +,-,+, all strict. For a fixed time t, the parameter section of each band is an interval: the inequalities t<r_-(A), r_-(A)<t<r_+(A), or r_+(A)<t each impose a prefix or suffix (or empty/full interval) in the parameter because each root function is monotone or constant. Intersecting these conditions remains an interval. Therefore, whenever a<b are both eligible in the same band at t, **all** v in [a,b] are in that band at t. The integral above has a strictly positive or strictly negative sign. Consequently each pair difference is strictly monotone throughout its common eligible time interval.

The two outer bands are nested domain families. For the middle band, if the root functions move in opposite directions their intervals are nested; if they move in the same direction they are endpoint-ordered; if one or both are constant the intervals are nested (and may also be endpoint-ordered). The lemma applies in every case. This is precisely why identical widths or bounded width ratios are unnecessary. Record all label eligibility endpoints even when several coincide.

Each fixed parameter piece therefore supplies at most three restricted band envelopes of O(n_piece) pieces each. Exceptional single parameter values are treated as constant-A groups (see Section 3).

## 3. Merge bands, including constant-A degeneracies and isolated tangencies

Suppose the full bank is partitioned among a finite collection of the preceding parameter pieces and groups whose labels have a common A. A constant-A group cancels the common cubic term, leaving quadratics. Its compressed strict winner word is DS2, of length at most 2n-1. It has only O(n) additional isolated top tangencies that split an otherwise unchanged strict winner interval:

At such a split t0, the unchanged top polynomial i and another distinct top-tied polynomial j have a difference of degree at most two that is nonnegative on both sides of t0 and zero there. It is a positive scalar times (t-t0)^2. Thus j is globally dominated by i and is never a strict winner. Moreover one distinct j cannot be responsible for top tangencies at two different times t0,t1. If k also touches j at t1 in this fashion, k>=j everywhere and at t0 the common top value equals j, hence k(t0)=j(t0). The nonzero quadratic k-j with a double root at t1 cannot have the additional zero t0. This is a contradiction. Charge a distinct dominated label to each such time. Identical whole functions may first be collapsed to a representative, because a strict winner of the original bank must have been a singleton identical-function class and remains strict after collapse. This also handles otherwise positive-length ties.

Collect every change/availability endpoint of each restricted band envelope and the constant-A envelopes, all label band-boundary times, and the greedy proper-domain cuts. The number is O(N): each original label participates in at most three bands of its own parameter piece, each with a linear piece bound, and in no other piece. There is a band or constant-A candidate for every label at every time except at the finitely many recorded eligibility boundaries.

Let H be the total number of bands and constant-A groups. In each remaining open time cell, one fixed polynomial candidate from each nonempty band/group suffices to compute the actual global maximum. There are at most H such candidates, and any pair difference is a nonzero polynomial of degree at most three (merge identical candidates if necessary). Thus at most 3 binomial(H,2) pair roots in this cell, including repeated-root tangencies. Subdivide at them. Each resulting open interval has at most one strict winner, and no further winner boundary can occur. The whole number of maximal strict winner intervals is O(N(1+H^2)), including both infinite tails. For compressed strict words one may alternatively use lambda_3(H) in place of the pair-root count per overlay cell.

If H is bounded independently of N, this gives the desired linear bound. Every disjoint-span mark uses a distinct old strict run, so the mark bound follows without any condition on the new bank.

## 4. Uniform algebraic finiteness, including branches, poles and double roots

### Polynomial and rational graphs

For B,C polynomial degree <=d, the discriminant expression Delta is polynomial of degree O(d+1). On a Delta>0 interval the root derivatives are proportional to

    -B'' +/- Delta'/(2 sqrt(Delta)).

All possible isolated derivative zeros occur at roots of

    4(B'')^2 Delta - (Delta')^2.

If this polynomial is not identically zero, its degree is O(d+1). If it vanishes identically, the two analytic factors (2B'' sqrt(Delta)-Delta') and (2B'' sqrt(Delta)+Delta') have product zero on each connected Delta>0 interval. One of them vanishes identically there by the identity property for analytic functions. One root branch is constant, and the derivative of the other is -2B''/3; split the latter at the finitely many zeros of B'' unless B'' is identically zero too. If Delta is identically zero, the nonnegative case already covers everything. Thus O(d+1) open pieces and exceptional values suffice. Rational B,C are handled identically after splitting at poles and clearing the denominators of Delta, the displayed derivative-zero expression, and B''. Their numerator/denominator degrees are O(d+1), so the same bound on the number of pieces holds. This proves O((d+1)^2 N).

### Arbitrary fixed algebraic curve of degree d

Work component by component. A component with constant A is just a constant-A group. For a component on which A is nonconstant, project onto the (A,B) and (A,C) coordinate planes. Their algebraic image closures are curves, each of degree at most d, with polynomial relations P(A,B)=0 and Q(A,C)=0 depending on their second variable. The degree assertion follows from the elementary linear-projection degree inequality for curves: a generic line in the target pulls back to a hyperplane, and each intersection with the image lifts to an intersection with the original curve. Constant B or C gives a linear second-variable relation. Take squarefree irreducible defining polynomials for the image curves; viewed over C(A), each is separable in its second variable (characteristic zero).

Exclude the finitely many A-values at which the second-variable leading coefficient or discriminant of P or Q vanishes. Each excluded value, regardless of the number of selected labels above it, is a single constant-A group. On each remaining real A-interval the real roots of P and Q give finitely many separate analytic functions. It suffices to assign stock labels to all possible pairs of these B- and C-branches; they need not all be genuine points of the original curve, because this is a containing partition. There are at most d^2 pairs per interval. Multiple labels at the same A on one branch pair either have identical leading triple or can be discarded except the greatest constant.

On such branch pairs the exact implicit derivatives are B'=-P_A/P_B and C'=-Q_A/Q_C. The polynomial numerator

    K0(A,B,C,t) = 3t^2 P_B Q_C - 2t P_A Q_C - Q_A P_B

vanishes at every root of K(A,t), over the complex numbers as well as the reals. Over C(A), every root pair of P and Q has P_B Q_C nonzero, so its polynomial K0 in t has nonzero leading coefficient. Eliminate B,C by successive resultants. Equivalently, multiply K0 over all root pairs of P and Q and clear denominators. The resulting polynomial R(A,t) is **nonzero**. Its degree is bounded by a function of d, by the Sylvester determinant formula for the two eliminations.

Discard factors depending only on A, recording their roots as exceptional A-values, and take the squarefree product of the remaining irreducible factors of R. Exclude zeros of its t-leading coefficient and t-discriminant. On each remaining interval all complex root branches are locally simple; the real root branches are separate analytic functions. Each branch of the actual quadratic K, whenever real and distinct, is among these root functions. A transition between two distinct K roots and a repeated K root would merge two distinct complex roots of the squarefree elimination polynomial, impossible away from its discriminant. In detail, two distinct K roots arbitrarily close to a double-root parameter would both converge to the same finite R root (coefficients are continuous and K's leading coefficient is fixed); a simple complex root of R has a unique nearby continuation, contradiction. Thus on each remaining connected parameter interval the K discriminant is either strictly negative, strictly positive, or identically zero; no hidden isolated double-root parameter remains.

For every irreducible factor F(A,t) of the squarefree elimination polynomial with genuine dependence on A, the polynomials F and F_A share no factor, by irreducibility, characteristic zero and the strictly lower A-degree of the nonzero derivative. As primitive polynomials in t this also excludes a common factor over C(A) (Gauss lemma). Their resultant in t is nonzero. Exclude its finitely many real A-roots, for every such factor. A factor independent of A gives constant roots. Away from these exclusions, each real root branch belongs to one factor, has F_t nonzero, and either is constant or has derivative -F_A/F_t nonzero everywhere. It is therefore strictly monotone. The two roots of any actual K with distinct real roots follow these separate sorted real branches and cannot cross them, giving exactly the monotone subdivision required in Section 2. This argument treats arbitrary real branches, vertical projection points, poles and degeneracies; no global graph parametrization or irreducibility of a synthetically chosen leading graph is assumed.

The total number of exceptional A-values and good intervals, the number of branch pairs, and their bands are bounded in terms of d alone, because each cited polynomial and resultant has degree bounded in terms of d. There are at most d curve components of positive dimension; isolated points in a fixed algebraic curve, if included, can separately be counted among fixed exceptional groups. This proves H=O_d(1) (or a fixed-curve constant if the definition allows arbitrary extra isolated points). Together with the merge bound, this proves the theorem.

The same qualitative O_Gamma(N) conclusion holds for any fixed one-dimensional semialgebraic leading set: use a finite cylindrical cell decomposition over A into analytic graph arcs and fibers at exceptional A, and the one-variable semialgebraic monotonicity theorem on the root functions. Uniform degree constants above are established directly for algebraic curves, not asserted without a fixed description complexity for arbitrary semialgebraic sets.

## 5. Pure finite-stock monotone-secant criterion

This variant needs no continuous leading curve. On a contiguous block of labels sorted by distinct increasing A values, define for its adjacent pairs

    q_i(t)=(p_{i+1}'(t)-p_i'(t))/(A_{i+1}-A_i).

It is always a monic-leading quadratic (leading coefficient 3). Assume either every q_i is nonnegative on the whole real axis, or every q_i has two real roots r_i<=s_i (including double roots) and each of the two sequences r_i and s_i is weakly monotone in i, possibly in different directions.

In the nonnegative case every pair difference derivative is nonnegative and not identically zero, so one full-axis band suffices. In the real-root case, assign label i the three time domains from the roots of its edge i; assign the last label the roots of the last edge. Empty middle domains are omitted. For labels i<j eligible in the same band, monotonicity of both root sequences implies every intermediate adjacent quadratic q_k, i<=k<j, has the same strict sign there. The difference derivative is exactly the positive weighted sum

    p_j'-p_i'=sum_{k=i}^{j-1} (A_{k+1}-A_k) q_k.

It has the required strict sign. The same nested/endpoint-ordered interval lemma (with weak equal endpoint values included) gives O(n_block) band pieces. Arbitrary leading-coefficient stocks admitting a partition into h such contiguous blocks, constant-A groups or singletons thus have O(N(1+h^2)) whole-axis strict intervals by the same finite-band merge, with a universal implied constant. This directly checkable finite condition does not assume any polynomial interpolation between labels.

## 6. Independent exact controls

The first native checker uses exact rational polynomial coefficients. It constructs ten diverse continuous examples: increasing and decreasing proper domains with widths ranging over more than four billion-fold, opposite-direction nested domains, a constant root branch, a genuinely algebraic graph A=u^2 with B,C polynomial in u, two sheets over the same A range, rational graphs near a pole and on a different monotonicity interval, a polynomial turning-point decomposition, and the no-real-root case. For polynomial/parametric examples it integrates the prescribed factored K in the actual parameter, multiplying by dA/du as needed; thus the derivative roots are not independently attached fake data.

It further constructs four unrelated finite discrete stocks directly from adjacent secant quadratics with arbitrary rational increments of A, weakly tied monotone endpoints, both proper directions, nested and constant-boundary domains. It checks each actual difference derivative on the entire overlap by exact quadratic endpoint/vertex arithmetic, independently verifies every proper interval meets at most two open bins, exactly isolates all true pair-difference roots together with every band endpoint, and checks the strict global winner and all restricted-band candidates at every resulting exact rational cell. For nested words and the proper-bin category words it directly checks every two-label DS2 projection, and verifies the three-category overlay against the actual band winner.

Across the 14 actual cubic banks, the exact checker verifies 262 labels, 4178 real pair roots, 4609 open root cells, 4990 overlap derivative intervals, 78942 strict band comparisons, 1693 DS2 category pair checks and 4373 category-overlay cells. The full winner words have 137 runs and restricted band words 496 pieces in total. Every proper interval participates in at most two bins.

The second checker independently uses a genuinely nonrational elliptic leading curve B^2=A^3-A+1, C=A B. It computes the implicit-derivative numerator, both actual plane-projection resultants, the squarefree elimination polynomial and its bad-parameter set, precisely isolates their real exceptional values, and checks nonzero root derivative signs in each remaining interval. It verifies actual rational elliptic points obtained by chord/tangent addition, exact divisibility of their comparison-derivative quadratics into the elimination polynomial, and monotonicity of the selected physical roots on branch intervals. It also checks a constant-A tangency family where the compressed word has one label but there are n strict components. The exact elimination has total degree 14 and t-degree 8, the bad-A polynomial degree 38 has 12 real exceptional values, and 13 good intervals give 60 verified nonzero root derivatives. Sixteen actual rational elliptic sites include four exceptional stock points, with 12 physical real K roots and six monotonic branch comparisons. The constant-A stock provides 90 independent isolated tangency points across five sizes.

The proofs are analytic; the controls do not substitute sampled signs for the integral or interval-domain arguments.

Run:

```sh
python3 check.py
python3 algebraic-check.py
```
