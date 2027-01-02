# Mixed direct-column and weak-lock payment for the single-exact-per-row family

## Statement

Let an actual finite GP no-four-cap legal two-bit stock have every regular weak zero h_r (E=e=lambda=r,t=1), saturated two-point tail, and e<=D for all regular vertices (or valid full-tail padding). Assume:

* Each regular row has at most one actual exact (bits00).
* There is no positive-offset S-free/E-gap neutral.
* Classify each exact as **locked** if it has any admissible actual weak expiry, meaning a true cup to h_R of length R-lambda_q with lambda_q+2<=R<=e_q+1; otherwise call it **unlocked**. The existence of an admissible expiry is not required for all exacts.
* The following specific ordering condition holds. Consider direct first-same-column holes of unlocked exacts, grouped by their physical vacant slot. If such a hole (r,c), offset a=c-r, lies outside the base tail of every locked exact in row r, is that row's first missing offset, and has an unlocked direct source z in the immediately preceding row r-1, require that z occur physically **after the last occupied row-r prefix point w_(a-1)**. This condition is automatic for a=1 (proved below), but is not asserted automatic for a>1.

Then the original weighted inequality W<=D+1 holds. The result permits genuine nonharmless unlocked exact sources and their conflicts with locked tails, unlike the previous valid-lock-only theorem. It still has a substantive single-exact and first-hole ordering restriction; neither is claimed universal.

## 1. Base allocations for locked rows and column obligations for unlocked rows

Let beta_d=2^(-d-1). A locked exact q at offset d allocates its surplus beta_d to the entire tail of that row. Each vacant later slot pays its beta; each occupied native later slot x generates one debt of mass beta_(e_x-lambda_q) under anchor q. There is no second exact in that row, so no mass-2 endpoint debt. These base allocations are disjoint across rows. The chosen admissible lock expiry R provides a genuine saturated tight cup q to h_R; true type2 q→x gives A_qx>=e_q+1>=R. Its lock places x strictly after h_R, and e_x>=R+1. Each native debt is assigned immutable **effective origin** y=lambda_q=lambda_x and absolute column e_x. Initial R>=y+2.

Every unlocked exact q, original row y and absolute column c=e_q, has at least one missing same-column slot at some intermediate row y<r<c; otherwise its intact same-column cup to h_c and genuine extension to h_(c+1) supply an admissible expiry, contradiction. Choose its first actual missing slot in that column. Send its entire bonus beta_(c-y) as one direct column claim there. No unlocked row makes any base-tail allocation. For a group targeting one physical vacancy (r,c) the original rows are distinct and <r, and their total direct demand is at most

    sum_{y<r} beta_(c-y) <= beta_(c-r).

A group may be paid at that genuine vacancy if it does not overlap a locked base tail in row r; such direct payments can later compete with reflected terminal debts only if that vacancy is the first missing offset. The next two sections resolve both types of interaction.

## 2. Convert a direct/locked-tail conflict to a genuine virtual-origin debt

Suppose a group of unlocked direct claims at physical vacancy (s,c) encounters a locked exact p in row s whose offset e_p-s is strictly below that missing offset, i.e. e_p<c. The vacancy lies in p's base tail and therefore cannot be independently used by those direct claims. Since each source q targeted its first same-column gap, there is an actual occupied column predecessor z=(s-1,c) (z=q if its original row is s-1). Consecutive equal-e column vertices increase lambda and physical x and their edges are genuine type1.

Claim that z must be strictly **after** p physically. Otherwise q's contiguous equal-e chain to z, then the edge z→p with nonincreasing e (genuine type1), followed by p's real tight weak expiry h_R, would form one true cup. The initial chain reaches p in s-lambda_q edges, its final edge into p is genuine type1 so the first turn into p's expiry cup is also genuine, and the concatenated length is R-lambda_q. Since p's admissible expiry satisfies s+2<=R<=e_p+1<=c, this would give an admissible weak expiry for the original saturated q, contradicting its unlocked classification. Thus z after p. The genuine lock from p to h_R, with lambda_z=s-1<s, forces z after h_R and c=e_z>=R+1. The actual A_pz>=e_p+1>=R.

Redirect the entire direct group as a single witnessed debt under anchor p using actual immutable witness z and **effective origin s** (the row of the occupied-by-credit virtual slot), preserving absolute column c. Its mass is at most beta_(c-s). Its actual witness lambda_z=s-1 is below this effective origin; its initial R>=s+2. The locked base payment of the original vacancy is kept, while the redirected group no longer uses that vacancy, avoiding any reuse. There is at most one virtual debt per actual missing slot in a locked base row. Since no more than one exact lies in any row, all actual native debts have distinct occupied slots and all virtual debts have distinct missing slots. Consequently every pair (effective origin y, absolute column b) has at most one debt, of mass <=beta_(b-y). Every effective origin is a locked row. Direct payment origins, by contrast, are exclusively unlocked rows, disjoint from all effective debt origins.

## 3. Forward reflection and terminal double credits

