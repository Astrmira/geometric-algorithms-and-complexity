# C4: actual dyadic strict complete K8 witness in class0, order63

This is a new positive **physical** realization of class0, order63 of the original complete-pair dual-coaxial-ellipse orientation/projection atlas. Earlier verified rational upper witnesses were in classes2,3,4 (T2300); the present example resolves actual realizability of this particular formerly unrepresented chart. It is not a claim of first realization anywhere outside the archived study, and its relative contrast is much worse than the best global upper bound.

Let the x- and y-sorted labels respectively be
    X=(6,2,0,4,3,1,5,7), Y=(0,1,2,5,7,3,4,6).
Assign positive successive coordinate gaps 2^e and normalize each coordinate span to one. The seven exponents are
    x: (0,-9,-8,-9,-11,2,2)
    y: (0,-3,-2,-5,-30,1,0).
The exact resulting eight points (in original label order) are listed in witness.json:
    0: (108/971, 0)
    1: (2065/18449, 1073741824/4731174913)
    2: (2048/18449, 1207959552/4731174913)
    3: (2064/18449, 1509949441/4731174913)
    4: (2060/18449, 3657433089/4731174913)
    5: (10257/18449, 1476395008/4731174913)
    6: (0, 1)
    7: (1, 1509949440/4731174913)
They have all principal-coordinate projections distinct, and all 56 triangle determinants are nonzero with the original exact orientation word 11259033427116627 (stored as a string to preserve its 56-bit value). All 140 literal rank-one determinant signs match the fixed crossing color convention. The 24 true positive wall thresholds are exact fractions tau=-D_X/D_Y. Choose rho_low=(999/1000) min tau and rho_high=(1001/1000) max tau. The actual relative contrast g=sqrt(rho_high/rho_low) is strictly less than 10164; computed only for display, it is around 10163.26334. The known unrestricted global strict upper <39.80147061 from class4 is not improved.

The certificate does not stop at crossing signs. In each true fixed quadratic metric Q=diag(1,rho), for each pair i,j, put d=p_j-p_i, midpoint m, and a Q-orthogonal direction n=(-rho d_y,d_x). Any equal-power center is c=m+t n. Each strict outsider condition (p_k-c)^T Q(p_k-c)>R², where R²=(p_i-c)^TQ(p_i-c)=(p_j-c)^TQ(p_j-c), is an exact affine bound on t. The checker intersects all six such rational bounds and chooses an interior rational t whenever the intersection is nonempty; for an unbounded interval choose a rational point in it. It then expands the squared radius by half the smallest positive outsider slack, making both endpoints strictly interior and all six outsiders strictly exterior. Each metric gives 18 genuine strict pair traces; their actual union includes all 28 unordered pairs (8 common). The check makes 216 literal positive outsider-power comparisons.

Run standard-library Python with T13040 model.py and witness.json:
    python3 -B check.py witness.json
The checker regenerates the point coordinates from the dyadic exponent data, all 56 orientation and 140 rank-one signs, the actual metric wall endpoints and strict contrast bound, plus the full real physical traces. This is a positive existence witness for class0/order63; it shows this order is not merely a sign-feasible artifact that could be excluded for all contrasts. It does not settle the minimum contrast within this order or within class0. Discovery used a log-gap coordinate search and exact integer exponent descent, but no numerical search is required in the proof.
