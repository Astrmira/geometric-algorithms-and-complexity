# A1 ANN: axis-box active-face phase diagram for a shared code

## Scope and main theorem

The earlier shared-code results handled a smooth convex normal residual support; here the support is a nonsmooth axis-aligned box with many possible active projection faces. The closest-point face codimension changes the effective extreme exponent, so the shared-code scales are different across queries. We prove a sharp mixed-face law rather than simply taking an expensive separate code for every query type.

Let normal residuals e_i be independent uniform in K=[−σ,σ]^b, with fixed σ>0, b≥2; projected stock is the q-dimensional h-grid in a fixed cube, q≥1, h→0, fixed k. Query normal coordinates have an active set A with signs s_j for j∈A:
  - if j∈A, v_j=s_j(σ+d_j), with d_j∈[d_min,d_max] fixed positive bounds;
  - if j∉A, v_j∈[−σ+ζ,σ−ζ], fixed 0<ζ<σ.
Thus active coordinates lie strictly outside support and inactive strictly inside with margin; no critical zero-displacement or boundary inactive case is included. The projected query center is fixed. We require a common residual-vector code map, independent of the current query and other actual residuals, with a uniformly bounded expected exact-ID or exact-score read count for each fixed supported query. Individual exact residual reads and known projected positions are the oracle; no jointly encoded metadata.

For m=|A|, set
    ν_m=(b+m)/2, p_m=q/2+ν_m, B_m=h^(q/p_m), D_m=B_m^(−ν_m).
The score-noise excess relative to the known squared normal minimum has this tail exponent uniformly within that face class (proved below). For the family of ALL active sets/signs with m≥1, the sharp common code orders are
     maximal alphabet Θ(B₁^(−(b−1)/2)),
     Shannon entropy Θ(B₁ (log D₁)^(1+1/p₁)).             (1)
Thus **facets (m=1) dominate shared-code storage**, although corners have a larger effective score-extreme dimension. A mixed-face stratum codec attains both orders without multiplying separate face-code alphabets. Most labels share one global default, and the same sparse indexed-exception representation from earlier packets gives o(n) expected code metadata.

If the query family ALSO permits m=0 (all coordinates strictly inside), the sharp shared alphabet jumps to Θ(D₀) and common-code entropy to Θ(log D₀). The sparse-storage advantage of outside-only queries disappears. We prove both regimes. This is a model of strict active-face normal residuals, not a claim about arbitrary product-quantization data correlations, query boundary transitions, joint/full ANN metadata, or production latency.

## 1. Exact class noise and uniform tail

For a supported query v with active A, let t_j=σ−s_j e_j∈[0,2σ] for each j∈A. The closest point in the box is the active signed boundary coordinate s_jσ and the inactive v_j. The exact squared normal-score excess is
       ξ_v(e)= Σ_{j∈A}(2d_j t_j+t_j²)
                    + Σ_{j∉A}(e_j−v_j)².                 (2)
For small s, the event ξ≤s forces each t_j=O(s) and each inactive deviation O(√s); conversely making all active depths ≤c s and each inactive deviation ≤c√s with sufficiently small fixed c suffices. Because inactive v_j have margin ζ, these small boxes all lie within K, and active depths are along the permitted inward direction. Uniform independent Lebesgue density on K and the fixed d bounds therefore give
              c₋ s^ν_m ≤ Pr(ξ_v≤s) ≤ c₊ s^ν_m          (3)
uniformly in all such v of class m, for sufficiently small s. For m=0 the same statement uses the entire small Euclidean ball and ν₀=b/2. All true score laws are continuous. The actual asymptotic coefficient is the prior active-face volume formula; only the uniform finite two-sided bounds are needed here.

Normalize projected y=x/√B_m and true excess score by B_m. Lattice density is D_m, since B_m^p_m=h^q. Then all previous independence arguments apply uniformly within each m class: local kth-score upper tail exp(k−c T^p_m) for BT sufficiently small; exponentially tiny bound at saturation; and the event H_T that no actual normalized score≤T has probability at least exp(−C(1+T)^p_m) in the finite local range with per-site probability≤1/2. These follow by the same Bernoulli count and enclosing/inscribed cube estimates, not a query mixture assumption. There are only finitely many m classes, so constants can be chosen uniform after their specified normalizations.

