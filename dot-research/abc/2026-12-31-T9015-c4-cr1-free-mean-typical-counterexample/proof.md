# A genuine fixed-free-parameter counterexample to C-R1 mean/typical equality

## Theorem

For every fixed integer k≥2 and fixed rational b∈(0,1), there is a fixed semialgebraic **free** shape-parameter model, with smooth iid uniform stock on the unit square, every k-demand feasible almost surely, and repertoire cost monotone under **all** stock inclusions, such that

    log E(P_n)/log n → kb in probability,

and more precisely

    n^(-kb) E(P_n) →_d (2^k k!)^(-1) W^(-kb),
    W ∼ Exp(1).

Its mean exhibits three exact order regimes:

    E E(P_n) =
      Θ(n^(kb))              if kb<1;
      Θ(n log n)             if kb=1;
      Θ(n^(k+1−1/b))         if kb>1.

In particular for any rational 1/k<b<1,

    k+1−1/b − kb = (1−b)(k−1/b) > 0.

The typical logarithmic exponent is then strictly smaller than the expected logarithmic exponent. For example k=2, b=3/4 gives **typical exponent 3/2, mean exponent 5/3**.

This is an actual counterexample to the equality clause of the original broad C-R1 conjecture, not the earlier stock-derived bank extension. C-R1's convergence-to-a-deterministic-typical-exponent clause still holds in this example. Both exponents here are rational, so this does **not** refute rationality of the typical exponent, uniform denominator, or a properly separated C-R2/C-R3. The discrepancy lies precisely beyond the integrable (<1) regime of the monotone mean-to-typical theorem. It does not contradict that theorem.

## 1. Fixed semialgebraic physical model, including selected-label enforcement

Stock points are w=(x,z)∈X=[0,1]^2, both coordinates iid uniform independently. Take free shared shape parameter θ∈R^k. Auxiliary parameter u=(u_1,...,u_k) consists of k points u_j=(a_j,d_j)∈X, constrained by a_1<...<a_k. This auxiliary domain is fixed semialgebraic and ensures the k labels are distinct. Almost surely the stock has pairwise distinct x-coordinates, so every unordered k-subset can be sorted uniquely by x and represented by such a u.

Write b=p/q with positive integers p,q. Define I(θ,u,w) to hold iff

    w equals one of the k auxiliary labels u_j;
    |θ_j−a_j|<1 for every j.

Define O(θ,u,w) to hold iff

    w differs from every auxiliary label u_j;
    (θ_j−a_j)^(2q) < z^(2p) for every j.

Both are fixed finite Boolean polynomial sign predicates and I,O are disjoint. Selected and outsider demands are exactly as in the original C-R1 model.

For a given selected k-subset S, I at every point of S implies that every one of its k distinct actual points is one of the k distinct auxiliary labels. Consequently the label set is **exactly** S (no empty auxiliary slot, duplicated label, free external label or omitted selected point is possible). Strict order of the a_j then fixes the labels in their sorted-x order. The parameters θ themselves are entirely free in R^k; no θ is required to equal a sample point. Every outsider w∉S has a different label and must satisfy the strict power inequalities, equivalent to |θ_j−a_j|<z^b for all j. Thus the actual feasible shared-shape window is exactly

    A_(S,P) = {θ: |θ_j−a_j| < R(S,P) for every j},
    R(S,P) = min(1, min_(w∉S) z(w)^b).

