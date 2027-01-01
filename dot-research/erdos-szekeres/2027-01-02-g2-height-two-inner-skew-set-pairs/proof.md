# Skew exterior set pairs close the entire coefficient profile for height two with inner isolates

**Status: proved.** The previous two-compatible-sheet mass theorem with inner isolated labels had a genuine no-spare difficulty at exact composition coefficients. This supplement eliminates it by a different mechanism: the *oriented* rank-word comparison yields skew Bollobás set pairs, for which an exterior-algebra dimension bound controls every fixed composition, including the formerly missing top degree. No physical edge coloring or choice of a common guillotine between sheets is required.

## 1. Statement

Fix anchors a=(0,0), b=(1,0), actual distinct-x GP interior labels above ab, and original-x order i<j. Let M be the strict middle poset defined by r_i=x_i/y_i<r_j and s_i=(1−x_i)/y_i>s_j. Suppose M has height at most two. Its nonisolated sources S (at least one outgoing M) and sinks T (at least one incoming M) are disjoint antichains. Let I be all isolated labels. The bipartite M relation may be arbitrary and disconnected. Suppose every p in I is coordinatewise strictly inner to every core label, i.e. r_p>r_q and s_p>s_q for all q in S∪T.

Let A_i,B_i be any nonnegative integer budgets dominating the actual full anchored ranks alpha_i=H_ai−2 and beta_i=H_ib−2. In particular every feasible pinned G2 potential table satisfies this assumption. Then, for every nonnegative integer a,b,
  sum_i binom(a+b−A_i−B_i, a−A_i) <= binom(a+b,a),       (1)
where a term is zero if A_i>a or B_i>b. Equivalently,
  (1−sum_i X^(A_i) Y^(B_i))/(1−X−Y)
has every coefficient nonnegative. Thus there are actual ordinary prefix-free binary words for all old labels having exactly A_i H bits and B_i V bits; in particular the undelayed uniform bound n<=binom(a+b,a) holds when all A_i<=a,B_i<=b. The weighted G2 price bound follows with t_i=A_i+B_i−1 as before, but (1) is strictly stronger.

This theorem does not require the remaining connector inequalities B_i+A_j>=H_ij; the anchored bounds and height-two inner geometry suffice. It is not an assertion for arbitrary height-two graphs with outer isolated points, or arbitrary height.

## 2. Actual two-phase words and oriented comparison

Use projective views A=(y/x,(1−x)/x) and B=(y/(1−x),x/(1−x)). For each actual label the four sign-restricted cup ranks in these views satisfy
  alpha_i = A^-_i + A^+_i, beta_i = B^-_i + B^+_i,
where minus is an incoming negative cup and plus an outgoing positive cup. The two-phase coupled scans from the earlier compatible-product proof produce words W1_i,W2_i:
* Phase 1, descending all positive B slopes, update Y=B^+ by outgoing cup recurrence; for the compatible L pairs also update X=A^- by incoming negative cup recurrence (ascending negative A dependency order agrees with this scan).
* Phase 2, descending all positive A slopes, update X=A^+ by outgoing cup recurrence; for the compatible R pairs also update Y=B^- by incoming negative cup recurrence.
Every unit X increment emits H, every unit Y increment V. Every actual M pair has positive slope in both views, and contributes only the positive cup coordinate in each scan. At an incident vertex each M slope precedes every compatible positive event there, by the pole relation m_B=−m_A/(v−u m_A).

Thus total H count of W1_i plus W2_i is alpha_i, and total V count is beta_i. For every compatible pair i<j, in its own phase the actual post-event vertices satisfy
  X_i<X_j, Y_i>Y_j.                                    (2)
These strict inequalities hold in original-x order; if the pair is L its separating phase is 1, if R phase 2. They are the same event comparisons used throughout the earlier two-sheet proofs.

Every source S has a first V in W1: its outgoing M events precede all compatible events, and the first such event raises the outgoing positive B rank by at least one with X still zero. Every sink T has a first H in W2 by the symmetric positive A scan. Since M has height at most two, a source has no incoming M and a sink no outgoing M; no label requires both heads in this argument. We do not need any statement about the exact order of later bits.

