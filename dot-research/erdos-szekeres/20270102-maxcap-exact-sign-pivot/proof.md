# Every genuine long cap has a low positive-to-negative pivot with exact tail ranks

This simple exact signed-sector structure applies without any overage assumption. It is relevant to the remaining high-anchor source problem.

Let P be the actual original a=2,b,d<=1,K>=b+2 sector, true convex maximum<=K, and consider any genuine K-vertex ordinary cap C from s to final q. Because cap slopes strictly decrease and no slope is zero (distinct y projections), its positive edges precede its negative edges. Its positive prefix has length ell<=b by the original Bcap bound. Thus it has a nonempty negative suffix, of K-1-ell edges. Permit ell=0 (all-negative cap). Let t be the last vertex of the positive prefix / first vertex of the negative suffix; if ell=0, t=s.

Then

    c_P(t)=ell+1,

and for each successive vertex (t_j) along the negative suffix (j=0,...,K-1-ell),

    c_P(t_j)=ell+1+j.

Indeed the prefix itself gives c(t)>=ell+1. Every C edge universally appends to any earlier cap (a preceding B-C pair is a cap and any C-C pair must be cap by the negative-only cup restriction). Appending the actual entire negative suffix to a maximal cap ending t yields c(q)>=c(t)+K-1-ell. As c(q)<=K, equality is necessary throughout. In particular t is an original low label c<=b+1, even when s is high.

It follows that the entire original negative suffix can be attached to **any** actual incoming cap of exactly ell edges ending t. Such replacement is a genuine Kcap, with unchanged terminal q and an arbitrary actual maximal incoming source for t. When ell<=b this is a small low incoming-cap source problem even if the cap begins high. Any such replacement that avoids a fullheight anchor W and has enough original source incoming rank yields the actual W lowercup contradiction.

In particular if a genuine Kcap starts a high fullheight W, ell>=1 since W has no C successor. Its first successor must have original rank at least c(W) by the high-fullheight first-successor gate. But t has rank ell+1<=b+1<c(W). Therefore ell>=2, and the actual positive prefix has a high-to-low caprank crossing. The nonempty negative tail then climbs original c ranks exactly one level per step from a low t. These are necessary constraints only; they do not prove that such a W-source cap cannot exist at non-top high rank.

No abstract cap order or theorem about lowering true convex cardinality is substituted for these actual positive/negative path facts.