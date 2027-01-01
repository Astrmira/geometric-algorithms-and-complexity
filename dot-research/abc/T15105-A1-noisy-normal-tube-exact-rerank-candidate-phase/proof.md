# A1 ANN: sharp normal-noise candidate inflation and finite-precision exact-rerank obstruction

## Scope and main consequences

This extends the C5 normal-tube score bridge (which handled data lying exactly on a positive-reach manifold) to both query normal offset and data normal residuals. It gives a concrete certified candidate-selection rule relevant to a learned-manifold or low-dimensional projection ANN index, and a sharp flat information-model contrast.

1. For a smooth manifold X of reach τ, known projected data x_i∈X with true data p_i=x_i+e_i and normal errors |e_i|≤σ, and a query c=u+v with normal offset δ=|v|, the exact top-k can be recovered by reranking a projected ball with explicit squared-radius inflation when δ+σ<τ. Heterogeneous residual bounds and approximate projection centers are handled too.
2. On a flat subspace, the corresponding candidate union is **exactly minimal** over all independent admissible normal residuals, with sharp additive squared-radius term 4δσ when δ≥σ. On a quasiuniform q-dimensional flat grid the worst candidate count is Θ_q(k+(√(δσ)/h)^q) in that regime (up to finite stock saturation). In particular data residual σ≈h with fixed δ and fixed k yields Θ(h^(−q/2)) candidates even on a genuinely low-dimensional plane. For δ≤σ the analogous term is (σ/h)^q.
3. In a hidden per-label residual-read model, any deterministic exact top-k algorithm must read all possible challenger labels on a worst-case input; bounded-error randomized algorithms have the corresponding expected lower. More strikingly, **arbitrary finite independent scalar residual encodings do not remove a worst-case near-tie read lower bound**, even with all actual distances distinct. This uses finite-code fibers and actual flat data, not abstract arbitrary score intervals.
4. These are exact top-k IDs/scores and information-model results, not a lower bound on unrestricted ANN/HNSW, on indexes whose connectivity or joint metadata depend on all full vectors, on approximate-distance success, physical IO, or production latency. They identify when low-dimensional projection alone is insufficient, and where a normal-sensitive adaptive residual certificate can help.

Prior foundation: H. Federer, *Curvature Measures*, Trans. AMS 93 (1959), Theorems 4.8 and 4.18, https://doi.org/10.2307/1993504 . Its reach-normal inequality also appears explicitly in Fefferman et al., *Manifold Fitting*, COLT 2018, p.4 of https://proceedings.mlr.press/v75/fefferman18a/fefferman18a.pdf and Boissonnat–Lieutier–Wintraecken, *The reach, metric distortion, geodesic convexity and the variation of tangent spaces*, 2019, Theorem 2 and Lemma 10, https://doi.org/10.1007/s41468-019-00029-8 . Classical projection lower-bound pruning is an established general idea (e.g. exact similarity projection operators or PCA trees); no claim of invention of projection pruning or of the basic flat Pythagorean decomposition. The present statements are the specified two-sided reach transfer, exact interval-union semantics, noise phase law, and independent finite-code adversary with strict actual distance gaps.

## 1. Two-sided reach expansion

Let X be a closed C² embedded manifold without boundary and reach τ>0 (τ=∞ for a flat affine subspace). For any x,u∈X and any normal vector n at u, Federer's reach characterization gives
             |⟨x−u,n⟩| ≤ ||n||·||x−u||²/(2τ).           (1)
One can see this by the normal tangent balls: for unit n and 0<t<τ, u is the nearest point of X to u±tn, hence ||x−u∓tn||²≥t²; expanding and letting t↑τ gives (1). For infinite reach interpret the right side as zero. This is the specific standard geometric input.

Take projected data x_i=π_X(p_i), p_i=x_i+e_i where e_i∈N_{x_i}X and ||e_i||≤σ_i, a query c=u+v, u=π_X(c), v∈N_uX, δ=||v||, and write r_i=||x_i−u||. The first-order normality follows from the nearest projection and smooth boundaryless manifold. Assume δ+σ_i<τ. Exactly,
   ||c−p_i||² = r_i² + ||v−e_i||² + 2⟨u−x_i,v−e_i⟩.
Applying (1) at BOTH u and x_i gives
   |2⟨u−x_i,v−e_i⟩| ≤ (δ+σ_i)r_i²/τ.
Consequently, defining
    a_i=1−(δ+σ_i)/τ>0, b_i=1+(δ+σ_i)/τ,
    m_i=(δ−σ_i)_+², M_i=(δ+σ_i)²,
we have the certified actual score interval
              a_i r_i² + m_i ≤ ||c−p_i||² ≤ b_i r_i² + M_i.       (2)
