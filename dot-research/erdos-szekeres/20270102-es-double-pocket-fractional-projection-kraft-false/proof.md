# Pinned counterexample to arbitrary mixtures of ordinary Kraft directions

This is an actual geometric negative method result for the interior same-side G2 two-pocket pin; it is not an alleged global weighted counterexample. It refutes extending the ordinary-Kraft single-direction strategy simply by arbitrarily mixing all projection directions before and after the specified shared-q projective chart.

Actual coordinates and low-anchor flags:
(0,-3995872000000) low
(352000000,3879680000000) low
(672000000,1783808000000) high
(672104000,1783043648000) high
(672840000,1791034280000) high
(673040000,1776165520000) high
(674080000,1768524080000) high
(682400000,1707393600000) high
(688800000,1928316800000) high
(896000000,1250944000000) low
(1088000000,-1272352000000) high
(1344000000,-725632000000) low
(1440000000,-920608000000) low
The five low anchors [a,p,q,r,b] occur at indices [0,1,9,11,12]. On them use local low margins E=[0,1,2,3,3], S=[0,0,1,2,3]. Interior low costs all1; endpoints not paid. High costs T=[8,8,7,6,5,4,3,2]. This is a strict GP stock; all ten low pair margins are valid, all interior points are on one side of the parent chord, H_ab=4, and actual pinned G_ab=2 (separate exact DP). High weight is exactly 1/2, not an excess.

On the high-only substock, for each strict projection sector compute rank Kraft vector k_h=2^{−u_h−v_h}. Include both perpendicular orientations. Also send the common anchor q to infinity via (X,Y)=(1/(x−x_q),(y−y_q)/(x−x_q)), using a common exact integer denominator multiple, and include all such sectors after that chart. These are finite complete angular enumerations by antipodal pair normals, as in the single-projection obstruction verifier.

The proposed desired vector w_h=2^{1−T_h} has total one. All included Kraft vectors have sum≤1 (verify by exact dyadic arithmetic), so if a convex combination of them could coordinatewise dominate w it could use only vectors with sum exactly one. In fact it would then equal w. There are 220 direction/handedness candidates across the two coordinate systems with repeats and 14 distinct saturated vectors. Nonnegative integer separating weights
λ=[1,3,0,13,10,9,16,13]
give λ·w=12.6875, while max over all saturated vectors λ·k≤11.046875. The exact difference is 1.640625. Thus no such random mixture works. This proves failure of this relaxation even though true total high mass is exactly the desired half.

The proof uses only the explicitly described two coordinate systems; it makes no claim about all projective transformations, nor other fractional cover schemes. The full stock is a true legal pinned G2 example, not claimed to have the global nearly saturated E/F table.
