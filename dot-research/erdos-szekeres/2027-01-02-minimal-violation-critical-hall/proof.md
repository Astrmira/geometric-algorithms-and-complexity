# Necessary one-missing-unit Hall and tensor structure of a normalized minimal overweight table

This is a conditional structural theorem in the weighted Erdős–Szekeres path dual, not elimination of its remaining counterexamples. Use actual GP stocks, ordinary rank path score L and nonnegative integer label prices t as in main path_dual.md. We use previous packets equality-insertion-saturation (minimum-stock dyadic excess and unselectable insertion), equality-deprice-interval-resource (simultaneous price reduction by interval layers; only its *path bound*, which does not assume the stock's weighted validity), and interval-resource-euclidean-tensor (actual shared-label tensor, using Theorem 1.1 of 379).

Suppose a counterexample to S=sum 2^(-t_i)<=D(Q,t)+1 exists. Among all hypothetical violations choose minimum number of points n, then minimum maximum price T=max_i t_i, then **maximum** integer D among those. This last maximization is different from an earlier optional minimum-D batch-cut normalization and is used here. D is bounded between 0 and n-1, so the selections make sense; T>=1 (indeed the known price-at-most-four range gives T>=5). Put B=2^T, epsilon=1/B and w_i=2^-t_i.

## Canonical intervals on a violating stock

Minimum stock implies S=D+1+epsilon by the earlier dyadic argument. Every positive-priced label is on an optimal paid path. Otherwise lowering its cost by one adds at least epsilon to S and leaves D unchanged (all formerly nonmaximal scores are integral and gain at most one). If the maximum price stays T, this makes the excess strictly larger than epsilon, impossible on a smallest-stock violation; if the maximum decreases, it contradicts the second normalization.

Use canonical prefix potentials E_i and F_i=D+t_i-E_i, index i zero-based, L=n-1-D. As before each positive label has E_i<=i and F_i<=n-1-i, because it is active and raw partial path lengths are bounded by the available stock points. Hence its interval I_i=[i-E_i,i-E_i+t_i) is contained in [0,L]. Zero-price intervals have length zero and may lie outside, still handled by the previous signed-crossing proof. Each layer subset R gives valid prices

    k_i=|I_i intersect R|,

i.e. lower t on the complement layers. The exact signed-crossing theorem, independent of any weighted-validity assumption, gives

    D(k)<=D+|R^c| = n-1-|R|.                              (1)

Introduce the same weighted atoms (one atom per nonempty subset A of each I_i, weight w_i). Their total mass is

    sum_i(1-w_i)=n-S=L-epsilon.

Their touching mass on R is the exact identity

    touch(R)=sum_i(1-2^(-|I_i intersect R|))=n-S(k).      (2)

Indeed an interval with t_i layers has 2^t_i-2^(t_i-k_i) subsets touching R, each of weight 2^-t_i.

## Every proper layer subset satisfies Hall; only the full set is one unit deficient

If touch(R)<|R|, equations (1),(2) give S(k)>n-|R|>=D(k)+1: another violation on the same stock. Its maximum price cannot fall below T by the normalization, so max k_i=T. By the minimum-stock dyadic argument, this new violation has exact excess epsilon. Since

    S(k)-(D(k)+1) = [|R|-touch(R)] + [n-1-|R|-D(k)],

the second bracket is a nonnegative integer, the first strictly positive, and epsilon<1. Hence D(k)=n-1-|R| and |R|-touch(R)=epsilon. If R is proper, this D(k)>D, contradicting the maximal-D normalization at minimum n,T. We have proved

    touch(R)>=|R| for every proper subset R,
    touch(all)=L-epsilon.                               (3)

Equivalently the contained-atom mass satisfies G(R)<=|R|-epsilon for every nonempty R, using total mass L-epsilon and the proper complement. Full G=L-epsilon. These are exact inequalities, not asymptotic.

Multiplying every atom by B gives precisely BL-1 integer unit atoms and (3) says every proper set of layers has at least B|R| distinct unit neighbors. Fix **any desired missing layer r0**. Give each layer capacity B except r0 capacity B-1. Hall's necessary/sufficient demand condition for every layer subset R is touching unit supply at least its total capacity; this holds for every proper R by (3) and for the whole set by equality. Thus an integral bipartite assignment of all unit atoms meeting all these capacities exactly exists. In particular the single missing unit may be placed at *any* chosen layer, not necessarily a particular one inferred from geometry.

Additional elementary consequences: if L>1 then every layer is covered by at least two positive intervals, since singleton touch is one half of interval count; yet its total active w mass G({r}) is at most 1-epsilon. Every adjacent layer boundary must be crossed by some interval (otherwise the two proper sides would have disjoint touching atoms of total at least L). Thus the overlap graph on layers is connected. These statements are necessary on the normalized violation, not on arbitrary stocks.

## Additional tight-path antichain constraint

On the same canonical paid tight DAG, no antichain of positive labels (under zero connector slack reachability) can have total w mass >=1. If it did, lower every price on it by one. A path visiting m of these labels incurs at least m-1 connector slack, so its net rises by at most one. Its mass rises by at least one, leaving a violation with max price <=T. A smaller max violates minimal T; otherwise if D'<=D, the new excess is at least 1+epsilon, against minimum stock; hence D'=D+1 contradicts maximal D. Since w are multiples of epsilon, the maximum weighted antichain mass is <=1-epsilon. Standard weighted Dilworth (duplicate each node B w_i times) then covers the positive-label multiplicities by at most B-1 chains of zero-slack reachability. Each such chain fits into an optimal paid path (all positives active). This is another necessary finite constraint. It does not assert that the interval layers are all antichains exhausting every possible antichain; indeed a previous actual equality example has a weight-one antichain but no weight-one single interval layer.

## Exact relation to deleting a maximum-price point

Delete any maximum-price p. The old stock Q has D(Q,t|Q)=D and S(Q)=D+1, and its unselectable insertion of p leaves D unchanged, by minimum-stock theorem. Every positive old label is active on Q (all price vectors on this smaller stock satisfy the weighted bound). Its canonical prefix E_i and canonical suffix B_i (cost of i omitted in both) in Q have E_i+B_i-t_i=D. In the full violating stock P both canonical scores can only increase, since any old price path and its cup/cap witnesses still exist. But their sum minus price is at most D in P. Both must therefore stay exactly unchanged. This is also true for Q augmented with p only as unselectable (sandwiched between Q and full P). The old positive intervals change **only by their x-index shift**: those left of p are unchanged, those right of p translate one layer to the right. Then insert the new positive interval of length T for p. Zero-price labels create no atoms, so no active assumption about them is needed. The old equality resource has L-1 layers and total atom mass L-1; the new near-critical resource has one extra layer and the extra label's atom mass 1-epsilon. This is an exact combinatorial synchronization of nonsaturating insertion with the interval network; no claim it alone rules out the insertion.

## Near-star Euclidean tensor consequence (379)

For the normalized violation, form the actual shared-label tensor from the BL-1 unit atoms just as in interval-resource-euclidean-tensor: each binary label shared by common source o and all layers of its atom support A. Its integral assignment above restricts it locally to the graph-star tensor with B binary wires at each layer except the arbitrarily chosen r0, where there are B-1. Applying 379 Theorem 1.1 with source at zero and layer vectors x_r gives

    sum_{i,A} w_i W(0,x_A) >= sum_r ||x_r|| - epsilon ||x_r0||.

Since r0 arbitrary, choose the layer of minimum norm. Thus price gap relative to the full star satisfies g>=-epsilon min_r||x_r||. In particular if any layer is placed at the source, there is no negative gap bound. This is a true tensor restriction to a *near-star*, not to the full star (across the source cut the tensor has rank 2^(BL-1), so full B L independent star bits cannot be produced). The one-unit obstruction is real in this abstraction.

The exact layer-cake decomposition from the previous 379 packet now reads

    g = sum_{i,A} w_i [W(0,x_A)-max_A||x_r||]
      + integral_{min||x_r||}^infty [touch(R_s)-|R_s|] ds
      - epsilon min_r||x_r||,

where R_s={r:||x_r||>s}. The first and integral terms are nonnegative because each nontrivial superlevel set above the minimum is proper. This specifies both directions of the missing-bit price obstruction. Equality in the near-star bound requires ray alignment within each positive interval and Hall tightness of the proper radius superlevel sets (same strict mean-width argument as prior). Since overlap graph is connected, if all layer norms are positive this ray alignment is a common ray. All layer vectors identical nonzero attain g=-epsilon*their norm; thus 379 by itself cannot eliminate this abstract deficit.

Official 379 source: https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/intro.tex (Theorem 1.1 directly used as a premise).

## Abstract negative controls and scope

The critical Hall conditions themselves are consistent finite interval conditions. For T=2,L=2 the intervals [0,1),[1,2),[0,2) have atom mass 7/4=2-1/4; each singleton touches exactly one, full deficit 1/4. Positive interval masses 1/2,1/2,1/4 are consistent with an abstract poset in which the two disjoint singleton intervals are comparable and the long interval incomparable to both; weight maximum antichain 3/4<1, maximum price on any chain 2=L. This is **not** an actual ES point stock or violating table (known small-price theorem rules T=2 out). More abstract examples through T=9 with a full interval of length T and L=T satisfy all the critical touching inequalities (native control provides explicit arrays). No claim of geometric realization.

The missing step remains a geometrically necessary condition, beyond these resource/Hall/tensor consequences, that forbids such a critical resource arising from an actual normalized violating stock (or forces a full-star restriction). These finite necessary structures sharpen the obstruction and encode it physically in the spectral tensor setting; they do not prove that weighted ES fails or holds.
