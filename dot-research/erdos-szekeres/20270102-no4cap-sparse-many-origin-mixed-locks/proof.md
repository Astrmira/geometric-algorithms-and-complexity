# All mixed exact bonuses on arbitrary sparse origin rows (including bends and multiple conversions)

## Theorem

Take an actual finite GP no-four-cap legal two-bit weak-anchor stock with saturated tail, regular e<=D, and no positive-offset Sfree/Egap neutral. Select any subset Q of actual exact vertices, and let Y be its origin-row set. Assume

    for every y in Y,  sum_(z in Y,z<y) 2^z <= 2^(y-1).             (S)

Then every selected exact bonus is payable from actual vacant and double credits simultaneously and without reuse. Arbitrary numbers and interleavings of genuinely locked and unlocked exacts are permitted in each selected row. Thus W<=D+1 whenever the whole stock's exact-source rows satisfy (S). The row set may have arbitrary size: every pairwise nonadjacent set satisfies (S), and its only possible adjacent pair can be its bottom two rows (this latter property also suffices). This generalizes the two arbitrary origin rows theorem and the previous inherited-only sparse theorem to arbitrary sparse mixed source rows, including arbitrarily merging bent paths and locked-tail collisions.

We reproduce the essential proof rather than using empirical Hall passes. Write beta_d=2^(-d-1).

## 1. Base partitions, true direct paths and effective virtual conflicts

For each selected row y define p_y as its first actual independently locked exact (not necessarily selected), b_y=e_(p_y), or b_y=+infinity if none. Here a genuine lock is a tight cup q→h_R of length R-lambda_q with lambda_q+2<=R<=e_q+1. Every selected exact with e<b_y is unlocked and uses the actual bent direct column path. Every selected exact at/after p_y inherits its true weak lock, assigning its own bonus along the disjoint actual tail through the next *selected* exact in this row: unit beta debts from actual occupied intermediate witnesses, actual vacancy payments beta, endpoint debt 2 beta at the next selected exact, or entire tail for last. Every native witness of this row has e>b_y. Each actual witness contributes at most one native debt; all actual base reservations disjoint.

The direct path follows genuine consecutive-row type1 steps in its current absolute column until an actual gap. If this is the row's first missing offset and its real predecessor z occurs before the end of the occupied low prefix, bend by one authentic type1 step into that low-prefix last vertex (absolute e decreases by one), then continue at the new column. An unlocked exact cannot reach any diagonal zero by such a true cup (append the subsequent weak edge if only one step), so this finite monotonically advancing path stops at a positive missing slot (s,c), with actual predecessor z of states lambda=s-1,e=c. If the gap is first, z physically follows the whole occupied low prefix. Group all direct claims targeting this real slot.

For each original source row y<s, its contribution g_y to one group satisfies

    g_y <= sum_(c<=j<b_y) beta_(j-y) <= 2 beta_(c-y),                (1)

because each original absolute j is unique in row y, and bending does not increase it. If y=s-1 only one direct source at original column c can reach the gap immediately, and its amount is beta_(c-y)=beta_(c-s)/2. By (S), if an adjacent source row occurs, all lower original contributions sum to at most beta_(c-s)/2. If no adjacent source, highest possible origin y<=s-2 gives total of origin weights no more than (3/2)2^(y-s)<=3/8 of gap baseline, and total direct mass <=3/4 beta_(c-s). Thus each direct group alone fits its true vacancy.

If a direct group's target gap (s,c) belongs to a selected base-reserved tail of row s, then p_s exists and c>b_s. Every original group source y<s is unlocked. The actual path predecessor z must physically follow p_s: if z<p_s, append the true type1 edge z→p_s (next row, e decreases), then p_s's genuine lock; the resulting true cup supplies an admissible weak expiry to that original direct source, since R<=b_s+1<=c<=original e and R>=s+2>y+1. This is a contradiction. Hence p_s's lock applies to z (lambda=s-1, actual x after anchor), and every group's mass can be converted unchanged into one genuine witnessed debt with **effective origin slot (s,c)**, actual witness z. Its mass is at most

    2 sum_(y originally contributing) beta_(c-y)
       <= 2 beta_(c-s) sum_(y in Y,y<s)2^(y-s)
       <= beta_(c-s)                                         (2)

by (S). The physical gap remains reserved for the original base allocation; the converted virtual mass occupies the missing effective slot rather than an actual occupied one. All effective virtual slots are distinct and have coefficient <=1. A direct group may contain multiple original sources and multiple original columns from any lower row, but (1) and (2) remain true.

All virtual cells in effective row y have e>b_y, because conversion is only into a real reserved interval after a selected inherited exact of that row. This gives the key **column separation**: if row y contributes any direct mass to a particular target absolute column c, then c<=original e<b_y. That row has **neither native nor effective virtual debt with e=c** anywhere, and all modifications of terminal schedule preserve e. This observation applies also to the actual original contributor rows of any converted virtual group.

