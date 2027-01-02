# Erratum and complete repair: low anchor W, R heights 3,1,0, N missing H

This is an add-only correction to b3-low-fullheight-R3-N5-complete.md §4. The earlier proof's inference that a prescribed **outgoing** cap rank one on V->W forces the **preceding** turn J,V,W to be cup was invalid. Outgoing first-edge ranks constrain subsequent continuations, not preceding turns. Withdraw that local argument and the consequent claim W follows E based on it. All other branches in the packet are unaffected. The following replacement entirely excludes the previously affected hard branch by actual endpoint and deficiency geometry; it does not use that false inference.

## The exact setting

Keep b=3,K=5, actual original overage n=11,delta=2, no high fullheight. The low R row has three actual heights W3,R1,R0, with W the unique non-wide fullheight low anchor. The actual top row is q2<q1<q0 with heights 2,1,0. The five nonrow low points N have ordinary outgoing ideals F,J,V,A,E (missing H), in this nested x order. Thus W is the first R point, before every high label. There are at most two N labels after W, since W has an actual incoming cap3 with three earlier N labels.

All easy later-prefix cases of the original §4 are valid without the erroneous argument: F or J,A,E cup makes A->E have a real incoming cup2 and V,A,E,R0 cap; a C edge E->R0 or a cap turn A,E,R0 also suffices. If R1<E, an edge E->R0 B is impossible by the R1,E,R0 cup contradiction to caprank, so that order is solved. When E<R1, a genuine cap turn A,E,R1 gives the prefix V,A,E,R1, with V's incoming cap length at least two, sufficient for the W anchor lower-cup argument. Hence the remaining hard case can in particular be assumed to have E<R1 and the actual turn A,E,R1 a strict cup. The repair below does not need to fix the relative order of W and E.

## 1. Every actual Kcap ending q2 must start at W

First q2 follows W and lies above it because W fullheight has no C out and precedes all tops. The nonwide W's B edge into q2 prepends its true height-two Bcap, giving an actual full three-edge Bcap starting W along W->q2.

Consider any true Kcap from s to q2. If s follows W, then the non-wide W's B edge into s prepends that entire ordinary cap (a B-first ordinary cup2 from W is impossible), giving six cap vertices. If s precedes W and is above W, the triangle s,W,q2 is a strict C-B cup. If s precedes W and is below W, the same triangle is strictly B-B cup: a cap turn would prepend s to the actual full three-edge Bcap W,q2,... and give four Bcap edges. Thus in either case s before W forces a genuine lower cup s,W,q2. If W is absent from the cap, insert the lower vertex and obtain six convex points. If W is present internally, its strict cap triple s,W,q2 is directly contradicted. Hence the source s must be W itself.

This is an endpoint-source theorem at the first top of height two in the presence of the low anchor W. It does not assert that all tops have only this source.

## 2. Both R1 and R0 must precede q2 in the hard branch

Take a witnessed Kcap ending q2; by section 1 it starts W and needs three distinct internal labels. There are no high labels before q2 (q2 is earliest top), at most two N labels after W, and exactly the other low R labels R1<R0 potentially after W.

If q2 preceded R1, fewer than three internal labels would be available. Therefore R1 precedes q2.

If q2 preceded R0, the only possible way to have three internal labels is that both N labels after W occur and precede R1 or one occurs after it. In the present difficult order E<R1, all N labels precede R1, so those two labels must be the last two N labels A,E. The unique possible actual cap is therefore W,A,E,R1,q2. But this contains the strict cup A,E,R1 of the hard branch, a contradiction.

It follows that R1<R0<q2. Both row labels are nonwide and have height below two. If either lay below q2 in y, its actual B edge to q2 would prepend q2's height-two Bcap and create height three at that distinct non-wide label, contrary to uniqueness of W (and indeed contrary to its displayed exact height). They are therefore both above q2 and both of their edges to q2 are C.

## 3. The simultaneous actual low-witness budget finishes the case

Use the established joint-low-deficiency-transport theorem with the single deleted low-row anchor W and with all high labels deleted simultaneously. The original missing actual R height count is d1=(b+1)-|R|=4-3=1, and the original delta is two. Therefore d1+L <= delta guarantees at most one retained original row label loses incoming caprank four in this *one* deletion. Among R1 and R0, at least one still has a genuine three-edge incoming cap wholly inside the remaining low set, avoiding W and every high label.

By section 2 its edge to q2 is C, so appending q2 gives a real Kcap whose source is not W. This contradicts section 1. Thus the final affected hard branch is excluded.

## Scope after repair

This replacement uses actual nonwide B-prepend, genuine same-endpoint lower cups, a finite count of internal real labels, the actual A,E,R1 cup of the only outstanding subcase, and the simultaneous low-loss transport bound used once. It does not use an outgoing rank to constrain a preceding turn. Together with the unaffected cases of b3-low-fullheight-R3-N5-complete.md, it restores the exact original |R|=3, |N|=5 low-anchor branch. Publication of the original b3 central closure index should use this erratum/repaired proof, with the false local inference removed or clearly superseded. No stationary deletion induction or additional convex-bound assertion is used.
