# Two arbitrary origin rows: all mixed exact bonuses, inherited locks and bent direct paths

## Theorem

In an actual finite GP no-four-cap legal two-bit weak-anchor stock with saturated tail, regular e<=D, and no positive-offset Sfree/Egap neutral, select **any subset of actual exact vertices supported in at most two regular origin rows u<v**. Other exacts may remain as unselected actual points. There is no restriction on the number of selected exacts in either row, their locked/unlocked interleaving, their offsets, or complete column continuation. Then all selected exact bonuses can be paid simultaneously from actual vacant and double credits, with no capacity reuse. In particular if all exacts of the stock lie in at most two rows, W<=D+1.

This extends the sparse inherited-only theorem to completely mixed source rows, including arbitrarily many no-lock sources before the first genuine lock and bending/merging columns. It is not the arbitrary number of source rows theorem.

Write beta_d=2^(-d-1). For a source row y, let p_y denote its first actual exact with an admissible genuine weak lock (if none, p_y absent), and let b_y=e_(p_y) (or +infinity). The selected exacts with e<b_y are unlocked and called direct sources. Every selected exact with e>=b_y inherits p_y's lock, even if itself unlocked. Its reserved disjoint native-tail interval runs from its next slot through the next selected exact in the same row, or the full infinite remainder if last. Real vacancies pay beta; actual occupied intermediate slots generate native debt beta; the next selected exact generates native debt 2 beta. The sum is the exact bonus and intervals are disjoint. Every native witness in row y has absolute e>b_y; for no p_y there are none.

## 1. Bent direct paths and group accounting

Each direct source follows the previously proved genuine bent-column path: consecutive rows along its current same absolute e, bend into the occupied low prefix's last vertex of the next row only when the first gap is also that row's first missing offset and the column predecessor physically precedes that low-prefix vertex. Every step is real type1, row increases by one, absolute e never increases. The no-lock premise forbids reaching any diagonal zero, by the genuine tight cup (append the next weak anchor when the first step alone reaches a zero). Thus each path ends at an actual missing slot (s,c), with real predecessor z=(s-1,c). Whenever this is the first missing offset of row s, z is after the entire low occupied prefix. All sources ending at that slot are grouped. No direct mass is spent along intermediate visited/skipped slots.

For a fixed terminal slot of column c and original source row y, there is at most one source at each original absolute column j. Its original j satisfies c<=j<b_y. Thus its row's group mass g_y obeys

    g_y <= sum_(c<=j<b_y) beta_(j-y) <= 2 beta_(c-y). (1)

If y=s-1 (adjacent original source), no step or bend could occur before a gap in the immediately following row. There is only that one actual source at absolute c, and g_y=beta_(c-y)=beta_(c-s)/2.

Every group to a nonreserved slot pays its actual vacancy unless a first-gap competition described below requires the exceptional double payment. Distinct target slots are distinct real credits. Since there are at most two origin rows, (1) and the adjacent improvement show every group alone fits its vacancy: an adjacent origin consumes half, the other at most half; without adjacent origin the two largest possible bounds sum to (1/2+1/4) beta_(c-s).

## 2. Only lower-to-higher base conflict is possible

A direct group's requested gap cannot be in its own or an earlier row. A reserved gap conflict therefore can occur only when the lower origin u requests a real missing slot (v,c) in a selected inherited base-tail interval of higher origin v. In particular c>b_v.

The group's actual predecessor z=(v-1,c) must physically follow p_v. Otherwise concatenate any original source's true bent type1 path into z, the true type1 edge z→p_v (next row, nonincrease e), and p_v's genuine lock cup. The final concatenation is a cup because the incoming last edge is type1. Its length to h_R is R-u with R<=e_(p_v)+1<=c<=original e. Also R>=v+2>u+1. This gives a forbidden admissible weak expiry for that original direct source. Hence z>p_v, and p_v's lock applies to this actual witness, of lambda_z=v-1<=v. In particular z>h_R, R<c=e_z and A_p,z>=R.

Convert the whole direct group to this genuine witnessed-debt route, keeping its mass and actual e=c; its **effective origin slot is the actual missing slot (v,c)**. The physical vacancy itself remains reserved for the base-tail assignment. By (1) its mass <=2 beta_(c-u)<=beta_(c-v); hence a virtual effective cell has coefficient at most 1. This includes arbitrarily many bent claims from the same lower origin. Original source row u's native cells at absolute e=c are absent: if there is any original source in this converted group, c<=j<b_u, and all native e>b_u (if no p_u there are no native cells). The same relation also proves no lower native at c=original virtual column even after routes terminate elsewhere.

