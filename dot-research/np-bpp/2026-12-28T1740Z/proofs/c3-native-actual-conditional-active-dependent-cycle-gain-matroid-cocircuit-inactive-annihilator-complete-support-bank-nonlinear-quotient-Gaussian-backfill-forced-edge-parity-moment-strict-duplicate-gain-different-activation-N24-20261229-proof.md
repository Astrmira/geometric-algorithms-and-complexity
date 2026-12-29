# Dependent active cycle gains: cocircuit quotient and exact Gaussian recourse

Date: 2026-12-29 UTC. C3 follow-up to the previous conditional-active disjoint even-cycle orbit quotient. The earlier theorem required linearly independent U gains. Here the cycles remain physically vertex-disjoint, but their gains may be dependent. A complete gain-matroid cocircuit bank supplies an exact activation-sensitive nonlinear target predicate and a conditional signed determinant moment backend. No raw data access or generic cocircuit/completeness acquisition is asserted.

## 1. Actual matching setting and the obstruction

As before, a connected proper cubic physical incidence inventory has three supplied exact dual covers L,R,U of W physical rows each, N=3W material IDs. Each material is an actual colored edge between its L/R row owners and has one U tag. An actual L/R perfect matching M selects W materials. Its physical U parity syndrome s(M)=1+A_U 1_M is zero iff M is a true original physical exact-one solution, by odd count and total weight.

Take a finite explicitly measured family of vertex-disjoint simple even cycles C_1,...,C_b of this actual L/R graph. Their two alternating edge patterns A_i,B_i are checked as before. The flag
  a_i(M)=prod_{e in A_i} x_e + prod_{e in B_i} x_e
for the matching indicator x is a Boolean bit because both complete patterns cannot occur in one matching. When it is one, XOR of material mask C_i is an actual matching toggle and does not change the activity flag of any other cycle (vertex-disjointness). Thus any subset of the active cycles can be toggled, preserving L/R matching. Their measured U gains d_i=A_U 1_{C_i} in GF2^W are now allowed to be dependent, zero, or repeated. A zero gain need not be retained for reaching a parity target.

Write H=span{d_i}, rank r, choose a verified complement basis in GF2^W, and let s_H denote the H projection and beta(s) its complement coordinates. In the original active orbit target reachability is exactly the condition
  beta(s)=0 and s_H in span{d_i:a_i(M)=1}.                           (1)
The nontrivial part is that this active gain span depends nonlinearly on the actual matching. A single fixed independent basis of the whole gain space can discard a cycle whose gain is currently needed while every retained cycle carrying that gain is inactive. The strict actual control of Section 4 exhibits precisely this issue. Of course actual target matchings themselves remain in every zero-syndrome representation; the strict gain is enlargement of the representative reachability class, not a universal decision impossibility for independent banks.

## 2. Exact cocircuit inactive-annihilator predicate

Express the d_i as columns D of a full-row-rank r-by-b binary matrix in a measured basis of H. For each nonzero lambda in H*, its evaluation vector (lambda(d_1),...,lambda(d_b)) is a nonzero rowspace codeword of D; conversely every nonzero rowspace codeword has a unique such lambda, because the d_i span H. A binary column matroid cocircuit is the support of a support-minimal nonzero word of this rowspace. Its unique evaluation vector is the indicator of that support. This definition permits parallel gain columns and zero columns, without confusing gain IDs or actual material IDs. Use a supplied/verified COMPLETE bank of these cocircuits, denoted B.

The elementary binary decomposition fact we need is: every nonzero rowspace word u partitions into disjoint supports of support-minimal nonzero rowspace words. To prove it, choose a nonzero word v within supp(u) with inclusion-minimal support (the finite family is nonempty since it contains u). It is also inclusion-minimal in the full nonzero rowspace, since any smaller supported word would still be contained in supp(u). In characteristic two u+v has support exactly supp(u) minus supp(v), and is again in the rowspace. Iterate on the strictly smaller support until zero. This proves both support disjointness and exact binary sum; no assumption of graphic/cographic structure is needed.