The normal-distance term comes from the triangle and reverse-triangle inequalities. The inner-product coefficients in the preceding expansion, before bounding ||v−e_i||, are individually sharp on a round sphere with both normals chosen radially inward or outward. We do not claim the final entire curved interval is simultaneously sharp for every r_i (normal-angle correlations can tighten it).

If σ_i≤σ for all sites and δ+σ<τ, use common a,b,m,M with σ. Let R_k be the kth smallest projected distance ||x_i−u|| (ties handled by fixed ID), and let D_k be the kth true distance. At least k true scores are at most bR_k²+M, so every true top-k projected radius satisfies
              r_i² ≤ [bR_k² + (M−m)]/a.                          (3)
Reranking every site in that closed projected ball by the exact target metric therefore preserves all true top-k labels, including ties with a fixed original ID policy. No retrieval graph path or candidate enumeration complexity is implied by the algebra alone.

For heterogeneous σ_i, take each lower/upper score L_i,U_i from (2) and use the kth ordered upper tuple (U_i,ID_i) as threshold T. Every possible actual top-k tuple has lower tuple≤T; those with lower tuple>T can be excluded. This is a guaranteed sufficient interval filter for curved stocks.

A robust exact-top-k radius separation follows for k<n: if common a,b,m,M and
                   aR_{k+1}²+m > bR_k²+M,
then the k projected closest labels are the k true closest labels under ALL admissible actual residuals. The inequality is sufficient for curved X; the flat case with arbitrary independent residual choices is sharp up to fixed-ID equality.

If only an approximate projected query center û with ||û−u||≤ε_q is available, let R̂_k be the kth distance to û. Every r_i differs from its distance to û by at most ε_q, and |R_k−R̂_k|≤ε_q. Consequently an actually sufficient projected ball around û has radius
            ε_q + √{[b(R̂_k+ε_q)² + M−m]/a}.
This assumes known error bound and valid actual δ,σ; a valid enlarged upper bound on δ may be substituted in this common radius formula because b/a and Δ/a are nondecreasing with δ on δ+σ<τ (not by replacing the lower endpoint m_i alone in a heterogeneous interval). It neither assumes a free exact projection algorithm nor claims a learned embedding satisfies reach.

## 2. The flat interval union is exact, not merely an upper bound

Let X be a q-dimensional affine subspace, with ambient normal dimension at least one. Query and data normal residuals as above, but independently arbitrary scalar residuals z_i along the query normal direction (if δ=0 choose any fixed unit normal). By orthogonality
               score_i = r_i²+(δ−z_i)²,    z_i∈[−σ_i,σ_i].
All values in the closed interval [r_i²+m_i, r_i²+M_i] are realized, independently. The low endpoint uses z_i=min(δ,σ_i), the high endpoint z_i=−σ_i. This includes σ_i=0, δ=0, δ≤σ_i.

Fix distinct stable IDs and total tuple order (squared distance,ID). With L_i=r_i²+m_i and U_i=r_i²+M_i, let T be kth upper tuple. The set
                   C={i:(L_i,ID_i)≤T}                            (4)
is EXACTLY the union of top-k label sets over all independently admissible data residuals. Proof: if (L_i,ID_i)>T, at least k sites have upper tuples strictly below it (all other than i because its own upper≥lower), hence i cannot win. Conversely if (L_i,ID_i)≤T, set i's residual to its low endpoint and all other residuals to their high endpoints. At most k−1 other uppers are strictly less than its lower tuple by definition of T, including the equality case with same ID. Therefore i is an actual top-k label in that assignment. This proves exact minimality of the safe candidate union, not an approximation. Tied projected radii and exact score equality are handled by the same fixed ID order.

For common σ,
          C is the projected closed ball with squared radius R_k²+Δ
          (boundary filtered by its tuple order), where
          Δ=M−m =
                   4δσ             if δ≥σ,
                   (δ+σ)²         if δ≤σ.                         (5)
This is sharp over independent flat residuals. In particular the identity set is robust for all residuals iff every outside label's lower tuple exceeds the kth projected upper tuple (except degenerate fixed-ID details already encoded in (4)); if C has exactly k labels the robust set is fixed, and otherwise both endpoint constructions show it can vary.

## 3. A sharp candidate-count phase law and the first read lower bound

For a general projected stock of intrinsic dimension q, suppose in the relevant radius range the actual labeled projected-distance counts obey
  # {i:r_i≤r} ≤ K(1+r/h)^q,  and  R_k≤K h k^(1/q)
