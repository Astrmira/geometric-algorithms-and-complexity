# Exact one-sided finite-field semantic skeleton via row-pattern counts reduced to one local context

2026-12-28, Graph/B4/C4. Pure explicit quadratic Boolean support. Deterministic complement to rational PSD Gram and randomized product-weight sketch. Arbitrarily many fixed left-context conjunctions reduce to ONE such context with affine right constraints; exact inclusion-exclusion of indicator patterns then acquires finite-field rank skeleton without right signature enumeration or product weights. Conditional local COUNT backend; no generic rank guarantee.

## 1. All positive conjunctions of fixed contexts reduce to a single context plus affine equations

Let S={Q_l(a,b)=0 all l} for supplied explicit GF2 degree<=2 polynomials on actual disjoint coordinate shores. Use exact measured LEFT signature realization (local polynomial basis plus crossing linear maps) from the two-sided theorem, giving actual representative left contexts a_1,...,a_m whose repeated-row classes cover all left words. Set C(i,b)=1_S(a_i,b). Full Boolean acceptance matrix M repeats these m rows, hence has the same rank as C over any field. No right signature dimension or enumeration assumed.

Supply exact local COUNT backend Count(i,L) returning the number of actual right Boolean words satisfying all Q_l(a_i,b)=0 plus arbitrary additional affine right equations L. This is the identical measured backend of the one-sided rational Gram proof, not a product-weight or arbitrary many-copy count oracle. For ANY nonempty subset J of actual representative indices, choose i0∈J. Requiring simultaneously all contexts i∈J to be satisfied is exactly equivalent to context i0 plus all equations

  Q_l(a_i,b)+Q_l(a_i0,b)=0   (i∈J,l all).

Each difference is an AFFINE polynomial in the right variables because all pure right quadratic terms cancel, leaving only the left particular values and mixed-coefficient linear terms. Thus the number of right words satisfying a positive conjunction of any specified contexts plus right prefix pins is obtainable by ONE Count call with these actual affine differences. For J empty it is simply the number of solutions of the affine right pins, by Gaussian rank-nullity. The number of difference rows may grow polynomially in |J| and original equation count; no higher degree introduced.

Consequently any prescribed BINARY pattern of membership indicators C(i,b) for a finite list of t actual contexts can be counted exactly, under any prefix pins, via inclusion-exclusion. Let P be required ones and Z required zeros. Its cardinality is

  sum_{U subset Z} (-1)^|U| #b satisfying prefix and all contexts in P union U.

The identity expands product of complements of actual 0/1 indicators. Every term is a nonnegative integer count implemented as above. The signed sum exact integer equals the desired nonnegative cardinality despite intermediate cancellations. At most 2^t local COUNT calls (empty positive conjunction direct), no need for a general t-copy nonlinear support oracle.

## 2. Candidate skeleton discrepancy and exact rank expansion in any chosen field

Fix ANY field F for matrix rank (e.g. GF2,GF3; or Q). Boolean entries 0/1 embed distinctly. Maintain actual pivot row list A from the left representatives and actual right pivot words B, both size t, with W=C(A,B) nonsingular in F. Initially t=0. For each representative row i compute its candidate row-span coefficients

  c_i=C(i,B) W^(-1),

using actual support evaluations at current pivot words. For t=0 predict identically0. By construction its predicted row combination agrees with actual row on every pivot column B.

To test equality on ALL right words b, enumerate binary patterns (lambda,beta) in {0,1}^t ×{0,1}: lambda_j=C(A_j,b), beta=C(i,b). (If i already in A equality automatic; can skip.) For every pattern whose predicted field scalar c_i lambda differs from beta in F, compute its exact cardinality by section 1 on at most t+1 contexts. This includes predicted nonbinary field scalars: if c_i lambda not in {0,1}, BOTH actual beta values are mismatches. If all discrepant pattern counts zero, actual row equals its linear combination of pivot rows on all right assignments. If some has positive integer count, actual mismatch exists.

Find such an actual right word b by prefix self-reduction of this ONE fixed positive-count pattern: query either half, choose positive, eventually all right bits fixed. The actual residual C(i,b)-c_i C(A,b) is nonzero in F by the same prescribed pattern. This row i is not a pivot row and b not previous pivot column, because residual zero there. Appending actual row i and actual column b to A,B enlarges the nonsingular minor by the Schur complement determinant identity. Recompute coefficients and continue.

If EVERY representative row passes exact pattern tests, C=C(:,B)W^{-1}C(A,:) globally over F; attained rank exactly t and the corresponding actual M skeleton certified full by left row-class repetition. If a rank cap t is being tested and any mismatch occurs, the next actual nonsingular minor explicitly certifies rank>=t+1. Starting at t=0, positive row pattern detects first pivot; allzero rows gives rank0/support empty. This is exact DETERMINISTIC completeness, unlike random weighted-sketch stopping, and does not infer finite-field rank from a Gram matrix.

## 3. Complexity and scope

Given measured left representative count m and actual attained finite-field rank r, there are at most r successful expansions and one final pass (or one additional pivot beyond cap for rejection). For each candidate row at stage t, number of tested patterns <=2^{t+1}, each count by at most 2^{t+1} positive conjunction terms; combined <=2^{O(t)} local COUNT calls. A single pivot witness self-reduction needs <=|Y| more fixed-pattern counts, each <=2^{t+1} local calls. Total acquisition work m * 2^{O(r)} poly(original data size, right coordinate count, field arithmetic), times separately measured Count backend cost (affine systems of polynomial size), plus earlier left signature realization. At every stage actual minor and exact discrepancy checked; all count integers have O(n) bits, inclusion-exclusion intermediates at most exponential in t times such counts (bit size O(n+t)), exact field/integer arithmetic.

No right signature dimension, no product-weight local backend, no arbitrary multi-copy nonlinear oracle. The cost is exponential in attained rank r, whereas real Gram method polynomial in r under same local count backend; it is useful specifically when desired finite-field rank small or finite-characteristic Gram fails. Output skeleton supports the earlier semantic signature/tensor DP, with finite-field tensor counts still only residues unless CRT/another valid exact count criterion. No generic small r,m, local count feasibility, or arbitrary support representation assumed.

Strict earlier control left bit a, right b_0,...,b_m, Q_i=b_i+a b_0=0. Contexts a0,a1 each have two words, common intersection one, giving rational Gram det3 (singular over GF3) but actual semantic rank2 even over GF3 by nonshared identity pivot words. The conjunction of both contexts adds affine b_0=0 and thus yields exactly the shared allzero word; differences and inclusion-exclusion easily detect the two nonshared patterns, and actual finite-field rank expansion succeeds. This verifies why exact row-pattern tests can acquire a field skeleton even when Gram rank is unreliable. No native inventory claim.
