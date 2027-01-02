# Arbitrary high-W deficiency: a full first high row and a complete lower-height interval suffice

This is a fully real geometric proof using only the self-contained single-laced lemma. It generalizes the sole later-gap result to arbitrarily many missing highest-column slots and multiple incomplete top heights, with no low occupancy restrictions.

Use the original signed sector a=2,b>=2,d<=1,K>=b+2, strict GP/distinct projections, true convex maximum<=K, and suppose W is a high nonwide fullheight b point. Let S={c<=b+1}, R={c=b+1}, M=binom(b+2,2) and delta=M-|S|. Assume a hypothesized overage relative to M+b(K-b-2), and assume

1. The **first high row c=b+2 contains all ordinary heights 0,...,b-1**.
2. For some integer 0<=m<=b-delta, all ordinary height columns of heights 0,...,b-m-1 are complete across all high rows. No condition is imposed on completeness of the upper m columns.

Then there is a contradiction. In particular, whenever the incomplete ordinary heights are a consecutive top interval of m heights and the first high row is full, hypothesis 2 is automatically paid for under overage: the total number L of missing ordinary high slots satisfies L<=b-delta and L>=m.

## 1. Deleting the actual expensive source ranks

Let A be the original set of R labels with actual height at least b-m. Write a=|A|<=m (W being high, no R height b is possible). Delete all labels of A from S. Also for every original incoming cardinality i=a+1,...,m, if any original point of S has c=i, delete its earliest such low label. These are different non-R labels (i<=m<=b), and deleting at most one per stated row. Let T be the remaining actual low stock.

We removed at most a+(m-a)=m labels. Therefore

    |T| >= binom(b+2,2)-delta-m >= binom(b+1,2)+1.

The original low cap bound implies ordinary cap length <=b in T; the original ordinary cup length <=2 persists. The independent single-laced theorem in distinct-terminal-lacing-theorem-full-R-anchor.md §§1–2 gives a genuine b-edge cap C in T from a source v to some terminal p. This terminal necessarily belongs to original R, and since it is retained it has actual ordinary height h<b-m, so its column is complete. If m=b this is already impossible (every actual R label was deleted); hence for the remaining argument h exists and m<=b-1.

Write r=c_P(v)-1 for the actual original incoming ordinary cap edge length at v, r_T<=r for that in T, and t for its real ordinary outgoing cap length at p in T. Lacing gives r_T+t>=b-1.

The source cannot have a<=r<m. Indeed its original c=r+1 is in the selected range of rows, and the earlier deleted row-first label of that c has a true universally prepending L edge to it (equal-c row). Prepending this original low label to the witnessed b-edge cap of C, which ends in the original low stock, would give a cap of b+1 edges ending low, contradiction. No claim about how much its incoming rank decreased upon deletion is needed.

Thus exactly two possibilities remain: r<a or r>=m.

## 2. Small source ranks: restore the deleted upper R chain

If r<a, then t>=b-1-r>=b-a. All of the a deleted original R labels in A have heights strictly greater than p and hence precede it in the same original positive-L row. Their actual increasing-order chain and the last edge into p universally prepend the actual t-edge ordinary outgoing cap from p within T.

This is a genuine original cap of a+t>=b edges ending in S; its length is exactly b or already violates final original low rank. The old deleted R chain is disjoint from the T suffix. Its terminal p' necessarily belongs to original R, is retained in T, and so of complete ordinary height below b-m. As a>=1 and r<a<=m<=b-1, t>=1, and p' actually follows p. Its new source is the first of the restored R chain, of original c=b+1, enough to satisfy the true anchor lacing threshold for every nonnegative terminal height.

Append its genuine complete negative high column. The resulting Kcap avoids the high W, since its prefix was all low and its column has ordinary height. W is before its final top: the completed column has a node in W's row after W, and all subsequent negative nodes later. W therefore gives the original mixed-laced lowercup contradiction.

## 3. Large source ranks: redirect among the guaranteed lower columns

If r>=m, set u=b-1-r<=b-m-1. If h>=u, append the complete column at p itself, and the real source r qualifies.

If h<u, then 1<=u<=b-m-1, and height u is complete. We have t>=b-1-r_T>=u. Denote by z_j the actual height-j points in the full first high row. If p precedes z_u its edge must C (the nonwide p of smaller height cannot positively prepend z_u's height-u Bcap). Append this real edge plus the remaining height-u C column to obtain an original Kcap with source rank r and final height u, avoiding W.

If z_u precedes p, prepend the full real same-row L segment z_(b-1),...,z_u, together with the reverse-c positive L edge z_u->p, to the actual t-edge ordinary outgoing cap from p in T. This adds b-u edges, so the new original low-ending cap has length >=b and hence exactly b. Its terminal p' is retained original R strictly later than p, and so of a complete smaller height h'<h. Its source z_(b-1) has actual high incoming rank b+1. Append the genuine complete column at p'. This again avoids W, qualifies for the anchor, and is contradicted by its true lowercup.

Thus both possible source-rank ranges contradict the original geometry.

## 4. Scope and counting

Under the assumed high W overage, the total number of absent ordinary high slots is L<=b-delta (there is exactly one extra high fullheight point). Hence this theorem applies whenever the lowest incomplete height is >=delta, for then choose m=b minus the lowest incomplete height, so m<=b-delta and the lower interval is complete. In particular an actual incomplete top interval automatically satisfies the budget. The first high row fullness remains a genuine hypothesis. No assumption that ordinary outgoing cap height equals positive height has been used, and no inference about lowering true convex cardinality by deletion was made.

The m=1 instance includes highW-extreme-deficit-later-gap-single-laced-closure.md, but this formulation covers every delta meeting the cutoff inequality and any multiplicity of upper-column gaps. It is independent of the external two-interweaved laced theorem.