Strip these mandatory heads: remove the first V from each S's W1, and the first H from each T's W2. Leave every other word unchanged, including all I words. Denote the stripped words by Wtilde. The stripped totals are (alpha_i,beta_i−1) for S, (alpha_i−1,beta_i) for T, and (alpha_i,beta_i) for I.

We claim that for every ordered pair i<j, except possibly S-before-T pairs, the stripped words still have an oriented incomparable pair of prefix vertices (2) in one phase. Check all cases:

* S/S and T/T have no M pairs internally; if their separating phase is the stripped one, both labels lose the same first unit of the same coordinate, preserving both strict comparisons. Otherwise nothing changes. All compatible events at these labels are after their respective mandatory heads, so these are actual prefixes after stripping.
* I/I has no changes.
* For S/I and T/I, use the inner geometry, not merely isolation. Along an R edge in original increasing x order, both r,s increase; along L they decrease. Thus a compatible pair between I and core is either R (core earlier than I) or L (I earlier than core). In the R case (phase 2), stripping a T core removes one X from the earlier label, strengthening X_i<X_j; an S core is unchanged in this phase. In the L case (phase 1), stripping an S core removes one Y from the later label, strengthening Y_i>Y_j; a T core is unchanged in this phase.
* If i belongs to T and j to S, the pair cannot be M, as every M points from S to T in original order. If L (phase 1), strip one Y from later S, strengthening (2); if R (phase 2), strip one X from earlier T, strengthening (2).

This establishes the claim. We deliberately do not assert preservation for all S-before-T pairs.

## 3. Turn comparisons into skew set pairs

A simple binary-word fact upgrades (2) to an actual directed bit-position conflict. Suppose two finite binary words have prefixes of lengths l_i,l_j (these lengths need not agree) whose H/V counts satisfy X_i<X_j,Y_i>Y_j. Then some position q within both prefixes is V in the earlier word i and H in the later word j. Otherwise every H of the later prefix within the shared positions would also be H in the earlier, and every V of the earlier would also be V in the later. If l_i>=l_j this forces X_i>=X_j; if l_i<=l_j it forces Y_j>=Y_i. Either contradicts the strict event inequalities. In particular arbitrary prefix steps and variable depths cause no difficulty.

Use as a ground set all phase-tagged bit positions (1,q),(2,q) that occur in the stripped words, and one independent new symbol z. Let calA_i be the set of positions occupied by H in i's stripped words, calB_i the V positions. For a source add z to calB_i (restore its stripped V as an independent tag), for a sink add z to calA_i (restore its H). Do not add z for I. Each calA_i and calB_i is disjoint, with sizes exactly alpha_i,beta_i. For every i<j the bit-position fact and section 2 show
  calB_i intersection calA_j is nonempty,             (3)
except possibly when i is S and j is T. But in that case z itself belongs to calB_i and calA_j. So (3) holds for **every** pair in the actual original order. This includes compatible and M cross pairs. The construction therefore gives a single skew family of finite set pairs with exact rank cardinalities. This is stronger than merely disjoint prefix rectangles: the direction of the conflict is essential. No assumption that a pairwise-disjoint family in three axes is guillotine-separable is made.

## 4. Exterior dimension theorem, and heterogeneous padding

For completeness here is the standard skew Bollobás set-pair exterior-algebra argument. Suppose finite pairs (U_i,V_i) satisfy U_i∩V_i=empty, |U_i|=a, |V_i|=b, and V_i∩U_j nonempty whenever i<j. Assign a vector v_x in R^(a+b) to each ground-set symbol x so that every a+b distinct vectors are linearly independent; e.g. distinct real moment-curve parameters give a Vandermonde determinant. Let u_i=exterior product of v_x for x∈U_i in any fixed order, and w_i the corresponding b-vector of V_i. For i<j, u_j∧w_i=0 due a repeated vector, while u_i∧w_i≠0 by disjointness and independence. If some nontrivial linear combination of the u_i vanished, wedge with w_i for the **smallest** index of a nonzero coefficient; all later terms vanish, all earlier coefficients are zero, and the diagonal is nonzero. Contradiction. Thus the u_i are linearly independent in exterior power a of dimension binom(a+b,a), proving the uniform bound. Zero sizes also obey the statement (the directed intersection then allows at most one pair, or use the scalar exterior power).

