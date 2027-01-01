# A1 ANN: endpoint geometry determines an effective extreme dimension and an adaptive exact-read limit

## Scope and main result

This is the stochastic complement of the prior A1-ann-noisy-normal-tube-exact-candidates worst-case result. It concerns a genuinely flat intrinsic q-dimensional projected stock, independent random normal residuals, exact squared-distance top-k labels and an independent per-label exact-read oracle. It explains why an adaptive exact rerank can be much cheaper on a specified random workload than its worst-case safe projection pool, and why the relevant extreme dimension is not simply the intrinsic or ambient dimension.

Let the projected mesh h→0, take fixed query projection u=0 and a bounded flat grid centered there. Write the true squared score as
                ||x_i||² + m + ξ_i,
where m is the known minimum possible normal score, ξ_i≥0 are independent with common law F(s)=Pr(ξ_i≤s). Suppose for fixed c>0,ν>0
                       F(s) ~ c s^ν    as s↓0.            (1)
Then the nearest-score extremes have **effective dimension q+2ν**. For any fixed k, the exact radial-threshold adaptive read cost has order h^(−2qν/(q+2ν)) with an explicit limiting random law and expectation constant. The projected positions of winners also have an exact limiting radial law. A triangular scalar normal noise version allows σ shrink with h and gives scale (δσ/h²)^(q/(q+2)) in its high-noise regime.

The exponent ν is geometric. For independent uniform noise in a b-dimensional normal ball, query inside or on its boundary gives ν=b/2; strictly outside gives ν=(b+1)/2. More generally at a smooth convex normal support boundary the constant involves its second fundamental form; at a strict-complementarity polytope face of codimension m_f, ν=(b+m_f)/2. Thus exact nearest extreme dimension can exceed even ambient q+b by one or by the active-face codimension. The joint law is derived below, not inferred from dimension counting.

This is a mathematically specified stochastic model, not a benchmark or empirical claim about the user's actual embeddings. It does not imply arbitrary approximate ANN, HNSW graph search, correlated quantization residuals, or physical IO have this law. Exact IDs and per-label read counts are the semantics.

## 1. The projected-grid law of rare normal marks

Fix q≥1 and L>0. For a positive real mesh h→0 let
         P_h = h Z^q ∩ [−L,L]^q,
with a distinct stable ID per lattice site. Let E_i=||x_i||²+ξ_i be its excess squared score above m, where the ξ_i are iid with (1). We assume only this lower-tail law, not finite upper support.

Put p=q/2+ν and define the natural excess and spatial scales
                  B_h=(h^q/c)^(1/p),
                  ρ_h=√B_h.
Then B_h→0, h/ρ_h→0 and
                    (ρ_h/h)^q c B_h^ν =1.                (2)
Normalize a site and its mark to (y_i,w_i)=(x_i/ρ_h, ξ_i/B_h).

For each fixed t≥0, the count of normalized scores at most t has expectation
 μ_h(t)=Σ_i F(B_h(t−||x_i/ρ_h||²)_+),
with the summand zero outside the ball (F(0)=0 by (1)). Uniformly on 0<s≤B_h t, F(s)/(c s^ν)→1. Since the normalized grid mesh tends to zero and every fixed normalized compact ball lies in the grid cube for small h, the Riemann sum and (2) give
       μ_h(t) → Λ(t)=∫_{||y||²≤t}(t−||y||²)^ν dy
                    = A_{q,ν} t^p,
       A_{q,ν}=V_q Γ(q/2+1) Γ(ν+1)/Γ(q/2+ν+1),            (3)
where V_q is volume of the q-dimensional unit ball. The exact last identity follows from polar integration, u=||y||²/t, and the beta integral. The maximal single-site probability is ≤F(B_h t)→0.