For n=k the outside minimum is omitted, width 1. Sampled z>0 almost surely, so every selected demand is feasible. All finite stock events and repertoire optima are semialgebraically describable, hence measurable. For any inclusion P⊂P', an old demand's center stays fixed and R(S,P')≤R(S,P); its feasible set can only shrink. New demands may be added. A repertoire valid on P' therefore covers P, so E is genuinely inclusion-monotone. Adding a new point cannot activate a formerly forbidden shape. This is the original fixed-free-Θ model and not a sample-derived bank.

## 2. Conditioning on the global minimum

Let T=min_(w∈P_n) z(w), J the unique index achieving it (a.s.), and r=T^b. Every demand window has width R≥r; every demand omitting J has width exactly r. Because x and z coordinates are independent, conditioning on the full z-coordinate vector, and hence on T,J, leaves all x-coordinates independent uniform. In particular the n−1 x coordinates excluding J are iid uniform independent of T,J. We may work conditionally with this spatial stock.

Let Δ={a∈[0,1]^k:a_1≤...≤a_k} be the ordered simplex. Volume Δ=1/k!: the coordinate-permutation copies partition the unit cube up to its measure-zero sorting boundaries. Every demand center belongs to Δ.

Deterministic upper bound: all actual windows contain the open width-r box around their center. A rectangular mesh of spacing r (e.g. centers of grid cells of side r meeting [0,1]^k) hits all these inner boxes strictly. It uses O_k(r^(-k)) points for 0<r≤1. Alternatively one point per demand costs ≤n^k. Thus

    E(P_n) ≤ C_k min(n,r^(-1))^k.

This upper bound is valid for arbitrary spatial stock and arbitrarily tiny T, including T much smaller than its typical scale.

Conditional lower bound: partition [0,1] into grid intervals of length r, with a final shortened interval if necessary. Let M be the number of occupied grid cells of the n−1 spatial coordinates excluding J. We claim

    E[M | T,J] ≍ min(n,r^(-1)),
    Var(M|T,J) ≤ E[M|T,J],

uniformly for n sufficiently large and all 0<r≤1. For upper bound M≤min(n−1,ceil(1/r)). For lower if r≤1/2 there are floor(1/r)≥(1/2)r^(-1) full cells, each occupied with probability 1−(1−r)^(n−1)≥c min(1,(n−1)r), giving the stated lower. If r>1/2 at least one cell is occupied and min(n,r^-1)≤2. Negative covariance of distinct cell occupancy follows exactly from (1−a−b)^(n−1)≤(1−a)^(n−1)(1−b)^(n−1) for their disjoint masses a,b; summing covariance and individual variances gives the bound. The calculation is conditional on the z data, so independence is genuine.

Color occupied cells by their index modulo 4; choose one x from each occupied cell in the largest color class. This produces at least M/4 spatial points, any two differing by more than 3r>2r (strict spacing from half-open cells). For every k-subset of these points take the sorted k-coordinate demand center. Distinct selected subsets give distinct ordered vectors and differ in some coordinate by >2r. Their actual windows all have half-width exactly r, since none contains J, hence are pairwise disjoint. Each requires a different shape point. Therefore E≥binom(ceil(M/4),k) when the chosen class has at least k points (otherwise the trivial E≥1 remains). In particular there is a fixed c_k>0 such that

    E(P_n) ≥ c_k M^k,

for all M≥1: for M above a fixed multiple of k use the binomial lower bound, for bounded M reduce c_k and use E≥1. By Jensen, E[M^k|T,J]≥(E[M|T,J])^k. Combining with the upper and occupation lower yields, uniformly over the conditional minimum and pivot,

    c_k min(n,T^(-b))^k ≤ E[E(P_n)|T,J] ≤ C_k min(n,T^(-b))^k.

Furthermore if min(n,T^(-b))→∞ along any conditional regime, Chebyshev gives M≥c min(n,T^(-b)) with conditional probability tending to one, uniformly once this quantity is large. Thus the physical repertoire itself has the corresponding conditional lower order. This is a packing of real disjoint windows in free shape space, not a count of candidate labels.

## 3. Typical exponent and exact normalized distribution

The global minimum T satisfies

    Pr(T<n^(-1−ε)) ≤ n^(−ε),
    Pr(T>n^(-1+ε)) = (1−n^(-1+ε))^n ≤ exp(−n^ε)

for fixed ε∈(0,1). Hence T=n^(−1+o_P(1)), and r=T^b=n^(−b+o_P(1)). For b<1, min(n,r^(-1))=n^(b+o_P(1)). The conditional packing lower and deterministic upper from §2 already prove log E/log n→kb in probability.

We can determine the precise distributional constant as well. Let m=n−1 and sort the m x coordinates excluding pivot J. Write δ for their maximum consecutive gap including the two gaps to 0 and 1. Uniformly conditional on the z data, δ=O(log n/n) with probability tending to one: partition [0,1] into full regular cells of width about C log n/n (choose a partition into equal lengths with integer cell count near n/(C log n)); probability of any empty cell is at most cell-count times exp(−m·cell-width)=o(1) for sufficiently large C. If all cells are occupied, every gap is at most twice the cell width. Since b<1 and T=n^(−1+o_P(1)), we have δ/r→0 in probability and r→0 in probability.

The centers of all k-subset demands of this spatial stock form a C_k δ-net in Δ for the sup metric. To see this for arbitrary y=(y_1≤...≤y_k)∈Δ, choose for each coordinate an index q_i of a nearest sample x; choose the smallest index for ties, making q_1≤...≤q_k and distance≤δ. To obtain distinct ordered indices put j_0=0 and recursively

    j_i = min(m−k+i, max(q_i, j_(i−1)+1)).

These are strictly increasing because each upper cap increases by one, the inner maximum is at least j_(i−1)+1, and j_(i−1)≤m−k+i−1. They satisfy q_i−k≤j_i≤q_i+k: the lower follows q_i≤m and the cap≥m−k; the upper follows induction and q_(i−1)≤q_i. Hence |x_(j_i)−y_i|≤(k+1)δ by at most k index steps. This proves the net assertion including repeated or endpoint target coordinates. The k chosen indices correspond to an actual demand excluding J.

If E shape points hit every such actual width-r window, then Δ is covered by the closed sup balls of radius r+C_k δ around those shape points. Volume gives

    E(P_n) ≥ (1/k!)/[2(r+C_k δ)]^k.

For a matching deterministic upper bound select mesh cells of side ℓ=2r(1−ξ) with ξ∈(0,1), and choose their centers for all cells meeting Δ. Every center of an actual demand then has coordinate deviation at most ℓ/2<r, so this covers all windows strictly, including those involving J whose widths may be larger. The union of selected cells lies in the sup-distance ℓ enlargement Δ+[-ℓ,ℓ]^k, so the number is at most vol(Δ+[-ℓ,ℓ]^k)/ℓ^k. Since the fixed compact Δ has measure-zero boundary, this enlargement's volume tends to vol Δ as ℓ→0. Choose ξ→0 with r (e.g. ξ=min(1/2,√r)). Thus E(P_n)≤(1+o(1))/(k!(2r)^k) as r→0. Both bounds together imply

    r^k E(P_n) → 1/(2^k k!)   in probability.

The min statistic has nT→_d W exponential of mean 1, because Pr(nT>t)=(1−t/n)^n→e^(−t) for fixed t≥0. Since r^k=T^(bk), Slutsky's theorem gives

    n^(−kb) E(P_n) = (nT)^(−kb) · (r^k E(P_n))
        →_d (2^k k!)^(-1) W^(−kb).

The ordered-center k! factor is from the actual Δ volume in both upper and lower directions; it is not guessed from an unordered-to-ordered count. The limit is positive finite a.s., giving the typical exponent again. Its mean is infinite when kb≥1, foreshadowing the rare-event contribution below. Distributional convergence alone must not be used to infer convergence of means; instead we compute the latter directly.

## 4. Rare-event integral for the actual mean

The density of T is n(1−t)^(n−1) on (0,1). From the uniform conditional bounds in §2,

    E E(P_n) ≍ ∫_0^1 min(n,t^(-b))^k n(1−t)^(n−1) dt.

Write a=kb and t_0=n^(-1/b). Since b<1, t_0<1/n for n>1, and t_0=o(1/n). On 0<t≤1/n the density is bounded above and below by fixed positive constants times n, uniformly for n≥2. Split the integral at t_0 and 1/n:

- For 0<t≤t_0 the integrand count is n^k. This contribution is Θ(n^(k+1) t_0)=Θ(n^(k+1−1/b)). In particular there is no unbounded contribution missed at t→0: the repertoire cap precisely truncates it.
- For t_0<t≤1/n the contribution is Θ(n ∫_(t_0)^(1/n) t^(−a) dt). If a<1 this is Θ(n^a), since the upper endpoint dominates and t_0/(1/n)→0. If a=1 it is Θ(n log n), because log((1/n)/t_0)=(1/b−1)log n. If a>1 it is Θ(n t_0^(1−a))=Θ(n^(k+1−1/b)).
- For t≥1/n the upper bound is O(n^a), since (1−t)^(n−1)≤e^(−(n−1)t), and with u=nt,
    n∫_(1/n)^1 t^(−a)e^(−(n−1)t)dt
       ≤ n^a∫_1^∞ u^(−a)e^(−u/2)du = O(n^a).
  This contribution also has lower order ≥c n^a using t∈[1/n,2/n] when n large, though only the upper is needed.

The first contribution's exponent differs from a by (1−b)(k−1/b), which is negative, zero or positive according as a<1,=1,>1. This proves all three mean regimes. In the counterexample regime a>1, the event T≤t_0 has probability Θ(n t_0)=Θ(n^(1−1/b)), vanishing polynomially, while the conditional expected cost there is Θ(n^k). That single actual rare-event regime already forces the larger mean exponent and the matching integral upper shows it is the full order, not merely a heuristic.

## 5. Interpretation and corrected conjectural scope

The original C-R1 asserted both deterministic typical power and equality to the mean power for every fixed-free semialgebraic model. The latter assertion is false for any k≥2 (take b∈(1/k,1) rational). The fixed local witness causing all widths to shrink together is one unselected outsider, not a presence-activated virtual pivot. Its universal outside predicate is exactly what one naturally encounters in geometric selection: a single extreme point can restrict all demands that exclude it. The family still has smooth uniform input, fixed bounded-degree geometry, all demands feasible, and full sample inclusion monotonicity. This is why the earlier stock-bank monotonicity obstruction does not apply.

A corrected ambitious formulation should distinguish:

- C-R1a: the typical logarithmic exponent exists deterministically;
- C-R1b: the mean logarithmic exponent exists;
- C-R1c: these agree (now disproved in general; proved for all-inclusion-monotone 1≤E≤n when the mean exponent exists, and more generally the <1 / upper-envelope regimes);
- rationality and uniform-denominator questions for each existing exponent separately.

In this counterexample both powers are rational and a finite local extreme-value calculation fully explains them. It does not settle C-R1a/b in general or the rationality/local valuation conjectures. The limiting heavy-tailed law and its transition at exponent one do suggest that future universal formulations must track not only typical geometry but also correlated rare global witnesses and truncation ceilings. Those broader claims remain conjectural.