For each cocircuit C in B let lambda_C be its measured dual functional, so its evaluation word equals 1_C. Extend lambda_C to the full syndrome space by setting it zero on the fixed complement of H. Define the actual Boolean violation bit
  f_C(M) = lambda_C(s_H(M)) * product_{i in C} (1-a_i(M)).
The inactive product is one exactly when every cycle indexed by this cocircuit is inactive. Thus f_C detects an odd dual-functional value whose gain functional currently annihilates ALL active cycles. Define the dependent-orbit modified syndrome
  Z_dep(M) = ( beta(s(M)), { f_C(M) : C in B } ).                    (2)
Here Z_dep is an actual vector of Boolean features, not the scalar determinant polynomial used later.

**Exact theorem.** The vector (2) is zero iff some subset of measured active cycles toggles M to a raw physical exact-one word.

First, if s is already in the active gain span, complement beta is zero. Any cocircuit containing an active index has its inactive product zero. A cocircuit containing no active index defines a functional annihilating the active gain span, hence lambda_C(s_H)=0. Therefore all f_C vanish.

Conversely assume beta=0 but s_H lies outside the active span. Some linear functional lambda on H annihilates that span and has lambda(s_H)=1 (elementary finite-dimensional dual separation). Its evaluation vector in the rowspace is supported entirely on inactive cycles. By the binary decomposition above write it as a binary sum of disjoint cocircuit indicators, each supported entirely within that same inactive support. Since lambda maps injectively to its evaluation vector, this equality implies the corresponding equality of functionals. Evaluating at s_H, at least one summand lambda_C has value one. Its inactive product is one, so f_C=1. This contradicts (2) being zero.

Given a zero profile, solve the linear system with active columns D z=s_H by Gaussian elimination, with zero coefficients on inactive indices. Toggle the selected active cycle masks in the original L/R graph. Vertex-disjointness guarantees an actual perfect matching, and the syndrome changes by their sum to zero. Verify the returned physical matching on every original L/R/U row, with legal weight W. Dependency may give multiple toggle solutions (and multiple representative matchings mapping to a target), so representation counts are not counts of distinct actual exact targets.

For rank zero, H is zero and the cocircuit bank is empty; the complement coordinates are simply the full original syndrome. For independent gains, the matroid cocircuits are all singleton cycle IDs, so (2) reduces to the previous independent-gain activation quotient. Dependent gains allow optional repeated or circuit-related directions without choosing one fixed basis.

### 2.1 What completeness means and how to verify parts of the bank

Membership in the measured D rowspace, the unique lambda and support minimality of a supplied cocircuit can be verified by GF2 linear algebra. For minimality, for each index e in the support test whether the rowspace contains a nonzero vector supported in the support with e removed (linear homogeneous constraints); if any, support was not minimal. Completeness of the entire bank is a SEPARATE premise, not implied by each element being minimal. If the gain rank is small, enumerate every rowspace word and keep the support-minimal ones, producing a complete literal bank. Another sufficient structural premise is a verified bound k on the size of ALL cocircuits: enumerate every subset of the b cycle IDs of size at most k, test membership and minimality, obtaining precisely the complete bank. This takes b^{O(k)} time, polynomial for fixed k. A structural proof or other exact supplied representation may establish the bound, but the procedure does not itself certify that there are no larger cocircuits. No generic efficient recognition of a small complete bank is claimed.

An incomplete bank gives only necessary conditions. Treating it as exact would make the converse in Section 2 false, so we explicitly do not apply the backfill theorem in that case.

## 3. Nonlinear syndrome determinant moments and conditional Mahler backend

Let K_max be a verified upper bound on the sizes of all cocircuits in the usable bank. For any actual binary linear functional ell(s), its real bit equals (1-chi_ell(s))/2; chi is a syndrome character implemented exactly by U-tag signs and the known affine syndrome offset 1 in the signed L/R determinant. The complement beta coordinates require at most two such terms.

For each cocircuit feature f_C, use
  f_C = (1-chi_{lambda_C}(s))/2
         * product_{i in C} (1 - prod_{e in A_i} x_e - prod_{e in B_i} x_e).
