# A2 same-count straight-wire direction switch with both interfaces outward

## 1. Goal and statement

The straight-ramp construction gives a stable choice of one right-adjacent residual row at every ordinary live site. For composition with the same-count core certificates, one wants the ordinary rows at **both** ends of a straight segment pointing away from their adjacent core, so that the core's useful nondistinguished exterior columns are not used again in the ordinary dual. A globally one-direction choice cannot achieve this.

We give a same-point-count physical direction switch in the middle of any straight segment between successive original centers. It preserves both alternate-position wire-price summations, has zero overlap with the old mandatory marked-price dual on its selected residual columns, and agrees with the outward ramps already used in the four core certificates in their respective neighborhoods. The construction uses two specially selected existing live rows at a seam, not an added station or a new core gadget.

Main's center separations along straight segments are multiples of 20000, so write the segment length as D=100L with L even (and L>=200). Index its ordinary positions by
 B_i=(100i,-100), T_i=(100i+50,65)
in the common longitudinal/tooth-side coordinates from the first center. The ordinary run is cut at the prescribed core ports (800 or 750), hence the middle seam is far from both core neighborhoods.

## 2. A triangular displacement field matching the two outward ends

Let j=L/2 and use the following second-level vertical displacement coefficients in the tooth-side direction:
    B_i: b_i=-min(i,L-i);
    T_i: t_i=min(i,L-i-1)+1_{i=j}.
All other sites remain unmoved at this level (except the already prescribed core-local displacements, which match these ramp formulas near every relevant normal arm station). In a fixed segment this means y(B_i)=-100+tau b_i and y(T_i)=65+tau t_i for sufficiently small positive tau. At the first end b_i=-i,t_i=i, precisely the outward increasing-index ramp. At the second end the outward-from-that-center indices are L-i and L-i-1, respectively, so the field there is precisely its reversed-coordinate outward ramp. The single extra unit at T_j resolves the otherwise flat tooth ramp across the seam.

For every bottom source B_i, i<j, select the adjacent target to its right T_i; i>j select its left target T_{i-1}. For each tooth T_i, i<j, select its right target B_{i+1}; i>j select its left target B_i. The old tied competitor at those rows is the next same-type station in the chosen direction. At a bottom comparison, the first coefficient of the competitor's squared distance minus the source's is -330 times the bottom-displacement difference; at a tooth comparison it is +330 times the tooth-displacement difference. Along the left run the bottom coefficients decrease by one and tooth coefficients increase by one; along the right run the signs are reversed. At the tooth seam its extra unit gives the desired strict difference at both adjacent nonseam rows as well. Thus every nonseam selected adjacent row retains its exact old strict helper set. No same-type tied edge is newly included in these rows.

## 3. The two seam rows and baseline compatibility

At the seam choose instead
              B_j -> (100j,100),
              T_j -> B_{j-1}.
These are actual old residual rows of the straight template (the middle row of the bottom type and the outer-left row of the tooth type). Both contain their source's two incident distinguished live edges.

For the bottom seam row its only three distinct old tied competitors other than the source are the upper lattice points (100j-200,100),(100j,300),(100j+200,100). Since the source moves further into the lower side, all these become strict helpers; all are nonlive. Its entire new live helper set is still the four nearby teeth, hence opposite parity. Every candidate crosses between the nearest-graph's lower and upper parts, so cannot have any old nearest-mark charge.

For the tooth seam row use coordinates relative to j=0. Its old strict helper list is
 {(-300,-100),(-200,-200),(-200,-100),(-150,65),
  (-100,-300),(-100,-200),(-100,-100),(-100,100),(-50,65),
  (0,-200),(0,-100),(100,-100)}.
The only distinct old tied competitor is tooth (-250,65)=T_{j-3}; the triangular ramp makes it strictly improving, so it is included. The same-type live helper edges are consequently T_j to T_{j-1},T_{j-2},T_{j-3}. None of their other endpoints' selected adjacent rows contains T_j, because all nonseam rows have only opposite-type live helpers after their ties are suppressed. Thus these edges do not cause a repeated charge in any parity.

Of these three same-type edges only T_j T_{j-1} has an old common-nearest target, namely upper lattice site l_j=(100j,100). Its two nearest tooth relations are mutual. At this target the boosted T_j is strictly closer than T_{j-1}, so set the old mark T_{j-1}->l_j to zero and its reciprocal mark to one (keeping the other mutual mark at one half). This clears the co-target charge of the seam edge. These upper-chain altered weights can only contribute to singleton common-nearest pairs, so they preserve the old mandatory baseline capacity; this is the same elementary mutual-tooth mechanism used in B,C,H. They are far from all core reweightings. The other seam candidate columns do not pay any old nearest marks: the cross-side pairs share none, nonadjacent teeth have no common nearest target, and the upper tooth-lattice pair cannot be two nearest candidates of a common target in T. The entire chosen seam rows thus also have zero baseline charge.

All these computed signs are strict. Combining the global finite ramp at scale epsilon^2 with the separated core first/third-level moves and a final sufficiently smaller generic perturbation retains them.

## 4. Both alternating wire summations survive the seam

Order the ordinary live vertices of the run by increasing longitudinal coordinate (after applying the cuts). All the selected right/left adjacent rows and the middle bottom seam row have only opposite-type live helpers. The sole chosen row with same-type live helpers is the outer tooth seam row; its same-type edges occur in none of the other selected rows. Every incident distinguished edge is present in both adjacent sources' selected rows, including around the seam.

Thus selecting either alternate parity of ordinary stations, with unit weight on their chosen rows, gives an edge-capacity-feasible residual dual: every nondistinguished column is charged at most once, each internal distinguished column exactly once, and each boundary port according to its adjacent station's parity. This remains true whether a nondistinguished opposite-type pair is seen from one endpoint or both, because the two endpoints then belong to opposite parities. The seam's same-type exceptions have only one selected-row owner. All these columns have zero baseline charge by Section 3 and the previous ordinary-row theorem.

For an odd number g=2k+1 of ordinary positions the two summations give max(k+1,k+a+b) for the run cost including its ports; for even g=2k the two bounds give k+max(a,b). The same parity contribution continues to work when the run is only a straight subsegment of a larger wire with intervening core blocks. At each end the actual chosen rows are the prescribed outward rows of the corresponding core-interface certificate. The old consecutive-edge matching covers all former strict navigation rows and remains an upper witness after this physical perturbation.

No assertion about the complete drawing's price follows just from this seam: the core and baseline certificates must still be combined with a global column-capacity accounting. The present result supplies the needed outward directions at both ends without changing site count or wire parity.

## 5. Independent exact physical replay

The replay builds literal straight templates for segment lengths L=40,80,200,400 (the last two include actual supported main spacings; the smaller banks are stress controls), computes exact candidate lists and old nearest sets, and verifies the full piecewise triangular displacement signs and the seam mark exchange. It tests all four combinations of 750/800 cuts at the two ends, both parities for each, with the actual source/target helper sets rather than a presumed path incidence table.

All four stocks pass: 10,032 actual sites, 3,988 exact nearest calculations, 1,436 ordinary adjacent rows with strictly suppressed sole ties, eight seam rows with sixteen rigorously included extra candidates, zero unresolved selected tie signs, 10,880 chosen-candidate zero-old-mark checks, 1,792 local baseline column-capacity checks, 32 actual parity summations with 39,536 selected-column checks and 64 boundary port controls. This verifies the two-direction wire switch without adding points.
