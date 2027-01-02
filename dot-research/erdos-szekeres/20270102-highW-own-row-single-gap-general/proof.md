# Arbitrary b: a sole highest-column gap at the high anchor's own row is impossible

This gives a short fully geometric replacement for the former b4 first-gap one-hole proof, without any restriction on low R or N occupancy. No external laced-cap theorem is used.

Work in the original signed planar sector a=2,b>=2,d<=1,K>=b+2, strict GP/distinct projections and true convex maximum<=K. Let W be the unique nonwide actual positive cap height b point, and suppose W is high, of incoming ordinary cap cardinality c(W)=s>=b+2. The ordinary high height slots are 0,...,b-1 in rows b+2,...,K. Suppose all those slots are occupied except for the single height-(b-1) gap in row **s itself**. In particular all ordinary heights 0,...,b-2 occur in row s. As previously proved W cannot be top, so s<K.

## 1. The first later highest node is reachable only from W

Let y be the height-(b-1) node in row s+1. Its highest-column successors in every higher row through K form the actual negative C tail (equal nonwide height forces positives to fail; reverse incoming rank excludes a reverse negative edge). Denote by q the final top, allowing y=q.

W precedes y: a reverse y->W cannot be C since c(y)>c(W), and cannot B because nonwide y would prepend the actual fullheight b Bcap from W, obtaining height greater than b. W has no negative successor, so W.y<y.y and W is below every later point including q.

Every actual maximal ordinary cap ending y, followed by the true C column tail, yields an actual Kcap to q. Because h(q)=b-1, the fullheight-anchor lowercup criterion has threshold zero on its source rank (the criterion requires c(source)-1+h(q)>=b-1). If this actual cap starts at a different source, it would either admit W as a new lower cup vertex, contradict true convex bound, or if W lies within it the same strict lowercup triangle contradicts its own cap subsequence. If the source follows W its positive L edge prepends the cap directly. Therefore **every** maximal cap ending y starts W. The fullheight-anchor criterion here is the genuine geometric one, not a lowering of true convex size by deletion.

## 2. The earliest ordinary point in W's row also has only W as a maximal-cap source

Every actual maximal cap to y has at least s+1 vertices. Its final edge is negative, because any positive prefix of a cap has at most b edges whereas c(y)-1=s>=b+2. A negative edge appends every cap. Hence its penultimate point p has original c(p)=s, by exactness of the terminal rank. This p cannot be W (W has no negative successor). It is an ordinary row-s point preceding y.

Let z be the row-s point of height b-2, the highest occupied ordinary height in that row. The same-c row is true increasing-x, increasing-y positive L ordered in strictly decreasing actual Bheight. W is its first label, and z is the first ordinary label. Hence z<=p<y. The edge z->y must C: the nonwide z of height b-2 could not positively prepend the true height-(b-1) Bcap from y. Thus any actual maximal cap ending z can append z->y and the remaining high C column to produce an actual Kcap ending q. By §1 it must start W.

In particular there exists an actual maximal cap from W to z of s vertices, which extended by the C tail is a genuine Kcap starting W. Let u be its first successor. Since s>=b+2>=4, u is strictly before z, and distinct from W. The first-successor rank theorem high-fullheight-first-successor-rank-gate.md gives c(u)>=s: otherwise replace W with the penultimate of its actual maximal incoming cap, preserving the long cap and qualifying the forbidden anchor lowercup, or force an incoming caprank contradiction by the no-four-cup turn.

## 3. No such actual first successor exists

If c(u)=s, the same-c positive L row order gives a contradiction: the only row-s label before z is W itself (height b-1 is the sole missing ordinary slot, and all remaining ordinary heights are <=b-2).

If c(u)>s, the edge u->z cannot be negative (it would append a maximal cap of larger c, contradict c(z)=s). Thus it is positive, and u is nonwide by its high incoming rank. The edge universally prepends, yielding h(u)>=h(z)+1=b-1. Since W is the unique nonwide height-b label, h(u)=b-1.

For two nonwide labels of the same actual positive height, their connecting edge must negative, as a positive edge from the earlier one would increase its height by prepending the later maximum Bcap. Consequently equal-height labels occur in strictly increasing original c order. Among all height-(b-1) labels with c>s, the earliest is y, at c=s+1. But u<z<y, impossible.

Both alternatives are contradictory. This excludes the original own-row-gap stock.

## 4. Consequences and scope

In particular under the extreme-low-deficit overage delta=b-1, the structural gap-count theorem forces exactly one missing ordinary high cell of height b-1 at some row r>=s. The case r=s is now independently excluded for every b, every K and arbitrary low occupancy, including the prior first-high-row residual. The earlier b4 explicit one-hole proof remains a separate independent analysis. When r>s, the first ordinary high row is full and highW-extreme-deficit-later-gap-redirection-Baek.md already gives an established external-Theorem-5.10-based contradiction; that later-gap proof is not claimed external-free here. No actual all-deficits arbitrary-b closure is asserted.