# Sharp aspect exponent and linear critical-aspect capacity in iid Minkowski guard palettes

The extreme kernel discontinuities proved earlier exploit unbounded ratios of site gaps. This theorem identifies the exact geometric scale necessary and sufficient for nonvanishing normalized packing, uniformly over every fixed finite positive moving-average kernel, and shows how much of the entire unrestricted coefficient can be recovered using only a sharp polynomial aspect budget rather than a superincreasing construction.

Fix d≥2, finite support S⊂{0,...,q−1} with positive normalized weights, and k>q increasing real sites x_0<...<x_(k−1). Write
  A(x)=max_i (x_(i+1)−x_i) / min_i (x_(i+1)−x_i)
for the aspect of an individual motif. The moving-average guards are consecutive open intervals indexed i=0,...,k−q−1, widths a_i=Σ_s w_s g_(i+s)>0.

For C>0 define G_d(C;k) as the supremum of E[b_d]/k^d over iid draws of d k-site motifs from a common finite distribution all of whose motifs satisfy A(x)≤C k^(d−1). Define the critical aspect envelopes
  Γ_d^-(C)=liminf_(k→∞) G_d(C;k),
  Γ_d^+(C)=limsup_(k→∞) G_d(C;k).
The unrestricted iid variational coefficient Γ_d is the earlier limit and supremum over motif sizes. No existence of the restricted limit for every C is assumed.

**Theorem.**
1. If a general sequence of motif aspect bounds A_k=o(k^(d−1)) is imposed, the normalized unrestricted-in-law packing under those bounds tends to zero. For the critical budget, Γ_d^+(C)≤min{C,Γ_d}.
2. Every finite iid local motif law π on a common k_0>q sites gives a quantitative lower
   Γ_d^-(C) ≥ g_π/(1+K_π/C),                          (1)
   where g_π=E_π[b_d]/k_0^d, and K_π is a finite positive constant depending only on d, k_0 and local diameter/minimum gap data of π; an explicit bound is given below.
3. In particular for every C>0 the normalized density is positive; both Γ_d^-(C),Γ_d^+(C)=Θ(C) as C↓0 (constants depend on d, kernel and one finite local law). And
   lim_(C→∞) Γ_d^-(C)=lim_(C→∞) Γ_d^+(C)=Γ_d.
   Thus the **exact aspect growth exponent d−1** suffices to recover the entire unrestricted coefficient to arbitrary accuracy, by a finite constant depending on the desired accuracy. Any asymptotically smaller exponent cannot give a positive coefficient. Equivalently budgets k^χ recover Γ_d for χ>d−1 and yield zero for χ<d−1.
4. The proof uses genuine iid physical stocks and all real guard intervals. It avoids assuming distinct deterministic superincreasing labels; independent finite random step scales and first-moment conflict control give the optimal polynomial exponent.

The aspect budget is per individual motif, not a restriction on the ratio of the scales of different axes, and translations/rescalings of motifs have no effect on it.

## 1. Necessary aspect scale

For an arbitrary tuple of d motifs, write δ_j=min gap of axis j>0. Every guard width on that axis is at least δ_j (weights nonnegative sum one). Every full sum-window therefore has width at least Σ_j δ_j. Its entire enclosing interval has length at most the sum of original site diameters because each guard breakpoint is a convex combination of sites. If the aspect of every motif is at most A_k, then each diameter≤(k−1)A_k δ_j.

Any pack of pairwise disjoint positive open sum-windows has summed lengths no larger than its enclosing interval length, hence
  b_d Σ_jδ_j ≤ (k−1)A_k Σ_jδ_j.
Cancel the positive sum. This exact stock inequality yields
  b_d/k^d≤ A_k(k−1)/k^d.
It applies even if different axes have drastically different absolute scales. It proves necessity and the linear critical-budget upper, while Γ_d^+(C)≤Γ_d follows from the unrestricted definition. No local diameter bound or probabilistic condition enters this direction.

## 2. Random-step replication of any finite local law

Fix any finite law π on k_0>q strictly increasing motifs. Translate each to start at zero, which changes neither disjointness of full sums nor aspect. Let D>0 be their maximal site diameter and δ>0 their minimal positive gap across the finite support. Put W=dD.

For a target k, let n=floor(k/k_0). Independently for each sampled large motif, draw n independent π-local motifs and a single random step T from a finite Q-point equally spaced grid of the interval [H,2H], independent of all local motif draws. Here
  H=(C δ k_0^(d−1)/4)n^(d−1),   Q≥n^(d+1), Q≥2.
Place local block u at translation uT for u=0,...,n−1. Append any residual fewer than k_0 sites at gap δ beyond the last site. For all sufficiently large n at fixed C>0, H>D+δ. Thus all motif sites strictly increase, all gaps are at least δ, and the largest gap is at most max(D,2H,δ)≤2H. The resulting aspect satisfies
  A(x)≤2H/δ=(C/2)(n k_0)^(d−1)≤C k^(d−1).
This bound is deterministic for every outcome; it is not an average aspect bound.

For any Cartesian block tuple u∈{0,...,n−1}^d, every request using actual guards entirely internal to these blocks has its sum-window contained in the translated real interval
  [Σ_j u_j T_j, Σ_j u_j T_j+W].
Each such local guard of the original local motif is literally a guard in the corresponding large motif: all its q+1 needed site indices remain in the block, so its weighted endpoints agree by translation equivariance. No cross-block guard is needed. Independent local motifs in a specified block tuple have exactly the original iid law π, even conditioned on the step variables.

