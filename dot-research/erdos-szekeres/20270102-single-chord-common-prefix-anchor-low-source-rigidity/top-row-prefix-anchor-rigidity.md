# All internally exposed top-prefix hulls share a single actual anchor

This is a global structural theorem in the remaining one-edge-hull case. Its first part uses only the absence of a four-point ordinary cup and the true convex maximum. It does not require either endpoint deletion to expose an internal lower hull.

Keep the actual sector P and K, and put c(q)=maximum ordinary incoming cap cardinality. A top label means c(q)=K. Assume at least one, and let q1 be the earliest top label in x. For q a top label, let P_le_q be the actual prefix through q inclusive.

## 1. Prefix anchor source forcing

If P_le_q has an internal lower hull vertex W, every actual K-cap ending q must start W. Indeed all such caps are contained in this prefix. Within the prefix, the lower hull anchor argument shows that a K-cap avoiding W is impossible, and a cap with W internally contradicts the strict cross lower cup. The endpoint q differs from W since W is internal. Thus W is the necessary first point.

## 2. Common-anchor rigidity

**Every top prefix that has an internal lower hull vertex has the same actual internal vertex W.** More precisely:

* If the earliest top prefix P_le_q1 has an internal lower hull vertex W1, every internal top-prefix anchor equals W1.
* If it has no internal lower hull vertex, every internal top-prefix anchor of any later top q equals q1 itself.

Proof. First, an internal anchor W of any top prefix cannot strictly follow q1. The K-cap ending q1 lies wholly before W. Inside that prefix, every triple ending W is a cap by the no-four-point-cup lower-hull argument, so append W to the K-cap to get K+1 cap vertices.

Suppose W strictly precedes q1. If W was not a lower hull vertex of P_le_q1, there is a chord between two actual prefix hull vertices at smaller and larger x than W with W strictly above it. The same two labels exist in every later prefix, so W can never become a lower hull vertex of any larger prefix. Thus W must already have been the unique internal lower hull vertex W1 of P_le_q1 (the first label L is not internal, and q1 is not less than itself).

The only other possible W is q1. If W1 already existed in its own prefix, then L,W1,q1 is a strict lower cup there. Having q1 as an internal lower hull vertex of a later top prefix through q makes W1,q1,q a strict lower cup there. These two turns are a forbidden four-point cup L,W1,q1,q. Therefore q1 can be such an anchor only if its own earliest top prefix is a single chord.

This establishes both cases without making a geometric assumption that a popped hull vertex ever returns. All exclusions come from actual lower-hull chords or an actual forbidden cup.

## 3. An arbitrary-deficiency sharp consequence

Suppose the full actual stock has no non-wide height-b label. Suppose further that **every complete high column h<b has a top endpoint q_h whose prefix P_le_qh has an internal lower hull vertex**. There is no condition on the prefixes of top labels belonging to incomplete columns, nor on the global lower hull. Then the full sharp bound |P|<=F_b(K) holds.

By section 2 all these internal vertices are a common W (if there are no complete columns, the ordinary count already suffices). By section 1 every K-cap ending one of these q_h begins at W.

Use the joint low vacancy transport. Delete all high labels and W if low. Each complete h with a retained matching low R label whose actual incoming cap cardinality b+1 survives can append its actual C column, producing a K-cap ending q_h. Provided that column does not itself contain W, this cap avoids W and contradicts the necessary source condition.

Because no actual non-wide height-b label exists, e=0 and height b is absent from the low R row, so no more than d1-1 complete h<b lack a match. The usual three position cases for W then give the full bound:

* W in R: remove at most one matching target and lose at most d2 retained cap ranks.
* W in N: remove no matching target and lose at most d2+1 retained cap ranks (one released positive type).
* W high: at most one complete h column can itself contain W; lose at most d2 retained low cap ranks.

In every case f<=d1-1+1+d2=delta. The established high-slot bound proves the sharp result. This argument does not need W to remain non-wide in the full stock when it is in N (it was only necessarily non-wide in the respective prefixes); its exact hybrid vacancy class is what matters.

## 4. Actual top labels with single-chord prefixes

Assume the first L is the globally lowest y point, as in the remaining direct case. A top label q has a single-chord prefix lower hull exactly when its actual radial slope from L is a new strict minimum among all those earlier labels. For any such q and any earlier interior p, the real triangle L,p,q is a cap.

If q_1,...,q_t are all the single-chord-prefix top labels, their x order is also B-increasing: the entire equal c=K row is B and non-wide. When t>=2 the actual L,q_1,q_2 turn is cap, and all remaining turns on the top row are caps. Thus

    L,q_1,...,q_t

is a true B-only cap of t edges (the t=0,1 cases are automatic). In particular t<=actual Bheight(L)<=b. This does not give a shared-vacancy charge for the single-chord-prefix columns; it records a physical constraint complementary to the common-anchor rigidity.

## Scope

The common-prefix-anchor theorem is unrestricted across all top prefixes and even applies when the full global hull has an internal vertex. In the one-edge residual case it leaves two sharply distinguished kinds of top label: a single-chord prefix radial record, or a prefix with the one common required source W. The sharp corollary covers the latter when all complete columns have that form and there is no non-wide fullheight label. No unrestricted single-chord theorem or additional matching theorem is inferred.
