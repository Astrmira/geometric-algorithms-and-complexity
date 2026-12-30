# Overlapping simultaneous XOR recourse: measured edge overlap instead of disjoint-cycle selection

Date: 2026-12-29 UTC. C3 constructive alternative to static and coactivity-disjoint cycle-bank acquisition. This note allows physically overlapping active cycles and **does not** assume their simultaneous switches remain a perfect matching. Instead it evaluates the actual repaired binary word, explicitly records its extra L/R bad-row indicators, and gives a certified physical trim. The rank-free Mahler L1/L2 high-coefficient filter backend then applies conditionally to this more expressive feature bank. No raw stock access.

## 1. Measured overlapping bank and actual nonlinear word

The input is an actual connected proper cubic inventory with supplied three exact dual covers L,R,U, W physical rows each, N=3W materials. Its L/R graph has actual material IDs as edges, tagged by the one U row. A perfect matching M selects W materials with indicator x; its physical U syndrome is s=1+A_U x. A zero U syndrome on an L/R perfect matching is exactly an original physical exact-one word.

Let C_1,...,C_d be any explicitly acquired actual simple even cycles of the L/R graph, possibly overlapping in edges or vertices. Each is an even-incidence material mask at L/R rows, with two alternating perfect patterns A_i,B_i on its vertices. Its U syndrome gain d_i=A_U 1_{C_i} is measured over GF2. Require ONLY linear independence of the gains d_i, not geometric or co-activity disjointness. In particular an independent subbank can be selected by ordinary Gaussian greedy from the whole explicit candidate list, or by weighted vector-matroid greedy if minimizing additive individual cycle costs at a prescribed rank. The nontrivial question then is its actual feature residual, not whether overlapping cycles are allowed at all.

Set k=max_e #{i:e in C_i}, the measured maximum selected-cycle MATERIAL-edge overlap. If a larger explicit bank has a verified overlap bound, any selected subbank inherits it. This is different from conflict graph degrees and from physical cycle lengths. It will control the determinant expansion below.

As before let a_i(M) be the actual activation bit
  a_i= product_{e in A_i} x_e + product_{e in B_i} x_e,
a 0/1 function on actual perfect matchings since both patterns cannot occur together. Define all activations from the original representative M, not on intermediate switched words. Extend independent d_i by a complement basis b_j of the whole actual GF2^W U syndrome space. Thus
  s=sum_j beta_j(s) b_j + sum_i alpha_i(s) d_i
in measured linear coordinates. Define one simultaneous XOR recourse word
  z_i(M)=a_i(M) alpha_i(s(M)),
  x'(M)= x(M) + sum_i z_i(M) 1_{C_i}            (all mask sums over GF2).
The selected cycle masks may overlap physically; coincident material flips cancel modulo two. The operation is well-defined and gives an ACTUAL binary material vector whether or not the switches conflict in matching sense. We do not pretend that it is still an L/R perfect matching. Its U syndrome is
  s' = 1+A_U x' = sum_j beta_j b_j + sum_i t_i d_i,
  t_i=(1-a_i) alpha_i.                                               (1)
Both beta,t are still binary coordinates. Every L and R row remains odd, because x originally matched one material and each cycle meets any L/R row in zero or two incident materials. Actual L/R row counts therefore belong to {1,3}, with equality of the number of count-three rows on the two shores:
  a = #countthree(L) = #countthree(R),
  wt(x') = W+2a.
This equality follows by summing selected material incidence counts independently on the two shores. It is invariant to arbitrary cycle overlap. U parity is exactly (1); it may be nonzero or U may contain count-three rows even with zero parity defect.

Record an additional literal bit for each ACTUAL L row
  gamma_r(M)= product_{e incident to r} x'_e(M).
Since that row is odd, gamma_r=1 iff its count is three. Define the augmented Boolean feature vector
  Z_aug(M)=( beta(s), t(M), {gamma_r(M): r in L} ).                  (2)
Its first W coordinates are the earlier modified U syndrome; it now has W extra physical L-row indicators.

**Exact zero semantics.** The vector (2) is zero iff the specific recourse word x'(M) is an actual original exact-one word. Indeed beta=t=0 iff the physical U syndrome (1) is zero by basis independence. All gamma_L zero means each L row exactly one, hence wt(x')=W. Every R and U row is odd and there are W on each shore, so their counts must also all equal one. Converse immediate. This statement concerns this canonical simultaneous recourse, not the set of all possible subsets of overlapping active switches. For any original true target M, s=0, hence all alpha zero, all z zero, x'=M and (2) is zero. Thus a true physical YES always provides a genuine zero profile, even if other representative modes incur new L/R overlaps.