All native/converted duties initially use their true row anchor p_y (effective y for virtuals) and its real admissible expiry, hence scheduled r>=y+2, actual witness lambda<=y and x>h_r, e_x>r, A_anchor,x>=r. If a later inspected low prefix reaches p_r of a selected row before its reserved tail, reroute through its true lock: the tight cup via h_r and real prefix plus a cap through witness x excludes x<p_r by E_p=e_p; thus p_r<x and its actual weak lock advances the schedule. It need not be a selected exact. If no active reservation in a row, no reroute is required. Every duty terminates finitely at an eligible group of real double prefix credits or the first actual gap. All these sinks precede any active base reservation in that row.

## 2. Ordinary joint native/virtual interval Hall

Fix a terminal row r and a Hall interval [a,b] of sink offsets. Take only witnessed debts with full eligibility interval contained in [a,b]. The real first gap, when applicable, is represented by virtual suffix sinks each of capacity beta_k/2, with total equal to its one actual vacancy. Every genuine witnessed job's actual x follows the real w_(a-1), its deadline is k=e_x-r, and every real occupied eligible index is an actual double.

Index the job table by effective origin y and column k, entry coefficient m_yk relative to p_y^* beta_k where p_y^*=2^(y-r). Native coefficients are1 or2, latter only at actual exact endpoints. Virtual coefficients <=1 at actual missing slots. Let y0 be highest represented origin, p=2^(y0-r)<=1/4. Then all lower origin weights sum to <=p/2 by (S), even if only a subset is represented. In every column their ordinary total mass is at most p beta_k.

Before the highest row's first zero or virtual cell, its occupied prefix is entirely real native witnesses. At a native1 column, lower total plus this high cell is <=2p beta_k. At a native2 cell, actual E-saturated exact x excludes every lower same-e witness by the real contiguous native prefix rule: a lower witness x' has actual lambda<=its effective origin <y0, hence x'<x by equal-e order. Its current saturated anchor and x'→x true type1 make a cap; the actual tight cup via h_r, w_(a-1), and the genuine complete high native prefix makes the tight cup to x. Contradiction at E_x=e_x. This proof works for lower converted virtual as well as ordinary native witnesses, since their actual lambda is no greater than their effective lower row. Thus every column before the first zero/virtual obeys bound 2p beta_k, without any 2→0 requirement.

At the first zero m lower total <=p beta_m, saving p beta_m. At the first virtual m, let Z be all original lower source rows contributing to that *physical missing slot*. Its converted mass is <=2 sum_(y in Z) p_y^* beta_m by (1). Every contributor row y in Z has zero native or effective virtual at this absolute column by the column separation in Section1. Thus the sum of the high virtual and all remaining lower cells is <=

    2 beta_m (sum_(y in Z) p_y^* + sum_(other represented lower y) p_y^*)
       <= p beta_m

using (S) for the complete original selected row set (contributors need not themselves be represented in this Hall table). Again save p beta_m. After the first zero/virtual, arbitrary high coefficients<=2 and total lower<=p beta_k can exceed 2p beta_k by at most p beta_k. All later excess sums to <=p beta_m by the geometric tail. If no such special column, no tail correction needed. Hence total table mass <=2p sum beta_k <=(1/2) sum beta_k, exactly interval-credit capacity. Interval Hall proves all witnessed jobs payable simultaneously in absence of direct competition with the first gap.

This argument allows virtual gaps of full coefficient1 and arbitrary many original contributor rows: the lower same-column absence, rather than an artificial half-virtual assumption or physical fake cup, is what pays the virtual-prefix loss.

## 3. Direct first-gap competition and the predecessor-double repair

Let a nonconverted direct group target actual first gap (r,c), a=c-r. Other nonfirst direct gaps are separate physical credits, and reserved-tail conflicts were already converted. Every terminal witnessed job with e>=c has this same actual first gap available; if their total together with the direct group fits beta_a, pay them there, and pay all e<c jobs by ordinary prefix interval Hall.

For any original row y contributing direct mass g_y to this particular gap, all those original columns j lie in [c,b_y), whereas every native/effective virtual cell of effective row y has e>b_y and coefficient at most2. Thus the combined demand from this origin and its own witnessed effective suffix is at most

    sum_(c<=j<b_y) beta_(j-y) + sum_(e>b_y) 2 beta_(e-y)
       = 2 beta_(c-y).                                      (3)

If b_y infinity the second sum is empty and the equality is the infinite geometric sum. For a row with no direct contribution its witnessed suffix alone is at most4 beta_(c-y), improving to2 beta_(c-y) if e=c is forbidden.

**Adjacent direct original source.** Its mass beta_a/2 uses one genuine exact predecessor z=(r-1,c) after the whole occupied low prefix. Every terminal witnessed job with e=c is impossible: its actual witness lambda<=effective origin<=r-2 hence equal-e before z, gives cap from its current saturated anchor through that witness to z, but the anchor's tight cup via h_r, actual low prefix and last true type2 edge into z yields cup of length e_z-lambda_anchor. E_z=e_z contradicts. This reasoning also works if z is any positive Efree point, not necessarily an exact. All other origin rows lie below r-1, and by (S) their total scaled weight <=1/4. Each their combined direct+suffix contribution is now <=2 beta_(c-y), whether directly paying via (3) or not via absence of e=c. Sum <=beta_a/2; with adjacent source's half, fit the gap.

