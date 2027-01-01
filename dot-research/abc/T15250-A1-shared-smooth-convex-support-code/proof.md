# A1 supplement: shared normal codec law for general smooth convex residual supports

## Theorem and relation

This extends A1-ann-multidirection-normal-shell-code beyond a Euclidean normal noise ball. Let K be a compact full-dimensional convex body in b-dimensional normal space, b≥2, with C² boundary of positive reach. Residuals e_i are independent with one fixed absolutely continuous distribution supported on K whose Lebesgue density is bounded above and below by positive constants on some sufficiently thin interior neighborhood of ∂K (the density elsewhere is arbitrary). The projected stock remains the q-dimensional h-grid in a fixed cube, q≥1, h→0, fixed k. Query normal vectors are
                 v=x₀+d n₀,
where x₀ ranges over the entire ∂K, n₀ is its outward unit normal, and d ranges within a fixed compact positive interval [d_min,d_max]. The projected query center is fixed. The index stores the SAME finite independent residual-vector code for each label, not tailored to x₀ or d, and provides actual individual residual reads as needed. Require a uniform bounded expected exact read count for each such fixed query (not the joint random maximum over the query family).

Put ν=(b+1)/2, p=q/2+ν, B=h^(q/p), ρ=√B, D=(ρ/h)^q=B^(−ν). Constants below may depend on the fixed body, density, q,b,k and d interval. Then the sharp common code alphabet and Shannon entropy orders are again
           alphabet Θ(B^(−(b−1)/2)),
           entropy  Θ(B (log D)^(1+1/p)).
One shared shell code attains both with bounded expected exact reads uniformly over this whole query family. Thus the spherical conclusion is really governed by smooth exposed-boundary geometry, not rotational symmetry. This is not a theorem for nonsmooth convex supports, arbitrary query magnitude ranges or joint ANN indexes; it uses density near the entire exposed boundary and fixed independent scalar/vector codes.

## 1. The exact uniform shell-distance comparison

Let m=d². Convexity and the supporting outward normal n₀ show x₀ is the closest point of K to v=x₀+d n₀. For any e∈K write its true excess normal score
                   ξ_v(e)=||v−e||²−d²
                          =||e−x₀||²−2d⟨n₀,e−x₀⟩.
Define t=dist(e,∂K), its inward depth. The open ball centered at e of radius t lies in K. Applying the supporting plane at x₀ to e+t n₀ (by closure) gives
                    −⟨n₀,e−x₀⟩≥t.
Consequently, for every e∈K,
                     ξ_v(e) ≥ ||e−x₀||²+2d_min t.        (1)
This global lower includes deeply interior residuals; it does not assume a boundary-normal representation there.

For t smaller than the boundary reach, e has a unique nearest boundary x and e=x−t n_x with its outward normal n_x. Federer’s normal chord inequality for the compact positive-reach C² hypersurface ∂K bounds
      0≤−⟨n₀,x−x₀⟩≤C_K ||x−x₀||²
for every pair of boundary points (convexity gives the nonnegative side, reach gives the upper). Thus
   −⟨n₀,e−x₀⟩≤C_K||x−x₀||²+t,
   ||e−x₀||²≤2||x−x₀||²+2t².
Conversely ||x−x₀||²≤2||e−x₀||²+2t² and t≤ξ_v(e)/(2d_min) by (1). Since t is uniformly bounded in the thin shell, these estimates combine to
            c (t+||x−x₀||²) ≤ ξ_v(e) ≤ C(t+||x−x₀||²)   (2)
on that shell, uniformly over every x,x₀,d in the stated ranges. This is the essential geometric replacement for the spherical angular/radial formula.

The boundary has uniform local surface-area ball counts Θ(r^(b−1)) for all x₀ and sufficiently small r. This follows from its compact C² embedded hypersurface structure and a finite family of uniformly regular local graph charts. Its positive-reach interior normal tube map (x,t)↦x−t n_x has Jacobian bounded above and below by fixed positive constants for sufficiently small t (equivalently, the factors 1−t κ_j tend uniformly to 1 by compactness and bounded curvature). Together with the fixed density bounds, this gives total shell probability
                         Pr(depth≤s)=Θ(s)                (3)
for small s. These standard tube facts are applied only in the positive-reach thin shell.

From (1), small score ξ≤s lies in that thin shell. From (2), its probability is sandwiched between the events t≤c₁s and ||x−x₀||≤c₁√s, and t≤C₁s and ||x−x₀||≤C₁√s. The area/tube/density bounds give the **uniform**, actual small-score law
          C₋ s^(b+1)/2 ≤ Pr(ξ_v(e)≤s) ≤ C₊ s^(b+1)/2    (4)
for all sufficiently small s, uniformly over x₀,d. We need only these finite uniform bounds, not uniform asymptotics of the curvature determinant coefficient. Thus the same independent grid rare-score count tail and all-no-small-score product lower in the previous sphere theorem apply with common constants. In particular local kth upper tail e^{k-c T^p}, and no-score≤T lower e^{-C(1+T)^p}, hold for normalized score t/B with BT sufficiently small; saturation beyond this local region is exponentially small in h^(−q) as previously proved. All queries have continuous score laws because squared-distance level sets have zero ambient Lebesgue measure.

## 2. Shared code upper without symmetry

Set R_D=(K₀ log D)^(1/p), t_max=B R_D, with sufficiently large fixed K₀ so the default lower 2d_min t_max/B=2d_min R_D lies deep in the local extreme tail. The default bin contains all residuals with depth≥t_max, and its universally valid excess lower is 2d_min t_max by (1). For other residuals, use the actual nearest boundary point x guaranteed by the thin reach shell.