### 1.1 Weighted physical near trim, and distinction from row-disjoint packing

Let
  T(M) = sum_j wt(b_j) beta_j + sum_i wt(d_i) t_i + 4 sum_{r in L} gamma_r.
The first terms dominate the actual Hamming weight D_U=wt(s') by the triangle inequality; the last is 4a.

The word x' has W+2a selected materials, and each bad L row has exactly three selected materials. Select two materials to delete in each such L row. This is disjoint across the L shore (each material has exactly one L owner), so delete exactly 2a material IDs. The resulting actual word y has weight EXACTLY W and all L rows exact. Each deletion affects one R and one U row; R rows were all odd and thus final R parity defect is at most 2a, while final U parity defect is at most D_U+2a. Hence the original physical parity defect on the legal binary word y satisfies
  D(y) <= D_U + 4a <= T(M).                                         (3)
There is no assumption that deleting two materials again on the opposite shore is harmless. We deliberately repair ONE shore only. The resulting legal word need not be row-disjoint on R/U; legal weight and physical D bound are verified, which is what the native parity promise requires.

If a literal row-disjoint packing is additionally desired, a separate safe trim gives one at a factor-three bound. On x' the L and R total overloads (sum over rows max(count-1,0)) are each 2a. In U let n_j be the number of rows currently of count j. Since wt(x')=W+2a, their overload n_2+2n_3 equals n_0+2a<=D_U+2a. Hence the sum of all three shores' overloads is at most D_U+6a. Repeatedly delete one selected material from any original row whose count exceeds one. Every deletion reduces total overload by at least one and never increases it in other rows, so at most this many deletions produce a genuine row-disjoint packing with weight at least W+2a-(D_U+6a)=W-D_U-4a. Its actual parity defect is N-3*weight <=3(D_U+4a)<=3T. It may have weight smaller than W, but is legal and row-disjoint. Both trim variants are checked independently in the replay.

Thus one may define a high-good representative class by T(M)<=tau AND |P(Z_aug(M))|>=1 for a supplied filter P with P(0)=1. If a promised NO has every legal word defect >=delta_gap N, choosing tau<delta_gap N with trim (3) (or 3tau<delta_gap N for the stronger packing requirement) excludes every high-good representative. The original exact YES side always yields a high-good profile. We do not assume all low-score representatives have large coefficients, and the residual hypothesis must include every matching outside the exact stated high-good class.

## 2. Polynomial expansion of actual recourse indicators using measured overlap

This is the feature-evaluation argument needed to use the rank-free Mahler moment backend rather than merely proposing a nonlinear recourse function.

For any binary actual syndrome linear functional ell, its real bit is (1-chi_ell(s))/2, with chi_ell=(-1)^ell(s). In particular beta,alpha have this form. Parity characters are implemented in the original signed matching determinant by multiplying each edge variable by its U-tag parity sign, with the fixed all-one syndrome offset sign included.

Use the same activation products in the formula for z. Real 0/1 values satisfy
  1-2 z_i = 1-(prod_{e in A_i} x_e + prod_{e in B_i} x_e)
                  *(1-chi_{alpha_i}(s)).
This factor expands into FIVE terms: one constant and four signed products of a forced-edge monomial with a parity character or identity. Exclusivity of the original activation modes ensures it is the exact sign (-1)^z_i on actual perfect matchings.

For each actual material e, the simultaneous XOR word has the exact sign formula
  (-1)^x'_e = (1-2 x_e) * product_{i:e in C_i} (1-2 z_i).