Given a common fixed finite measurable residual code and one query v, use the essential infimum of its possible actual noise score over each positive-probability fiber as an effective lower. The prior individual-read indistinguishability implies E lower-order candidate count≤K+k if exact-ID reads have expectation≤K: any non-output with strict lower before the actual kth has a positive-probability same-code admissible challenger, and continuous true kth avoids finite code-lower thresholds almost surely. Upper quantizers below use true deterministic interval lowers, hence always exact. This distinction avoids null-fiber pathologies.

## 2. Outside-only lower from a single facet class

Choose one active coordinate j and sign s (m=1), and let the other b−1 residual coordinates range within a fixed interior sub-box contained in the allowed v margins, of positive constant volume. The genuine thin facet slab of such residuals with t_j≤B₁ has probability Θ(B₁).

For any common code fiber touching this slab in positive probability, pick a point e₀ in the measure support of the fiber restricted to that slab. Choose a supported query of this facet class whose inactive coordinates exactly match e₀, and active normal displacement d_* in the allowed interval. The aligned actual normal-score excess at e₀ is (2d_*t_j+t_j²=O(B₁)). Continuity gives the same bound for the fiber's essential lower even if the support point itself is not in its measurable set. Thus every projected unit-ball label with that code has normalized lower≤fixed T. The probability of this code's high-mark (actual ξ/B₁>T) part is at least P_fiber−C/D₁ by (3). It automatically rules out a small score at its own label, independently of the other labels' no-small-score events. On the latter event that actual kth is>T, the label is counted. The no-small-score event at this fixed T has positive uniform probability. Summing over Θ(D₁) near labels, bounded expected reads force P_fiber≤C_K/D₁. Since the slab mass is Θ(B₁), at least Ω(B₁D₁)=Ω(B₁^{−(b−1)/2}) distinct code values are required.

For entropy, take the thicker facet slab t_j≤λ B₁(log D₁)^(1/p₁) with small fixed λ>0, other coords in the same interior sub-box. Each touching fiber has an aligned query as above with normalized lower T=O(λ(log D₁)^(1/p₁)+1). The high-mark probability is ≥P_fiber−C T^ν₁/D₁ by (3); the no-small-score event has probability ≥D₁^{−1/2} for λ sufficiently small by its finite local lower. Thus bounded expected reads force P_fiber≤C D₁^{-1/2} for every touching fiber. Their probability mass sum is at least the thicker slab mass Θ(B₁(logD₁)^(1/p₁)), and each information contribution per probability unit is ≥(1/2)log₂ D₁−O(1). This gives the entropy lower in (1). It applies to arbitrary common measurable finite fibers, not only axis-aligned cells. The chosen query may differ by fiber, consistent with the all-supported-queries expected bound.

## 3. A single mixed-face encoder without alphabet multiplication

For each m∈{1,…,b} choose R_m=(K₀ log D_m)^(1/p_m) with K₀ sufficiently large fixed, and T_m=B_m R_m. Set T_max=max_m T_m. All T_m→0; for small h take T_max<min(σ,ζ/2). Mark coordinate j of a residual e iff σ−|e_j|≤T_max, recording its boundary sign. Let S be the marked-coordinate set and its signs, m=|S|. On marked coords depth with respect to that recorded sign is unambiguous. The encoder is:

- If m=0 or the total recorded marked depth exceeds T_m, assign a SINGLE global default code.
- Otherwise explicitly encode this stratum (the entire marked set and signs), each marked depth in a geometric bin in normalized depth t_j/B_m (cutpoints a_l=2^l−1 clipped at R_m), and the vector of unmarked coordinates in a Euclidean covering cell described below.

The encoder only needs the fixed h/query-family parameters, not the current active set. For an explicit stratum let a_j be the normalized lower cutpoint of each marked coordinate's depth bin. Cover its unmarked f=b−m coordinate box by cells of radius
                         η=√(B_m (1+Σ_{j∈S}a_j)).
Use, e.g., an axis grid of mesh proportional to η/√f, centers u, and a nearest-center assignment. Because all encoded depths sum≤T_m, this radius tends to zero; cell count at most O(B_m^{−f/2}(1+Σa_j)^{−f/2}) for f>0, and one for f=0.