Quantize normalized depth t/B by geometric intervals starting a_j=2^j−1 clipped at R_D. For that bin, actual depth t lies between B a_j and B(2a_j+1). Cover ∂K by centers u_j of boundary Euclidean radius η_j=√(B(a_j+1)); compact finite regular charts give O(η_j^(−(b−1))) centers per bin. Assign x to a nearest center with fixed tie. The shared code is radial-bin plus boundary-center index. It is independent of query boundary location and actual d in the supported interval.

Using the uniform lower comparability constant c from (2), a certified excess lower for any such query is
       L_v(code)=c [ B a_j + max(0, ||x₀−u_j||²/2−η_j²) ].
It is valid since t≥B a_j and ||x₀−x||²≥||x₀−u_j||²/2−η_j². This avoids any queried square-root angle computation. Conversely writing z=max(0,||x₀−u_j||²/2−η_j²), we have
             ||x₀−x||² ≤2||x₀−u_j||²+2η_j²≤4z+6η_j²,
and t≤2B a_j+B. Inserting into the upper (2), and η_j²=B(a_j+1), gives
                         ξ_v(e)≤C' L_v(code)+C'B.
Exactly as in the prior sphere proof, every nondefault label read by lower-score ordering has true normalized score at most C''(S_k+1). Uniform small-tail bound (4), independent comparison count second moments at deterministic thresholds, and Cauchy–Schwarz on kth score shells give bounded expected nondefault reads; the default uses only the rare event S_k≥2d_min R_D; local tail times deterministic projected count D·polynomial and exponentially tiny saturation tail give o(1) expected default reads for large K₀. This argument is uniform over the full supported query family, not just one normal direction.

The alphabet sum is O(Σ_j (B(a_j+1))^{−(b−1)/2})=O(B^{−(b−1)/2}) because b≥2. The exception shell probability is Θ(B R_D) by (3), giving entropy
        H₂(Θ(B R_D))+O(B R_D log(1/B))
                   = O(B (log D)^(1+1/p)).
This can use the same sparse exception indexed metadata as the preceding theorem, with no new dictionary claim. A finite boundary-cover table/known chart representation is global; physical nearest-boundary preprocessing and actual storage/access latency require engineering.

## 3. Matching lower via aligned exposed boundary queries

Take any common finite measurable independent vector code, with bounded expected exact-ID reads for every supported fixed query. As in the sphere proof, per-label effective code lower may be its essential infimum of actual ξ/B on positive-mass fiber; any strict challenger below actual kth yields a positive-probability same-code admissible alternate, and actual kth avoids finite code thresholds almost surely. Thus the expected count of all code lowers before true kth is uniformly bounded by K+k.

For any positive-mass fiber that intersects the thin depth≤B shell in positive measure, choose an e in the measure support of that intersection. It has unique boundary projection x (possibly t=0 by closure). Choose the supported query v=x+d_* n_x for one fixed d_*∈[d_min,d_max]. Its aligned excess at e is exactly 2d_*t+t²≤C B. Score continuity and positive fiber measure in neighborhoods of that support point give essential code lower ≤CB even if the chosen e itself is not a member of the measurable fiber. Thus every near-projected label bearing this code has normalized lower ≤fixed T. The high-score part of that code fiber has probability≥P_fiber−O(1/D) by (4). On the all-no-small-score event at T it must be read, with the same finite independent product witness: high true score automatically avoids the low event at that label, independent of other labels. That event has uniformly positive probability at fixed T. The projected unit ball has Θ(D) labels, so bounded expected reads force P_fiber≤C/D. Since the shell probability is Θ(B) by (3), the number of such fibers is Ω(DB)=Ω(B^{−(b−1)/2}).

For entropy use a thicker shell depth≤λ B(log D)^(1/p) with small fixed λ. The same aligned queries give lower normalized T=O(λ logD^(1/p)), and the no-low-score probability ≥exp(−C(1+T)^p)≥D^{−1/2} by choosing λ small. By (4) its code high portion has probability≥P_fiber−C T^ν/D. Summed read lower then forces P_fiber≤C D^{−1/2}. All positive fiber intersections with this thicker shell therefore contribute at least their probability times [(1/2)log₂ D−O(1)] to entropy. Their total mass is ≥ shell probability Θ(B(logD)^(1/p)), proving the matching entropy lower. The chosen alignment query varies by fiber, which is precisely why the assumption is uniform over the full boundary-normal query family.

Together the upper/lower prove the stated smooth convex theorem. The result does not classify nonsmooth active faces or different scales at such faces, which may need genuinely different shared codes. It is also not a heterogeneous-code or jointly encoded-vector index lower.

## 4. Exact ellipsoidal physical control

The verifier independently checks (2)-style comparability, real ray projection, lower code validity and the exact shared-code scan on rational ellipsoidal stocks. For an ellipsoid K={z:Σ z_j²/a_j²≤1} with axes in [1,2], take rational boundary x=A v with rational unit v, raw outward normal g_x=A^{-2}x, and residual e=x−μg_x, 0≤μ≤1/10. For any boundary y, the exact quadratic identity gives
   ||y−e||²−||x−e||²
      =||y−x||²−μ ||A^{-1}(y−x)||² >0 for y≠x.
Thus x really is the unique boundary projection and depth t=μ||g_x|| is comparable to μ in [μ/2,μ]. Query v=x₀+λg_{x₀}, λ∈[1,2], has fixed admissible normal distance d=λ||g_{x₀}|| in [1/2,2]. All actual squared scores, depths' rational comparison proxy μ, and boundary chord distances can therefore be checked exactly without normalizing irrational g_x. The native code uses geometric μ bins, shared rational boundary centers on the test banks, and conservative rational comparability constants; this is a finite independent physical check of the theorem mechanism, not a numerical production benchmark or a full optimized boundary cover.