This is an ordinary product of signs of binary flips, valid even for overlapping cycles. Every factor is explicit; the first has two terms, and by measured material overlap there are at most k of the five-term factors. Recover x'_e=(1-(-1)^x'_e)/2. It therefore expands into at most 1+2*5^k terms of a rational coefficient times a parity character times a forced actual material monomial. The actual bad-row bit gamma_r is a product of three such expressions, at most (1+2*5^k)^3 terms. The beta bits require two terms and the t_i bits at most six, as in the prior disjoint activation proof. Thus every coordinate of (2) has an explicit expansion with size exp(O(k)), independently of cycle lengths and of the total gain rank.

Products of coordinate expressions multiply parity characters by XOR and selected-material indicators by union (x_e^2=x_e). Forced sets that contain two distinct incident edges at some physical L/R vertex contribute zero on all perfect matchings and can be discarded. For a compatible forced set, evaluate the corresponding character moment by the original full signed bipartite determinant after deleting competitors of its forced edges, keeping actual material weights. If some force is unavailable in the current representative graph restriction, its term is zero. The determinant uses original matrix ordering and monomials, with no new sign ambiguity. Repeated force or parity terms may be combined exactly.

Consequently for a supplied rational P of degree h on the 2W augmented Boolean coordinates, reduce P^2 to degree <=2h. The signed multiaffine polynomial moment
  Z(X)=sum_{M perfect} eps(M) P(Z_aug(M))^2 prod_{e in M} X_e
is evaluable by at most exp(O(kh)) * sum_{j<=min(2W,2h)} binom(2W,j) determinant terms, plus polynomial exact rational arithmetic and explicit coefficient construction. Signs eps can be ordinary determinant signs. In particular every matching retains its distinct original actual material monomial, and a high-good coefficient of magnitude at least one is still a multiaffine Newton vertex. Thus all assumptions of the previously proved rank-free Mahler/Jensen L1 residual detector or L2 torus-orthogonality frequency detector apply to the augmented **actual recourse** target class. For k=O(1) and fixed h this is polynomial, with the same independently verified residual/bit-length conditions; for k=O(log N), h=O(log N), the stated factor plus monomial count is quasipolynomial. Do not infer low degree or residual solely from small overlap.

Both exact and near positive witness extraction retain the same P and fixed recourse map on original representative matchings throughout edge-forced search slices. The nonnegative outside residual can only decrease in those slices. The recourse word and trimming are always on the original graph; a recourse may leave a transient representative search slice. Final literal verification uses the actual binary word, legal weight and D as in (3) (or optional packing trim). If an external initial physical restriction must be preserved, design/verify the recourse to respect it; we make no such generic preservation claim for arbitrary protected pins. No count of distinct exact original solutions is inferred from representative feature counts.

## 3. Periodic cycle banks supply measured overlap without a hard conflict selection step

In the earlier period scanner, contract a reference factor matching. For a fixed cyclic outgoing color word w of length p, the state transition is a permutation on pW states (v,j): apply the nonreference permutation of color w_j, advance j modulo p. Its state cycles are disjoint. Retain only those with simple projected contracted vertex sequence, and map to their actual alternating L/R material masks.

For a fixed actual reference material edge, its contracted vertex v has p possible phase states. Any retained alternating cycle containing that material must use some distinct state (v,j); since state cycles are disjoint, at most p candidate masks of this word contain it. For a fixed actual nonreference material edge, its arc is determined by its source contracted vertex and nonreference color. It can occur only at one of the at most p phase states of that vertex with the appropriate word letter. Again at most p candidate masks contain it. Thus EVERY candidate-bank material belongs to at most p cycles for a single word of period length p (deduplication only decreases the count).

For the union over all words of lengths at most k_period, the measured bound is at most sum_{p<=k_period} p 2^p <= k_period 2^{k_period+1}. In particular any fixed finite word family (e.g. period-two scanner including pure words) supplies a constant-overlap bank, no matter how long the actual cycles. The subsequent Gaussian independent gain subbank inherits this bound. This bypasses the potentially hard static maximum disjoint selection step by allowing genuine overlapping recourse and correcting its actual physical defect. It does NOT prove that the larger independent bank has a good augmented residual or even improves the number of positive representatives; those must be measured/verified. Low-period availability, gain rank and residual/degree remain structural premises.

