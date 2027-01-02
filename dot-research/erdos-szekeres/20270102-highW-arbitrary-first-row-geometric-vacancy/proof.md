# The geometric vacancy-cover criterion without first-row fullness

This extends highW-incomplete-height-vacancy-cover-criterion.md and highW-vacancy-actual-matching-depth-loss-constraints.md to arbitrary missing first-high-row slots. It is a necessary actual-geometric inequality under the high-W overage, not a complete proof of the general overage impossibility.

Keep the original true signed a=2,b>=2,d<=1,K>=b+2 sector and true convex maximum<=K. Let W be high nonwide fullheight b. Put S={c<=b+1}, R={c=b+1}, M=binom(b+2,2), delta=M-|S|, and assume |P|>M+b(K-b-2). Let D be the set of actual ordinary low R heights 0,...,b-1, I the heights whose ordinary high columns are incomplete, a=|D∩I|, and let Q be the original nonwide R and high labels except W.

For each p=R_h define ell(p) as the maximum number of edges of an actual positive cap ending p within Q. This equals the maximum length minus one of a sequence ending p increasing in both x and y, since every positive edge from a nonwide point universally prepends and hence any such sequence is an actual positive cap. In particular ell(p)>=J(h), the number of original R predecessors.

If u is a complete ordinary height, denote by z_u its actual point in first high row c=b+2. No fullness of this first row is assumed.

## 1. The extended physical graph

Define a bipartite graph G* whose left side consists of **all** ordinary heights u∈{0,...,b-1}, and whose right side is the actual complete matched R heights h∈D\I. Use the actual coordinates and depth condition to include (u,h) exactly when

    h < u <= b-1-ell(R_h),
    and either u∈I or (u is complete and z_u strictly precedes R_h).

Then a viable original overage requires

    a + nu(G*) >= b-delta+1,

where nu is the ordinary bipartite matching number. This is equivalent to leaving at most d2=delta-(b-|D|)-1 unmatched complete right labels. Unlike the height-only full-first-row interval graph, we do not assert this more general graph is always order-uncrossable; the incomplete-left and complete-left conditions may interact differently.

## 2. Proof by locating a real maximum low cap

If the inequality fails, delete from S all original R_h for h∈D∩I. Use a minimum bipartite vertex cover of G* for the remaining deletions: a right choice h removes that actual original R label; a left choice u removes the earliest original low label of incoming cardinality b-u, if such a row exists. These categories are disjoint because the last rows have cardinalities at most b, never b+1. The number deleted is at most a+nu<=b-delta. Hence the remaining real low stock T has size at least binom(b+1,2)+1 and ordinary cap<=b, cup<=2 edges.

Find an actual single-laced b-edge ordinary cap C in T by the independent single-laced theorem. Its terminal p=R_h is retained original R and has a complete matched height. Write r=c_P(v)-1 for the original incoming cap edge length at its source v, r_T for that actual rank in T, and t for the actual ordinary outgoing cap rank at p in T. We have r>=r_T, r_T+t>=b-1.

If r+h>=b-1, append the true complete height-h high C column: a W-avoiding actual Kcap with a qualifying source and final height, contradicting the anchor lowercup.

Otherwise let u=b-1-r>h, so t>=u. If ell(p)>=b-u, prepend a witnessed depth-ell(p) positive cap prefix (in Q, thus all its labels strictly before p except p itself) to the actual t-edge ordinary outgoing cap from p in T. Its final positive edge universally prepends to the suffix at p, giving a genuine cap of length >=b ending S. Hence exactly b or already impossible; its terminal lies in retained original R and is complete. Its source has c>=b+1 and is not W. Appending the genuine complete high column yields another anchor-contradicting actual Kcap.

If ell(p)<b-u and u is complete with p<z_u, their edge must C because p is nonwide of actual smaller positive height h. Append this real edge and the rest of the height-u complete column to the original actual cap C. It qualifies at final height u and avoids W, contradiction.

In every remaining case (u,h) is an edge of G*. A right cover choice would have removed its actual terminal p. A left choice would have removed the earliest original low label of c=b-u=r+1, necessarily existing since the actual source v has that rank. The retained source v then strictly follows that deleted same-row point and its positive L edge prepends the genuine b-edge cap to give b+1 edges ending original low. Both are contradictions.

All final complete columns used have an actual node in W's own original row following W, so their final top strictly follows W, making the high fullheight-anchor criterion applicable. The proof has not altered the true convex cardinality bound through a deletion.

## 3. Actual witness matching and first-row missing-slot slack

More strongly, delete just the a original incomplete-height R labels. The remaining size is binom(b+1,2)+k for k=b-delta+1-a. The independent ordinary laced matching theorem supplies k actual laced b-edge caps of distinct sources and terminals. Their original source r values strictly increase in source order (their connecting edge cannot L, else length b+1 ending low); hence their u values are distinct. The contradictions in §2 imply that every one of these real caps must correspond to an edge of G*. Its witnessed slack satisfies

    t>=u+(r-r_T),       ell(p)+t<=b-1.

Suppose that its left u is itself a **complete** high column. Necessarily z_u precedes p in this bad case. Let L_1(u) denote the number of absent ordinary first-high-row slots with heights j>=u. Every occupied first-row ordinary node of height j>=u precedes p: those with larger height precede z_u in the same-c L row. Their actual positive-L chain to p has b-u-L_1(u) edges (last edge is positive L since it reverses original c). Neither W nor p is counted as a first-row ordinary node. Therefore

    ell(p) >= b-u-L_1(u),
    0 <= r-r_T <= b-1-ell(p)-u <= L_1(u)-1.

In particular a **complete** high height u can occur as a bad actual matching target only if there is a **real absent first-row ordinary slot at some height >=u**. With exactly one such slot in the interval, every such cap has t=u, r_T=r and ell(p)=b-u-1. This is an exact original geometric saturation condition.

For a full first high row, L_1(u)=0 for all u; therefore every complete-left edge is impossible (its depth prefix alone rules it out). The theorem then recovers the previous physical vacancy graph G_ell. No unrestricted quantitative bound on nu(G*) in terms of the number of holes, or full signed-sector solution, is asserted.