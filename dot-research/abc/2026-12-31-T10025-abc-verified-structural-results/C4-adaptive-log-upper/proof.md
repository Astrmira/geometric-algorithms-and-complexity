# Refined analytic palette cover: density-adaptive factorial orders and averaging the disjoint-grid banks

## Result

Under the same fixed analytic nonellipse, strictly positive-curvature, comparable-arclength iid hypotheses as c4_analytic_global_log_exponent_upper_final/proof.md, for every fixed u>0 we improve the log-log loss to

    [E(E(P_n)^u)]^(1/u)
        ≤ C_u n^(6/5)
            [ (log log n)(log log log n) / log n ]^(1/5)  (1)

(for sufficiently large n so all iterated logs are positive). The scale-optimized lower remains Ω(n^(6/5)/(log n)^(1/5)), so the already established sharp log exponent is unchanged. This refinement does not settle the remaining log-log factor or leading constant.

Two modifications to the previous complete physical cover suffice:
1. Choose factorial order depending on the local mean λ_Q, and control connected overlapping occurrence components with costs proportional to their size, not the entire factorial order. This gives an entropy-type incidence budget.
2. Rather than paying for a separate integral cover per binary arc partition, use a separated binary code for the arc blocks and AVERAGE all their shape weights before rounding. Each actual demand belongs to a fixed fraction of those disjoint-grid banks. This removes a log-log multiplicity factor without requiring independence across banks.

The previous geometric strips, actual sign guard rules, inverse projective chord map, conic-rank exclusion and deterministic witness truncations remain unchanged.

## 1. Set up density-adaptive orders

Use M=ceil(n^(6/5)), L₀=log M and ℓ=log L₀. This L₀ is a logarithm variable, distinct from the chord coefficient matrix L. At a main guard scale h let H=1/h and B_h=h M, with B_h bounded between reciprocal powers and powers of log M. As before p=(nh)^3 is H^-1/2 times a polylog factor and H p² is comparable to B_h⁵. The same deterministic good-address cutoff δ and shape-mean cutoff η are inverse fixed powers of log M. On λ_Q≥η every graph has max degree polylog, reference p_v H^(1/2) and its inverse polylog, and λ_Q and λ_Q^-1 polylog.

Fix a positive integer r for higher-moment purposes and choose a tiny positive fixed c_r (in particular <1/(1000(r+2))). For Q with λ_Q≥η define

    d_Q = floor(c_r L₀ / log(2+ L₀/λ_Q)).

All such orders tend uniformly to infinity (denominator O(log L₀)), and d_Q≤c_r L₀/log 2. For conditional anchor estimates d_Q−1 is allowed. We will use at most max(r,2) factorial groups at once, so choose c_r small for that maximum number. In particular the sum of all occurrence orders in such a tuple is ≤L₀ for large n.

## 2. Improved uniform factorial moments by component-size accounting

We prove that the previous normalized single and joint factorial estimates still hold at these orders. Let Q₁,...,Q_k, k≤max(r,2), have λ_i≥η. Let their assigned orders m_i be d_(Q_i) or d_(Q_i)−1. For the conditional version remove a fixed common anchor's two incident cell vertices first and normalize by the original λ's; degree-polylog times p² removals change order powers up to O(L₀) by relative polynomially small error in H. To simplify discuss the unconditioned case first.

Expand (D_i)_(m_i) into labeled edge occurrences, internally distinct within each group, permitting duplicate edges across distinct groups. Let m=Σ_i m_i≤L₀. Factor out ∏ λ_i^(m_i). The normalized contribution of completely vertex-disjoint occurrences in one group is 1−O(polylog·m²/H): choose independent edges with probabilities proportional to the individual edge reference weights; each edge has normalized weight ≤polylog/H and at most polylog neighbors sharing a vertex. The corresponding disjoint contribution for joint groups is at most 1. We bound the other rows by separating their connected components of the union of the occurring edges.

