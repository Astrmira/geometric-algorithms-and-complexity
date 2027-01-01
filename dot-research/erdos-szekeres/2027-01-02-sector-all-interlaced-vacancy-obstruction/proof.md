# All-interlaced source/sink vacancy debts alone leave a central-scale abstract gap

A combinatorial counterexample to a restricted proof mechanism for zero-surplus sector d=1, including its extra-cap D2 subclass. **No geometric realization is asserted.** This bank deliberately satisfies all canonical/interlaced ladder *vacancy count* inequalities but need not satisfy joint actual rank-label/path constraints. The general sector conjecture, and the D2 leading-boundary equivalent, are not refuted.

Use the established notation of C5's full-rank-boundary-dual and word-vacancy-debt packets. For a,b≥2 let p=a−1,q=b−1. Common-small ideals D in [p]×[q] have nonincreasing row widths d=(d_1,...,d_q). There are G=binom(a+b−2,a−1) such ideals. Source slot lattice R_S=[a]×[q], sink slot lattice R_V=[p]×[b]; their total cardinality F=binom(a+b,a). These boundaries are outgoing B rank ideal labels, not our separate incoming ideal model.

## 1. All interlaced ladder paths and debt

An outer isolated type W has inner small type w after deleting the full first row and first column; its full outer row widths are h=(a,w_1+1,...,w_q+1). An interlaced endpoint D for the actual canonical source cap ladder obeys

    h_(c+1)−1 ≤ d_c ≤ h_c−1       (c=1,...,q).

In particular w_c≤d_c and d_(c+1)≤w_c for c<q: the difference D\w is a horizontal strip. Its source slots in order of nested enlargement are

    S_j(W,D) = (h_1,...,h_j,d_(j+1),...,d_q),     j=0,...,q,

where S_0=D. If W exists, actual S_D exists, and arbitrary intermediate slots are vacant, skip them. The type difference blocks in the reversed chain W→S_q→...→S_0 have nondecreasing cup-rank coordinate ranges. Merging consecutive blocks across missing slots preserves this property. Actual B rank pair separation for S+W therefore forces a real strict B cap of length b−k_S, where k_S counts missing S_1,...,S_q. This is the same elementary skipped-ladder argument established in C5's canonical vacancy debt theorem; here it applies to every interlaced W,D by the prior full-rank-boundary-dual interlacing formula, since each row difference has range [d_c+1,h_c] and max of the preceding is at most min of the next. Transpose for actual sink cup ladder V_i(W,D), i=0,...,p, with a−k_V edges when its column interlacing holds. The source and sink interlacings may hold separately.

For a genuine actual same-type C cap track of r_D labels from S_D through middle copies to V_D, appending the r_D−1 negative cap edges to the source cap implies

    k_S ≥ r_D−2

if the full ordinary cap bound is b+1 (extra-cap D2); no sink path is needed for this one-sided inequality. If both source and sink interlaced paths exist for the same W,D, their shared endpoints and opposite strict chord interiors give the actual convex size bound from C5:

    k_S+k_V ≥ r_D−1

at zero surplus χ≤a+b. These are valid necessary vacancy debts. We will show that even imposing them for ALL interlaced endpoints yields a large abstract overage.

## 2. Full-census abstract bank

Occupy all source slots except

    M_S = { (a,d_2,...,d_q) : D in common-small }.

Every member has width a and is therefore outside common-small; no actual small-type endpoint slot is deleted in the abstract census. Since d_2,...,d_q are any nonincreasing q−1 integers in [0,p],

    δ_S=|M_S|=binom(a+b−3,a−1).

Indeed every such tail can extend by a first row (e.g. the maximal allowed p), so no listed tail is spurious.

Encode sink slots by their column heights; if e=(e_1,...,e_p) are the inner outer type W column heights, its outer column heights are (b,e_1+1,...,e_p+1). Delete precisely

    M_V = { (b,e_1+1,...,e_(p−1)+1) : w in common-small }.

These all have height b and hence are outside common-small. The first p−1 inner column-height entries can range over all nonincreasing integers in [0,q]. Consequently

    δ_V=|M_V|=binom(a+b−3,a−2);
    δ_S+δ_V=G    (Pascal).

