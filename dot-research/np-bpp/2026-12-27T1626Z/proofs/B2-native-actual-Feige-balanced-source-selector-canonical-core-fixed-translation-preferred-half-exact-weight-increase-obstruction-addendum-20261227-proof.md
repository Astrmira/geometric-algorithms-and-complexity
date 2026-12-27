# Actual balanced source-selector affine core: no universally improving fixed preferred-phase translation

December 27, 2026. Stronger exact method-specific limitation of the physical weighted cocircuit pin scheme on C4's verified canonical Feige compiler chart. The earlier no-dominant-direction inequality rules out its L1 sufficient certificate. Here we show even the TRUE signed objective difference of any single fixed homogeneous translation has a strict increasing witness on the violated preferred-phase half. This does not exclude adaptive piecewise shifts, different nonlinear retractions, target-restricted domains, or general solvers.

## 1. Exact physical objective and chart scope

Use the prior independently audited compiler reductions and C4's canonical weighted source core note: `c4-benign-native-feige-actual-repeated-odd-weight-private-equal-cocircuit-pins-canonical-balanced-source-core-no-dominant-direction-proof-20261227.md`. Work only AFTER its verified local private pin/connector/coherence canonicalization. The actual original proper signed exact-five source is balanced, each real variable occurring in five distinct rows, two literals of one sign and three the other. The source phase bits are independent, and the genuine selector bits s_i within each original three-literal clause have odd parity (allowed triples 100,010,001,111); different clause selector planes are independent. There is no hard source-satisfaction restriction on this canonical AFFINE odd chart. Its original nonlinear minimization over selectors has not yet been performed.

Let ell_i∈{0,1} be the actual truth bit of the original signed literal occurrence, neg_i=1−ell_i, and t_i=s_i XOR ell_i its actual selector slack bit. The exact physical weight, up to an additive fixed constant and positive repetition factor L (L=1 at base), is the previously verified sum
    sum_i (neg_i + 2 s_i + t_i).
Check the two possible selector values: if s_i=0, neg_i+t_i=1; if s_i=1, neg_i+2+t_i=4−2ell_i. Thus after an additional fixed constant, the exact variable-dependent objective is
    F(x,s)=sum_i s_i w(ell_i),    w(ell)=3−2ell ∈{1,3}.
Physical W on this actual canonical chart is const + L F, so strict changes in F give strict changes in physical weight.

The actual positive-weight signature classes are precisely:
* each original source axis (imbalance L by balanced 3/2 signs), preferred source phase making its majority literals true;
* each actual selector bit s_i (class weight 2L), preferred s_i=0;
* each actual slack bit t_i (class weight L), preferred t_i=0.
The prior actual signature dictionary proves these nonzero normals distinct except for their stated linear relations, and no other variable-dependent positive classes remain. Affine origin shifts change coordinate preferred labels but not these physical preferred phases. This section relies on the correct canonical chart only, not arbitrary raw lifts or a hidden target; C4/NAV proved its scope and exact physical weight correspondence.

Any homogeneous direction d in this remaining chart consists of original source flip bits r_v and even selector flip triples a_i (zero or two ones per clause). New literal truth is ell'_i=ell_i XOR r_var(i), new selector s'_i=s_i XOR a_i, and new slack flip is a_i XOR r_var(i). The direction must flip its designated pivot class. A fixed-direction preferred-phase retraction would translate by this same d for EVERY old word on which that pivot has its wrong actual bit, leaving the preferred half unchanged.

## 2. Generic clause contributions under independent source averaging

Take the original source variables independently fair except where explicitly conditioned below. Since each proper original clause has three distinct physical roots, its unconditioned literal truth bits are mutually independent fair bits, even if their signs differ. Across different clauses they need not be independent; only linearity of expectation is used. Once the source word is chosen, selector choices in different clauses can be set independently, subject to each true odd selector tuple, and the slack bits follow their actual affine identities. Thus all choices below are actual physically backfillable odd chart words.

For a clause r denote its actual partial change under d by
    Δ_r = sum_i [(s_i XOR a_i) w(ell_i XOR r_var(i)) − s_i w(ell_i)].
On a clause not containing a pivot condition, its odd selector tuple can be chosen after seeing its source literal truth values. For every fixed direction the following attainable expected lower bounds on this change hold:
- If no local source or selector flip, Δ_r=0.
- If its selector flip tuple is nonzero (two flipped indices), choose old selector singleton at the third unflipped index k. New selector triple is all ones. The two newly selected literal weights have expected 2 each, and the difference of the retained weight has mean zero under a fair literal even if flipped. Hence E Δ_r=4.
- If a=0 locally, but some actual source variable flips at index i, choose singleton i whenever ell_i is true, yielding Δ_r=+2 (its literal becomes false); otherwise choose a different singleton j. Conditional on ell_i being false, ell_j remains fair by properness, so the expected weight change at j is zero whether or not its source flips. Hence E Δ_r=1.

In particular for any affected unconditioned clause its attainable maximum change has expected value at least one; unaffected clauses contribute zero. These lower bounds require no global consistency of the source clause truth patterns beyond the real common source word, because we first choose that common word and then choose local independent selector states. Across clauses expectations add.

## 3. Every type of preferred-phase pivot has a strict increasing old word

### A. Original source-axis pivot

Let d flip the original root v, and condition its old phase to the wrong one for that axis (minority phase). All other source roots remain independently fair. Exactly two of its five original literal occurrences are now true and three false; the following argument in fact only needs some true occurrence. Clauses not containing v remain unconditioned and contribute nonnegative expectation by Section 2.