### Large components (at least three distinct vertices)

Call a connected component large when it has v≥3 distinct vertices, with j edge OCCURRENCES (some edges possibly repeated across different groups) and l distinct actual edges. Since there are k fixed groups, each edge occurs at most k times. Since the graph is simple (and even bipartite), l≤v(v−1)/2. Hence

    j≤k l≤C_k v²,   j≤m≤L₀,   v≤2j,
    j/v ≤ C_k sqrt(L₀).

Include the choice of the j distinct labels that belong to this component in its combinatorial bound (at most m^j). There are O(H polylog) choices for the component's first actual edge from the union graphs. Its subsequent distinct edges can be listed in a connected order, each touching a vertex already listed and thus with O(j·polylog) choices. Label assignments, repeated-edge positions, order and group choices cost at most (C_k j)^(C'_k j) more. Multiply the probability that all v distinct vertices are active, at most H^(-v/2) polylog^v, and divide by the product of the j associated λ denominators, each inverse polylog. Consequently the total normalized component weight with given v,j (including choice of its labels) is at most

    H^(1−v/2) (C L₀)^(C'_k(j+v)).

This is genuinely a per-COMPONENT bound. Because (j+v) log(C L₀)=O_k(v sqrt(L₀) log L₀)=o(v log H), for all large n it is bounded by H^(1−5v/12)≤H^-1/4 for v≥3, uniformly over every j up to L₀. Sum over the polylogarithmically many possible j,v gives H^-c for some fixed c>0 (e.g. c=1/5 for sufficiently large n). This controls the total candidate normalized weight of one large component on any label subset.

For a configuration with several large components, relax their label-disjoint and vertex-disjoint restrictions and sum over ordered collections of these positive component weights to upper bound the total. For truly distinct components the probabilities do factor; the relaxation merely adds nonnegative products, so does not falsely assume independence for overlapping original rows. The geometric series from the total one-component weight H^-c gives O(H^-c) for any nonempty collection. We still need upper bound the sum for the remaining labels in two-vertex components; this is below. It applies uniformly if some labels have been removed, since every count only decreases, λ denominators unchanged.

### Two-vertex components (single actual edge, possibly duplicate occurrences)

Every such component consists of one actual edge, with a block of labels from distinct groups (within any group no repeated edge). A singleton block normalized weight is 1 (sum of its edge weights λ divided by λ). For a block using groups I, |I|≥2, its normalized weight is

    [Σ_(e∈∩_{i∈I} E_i) p_u p_v] / ∏_{i∈I} λ_i.        (2)

If every two shapes in the tuple share O(polylog H^(2/3)) edges, this is at most H^-1/3 polylog, since each edge probability ≤H^-1 polylog and λ^-1 polylog. Each repeated block has ≤k labels, so summing over all possible such blocks gives H^-1/3 polylog. Again relaxing disjointness and summing ordered collections bounds the total contribution of any nonempty collection of repeated blocks by polynomially small H^-c'. Thus in this separated-overlap case all nondisjoint rows contribute O(H^-α), while the completely disjoint contribution is at most 1 (and 1−O(polylog/H) in the single case). Large-component relaxation combines with 1+O(H^-c') for its remaining two-vertex labels, as desired.

For arbitrary shape tuples, do not use a common-edge penalty. Bound (2) by ∏_{i∈I minus {i₀}} λ_i^-1, where i₀ is the earliest group in the block: its numerator is at most λ_(i₀). Process labels group by group. Each label either starts a new block (weight factor 1) or attaches to a block already started by an earlier group (at most m choices, weight factor 1/λ_i). Relax the at-most-one-per-group condition within earlier blocks and all other restrictions for an upper bound. The weighted sum of all such two-vertex partitions is at most

    ∏_(i=1)^k (1+m/λ_i)^(m_i).

