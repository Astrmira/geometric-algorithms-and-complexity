# Single-chord geometry: first-endpoint exposure and uniqueness of a double-exposed lower hull anchor

Companion to right-endpoint-exposed-lower-hull.md. This gives the analogous exact first-endpoint deletion count, a rigidity statement when both deletions expose internal lower hull vertices, and a stronger necessary high-column range. No universal exposure assumption is made.

Use the actual a=2,b,d<=1 sector, K>=b+2, F=M+b(K-b-2). Restrict attention to the remaining case with a single global lower hull chord LZ, L the first and unique global minimum-y label and wide, Z the last x label.

## 1. Internal lower hull after deleting L

Suppose P1=P minus {L} has internal lower hull vertex W. As before, all ordinary triples of P1 starting or ending at W are caps. The same holds in P: no new starting triple uses L, and if a new ending triple L,p,W were a cup, choose any q strictly after W in P1. The genuine lower-hull cup p,W,q of P1 would yield the forbidden four-point cup L,p,W,q.

Thus no ordinary cup2 starts or ends W in P. For every successor q of W (all in P1), choose some predecessor p of W in P1. The lower-hull cup p,W,q has last edge B by d<=1, so W has no C outgoing at all in the full P, and its actual Bheight H is positive.

Any K-cap avoiding W in P must start L, because a K-cap avoiding both L and W would lie in P1 where the internal-hull anchor excludes it. Also any K-cap ending strictly before W can append W (all actual ending turns are caps), and any K-cap starting strictly after W can prepend it (all starting turns are caps). Hence every K-cap avoiding W ends after W, and its triangle L,W,q must be an actual cap to avoid adding W as a lower vertex.

A non-wide height-b label U, if any, equals W. The argument that W before U is impossible uses its absence of ordinary cup2 as before. If U precedes W, U differs from L because L is wide. Thus U and any successor of W lie in P1; the lower-hull cup through W contradicts U's non-wide status and absence of C outgoing. This proves uniqueness.

## 2. Vacancy count and additional exact sharp classes

Deleting L does not remove a low R-row label: its incoming cap cardinality is one, so its hybrid type is positive (in fact its incoming ideal is empty). Delete L, W if low, and all high labels in one batch.

Every complete h<b with a retained low match p_h whose cap rank survives and whose high column avoids W gives a K-cap avoiding L and W, impossible by section 1. All counting in the arbitrary-deficiency internal-hull theorem carries over with the single extra positive deletion of L, so the maximum total is f+e<=delta+1. Explicitly, if U absent the missing height b in R saves one among d1, and the usual W-removal costs at most one (target/positive type/high own column). Lost retained-row ranks are bounded by d2 plus the number of deleted N labels including L. If U=W, its location is handled exactly as before with the e indicator, again plus the single deleted N label L.

Any violation therefore has |P|=F+1, |P1|=F, f+e=delta+1 and every incomplete high column has exactly one vacancy. The intermediate surviving K-cap prefixes when deleting W and high but not L, if any, must all start the actual first point L. One must not infer that there is only one such prefix or independently charge the same positive hole across the two successive deletions.

If U absent and W is in low row R, its actual positive height cannot match a complete high column: W has no C outgoing, while the equal non-wide height type of any later high match would force a C edge. Thus W's deletion removes no complete matched target. The missing low height b pays the one extra N deletion L; at most d1-1 complete heights are unmatched and at most d2+1 retained targets lose cap rank. Therefore f<=delta and the sharp bound is proved in this entire subfamily.

Similarly if U absent and W high, W's possible own-column exception exists only if its positive height column ends at W itself, because no same-height non-wide label may follow W (it would require a C edge). Thus unless W is itself the top endpoint of a complete positive-height column, the usual W exception is absent and the same saved count gives the sharp bound.

## 3. Double exposure has a unique common vertex

Suppose both P minus {Z} and P minus {L} have internal lower hull vertices W_- and W_+ respectively. Then they must be the same actual label.

If W_- precedes W_+, choose any p before W_- and any q after W_+. They exist because the respective hull vertices are internal. The triple p,W_-,W_+ is a strict lower cup in P minus {Z} (none of its labels is Z). The triple W_-,W_+,q is a strict lower cup in P minus {L} (none of its labels is L). Two cup turns give a forbidden four-point cup.

If W_+ precedes W_-, choose a predecessor p of W_+ in P minus {L}, and a successor q of W_- in P minus {Z}. Such labels exist by internality. Now p,W_+,W_- is a true lower cup in P minus {L}, while W_+,W_-,q is one in P minus {Z}. Again a forbidden four-point cup.

Thus W_+=W_-=W. Every cross triangle p,W,q is a strict cup **except** the pair p=L,q=Z, which is strictly cap by the original single-edge lower hull. W also starts and ends no ordinary cup2 in the full stock. It is a suffix-y minimum of positive Bheight H, by section 1.

Any K-cap avoiding W must therefore have the exact endpoints L,Z (both one-endpoint deletion arguments apply). A K-cap cannot contain W internally even with endpoints L,Z: since K>=4, besides L,W,Z it contains at least one other label p before W or q after W. The ordered subsequence p,W,Z or L,W,q would be a strict cup, inconsistent with a cap. Thus every K-cap is either an actual cap starting W, an actual cap ending W, or an actual cap from L to Z that avoids W.

All B predecessors of W are wide. Indeed for such a predecessor s and any successor q other than Z (exists by internality in P minus {Z}), the actual triangle s,W,q is B-B and cup, so s is wide. As before they form an initial contiguous increasing bank I, separated in both coordinate orders from all the other labels, and W is the global minimum-y of its complement. For every s in I other than L, every triangle s,W,q with q after W is cup, so its exact Bcap rank with prescribed first edge s->W is one. For L, every such triangle is cup except L,W,Z; hence its exact Bcap rank with first edge L->W is two (the only permissible second edge is W->Z, and Z is last). These are actual fixed-first-edge statements, not just rank upper bounds.

## 4. Top row height range in the suffix-minimum exposed-hull cases

This applies to the first-endpoint or double-exposed W, since W has no C outgoing and no ordinary cup2 starts or ends there.

No top c=K label can precede W, because its K-cap could append W. Every top label q strictly after W is non-wide, and W->q is B. Prepending W to q's actual Bcap of height h(q) gives a Bcap of h(q)+1 from W. Therefore h(q)<H.

Thus the only possible top heights are 0,...,H-1 among labels after W, together with height H if W itself is top. If the fullheight non-wide U is absent, e=0, so in a violating stock (f+e=delta+1) we necessarily have

    H>=delta+1 if c(W)<K,
    H>=delta   if c(W)=K.

In other words H<=delta in the non-top case, or H<delta in the top case, suffices for the sharp bound independently from the finer deletion arguments. The same reasoning applies to right-endpoint-exposed W whenever W also happens to have no C outgoing to Z.

## Scope

The double-exposure uniqueness uses only actual lower-hull cups and the no-four-point-cup condition. The bank geometry and exact prescribed ranks use the additional B/C cup condition. Neither endpoint exposure is asserted to be automatic, and the remaining one-edge-hull equality configurations are not claimed impossible. The counting arguments continue to use one shared vacancy transport, rather than summing separate independent deletion budgets.