Route both native and virtual witnessed debt just as in the actual saturated weak-lock reflection argument. At a scheduled row r, its effective origin y satisfies y<=r-2, its actual witness x has lambda_x<=y, e_x=b>r and lies after h_r, and its saturated current anchor q has a real tight cup to h_r and A_qx>=r. Scan the actual occupied row-r prefix through offset k=b-r, stopping at its first gap. If the unique local exact is locked and appears in this scanned prefix, then the usual tight cup/cap argument forces that exact before x (otherwise E=e is contradicted), so use its real admissible lock and reroute the same debt unchanged to a strictly later row. This remains valid for virtual witnesses because their actual lambda is still <=effective origin<current row. If the local exact is unlocked, do NOT reroute; that row has no locked base-tail occupancy, so its later vacancies are not reserved by any base source. All scheduled debts advance strictly and remain below their own absolute e, so termination is finite.

For a terminal debt with no missing slot through k, the actual occupied offset-k target w is after x by equal-e order and larger lambda. Then x→w true type1 A=r, which combined with A_qx>=r supplies the real cap q,x,w. The true saturated tight cup through h_r and row prefix to w forces E_w=e_w+1. It is therefore a real double by hypothesis, whose credit is beta_k/2. All such fixed-(r,k) debt demands are at most

    sum_{y<=r-2} beta_(r+k-y) <= beta_k/2,

because effective origin cells are unique and baseline-sized. Double credits are not used by base or direct hole payments.

If the terminal debt encounters a first vacancy offset a<=k, it is paid from that actual vacancy. It cannot have been used in a locked local base tail, since any preceding locked exact in the filled prefix would have triggered reroute. It may, however, have genuine direct column claims from unlocked rows. These are resolved next.

## 4. Combined terminal-first-hole capacity with real direct payments

Fix an actual first row-r gap (r,c), a=c-r. All terminal debt witnesses allocated here have absolute e>=c. A locked effective origin y<=r-2 contributes across all such columns at most

    sum_{k>=a} beta_(r+k-y) = 2 beta_(c-y).

An unlocked direct origin y<r contributing to this particular physical hole has one exact and contributes exactly beta_(c-y). No row contributes in both roles since every effective debt origin is a locked row and every direct source row unlocked.

If there is no direct source in row r-1, all origins in either role satisfy y<=r-2, and total demand is bounded by

    sum_{y<=r-2} 2 beta_(c-y) <= beta_a.

This is the actual vacancy's credit. No further restriction needed.

Otherwise let z=(r-1,c) be that adjacent unlocked direct source, necessarily the actual column predecessor. Its own demand is beta_(c-(r-1))=beta_a/2. Under the stated ordering condition, z is physically after the last occupied lower prefix point w_(a-1). We show there can be **no terminal debt to this gap of absolute e=c**. If there were, its actual witness x has lambda_x<=effective origin<=r-2<lambda_z and equal e=c, so x<z by equal-e order. With its saturated current anchor q, take the genuine tight cup to h_r, then the occupied row-r prefix through w_(a-1). Append z (physically later with smaller lambda than w_(a-1)), a genuine type2 edge, hence a true cup turn. This yields a real cup length

    (r-lambda_q)+(a-1)+1 = c-lambda_q.

But q→x has A>=r, and x→z is true type1 with A=lambda_z=r-1; thus q,x,z is a real cap. The exact z is E-free and q saturated, so the legal pair margin cannot allow both that tight cup and cap. Contradiction. This uses the actual x even for a virtual debt, so the smaller actual lambda is sufficient.

Hence every terminal debt to this particular gap instead has e>=c+1. For every locked lower origin y, its total is now at most sum_{k>=a+1} beta_(r+k-y)=beta_(c-y), exactly the same bound as a lower unlocked direct source. Their roles are disjoint; lower origins y<=r-2 contribute at most beta_a/2 in total. Combined with the adjacent direct source beta_a/2, the actual hole credit suffices.

Why the ordering condition is automatic for a=1: the predecessor z of any unlocked direct source whose first gap is in row r must occur after weak h_r. Otherwise the true equal-e column prefix to z, then nonincrease-e type1 into h_r, followed by one genuine edge to h_(r+1), supplies an admissible expiry r+1<=c+1, contradicting unlocked classification. In particular this applies to z itself when it is the adjacent direct source. When a=1 the last lower prefix point is precisely h_r, so the condition holds.

## 5. Global result

Every original exact bonus was either allocated to its disjoint locked base vacancies/native debt or sent as a direct column claim. Every conflicting column group was redirected unchanged as a unique virtual-slot debt instead of spending a reserved vacancy. Every rerouting advances finitely and preserves its mass/effective origin/actual witness; every terminal debt and every remaining direct group is paid within actual double/vacant capacities by sections 3–4. Direct groups targeting other (nonfirst) unreserved vacancies cannot overlap terminal first-hole payments. Base-tail vacancies are used exactly once, and all converted direct groups no longer consume them. Thus total exact bonus is at most actual credit. The two-bit identity yields W_regular<=D and saturated tail adds1.

This proves a genuine joint no-lock/lock theorem for the stated single-exact and local physical ordering condition. The actual 16-point q/p conflict control (../es-no4cap-direct-lock-tail-collision-control) belongs to this setting and realizes a nontrivial virtual-origin reroute. It does not prove the multi-exact case, arbitrary neutral reserves, or the ordering condition for higher first-gap offsets automatically.
