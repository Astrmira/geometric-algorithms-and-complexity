# Width is not the minimum number of actual J-chain colors

A strictly stage-injective actual seven-point stock has F-height four but every eligible ordinary J-chain cover needs at least five used buckets. This refutes an automatic Dilworth-number coloring claim in the presence of actual pair eligibility. The general integer cover conjecture is not refuted.

The score stock in a-order has F-ending rank sequence (1,1,2,3,1,2,4). The six actual J pair buckets are numbered 0,…,5 in the independent checker, with universal 0. The root lists are

    0: {0,3}
    1: {0}
    2: {0,3}
    3: {0,3,4}
    4: {0}
    5: {0,2}
    6: {0,1,2,3,4,5}.

Root 1 forces bucket 0. Root 2 is F-after 1, so forces 3. Root 3 is F-after 1 and 2, so forces 4. Root 4 forces 0; root 5 is F-after 4, so forces 2. Root 6 is F-after all six other roots, hence must avoid the four distinct colors 0,2,3,4 and needs a fifth. Assigning roots (0,1,2,3,4,5,6) to (0,0,3,4,0,2,1) is a valid cover, realizing exactly five. All orders and lists checked by exact integer rank and witness computations, with no three-collinear actual GP as independently verified in native output.

As separate exploratory controls, the high-height J search uses exact list-coloring backtracking (still fixing the F-minima to the universal bucket). Its deterministic 50,000 sampled actual stage-injective stocks contain 43,852 stocks of F-height at least four, up to height 11; all have a complete integer cover found without timeout or failure, in 641,590 search nodes. This does not prove any universal higher-height theorem. It is recorded solely as a finite empirical result.
