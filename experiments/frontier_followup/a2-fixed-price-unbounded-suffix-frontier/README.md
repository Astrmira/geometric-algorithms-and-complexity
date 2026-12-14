# A2: an unbounded fixed-price shared-suffix frontier with two exceptional sources

The [bounded vertical aspect FPT branch bound](../a2-width-three-vertical-aspect-fpt/README.md) enumerates shared proper suffix owners. Here the number of necessary options for a prefix-independent local cost menu is unbounded even at k=2 and for one fixed physical price vector. This does not prove parameterized hardness or rule out a solver that retains the ordering information instead of enumerating a menu.

Use rows −1,0,b, b=4^(4m), m≥2. Let d_j=4^(3m+j−1) for 1≤j≤m. The columns, in increasing order, consist of the m negative positions
```
-b+3,   -b+(5/4)d_1, …, -b+(5/4)d_(m−1),
```
then −1/2,0,2 and d_1,…,d_m. All consecutive gaps are less than b. Lower quadrants are therefore axis-certified. For an upper quadrant, only the left or right gap 2 at sources 0,2 passes the existing exception tests: the opposite gap is less than b and its lower-edge slack is 3. The two smaller gaps at the origin-side transition are ≤1. For any other gap a, a is much larger than √b; the available forward displacements are either in [a,1.4a] or at least 2a. For the short end this follows from the geometric run (in the backward direction the entire same-cluster displacement is at most 4a/3 plus the half-unit shift); crossing to the other run from an internal gap lands past 2a. Across the large intercluster gap, all available first-side displacements are within 1.4a. In [a,1.4a], slack 2ad−d²−1≥0.84a²−1>2b, and at d≥2a it is negative. Thus all such directions pass the near-double arithmetic test. The exact checker independently evaluates every actual displacement at all tested sizes.

At s=(0,0) the retained upper-right row includes X=2,d_1,…,d_m, since each is <2+b/2. The edge q_i to (d_i,−1) pays precisely d_i,…,d_m in that row: its threshold d_i/2+(1+2b)/(2d_i) lies strictly between the preceding column and d_i. It also pays its ordinary remote endpoint's nearest left demand, since its preceding gap is at least 3d_i/4, giving 2d_i g>d_i²+1. These are actual shared options, not artificial menu entries.

From s the upper-row prefix edge p_j into the j-th negative column −b+δ pays 2,d_1,…,d_(j−1) only. Its threshold is δ+δ²/(2(b−δ)); for j=1 this is between 2 and d_1, and for other j it lies between d_(j−1) and d_j. Therefore p_j and q_i together pay the whole retained row exactly when i≤j. Set w(q_i)=m−i in a single physical price instance. Every prefix p_j has a unique cheapest eligible shared suffix q_j among these options. Any fixed prefix-independent sublist preserving all these conditional values must contain all m. No claim is made that every suffix is bought by the one global optimum, or that ordered compatibility cannot be compressed by a different algorithm.

Replay `python -B check.py | diff - CHECK.txt`. The tests use literal strict squared distances and exact rational axis arithmetic.
