# Exact counterexample to historical fair collision Conjecture C

Scope: transport only, not A5 geometric Conjecture A. Let M=8, T=5. Every table has row sums 1 and the SAME column margin (31,31,32,33,33)/20. Take three matrices U,V,W, each the five rows of 20·I5 followed by the respective three rows below, then divide every entry by 20:

    U: 11 0 0  9 0
        0 11 0  0 9
        0 0 12  4 4

    V: 11 9 0  0 0
        0 0 12  0 8
        0 2 0 13 5

    W: 11 0  9 0 0
        0 11 0 9 0
        0 0  3 4 13

All entries nonnegative; all integer row sums 20; column sums 31,31,32,33,33. Integer energy vectors (column sums of squared entries before scaling) are

    U: (521,521,544,497,497)
    V: (521,485,544,569,489)
    W: (521,521,490,497,569).

Let the mixture choose U with probability t=649/1674, a uniformly random V under independent transpositions (1,2),(4,5) with total probability u=234/1674=13/93, and uniformly random W under (4,5) with total probability v=791/1674. All seven tables retain exactly the same fixed margins. No mixing across different margins is used.

The three expected unscaled energy classes are

    columns 1,2: 521−18u,
    column 3: 544−54v,
    columns 4,5: 497+32u+36v.

By direct substitution each equals 16073/31. Divide by 400: all five columns have energy 16073/12400. The uniform exact value is E(8,5)/5³=162/125 (Euclidean recurrence 8=5+3, 5=3+2, 3=2+1, 2=2×1). Strict difference

    16073/12400 −162/125 = 13/62000 > 0.

Thus uniform margins do NOT maximize fair collision energy. The historical Conjecture C in proportional-spectrum-transport-conjectures.md is refuted by this explicit finite rational certificate. It need not be the global optimum for these margins. A5 unrestricted arithmetic Conjecture A and finite spectral cluster Conjecture B remain OPEN: geometric admissibility requires old overlap, all actual diagonal norms, and low-neighbor maximum-height control in addition to fair collision energy. This counterexample alone does not construct a physical A5 competitor.