# Incomparable pure-source hole pair: unique complementary class and exclusion of almost all ordinary competitors

This treats a new portion of the three-distinct-demand case with two source vacancies. Work in the ordinary real GP d1 extra-Xcap sector, Xcup≤a, rotated cup≤b, Xcap≤b+1, convex size≤K=a+b. Fix an upset U with precisely two missing boundary types M,N, both nonouter source types, incomparable by ideal inclusion. Small-type vacancies are unrestricted. Suppose an occupied small type D has excess one and neither vacancy is mandatory; their source occurrence cylinders therefore cover all corner choices as complementary half-cylinders.

**Theorem.** Such a D is uniquely determined by M,N. In suitable naming and row notation it has the form

    D=(w^r, v^(j−r), d_(j+1),...,d_b),
    1≤r<i<j≤b−1, 0≤v<w≤a−1, t=w+1,

where the two hole shapes are

    M=W(D)[1..i]+D[i+1..b],
    N=W(E)[1..j]+D[j+1..b],

and E is D with the corner in row r deleted. Their differences are exactly

    M minus N = {(t,r+1)},
    N minus M = {(v+1,l): i+1≤l≤j}.                            (1)

No ordinary mandatory competitor R=(s,M_2,...,M_b), M_2≤s≤a−1, can repeat if i>r+1. No ordinary mandatory competitor R=(s,N_2,...,N_b), N_2≤s≤a−1, can repeat, except for the presently unresolved case

    r=1, s=w, j=i+1.

In other words, a repeated complementary class suppresses the ordinary chains of both holes except the specified edge cases. This does not eliminate the two exceptional plateau candidates or settle the full three-distinct-demand overage.

## 1. Exact complementary shape

By the two-hole corner-cylinder theorem, each hole fixes exactly the first removable-corner bit of D. Let that corner lie at row r, of width w. Both source indices exceed r, and no subsequent corner before their longer index can be fixed. Consequently D rows r+1 up to that longer index are constant v<w. The hole that keeps the corner has a single more cell at row r+1 than the hole deleting it. If the keep-hole index were as long as or longer than the delete-hole index, it would contain the latter. Incomparability therefore implies its index i is strictly smaller than the deletion index j. Writing out the strict changed prefixes gives (1). The earlier row difference determines r,w, the contiguous later vertical difference determines i,j,v, and the common unchanged tail determines the rest of D. Hence D is unique; even if the later difference is a singleton, its row index is greater than that of the first differing cell and cannot exchange the two roles.

## 2. Unified ordinary-competitor connector

For either selected hole L=M or N let k=i or j, and let Z=W(D) or W(E) be its associated outer. In this section require k≥r+2, which is automatic for N. Let R=(s,L_2,...,L_b) be an ordinary mandatory candidate, and suppose it has two actual labels p_R<q_R. The repeated class D has actual labels p_D<q_D. Define the canonical slots below and above L on its own selected source spine by

    B=Z[1..k−1]+D[k..b],
    A=Z[1..k+1]+D[k+2..b].

These are occupied full-width types, because B lies strictly below L and A strictly above L; the other hole is incomparable with L and cannot equal these states. Their differences with R are

    R minus B = {(v+1,k)},
    B minus R = {(u,1):s+1≤u≤a},
    A minus R = {(u,1):s+1≤u≤a}
                union {(u,k+1):d_(k+1)+1≤u≤v+1}.             (2)

Remove the last cell of row k of R to form F. It is a valid ideal, since row k of R is v+1 and the next row has width at most v. It is sink-interlaced with R.

There is a (b−1)-edge nested row-removal cap prefix W(F)→B: remove rows b,...,2 individually. For rows above k+1 the usual canonical tail intervals apply. The row k+1 removal has upper bound F_k+1=v+1 and the row k removal begins at v+1. For each subsequent row lower in the prefix, the target B width agrees with the corresponding R width, and the preceding upper interval endpoint is at most that width plus one. All changes are strict and their cup-coordinate intervals nondecreasing. The last upper bound is s+1.

If s+1>t, every preterminal state has row2=s+1, exceeding both holes' row2 widths, so the entire prefix is present. This always holds for L=M (s≥t), and for L=N when r≥2; for L=N,r=1 it holds if s>w. In the remaining N case r=1,s=w, row2=t is allowed. Here B retains the col-(v+1) strip through row j−1, whereas M retains it through row i only. If j>i+1, every preterminal state contains B and hence has a cell beyond M in that strip; M cannot intervene. N has smaller row2 w and cannot intervene except at terminal B, which is distinct. If j=i+1, precisely the state immediately before the row2 removal equals M, so this last case is excluded from our claim.

For the allowed parameters, if B precedes p_R, their edge is C or high B with exact cup rank s+1 by (2) and the target's outgoing width s. Append it to the full prefix W(F)→B and append C p_R→q_R. We obtain a b+1 cap, hence q_R is a true C-sink. The complete a-cup W(F)→q_R is present by sink interlacing and absence of sink vacancies, giving convex K+1. Thus p_R precedes B, with a B edge of rank (v+1,k), because B has full width and the singleton difference (2).

The selected canonical source suffix B→...→p_D has k−1 cap edges, all present: it lies below L and does not meet the other incomparable hole. Its first B rank has cup coordinate at least v+1, so the edge p_R→B prepends by cap. Append C p_D→q_D. This yields a connector of k+1 cap edges from p_R to q_D, beginning with exact cup coordinate v+1.

## 3. High/low return detour

The prefix Z→A on the selected source spine has b−k−1 cap edges, contains L throughout, and hence avoids both vacancies. Its final rank if any is at most v+1. The actual A label precedes p_R by inclusion and full width. If their edge has low B rank in the row-(k+1) block of (2), it turns cap after that prefix and into the connector, giving b+1 cap edges Z→q_D. Thus q_D is a true C-sink and the full sink cup from Z to q_D exists (Z's inner was simultaneously interlaced with D); convex K+1 is impossible. Hence A→p_R is C or high B of cup rank s+1.

There is another full b−1-edge cap detour W(R)→A, removing rows b,...,2 individually. All changes are strict. Above k+1 use ordinary tail intervals; row k+1 shortens from v+2 to v+1; the remaining row widths of A and R agree, so nondecreasing interval order continues down to row2, whose final maximum is s+1. When s+1>t, preterminal row2 excludes both missing slots. Even in the allowed r=1,s=w case, all intermediate states retain row k+1=v+1>d_(k+1), while M,N have the old D tail there. Hence this detour is wholly present. Appending C or exact high B to p_R and then C to q_R gives b+1 cap edges from W(R). Its complete own sink cup yields the final contradiction.

All actual boundary labels in these constructions belong to U, because the selected spine states contain D, and the detour states contain B, A or R. Only real forced rank-turn comparisons are used. The theorem leaves i=r+1 for M, the single specified N blocking exception, and exceptional plateau candidates. The native checker enumerates every compatible pair in 56 finite dimensions, all ordinary candidates, confirms exact blocking exceptions and every valid row interval and connector length; it is not a physical realization search.