This is at most 2*3^{|C|} terms, each a coefficient times one parity character times a monomial of actual selected material indicators. Products of feature coordinates multiply characters by XOR and material monomials by union (Boolean x_e^2=x_e); terms forcing incompatible matching edges are zero. Otherwise their exact moment is the original full signed bipartite determinant, with the corresponding parity-tag weights and with competing incident edges of each forced material deleted. This counts only original matching monomials containing the forced set, with their original determinant signs. If an indicated forced edge has already been deleted in the current representative restriction, the term is zero. All edge IDs are retained literally, including parallel material summands. This uses the forced-edge parity expansion of the previous independent activation note.

Let t be the number of Boolean coordinates in (2). For a supplied degree-h rational filter P on these Boolean coordinates, reduce P^2 to degree <=2h and expand using the rules above. Each resulting monomial yields at most (2*3^{K_max})^{2h} determinant terms. Thus computing its signed multiaffine moment
  sum_{M perfect} eps(M) P(Z_dep(M))^2 X^{1_M}
uses at most
  ((2*3^{K_max})^{2h}) * sum_{j<=min(t,2h)} binom(t,j)
determinants, apart from explicit coefficient and bank arithmetic. This is polynomial if the explicit bank is polynomial size and h,K_max are fixed; it is quasipolynomial if the explicit bank is polynomial size, h=O(log N), K_max=O(log N), with explicit coefficient encoding accordingly. If the bank is itself enumerated by b^{O(K_max)}, include that acquisition and its actual resulting feature size in this formula; do NOT automatically infer a single-log quasipolynomial exponent from both parameters logarithmic with a quasipolynomial-size bank.

The signed polynomial still distinguishes every original material matching monomial. Its modified-zero target class is exactly the active-Gaussian-recoursable class by Section 2. If P(0)=1 and an independently verified L1 outside residual <1 with sufficient margin, or the smaller L2 outside coefficient criterion of the preceding rank-free Mahler theorem, holds on this actual modified class, the same rational disk detector and forced-edge representative selfreduction apply. The family of cycles and feature predicate remain fixed relative to the original graph throughout representative restrictions. The final toggle may leave a transient representative edge-deleted slice; it is checked on the original graph, as in the previous theorem. If original external fixed-edge pins must be respected, use cycles preserving them as before.

Unlike the previous independent-coordinate basis, a weighted sum of cocircuit feature bits does not immediately reconstruct a small physical syndrome: the active gain span changes with activity, and the violating cocircuit functionals can be dependent. This theorem gives exact target backfill, not a general small-defect charge for nonzero profiles. Any near extension would require a separately verified quantitative reconstruction bound. No such bound is asserted.

## 4. Strict actual connected N=24 duplicate-gain, different-activation carrier

Take W=8 left and right vertices indexed 0,...,7. Each material ID is 3l+c, c=0,1,2. The right endpoints of factor0 are l, factor1 are l XOR 1, and factor2 are the following fixed permutation:
  [4,6,5,7,0,2,1,3].
The union of these three perfect matchings is a simple cubic bipartite graph: each left and right neighbor is distinct within the factors. It is connected: factor0/1 connect the four consecutive vertex pairs, and the factor2 edges connect the pair groups as a connected four-cycle pattern. Define the physical U triples by
  {0,5,6}, {1,7,18}, {2,8,11}, {3,10,13},
  {4,9,19}, {12,15,22}, {14,17,23}, {16,20,21}.
They partition the 24 actual material IDs, each with three distinct L and R endpoints. Thus all physical rows and material incidence degrees are exactly three and the three U/L/R classes are verified true dual exact covers. No high girth assertion is made.

Choose disjoint actual four-cycles C1={0,1,3,4}, C2={6,7,9,10}, both alternating factor0/factor1 cycles on distinct pair groups. Their U gain is the SAME binary vector d=0x1b, with ones on U row IDs 0,1,3,4, so H rank one. The complete cocircuit bank is the single support {1,2}; the dependent activation feature is lambda(s_H)(1-a_1)(1-a_2), plus the seven complement syndrome bits.

