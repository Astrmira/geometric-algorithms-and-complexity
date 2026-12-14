# C2: nearly quadratic bit cost after changing charts

The following bounds are **data-only** rational-coordinate lower bounds on the same q-ary table (q=2^20). Every constant may depend on the fixed hypotheses.

* Under exactly the [bent-stack hypotheses](../c2-bent/README.md), including independent sign changes through tangency, the cost is Ω(m²/log m).
* The same bound holds in [the polar theorem](../c2-polar/README.md) if the separation condition is |β_t|≥D_t² m^(−K) for any fixed K. In particular arbitrary circle axes are allowed if |r_t−R_t|≥m^(−K)(r_t+R_t). There need not be a real pole.
* Under [the moving-pole rank condition](../c2-moving/README.md) with distance ratios ≤m^K the same bound holds. More generally, in [the outlier theorem](../c2-outliers/README.md) replace the good-set ratio by k^K and the conclusion becomes Ω(max{m,k²/log k}), retaining all n q^(−k) arbitrary outliers per fibre.

Here m=Θ(d) in application to the original even table. We do not assert these stronger exponents for the previous exp(K√m) condition numbers.

## Why a local maximum matters

With logarithmic windows the parent and child estimates g_v,W_v at one site can have W_v/g_v=exp(o(m)), much larger than the polynomial number of available continuations after freezing a chart. A global exception estimate of that size would be useless **per freezing prefix**. Instead discard only those radii small relative to a realized residual maximum in the same prefix, not to the global upper bound.

Fix one frozen chart, one sign-and-dyadic bin of its quadratic coefficient and one depth v. As in [the polar proof](../c2-polar/README.md) restrict evaluations to valid rows (where w is between 1/2 and 2 and ℓ≤r/2 in that chart). All coefficient points remain in the bin. For a valid occupied v-prefix J write the rescaled residual at its row as

    D_t(J) = 2 P_t · Z_J + σ (r_J²−ℓ²),      σ ∈ {−1,0,1}.

In nonzero bins divide separately by each absolute quadratic coefficient; in the zero bin do not divide. The estimates imply D_t(J)≥G>0 for matching t and D_u(J)≤G/2 for nonmatching u, where G is common **within the bin at the given site**. Put

    H_J = max { D_t(J) : t in the bin matching J }.

**Claim.** There are O(1+b) valid prefixes with r_J²≤40 H_J; in the zero bin all valid prefixes have that same count bound irrespective of radius. Here b bounds the bit cost and all nonzero coordinate magnitudes have log range O(b) as in the parent proofs.

Indeed take one maximizing representative t_J per such prefix. Then

    |2 P_{t_J} · Z_J| ≤ 41 H_J,
    2 (P_{t_J}−P_{t_I}) · Z_J ≥ H_J/2      (I≠J).

The second line uses H_J−G/2≥H_J/2, not merely G/2. Isolate the zero vector (at most one representative); group the remainder by signed dominant coordinate. In each group write P=x(1,y) in that signed frame, x>0. Bin x at a **fixed** ratio 1+1/1000, giving O(1+b) bins. Among three representatives in one bin, at the middle y one extreme's normalized vector has at least as large a dot product with the middle row's Z. Restoring its x loses at most 41 H_middle/1000 in the doubled dot product (also for a negative middle value), a contradiction. This proves the claim.

On the remaining valid prefixes the support at Z_J/|Z_J| has sign −σ and magnitude comparable to r_J²/|Z_J|, since at its maximizer D=H_J<r_J²/40 and ℓ≤r_J/2. Here Z_J is nonzero by the same inequality. All maximizers lie inside J, and the strict projection gap separates all its members from nonmembers. These statements persist under the common invertible planar metric change with its inverse transpose on coefficients. In particular we never require r_J² larger than a fixed fraction of W_v.

## Logarithmic windows and the original metric

Write M=m except in the outlier case, where M=k. Assume b=o(M²/log M); since b=Ω(m), the tree depth is polynomial in M. Put h=⌈C log M⌉ with C sufficiently large. All factors of fixed polynomial size needed for the chart denominators can be absorbed in E=exp(h/1000). In the polar case the random circle bound still works: when β<0, the ratio of the original normalization length to the pole circle radius in the nondistant case is O(m^(K/2)). The probability of Q<m^(−K−12) on any fixed row is O(m^(−6)); the positive case gives a deterministic bound. Thus the preliminary path and availability estimates in that proof hold by union and Markov over O_q(m) positions, before representative sampling. In the outlier case use its all-prefix projection argument on [k/8,k/4]. All other short reductions are unchanged.

