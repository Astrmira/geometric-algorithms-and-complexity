# B3: ordered terminal confidence channels, and when a random split helps

At the final binary experiment in the critical-erasure calculation, let X be the centered posterior score, (U=\mathbb E X_+), and (G=\mathbb E|X-X'|) with an independent copy. The coefficient is (1/3+UG²/2). A randomized reporting channel with at most M symbols can always be weakly improved for this coefficient by a **quantile-interval channel**, using the same report probabilities. The channel may randomly split a posterior atom at a bin boundary. That proviso is essential: an exact five-atom experiment below has a three-bin random split strictly better than every deterministic three-symbol mapping, even a noncontiguous mapping. Here “terminal” is essential too; this is not an assertion that the same binning optimizes internal reports before the nonlinear recursion.

## Rearrange an arbitrary channel

Let its symbol probabilities be (w_1,\ldots,w_M) in increasing order of the symbol score means (y_1,\ldots,y_M), dropping empty symbols. Lift X to its increasing quantile function on [0,1], randomizing rank within equal-X atoms independently. Assign the lowest (w_1) quantiles to the first symbol, the next (w_2) to the second, and so on. Let the new score means be `y'_i`; they are also nondecreasing. For each tail of symbols of mass (W=\sum_{i\ge j}w_i), its assigned original first moment is at most the integral of the top W quantiles of X. Indeed its assignment probability lies in [0,1] and has integral W, and moving any probability from below the cutoff to above cannot decrease its integral against the sorted scores. The reordered consecutive tail attains that integral. Thus every upper-tail integrated quantile endpoint of the output distribution weakly increases, while its mean stays constant. The two piecewise-linear integrated quantile graphs use the same mass breakpoints, so the new score dominates the old in convex order (equivalently compare the stop-loss functions, by taking the supremum of the upper-tail integral minus mass times the threshold).

It follows that U increases. G also increases: replace the first independent output by the dominating one using convexity of `x→|x-y|` for every fixed y, then replace the second. Both quantities are nonnegative, proving the monotonic coefficient claim.

## Exact optimization when restricting to whole-atom contiguous bins

For sorted scores (x_1\le\cdots\le x_N) with masses w, replacing a bin by its mean preserves every cross-bin contribution to G, because its sign is predetermined by the order. The within-bin loss is
```
C(i,j)=2 Σ_{i≤s<t≤j} w_s w_t (x_t−x_s).
```
This gives O(1) interval evaluation by prefixes of w, wx, and weighted accumulated differences. This cost is Monge: for i≤j≤k≤l, C(i,l)+C(j,k)−C(i,k)−C(j,l) is twice the nonnegative sum over outer pairs with s in [i,j) and t in (k,l]. A deterministic interval bin wholly on one side of zero loses no U. If no bin crosses zero, minimize total C by contiguous partition DP separately on the two signs and allocate M bins. Otherwise fix the sole crossing interval. Its U loss is the lesser of its positive and absolute negative first moments, independent of how other bins are placed. Thus choose the best G by two prefix/suffix DPs again and allocate the remaining bins. Enumerating every crossing interval and allocation gives O(M N²) arithmetic time and O(MN) memory including the DPs. A zero score can be assigned consistently to either sign. This solves the stated whole-atom interval class, not general randomized optimization.

## A genuine strict advantage from splitting an atom

Use masses proportional to (10,10,4,11,7), and scores (-715,-85,125,335,545)/1000. Their mean is zero. They are legal under p=13/25: if (c_i) is the normalized mass, choose binary-input conditional masses (P_1(i)=c_i(1+x_i)) and (P_0(i)=c_i(1-(p/(1-p))x_i)); both rows are nonnegative and normalize. Send the first atom to bin 1, the second to bin 2, 1/20 of the third to bin 2 and its other 19/20 to bin 3, and the last two to bin 3. Exact enumeration of all 3⁵ deterministic maps verifies strict inequality of the coefficient. These small data are a constructed binary experiment, not estimated B3 boundary parameters or a new critical threshold.

Replay: `python -B check.py | diff - CHECK.txt`.
