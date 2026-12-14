# Sparse iid thresholds: one law with diverging gain at every intermediate scale

Let R=N/r, u=min(r,ln(eR)), and

    F(u)= ln(eu) / [(1+ln ln(eu)) (1+ln(1+ln ln(eu)))²].

For each 0<η<1 there is **one fixed atomless compact law** in three dimensions and one countable roster of open unit balls with rational centers sharing B(0,1−η) such that almost surely, on every sufficiently long iid prefix, simultaneously

    τ_r ≥ c R [1+F(u)]                       (1≤r≤N).

Moreover for **every fixed α>0** this same law has

    τ_r ≥ c_α R ln ln(e²R)                   (r≥(ln(eR))^α, r≤N).

Thus even for r→∞ arbitrarily slowly and R→∞, the factor beyond N/r diverges, without choosing a law after learning either rate. For r at least any positive power of log R the entire previous double logarithm survives. This does not give the full single logarithm, nor a constant fraction of N for unbounded r=o(log log N). As in [the portable chart](../c1-cantor/README.md), nets must be subsets of the actual prefix; the support can have Hausdorff dimension zero and be in general position.

## Local empirical transfer without paying for the number of parents

A tree has total probability w. At a chosen level it has P=2^p equal parents; each has 2^q equal children, arranged by the portable chart with the local threshold band [2^(q/8),2^(7q/8)]. All descendant signs are strict and tests exclude every other parent and tree. Set

    z=floor(log₂(wN/(4r))),     q/8 ≤ z−p ≤ 7q/8,     h=2^(p+q−z).

Call a parent defective if some selected trace of ≥h children has fewer than r empirical hits. Keep a single test per trace. There are ≤2^(6q) choices per parent for large q by lifting to affine halfspaces. Any such test has population mass ≥w·2^(−z)≥4r/N. If at least half the parents are defective, choose l=ceil(P/2) of them and one failing test from each. For that fixed choice the test sets on the support are **disjoint**. The count in their union is binomial with mean ≥4lr; failure forces fewer than lr, with probability ≤exp(−9lr/8). The choices cost at most 2^P·2^(6ql). In particular for q large and r≥128q the probability of losing half the parents is at most exp(−rP/4). No independent occupancies, conditioning or random choice of geometry is used. With the remaining parents, projection onto the represented children separately costs

    Ω(P · 2^q/h · log q) = Ω(2^z log q) = Ω(w R log q).          (1)

The local union bound pays q per failed parent, not log N. This is essential when r≪log N.

## Three reserves in a single measure

Give total mass 1/3 to each of these families, with equal shares between the two trees of any pair. Arbitrary initial finite splits into 2^p parents are allowed using the temporary marks of the portable chart. All logs are natural except where indicated.

1. Use the original [two trees](../c1-cantor/README.md) with total mass 1/3. Their proof works for r≥256 ln N: choose z=floor(log₂(N/(6r))) in their normalized law, so the actual mean of each required test is ≥2r and the same union bound applies. For bounded R use the all-support ball. This also retains the population lower bound, by rescaling ε by three for small ε.

2. For each j≥1 use a pair of trees with β=2^(−j), allocating within this reserve fraction 2^(−j). In the first tree start at some large integer p₀ and use child exponent q_i=8 ceil(p_i^β/8), with p_{i+1}=p_i+q_i. In the second use levels p'_i=p_i+q_i/2, so q'_i=(q_i+q_{i+1})/2. Both are integer schedules. The first covers [p_i+q_i/8,p_i+7q_i/8]. The second bridges to the next first-tree interval: writing q=q_i,Q=q_{i+1}, its endpoints relative to p_i are (9q+Q)/16 and (15q+7Q)/16. They overlap both intervals for 1≤Q/q≤2, which eventually holds for each fixed β. Thus every large z has q asymptotic to z^β on its selected tree. Both trees have the same w. For 1≤r<256 ln N we have z asymptotic to log₂ N and P≥N^(1/2) eventually for fixed j. Hence (1) applies simultaneously whenever r≥128q by summation over N,r of the failure bound. Take the countable intersection over j. For every α>0 choose β<α: then r≥(ln(eR))^α in this sparse band suffices eventually, and log q is asymptotic to β log log R. Constants may depend on α, the measure does not.

3. For j≥1 let q_j=2^(2^j). Allocate within the last reserve fractions proportional to
   1/[j(1+ln j)²], normalized by their finite sum. Use pairs with constant step q_j at every level and starts p=0 and p=q_j/2 respectively. For the finitely many small q_j where the chart is unavailable use arbitrary isolated children. At sufficiently large j the two intervals repeat every q_j/2 with width 3q_j/4, so every z≥q_j is covered.

For growing r<256 ln N choose the largest j with q_j≤r/4096. We may require j above a fixed constant, leaving only bounded r. Then q_j>sqrt(r/4096), q_j≤(ln N)/16 and log₂(1/w)=o(log N) uniformly over these choices. Hence z≥q_j and P=2^p≥N^(1/2) for all sufficiently large N. As before sum over N,r to obtain (1) simultaneously, with no separate union over an infinite family since j is a deterministic function of r. Here log q_j is comparable to log r and j comparable to log log r, giving Ω(R F(r)). In this band R=N/r has log R asymptotic to log N, so either u=r or r/u is bounded; the same order holds for F(u). For r in the finite leftover interval use one sufficiently large fixed j of this reserve and a fixed larger threshold r₀≥4096q_j; (1) there gives Ω(N) and monotonicity suffices. Together with reserve 1 this proves both statements (F is bounded below by a positive constant on [1,∞) since it is positive continuous and tends to infinity).

## Geometry of the countable mixture

Realize the countably many trees by a binary spine, peeling off one tree at each generation with its prescribed mass, reserving the remaining mass for the continuing spine. The infinite spine has probability zero. At each finite generation only finitely many simultaneous marks exist. Split by perpendicular-line marks or portable charts, preserving strict parent exclusions and choosing tiny descendant neighborhoods with all the determinant and diameter constraints in the previous proof. The common all-support ball contains the whole construction. This yields the stated compactness, nonatomicity, general position and dimension claims, including the limiting spine address. The roster is fixed before sampling.