Since m≤L₀ and m_i≤c_r L₀/log(2+L₀/λ_i), its logarithm is ≤k c_r L₀. Multiplying by the large-component total 1+O(H^-c) yields an overall normalized moment bound ≤H^(1/32) by the chosen tiny c_r, since log H∼L₀. This also holds for remaining labels after removing any large-component collection. The crucial improvement over bounding all label partitions by m^{O(m)} is that the non-rare two-vertex repeated blocks are now accounted via λ_i and the adapted factorial order. The other components have enough genuinely distinct vertices to be polynomially rare independent of the whole order.

### iid transfer and conditional anchor

Return to fixed-size iid counts. Every joint term involves activity of k'≤2m (or 2m+2 including anchor cells) distinct full cells, each of mass O(h), requiring exactly 3 points per cell with fixed type conditions. The exact correction factor (9) of the global theorem differs from 1 by O(k'^2/n+k'^2 h+n k'^2 h²), uniformly H^-c for c>1/8 on these scales, because m=O(log M). It multiplies every nonnegative expansion term by the same-order correction to independent Poisson probability. Conditioning on the two anchor cells active gives their ratio correction in the denominator, also 1+small. Deleting their incident edges leaves the reference probabilities independent away from anchors; λ normalization changes by relative H^-c' for order powers O(log M), as degree and inverse λ are polylog and p²=H^-1 polylog. Hence all the statements just proved apply to every required conditional one/two moment and unconditional fixed-r joint moment.

We summarize: for separated-overlap graphs the normalized moments of these adaptive orders are 1+O(H^-α) for singles and ≤1+O(H^-α) jointly (α>0 fixed, e.g. slightly below 1/8); unrestricted joint ratio ≤H^(1/32). These estimates include variable unequal orders, and θ_i=d_i−1 if used under anchor condition. No uniform bound d=O(log/loglog) is needed.

## 3. Entropy incidence budget for the global weight

Use the same ν=dQ/λ_min(Q) and same strip graph/deterministic λ_Q as preceding global proof. On λ_Q≥η define

    w_Q = (D_Q)_(d_Q) / [d_Q λ_Q^(d_Q−1)],
    W = ∫ w_Q dν.

In this new definition divide by d_Q, so conditional per-anchor coverage remains uniform across different order choices. For an active anchor e and Q∈S_e, the inequality

    (D_Q)_(d_Q) ≥ d_Q (D_(Q,e))_(d_Q−1)

with all anchor-incident edges removed is exact. The adaptive moment lemma and the same two-shape overlap integration therefore show the following: every nondeficient anchor e (ν(T_e)≥ch, T_e=S_e∩{λ≥η}) when conditioned active has

    Z_e = (1/ν(T_e))∫_(T_e)
                   (D_(Q,e))_(d_Q−1)/λ_Q^(d_Q−1) dν

with mean 1+O(H^-α) and variance O(H^-α). Indeed for Δr≥H^-1/3 use the previous through-anchor projective overlap count O(polylog H^(2/3)) and separated-order joint bound; near pairs occupy O(polylog H^-1/3) proportion and unrestricted H^(1/32) ratio suffices. Thus outside conditional failure O(H^-α),

    ∫_(S_e∩{λ≥η}) w_Q dν ≥ c h.

The deficient-anchor activity bound O(H η log(1/δ)) is unchanged. This gives the new fractional cover scale 1/h rather than 1/(h d).

The new expected weight and moment control: put

    I=∫ λ_Q dν ≤ C H p² ≍ B_h^5 (upper),
    J=∫_(λ≥η) λ_Q/d_Q dν.

For sufficiently large n, d_Q≥(c_r/2)L₀/log(2+L₀/λ_Q), so

    J ≤ (C_r/L₀) ∫ λ_Q log(2+L₀/λ_Q) dν
      ≤ (C_r I/L₀) log(2+L₀ V/I),