All such converted virtual cells are at distinct real missing high-row slots. They never duplicate an occupied high native cell. The high origin has no direct conflicts into any later selected base row. Both native and converted debts may reroute through p_r when a terminal inspected low prefix meets that actual locked anchor before selected reserved tails in a source row r. The previous true cup/cap contradiction forces witness x after p_r, and its real lock advances the terminal row. An unselected row has no base reservation, so no mandatory rerouting there. Consequently every scheduled row r obeys effective origin y<=r-2 and actual witness lambda<=y, and terminal credits lie before any selected base reservation.

## 3. Ordinary native/virtual interval Hall (without any 2-zero-tail)

Each terminal witnessed obligation has the usual actual eligibility interval: all occupied eligible prefix targets after its witness up to deadline are actual doubles, and if a first gap occurs before deadline, its one genuine credit can be represented by virtual suffix indices with capacity beta_k/2. For a Hall interval [a,b], consider the jobs whose full eligibility intervals lie inside it. Their actual witnesses follow w_(a-1). Native table entries by origin y and absolute e=r+k have coefficients 1 or2, with coefficient2 only at a real exact; high effective virtual entries have coefficient <=1 at actual missing high-row slots.

If both origins are present put p=2^(v-r), then low weight 2^(u-r)<=p/2; if only one origin the same estimates with lower weight zero apply. The lower native mass in each column is <=p beta_k. On the high row before its first **zero or virtual** entry, every entry is a genuine native. At any native2 the true contiguous native prefix rule (B) excludes all lower same-e entries: the lower actual native witness precedes the high actual exact by equal-e order, yielding the actual cap detour, while the real contiguous high native prefix after w_(a-1) yields the tight cup to that exact. This contradicts E=e at the exact. No lock at the exact endpoint itself is needed. A high1 plus arbitrary lower mass is at most 2p beta_k. Thus all columns before the first zero/virtual satisfy this bound.

If this first special column is zero, its lower mass is at most p beta_m, saving p beta_m. If it is virtual, lower native mass at that column is zero by Section 2, and the virtual mass is itself at most p beta_m, giving the same saving. In the entire later tail each high coefficient<=2 and lower mass<=p beta_k, so excess over the target bound 2p beta_k is at most p beta_k. The geometrically declining tail sum is <=p beta_m, paid by the one saving. If no special column the preceding native bound suffices. Thus total table mass <=2p sum beta_k <=(1/2)sum beta_k, because p<=1/4 in every terminal row. The low-only case follows directly from its coefficient<=2. Ordinary interval Hall therefore holds for all native/virtual jobs. Note this proof does not use a chronological zero tail, which can fail for inherited unlocked endpoints.

## 4. Direct first-gap groups coexist with native/virtual credits

Only direct groups to an actual *first* gap of a row can compete with its reflected obligations. Let that gap be (r,c), a=c-r>0. Every witnessed debt with e>=c has the gap as one actual eligible credit. If all these suffix obligations together with the direct group fit the gap, pay them there; for e<c use the ordinary interval Hall just proved on the real prefix. If no direct group uses that gap, ordinary native/virtual Hall already pays its entire row.

For any origin y with a direct contribution g_y to this particular gap, all its original direct columns j are >=c and <b_y, while its native and effective virtual columns are >b_y. (There are virtual columns only in the high origin, and they are strictly after its p_v.) Native/effective cells each have mass <=2 beta_(e-y). Consequently the combined direct plus all of its terminal witnessed suffix mass has the crucial complementary bound

    g_y + sum_(terminal jobs e>=c of origin y) mass
    <= sum_(c<=j<b_y) beta_(j-y) + sum_(e>b_y) 2 beta_(e-y)
    = 2 beta_(c-y).                                         (2)

The equality for finite b_y uses the geometric series; if b_y=+infinity the second sum is zero. If origin y has no direct contribution, its witnessed suffix alone is at most 4 beta_(c-y); if same-column e=c obligations are absent this improves to 2 beta_(c-y). All bounds are on original actual masses; converted direct groups now occupy effective high missing cells once.

### 4a. Adjacent original direct source

If the gap has an adjacent source z in row r-1, it is the real exact predecessor and contributes beta_a/2. It is physically after the occupied low prefix by the bent-path rule. No terminal witnessed obligation of absolute e=c is possible. Indeed its actual witness x has lambda_x<=effective origin<=r-2, so equal e orders x<z. The saturated current anchor q→x→z is a cap because A_qx>=r and x→z true type1 A= r-1. But q's tight cup to h_r followed by the real low prefix and z (the last edge real type2) has length e_z-lambda_q; E_z=e_z rules out both. This applies to ordinary and converted witnesses.

