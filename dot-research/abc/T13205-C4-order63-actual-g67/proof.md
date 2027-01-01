# C4: improved true class0/order63 strict complete K8 realization with contrast below 67

This is a separate improved physical upper witness for orientation class0, axis-order index63 of T13040. It supersedes only the numerical quality of the earlier explicit local g<10164 witness, not its proof/history. The existing unrestricted global strict upper below 39.80147061 is unchanged. It is not a certificate of the local infimum.

Use the same x/y sorted labels
    X=(6,2,0,4,3,1,5,7), Y=(0,1,2,5,7,3,4,6).
The positive rational adjacent gaps along each order are
    x: 1, 437771/2500000, 61303/625000, 37/400000, 458091/2500000, 5232957/10000000, 14156969/10000000
    y: 1, 7200161/10000000, 53343/400000, 53793/500000, 1/1000000, 3957/5000000, 468247/1000000
Normalize the sum of gaps independently to one on each coordinate axis. This gives the following exact coordinate stock in label order:
    0: (11751084/33955147, 0)
    1: (14565221/33955147, 1000000/2429999)
    2: (10000000/33955147, 1563651/2209090)
    3: (12732857/33955147, 9804803/12149995)
    4: (12731932/33955147, 150904/186923)
    5: (19798178/33955147, 712836/934615)
    6: (0, 1)
    7: (1, 9804798/12149995)
The exact orientation word is 11259033427116627; it is stored losslessly as a string.

All 56 signed triangle determinants and 140 rank-one determinant signs match the original atlas case. There are 24 positive crossing walls tau=-U/V. The strict metric endpoint coefficients rho_lo=(999/1000)min tau and rho_hi=(1001/1000)max tau are computed with rational arithmetic from this exact stock. The checker proves rho_hi/rho_lo<67², and also compares both endpoints with the packet values. For display the strict contrast is approximately 66.7812926816939.

The native checker does not infer physical pair traces solely from wall signs: for each true metric and every pair, it solves the exact rational equal-power bisector interval for the center, chooses a rational feasible center, and expands radius squared by half the smallest positive outsider slack. Thus each certified pair is strictly inside while all other six points are strictly outside. Each true fixed shape has 18 such traces and their union is all 28 pairs. All 216 literal positive outsider-power comparisons pass. The procedure and interpretation are exactly as in the previous dyadic physical-witness proof.

Run with the unchanged T13040 model.py:
    python3 -B check.py witness.json
The replay first reconstructs all coordinates from the stated rational gaps, then independently performs the exact determinant, wall and real ellipse-center controls. No numerical optimizer is trusted. Discovery used a feasible log-gap sequential linearization of the actual directed determinant comparisons and contrast, followed by rational rounding (ordinary gaps at most seven decimal places, smallest gap 10^-6). Thus the result is an actual rational stock, not a limit at a coincident coordinate or an approximate angular relaxation.
