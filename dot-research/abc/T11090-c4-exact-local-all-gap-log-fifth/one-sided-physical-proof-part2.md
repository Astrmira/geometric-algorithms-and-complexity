## 5. Sum all actual gap scales on the fixed macro arcs

Set the coarser and finer cutoffs

    h_max = h0 L_n^(1/5),
    h_min = h0 L_n^(-1/20).

Every actual pair within the fixed target macro arcs I00,J00 has chord length at least a fixed positive constant.

First cover all pairs whose Rpair>=h_max by one deterministic global direction grid of spacing a fixed small multiple of h_max: each guaranteed open near-rank-one direction interval has length >=c h_max, so one mesh point strictly inside it, and the finite common-matrix perturbation yields actual SPD bank of size O(1/h_max)=O(M0 L_n^-1/5). This is from the earlier base theorem and may include even larger chord or arbitrary gaps. Second, pairs with Rpair<h_min must have all four true adjacent gaps <=h_min for n large (fixed chord lower). Their two endpoint neighborhoods of radius h_min are disjoint and all guards are distinct outsiders. Condition on selected endpoint sample indices/positions and union bound four distinct other witness indices, each interval mass O(h_min); then count the O(n²) choices for endpoints. Thus expected fine pair count O(n^6 h_min^4) = O(M0 L_n^-1/5). Serve these individually. This bound does not require exact-three activity or a lower bound on any gap.

For remaining pairs with Rpair in [h_min,h_max), choose dyadic h=h_max 2^-j such that Rpair in [h,2h). The smallest h used is at least h_min/2 and all satisfy the scale band of §4; there are O(log L_n)=O(log log n) possible levels. At each level the extra-outsider class of §2 has expected cost O(n^7 h^5) paid individually. Summing geometrically over levels gives <=C n^7 h_max^5 = C n L_n, which is o(M0 L_n^-1/5) since n^(1/5) beats every logarithmic factor. All other actual pairs of that level are covered by finitely many one-sided marked/free witness type and grid-shift-pair instances. Their number is bounded independently of n,h. Apply (7) and sum its main terms:

    sum_h M_h lambda_h/r_h
       <= C n^6 / L_n sum_h h^4
       <= C n^6 h_max^4 / L_n
       = C M0 L_n^-1/5.

Here r_h=floor(c_* log M_h/loglog M_h) comparable to L_n uniformly over all these levels. Geometric decay of h^4 towards fine levels means NO extra factor from number of scales in the main term. The O(M_h^(9/10) polylog M_h) errors in (7), summed over the O(loglog n) levels and fixed instances, remain o(M0 L_n^-1/5) because every M_h=M0 times polylog factor and exponent 9/10<1. Sum finite-cost palettes across these pair subfamilies: any common reuse could only further lower cost, so separate palettes give a valid global upper for this fixed macro-region pair subset. No assumptions about independence across scales, types, grid shifts or palettes. This proves the stated (1). Markov yields bounded in probability at the same upper order, and concentration to a fixed leading constant is not claimed.

For the lower, the recently proved coarser-scale log-fifth physical lower works inside this very pair rectangle: choose actual two positive-length stock subarcs compactly inside I00,J00 with the same three nonzero ranks on a slightly larger rectangle. At h=n^-6/5(log n)^1/5, it takes three-point actives with true nearest guards on both sides, yielding Omega(M_h log n) actual demands while uniform all-PSD net cap O(log n) for one shape; thus any palette serving even those pairs costs >=c M_h=n^6/5/(log n)^1/5 with probability tending to one (Poisson to fixed-n monotone physical coupling). Each such demand belongs to the present K_all family. Therefore it gives (2), with matching negative log exponent apart from the remaining loglog factor.

The upper (1) is an all-gap-scale local result, rather than a rare selected guard class. It also handles every asymmetric gap configuration, a defect of earlier central-scale truncation if one tried to scale its fixed lower gaps directly. It gives further support to the conjectural global analytic log-fifth rate, but only for fixed well-conditioned macropair rectangles. The dependency on rank near-singular regions and all possible macropair locations cannot be removed by summing over an arbitrarily growing collection of fixed-patch estimates without additional quantitative work. Even for this local rectangle the extra loglog^(1/5) in the upper remains; replacing it by a fixed constant would require more efficient handling at the lambda between log/loglog and log occupancy crossover (or another argument beyond this growing-rank cover construction).

## Dependencies

* c4_positive_curvature_oval_power_final and c4_physical_interior_strips_and_conic_patch_final: actual global near-normal rank-one intervals and strict whole-oval asymmetric interior strip (3).
* c4_generic_macro_log_saving_final: unshifted fixed local shape-root sweep and exact guard-cell probabilities; the shifted level and one-sided activity events explicitly handled above.
* c4_quantitative_analytic_log_saving_final: uniform high factorial estimates for arbitrary fixed polylog degrees, activity/normalizer factors and exact multinomial ratio; we verify their hypotheses uniformly over the scale band.
* c4_growing_rank_cover_sharp_local_final: self-contained weighted growing-rank cover lemma, exact dummy normalization and projective strip intersection/close-cell removal strategy; adapted here for varying load and offset lines.
* c4_global_coarser_scale_log_fifth_lower_final: stronger full-stock and local all-pair lower at lambda≈log n.

The new work is the physical side-specific witnesses eliminating tiny-gap truncation, uniform moving-level pencil geometry, load-dependent weighted cover bound O(M_h lambda/r), and geometric all-scale cutoff summation leading to exponent 1/5 for complete local cross-pair families.
