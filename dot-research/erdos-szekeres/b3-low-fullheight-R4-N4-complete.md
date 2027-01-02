# Direct low-anchor R4/N4 overage exclusion for b=3

In the actual a=2,b=3,d<=1,K=5 signed sector, assume no high fullheight, n=11, delta=2, three actual tops q2,q1,q0 of Bheights 2,1,0, and a low R row with four labels of true heights W3,R2,R1,R0. Here R has incoming caprank four, and N consists of the other four low labels.

The low fullheight W is the unique non-wide height-three anchor, before all high labels. R2 is its next actual low-R label. No top precedes R2: any such top has no C successor and is non-wide, so its B edge to R2 would prepend R2's height-two Bcap and produce a high fullheight, excluded. Hence an actual three-edge incoming cap prefix to R2 uses only low labels.

If it avoids W, append the actual equal-height R edge R2->q2. The anchor lower-cup contradiction from b3-low-fullheight-R3-N5-complete.md §1 applies with h=2 and requires no lower bound beyond the automatic nonnegative source incoming rank.

If W is an interior vertex of the actual prefix, its source s precedes W. The triple s,W,R2 is cap by the strict cap subsequence property, and W->R2 is B/L. If s is above W it is instead C-B cup. If s is below W, its cap turn prepends s to W's full three-edge Bcap starting W,R2 (true same-row L and height two at R2), giving a forbidden four-edge Bcap. Thus W cannot be interior.

The only possible remaining prefix would have source W. But W is the first R point and before every high label. Its own true incoming cap3 needs three earlier N labels. Since there are exactly four N labels, at most one N label can lie after W. Meanwhile a real cap3 from W to its immediate next R point R2 would require two distinct N labels strictly between W and R2. Impossible.

This proves the direct original-count exclusion in this exact R4/N4 branch. It does not use the stationary deletion or infer any true convex bound from reduced cap counts.
