# Five-tag conservative NU4 for robust joint projected-label and actual owner-budget acquisition

2026-12-28. NAV/Graph strengthening of the exact P7 mixed-Taylor tag recognition. Unlike the earlier linked-WNU7 proof, this gives a genuine common four-ary near-unanimity on a smaller partial-tag domain sufficient to realize every possible active-label set. Thus it admits the known robust POLYNOMIAL-loss CSP algorithm, with explicit weighted projection penalties in addition to actual owner payments. The finite algebra on five tags is completely verified, including its normalization on every Boolean idempotent ternary function and all unary tag lists. No new raw native inventory.

## 1. Five instead of seven tags without losing projected-label sets

Let P4={A,O,M,X} be the four symmetric idempotent ternary Boolean functions, as before. Let pi denote projection onto the FIRST input, and P5=P4 union {pi}. For any idempotent ternary functions use the previous cyclic composition
\[
\operatorname{Rot}(p,q)(x,y,z)=p(q(x,y,z),q(y,z,x),q(z,x,y)),
\qquad I(q)=\operatorname{Rot}(q,q).
\]
If both inputs are projections with indices i,j in Z/3, Rot adds indices, I gives the negative index. If the second is symmetric, Rot returns that second operation by idempotence; if the first is symmetric and the second a projection, Rot returns the first by symmetry. Thus the term
\[
Z(p)=\operatorname{Rot}(p,I(p))
\]
fixes every symmetric tag and sends each of the three projections to pi (index zero). Applying it to any globally preserving P7 mixed operation is still an actual term operation preserving all relevant Boolean factors. The exact set of symmetric versus projected actual labels is unchanged. Consequently P5 is sufficient for the existence of any active-label-set certificate, including the exact simultaneous maximum active set computed by the P7 algorithm. We retain P7 for detecting projection-index distinctions if desired, but those are unnecessary for projection-label pin cost.

The projection pi is idempotent under Rot(pi,pi)=pi, so in P5 Rot is closed and conservative: it chooses a symmetric input if any exists (the second if symmetric), otherwise pi. Every term discussed here is superposition of original Boolean operations, with common syntax at all actual shared labels. In particular any such term built from actual preserving operations remains globally preserving even if intermediate functions lie outside P5.

## 2. A fixed unary term normalizes all 64 idempotent ternary Boolean functions

Let D64 be the 64 idempotent ternary functions on two bits: outputs at 000 and 111 fixed, arbitrary six others. For each nonprojection f∈D64, choose a ternary cyclic term t_f in the single operation symbol f by the elementary local clone argument already proved in the P7 note. Here a deterministic explicit choice is particularly simple:
- If f∈P4, use the term f itself.
- Otherwise try all binary identification minors g of f (each argument assigned x or y). If some minor is nonprojection, it is AND2 or OR2. Choose the first in a fixed bitmask order and take the term g(g(x,y),z).
- Otherwise all binary minors are projections. Then f is self-dual. A nonprojection idempotent ternary self-dual function has either all-zero or all-one one-one outputs (already P4), or exactly two ones among those three outputs (one one would be a projection). Reorder its arguments to obtain g with one-one outputs (1,1,0), and take g(x,y,g(x,y,z)), which is majority (direct eight-input check as previously proved).

This constructs 61 common-syntax terms t_f (one for each nonprojection table, including possible repetitions). Evaluate EACH of those terms in an arbitrary idempotent ternary function t, rather than only its chosen f. All evaluations are idempotent ternary functions. Form n0(t) by left-folding Rot across these 61 evaluations in a fixed order. If t is nonprojection then the included term t_t(t) is cyclic, and cyclicity is retained by Rot once either operand is cyclic, even if the other operand is not cyclic (previous cyclic-permutation proof). Thus n0(t) is cyclic, hence symmetric on the Boolean domain. If t is a projection, every term in it remains a projection, including the fold. Set
\[
n(t)=\operatorname{Rot}(n_0(t),I(n_0(t))).
\]
This maps any projection to pi, and any nonprojection to one P4 tag.