### 3.1 For any supported query, all mismatching strata are safely default

Let the current active set/signs be A, m_q=|A|≥1. If a residual's actual marked set/signs differ from A, at least one holds:
- an active query coordinate is unmarked, hence its depth relative to desired boundary ≥T_max≥T_{m_q};
- an active coordinate is marked with opposite sign, hence actual desired depth ≥2σ−T_max≥T_max;
- all active coords match, but an extra inactive coordinate is marked; its distance to the inactive query coordinate is ≥ζ−T_max≥ζ/2.
By (2), in each case its actual excess has the valid lower c T_{m_q} for a fixed c>0 and small h. The inactive mismatch uses T_{m_q}→0. This bound is known for explicit mismatching strata from their recorded set/signs. If a residual has precisely the query's marked set/signs but was assigned global default, its total depth>T_{m_q}; thus (2) gives the same lower. Consequently the SINGLE global default also has a valid query-dependent lower c T_{m_q} for all its possible actual residuals, even though actual marked set is not stored. No other residual details are needed for these mismatch/default cases.

### 3.2 Matching stratum valid lower and true-score comparability

When explicit S/signs match the query A, m=m_q, every recorded normalized lower a_j is correct and t_j ≤ B_m(2a_j+1). Let u be its unmarked-vector cell center and v_I the actual inactive query vector. Certified excess lower is
  L=Σ_{j∈A}[2d_j B_m a_j+(B_m a_j)^2]
          +max(0, ||v_I−u||²/2−η²).                     (4)
It is valid by active monotonicity and ||e_I−v_I||²≥||u−v_I||²/2−η², since the actual inactive vector is within η of u. It is square-root-free for score evaluation.

Active true sum is bounded by C[Σ B_m a_j+B_m] using the bin upper and fixed d,σ,b; Σ B_m a_j is controlled by the active part of L because d_min>0. For tangent part write z=max(0,||v_I−u||²/2−η²). Then its actual squared deviation ≤4z+6η² as proved for the prior shared shell code. By the choice of η², this is controlled by C L+C B_m. Thus uniformly all matching explicit codes obey
                         ξ_v(e)≤C L+C B_m.               (5)
There is no common-score scalar quantizer hidden here; the code is genuinely shared across active sets, signs, tangent query positions and allowed displacement magnitudes.

Use these valid lower scores plus exact projected distance in the lower-order exact scan. It returns exact labels and scores on all inputs. In query class m, any matching explicit read has actual normalized score ≤C(S_k+1) by (5). The expected count of such actual low-score labels is uniformly bounded by the previous shell argument: for each deterministic comparison score t, mean count ≤C(1+t^p) within local range, variance controlled by independence, Cauchy with kth local tail yields a summable shell series, beyond local saturation n times e^{-Ω(h^{-q})} negligible. Any mismatching or default read requires S_k≥c R_m; deterministic projected count ≤C D_m(1+S_k^(q/2)) and local p_m-tail from that large cutoff, choosing K₀ sufficiently large, make expected extra reads o(1), with the same negligible saturation bound. All constants are uniform across the finitely many face classes. The result is bounded expected reads for the shared mixed code.

## 4. Alphabet and entropy upper of the mixed encoder

For a fixed marked stratum with f>0, radial geometric lower cutpoints are a_j=2^{l_j}−1. If the maximum l_j is L, then 1+Σa_j≥2^L. The number of m-dimensional tuples of radial indices with max L is at most (L+1)^m−L^m=O_m((L+1)^(m−1)). Therefore the total number of code cells in that stratum is at most
  C B_m^{−f/2} Σ_{L≥0}(L+1)^(m−1) 2^{−Lf/2}
                     = O(B_m^{−f/2}).
If f=0 (all coordinates marked), there are only O((log R_m)^m) radial tuples and no tangent code. This is a polyloglog factor and is negligible compared with the facet polynomial for b≥2.

There are finitely many marked sets/signs, depending only on b. The largest polynomial exponent occurs at m=1:
       B_m^{−(b−m)/2}=h^{−q(b−m)/(q+b+m)},
