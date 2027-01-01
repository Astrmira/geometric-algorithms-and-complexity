# Complete weighted d=1 amplification exclusion for the fixed 20-center stock with one arbitrary added center

This finite result concerns the specific actual 20-point nonrigidity stock from earlier packets, with any additional real finite center q in general position and strict x/y order such that d≤1 is preserved. We impose no upper bound on the center stock's convex size, first-direction rank, or second-direction rank. For every such 21-center configuration, every admissible high-positive-slope sector-amplification table and all integers A,B,s≥0 satisfy the proposed d=1 binomial capacity after amplification. It rules out a much broader weighted construction architecture than the prior fixed central-rank insertion result. It is not a proof for arbitrary 21-center stocks, nor for arbitrary moving-center structures.

## 1. Exact geometric bank

Use the already proved complete 230-line arrangement-cell enumeration (old pair-chord lines, old x/y label lines) for inserting q in the fixed physical 20. There are 21,775 vertices, 87,860 local rational sector samples, and 22,386 actual open cells. This time the classification stops after checking the sole condition d≤1 using all real x-increasing/y-decreasing triples. It retains exactly 3,148 open cells. No original directional or convex-size bound is tested. Old coordinate ties are not in the definition; strict GP and x/y order are required in this architecture.

For each surviving cell use its exact homogeneous sample, multiply old coordinates by W, insert q=(X,Y), and sort by x. Compute the full ordinary endpoint H_ij table, local ordinary cup-ending u_i, and local second-direction rank v_i (positive B cap starting + negative C cup starting). These are constant on each original arrangement cell. Deduplicate by the entire integer triple of arrays (u,v,H), obtaining exactly 988 distinct actual rank tables. Thus every eligible real insertion is represented, not just numerical samples. The generated bank and every intermediate output have hashes in the manifest.

## 2. Exact scalar maximum

For each table define K0=max(2,max H,max u,max v). For s=0 and p=q=1/2, choose arbitrary nonnegative integer E,F with E_i≥u_i,F_i≥v_i,F_i+E_j≥H_ij. The dynamic program scans indices from right to left, maintaining the lower bound vector on F of not-yet-chosen indices. For each choice of E_j∈[u_j,K0], the optimal F_j is the already required lower bound, because making it larger only decreases that term and does not help earlier constraints; update every earlier F_i lower bound by max(old,H_ij−E_j). For equal remaining vectors retain the largest suffix objective. Scale all dyadic weights by 2^(2K0) to use exact integers. One can cap both E,F at K0 without reducing the objective nor violating any constraint, because H_ij≤K0. Thus this is an exhaustive maximum over all full tables, not merely a selected admissible table.

All 988 maxima are ≤1, 173 are exactly 1, zero greater; 418,553 state transitions and maximum state count 6. The scalar result alone is weaker than the following complete coefficient screen.

## 3. Full coefficient, all A,B and all s

For any fixed A,B,s≥0, maximize the amplification count
```
Σ_i binom(A+B−E_i−F_i,A−E_i)
```
over all admissible E,F of the center table, with omitted terms zero when E_i>A or F_i>B. The same descending state recursion is exact with these modifications:
* A label can be skipped, with zero contribution and no new constraint on earlier labels. This is not an illegal relaxation: such a label can be assigned E_i,F_i larger than both K0 and A,B, satisfying every incident constraint and giving zero term.
* If retained, choose E_j∈[u_j,min(A,K0)]; the optimal F_j is its required lower bound and must be ≤B. Add the exact binomial term. Update earlier required F_i by H_ij−s−E_j. Lower bounds may be clipped at B+1, since already excessive labels can only be skipped later.
* Keep the maximum suffix value for each identical residual vector, entirely arbitrary precision.

This maximizes over exactly all valid tables: every actual table's nonzero labels form one considered branch, retaining them with E reduced to ≤K0 and F minimal never loses count; every DP branch extends to an actual valid full table by assigning large budgets to skipped labels. Hence the optimization is exact. Using H of the full original center stock for constraints is deliberate, precisely the full-center lifting table architecture; this does not assert a bound for all possible subsets with recomputed weaker H.

It suffices to check 0≤A,B,A+B≤2K0 and 0≤s≤K0. For arbitrary E,F, cap each by K0; this preserves admissibility and improves every relevant nonnegative coefficient. The capped table has total degrees ≤2K0. If its proposed polynomial inequality holds coefficientwise at N=2K0, multiplying by 1+z propagates to every larger N. All smaller N are covered directly by the stated finite checks. For s≥K0 pair inequalities are vacuous, so the same admissible table set as at s=K0 applies and the candidate RHS binom(A+B,A)+s binom(A+B−2,A−1) only increases. Interpret the second term zero at A=0 or B=0.

The full exact screen over all 988 actual rank tables yields:
* s=0: 111,716 coefficient maxima, 19,172,343 state transitions, 67,855 equalities, zero violations.
* all s=0..K0: 872,252 coefficient maxima, 77,816,424 state transitions, 298,861 equalities, zero violations; maximum state count 6, no skips due resource limits.

The word "skipped" in optimizer resource output means an abandoned whole test due state count; zero occurred. Skipping individual centers is of course an exhaustively considered legitimate zero-term branch.

Thus this fixed stock plus any actual d≤1 one-center insertion cannot give a counterexample via ANY admissible high-positive-slope amplification table, for ANY parameters A,B,s. The result is exact in the specified construction architecture and genuinely broader than checking whether q itself fits central rank3/3. It does not exclude other geometry or a global d1 counterexample.