for constants K and intrinsic mesh scale h>0. This is the familiar local quasiuniform/packing-and-fill regime; it must be checked or assumed for the stock. Bounded projected label multiplicity is included in K. No global volume regularity at arbitrary scales is presumed. For fixed tube aspect (δ+σ)/τ≤a₀<1, (3) yields candidate count
        O_{q,K,a₀}( k+(√Δ/h)^q )
        = O_{q,K,a₀}( k+(√(δσ)/h)^q+(σ/h)^q ).
This uses (x+y)^q≤2^{q−1}(x^q+y^q), with the trivial additive constant absorbed by k≥1. If radii leave the quasiuniform validity range, the safe bound is just n rather than the asserted asymptotic.

Matching lower in a flat physical stock: take the q-dimensional regular grid h Z^q∩[−L,L]^q centered at u=0, with q fixed and finite n. Standard integer-cube comparison gives the count of lattice points in a projected ball radius r as Θ_q(min(n,(1+r/h)^q)) away from insignificant open/closed endpoint variation; explicitly the strict ball contains an axis-aligned cube of lattice side proportional to r/√q and is contained in its enclosing cube, with the finite grid truncation. For k closest labels, 1+R_k/h=Θ_q(k^(1/q)) until saturation, by these same counts, including k=1 at R_1=0. Formula (4) contains every strict projected radius below √(R_k²+Δ), and at least k labels. It follows that the exact possible-label candidate count is
       Θ_q( min(n, k+(√Δ/h)^q) )                           (6)
on these grids. If the radius is near the finite boundary, the min(n,…) convention follows by counting an inscribed grid cube, so no infinite-stock assumption is needed. Fixed-ID boundary ties affect constants only here; the exact identity is (4).

This gives a true phase threshold. In the flat common-noise model, to keep the safe projection candidate count O(k) before stock saturation, one needs and suffices (up to fixed-dimensional constants) that √Δ=O(h k^(1/q)). For δ≥σ this is δσ=O(h² k^(2/q)); for δ≤σ it is σ=O(h k^(1/q)). Thus tiny normal noise of order the sample spacing σ≈h is NOT enough for an O(k) exact rerank pool if the query has a fixed nonzero normal offset and k is fixed: Δ≈4δh, so the candidate count grows like h^(−q/2). If σ≈h²/δ instead, that inflation stays constant at fixed k. This contrast is entirely flat, so it is not caused by hidden curvature or ambient dimension.

Information lower in the projection-only oracle model. A query algorithm knows every projected radius, stable ID and σ_i, but obtains each actual scalar residual only by reading its own label (one independent exact read). No joint index metadata about the residuals are given. Run on the all-high assignment z_i=−σ_i, so the answer is the k smallest upper tuples. Every label i∈C outside this answer can be changed, by altering just its hidden residual to its low endpoint, into a true top-k winner as shown in Section 2. If an algorithm does not read that label, the observed transcript is unchanged and it cannot be correct on both. Thus any always-correct deterministic algorithm reads at least |C|−k distinct labels on this worst-case assignment. Reading all C suffices. If exact actual scores are also requested, on nondegenerate intervals each reported label must itself be read to know its score; the ID-only distinction is important. In the nondegenerate flat regime with large candidate inflation, the worst query-read order is Θ(|C|) even for IDs.

For a randomized algorithm correct with probability ≥1−ε on every assignment, couple the baseline and each single-label challenger input by the same internal randomness. If i is not read on baseline, the same execution occurs on the altered input. Both outputs cannot be correct, so the probability of reading i on baseline is at least 1−2ε, by the union bound on the two correctness events. Summing gives expected distinct reads at least (1−2ε)(|C|−k) for ε<1/2. This is not a wall-clock bound and assumes exactly the specified independent residual-read oracle.

## 4. Even arbitrarily fine finite independent codes leave an exact near-tie obstruction

A separate mechanism is important when one tries to avoid the prior large projection-only candidate set by adding finite precision normal residual scores. Fix flat scalar normal residuals z_i∈[−σ,σ] with δ>σ>0, and suppose the index knows each projected radius and a finite code E_i(z_i) per label. The maps E_i may be different at each label, may have arbitrarily many finite code values, and need not be interval quantizers or measurable. They are fixed independently of the actual residuals of other labels; the index does NOT contain additional joint/full-vector metadata. Exact reads return z_i individually. For any predetermined such code maps, we show a tie-free input on which all but the answer among a large candidate bank must be read. This is an adversarial exact-score statement, not an average quantization error model.

Put m=(δ−σ)², M=(δ+σ)², Δ=M−m=4δσ. Let J be any collection of N labels with projected squared radii r_i²≤Δ/2; on the flat grid J can have Θ_q(min(n,(1+√Δ/h)^q)) labels. Every score interval for J has the common open overlap (M−Δ/2,M). Choose a common T in that interval with the property below. The scalar residual solving r_i²+(δ−z)²=T is uniquely
                    z_i(T)=δ−√(T−r_i²) ∈(−σ,σ).