The term n fixes every member of P5 exactly. Projection pi goes to pi. For A, all term operations are conjunctions of nonempty subsets of input variables, and ternary cyclicity forces the subset of variables to be all three, so n0(A)=A. Likewise for O. In M, all terms are monotone and self-dual, and among the four symmetric idempotent ternary operations only M has both properties (X not monotone, A/O not self-dual). In X, all terms are odd-linear Boolean functions, and ternary cyclicity plus idempotence forces all three coefficients one, hence X. In every symmetric case I and Rot in the final normalization preserve that same tag. This gives a common actual term retraction of the entire 64-function set onto P5. It is a finite fixed expression independent of input relation size; it can be evaluated by ordinary finite truth-table composition without expanding its term tree.

The exact normalization table for the fixed specified local-term choice is recorded and verified by the companion replay. Six-bit encodings use bit j−1 for input binary number j=1,...,6, with extremes implicit. The relevant codes A=0,O=63,M=52,X=11,pi=56 (other projections 38 and 21). The normalization output in order of codes 0 through 63 is
[0,0,0,0,0,0,0,11,0,0,0,11,63,63,63,63,
 0,0,0,0,0,56,63,63,0,11,63,63,63,63,63,63,
 0,0,0,0,0,0,56,63,0,0,52,63,63,63,63,63,
 0,0,0,0,52,63,63,63,56,63,63,63,63,63,63,63].
All 61 nonprojection inputs map to P4, precisely the three projections map to pi, and all P5 inputs are fixed. The symbolic proof above shows why this normalization is a genuine term, not arbitrary postprocessing of an operation table that might destroy preservation.

## 3. Exact near-unanimity term on P5 and conservative unary preservation

Recall the earlier genuine NU4 term V(a,b,c,d) on P4. For a standalone replay its full syntax in \Phi(p,q,r,s)=p(q,r,s) is:
\[
F(p,q)=\Phi(p,p,q,q),\quad G(p,q)=\Phi(p,p,p,q),\quad H(p,q)=F(G(p,q),q),
\]
\[
K(x,y,z)=\Phi(x,\Phi(x,z,z,y),\Phi(x,y,y,z),H(y,z)),\quad
L(x,y,z)=F(G(x,y),G(F(x,y),z)),
\]
\[
S(a,b,c,d)=\Phi(K(a,b,c),K(b,a,d),\Phi(b,a,c,d),\Phi(b,a,c,d)),
\quad V=L(S(a,b,c,d),S(b,c,d,a),S(c,d,a,b)).
\]
All terms are evaluated as functions on three Boolean inputs even when intermediate functions are not symmetric. The previous proof of V's exact NU4 identities on P4 was audited.

Define a new binary tag expression by the actual underlying functions
\[
h_q(x,y)=q(x,y,q(x,y,y)),\qquad
B(p,q)(x,y,z)=p(x,h_q(x,y),h_q(x,z)).
\]
Projection pi is absorbing on either argument for ANY idempotent ternary function on the other argument: if p=pi the output is x; if q=pi then h_q(x,y)=x and the output is p(x,x,x)=x. On P5, B(p,p)=p. Explicitly h_A=x AND y, h_O=x OR y, h_M=h_X=y, h_pi=x; substitute into B to see its diagonal identity. On mixed pairs {f,pi}, f∈P4, it is intersection of symmetric status (f only for both f). B may leave P5 for other mixed symmetric inputs; no closure claim about B itself is needed.

For z=(z1,z2,z3,z4)∈P5^4 let g be the Rot left fold of the four input tags, coerce z'_i=Rot(g,z_i), and let
\[
v=V(z'_1,z'_2,z'_3,z'_4),\quad C_i=B(v,z_i),\quad
T(z)=\operatorname{Rot}(B(C_1,C_2),B(C_3,C_4)).
\]
If any input is symmetric, g is one of the actual symmetric inputs; the coercion keeps every original symmetric tag as it is, and replaces each pi with g. Thus V receives only P4 tags. If all inputs are pi, the terms evaluate as first projections and T=pi. If all inputs equal p it is p.

