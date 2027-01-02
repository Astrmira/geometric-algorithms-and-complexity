# A high fullheight forces a high height-(b-1) node, and cannot itself be top

This strengthens and resolves the incompatible fully-absent-highest premise in high-fullheight-mandatory-low-max-tail-first-vertex.md and highW-complete-lower-columns-absent-highest-rank-gate.md. It is a structural theorem independent of the count/overage assumptions, and does not prohibit all high fullheight when there is positive slack.

Use the original actual signed sector a=2,b>=2,d<=1,K>=b+2 with true convex maximum<=K. Let W be a high nonwide fullheight anchor (actual h(W)=b, original c(W)>=b+2). It is globally unique among nonwide fullheight labels.

## 1. Some high height-(b-1) label must exist

Take the first successor x on any actual maximal Bcap of b edges starting W. Its actual h(x)=b-1, because the remaining Bcap gives at least b-1, and nonwide W could prepend any actual Bcap of x, forbidding height b.

Suppose for contradiction that **every** high has actual height different from b-1. Then x is low. No ordinary R label p can precede x: its edge into x cannot be C since the original c(p)=b+1 is at least c(x), and C universally appends; if B then nonwide p prepends x's (b-1) Bcap and becomes another nonwide fullheight (or exceeds its own smaller height), impossible.

Likewise no other high label z can precede x. Its edge from higher caprank to low x cannot be C; if B then nonwide z prepends x's height b-1, again a second fullheight. The only exception to this latter contradiction is W itself.

Now choose a true maximal incoming cap ending W. Because c(W)>=b+2, its first b+1 vertices form an actual cap ending at some p strictly before W<x. Its original incoming cardinality c(p)>=b+1, so it is either a low R point or another high point. Both have just been excluded before x. Contradiction.

Thus the completely absent highest ordinary high-height premise cannot coexist with a high fullheight anchor at all. This immediately subsumes the earlier conditional all-lower-complete/fully-absent-highest theorem (its signed geometric premise is empty). In particular high W in the sole central high row K=b+2 will be ruled out below without any N census.

## 2. Every first successor of W's maximal Bcaps is high, with nondecreasing incoming rank

The preceding proof in fact never required absence of height b-1 throughout the high stock except to force its chosen x low. If the first successor x were low, the same argument excluding every other high before x uses only its actual height b-1, and gives the same contradiction even when some high labels elsewhere have height b-1. Thus **every actual maximal Bcap from high W starts with a high x of height b-1**.

Fix such an x. Take the last predecessor a on any true maximal incoming cap ending W. Because c(W)-1>b, its last edge a->W must be C: if positive, all earlier edges of that ordinary cap would be positive (decreasing slope), giving a forbidden longer Bcap. Also c(a)>=c(W)-1>=b+1, hence a is nonwide (all low R and high labels nonwide). Its edge to x, with a<W<x, cannot be B: the nonwide a would prepend x's actual h=b-1 Bcap and become a second nonwide fullheight. Thus a->x is C, universally appending. Replace the last W in its original maximal incoming cap by x; the result is a real cap of c(W) vertices ending x. Therefore c(x)>=c(W).

This replacement works for every incoming maximal cap to W and its respective penultimate label.

## 3. High W is not an original top

If c(W)=K, the actual high x just proved has c(x)>=K and hence exactly K. In particular the displayed replacement yields an actual genuine Kcap ending x and avoiding W. Its terminal height is b-1, so the fullheight-anchor rank threshold c(source)-1>=b-(b-1)-1=0 is automatic. W precedes x and lies below it (its first Bcap edge is positive), and the true fullheight lowercup argument contradicts the original convex bound. If the source were after W, positive nonwide W prepends instead; in the actual replacement it is earlier, so the lower triangle suffices.

Thus every high W has c(W)<K. For central K=b+2, there is only one high caprank row, so a high W is entirely impossible. This holds for every delta, N occupancy, and without assuming overage. For general slack high W requires at least one high height-(b-1) label at c>=c(W), but that height's column may still occur incompletely. No claim is made that it is complete or that high W at a non-top rank is impossible.