where V is the total ν-mass of the shape support, O(1+log(1/δ))=O(ℓ). This is Jensen's inequality for x↦x log(2+L₀/x), extended by continuity as zero at x=0; its second derivative is negative (−L₀²/[x(2x+L₀)²]). The function I↦I log(2+L₀ V/I) is increasing in I>0, so by the incidence-mass upper,

    J ≤ J₀(h) := (C_r B_h^5/L₀) log(2+ C L₀ ℓ/B_h^5).  (3)

The single moment lemma gives E W≤C J. For the fixed higher moment r, integrate the r-fold normalized adaptive factorial ratio with multiplicative factors λ_i/d_i against ν^r. For matrix tuples pairwise separated by H^-1/3, common-edge bound §1 of the previous all-moment addendum gives separated-overlap estimates, so contribution ≤C J^r. The close tuples have weighted mass at most J^(r−1)·polylog H^-2/3, because λ/d≤polylog and ν-density≤polylog, and a small ball in matrix plane has area O(H^-2/3). The arbitrary tuple ratio ≤H^(1/32) yields negligible contribution compared with J₀(h)^r (J₀(h) bounded below by an inverse power of log M on the main scales). Consequently

    ||W||_r ≤ C_r J₀(h).                                 (4)

This entropy incidence budget retains small cost when mean strip occupancy is far below the maximum order, without losing a uniform factor log log M across all scales.

## 4. Average many disjoint-grid banks instead of paying for each bank separately

At one scale keep the same blocks of arclength ≤δ/4 and the previous finite shifts/large-gap types. Instead of ordinary binary block labels, assign N=O(1/δ) blocks distinct length-K binary codewords with pairwise Hamming distance at least K/4, K=O(log N+1). Such a deterministic code exists by independent fair-bit random labels: fixed pair has binomial(K,1/2) distance <K/4 with probability exp(−cK) by Chernoff, union bound over O(N²), choose a sufficiently large fixed K/log N. Fix any such code. Each bit yields a bipartition of blocks, and for that bit use the same constant finite choices of the two lattice shifts and of which endpoint has which large-gap type. Count all these banks, including empty ones; total B_bank=C₀ K with a fixed harmless integer C₀ (padding fixed choices if needed). Their dependence is irrelevant; within each bank its full cells remain disjoint by the region restriction.

Every non-discarded actual main-scale pair is in two distinct blocks. At each of ≥K/4 separating bits, select one valid shift/type combination from the previous proof: each median lies near that shift's cell center, its two guards and no others lie inside the full cell, and a designated large gap sets the sign. This is an actual active eligible anchor of that bank, with exactly the desired pair as its representatives. The choice can be deterministic among valid combinations. Thus each such demand has at least K/4 designated anchor occurrences in distinct bit-bank families.

If fewer than K/8 of these occurrences are good (nondeficient and passing its conditional moment test), call the actual demand exceptional. Then it has ≥K/8 deficient or bad active occurrences among the banks. Distinct actual demands yield distinct active anchors in any one bank, because each cell has a unique median. Thus

    # exceptional pairs ≤ (8/K) Σ_(banks) #bad active anchors in that bank.

Taking expectations and using B_bank=C₀K gives the same bound as in a SINGLE bank up to a constant:

    E exceptional ≤ C [H η (1+log(1/δ)) + H² p² H^-α].

All these pairs are actual main-scale requests, hence can be covered at cost O(H) by a true rank-one mesh if desired, or one per pair, so the capped L^r estimates carry over with no K factor.

For every nonexceptional retained actual demand, at least K/8 of its designated anchor occurrences are good, and each receives physical weight ≥c h in its bank from §3. Average the weight measures across all banks:

    ν_weighted = (1/B_bank) Σ_(banks) w_Q^(bank) dν.