Two explicit true original physical targets are
  M_A = {0,3,8,9,12,17,18,21},
  M_B = {2,3,6,9,14,15,18,21}.
Direct actual row checking gives literal exact-one for both. Match M_A activates C1 (its factor0 pattern) and does not activate C2, since L vertex2 is matched by factor2. Match M_B activates C2 and not C1, since L vertex0 is matched by factor2. Toggle C1 at M_A to obtain M_A' and toggle C2 at M_B to obtain M_B'. Both are legitimate actual perfect matchings, with nonzero U syndrome d, and their respective activation patterns are unchanged. They are each corrected by the corresponding cycle; neither is correctable using only the other cycle because that other cycle is inactive. Hence every independent subbank of the two-cycle bank (at most one cycle) loses at least one literal representative that the full dependent cocircuit quotient correctly identifies as target-recoursable. This is an actual strict conditional-activity example, not an abstract matrix only.

Full exact enumeration gives 49 L/R perfect matchings, two actual targets. Either singleton cycle bank admits three modified-zero representatives; the complete dependent pair admits four. Distinct actual lost representatives are M_B'=hex 0x24c48c (lost by C1 singleton) and M_A'=0x261312 (lost by C2 singleton) in the fixed material ID ordering. The strict enlargement is of reachability profiles, not a claim that a singleton bank cannot itself solve the original instance: it already includes both original exact targets.

## 5. Exact independent fixed replay

The companion replay predeclares a complete abstract small gain-bank check: all 7^4=2401 four-column ordered dictionaries of nonzero GF2^3 vectors, allowing repeats. It computes their actual span ranks, enumerates all rowspace words in that span, extracts all support-minimal words and verifies disjoint decomposition of every nonzero rowspace word with exact dual functional sum. For every active-set mask and every syndrome in the measured gain span, compare cocircuit predicate zero versus the exact linear span test. There are 271,712 such activation/syndrome checks and 8,071 extracted cocircuits across these small dictionaries. This is abstract algebra verification, not a generic enumeration-time proof.

For actual controls, enumerate all 56 proper U partitions of one ordinary analytic cube. Select a maximal physically disjoint four-cycle bank without imposing independent gains (zero gains skipped), obtain its complete small cocircuit bank, and check every actual PM by the exact predicate and a direct enumeration of all active toggle subsets. Use the explicit strict N=24 gadget above with the full dependent bank and both singleton subbanks. For all 56 cubes and the strict full bank, independently compare the signed determinant moment expansion for fixed test filter P(z)=1-wt(z), squared, against direct actual matching-monomial sums with fixed edge weights 1+ID mod3; each cocircuit factor expands into its literal inactive-product terms and parity characters. Every exact modified-zero profile is backfilled by Gaussian selection of active columns and checked on original physical rows.

Fixed replay totals:
- 2,401 complete abstract banks, 271,712 exact active/coset checks, 8,071 cocircuits;
- 59 actual bank checks (56 cubes plus three strict-bank variants), 651 actual L/R PM profiles, 108 modified-zero profiles (summed over bank tests);
- 1,411 explicitly verified active toggle patterns, 57 signed moment comparisons, 6,233 parity-character/forced-edge determinant terms.
The strict actual counts 49/2/4 and both singleton 49/2/3 are exact. The actual graph, cycle masks and U groups are fixed explicitly. The finite controls are not evidence that arbitrary graphs yield a small complete cocircuit bank or favorable residual after quotienting.

## 6. Limits

The constructive gain is to replace a fixed independent gain dictionary by the correct conditional active span without enumerating all activity subsets, provided the COMPLETE cocircuit bank is available and supports are sufficiently small for the moment backend. It generalizes the independent-activation formula and can retain two physically independent switches with the same gain whose availability differs among actual matchings. It is not a generic efficient cocircuit recognition/recognition theorem, does not guarantee a low-degree filter, and does not turn arbitrary dependent short-cycle banks into tractable instances. Weighted near reconstruction for nonzero profiles, high-girth realization of the strict dependent gadget, and universal solver/NP containment claims are expressly not asserted.
