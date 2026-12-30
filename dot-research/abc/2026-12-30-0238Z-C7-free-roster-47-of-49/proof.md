# C7 free seven-label three-column roster: two independent 47-of-49 strict ordinary-ball placements

## Result
There exist rational coordinates for all 21 distinct sites, divided into three columns A,B,C of seven labels each, that realize exactly **47 of the 49** prescribed affine requests by ordinary open Euclidean balls in R³. Here request (i,j) is precisely
\[
            \{A_i,B_j,C_{4(i+j)\bmod7}\},\qquad 0\le i,j<7.
\]
This is the same label convention and same unrestricted physical model as monograph v5 §07-rosters / X46: each query is tested against all 21 labels; extraneous ball traces are immaterial, and no sites or labels are deleted. It improves the free lower bound from 46 to 47, leaving the unrestricted maximum in {47,48,49}. It does not establish a global upper bound of 47.

Two separate layouts are certified:
* A realizes 47, missing exactly (2,5),(3,6); relative to the old stock it adds (4,3).
* B realizes 47, missing exactly (3,6),(4,3); relative to the old stock it adds (2,5).

For both, the same 47 witnesses keep working under arbitrary independent physical coordinate changes of all sites by at most 10^-4. This robust assertion is only a lower bound in the neighborhood; the two missing-request exclusions are for the specified exact stocks, not claimed throughout that neighborhood.

## Exact evidence format and proof
For each layout name A or B, cert-NAME.txt has first line common scale D=10^9, then 21 lines of integral site vectors \(P_u\), interpreted as physical points \(P_u/D\). These are followed by 47 lines \(i,j,C_x,C_y,C_z,R\): use center \(C/D\) and positive squared radius \(R/D^2\). Sites are in the exact order A_0..A_6,B_0..B_6,C_0..C_6.

For every requested member u the exact integer \(R-\|P_u-C\|^2\) is strictly positive; for every excluded label its negation is strictly positive. These 987 comparisons per stock certify actual ordinary open balls, not arbitrary affine cap signs, free common heights, approximated distances, or merely within-column nearest labels. The minimum integer signed slack is 960760293739353 for A and 1441119197878819 for B (physical power slack divide by D²).

For each absent row the accompanying negative-NAME.txt gives four ordered pairs (a,b), a member and b an outsider, with positive exact rational weights w_ab of sum one. They obey
\[
          \sum w_{ab}(P_a-P_b)=0,\qquad
          \sum w_{ab}(\|P_a\|^2-\|P_b\|^2)>0.
\]
Any open ball selecting that request requires every member strictly closer to its center than every outsider (even allowing excluded labels on its boundary). A center \(C/D\) would therefore obey \(2C\cdot(P_a-P_b)>\|P_a\|^2-\|P_b\|^2\) for all four pairs. The weighted sum would give zero strictly greater than the displayed positive number, impossible. Thus the two failures are certified *exactly* per layout and the complete 49-request count is known.

The RMS or floating search score is not part of this proof. The standalone check.py performs integer arithmetic on every physical site-versus-sphere comparison and rational arithmetic on every negative certificate, with a disjoint complete set of 47 successes and two failures. The native exact output is results.json. The exact minimum residual under every coordinate perturbation of raw integer magnitude h=100000 (physical magnitude h/D=10^-4) uses
\[
   R-\|P-C\|^2 \text{ error magnitude}\ \le 2h\|P-C\|_1+3h^2
\]
and its sign-reversed counterpart. Subtracting this bound from every positive slack leaves respectively 800120190339353 and 1060396059683636 in layouts A and B, so strictness is robust with the very same centers/radii.

## Discovery, separated from the proof
The baseline 46 stock comes from the repository's historical archive:
https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/bdcb7db20ae98fe25def9969ead6121b6e23984e866afcc2aad415e93ca4f60f/experiments/frontier_followup/c7-p7-full-layout-46-coplanar-direction-obstruction
Its exact input cert.txt is the initial 21-site placement; the main v5 chapter confirms its missing rows (2,5),(3,6),(4,3). No prior certificate was altered.

Each site p is initially represented by its inverse stereographic image \((2p,\|p\|^2-1)/(1+\|p\|^2)\) on S³. A trial query hyperplane is required to separate the three prescribed labels from all 18 other labels AND the fixed omitted pole. This last condition ensures its positive cap maps to an ordinary Euclidean open ball. The first linear refit on a fixed bank maximizes signed cap margin with all five affine coefficients bounded in absolute value by one. To avoid the zero-normal solution for infeasible rows, one nonzero coefficient is anchored when needed, exploring all ten signed coordinate anchors.

A joint tangent sequential-linear trust-region pass moves both the site vectors and the query coefficients. It can approach degenerate nearly-zero margin arrangements but need not solve the new target by itself. The second stage is a smooth hinge continuation, jointly optimizing the raw normalized 4D site vectors and normalized 5D affine cap coefficients using analytic gradients and L-BFGS. Its decreasing smooth hinge scales are 0.003, 0.001, 0.0003, 0.0001, 0.00003, 0.00001; after each stage all target query planes are independently re-fit by linear programming. This discovers 47 positive targets even when intermediate stages temporarily lose several previous traces. The final candidates are inverse-projected, rounded to physical rational sites, and all 49 requests are independently re-fit there. The two negative rows receive four-comparison exact Farkas certificates. Output centers and squared radii are rounded and then replayed from the literal printed integers, so no binary numeric representation, hidden exact value, or unverified solver tolerance remains in the proof.

Search is not an upper bound on possible layouts. We continue toward 48/49. The exact check.py depends only on Python's standard library and the four text certificate files, not on optimizer availability or convergence.
