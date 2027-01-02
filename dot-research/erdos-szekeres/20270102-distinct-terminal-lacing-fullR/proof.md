# Distinct-terminal lacing, and an exact full-low-row anchor consequence

This proves a weaker endpoint-only version of the interweaving objective in Jineon Baek, *On the Erdős–Tuza–Valtr Conjecture*, arXiv:2206.04260v2, 9 Oct 2022, Definition 4.5 and Conjecture 5 (after reflecting the cap/cup convention), https://arxiv.org/html/2206.04260v2. Baek proves the k=2 stronger **interweaved** version in Theorem 5.10 and records k=1 as a similar argument. The ordinary row-minimum lifting mechanism below is the mechanism of that proof. Our distinct-terminal formulation and elementary two-parameter induction are weaker than the printed conjecture, not a claimed solution of it or a priority assertion. It needs no external theorem beyond ordinary cap/cup rank separation and is proved in full here.

## 1. Exact theorem

For integers m>=1 and k>=0, let T be an actual finite GP planar stock with distinct x projections, ordinary cup edge length <=2 and ordinary cap edge length <=m. Assume

    |T| >= binom(m+1,2)+k.

Then there are at least k **distinct terminal labels** q for which T contains an m-edge ordinary cap from some p to q satisfying

    max ordinary incoming cap length at p + max ordinary outgoing cap length at q >= m-1.

All lengths are in edges, and the cap itself has m+1 vertices. The sources need not be distinct and no interweaving order between different source/terminal pairs is claimed.

Call a pair edge L if it universally prepends caps at its later endpoint (no following cup turn), or R if it universally appends caps at its earlier endpoint (no preceding cup turn). Every edge is at least one of L/R, since otherwise two cup turns form a four-point cup. With c_T equal to maximum incoming cap cardinality, an equal-c row consists of L edges (R would increase c). The classical rank count for cup<=2 and cap<=m-1 is binom(m+1,2); it follows directly by distinct two-column incoming ideals in [2]x[m-1] using prescribed-last-edge rank separation.

## 2. Proof by induction on m+k

The k=0 case is empty. For m=1 each point except the first is the endpoint of some one-edge cap, and the required lacing inequality is nonnegative, true. There are at least |T|-1>=k such endpoints. For k>=1 and general m, the cardinality bound prohibits cap max <=m-1, so actual m-edge caps exist.

Let q be the earliest endpoint of any such maxcap, equivalently the earliest label with c_T=m+1. If q has ordinary outgoing cap length >=m-1, any actual m-edge cap ending q is laced. Delete just q; if k=1 we are done. Otherwise the resulting stock still has size >=binom(m+1,2)+(k-1), retains the two cap/cup bounds, and by induction with k-1 has that many distinct laced endpoints. Every such actual witness remains valid when q is restored, since neither incoming nor outgoing cap length can decrease. Add the endpoint q to obtain k, all distinct.

Now assume q's ordinary outgoing cap length <=m-2. Every c_T row 1,...,m+1 is nonempty: the earliest point of c_T>=i precedes the earliest of c_T>=i+1, because the latter's actual incoming cap of at least i edges has an earlier i-vertex prefix ending with rank at least i. Thus the former has rank exactly i. Delete the earliest point x_i of each nonfinal row i=1,...,m, exactly m labels. Denote the remaining actual stock by T'.

Every actual cap in T' of m-1 or more edges starts strictly before q. It cannot start q by its outgoing bound. If it starts at p>q, q->p cannot be R, because R would append to its actual m-edge incoming cap ending q; so it is L, prepending at least one edge to this cap to give a cap with at least m edges starting at q, impossible. For p<q its original c_T(p)=i<=m. Its same-row earliest point x_i is deleted and strictly earlier, and x_i->p is L. If T' contained an m-edge cap, prepend x_i and obtain a forbidden (m+1)-edge cap. Thus T' has ordinary cap length <=m-1. Its size is >=binom(m,2)+k.

Induction on m supplies k distinct endpoints of actual (m-1)-edge caps C in T', each from a source p with incoming/outgoing length sum >=m-2. By the previous paragraph p<q, and x_i C is a genuine m-edge cap in T with the same endpoint and source x_i, where i=c_T(p). Choose an actual maximal incoming cap into p in T', of length r' edges starting z. Then z<=p<q. Its earlier deleted same-row point x_{c_T(z)} universally prepends, giving a true incoming cap into p in T of length r'+1. The original source x_i has the very same c_T as p, hence its incoming length is >=r'+1. The outgoing cap at the unchanged endpoint cannot shorten. Its lifted lacing sum is therefore >=m-1. The distinct endpoints have been preserved, proving the theorem.