By independence, the generating function of the actual finite count is the product Π(1+p_i(z−1)). For any bounded z, the log differs from (z−1)Σp_i by O_z(Σ p_i²), which tends to zero since the maximum probability tends to zero and the sum is bounded. Thus the count tends in law to a Poisson variable of mean Λ(t). The same argument over finitely many disjoint bounded rectangles of y and w applies jointly: at a single site there can be only one mark; the probability of any mark interval [a,b] tends to cB_h^ν(b^ν−a^ν), and independence across sites plus Riemann sums prove the joint independent Poisson limits. Equivalently the normalized marked point processes converge on bounded continuity sets to the Poisson process on R^q×[0,∞) with intensity
                         dy · ν w^(ν−1)dw.
This elementary rare-event argument is sufficient for order statistics and location statements below; no unproved Poisson approximation of the original real ANN data is assumed.

Let S_{k,h}=E_{(k)}/B_h, the kth actual excess score normalized. For fixed k,
  Pr(S_{k,h}>t) → exp(−Λ(t)) Σ_{j=0}^{k−1} Λ(t)^j/j!.    (4)
Thus the limit S_k satisfies Λ(S_k)∼Gamma(k,1). The exponent of the limiting score hazard is p=(q+2ν)/2; in distance-radius units the exponent is q+2ν. We call that the **effective extreme dimension**, not the metric or fractal dimension of the actual flat stock.

The limiting kth winner location has an informative conditional law. In the marked Poisson process, transform w to s=||y||²+w. Its intensity in these coordinates is
      ν(s−||y||²)^(ν−1) 1_{||y||²<s} dy ds.
Hence conditional on its score s, the direction of y is uniform and the ratio ||y||²/s has beta law Beta(q/2,ν). This mark law is independent of s: the intensity factors into a score density and this normalized conditional distribution. Conditioning on kth order among the scores does not change that normalized location law (the ordering depends only on s). If needed, this follows directly from the joint Poisson occupancy law and a partition into small disjoint score intervals. All limiting relevant score levels are almost surely distinct. Thus the actual winners' projected radii have nondegenerate scale ρ_h, and their projected ranks have order (ρ_h/h)^q, apart from the already-known fixed k. This is stronger than an upper safe ball bound.

## 2. An exact adaptive read algorithm and its limiting read law

Consider the query oracle which knows all projected distances and lower score m, but obtains actual ξ_i by independent exact reads. The following algorithm is always exact, regardless of the random model:
process labels in increasing lower ordered tuple (||x_i||²+m, ID_i). Read and retain the exact best k tuples among those visited. Stop as soon as there are k and the next lower tuple exceeds the current kth exact tuple (or all labels are exhausted).

Indeed every unseen actual tuple is at least its lower tuple. The algorithm always and exactly reads the labels whose lower tuple is ≤ the true final kth tuple T_* (up to the fixed equality convention; equality between distinct stable IDs cannot tie tuples). To prove this, any such label occurs no later than all larger lowers and cannot be skipped by a stop threshold strictly smaller than T_*, since the current kth score is at least T_*. Conversely every true top-k label has lower≤its actual≤T_*, so by the time all lowers≤T_* have been read the kth seen tuple is the true one, and the next cannot be needed. Thus the actual read count C_h is the size of a radial lower-score ball at excess E_{(k)}, with only a possible fixed-ID boundary selection. This is a per-label exact-read algorithm; enumerating radii/projection costs are separate.

In the iid model, Riemann lattice counts are uniformly asymptotic to V_q t^{q/2}(ρ_h/h)^q on fixed normalized radius-squared intervals t bounded away from zero. At t→0 the same integer cube bounds make the normalized count small. Boundary lattice points differ between strict/closed balls by an annulus of thickness O(h/ρ_h), hence negligible normalized on compact t ranges. By (4) and continuity of the limiting S_k,
                  C_h/(ρ_h/h)^q  ⇒  V_q S_k^(q/2).        (5)
In particular the scale is
             (ρ_h/h)^q = c^(−q/(2p)) h^(−2qν/(q+2ν)).
This is a lower and upper stochastic scale in the specified random law, not just a heuristic meaning of the effective dimension.

### Expected read count (uniform integrability)

