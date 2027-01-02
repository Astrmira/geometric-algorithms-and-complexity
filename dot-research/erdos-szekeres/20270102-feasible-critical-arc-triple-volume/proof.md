# Exact unit co-point volume equals the number of geometrically feasible critical-arc triples

## Scope and notation

For any finite actual stock P in the zero-sum plane a+c+d=0 with each coordinate injective, let L_r(x) for r modulo 3 be the ordinary two-coordinate increasing-chain height of roots w with w_r≥x_r and w_(r+1)≤x_(r+1). The original unit body is the union over actual cuts x in the plane of discrete boxes [1,L_0(x)]×[1,L_1(x)]×[1,L_2(x)]. Its cardinality is V.

Use the already established exact unit critical-arc decomposition (critical rank permutation packet): for each role r its finite set F_r consists of ordinary source/target pairs (i,j), including loops, and

    L_r(x) = # { f∈F_r : x_r≤u_f, x_(r+1)≥v_f },

where u_f=P_i[r], v_f=P_j[r+1]. Denote the displayed closed wedge by W_f. This is the existing mixed-difference identity, not a new assumption. No independence or distinctness across role families is needed.

**Theorem.** V equals the total number of ordered role-specific triples (f_0,f_1,f_2) in F_0×F_1×F_2 whose three closed wedges meet in the actual zero-sum plane. In particular, the original co-point count is precisely the combinatorial-geometric inequality that this number is at least |P|. This statement is an exact reformulation, not a proof of that inequality.

## Universal meet and preservation lemma

For a role r and two plane cuts x,y, let

    z_r=min(x_r,y_r),   z_(r+1)=max(x_(r+1),y_(r+1)),
    z_(r+2)=-z_r-z_(r+1).

If the two extremal values come from one cut, z IS that cut. Otherwise the third coordinate is between the two original third coordinates: e.g. x_r≤y_r and x_(r+1)≤y_(r+1) give z_(r+2)=-x_r-y_(r+1), lying between -x_r-x_(r+1) and -y_r-y_(r+1). The opposite case interchanges x,y. Thus every coordinate of z is between the corresponding coordinates of x,y.

Consequently:
1. Every coordinate bound (upper OR lower) shared by x,y is respected by z. In particular any fixed set of other role wedges remains active.
2. Every active role-r wedge at either cut is active at z. Indeed its input only decreases and its output only increases.
3. If both cuts have L_(r+1)≥q, so does z. Choose the original cut with maximal x_(r+1). Its role-(r+1) lower input threshold is unchanged, and its upper output threshold x_(r+2) can only increase since the remaining coordinate x_r decreased. Its entire chain witness is preserved. This argument also covers equality and the case z is an original cut.

Therefore for any domain specified by shared coordinate bounds, optionally restricted further by L_(r+1)≥q, the maximum of L_r equals the number of role-r wedges individually meeting that domain. The inequality “≤” follows from the decomposition. For “≥” choose one actual cut in the domain per individually possible wedge and repeatedly take the meet; all bounds and the optional chain height are preserved, and all chosen wedges end up active simultaneously. If there are no wedges the maximum is zero (the empty domain contributes zero by convention). Finiteness makes this an attained integer maximum whenever positive.

## Three successive exact decompositions

Group body cells first by their second and third coordinates p,q≥1. The number of allowable first coordinates is max L_0 over cuts with L_1≥p and L_2≥q. To combine role-0 wedges while preserving both lower heights, the meet of role 0 works as in the prior plane-meet proof: L_1 is preserved from the cut with maximal c; L_2 is preserved from the cut with minimal a (its required d lower threshold can decrease, because c increases). Hence

    V = Σ_{f∈F_0} |K_f|,
    K_f = {(p,q)≥1 : ∃x∈W_f with L_1(x)≥p,L_2(x)≥q}.

This repeats the earlier exact two-role identity to make the proof self-contained given the arc decomposition.

For fixed f∈F_0 and integer q≥1, the number of p in K_f is max L_1 over x∈W_f with L_2≥q. By the meet lemma with r=1, this is precisely the number of g∈F_1 whose W_g meets that domain. Exchange finite sums:

    |K_f| = Σ_{g∈F_1} max_{x∈W_f∩W_g} L_2(x).

Finally the meet lemma with r=2 and fixed bounds W_f,W_g, without optional rank constraint, makes this last maximum exactly the number of h∈F_2 whose W_h meets W_f∩W_g. Thus summing proves the theorem. All domains and witnesses remain actual plane cuts; no abstract pairwise-only compatibility is substituted.

## Elementary exact feasibility test

For f_r=(i_r,j_r), the intersection W_f0∩W_f1∩W_f2 is the box of coordinate intervals

    lower_r=P_(j_(r-1))[r],  upper_r=P_(i_r)[r]      (r mod 3),

intersected with a+c+d=0. It is nonempty iff every lower_r≤upper_r and Σ lower_r≤0≤Σ upper_r. Necessity is immediate. Sufficiency follows since the sums of a Cartesian product of three closed intervals fill the entire closed interval between the sums of lower and upper endpoints. For integer input one can also give the exact witness
a=max(lower_0,-upper_1-upper_2),
c=max(lower_1,-a-upper_2),
d=-a-c,
which respects all bounds by the same inequalities. Thus the exact arc-product count requires only integer comparisons and three-term sums once the critical arcs are known.

## Controls and boundaries

The native control independently evaluates the original union volume at every vertex of the arrangement of the stock's a,c,d coordinate lines. This is exhaustive: for any positive box witnessed by chains at some cut, the chain witnesses give finite closed upper and lower bounds in every coordinate, so their common feasible polygon in the plane is nonempty compact and has a vertex at an intersection of two coordinate-boundary lines (including segment/point cases). The same chains survive at this vertex. At each replay cut the three actual longest-chain ranks are calculated from the original stock, separately checking the unit wedge decomposition. The feasible-triple count is computed by the interval-and-sum formula and every positive triple gets a constructed actual integer witness. These two independent calculations match on 2386 actual stocks, 21338 roots, 695028 arrangement cuts, 2085084 individual role checks, 99432 candidate triples (68449 feasible, 27970 failing interval overlap, 3013 failing only the sum condition).

Two genuine negative controls delimit tempting stronger injection schemes. The six-point root fixture has actual V=11, but assigning every root to a distinct triple of arcs active **at the root itself** is impossible: roots 2,3,4,5 have candidate sets contained in exactly three triples. Thus one cannot derive the original count by this restricted Hall argument; the extra feasible triples at non-root cuts are genuinely essential. The eleven-point fixture has V=56, but for root 2 no feasible triple can be obtained by choosing independently in each role only the critical arc of its global ordinary starting rank or that of its ending rank (all eight start/end mixtures fail). The full lists are in native.json. Neither fixture is an original count counterexample.

Dependency: existing unit critical rank permutation and exact arc mixed-difference identity (manifest e14256aadbcb0838ec35ab0be9693c222939d3dd84a00bcf8f54d4ff0efb1e56). Earlier plane-meet pair sum d0a0f462b9224bed6b089a15c6f4d14abaaf8bff80ddceee654cddc6878db115 is rederived above. Replay `node native.js`; compare its single output line with native.json.