For a one-exception profile with repeated symmetric p and exceptional q∈P5, g/coercion ensures v=p: with q symmetric, V's exact NU4 gives p, with q=pi all coerced inputs equal p. Thus three of the C_i equal p and the exceptional C_i equals r=B(p,q). Exactly one of the two inner B pairs not involving the exception has two p's, output p. The other pair has p,r in one order. A finite exact evaluation of the fixed 4*4 distinct (p,q) cases gives B(p,r)=B(r,p)=r and Rot(p,r)=Rot(r,p)=p. (The latter equality with p as inner symmetric argument is automatic, the other is checked.) For reproducibility, the exceptional r table with p rows A,O,M,X and q columns A,O,M,X,pi has six-bit codes
\[
\begin{array}{c|rrrrr}
& A&O&M&X&\pi\\\hline
 A&0&56&0&0&56\\
 O&56&63&63&63&56\\
 M&48&60&52&52&56\\
 X&8&59&11&11&56
\end{array}
\]
and diagonal entries trivially have same preservation identity. Direct composition of the six-bit encoded functions verifies the displayed absorption and Rot identities on every table entry. Consequently T returns p for every repeated symmetric one-exception profile. If repeated p=pi and q is symmetric, all coerced inputs equal q, so v=q, exactly three C_i are pi and one q. Both B pairs have pi at least once and give pi, hence T=pi. This proves all NU4 identities for T itself on P5 inputs with at most one exception. It is not necessarily P5-valued on arbitrary four distinct or otherwise mixed inputs.

Let the final tag operation be
\[
U_5(z)=\text{Rot-fold}_{\sigma\in S_4}\ n(T(z_{\sigma(1)},z_{\sigma(2)},z_{\sigma(3)},z_{\sigma(4)}))
\]
in any fixed enumeration of the 24 permutations. Because n maps into P5 and Rot is closed there, U5 is a closed P5 term. For every one-exception input every permuted T returns the repeated p, n fixes p and Rot folds p back to p. Hence U5 is genuine NU4.

An important extra fact is that the fixed operation U5 is CONSERVATIVE on P5. This is verified by exhaustive exact truth evaluation of all 5^4=625 inputs with the explicit normalization above. Every output equals one of its input tags. The companion standalone finite replay checks this, together with the 100 idempotent/one-exception tests (5 ordered choices of p, 5 of q including equal, 4 positions), all 256 four-input tuples from P4 remaining in P4, all 16 four-input tuples in {X,pi} remaining there, all 64 normalization values, and the intermediate B absorption table. These are the ENTIRE finite operation domains; no extrapolation from random tests. In particular every unary subset of P5 is U5-preserved, and singleton constraints and the unary preference for symmetric tags P4 are allowed. One can also see P4 unary preservation specifically because for every all-symmetric input of length four at least one permuted T is nonprojection (exhaustive 256 cases), which normalizes to symmetric and Rot retains a symmetric input. Conservativity is stronger and checked directly.

Every actual tag-admissibility relation
\[
T_5(R)=\{p\in P5^{J}:p(R,R,R)\subseteq R\}
\]
is preserved by U5: each term constituent applied to actual preserving operations gives a preserving operation, including intermediate functions outside P5, and the final operation lies inside P5. The same holds for intersections with arbitrary unary allowed tag lists, observed fiber intersections, and actual selected graded tail intersections. This is an exact finite universal operation identity, suitable for the primary robust near-unanimity theorem.

## 4. Polynomial explicit tag reconstruction and fixed ternary scope reduction