We include a real uniform tail argument so that (5) also gives an expectation. Choose fixed s₀>0 small enough that F(s)≥c' s^ν for 0<s≤s₀ and s₀≤L². For t≥1 with B_h t≤s₀, use all lattice sites within radius √(B_h t/2). For small h there are at least C_q (ρ_h/h)^q t^{q/2} such sites, by the inscribed coordinate cube bound (the normalized mesh is small). Each has probability at least F(B_h t/2)≥c''B_h^ν t^ν of excess≤B_h t. Their expected success count is therefore ≥C t^p using (2). A direct Chernoff lower-tail bound for the independent count N_h(t) is
  Pr(N_h(t)<k) ≤ e^k E e^(−N_h(t))
      =e^k Π_i(1−(1−e^(−1))p_i)
      ≤ exp(k−(1−e^(−1)) μ_h(t))
      ≤ exp(k−C t^p).                                    (6)
For t≥s₀/B_h the probability is no greater than its value at s₀/B_h, so it is exponentially tiny in B_h^(−p). This argument does not require a finite upper noise moment.

The normalized read count is bounded by a fixed constant times 1+min(S_{k,h},L²/B_h)^{q/2}, by lattice enclosure and total finite stock size (a factor depending on q absorbs the cube diagonal). For t≤s₀/B_h use (6) in the tail integral for its q/2 moment; beyond that cutoff up to L²/B_h, its contribution is bounded by O(B_h^(−q/2)) exp(k−C(s₀/B_h)^p)→0. Hence the normalized read counts are uniformly integrable. Taking expectations in (5) gives the explicit limit
 E C_h/(ρ_h/h)^q  → V_q A_{q,ν}^{−q/(2p)}
                             Γ(k+q/(2p))/Γ(k).            (7)
The gamma identity follows by Λ(S_k)∼Gamma(k,1). This proves genuine expected exact-read order, not only median/typical order. All limits here are for FIXED k,q,ν,c and the specified mesh regime. The gamma expression has its own asymptotic in k but does not justify exchanging limits for arbitrary growing k.

## 3. Shrinking scalar uniform normal noise

The same law accommodates a physically meaningful family with σ tending to zero. Take one normal coordinate, z_i iid Uniform[−σ_h,σ_h], query normal offset δ_h≥2σ_h>0. Write d_h=δ_h−σ_h≥σ_h and t_i=σ_h−z_i∈[0,2σ_h]. Then the excess noise score above (δ_h−σ_h)² is
                     ξ_i=2d_h t_i+t_i².
Its lower CDF for 0≤s≤4δ_hσ_h is exactly
          F_h(s)=(√(d_h²+s)−d_h)/(2σ_h)
                = s/[2σ_h(√(d_h²+s)+d_h)].
Assume A_h=d_hσ_h/h²→∞ and h^q d_hσ_h→0. The latter ensures the local spatial scale remains inside the fixed stock domain (e.g. bounded δ,σ suffice). Set
          B_h=(4d_hσ_h h^q)^(2/(q+2)),
          ρ_h=√B_h.
Then B_h→0, h/ρ_h→0, B_h/(d_hσ_h)→0, and B_h/d_h²→0 since d_h≥σ_h. Uniformly for 0≤s≤B_h T at each fixed T, F_h(s) is asymptotic to s/(4d_hσ_h). Thus the proof of Section 1 applies with ν=1, c_h=1/(4d_hσ_h), using the exact normalization
                  (ρ_h/h)^q B_h/(4d_hσ_h)=1.
The limit is the same Λ(t)=2V_q t^((q+2)/2)/(q+2). The read scale is now
                  (ρ_h/h)^q=(4A_h)^(q/(q+2)),             (8)
rather than the worst-case projection candidate inflation A_h^(q/2) from the prior deterministic A1 theorem.

For completeness the expected-read limit remains valid in this triangular regime, even if A_h grows very slowly. Since 0≤t_i≤2σ_h≤2d_h, ξ_i≤4d_h t_i, so
              F_h(s/2) ≥ min(s/(16 d_hσ_h),1).