For the bent case, apply the narrow-sector and three-witness argument with pair spacing h: the exclusions are O(m²q^(−h)) and axial positions are O(h(1+b/m))=o(m). The two-colour re-anchoring, sign orientation (η=1/50) and inner diameter grouping are therefore unchanged.

Use [the coloured logarithmic-band selection](../c2-coaxial/LOG.md) with four good positions f<j<l<n per group of L bands instead of three; in uncoloured cases all positions count as coloured and the same proof applies, on the working interval of length Θ(M). We give details of the constants to ensure a positive intersection.

* In the bent case the expected eligible-colour fraction before the bad-position estimates is at least 3η²/16−o(1)=0.000075−o(1). The sibling cost is ≤16/q, and the forward parity trials cost at most 0.00002+o(1) in fraction (use ⌊0.000009h⌋ trials per parity as there). All other density and span losses are o(1). The forward success probability is unchanged since the trials test child minima before sampling. These tighter explicit numbers, rather than a rounded 0.0001 total, suffice. In the other cases the path density event has constant mass at least 1/4 before negligible losses, for each eligible t.
* Choose one usable site per occupied band and keep a largest residue class modulo three, so selected sites are at least 2h apart. Enlarge the fixed L enough to allow Ω(M/h) groups with four such sites. The bound on total log U variation through Lh+1 steps at each possible start still loses only o(1) fraction by O((b+1)Lh)=o(M²) telescoping. Use j−h for the freezing prefix. The preliminary outlier and polar requirements on start anchors can be imposed at **all** possible starts before sampling, since the preceding failure estimates cover that many. Record the selected positions and representative proxies exactly as in the logarithmic band proof.
* The resulting T has conditional density exp(−O((M/h)log h)−O(log M))=exp(−o(M)) inside the starting vertical tree, which in the bent case begins at J₀. For v=j,l,n and previous w=f,j,l respectively, g_v/W_w≥exp(h/4)/64 and W_v/g_v≤exp(o(M)). The chord separation is at least exp(−o(M)) L_f(t₀) and L_{v+1}(t₀)≤exp(o(M))L_f(t₀). These are exactly the comparisons proved with the retrospective test. All free vertical depths used are ≥δ M for a fixed δ>0.

Apply the original-chart magnitude count with κ=δ/100. The number of excluded prefixes per level is exp(2κM+o(M)), still negligible. Apply the original signed arc marks at j and the perpendicular-extreme exclusions at l and n (the latter two charged below). The two ratios in [the polar proof](../c2-polar/README.md) give r_n≫r_l≫r_j since exp(h/4)/64 dominates all the E⁴ losses. For the moving-pole and outlier statements one may use exactly the same three-site argument: their a,F have linear numerators in X over the positive chart weight w, so the polar proof needs no modification.

## Freezing and charging

Run the three-site determinant transport with threshold exp(κM/6), which loses O(1+b/M)=o(M/h) windows deterministically. Use **all** earlier normalized vectors regardless of exclusions. The horizontal numerator at the frozen leaf thus gives the affine or antipodal chart of the polar proof, with projected lengths asymptotic to r_j,r_l on passing paths. The chart itself is determined by the j−h prefix and the fixed chord. Whether a path will pass the determinant test or the radial tests does not enter the choice.

In each new coefficient bin the match and miss gap in the claim follows from g_v/W_f≥exp(h/4)/64 (or the stronger bound for l), despite fixed rescaling and E losses. Apply the local maximum claim at j and l. Mark the transformed signed arcs at j; if there are ≤2 valid j-prefixes in the bin discard both. There is no need for a transformed perpendicular-extreme test since r_l≫r_j is already known in the original chart.

At each tested depth v and any fixed prefix at v−h, at most poly(M) of the q^h continuations are now forbidden by the local counts, transformed marks, and original perpendicular-extreme exclusions together. Indeed at l the j−h freezing prefix and the j ancestor are both fixed, and at n the l ancestor is fixed. Lists depend only on T and the appropriate prefixes, not on the eventual leaf; invalid rows need not be forbidden, since the earlier global and determinant tests guarantee validity in a surviving window. The intervals (v−h,v] are disjoint. Draw a uniform leaf in the starting tree before conditioning on T. For any prescribed r of these local exclusions the simultaneous probability is ≤exp(−c h r) by successive conditioning, with c>0 and C sufficiently large. The union over subsets of chosen sites costs exp(O(M/h)). Thus losing even half the windows to local exclusions has probability exp(−Ω(M)), negligible compared with T. Some leaf in T retains a window after all exclusions. At that window the transformed supports at j,l have comparable absolute values, but are respectively comparable to r_j,r_l, impossible.

This argument removes the **local** W_v/g_v cost, not the separate cost of comparing a miss with a match under very large denominator distortion. No claim for general unconstrained fibres follows.