The map T↦z_i(T) is injective and continuous.

Elementary one-sided isolation lemma. In any subset S of the real line, the members x for which some open right interval (x,x+ε_x) contains no other S point form a countable set: the chosen intervals for distinct such members are pairwise disjoint (up to endpoints), so distinct rational markers can be assigned. A finite partition into code fibers therefore has only countably many points that are right-isolated within their own fiber. For each label i the bad values of T that map to those points are countable by injectivity. A finite union over labels is countable, so a T in the nonempty overlap can avoid all of them. For each i, z_i(T) then has arbitrary nearby strictly larger residuals with the SAME code E_i.

We first give a tie-free actual input, which also shows this is not merely exploiting an exact equality policy. For each i∈J choose any such larger same-code residual z_i^+ within [−σ,σ]. Since δ>σ, the scalar score is strictly decreasing in z; define drop γ_i=T−(r_i²+(δ−z_i^+)²)>0 and γ=min_i γ_i>0. By non-isolation choose a baseline same-code z_i^0 arbitrarily close above z_i(T), such that its score lies in (T−γ/2,T). Choose them successively avoiding the finitely many already selected scores (there are infinitely many choices accumulating at T in each relevant one-sided fiber). All these baseline scores are strictly distinct, and each alternative z_i^+ is still in exactly the same code and has score≤T−γ, strictly below every baseline score in J.

All remaining labels can be assigned residuals sufficiently near −σ to have scores>T, which is possible since their upper scores are ≥M>T. They can also be made pairwise distinct by finite avoidance within open scalar intervals; their code values need not obey any special condition. Thus the whole actual baseline dataset and each single challenger alteration have strictly distinct relevant distances.

If k<N, every non-output label i∈J can be changed individually to z_i^+ without changing any per-label code or any other data, and becomes the unique nearest, hence enters top-k. A deterministic exact algorithm not reading i on baseline has identical observation transcript on the altered instance and fails on one. Therefore at least N−k exact reads are needed on this one baseline. The same randomized coupling argument from Section 3 gives expected lower (1−2ε)(N−k) for worst-case bounded-error exact labels. This holds for **any finite fixed number of per-label scalar code values**, however many bits are used. Finite uniform quantization is only a special case. The constructed score separations may be arbitrarily small as the code refines; no lower gap independent of precision is claimed.

This result complements rather than contradicts the candidate inflation law: more precise residual codes can greatly narrow intervals on typical finite-margin workloads, but finite independent codes alone do not guarantee a uniformly small exact reread count over continuous adversarial near-tie data. If the task permits approximate distances, exact-rank errors near ties, stores actual residuals, uses joint metadata that distinguish the altered datasets, or has a verified rank-gap distribution, the lower does not automatically apply. In particular graph links computed from full residuals can change under our alteration; an arbitrary HNSW-like index is therefore not an instance of this oracle unless the information it exposes is restricted accordingly.

## 5. ANN implications and exact controls

The usable rule is to **allocate normal residual precision and exact rereads by query-normal offset and local projected neighbor scale**, rather than choosing a fixed number of compressed candidates. The exact flat law suggests the dimensionless inflation ratio √Δ/(h k^(1/q)); projected retrieval can safely enlarge its initial ball or apply per-label interval checks. This is particularly relevant if a learned low-dimensional chart or centroid projection supplies a normal error estimate. Candidate selection/rerank still needs an actual projected search implementation and measurements on the user's real workload. The finite-code lower says exact-rank certification should explicitly measure score margins and allow adaptive rereads; it is not evidence that approximate ANN recall/latency cannot be good.

The verifier uses exact rational geometry, not floating probabilities or performance simulation:
- rational points on the unit circle with actual radial inward/outward data and query normals, checking two-sided expansion, coefficientwise equality, actual top-k radius and per-site interval closures;
- flat scalar low/high normal assignments, including zero noise, δ≤σ, heterogeneous σ_i, tied projected distances and arbitrary stable IDs, exhaustively comparing the analytic exact union to all extreme assignments and verifying each single-label challenger;
- exact integer lattice DP for 36 mesh/dimension pairs in dimensions 1..4, δ=1, σ=h=2^−m, verifying strict candidate counts and hidden-read lower scale on the finite unit cube;
- actual rational tie-free near-score stocks of 197 projected planar grid labels for fixed 1,2,4,8,12,16-bit interval scalar codes, constructed by exact bisection inside each code interval, verifying all distances distinct and every non-output single-label same-code alteration makes it uniquely nearest for four k values.
These are independent exact controls for the stated information and geometric models. They are not TriviumDB/HNSW benchmarks or empirical estimates of real manifold reach.