For t≥1 and s=B_h t≤L², the same inner lattice ball gives expected successes
 μ_h(t) ≥ C (ρ_h/h)^q t^(q/2) min(B_h t/(d_hσ_h),1)
        ≥ C' t^(q/2) min(t,d_hσ_h/B_h).
Since the second threshold tends to ∞, this is at least C' t^(q/2) uniformly for 1≤t≤L²/B_h and small h. The exponential bound (6) thus holds with exponent q/2 on the entire read-saturation integration range, proving uniform integrability without assuming a rate of A_h divergence. The expectation constant in (7) with ν=1 is therefore also valid here.

In particular with δ fixed and σ_h≈h, typical exact adaptive reads at fixed k scale as h^(−q/(q+2)), whereas the universally safe projection pool scales as h^(−q/2). This is a substantive distinction between worst-case safety and stochastic adaptive exact reading, not an ANN recall claim.

## 4. Geometric lower-tail exponents of normal residual supports

We now justify ν geometrically from several genuine normal noise distributions. Work in the b-dimensional normal space, b≥1, with convex compact full-dimensional support K, independent residual e distributed with a continuous strictly positive Lebesgue density at the relevant closest point. Query normal vector is v. Define m=dist(v,K)² and ξ=||v−e||²−m. Let e₀ be the unique closest point (convex K), d=||v−e₀||.

### 4.1 Interior and smooth-boundary query

If v is in the interior of K, m=0 and for sufficiently small s the acceptance set is the entire ball radius√s around v. Thus F(s)∼f(v)V_b s^(b/2). If v is on a C¹ smooth boundary and f is continuous positive there, rescaling that ball gives the half-ball limit by the tangent-plane graph and dominated convergence, with constant f(v)V_b/2 and the same exponent b/2. At a polytope boundary the fraction is its positive tangent-cone solid angle instead of one half, again exponent b/2 (full-dimensional support). No outside linear term exists when d=0.

### 4.2 Outside smooth convex support: one linear direction plus b−1 quadratic directions

Assume d>0 and K has C² boundary near e₀. Let n=(v−e₀)/d be the unit outward normal. In coordinates e=e₀+y−t n with y tangent, t inward, K is locally t≥φ(y), φ(0)=0, ∇φ(0)=0, D²φ(0)=S positive semidefinite by convexity. Its excess score is exactly
                       2d t + t² + ||y||².
Because K lies in the nonnegative inward supporting halfspace, every ξ≤s has 0≤t≤s/(2d), ||y||≤√s. Thus the relevant cap lies in the local chart for small s. Rescale t=s u,y=√s w. Its Jacobian is s^(1+(b−1)/2)=s^((b+1)/2). The rescaled region tends, up to measure-zero boundary, to
        u≥(1/2)wᵀ S w,  2d u+||w||²≤1.
All rescaled regions lie in a fixed bounded rectangle by the previous inequalities; continuity of density and dominated convergence apply. Integrating over u gives thickness
       [1−wᵀ(I+d S)w]/(2d)
on the ellipsoid wᵀ(I+d S)w≤1. Its integral is
       V_{b−1}/[d(b+1)√det(I+d S)],
using the linear ellipsoid transformation and
       ∫_{||z||≤1}(1−||z||²) dz =2V_{b−1}/(b+1).
Hence
   F(s) ~ [ f(e₀)V_{b−1}/(d(b+1)√det(I+d S)) ] s^((b+1)/2).   (9)
Here V₀=1 and empty determinant1 for b=1. Strictly positive curvature is not required; I+d S is positive definite even with flat tangential directions. The exponent follows from a linear inward coordinate and quadratic tangential coordinates, not ambient dimension alone.

For uniform residual on a normal ball K=σ B^b and outside query of norm δ>σ, d=δ−σ, S=I/σ, f=1/(V_b σ^b). The constant is
        c= V_{b−1}/[(b+1)V_b d σ^((b+1)/2) δ^((b−1)/2)].