For arbitrary explicit original Boolean relation arity, construct T5 implicitly as the conjunction of the P7-style triple-agreement fiber admissibility tables. For every original triple a,b,c fix all common-coordinate values and project the FULL actual fiber onto its varying coordinates. Their two witness pairs (a,b),(a,c) expose all varying coordinates; the six ordered mixed outputs for each pair determine every idempotent local ternary truth table. Enumerate at most m^12 lists of actual output tuples from a fiber (m upper bounds original tuple count), determine tags, reject those not in P5, verify all actual tuple triples. The exact full-relation iff proof and polynomial bounds are those of the previous P7 theorem. Thus arbitrary original explicit arity does not require enumerating all 5^a tag tuples of the original relation. The product of local T5 fiber tests exactly represents its preservation condition.

Every individual explicit tag table acquired in this way is U5-preserved. As with the earlier NU4 on P4, any relation preserved by genuine 4-ary NU is determined by its projections of arity <=3: if a candidate word has every triple projection in the relation, induct on support size, omit four distinct coordinates one at a time, obtain four witness full words agreeing everywhere except respective omitted coordinate, apply NU4. Thus each actual explicit tag table can further be represented by a polynomial number of arity-three-or-smaller projection tables on P5. The latter contain at most 125 tuples each. All are U5-preserved. This is not an unproved projection oracle on an implicit unknown relation; first the exact fiber tables are acquired, then projected.

The same construction applies to any actual intersection of strong observed fibers or graded budget tails. Keep globally shared original tag IDs. Include actual hard unary allowed tag lists in these conjunctions where the desired structural comparator requires them. Every such list is U5-preserved by conservativity. If using fixed original factor arity at most three, direct enumeration of its whole T5 table is simplest and avoids artificial conjunction multiplicity.

## 5. Actual weighted acquisition of paid budgets AND projected-label cost

Suppose the verified complete original semantic factor bank has actual original physical owner sets and private witness backfill as before. In the simplest disjoint-owner case let factor e have owner weight w_e>0. Assign its tag-admissibility constraint T5(R_e) that weight. For each actual shared Boolean label i assign a chosen nonnegative projection penalty c_i, represented by a unary constraint p_i∈P4 of weight c_i. Because U5 preserves this unary set, the derived weighted tag instance has a common near-unanimity language. For a tag assignment p, its true objective (direct factor tables) is
\[
C(p)=\sum_e w_e\,1[p\notin T_5(R_e)]
       +\sum_i c_i\,1[p_i=\pi].
\]
This is exactly a joint structural comparator of actual whole-owner payment and projected-label penalty, not merely number of failed tags. Any comparator using P7 instead can normalize its projection indices via Z (Section1) with no change to this objective, for all its retained factor constraints.

Alternatively replace the whole-owner first term by the previous graded-budget telescoping objective using the nested actual selected sublevel T5 tail intersections. For each actual factor cost f_e(profile) with complete real witnesses, selected threshold list d_{e,j}, require the tail intersections, and choose minimum verified tail budget b_e(p). The exact first term becomes sum b_e(p), represented by weighted indicator of failed tail levels. Every tail still U5-closed and every true zero target remains in chosen widened sublevels. The total initial objective weights sum to W= sum_e w_e (or sum_e B_e for graded case) + sum_i c_i. All original owner accounting, actual witness semantics, overlap cautions, and true target cover remain those of the prior paid/graded theorems.

For direct factor scope <=3 the primary robust algorithm for CSPs admitting NU (Dalmau, Kozik, Krokhin, K. Makarychev, Y. Makarychev, Opršal, *Robust algorithms with polynomial loss for near-unanimity CSPs*, arXiv:1607.04787 v4, Theorem2(1), previously verified) applies to this fixed five-element arity-three language. Its expected weighted violated fraction is O(ε^(1/k)) with k=6|D|^r+7; here k=6*5^3+7=757. If the actual comparator cost optimum is C_*, W>0, the randomized polynomial algorithm gives expected combined true cost bounded by
\[
C_1 W(C_*/W)^{1/757}.
\]
Use exact zero feasibility if C_*=0. The finite language is independent of input (all U5-preserved relations of arity at most three on five tags). The binary-only variant has denominator 6*5+7=37 if the entire actual derived constraint bank is binary/unary.