In this hypothetical census, label every occupied source/sink slot with one distinct actual-role placeholder, and place one hypothetical outer isolated label W_D and one hypothetical middle M_D for EVERY common-small type D. Place no small isolated labels, and no other labels. Every small D has its source and sink slots present, so its putative C track has r_D=3. The abstract count is

    n=(F_S−δ_S)+(F_V−δ_V)+G+G=F+G.

Every canonical and interlaced vacancy debt listed in Section 1 passes:
- For every source-interlaced W,D, S_1(W,D)=(a,d_2,...,d_q) is in M_S; it is not the endpoint S_0. Thus k_S≥1=r_D−2.
- For every sink-interlaced W,D its last slot V_p(W,D)=(b,e_1+1,...,e_(p−1)+1) is in M_V; it is not the endpoint V_0. Thus k_V≥1.
- Whenever both paths interlace, sum ≥2=r_D−1 as required at zero surplus.

The same all-W argument also subsumes the canonical own-inner D ladder. The no-outer canonical two-track bridge of C5, which stipulates both starting slots S_q,V_p occupied, has no additional demand here: V_p is missing for every D, including when it is an endpoint of the hypothetical long left path. If one formulates a weaker vacancy claim counting left endpoints as missing too, that one vacancy already supplies the single r_D−2 needed for r_D=3. No claim is made about the much stronger arbitrary noncanonical coupled paths.

Thus the entire family of these canonical/interlaced path debts admits an abstract overage G, central-binomial scale, not merely a tiny finite counter. In particular no summation or Hall charging theorem based only on these necessary occupancy debts can prove n≤F.

## 3. Boundary-only variant survives the new smaller-corner coupled family

Keep the same vacancies, all source/sink occupancies, and all G outer placeholders. Place a middle M_D only for a boundary small type D touching width p or height q. There are

    G_∂ = G−binom(a+b−4,a−2)

such types (strictly interior small ideals lie in [p−1]×[q−1]). This gives n=F+G_∂, with r_D=3 on the boundary and r_D=2 on other small types. All debts of Section 1 still pass.

The new C5 noncanonical *small-corner enlargement* theorem (independently developed in collaboration with this packet's author; C5 has the stronger arbitrary enlargement variant) starts both actual source and sink ladders at some common-small ideal E strictly enlarged from D in every row and column, with the coordinate intervals ensuring a cap of b−1 edges and cup of a−1 edges. With its C bridge between same-type starting S_E,V_E and right C track, it forces another useful vacancy debt proportional to r_D−2. Its possible endpoint D is strictly interior: if D touches full small width p, its first row cannot be strictly enlarged inside common-small; if D touches height q, its first column cannot be strictly enlarged. In this boundary-only bank, all interior D have r_D=2, so every one of these newer small-corner debts is also vacuous at zero surplus. The abstract overage remains a central-scale fraction of G. This is explicitly only for that stated smaller-corner enlargement class, not all possible genuine noncanonical nested paths or C5's stronger coupled rank filters.

For contrast, the full-census bank of Section 2 is actually excluded by small-corner geometry for a,b≥3 (min dimension two already follows from known sector exact low-parameter result): choose D equal to the single cell and E with row widths (p,2,1,...,1), equivalently column heights (q,2,1,...,1). All these types and source/sink ladders stay strictly in common-small, hence are occupied in that full bank. Source row-removal differences have cup-coordinate ranges 1, ..., 1, [1,2], [2,p], forcing a real B-cap of q; sink transpose forces B-cup of p. The two actual same-type E labels would have a C bridge, as would the actual S_D,M_D,V_D track of length two. One chain consists of Bcap b−1 then Ccap2, other C bridge then Bcup a−1. They have same endpoints and strict opposite chord interiors, giving a convex polygon of size a+b+1, forbidden. This is the maximum-enlargement special case of C5's new theorem; C5 independently developed general E, so no duplicate priority claim is made. It illustrates exactly what geometrically coupled constraints the abstract debts omit. **No physical realization asserted for the boundary-only bank either.**

## 4. Exact controls

The verifier exhausts a,b=2,...,7, all common-small diagrams, all source and sink interlaced pairs, and all simultaneously interlaced pairs. It checks the missing-slot memberships, combinatorial counts and every asserted debt. This is purely combinatorial verification of a necessary-model obstruction, not a planar coordinate simulation.