Interpret shapes as bank-labelled sets of actual requests if convenient, always preserving the true physical Q and permitted individual translations. Every nonexceptional retained demand receives total fractional coverage ≥c' h from this averaged weight. Thus scaling by 1/(c'h) yields a fractional cover of cost O(H · W_avg), W_avg=B_bank^-1 Σ W_bank. By Minkowski and (4), ||W_avg||_r≤C_r J₀(h) with NO additional K=O(log log M) factor. This works even if the same physical pair appears in many banks, and even when different banks' actives are highly dependent; all coverage statements are deterministic for the realized stock.

Uniform trace maximum is still polylog: the old O(H²) net/matching argument within each bank, union bound over the O(log log M) banks, with probabilities arbitrarily inverse polynomial in H. Thus greedy integral rounding costs factor O(log log M)=O(ℓ) on these labelled actual sets. On exception of this maximum event use the scale's true deterministic rank-one O(H) mesh. All bad demands and max-event failure can be capped and converted from expectation to L^r as in the preceding all-moment proof. Consequently the main norm cost for the union of all banks AT THIS SCALE is

    C_r H ℓ J₀(h)
       ≤ C_r (M B_h⁴ ℓ/L₀) log(2+C L₀ ℓ/B_h^5).       (5)

No binary-bank cardinality factor remains. The greedy harmonic loss is retained; no assumption of a constant integrality gap for arbitrary strips is made.

## 5. New scale balance and all-moment conclusion

Take

    A = [L₀/(ℓ log ℓ)]^(1/5),

for large M. Main scales h∈[1/(C A M), C A/M] as previously, so all adaptive factorial estimates still have polylog parameters. Choose δ,η fixed inverse powers of log M sufficiently high for the given r; all geometric bad rank/separation, close-neighbor witness, block-boundary and extra-point expected counts from the preceding global proof remain valid. Each class of actual main-scale requests has deterministic O(H) rank-one cap, so the previous L^r truncation proof applies exactly: δ controls rank-region errors, η deficient anchors, and polynomial-n witness gaps control the remaining bad counts. They are o(M/A) after summing scales. Coarse R≥A/M costs O(M/A) deterministically; fine R≤1/(AM) has L^r cost O(M/A⁴)+o(M/A) by the prior monotone occupancy bound. There is no need to increase the number of guard patterns or grids.

For dyadic main scales write B_h≈A·2^{-j} up to fixed constants. Since A⁵=L₀/(ℓ logℓ),

    log(2+C L₀ ℓ/B_h^5)
       ≤ C[log ℓ + j+1],

by substitution, and

    Σ B_h⁴ log(2+C L₀ ℓ/B_h^5) ≤ C A⁴ log ℓ

by summing the convergent geometric sequence 2^-4j times the linear j factor. Hence the sum of (5) over main scales is

    O_r(M A⁴ ℓ log ℓ / L₀) = O_r(M/A).

Minkowski over all palettes and capped discard costs gives ||E(P_n)||_r≤C_r M/A. For any fixed real u>0 choose an integer r≥u and use monotonicity of L^p norms to prove (1). The earlier Ω(M/L₀^(1/5)) lower remains the matching log exponent. This improves the previous (ℓ³/L₀)^(1/5) upper loss to (ℓ logℓ/L₀)^(1/5).

The proof has reduced the cost of the elementary greedy cover and adaptive high factorial choice to their actual density-dependent logarithms; eliminating even the remaining log-log factors would likely require a stronger integral-cover argument than the generic harmonic rounding (e.g. a quantitatively valid high-rank small-codegree matching/cover theory), and is not concluded by this packet.

Dependencies: c4_analytic_global_log_exponent_upper_final/proof.md (all physical global geometry, cell banks, scale/class bounds); c4_analytic_sharp_log_all_moments_final/proof.md (global arbitrary-shape overlap and moment truncation); c4_scale_optimized_log_lower_final/proof.md (matching logarithmic-exponent lower). New component-size factorial accounting, adaptive entropy weight, and separated-code averaging are derived here.
