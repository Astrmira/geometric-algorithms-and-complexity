# Low W in N, interior k=1 hole: a safe one-short-source repair in two rank cases

This is a separate restricted extension of one-positive-hole-aggregate-anchor-extensions.md. It does not claim all low-W-in-N k=1 configurations are closed.

Use the original signed true sector with low nonwide fullheight W in N, d2=1, B=b-1, and missing ordinary N outgoing type H=(a,1), 1<a<B. The prior positive non-diagonal no-shift theorem fixes the good T ranks and bounds their actual positive heights by d+1. The full T ladder is positive by one-hole-k1-ladder-positive-interior-closure.md. Because every ordinary outgoing edge from W is positive and W nonwide, W has an ordinary one-column N type T_d. For good d<B the positive height bound precludes fullheight b; for the possibly exceptional T_a, the same conclusion follows from D_N(T_a).first=a and hence h(T_a)<=a+1<b. Therefore W=T_B.

The four-cell detour recovers at least one of the actual fully ranked sources A1->T1 or A_a->T_a. The only additional issue in extending the safe low-N counting proof for k=1 is the first-append branch for matched R1 when T0 precedes it. The source A0=T_B=W cannot qualify, and the earlier standard alternate horizontal row-1 path to T0 may encounter the missing (a,1). We repair that branch under either of the following sufficient actual conditions:

* T_a does not attain maximal ordinary incoming rank B in N.
* The actual edge X->T_a, where X=(a+1,1), has prescribed outgoing cup rank one.

In the first condition, the non-diagonal no-onecolumn-shift theorem shows that D_N(T_a) is positive, and by the one-vacancy transport mechanism it is bounded by H=(a,1). It is therefore exactly (a,1). X is fixed: its outgoing type is not contained in H because its firstheight is a+1. Hence

    I_N(X)=(B-1,B-a-1),    I_N(T_a)=(B-1,B-a).

Their actual nested outgoing types force X<T_a, and the prescribed incoming edge rank is the singleton cell (2,B-a), i.e. its incoming cup rank is two. The no-four-cup property forces its outgoing cup rank one (otherwise the incoming and outgoing two-cup witnesses concatenate to a four-cup). Thus the second sufficient condition follows from the first.

Under that second condition, the true path

    A1=(B,1),..., X=(a+1,1), T_a=(a,0), T_(a-1),...,T0

avoids H, includes only actual existing labels, and has B edges. Its actual outgoing cup ranks are all one: horizontal reductions before X, the actual diagonal first-edge rank one, and the remaining one-column reductions. Hence every actual turn is cap. Its source A1 is different from W and has actual incoming N rank B-1, as the preceding ordinary source row is complete (a<B).

If T0 precedes matched complete R1, append this maximal N cap to R1: any negative edge appends; if positive the actual h(T0)<=1 versus R1's real positive height one forces the edge to have outgoing Bcup2 (otherwise it would prepend to height two), so every preceding turn into it must cap. Thus it is a qualifying bcap from source rank B-1, avoiding W as its source, followed by the true high column.

The remaining positive interior non-diagonal proof is unchanged. For h>0, all relevant canonical/detour sources are distinct from W and the actual anchor criterion remains valid. If W occurs internally, the strict lowercup contradicts its cap subsequence, not merely an external convex vertex. The adjacent a/a+1 two-label insertion directly contradicts the terminal N caprank. The recovered A1->T1 or A_a->T_a four-cell case, combined with this repaired T0 first-append, therefore gives at most one matched complete positive height. Height0 may survive as another exception because A0=W, so at most two complete matched ordinary heights altogether.

But d2=1 and low W in N imply delta=s0+2 with s0 missing ordinary low R heights. An overage requires f>delta and hence at least three matched complete ordinary heights. Contradiction.

Thus this precise low-W-in-N interior k=1 subfamily is independently excluded for arbitrary b,K,delta with d2=1. If T_a is maximal and the actual diagonal X->T_a instead has outgoing cup rank two, the stated T0 first-append repair need not hold; that remaining rank case is explicitly not closed here. No true convex bound was lowered by deletion.