When δ<σ it is σ^(−b) with exponent b/2; at δ=σ half that constant with exponent b/2. For b=1 outside formula gives 1/(4dσ), recovering Section 3. Thus crossing from an interior/boundary query to a strictly outside query changes effective dimension from q+b to q+b+1, although ambient geometry and residual support remain the same normal ball. The boundary value d=0 requires its own calculation, not substitution into the singular outside constant.

### 4.3 Polytope active-face phase: several linear directions

Let K be a full-dimensional compact convex polytope in R^b, and v strictly outside. Suppose e₀ lies in the relative interior of a face of dimension f_d, with codimension m_f=b−f_d≥1. Assume the nonzero normal displacement D=v−e₀ lies in the relative interior of the normal cone of that face (strict complementarity). Write L for its f_d-dimensional tangent space. Locally the inactive facet inequalities are strict, and the active ones have normals in L^⊥. Thus K near e₀ is exactly a local product of L and its inward convex polyhedral cone C⊂L^⊥, which is full-dimensional and pointed in that complement. Strict complementarity implies −⟨D,z⟩≥a||z|| on C for some a>0: intersect C with its unit sphere, use D in the relative interior of the dual normal cone, and compactness. This is the sole nondegeneracy assumption.

For e=e₀+y+z with y∈L,z∈C, the excess is
               ||y||²+||z||²−2⟨D,z⟩.
Therefore ξ≤s forces ||y||≤√s and ||z||≤s/(2a), within the local chart. Rescale y=√s w,z=s u. The Jacobian exponent is ν=f_d/2+m_f=(b+m_f)/2. The limiting domain is
              u∈C, ||w||²−2⟨D,u⟩≤1.
It is bounded; again dominated convergence gives a positive finite constant. If V_C denotes the m_f-dimensional volume of {u∈C:−2⟨D,u⟩≤1}, homogeneity of C gives the exact constant
    c=f(e₀) V_C V_{f_d} Γ(f_d/2+1)Γ(m_f+1)/Γ(f_d/2+m_f+1).
This includes f_d=0 with V₀=1. No claim is made about nonstrict complementarity: when D is on the boundary of the normal cone some other directions may have quadratic rather than linear first behavior.

For an axis-aligned normal box (e.g. an idealized independent scalar quantization residual model), with exactly m_f coordinates of the query strictly outside their intervals and all others strictly inside, the closest point lies in a face of that codimension and the displacement has positive strict active gaps d_j. The inward cone on those coordinates is an orthant, so
                  V_C=1/[m_f! 2^{m_f} Π d_j].
Thus every additional strictly active noise boundary adds one to the effective extreme dimension q+b+m_f. At a generic outside vertex m_f=b the result is q+2b, while a smooth boundary corresponds to one linear dimension. This is not a claim that the physical data manifold dimension increases; it is a nearest-score small-volume/exceedance exponent, and it directly determines the stochastic read law in Sections 1–2 when the residuals are iid in this support.

## 5. Exact controls and limitations

The verifier performs independent checks for the analytic ingredients rather than claiming simulated production latency:
- exact rational Riemann means and rare mark probabilities for representative lattice banks with lower-tail laws s^ν, including rational Poisson-binomial finite counts;
- exact algebraic envelopes for the physical scalar uniform CDF;
- independent rational local-volume constants for ball/orthant support geometry;
- 96 physical flat noise banks with direct exact radial scan verification, including fixed IDs and actual score ties.
The theorem is analytic and asymptotic; these controls support constants and finite-grid identities and do not make a finite numerical convergence claim on real embeddings.

The important practical distinction is between (a) a safe projection-only pool that must include every potential exact winner, (b) an adaptive distance-threshold scan that can stop at the actual kth excess score, and (c) real approximate graph-search recall. Only the first two are analyzed here. The iid residual lower-tail exponent and local flat mesh assumptions are explicit; neither is automatic for residuals of product quantization or HNSW on real high-dimensional data.
