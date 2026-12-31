# Continuous nonuniform family of true type-mode geometric counterexamples

This supplement shows the stronger four-table physical counterexample is not an isolated rational choice. For EVERY real x in [1/10,17/100], fixed margin types (8−x,8,8+x)/5 with counts 2,1,2 give a strictly improving spectrally dominated fair transport energy. For admissible rational x the earlier exact fixed-margin physical construction applies directly (the real table/margin model also permits real fixed x whenever count and total margins permit, here type counts ensure μ=8/5 exactly).

Scale all base table entries by 5 (row sum5). Set a=3−x, b=3, c=3+x. Each of four base tables has first five rows 5I_5, followed by:

    A: (a,5−a,0,0,0)
       (0,0,b,0,5−b)
       (0,2a−5,0,c,c+b−5)

    B: (0,5−b,b,0,0)
       (a,0,0,0,5−a)
       (0,a+b−5,0,c,a+c−5)

    C: (0,a,5−a,0,0)
       (a,0,0,0,5−a)
       (0,0,a+b−5,c,a+c−5)

    D: (0,a,0,5−a,0)
       (a,0,0,0,5−a)
       (0,0,b,a+c−5,a+c−5).

Every entry nonnegative on the whole interval (linear endpoint checks), every row sum5, every column sum 8−x (first two), 8 (middle), 8+x (last two), verified as polynomial identities. After dividing by 5 these are genuine transportation tables.

Define ascending-coefficient polynomials:

    D = [1200,160,−704,−382,−206,−68];
    N_A = [384,368,348,−682,−414,−4];
    N_B = [576,−2976,−1996,1744,1255,162,8];
    N_C = [480,160,456,296,−135,−30];
    N_D = [−240,2608,488,−1740,−912,−196,−8];
    N_E = [38880,5760,−24480,−12940,−4960,−1870,−330,−60].

Here a list denotes Σ coefficient_j x^j, not observed samples. Mix the four tables with probabilities p_i=N_i(x)/D(x), then symmetrize within each type. The probabilities sum one by the exact polynomial identity ΣN_i=D. Let the candidate fair energy e=N_E/(25D). The verifier checks exact polynomial identities for every type's squared entry energy total, yielding per-label energy e. In particular no per-parameter numerical LP solve is necessary.

For the three type cross pairs define the scaled gap polynomial

    G_ij=40 Σ_k N_k O^{(k)}_ij −5 n_i n_j m'_i m'_j D +8 n_i n_j N_E,

where O^(k) is the row type-aggregate product in the SCALE-5 integer-polynomial table, n=(2,1,2), m'=(8−x,8,8+x). The sign of G_ij is the sign of actual minus e-isotropic off moment (denominator positive). Direct symbolic expansion gives

    G_AB = [107520,−570880,−310720,482560,284320,11560,−4600,240],
    G_AC = [0],
    G_BC = [−34560,576000,281280,−501280,−310560,−18360,7240,240].

The energy-improvement sign is that of E=5 N_E−162 D, namely

    E=[0,2880,−8352,−2816,8572,1666,−1650,−300].

All eight nonzero sign-critical polynomials D,N_A,N_B,N_C,N_D,E,G_AB,G_BC have strictly positive Bernstein coefficients on [1/10,17/100], checked with exact rational arithmetic (their minimum coefficients recorded in replay). This suffices for strict positivity everywhere on the closed interval because Bernstein basis functions nonnegative and sum one. Hence probabilities positive, e>162/125, and actual-minus-isotropic type off gaps positive for AB,BC and zero for AC. Row sums of type deficit vanish, so its PSD Laplacian is a connected path of rank2. Pure rows of each type give strict positive centered actual type covariance. The exact physical type-center transfer therefore gives all these improving real geometries with r=T−3, free extra dimension precisely two, leading normalized cost ≤(8/5)/e(x), as in the stronger certificate.

At x=1/6 this recovers the exact four-table certificate e=701563/540660. At x=17/100,

    e=10849963192921/8361528550000=1.297605231871...,

slightly stronger still. The point of the continuous interval is robustness, not a claim of global optimization over x or the wider finite-type transport problem. The verifier independently reconstructs all table polynomials, diagonal identities, cross gaps and positive Bernstein coefficients, plus the exact endpoint energy.