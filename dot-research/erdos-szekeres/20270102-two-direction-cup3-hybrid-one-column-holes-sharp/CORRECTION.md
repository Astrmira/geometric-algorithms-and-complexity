# Clarification to the paired complete-column conflict: a witness already on the upper cap is a direct contradiction

This small but important clarification repairs a source-avoidance overstatement in the prior applications without weakening their conclusions. The parent independently identified the correction during audit. The original notes are preserved; read the pair lemma's conclusion with the following strengthened witness rule.

## Elementary rule

Let C be a strict x-increasing cap from a to z. Every x-ordered subsequence of C is a cap: each chord slope in a subsequence is a positive-x weighted average of the successive original edge slopes in that interval, and every original slope in an earlier interval strictly exceeds every original slope in a later one. In particular for any internal vertex w of C, the triple a,w,z is a strict cap.

Consequently, if another argument establishes an actual strict cup a,w,z with the same x-extremes, there are exactly two possibilities:

* w already belongs to C: this is an immediate contradiction (the same strict triangle cannot be both cap and cup).
* w does not belong to C: adding its true lower cup to the upper cap produces a convex subset containing every vertex of C and w, since the strict upper cap lies above the chord and the lower-cup internal vertex lies below it.

This rule also applies if a lower witness is obtained in an earlier intermediate step of a proof. It requires only the actual ordered endpoints, not an a priori exclusion of w from the cap.

## Application to paired-complete-column-conflict.md

Section 2 of that note originally included, for ease of exposition, the hypotheses that C_h excludes q_j and C_j excludes s. These exclusions are **not necessary**.

In Step A, if the actual triangle s,q_j,q_h is a cup and q_j is between the cap endpoints, apply the rule: if q_j belongs to C_h there is already a contradiction; otherwise add it below C_h. In the other Step A case, if q_j precedes s, it cannot be on C_h because s is its first vertex; the B-prepend contradiction is unchanged.

In Step B the low C-B cup middle witness p below s is already known to be absent from C_h: a cap between endpoints with final y above initial y cannot include a vertex below the initial y (cap slopes decrease, so its rank sequence is increasing then decreasing, and minimum y is at an endpoint). There is no additional issue.

In Step C the proof forces the actual strict B cup a,s,q_j. The argument establishing it uses only the exact Bcap rank of s->q_j and the actual incoming source-chain cap with last edge a->s, not whether s occurs on C_j. Apply the elementary rule above. If s already occurs on C_j, the cup contradicts that cap; if s is not present, its addition gives K+1 convex points as before. Thus **the pair lemma remains valid after dropping both explicit cap-avoidance hypotheses**, provided the two starting sources are distinct in the stipulated x-order and the other rank-budget hypotheses hold.

The same clarification applies to the N-source version of the pair lemma in hybrid-one-column-holes-sharp.md section 4, including the alternative where the lower source has original ordinary type A0 and is non-wide: the final established triangle a,s,q_j is a strict cup, so no source-avoidance assumption is needed.

## Affected applications, specifically audited

In the canonical ordinary path from source A_b=(b,b) to L_b=(b,0), the entire second-column shortening chain can indeed include a lower chosen source A_k. Similarly the smaller N canonical path from A'_B=(B,B) to T_B=(B,0) may include the lower source A'_{d_h}. The claim that these particular canonical paths contain no other source of first height b or B was too broad. However these are still actual strict caps. When the paired proof forces a,s,q_j to be a cup, their very inclusion of the lower source now gives the immediate contradiction in the first bullet of the elementary rule. Thus the following applications remain valid without the erroneous exclusion assertion:

1. one-column-low-hole-sharp.md section 3, higher low target d=b.
2. one-column1-hole-deficient-row-sharp.md section 3 when t=1, U=L_b has Bheight b-1, and higher target uses A_b.
3. hybrid-one-column-holes-sharp.md section 4 when the higher N target index d_j=B=b-1 and its canonical second-column path includes the lower N source.
4. Any other previously written paired application in which an alternate/canonical prefix contains the smaller source despite the general statement that it does not.

No rank inequality changes. In particular the distinct-source x-order, effective incoming cap-length budgets, actual prescribed cup-rank-one conclusion, and final source-chain cap length comparisons remain exactly as proved.

## Other anchor arguments

The same elementary witness rule may replace an explicit internal-anchor avoidance assumption whenever the constructed lower triangle really is a strict cup with distinct endpoints and internal anchor. If the putative anchor is the first or last endpoint itself, this rule does not apply (no strict triple). Earlier notes explicitly handled those endpoint coincidences separately; those conditions are retained. This clarification is not a waiver of the need to establish the actual geometric cup.

Thus the delta<=1 complete theorem and the arbitrary hybrid d2=0 theorem retain their stated scope. The correction only replaces an unnecessary and in the listed edge case false path-exclusion assertion with a direct strict-turn contradiction.