Define a conflict graph on the N=n^d block tuples, with an edge if their two closed enclosing intervals intersect, including exact endpoint touching. A graph independent set guarantees **strict** separation of their enclosing intervals and thus disjointness of every local open sum-window pack across different retained block tuples. Within each retained tuple, use any maximal physical pack for its actual local motifs. The graph depends only on steps, not on local motifs; one may choose its lexicographically first maximum independent set. This existence choice is sufficient; an efficient construction algorithm is not claimed.

## 3. Anti-concentration summed by max-difference shells

For two distinct block tuples u,v write Δ=u−v, r=max_j|Δ_j|≥1. Select a coordinate with |Δ_j|=r deterministically. Condition on all step variables except T_j. The difference of the two translated enclosing starts is Σ_j Δ_j T_j, and the event of a conflict is its absolute value ≤W. Since T_j is a uniform Q-point grid of [H,2H], the conditional probability is bounded by
  2W/(Hr)+1/Q.                                         (2)
Indeed the event constrains T_j to an interval of length 2W/r, containing at most 1+2W(Q−1)/(Hr) grid points. No assumption of independence between different collision events is needed.

For each u the number of possible integer differences with max norm exactly r is at most
  (2r+1)^d−(2r−1)^d ≤ c_d r^(d−1),  c_d=2d·3^(d−1).
This follows from the mean value theorem or a binomial expansion and (2r+1)≤3r. Thus for d≥2,
  Σ_{v≠u}1/max_j|u_j−v_j|
    ≤ c_d Σ_(r=1)^(n−1)r^(d−2) ≤ c_d n^(d−1).         (3)
The last integer sum also covers d=2 (each term one). By linearity of expectation and counting unordered edges as half the ordered pairs, if E is the random number of graph edges then
  E[E] ≤ (N/2)[(2W/H)c_d n^(d−1)+(N−1)/Q]
       ≤ (N/2)[K_π/C + O(1/n)],                       (4)
  K_π=8W c_d/(δ k_0^(d−1)).
Every constant derives from physical ranges of one fixed finite local law. The required step scale is n^(d−1), not n^d, because the conditional interval length in (2) is divided by the largest integer difference. Ignoring this factor would miss the sharp aspect exponent by one.

## 4. A positive fraction of block tuples even for small C

For any finite graph on N vertices with E edges its independence number α satisfies
  α ≥ Σ_v 1/(deg(v)+1) ≥ N/(1+2E/N).
For the first inequality choose a uniformly random vertex permutation and collect all vertices preceding their neighbors; they are independent and each is selected with probability 1/(deg+1). The second follows from Cauchy–Schwarz or convexity. Hence no sparsity assumption is needed to get a positive fraction also when C small.

Applying convexity again to the random graph, (4) yields
  E[α] ≥ N/[1+2E[E]/N] ≥ N/(1+K_π/C+O(1/n)).          (5)
Take maximum independent block tuples as in §2. Condition on all step variables. Each retained block tuple has i.i.d. π-local motifs by independence of steps and local samples, so its conditional expected local physical pack equals E_π[b_d] regardless of the other retained tuples' possibly shared blocks. This is a simple linearity-of-expectation step; mutually independent local packs across different retained tuples are not required.

Their physical sum intervals are globally disjoint by the enclosing interval separation, so divide the total expected count by k^d:
  G_d(C;k) ≥ [E_π[b_d]/k_0^d] [(n k_0)/k]^d · E[α]/N.
Take k→∞ with local law and C fixed, so the padding fraction tends to one. By (5) this proves (1).

Every kernel admits at least a single positive finite local pack (choose any k_0>q), so g_π>0 for some law. For 0<C≤1, (1) gives Γ_d^-(C) ≥ [g_π/(1+K_π)] C, while the necessity bound gives Γ_d^+(C)≤C. This establishes the linear small-budget capacity without needing an exact limit at fixed C.

For any desired tolerance choose a local finite law with g_π arbitrarily close to Γ_d, by the prior unrestricted variational theorem. Holding that law fixed and letting C→∞ in (1) recovers its entire value. Then approximate Γ_d arbitrarily closely. The upper already bounds both envelopes by Γ_d, proving their common C→∞ limit. If the budget is k^χ, χ>d−1, then for each fixed C it eventually exceeds C k^(d−1), hence the unrestricted coefficient is recovered by the same lower envelope argument. If χ<d−1 necessity gives zero directly. All normalized claims follow for every sufficiently large k, not only along block-multiple subsequences.

## 5. Interpretation and exact controls

The aspect rate is exactly d−1 because n^d block combinations place windows on a one-dimensional sum line: random step anti-concentration at max index difference is what allows a total range of the correct order without requiring a separate astronomically spaced label for each axis. Step randomness is local finite iid randomness, not a change to the geometry of the intervals. The proof also clarifies that the previously proved maximal kernel-topology oscillation is a genuinely unbounded-geometry effect; nonvanishing density already forces the aspect to grow at least polynomially with the support sample size. We do not infer a precise continuity radius for varying kernels from aspect scaling alone.

Native exact controls generate genuine rational block motifs for several supports/weights, count their actual guard placements, verify aspect bounds and actual globally disjoint sum-window packs on independent block tuples, compute all realized block conflict counts exactly, check the Turán lower inequality, max-difference shell counts, and finite grid anti-concentration inequalities. The final expectations and arbitrary-size asymptotic conclusion are analytic, not estimated from those finite controls. No restricted-limit existence at fixed C, no optimal constant K_π, and no high-dimensional ellipse equivalence is claimed.
