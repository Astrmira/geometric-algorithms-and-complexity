# The occupancy law survives adaptive erasures on near-exponential windows

Use the **same random construction**, menu weights and ball library as [iid occupancy](../c1-iid-occupancy/README.md); we strengthen the almost-every-realization conclusions. Write L=log₂ N, v=log₂ L, Q=Nv/L. For some absolute a>0, almost surely for all large N, in every N-block starting at 0 through floor(exp(aQ)), even after an adversary deletes **any** ≤aQ observations (chosen separately per block and threshold), the two lower bounds there still hold, with k ranging up to the surviving size. We keep N as the original size in g=kτ/N and in the RHS. This is erasure, not insertion: potential net points must be survivors. Neither full single-log C1 nor saturation at logarithmic k follows.

## Small k: high-confidence exchange

Use the local notation and parameters D,d,b,H,n,p,h,s of iid occupancy. For one k in [d²,2d⁴], choose K=ceil(k/(c₁d)) as there, with a sufficiently small absolute score constant c₁. We show that except with probability

    exp(−Ω(np s/K)),

**every** set S of ≤βn/h occupied labels, β=γs/K for a small absolute γ, misses a path containing ≥k occupied labels. The point is to avoid paying for one atypical line anywhere in this enormous table.

At the entry to any round, write q for occupied fraction on each permutation line (length m=H³) and sum over positions, repeating q m times. A line is irregular outside [1/(2h),2/h]. Require
1. total occupied count ≤2n/h;
2. sum of q+1/h on irregular positions ≤βn/h;
3. sum of q on positions with q>1/2 ≤γ n/(hK).

Failure over all rounds costs exp(−Ω(np s/K)). Indeed conditional on all permutations but before drawing occupation, the line counts in any single round are independent Bin(m,p), hp→1 uniformly. For an irregular count j the point probability is ≤exp(−c(j+m/h)) by binomial tails: below m/(2h) use the lower tail, above 2m/h use the multiplicative upper tail. Above m/2 use ≤exp(−c j ln h) by the binomial coefficient bound. Sum over at most (m+1)^(n/m) count vectors, charging only the indicated irregular counts. The entropy term is negligible even against n/(hK), and ln h≫s. The first condition follows directly by Chernoff.

Fix the occupied roster, S and previous rounds. On a qualifying entry use the independent output comparison of [stretched exchange §§1–3](../c1-exchange-stretched/README.md) with the following changes, just for finding pairs this round:
* Normal lines keep the true good/bad proportions (bad means S).
* On irregular lines color **all** occupied sites bad; fill each remaining empty site independently with a dummy bad mark so the resulting bad marginal is max(q,1/(2h)). Equivalently use this independent augmentation after conditioning on the true output counts. The unconditioned comparison has independent positions, and the same conditioning cost exp(O(n b/H³)) applies.

Thus each position has total mark probability at least 1/(2h), good probability ≤2/h, and bad probability r with Σr≤2β n/h, Σ_{r>1/2} r≤γn/(hK). A successful exchange in this stricter coloring is safe in reality: endpoints are truly good, and extra marks only forbid paths. No marks persist into another round.

Tile h by 2A by h boxes, A=16hK, as in iid occupancy. At least half the boxes satisfy simultaneously

    Σr ≤ 64βAh,             Σ_{r>1/2}r ≤ 32γAh/K

by retained volume ≥n/2 and averaging. Discard columns with any r>1/2 or total r>s/2. This costs at most 3072γ h² columns. In remaining columns the same no-bad and count argument gives success probability ≥2^(−s−1) in the interior of each paired interval of length A, since good probability is ≥1/(2h)−r.

Discard slice pairs where either terminal slice has Σr>h/16, losing ≤1024βA pairs. On a remaining slice remove rows and columns with bad sum >1/2 from endpoint consideration (at most h/8 of each). The remaining cells have total good expectation ≥(3/4)h/2−h/16. For each, row and column combined excluding the cell have total mark probability ≤5 by summation, individual probabilities ≤1/2 (normal lines ≤2/h, irregular lines all bad). Hence isolation costs at most a factor 2^10. The same bounded-change martingale as in stretched exchange gives Ω(h) isolated good endpoints except with probability exp(−Ω(h)): the sum of mark probabilities over the slice is ≤2h+h/16, so the variance bill is still O(h). Choose γ small compared with the squared endpoint constant.

