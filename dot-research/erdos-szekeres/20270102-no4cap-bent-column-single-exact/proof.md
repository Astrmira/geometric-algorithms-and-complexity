# Full single-exact mixed direct/lock theorem: bent columns remove the last ordering assumption

## Statement

Every actual finite GP no-four-cap legal two-bit stock with a weak zero h_r in each regular row, saturated two-point tail, regular e<=D (or valid full-tail padding), **at most one actual exact in each regular row**, and **no positive-offset S-free/E-gap neutral**, satisfies W<=D+1. There is no assumption of admissible weak-lock existence for all exacts, no full-column requirement, and no additional physical ordering condition on direct holes.

This strengthens the prior theorem ../es-no4cap-single-exact-mixed-direct-lock/proof.md by removing its last first-hole ordering assumption. All labels may have arbitrary integral fees.

## 1. Replace straight direct columns with genuine monotonically bending columns

Classify each exact as locked if it possesses any admissible true weak expiry h_R as before (R between lambda+2 and e+1, tight cup of length R-lambda); otherwise call it unlocked. Locked exacts use the prior disjoint base native-tail allocations. There is at most one per row, so all native debts have unit baseline mass.

For an unlocked exact q at row y_0=lambda_q, absolute c_0=e_q, keep its whole surplus mass beta_(c_0-y_0) as a direct claim. Start an actual path at q. Its current state is an actual vertex in row s, absolute column c; all previous path edges, if any, are genuine type1 and increase lambda by exactly1, with nonincreasing absolute e. Follow the same column c up through consecutive rows until its first actual missing slot (r,c), with actual predecessor z in row r-1 and e_z=c. Equal-e occupied column steps have physical increasing x and true type1. The path so far has length r-1-y_0.

A path of this form can never reach the zero anchor of its column. In fact if it reached h_j with lambda=e=j, it would have a real cup of length j-y_0. If j>=y_0+2 this directly supplies an admissible weak expiry (j<=c_0); if j=y_0+1 its last incoming edge is true type1, so append the actual next weak h_(j+1), forming a real tight expiry with j+1<=c_0+1. Both contradict unlocked classification. Thus the first missing slot in the current column always occurs strictly before its diagonal zero; a current state at a zero is impossible.

At this first missing slot write a=c-r>0. If it is also the **first missing offset of row r**, and the actual column predecessor z is physically before the last occupied low prefix vertex w_(a-1) of row r, do not stop. Bend the actual path into w_(a-1). This is a genuine type1 edge (absolute e decreases from c to c-1) into the next row, so all path conditions persist, and the real path through the bend is a cup. Restart along the new absolute column c-1 at w_(a-1). If this bend reached a zero, the already proved contradiction shows it cannot occur; otherwise continue.

If this bend condition fails, stop at the current actual missing slot (r,c). In particular a terminal slot that is the first missing offset has its actual predecessor z **after** every lower occupied row-r prefix point. This procedure always terminates: row index strictly increases at every occupied step/bend and absolute e never increases above finite c_0, and reaching a diagonal zero was shown impossible. At termination the actual path to z consists of consecutive-row true type1 steps, with nonincreasing absolute e from c_0 to c, and length r-1-y_0. Each source chooses exactly one such terminal genuine vacancy. Several sources may end at the same physical slot; their terminal predecessor is the same actual unique row-(r-1), e=c vertex. No payment is assigned to skipped gaps or bend vertices.

## 2. Group capacities and conversion of terminal locked-tail conflicts

For any physical terminal group (r,c), let its source origins be y<r. Since the original absolute e of each source is at least c (only nonincreasing along bends), its original surplus mass is at most beta_(c-y). There is at most one original source per row. Therefore the total group demand is still at most

    sum_{y<r} beta_(c-y) <= beta_(c-r),

even though individual routes may have bent across columns. These are unchanged actual source bonus masses, never duplicated or increased.

If a terminal group's physical vacancy lies inside a locked exact p's own later-row base tail, use the previous virtual-origin conversion. The new path from any group source q to the actual predecessor z has no longer a straight constant-e chain, but is still a true cup of appropriate consecutive-row length and ends with genuine type1. If z precedes p physically, then z→p is nonincrease-e true type1 since e_p<c. Append it and then the actual tight weak expiry of p; the complete cup length is expiry-lambda_q, and expiry<=e_p+1<=c<=e_q. This gives an admissible expiry for q, contradiction. Thus z physically follows p, and p's genuine lock implies z after h_R with c=e_z>=R+1, A_pz>=R. Redirect the whole group unchanged as a native-like witnessed debt via p, using virtual **effective origin r** at its missing row-r slot of absolute c. Its mass <=beta_(c-r) and actual witness lambda_z=r-1<=effective origin. The original requested vacancy remains entirely available for its base-tail payment; the converted direct group does not spend it separately.

All native and virtual debts retain unique effective slots (occupied and missing, respectively), each of mass at most its own effective baseline. Their effective origins are locked rows. Every nonconverted genuine direct payment comes from an unlocked original row. These categories of origins are disjoint, exactly as in the prior proof.

## 3. Reflection and all terminal credit capacities

Nothing changes in the forward reflection rule or exact terminal double-credit bound of the previous theorem. In particular a terminal first vacancy cannot overlap a locked base tail (the locked local exact would have rerouted), and an unlocked local exact need not be rerouted since that row has no base-tail reservation. Virtual debts preserve their actual lower/equal lambda witness, effective origin separation, and actual absolute e; all routing advances.

For a first missing terminal vacancy (r,c), nonconverted direct sources have original row y<r and weight at most beta_(c-y). If no source is in row r-1, the previous disjoint-role estimate immediately gives combined terminal plus direct demand <=beta_(c-r).

If an adjacent original direct source z exists in row r-1, its actual path from its own start to the terminal gap has no intervening step (the gap is in the immediately next row). In particular no bend occurred for this source: its original absolute e is exactly c, and it is the actual column predecessor z. Its demand is exactly beta_(c-r)/2. The terminal first-gap bend procedure guarantees that this z is physically after the entire low occupied row-r prefix. Thus the exact saturated cup to z plus cap via any earlier same-e reflected witness gives precisely the previous section 4 contradiction: no terminal reflected debt of absolute e=c can target this hole. The remaining terminal debts have e>=c+1. For each lower locked effective origin y<=r-2 their total is at most beta_(c-y), and for each lower unlocked original direct origin the group's claim is at most that same beta_(c-y). Those roles are disjoint and their total is at most beta_(c-r)/2. Together with the adjacent exact source, true hole capacity suffices.

For nonfirst gaps outside locked tails, no terminal first-gap debt can use those holes anyway. Converted groups no longer spend their original hole. Every base and terminal actual double/vacancy credit is thus used within its genuine capacity, exactly as before.

The global row surplus identity now yields W_regular<=D and the saturated tail adds1. The theorem is complete under the stated single-exact, weak-anchor and no-positive-Sfree/Egap-neutral assumptions, with unrestricted mixed actual locked/unlocked types.

## Remaining scope

There can be many no-lock exacts in different rows and arbitrary later native density; neither prevents this bent-column argument. The unresolved multi-exact situation remains genuinely different: original direct source rows may also generate native mass-2 endpoint debts, breaking the disjoint-origin account, and neutral reserves may create extra endpoint debts. No general weighted conjecture closure beyond this full single-exact no-neutral weak-anchor subfamily is claimed.