Now pad every actual set pair (calA_i,calB_i) with private fresh symbols to have cardinalities exactly A_i,B_i. All padding alphabet symbols are chosen outside the original ground and each other, so internal disjointness and (3) persist. Fix target a,b and discard labels exceeding either target. For each remaining label i choose another private dummy set D_i, disjoint from all earlier symbols, of size a+b−A_i−B_i. For **every** subset E⊂D_i of size a−A_i create one copy
  U_(i,E)=calA_i∪E,
  V_(i,E)=calB_i∪(D_i\E).
(Here calA_i/calB_i include their padding.) These have exact uniform cardinalities a,b and are internally disjoint. Order copies groupwise by old original i, with arbitrary order inside a group. Cross-group (3) persists. For two distinct E,F in one group their equal size ensures F\E is nonempty, yielding V_(i,E)∩U_(i,F) nonempty in either ordering. Thus the copied family satisfies the uniform skew theorem, and counting its copies proves (1). This is purely formal set-pair padding, not a physical clone approximation or a hidden alteration of the geometric rank constraints.

Finally the coefficient bound implies an actual ordinary prefix code with the desired counts. Process total word length in increasing order. At composition (a,b), there are binom(a+b,a) total words; each already chosen shorter prefix of composition (A_i,B_i) excludes exactly binom(a+b−A_i−B_i,a−A_i) of them, and these excluded cones are mutually disjoint. Equation (1), including the unit terms of labels with exact composition (a,b), leaves enough unoccupied words for all current labels. Choose distinct free words for them. Other same-length compositions cannot interfere, and no current or future word is a prefix of an older word. This constructs a full code with exact budgets.

## 5. Scope and further sufficient certificate

The inner assumption was used solely to ensure the directed conflicts for core/isolated pairs after stripping their heads. More generally the same theorem holds whenever every such ordered pair retains at least one shared V_i/H_j bit position in its actual stripped words, even if some isolated labels are outer. This direct finite certificate can be checked without potential optimization. Source-sink conflicts still use the common tag exactly as above.

One may also allow isolated labels to receive the tag if their budgets have the appropriate spare coordinate: if the only missing directed conflicts involving p are S-before-p, append z to calA_p (one extra H); if the only missing ones are p-before-T, append z to calB_p (one extra V). All unchanged directed conflicts persist. If both missing types occur for one label, the single-tag argument does not apply; nor if a missing conflict has the opposite original orientation. Every added tag must fit the stated A/B budget and cannot belong to both sets of the same label. This is only a sufficient certificate for those more general stocks.

The complete inner-isolate theorem has no such spare requirement; the tag is absent from every I. It therefore genuinely removes the previously localized undelayed composition gap, including actual no-spare inner examples and uniform no-spare examples. The known exterior set-pair dimension argument is a classical external tool; the new contribution here is the directed geometric rank-word/tag realization and its application to the full heterogeneous composition profile.

## Native exact replay
`python3 verify.py` exited 0 on 626 actual height-two GP stocks (416 all-inner, including empty isolate cases; up to seven isolates and 776 isolated occurrences), checking exact rank cardinalities for 3,254 labels and every directed set-pair conflict. All inner cases satisfied unmodified tagged construction. A further two outer stocks had no missing conflicts and 138 outer potential tables were repaired by the single spare tag certificate; 486 tables lacking that certificate were intentionally skipped and are not asserted impossible. For 1,392 certified potential tables the replay checked 72,057 exact composition inequalities and constructed 1,392 literal prefix codes containing 7,239 words, independently validating actual prefix-freeness. It also built 38,920 actual dummy set-pair copies and checked 236,651 directed conflicts in small target compositions. The uniform no-spare example with a=b=3, projective rs=(41,82),(149,164),(119,129),(124,130),(126,131),(165,167),(187,181),(114,106),(73,33), and isolated p=(126,131), was checked directly, including a literal uniform code. The recorded stats are in results.json.