The induction terminates on decreasing m+k; if a k is beyond the feasible rank bound in a reduced stock, that premise itself is impossible, not an additional case. No true convex bound is ever lowered or used in this induction.

## 3. Full low R row: a rigorous arbitrary-b anchor consequence

Return to the original signed sector a=2,b,d<=1,K>=b+2, with true convex maximum<=K. Let S={p:c(p)<=b+1}, M=binom(b+2,2), delta=M-|S|, and R={c=b+1}. Assume R has **every** true actual Bheight b,b-1,...,0. Then W=R_b is a low nonwide fullheight anchor, globally unique among nonwide points. As proved in b4-low-anchor-four-row-and-five-row-structural-extension.md §2, the original incoming ideals are exactly I_P(R_h)=(b,b-h).

One must distinguish ordinary outcaps and Bcaps: having only positive direct successors does NOT in general make every subsequent cap edge positive. The transfer below uses a rank inclusion instead.

For every p in S, its ordinary outgoing ideal O_S(p) computed within S is contained in the complement-rotated I_P(p) in [2]x[b]. Indeed if not, some actual incoming and S-outgoing rank cells would be complementary. Their prescribed incoming/outgoing edge witnesses concatenate to an ordinary cup of at least 3 edges if the joining turn is cup, or to an ordinary cap of at least b+1 edges ending in S if cap; both impossible. The latter contradiction holds even if the incoming witnesses involve original labels outside S, because c of the final S label is measured in the full stock. Consequently specifically for this full R row,

    ordinary outgoing cap length of R_h within S <= b-I_P(R_h).second = h.

Delete the low anchor W from S, obtaining T. Its ordinary cup and cap bounds are 2 and b, and |T|=M-delta-1=binom(b+1,2)+(b-delta). A hypothetical overage requires f>=delta+1 complete high columns of ordinary heights 0,...,b-1, so k=b-delta>=1, and at most k-1 ordinary heights have incomplete columns. Apply the distinct-terminal theorem with m=b, k=b-delta. Each actual b-edge cap endpoint lies in original R other than W (its original incoming cardinality necessarily b+1), and each of those row labels has a distinct ordinary height h<b. At least one laced cap endpoint R_h has a complete high column, since there are k distinct terminals and at most k-1 incomplete heights. Its actual source in T has original incoming rank >=b-h-1: lacing gives r_T+h_T>=b-1, and the ordinary outgoing bound just proved gives h_T<=h. Its cap is an actual low prefix avoiding W. Append the real negative high column to produce a genuine Kcap avoiding W. W precedes and lies below all high labels (verified by original low caprank and full Bheight); the fullheight anchor lowercup theorem now gives the forbidden K+1 convex vertices.

Thus **for every b and K, the original sharp upper holds when the original low R row is full in actual heights**. In particular every one of the 28 b4 R5 two-hole signatures is closed, with no enumeration or external ETV theorem needed. The earlier 18 explicit signature proofs remain valid independent routes.

For a nonfull R the transfer only gives O_S firstheight <= b-I_P(R_h).second, which may exceed actual Bheight. This argument makes no claim for arbitrary low/high W when R is not full, nor for the no-W case requiring source/terminal interweaving.

## 4. Genuine counterexample to the naive ordinary-outcap transfer

For every b>=2 take the b+1 old integer labels

    p_i=(i-b, -(i-b)^2), i=0,...,b,

followed by q=(1,100b^3), r=(2,100b^3-1). All projections are distinct. The old labels form a true Bcap of b edges on the negative parabola; their positive slopes are at most 2b-1. Every old-to-new slope is positive and strictly larger than all old slopes, and q->r is negative. Consequently any triple of three old points is cap, any two-old one-new triple is cup, and any one-old two-new triple is cap. All orientations are strict, including the triples involving q,r; no four-cup occurs. No mixed cap contains two old and a new label, so all ordinary caps have at most b edges. Pure positive B caps also have at most b edges. The only negative edge is q->r, with no outgoing B edge at q. Thus the rotated cup budget <=b and negative cup budget <=1 hold (a rotated cup reverses a Bcap and can add at most one original C edge at its source), and all labels lie in S. True convex cardinality <=K=b+3 follows simply from total size.

At p_b=(0,0), the incoming cap cardinality is b+1, so p_b lies in R. Its only direct successors q,r are both B; its true Bheight is one, since q->r is C. But the actual ordinary outgoing cap p_b,q,r in S has length two. Thus the unrestricted implication ordinary low outcap <= actual Bheight of R is false even in the original signed sector. The full-R rank saturation in section 3 is a genuine sufficient condition, not a redundant assumption.

This counterexample is entirely exact integer geometry, not an abstract sign pattern and not a counterexample to the target cardinality bound.