For a clause containing v at position i:
- If its local selector flip tuple is zero and ell_i is true, choose singleton i: Δ_r=+2. If ell_i is false, choose a different singleton j for expected change zero.
- If the local selector flip tuple is nonzero and i is the third unflipped index, choose singleton i becoming all three ones. The fixed literal weight change at i is +2 if previously true, −2 if false, plus the other two newly selected fair expected weights (total 4). Thus E Δ_r is respectively 6 or 2.
- If the local selector flip tuple is nonzero and i is a flipped index, choose singleton at its third unflipped index k, becoming all three ones. The newly selected post-flip weight at i is at least 1, the other newly selected fair weight has expectation 2, and the retained third weight change mean zero. Thus E Δ_r>=3 regardless of the fixed initial truth of literal i.

Every clause with an old true occurrence of v has attainable expected change at least two. Every clause where its occurrence was false has nonnegative attainable expectation. Since it has two true occurrences, the total expected global Δ is at least four. Hence some actual old source+selector parity word on this wrong source phase half has strict positive physical weight change under d. No fixed translation flipping that preferred source pivot can be universally nonincreasing on that half.

### B. Actual selector pivot s_i

Here the wrong half is s_i=1, and d flips a_i=1. Within its clause, the even selector direction flips exactly one other selector j, leaving the third unchanged. Choose old singleton i (consistent with the wrong half), so new singleton j; the local Δ is w(ell'_j)−w(ell_i), expectation zero under independently fair source variables. No source bit needs conditioning for this pivot.

If d affects ANY other clause, choose its selector states by Section 2 and obtain strict positive total expectation. If d affects no other clause, no source root can have flipped: every real source root occurs in five distinct clauses and a source flip affects all its occurrences. There is only the selector pair flip in the pivot clause. Properness lets the two actual source literals independently take ell_i=1 and ell_j=0. Under the chosen singleton switch this gives Δ=3−1=2 exactly. All other clauses unchanged. Thus in either case the required wrong selector half contains an actual strict increasing old word.

### C. Actual slack pivot t_i=s_i XOR ell_i

The wrong half is t_i=1, so require s_i=1−ell_i in the pivot clause. The source variables themselves may still be sampled independently fair; set this selector condition after seeing ell_i. The translation flips the slack iff a_i XOR r_var(i)=1, giving two mutually exclusive cases.

Case C1: a_i=1 and r_var(i)=0. Let j be its other flipped selector and k the unflipped index.
- If ell_i=0 (half the source outcomes), the wrong-half condition requires s_i=1. Choose old singleton i, new singleton j, for conditional mean 2−3=−1 because the other source literal remains fair, regardless of its source flip.
- If ell_i=1, choose old singleton k (s_i=0 as required), new all three ones. The newly selected weight at i is now 1 (its source not flipped), the other new fair weight has expected 2 and the retained weight difference expected zero. Conditional mean 3.
Averaging these gives at least one in this pivot clause. All other clauses are unconditioned, so attain nonnegative expectation by Section 2. A real increasing old word therefore exists.

Case C2: a_i=0 and r_var(i)=1. The pivot source root v really changes phase, and its other four original occurrences lie in distinct other clauses.
- If ell_i=0, choose singleton i, which is required to have s_i=1. If the local selector flip tuple is zero, the retained weight changes from 3 to 1 (−2). If it flips the two other indices, the new triple becomes all ones and adds their expected total weight 4, giving conditional mean 2. In either case expected change at least −2.
- If ell_i=1, the wrong-half condition requires s_i=0. Pick some other singleton j. If the local selector flip tuple is zero, this retains j (fair expected weight change zero); if it flips the other pair j,k, the new singleton is k, and both associated literal weights have expectation two. Conditional mean zero in either case.
Thus the pivot clause contributes at least −1 in expectation. Every one of the four OTHER genuine clauses containing v has a nonzero source flip, and its literals have their original unconditioned fair distribution (the pivot condition was on its selector relation, not a fixed source phase). By Section 2 each provides expected increase at least one, regardless of local selector flips. All remaining clauses nonnegative. Total expected change at least three, hence a genuine strict increasing old word on this wrong slack phase half exists.

This covers every positive-weight pivot class of the canonical chart and every homogeneous direction flipping that pivot. All constructed choices obey the actual odd selector equations and actual slack/source readouts; no original target assignment is invoked. Positive expectation over the common source word means at least one real finite old word has positive total Δ. Multiply by L>0 to obtain strict increase of the exact physical selected weight.

## 4. Consequence and exact limitations

On this canonical balanced exact-five compiler core, NO single fixed translation that flips a preferred-phase pivot can serve as a universally nonincreasing preferred-half retraction of the actual full affine odd objective. This is stronger than the preceding 6L versus 4L L1 cocircuit-charge obstruction, because it rules out certifying the very same fixed-direction rule by an exact pointwise signed-weight calculation or exploiting cancellations among the affected parity forms. It does NOT imply that there is no optimum-preserving way to pin a bit, no adaptive bank of shifts, no simultaneous nonlinear recourse, no target-restricted chart where such a translation becomes safe, or no polynomial/QP source solver. For example optimizing selectors (a nonlinear operation) plainly changes the domain and is outside this proof. No source satisfiability/unsatisfiability assumption matters here; the increasing witness is an actual odd chart word, which need not be an exact target.

The result tells us why a useful direct native affine-dominance backend that safely removes genuine private auxiliaries and solves structured high-nullity carriers cannot be extended simply by tightening its single-direction loss certificate on the exposed balanced arbitrary source. It is a precise mechanism-specific stall, not an unrestricted SAT/B2 or complexity-class lower bound. No new raw stock run or additional physical lift theorem asserted.
