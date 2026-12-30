# A2 same-count turn core C: complete original two-port residual price certificates

## 1. Statement and exact scope

For the original C right-angle turn template with both cuts at 800, main chapter 19-hardness.tex gives a core of 31 live sites, residual price 18 or 17, and inequalities charge>=18-d_0 and >=18-d_1. We prove both lower inequalities after a same-point-count infinitesimal perturbation, compatible with the full old mandatory marked-price baseline and with outward-oriented ordinary straight rows at the two arms. The original P0/P1 strict upper purchases remain feasible. This is a geometric local core result, not on its own the complete same-count drawing theorem.

The proof supplies two explicit lists of eighteen actual ordered residual rows of weight one. Some helper sets increase because old ties are resolved; their every extra column is included, and any still-unresolved tie is treated as a possible improving helper. All combined baseline-plus-residual capacities are checked exactly.

## 2. Explicit perturbation and local nearest-mark weights

Use original C coordinates (arms west with teeth north and north with teeth west). Use the first-level displacement from A2-same-count-mandatory-mark-baseline:
 (-300,200)->(-1,1), (-200,300)->(-1,1),
 (0,-100)->(-1,-1), (100,-100)->(1,-1), (100,0)->(1,1).
All unlisted sites have zero first-level displacement.

Second-level displacements are the outward straight ramps on the two ordinary arms sufficiently near and beyond the start of their normal live pattern:
 west bottom x<=-300, y=-100, x multiple 100: (0,x/100);
 west tooth x<=-350, y=65, x=-50 mod 100: (0,(-x-50)/100);
 north bottom y>=300, x=100, y multiple 100: (y/100,0);
 north tooth y>=350, x=-65, y=50 mod 100: (-(y-50)/100,0).
Others have zero second-level displacement. At third level move (-300,100) by (1,0) and (-100,300) by (0,-1). Use coordinates p+epsilon v_1+epsilon^2 v_2+epsilon^3 v_3 followed by a sufficiently smaller generic rational perturbation.

As in the B certificate, adjacent ordinary tooth pairs have mutual common-nearest lattice targets, and can be freed from old nearest-mark charge by setting the farther source's mark to zero, its reverse to one, leaving other marks half if mutual, one if nonmutual. The outward ramps resolve these common-target tooth ties. C additionally has two residual pairs of lattice points with a mutual common-nearest tooth:
 {(-400,100),(-300,100)} at (-350,65),
 {(-100,300),(-100,400)} at (-65,350).
The third-level moves make (-300,100), respectively (-100,300), the farther source at the two teeth. Set that mark to zero and its reverse to one. These choices agree with the adjoining upper chains: the farther tooth at (-400,100) is (-350,65), and at (-100,400) is (-65,350), so the two reciprocal weight settings do not demand zero on both directions of any mutual edge. The replay checks every such actual assignment, direct sum one on each old forced edge, and the entire local marked-capacity table including unresolved ties. In total it clears 26 actual mutual common-target pairs in the verification neighborhood. No B-type reverse row is needed here.

## 3. Explicit two eighteen-unit residual row certificates

West port d_0, each row weight one:
 (-800,-100)->(-850,65)
 (-700,-100)->(-750,65)
 (-600,-100)->(-650,65)
 (-500,-100)->(-550,65)
 (-400,-100)->(-450,65)
 (-300,-100)->(-350,65)
 (-300,100)->(-400,200)
 (-200,-100)->(-235,135)
 (-200,200)->(-300,300)
 (-135,235)->(100,100)
 (-100,-100)->(-135,235)
 (-100,300)->(-200,400)
 (-100,300)->(200,100)
 (-65,350)->(100,500)
 (-65,450)->(100,500)
 (-65,550)->(100,500)
 (-65,650)->(100,500)
 (-65,750)->(100,600).

North port d_1, each row weight one:
 (-750,65)->(-900,-100)
 (-650,65)->(-800,-100)
 (-550,65)->(-700,-100)
 (-450,65)->(-600,-100)
 (-350,65)->(-500,-100)
 (-300,100)->(-400,200)
 (-300,100)->(-100,-200)
 (-235,135)->(-100,-100)
 (-200,200)->(-300,300)
 (-100,300)->(-200,400)
 (100,100)->(-235,135)
 (100,200)->(-135,235)
 (100,300)->(-100,300)
 (100,400)->(-65,450)
 (100,500)->(-100,500)
 (100,600)->(-100,600)
 (100,700)->(-100,700)
 (100,800)->(-100,800).

The standalone exact checker derives every helper of these real rows. For each tied old competitor it computes the full integer polynomial of the squared-distance comparison through degree six for the hierarchical perturbation; a strict positive first nonzero coefficient excludes it, a negative one includes it, and an all-zero polynomial is conservatively included. It then adds the old marked dual charges of Section 2 and the residual row appearances from the displayed list. Every unordered column's total charge is at most one. Exactly the designated port is paid once, and the other port not at all. For every non-port edge from a chosen core row to an ordinary live site outside its core, that ordinary site's outward-selected row does not also contain the core endpoint. Hence this charge is not duplicated at the interface.

Summing the eighteen row inequalities gives the required lower residual price 18-d_i with the baseline M simultaneously available. The original P0/P1 upper lists retain all their old strict improvements and remain feasible when the old forced edges are purchased, so both local port prices are the original ones on this perturbed geometry.

## 4. Independent exact replay

The companion replay regenerates the actual C template and independently derives all 31 live core sites, 85 old minimal residual rows, 496 old columns, 24 external columns and documented ports. It then checks the explicit perturbation and weights: 871 direct baseline weights, 1,750 complete local common-target capacities, 26 cleared mutual target pairs (including the two special lattice pairs), and no mutual edge with both directions assigned zero. For the two eighteen-row lists it verifies 36 actual rows, 26 strict tie exclusions, eight still-unresolved candidate ties and 37 additional candidate inclusions (all counted), 457 combined baseline-residual column capacities and fifteen outward exterior incidence controls. Both designated ports have exact charge one with the other zero. The replay uses BigInt signs for the squared-distance polynomials and doubled integer dual weights, not numerical optimization.

This completes the local C same-count core price, under the stated outward interface convention. The separate straight-wire and other-core certificates must still be assembled compatibly before any complete same-count full-stock price statement.
