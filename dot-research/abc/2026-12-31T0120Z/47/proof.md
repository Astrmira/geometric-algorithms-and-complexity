# C7: a new true 47-of-49 seven-label three-column affine roster in R³

The monograph's free seven-label affine roster frontier was 46≤M≤49. This package raises its free lower bound to 47. All 21 labels are present at distinct actual three-dimensional rational points. For the new stock, exactly 47 of the designated 49 requests are ordinary strict open Euclidean ball traces; the remaining two are explicitly ruled out at these fixed locations only.

Index sites as A_i, B_j, C_k for i,j,k∈{0,...,6}, in three consecutive seven-label groups. The request (i,j) consists exactly of the three sites A_i, B_j, C_(4(i+j) mod7), preserving the original affine Latin roster; no relabelling, excluded site, alternative request, or common-height substitution is used. The site coordinates in certificate.json are integer triples P divided by D=10^11. Each of its 47 rows gives query i,j, integer center C and positive integer squared-radius numerator R; the ball has center C/D and squared radius R/D². Every outside site is strictly excluded, every prescribed site strictly included.

The independent standard-Python integer replay computes for every query and each site the signed slack
\[
 \begin{cases}
 R-\|P_u-C\|^2 & u\in\{i,7+j,14+4(i+j)\bmod7\},\\
 \|P_u-C\|^2-R &\text{otherwise}.
 \end{cases}
\]
All 987 comparisons are strictly positive integers, with minimum 7,848,314,329,501,574,449. All 21 points are distinct, all 47 row labels distinct, and each radius positive. This is the complete proof of the new lower bound; no numerical optimizer is needed to verify it.

The example is not delicate with respect to small independent site changes. Keep each listed ball fixed and move every site in each coordinate by at most h=1/5000. For v=P_u−C the change of the corresponding signed squared score is at most \(2Dh\|v\|_1+3D^2h^2\) by expanding its square. The exact replay subtracts this error in every comparison and still finds minimum positive adjusted slack 3,142,899,553,849,520,101. Thus all 47 queries persist throughout this whole independent 63-coordinate box. This is a lower robustness radius, not an assertion of optimal stability.

The only missing queries are (3,6) and (4,3). The separate negative.json gives for each four ordered inside-to-outside pairs (a,b) with strictly positive rational weights w summing to one. Exact arithmetic verifies
\[
 \sum w(P_b-P_a)=0,\qquad \sum w(\|P_b\|^2-\|P_a\|^2)<0 .
\]
If any center permitted exactly that request, every inside site would be strictly closer than every outside site. The weighted differences of their squared distances would be positive, but their center-dependent terms cancel and their sum is the negative displayed constant. Contradiction. These two four-pair certificates establish exactly 47 on the presented fixed sites, not a free upper bound. The remaining unrestricted optimum is now 47,48,or49.

## Discovery method, separate from proof

The warm start was the monograph's previous exact 46-row data pinned at revision bdcb7db20ae98fe25def9969ead6121b6e23984e866afcc2aad415e93ca4f60f, path experiments/frontier_followup/c7-p7-full-layout-46-coplanar-direction-obstruction/cert.txt. Its old three missing rows were (2,5),(3,6),(4,3). The discovery used inverse stereographic coordinates
\[
 X(p)=\frac{(2p,\|p\|^2-1)}{1+\|p\|^2}\in S^3 .
\]
I jointly adjusted all 21 normalized sphere vectors and the 47 separating affine cap scores, always treating the common pole (0,0,0,1) as outside. L-BFGS with analytic projected gradients minimized squared positive-margin deficits for the actual target requests, with independent linear-program refits of all caps between phases. Trial zero targeting the old missing (2,5) row succeeded after three stages; independent cap refits realized exactly the 47 desired queries with positive normalized margins. Converted each cap \(v\cdot X(p)+t>0\) with pole strictly outside, i.e. A=−(v_4+t)>0, to the ordinary ball \(c=v_{1:3}/A\), \(r^2=\|c\|^2+(t-v_4)/A\). Sites, centers and squared radii were rationally rounded at the above common scale, then rechecked independently by exact integer comparisons. The negative witnesses were extracted by a four-dimensional LP support and rational elimination, then independently checked exactly. The discovery algorithm is not a proof that no 48- or 49-row configuration exists.
