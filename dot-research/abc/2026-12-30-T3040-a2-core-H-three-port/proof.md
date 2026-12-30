# A2 same-count vertex core H: all three original residual port inequalities survive

## 1. Exact local statement

The original H template in main chapter 19-hardness.tex has 43 core live sites, three ports at longitudinal cuts 800,750,750, and residual lower inequalities charge>=23-d_i for i=0,1,2, with the original P0/P1 upper lists. We preserve all three lower inequalities by explicit same-point-count perturbations and three real 23-unit-row duals, simultaneously with the old mandatory marked-price M certificate and the outward ordinary interfaces. The original strict upper lists remain feasible; this establishes the local H price with no added ports or sites. The four core and ordinary-wire results still need a global compatibility argument for the full drawing.

## 2. Hierarchical physical perturbation and marked baseline

Use the original H orientation (north and south arms, teeth west; east arm, teeth north). At first level retain the H displacement vectors already proved in A2-same-count-mandatory-mark-baseline:
 (-100,-100)->(-1,1), (-100,100)->(-1,-1),
 (100,-200)->(-1,0), (200,-300)->(-2,1).
All other sites have zero first-level movement. At second level apply the outward live-station ramps:
 north bottom (100,y), y>=200 multiple of 100: (y/100,0);
 north tooth (-65,y), y>=150 and y=50 mod 100: (-(y-50)/100,0);
 south bottom (100,y), y<=-200 multiple of 100: (-y/100,0);
 south tooth (-65,y), y<=-150 and -y=50 mod 100: (-(-y-50)/100,0);
 east bottom (x,-100), x>=200 multiple of 100: (0,-x/100);
 east tooth (x,65), x>=150 and x=50 mod 100: (0,(x-50)/100).
The special edited tooth (350,35) is not assigned an ordinary ramp. Other sites have zero second-level movement. Use p+epsilon v_1+epsilon^2 v_2, then an arbitrarily smaller generic perturbation preserving strict resolved comparisons.

Retain the two special H mutual-mark adjustments from the earlier mandatory baseline:
 row (200,-200)->(100,-200) weight one, reverse zero;
 row (200,-200)->(200,-300) weight zero, reverse one.
For every ordinary adjacent tooth pair with a mutual common-nearest lattice target in any of the three arms, set the farther tooth's mark to zero and its reverse to one, leaving other mutual marks half and nonmutual marks one. The second-level ramps strictly resolve all these common-target comparisons in the verified core neighborhood. These extra changes are disjoint from the special H mark adjustments; all direct sums remain one and all marked-column capacities are verified, including remaining unresolved signs. In total forty common-target pairs are cleared in the replay neighborhood. No reverse-row exchange (of the kind needed for B) is necessary at H.

## 3. Explicit residual dual certificates

Each of the following twenty-three actual source-target rows carries weight one for its indicated port inequality:

 Port 0:
 (90,-90)->(-100,-100)
 (90,-90)->(90,90)
 (90,90)->(-100,100)
 (90,90)->(100,200)
 (100,-700)->(-100,-700)
 (100,-600)->(-100,-600)
 (100,-500)->(-100,-500)
 (100,-400)->(-100,-400)
 (100,-300)->(-100,-300)
 (100,-200)->(-100,-200)
 (100,200)->(-100,200)
 (100,300)->(-100,300)
 (100,400)->(-100,400)
 (100,500)->(-100,500)
 (100,600)->(-100,600)
 (100,700)->(-100,700)
 (100,800)->(-100,800)
 (200,-100)->(200,100)
 (300,-100)->(350,35)
 (400,-100)->(450,65)
 (500,-100)->(500,100)
 (600,-100)->(600,100)
 (700,-100)->(700,100)

 Port 1:
 (-100,0)->(350,35)
 (-65,-750)->(100,-900)
 (-65,-650)->(100,-800)
 (-65,-550)->(100,-700)
 (-65,-450)->(100,-600)
 (-65,-350)->(100,-500)
 (-65,-250)->(100,-400)
 (-65,-150)->(100,-300)
 (-65,150)->(100,300)
 (-65,250)->(100,400)
 (-65,350)->(100,400)
 (-65,450)->(100,400)
 (-65,550)->(100,400)
 (-65,650)->(100,500)
 (-65,750)->(100,600)
 (90,-90)->(90,90)
 (90,90)->(100,200)
 (200,-100)->(200,100)
 (300,-100)->(350,35)
 (400,-100)->(450,65)
 (500,-100)->(500,100)
 (600,-100)->(600,100)
 (700,-100)->(700,100)

 Port 2:
 (-65,150)->(100,300)
 (-65,250)->(100,400)
 (-65,350)->(100,400)
 (-65,450)->(100,400)
 (-65,550)->(100,400)
 (-65,650)->(100,500)
 (-65,750)->(100,600)
 (90,-90)->(-100,-100)
 (90,90)->(-65,-250)
 (90,90)->(100,200)
 (100,-700)->(-100,-700)
 (100,-600)->(-100,-600)
 (100,-500)->(-100,-500)
 (100,-400)->(-100,-400)
 (100,-300)->(-100,-300)
 (100,-200)->(-100,-200)
 (150,65)->(90,-90)
 (250,65)->(200,-100)
 (350,35)->(400,-100)
 (450,65)->(500,-100)
 (550,65)->(600,-100)
 (650,65)->(500,-100)
 (750,65)->(600,-100)

All are genuine original H residual rows. The actual candidate set after the prescribed perturbation is computed from its old strict helpers and its old tied comparisons using the full integer squared-distance difference polynomial. Any still-unresolved comparison is treated conservatively as improving. Therefore the following certificates survive arbitrary smaller generic tie breaking.

For each list, the combined weights of the full marked baseline and all selected residual rows are at most one on every column. The designated port occurs once, and neither other port is charged. Every candidate edge from one of these selected core rows to an ordinary live station beyond one of the three cuts either is a distinguished port or is absent from that exterior station's outward-selected row. Thus the local nondistinguished exterior charge is not duplicated at the interface.

Summing any list proves charge>=23-d_i when the remaining baseline column capacities are assigned to the core as described. The old P0/P1 purchases paid every required original strict row; those rows remain strict after small perturbations and the old mandatory edges can still be bought. Hence the local upper price 23 or 22 remains valid using the same number of sites.

## 4. Independent exact replay

The standalone checker regenerates the literal H template and independently reconstructs the old 43 live core sites, 146 minimal residual rows, 670 columns, 40 external columns and all three original ports. It verifies the complete local marked baseline after the displacement/reweighting changes: 856 exact direct sums, 1,693 common-nearest capacities, forty cleared ordinary tooth pairs and no conflict with the existing special H weight edits.

For the three lists it checks 69 real ordered rows. Of the old tied competitors 28 are strictly excluded, one remains unresolved, and 81 additions (including that unresolved possible candidate) are explicitly included in the residual columns. All 800 combined baseline-residual column inequalities and twenty-one outward exterior incidence controls pass; each indicated port has exactly one unit of charge and the other two zero. The replay computes integer squared-distance polynomial coefficients using BigInt and uses only doubled integer row weights, not numerical LP optimization. The data record every selected source/target and its tied-candidate status.

This is the exact local H geometry/price certificate needed for a same-count transfer, not a new general complexity or algorithmic claim.