The rest of the matching argument now applies without change: for each pair condition only on its terminal slices, different candidate edges have independent interior columns, and union over unmatched sets costs ≤4^h. Combining the independent endpoint-count tails and the union over individual pair matching failures gives box failure exp(−Ω(h²2^(−s))). Thus a qualifying round fails to supply Ω(n/h) disjoint pairs with probability ≤exp(−Ω(n 2^(−s)/(hK))) after conditioning. Even though the entry tests are random, they are known before the current permutations. For ≥d/2 qualifying failures multiply sequentially and pay 2^d. Union over S costs exp(O(ns log d/(hK))); d 2^(−s)≫s log d for d₀ sufficiently large. Following all genuine good trajectories, swapping at successful pairs and ignoring all temporary colors, gives the desired score exactly as in the cited argument. This proves the claimed high-confidence estimate.

## Aggregation and erasures

Poissonize as there, and fix one menu choice for k≤L. The PT tables are independent jointly over geometry and sampling. Except with probability exp(−Ω(PT np s/K)), at least half satisfy the strengthened conclusion, by a binomial bound (np s/K tends uniformly to infinity). In each successful table take S to be the projection of the proposed survivor net **together with all erased observations in that table**. A missed path would still have k distinct surviving labels, so net size plus deletion count is at least

    Ω(PT np s/K) = Ω(N w log₂ d / k).

This uses only the same nominal y nearest x and PT np=Θ(N w/d). For bounded k use one fixed larger threshold by monotonicity. For k≤√L the first menu gives w log₂ d bounded below by a positive constant. For √L<k≤L the second uses bounded j, giving w log₂ d=Ω(v). Hence the exponent and deletion budget are uniformly Ω(Q), and choosing the better of the two menus preserves the precise small-k bound. Conditioning the total on N costs O(√N).

## Far bank: greedily extract fresh pieces

For k≥L and R=N/k large use the same far bank, notation and window as [iid odometer](../c1-odometer-iid/README.md), but take A a sufficiently large absolute constant. There are M≤N² label positions, each with mass ≥A/(Rh), h=ceil(C D 2^(T−t)), and the family of traces of size ≥h has transversal number U≥c R log₂ D. There are ≤6N¹⁰ traces. Here D=Θ(log₂ R). Suppose a projected survivor net has size <U/2. Among traces it misses, repeatedly choose one with ≥ceil(h/2) positions outside the pieces already selected, and take exactly that many fresh positions in a fixed tie order. When no further choice is possible the union of j pieces meets every missed trace in ≥h/2 positions. Thus O(j log₂ R) more positions suffice to hit them all, by sampling from the union with replacement and using the sharper count ≤6M⁵≤6R¹⁰. Consequently

    j ≥ c' R log₂ D / D.

For any fixed ordered list of j such traces the disjoint pieces are determined by the list (not the net). Their combined sample count has mean ≥Ajk/2. The chance of fewer than Ajk/4 observations is ≤exp(−Ajk/16). Union over ≤(6N¹⁰)^j lists and sum over the indicated j: since k≥L and A is large the cost is exp(−Ω(Q)), using jk≥c'N log₂ D/D≥c''Q. But surviving counts in these pieces total <jk, because every chosen trace misses the net. Therefore Ω(Q) deletions are necessary. Bounded R uses the covering ball and k no greater than surviving size.

Finally sum over k and exp(aQ) starts, taking a small enough for both deletion and probability margins. The errors are summable, so Borel–Cantelli and Fubini give the stated fixed law. Overlapping starts need no independence. The proof concerns the original random construction almost surely; it does not certify every deterministic choice satisfying only the previous weaker estimates.

Run python3 -B check.py for finite arithmetic and exhaustive greedy extraction controls. These do not simulate the asymptotic law.