strictly decreasing in exponent as m grows. Summing strata plus the one global default gives the alphabet upper O(B₁^{−(b−1)/2}), matching the facet lower. Crucially this encoder stores one stratum, not the product of separate code maps for all active subsets.

The probability of explicitly encoding any particular stratum of size m is at most C T_m^m under uniform independent box coordinates: each of its signed marked depths must be ≤T_m, irrespective of the additional unmarked constraints. As h→0,
                    B_m^m=h^{2qm/(q+b+m)}
has strictly increasing positive exponent in m. Polylogarithms in R_m do not alter the dominant order, so the TOTAL probability π of any nondefault code is O(T₁)=O(B₁(logD₁)^(1/p₁)). Even if many residuals lie within T_max of some edge, they cost no stored explicit code unless they satisfy their own face-scale total-depth cutoff; the one global default covers all others. Thus the entropy is at most
       H₂(π)+π log₂(alphabet−1)
                         =O(B₁(logD₁)^(1+1/p₁)).
This matches the facet entropy lower and proves (1). Static sparse exception metadata with member-rank packing follows from the established dictionary as in the preceding A1 sparse theorem; no new dictionary algorithm or physical IO bound is asserted.

## 5. Adding interior queries causes a sharp storage transition

Now also allow m=0, all coordinates v_j strictly inside with margin ζ. The noise excess is ||e−v||², ν₀=b/2, p₀=(q+b)/2 and D₀=B₀^{-b/2}. A fixed positive-volume interior sub-box exists. For any code fiber touching that sub-box in positive probability, select e₀ in its measure support and take the allowed interior query v=e₀. The essential noise lower is zero there. Exactly the same fixed-T no-small-score witness now forces its code probability ≤C/D₀. Since a constant fraction of the entire residual law lies in that sub-box, this requires Ω(D₀) code values and contributes Ω(log D₀) Shannon entropy. This differs qualitatively from the thin favorable-shell lower when all queries are outside.

For a matching shared upper, retain the outside-family encoder but modify its m=0 marked-set case: when there are NO marked coordinates, explicitly store the entire residual e in a grid cell of Euclidean radius √B₀, instead of the old global default. This code is independent of the actual current query and uses O(B₀^{-b/2})=O(D₀) such grid values. If the current query is m=0 and the label has this interior grid code, use lower max(0,||v−u||²/2−B₀) with same-square-distance comparability to actual noise ≤4 lower+6 B₀. If it is any marked residual (explicit outside strata or global default because marked total-depth exceeded), there is at least one coordinate within T_max of a boundary, far from the current interior v by ≥ζ/2; valid lower ζ²/4 makes such candidate reads exponentially rare on the interior class. Thus expected reads for m=0 are bounded by the same score-threshold proof.

If the query is outside m≥1, each of the new unmarked interior-grid labels has all active depths ≥T_max, so its valid query lower c T_m is precisely the default-like behavior from Section 3. Outside-matching explicit strata and remaining global default are unchanged. Thus all outside guarantees persist.

The total alphabet is dominated by D₀=h^{-qb/(q+b)}, larger in polynomial exponent than the facet term h^{-q(b−1)/(q+b+1)}. Entropy upper ≤log total alphabet=O(log D₀), matching the interior lower. The vast majority of labels can no longer be a single implicit code if one must serve interior queries as well. This is the claimed sharp transition between strictly outside-only and interior-inclusive normal query families.

## 6. Scope and exact controls

This result assumes a uniform independent box residual law, a shared common code, strict displacement/margin query classes, and expected exact individually-read behavior on fixed queries. It does not address the critical boundary when a coordinate's displacement or interior margin shrinks with h, nor arbitrary heterogeneous/joint vector compression. In a general polytope whose face normals are not axis-aligned, identifying an analogous nonoverlapping multi-face stratum codec may require additional compatibility; we do not claim that generalization.

The native verifier constructs actual rational normalized normal boxes, many strict query face types/signs and interior queries sharing one encoded stock. It checks valid default/mismatch lower scores, matching actual-score comparability, exact lower-order scan identities, and algebraic scale/exponent comparisons demonstrating the facet/interior dominance. These are exact physical finite controls, not a performance benchmark or a floating simulation of the iid expectation law.