For arbitrary original explicit scopes, represent each original factor/tail condition by its exact conjunction of triple-fiber T5 tables and ternary projections (Section4), and divide its original positive weight among those tests. If M_max is the maximum actual number of final tests for one such original condition, every comparator violates derived weight no more than its true original cost; every failed original condition has at least one failed derived test. Thus the expected actual combined cost is at most C_1 M_max W(C_*/W)^(1/757). The unary projection penalties need no splitting; include multiplier >=1 conservatively. This measured conjunction inflation may itself be large, not universally negligible. For overlapping owners use actual union verification and conservative summed owner comparator/load; do not equate sum to union without disjointness or a measured multiplicity loss.

At returned tags, explicitly check every original factor's full preservation (or the original tail conditions), determine its genuine paid/widened status, and collect precisely the projected actual labels i with tag pi. If any hard allowed tag lists were included via restricting every incident original tag constraint by those lists, a robust output with disallowed tag at i already fails every incident restricted factor. One may reset i to any allowed tag (assuming nonempty list) after paying those factors, without causing additional failures of any previously retained factor. For graded thresholds include the allowed list in each required lower level, so a disallowed value incurs the full max budget and can be reset after that; the full allowed-domain final constraint is then automatic. Labels with no constraints can be reset directly. This is a safe hard-domain repair convention, not a claim that giving an arbitrary huge unary weight automatically enforces it. Weighted projected-label penalties can also be rechecked after reset; if the allowed reset requires projection, include its cost in the comparator or restrict hard lists to include an allowed symmetric tag for such repair (the latter case suffices for the symmetric and {X,pi} lists used later). No extra physical row claim from tag reset alone without the verified incident payment.

Pin the span of all projected actual label normals (or their values in the plain Boolean case), enumerate its true phases, and condition retained/widened actual factor tables. The returned P5 operation preserves each chosen actual table, and all projected labels now fixed, so by idempotence the remaining restriction is a common symmetric P4 mixed tag operation on every observed fiber. Solve those with the established exact polynomial mixed solver. Since the original zero target remains retained-feasible in its own phase on YES, complete actual witness backfill returns a true binary material word. Physical owner/graded costs bound actual bad physical rows, and legal trim gives D<=2 actual paid/graded charge+(N mod3), checked on all original rows. Projected-label penalty itself is a computational pin cost, not physical defect.

Time for the final phase step is 2^rank(H) times polynomial in explicit listings. If c_i>=λ>0 on each actual potentially projected label, sum projected c_i bounds their count times λ, hence also rank times λ. More informative label weights may be used if a separate actual rank upper bound is verified. A low-rank comparator need not have low additive per-label cost when many dependent readouts lie in one subspace; this theorem does not identify them automatically. We report actual resulting span rank and actual physical payment separately. Conditional on sufficiently favorable joint structural comparator and measured multiplicity, robust acquisition can yield both affordable near defect budget and small rank, but no universal such promise or polynomial rank bound follows from the power loss alone.

Independent repetition and keeping the smallest explicitly checked combined cost amplifies the expectation guarantee via Markov. Recheck both actual owner/graded and actual rank caps before claiming success. Failure to satisfy them is UNKNOWN, not a generic B2 gap lower. The previous deterministic global obstruction core bicriteria algorithm and exact P0 closure are complementary, with different measured comparators.

# Conclusion

Normalizing projection indices to one does not sacrifice any possible active-label set. The five-tag domain has a genuine conservative NU4, established by an exact finite term construction and full literal table replay. Thus weighted unary projection penalties can be jointly optimized approximately with actual physical whole-factor or graded-tail payments through a primary polynomial-loss robust CSP theorem. Exact structural target coverage and actual physical/growth caps remain essential; no generic favorable comparator nor universal NP/BPP result is proved.