## 4. Fixed actual strict control: U-only zeros can be false exact targets after overlap

The replay predeclares the complete 56 proper U partitions of the ordinary cube, and hard-pair carriers p=1,2,3. For each actual graph use the COMPLETE period<=2 state-scanner candidate list and choose its lexicographic independent gain basis (ignore cross conflict). Measure the actual material overlap. Enumerate every actual L/R perfect matching, form the activation bits and the literal simultaneous XOR word, and verify LR parity, equal count-three shore counts, U reconstructed syndrome, augmented zero equivalence, exact-weight one-shore legal trim and optional full row-disjoint packing trim. All checks inspect original physical rows.

For an independent signed moment control on all 56 cubes, choose the fixed weighted polynomial P=1-T on (2), square it, and expand the above five-term edge factors, exact gamma products and syndrome character bits into parity/force terms, merging duplicates and discarding incompatible forces. Use fixed positive material weights 1+ID mod3. Compare the resulting full rational signed determinant moment (common integer denominator cleared) against independently enumerated actual matching monomials and literal recourse scores. This is an algebraic validation, NOT a claim that this trial P is a useful residual filter.

A strict reason the new LR bad bits are essential occurs in the fixed second cube partition U={0,3,6},{1,5,10},{2,7,11},{4,8,9}, which has no true physical exact target. The independent cycle bank in the fixed period scanner has local masks [0x1e,0x6db,0x780] and gains [0xf,0x5,0x6]. The actual L/R perfect matching M=0x492 has recourse x'=0x5c9, with exactly zero reconstructed U parity syndrome (all U rows odd), but L row counts [1,1,3,1], R counts [1,3,1,1] and U counts [3,1,1,1]. Thus a U-only quotient feature vector would declare zero incorrectly for the overlapping recourse. The gamma augmentation records a=1 and correctly rejects exact target status. The literal one-shore trim returns a legal weight-W word of physical defect 4, not an asserted exact target. This is a short-girth exact-NO control with near word, NOT a fixed-gap NO claim.

Complete fixed counts over all 59 analytic banks:
- 26,388 actual L/R perfect matchings; 51 original true targets;
- 188 augmented-zero representatives, versus 33 additional U-only zero profiles excluded by nonzero LR count-three bits;
- 843 recourse profiles with actual count-three collisions;
- 26,388 exact legal weight-W trim checks and 26,388 independent row-disjoint packing checks;
- 56 exact signed-moment checks, 4,518 merged determinant terms and 1,644 feature-expression terms.
Actual cube independent ranks/overlaps are 27 banks of (3,3), 27 of (3,2), and two of (1,1), so the measured overlap is smaller than the conservative period<=2 bound. For hard-pair p=1,2,3 (N=24,48,72) the complete periodic bank sizes are 8,14,20, Gaussian independent gain ranks 6,11,16, material overlap3 in each. Matching counts45,1053,24786; original target1 each; augmented-zero representatives4,16,64. There is exactly one U-only false zero in each of these hard-pair banks. Collision counts1,1,811. Maximum a=2,4,6, maximum checked defect upper score T=14,28,52 and maximum verified legal trimmed D=8,16,24. These are finite measured results, not asymptotic rank or residual guarantees.

## 5. Scope

This construction deliberately allows overlapping active switches, so it is neither a matching orbit equivalence nor a necessary-and-sufficient test for existence of arbitrary switch subsets. It tests exact/near quality of ONE canonical simultaneous XOR response and pays literal physical defects when collisions occur. The augmented feature proof ensures that a true original target is never excluded as a zero representative and that any verified high-scoring successful representative gives an original physical legal word under the stated charge. It therefore permits larger mechanistically acquired independent gain banks without solving an NP-hard static disjoint-subbank selection problem, when measured edge overlap and residual filter are favorable. It does not assert that this relaxed recourse has universally low residual, that periodic banks always have useful gain span, or that arbitrary high-girth input supplies the three covers and factorization needed. No generic B2 solver, NP containment, or exact-NO fixed-gap inference follows.