An adjacent source origin has no terminal reflected obligations in that row. There is at most one other, lower origin y<=r-2. If it also direct-pays here, (2) bounds its combined suffix contribution by 2 beta_(c-y); otherwise absence of e=c bounds its suffix by the same amount. This is <=beta_a/2. Thus all suffix debts plus adjacent direct fit the actual first gap. The same proof handles just one origin.

### 4b. No adjacent source

All origins contributing direct or witnessed debt have y<=r-2. If only one origin exists in the row, (2) yields <=beta_a/2. If both u,v contribute direct, (2) gives total <=(1/2+1/4) beta_a. If only higher origin v directly contributes, its bound <=(1/2) beta_a and lower origin's witnessed suffix <=4 beta_(c-u)<=(1/2) beta_a. Thus both cases fit.

It remains when **only lower u contributes direct**. If r>=v+3 (or no eligible high witnessed debt), the high suffix <=4 beta_(c-v)<=beta_a/2, and low combined <=2 beta_(c-u)<=beta_a/4. So again fit.

The single critical configuration is r=v+2, only lower u directly pays this first gap, and high-origin terminal witnessed obligations are possible. Let z=(r-1,c) be the common actual terminal predecessor of the direct group. It follows the entire occupied low prefix by the bent-path procedure. Regardless of whether z is itself an exact, the cap/tight-cup contradiction of 4a excludes every terminal witness of e=c **if z is Efree (E_z=e_z)**. The proof there used only E_z=e_z, not S_z=lambda_z. If Efree, high suffix then costs <=2 beta_(c-v)<=beta_a/2 and low combined <=beta_a/4, hence fit.

Otherwise z has E-gap. Since z's positive offset is a+1 and positive Sfree/Egap neutrals are excluded, z is a genuine double. Its own physical credit is beta_(a+1)/2=beta_a/4. Pay this entire lower direct group from z's actual double credit instead of its original gap. Its mass g_u<=2 beta_(c-u)<=beta_a/4 by (1) and u<=r-3. The first gap now has no direct claimant, so its native/virtual obigations use ordinary Hall from Section 3.

### 4c. The exceptional predecessor double is genuinely unused

Here lambda_z=r-1=v+1, not a selected source row, so its credit is never part of any selected base-tail allocation. At terminal row v+1, only lower-origin u native debts can occur (any effective high origin, including converted virtuals, starts at least v+2). Choose all jobs in every terminal row <=v+1 to be paid by their **own deadlines** rather than arbitrary Hall flow: with at most one eligible native origin, each actual absolute column has at most one native job of coefficient<=2, so its mass <=beta_k/2 at its own deadline k. For k before the first gap this deadline is an actual eligible double; for k at/after the gap its prescribed virtual slot is part of the one gap. Direct first-gap payments at such earlier rows fit with these deadlines by 4a and 4b (only one eligible native origin), since those arguments bounded the total of every e>=c obligation, regardless of its precise virtual assignment. No earlier special double diversion is required because the sole critical case r=v+2 lies later.

For the exceptional group from u, some original source j>=c was a direct source, so b_u>j>=c; every actual u-native absolute e>b_u, hence no earlier terminal native deadline is e=c. Consequently z's own credit was not used in that fixed deadline payment at row v+1. Different exceptional groups cannot reuse this z: its (lambda,e) determines the unique next-row gap (r,c), and all sources targeting that slot were grouped once. Other direct groups normally use actual vacancies, not double credits. Thus the exceptional double payment is independent of all earlier/native/other credit allocations.

## 5. Global conservation and exact scope

Each selected inherited exact bonus was distributed once through disjoint own-row tail allocations. Each selected direct source's whole bonus traveled once along its finite bent path, then either paid its actual nonreserved vacancy, got converted to one witnessed effective high virtual cell, or used the one exceptional available predecessor double. Every native and converted witnessed obligation advances finitely and is paid once, at a distinct-capacity actual double or first-gap credit with the simultaneous bounds proved above. No real gap used for a base-tail payment is also used by direct payment or terminal reflection. The only special double is unused by all other chosen payments. Therefore total selected bonus is covered by actual credits; if selected sources are all exacts, W_regular<=D and saturated tail1 gives W<=D+1.

The theorem does not extend to three or more arbitrary selected source rows by the same argument: two lower origins may exceed half the high-row weight, multiple independent native source rows can use the exceptional predecessor double's deadline, and several converting origins can create further virtual-prefix interference. Positive Sfree/Egap neutral was excluded so the exceptional E-gap predecessor is a true double; no claim is made when it could be neutral with no such credit. These are genuine remaining steps.