**No adjacent direct source.** All direct and terminal origins are <=r-2. Let v be largest selected row <=r-2 and p=2^(v-r)<=1/4 (v must exist if any demand). If v contributes direct, its combined amount <=2p beta_a and all lower amounts <=4(p/2)beta_a=2p beta_a. Thus <=4p beta_a<=beta_a. If v does not directly contribute and v<=r-3, the combined bound <=4*(3p/2)beta_a<=3 beta_a/4. The remaining case is v=r-2, v not directly paying, and nonempty lower direct group. Let z be its actual predecessor in row r-1=v+1, after real low prefix.

If z is Efree, the same actual cap/tight-cup contradiction above excludes e=c terminal witness jobs. By (3) all origin combined suffixes cost at most2 beta_(c-y), so total <=3p beta_a=3 beta_a/4.

If z is E-gap, exclusion of positive Sfree/Egap neutral makes it a genuine double (offset a+1). Pay the entire direct group from its actual own predecessor-double credit beta_(a+1)/2=beta_a/4, rather than the requested first gap. We verify this credit jointly with existing payments below. The first gap no longer has a direct claimant, so its witnessed jobs use ordinary Hall Section2.

## 4. A fixed deadline layer at exceptional predecessor rows; no duplicated double credit

Pre-designate every terminal row j such that j-1 is a selected origin as a deadline-payment row. Any witnessed effective origin in row j must satisfy y<=j-2; hence (S) at selected j-1 gives

    sum_(eligible origin y<=j-2) 2^(y-j) <= 1/4.

With coefficient at most2 per effective origin/column, all witnessed jobs at a deadline k cost <=beta_k/2, just the individual virtual or real deadline capacity. Assign every witnessed job there at its own deadline k (or corresponding virtual slot of first gap). The deadline actual target is eligible: if occupied and before gap, equal e and higher terminal lambda place it after the witness; if beyond first gap, that virtual index is eligible. If there is ordinary direct first-gap competition, the already proved sum bounds suffice unchanged because they covered *all* e>=c jobs. In a designated deadline row a critical no-adjacent v=j-2 with lower direct group cannot arise: j-1 and j-2 would both be selected, and any lower direct group requires another selected y<j-2, giving at selected j-1 a sum of lower weights strictly larger than its half, violating (S). All other first-gap cases in Section3 apply. Thus the deadline schedule is independent of future exceptional repairs.

Now exceptional predecessor row j=v+1 indeed satisfies the designation because v is selected. It is **not itself a selected origin**: the lower direct group is nonempty, so selecting both v and j would violate (S) at j (adjacent v alone exhausts half). Its predecessor-double credit is therefore not in any selected base reservation. Its native/effective virtual deadline payments at this column c involve only origins y<v, all with coefficient<=2. Let Z be the original source rows of the exceptional direct group. Every y in Z has no witnessed native/effective virtual cell at this column c by column separation. Thus the combined mass of these preassigned deadline jobs at z, plus the later exceptional direct group, is bounded by

    2 sum_(y in Y,y<v) beta_(c-y)
       <= 2 beta_(c-r) sum_(y<v)2^(y-r)
       <= beta_a/4,

since v=r-2 and (S) gives sum lower scaled weights <=2^(v-r)/2=1/8. This is exactly z's own actual double credit. It is counted once; if some of its deadline capacity was already used, the inequality bounds the remaining capacity needed by the direct group.

Different exceptional groups cannot reuse a predecessor: its actual coordinate (lambda,e) determines its unique immediately following possible gap, and all claims targeting that gap were grouped once. Multiple exceptional predecessors in one designated deadline row are different actual double slots, so the separate same-column calculations apply simultaneously. These repair payments are not vacancy payments or abstract credits.

## 5. Conservation

All selected inherited exact bonuses went once to disjoint reserved actual-tail vacancy payments and native duties. All selected unlocked direct bonuses went once along their bent paths, then either paid a genuine nonreserved vacancy, converted into one effective virtual native-style duty, or paid from the actual exceptional predecessor double with checked residual capacity. Every witnessed duty terminates and is covered by ordinary interval Hall or the chosen deadline layer, with direct competition already accounted. All physical sink capacities are unique and no base vacancy or terminal credit is duplicated. Therefore every selected bonus is paid, as asserted.

The theorem removes arbitrary source-row multiplicity restrictions so long as (S) holds. It still excludes genuinely dense origin sets (an adjacent pair other than the lowest two forces violation of S), positive Sfree/Egap neutrals, missing weak anchors, and any other hypotheses stated above. It does not close the unrestricted weighted Erdős–Szekeres conjecture. The exceptional predecessor-double case is proved analytically; our earlier exact two-origin controls do not physically realize that particular branch.
