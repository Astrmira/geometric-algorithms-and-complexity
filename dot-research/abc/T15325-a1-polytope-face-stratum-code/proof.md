# A1 ANN: shared strict face-stratum quantization for arbitrary convex polytopes

## Theorem and scope

Let K⊂R^b be any fixed full-dimensional bounded convex polytope, b≥2, represented irredundantly by unit outward facet normals n_j and supports a_j, j∈J. Let e_i be independent residuals having the same Lebesgue density on K, bounded above and below by positive constants. The projected positions form the same q-dimensional h-grid in a fixed cube, fixed projected query center and fixed k as in the prior A1 shared-code theorems. We permit finitely many chosen faces F of K, each with its exact set J_F of containing facets, codimension m(F)=b−dim F, and a fixed nonempty patch of allowed closest-point projections x∈relint F, with a uniform strictly positive inactive-facet slack ζ:
       a_j−n_j·x≥ζ  (j∉J_F).
For each supported proper face, the query normal location is v=x+w, w∈relint N_K(F), with a representation
       w=Σ_{j∈J_F} c_j n_j,   0<c_min≤c_j≤c_max<∞.          (1)
Coefficients need not be unique; any one such representation suffices, is part of the query's lower evaluation, and can be precomputed from the fixed face inequalities. Any fixed compact normal-displacement subset of the relative interior of that normal cone has such uniform constants (shown below). In particular the theorem applies to all strict outside normal query types of a fixed polytope, including nonsimple faces. Interior queries correspond to F=K, w=0, with strict inactive margin for every facet.

The common finite measurable residual code is independent of the query, the other residuals and label (a shared independent vector code). Require a uniformly bounded expected number of exact individual residual reads to return exact top-k for each fixed supported query. Known projected positions are free. No joint metadata or actual ANN wall-clock claim.

Write
 ν_m=(b+m)/2, p_m=(q+b+m)/2, B_m=h^(q/p_m), D_m=B_m^(-ν_m).
Let m_* be the smallest codimension among supported faces. If 0≤m_*<b and at least one supported face of this codimension contains a relatively open allowed x patch of positive (b−m_*)-dimensional volume, then the optimal shared alphabet size and per-label entropy orders are exactly
    alphabet Θ(B_m*^(-(b−m_*)/2)),
    entropy Θ(B_m*^m* (log D_m*)^(1+m*/p_m*)).             (2)
The m_*=0 formula means Θ(D_0) and Θ(log D_0); the m_*=1 formula gives the earlier box facet theorem. If only vertices are supported (m_*=b), the same entropy order remains true (provided at least one vertex query is allowed) and the construction below gives a polyloglog alphabet upper, without a sharp alphabet claim. Thus the most positive-dimensional supported projection faces dominate the shared-code asymptotic, not the number of incident facets or whether the polytope is simple. The constants depend on the fixed polytope, face/query family, density bounds, q,b,k and expected read bound.

This extends the earlier exact axis-box active-face mixed-code theorem. It does not claim uniformity over changing/degrading polytope geometry, vanishing normal displacement/slack, query mixture rather than worst supported fixed query, arbitrary correlations, or a sharp alphabet law on vertex-only families.

## 1. Normal face factorization, including nonsimple faces

Let L_F be the direction space parallel to aff F and N_F=L_F^⊥, dim N_F=m. The active facet normals span N_F (the face is exactly their common section with K). Each e−x splits uniquely as z+u with z∈L_F,u∈N_F. Write t_j=a_j−n_j·e=−n_j·u≥0 for j active. The exact squared normal-score excess over the known minimum ||w||² is
    ξ_v(e)=||e−x||²−2w·(e−x)
          =||z||²+||u||²+2Σ_{j∈J_F} c_j t_j.             (3)
The closest-point assertion is the defining normal-cone inequality w·(e−x)≤0 for all e∈K. Since the normals span N_F, any m independent active normals yield a depth-coordinate isomorphism N_F→R^m, hence
                    ||u||≤C_F Σ_{j∈J_F} t_j.             (4)
Let U_F={u∈N_F:n_j·u≤0 all active j}. This cone has nonempty interior in N_F: take any interior point of K and project its displacement from x onto N_F; all active products are then strictly negative. Therefore its fraction of a normal m-ball is a fixed positive constant, even at nonsimple faces.

From (3), ξ≤s forces ||z||≤√s and, by c_min>0 and (4), ||u||≤C s. Conversely ||z||≤c√s and ||u||≤c s in U_F imply ξ≤s for sufficiently small c, by c_max and fixed J_F,n_j. The strict inactive slack ensures the whole such product neighborhood stays in K for sufficiently small s, uniformly over all allowed x: the total perturbation norm is bounded by c√s+cs<ζ, as facet normals are unit. Density bounds then give uniformly
             C_- s^ν_m ≤ Pr(ξ_v≤s) ≤ C_+ s^ν_m           (5)
since dimensions are b−m tangential and m normal. For an interior query m=0, use the ordinary b-dimensional ball. Finite face count allows common constants after each class normalization.

For completeness, compact relative-interior normal cone displacement families satisfy (1). In N_F the normal cone is the nonnegative span of the active normals, a full-dimensional pointed cone. For compact relative-interior W there is fixed c>0 such that w−cΣn_j remains inside that cone for all w∈W, by a positive minimum distance to its relative boundary. Write w−cΣn_j as a nonnegative active combination. There is a vector g in N_F such that g·n_j>0 all active j (the negative of the interior-displacement projection above). Taking scalar product with g bounds each nonnegative coefficient uniformly because W is bounded. Add c to each coefficient to obtain (1).

The finite-grid independence estimates, exact-ID indistinguishability with essential fiber infimum, and the valid lower-order score scan from the prior A1 tail-entropy theorem and box mixed-face theorem apply with (5). Specifically in each class, lattice density in B_m-scaled score is D_m, local kth upper tail exp(k−c T^p_m), no-small-score event lower exp(−C(1+T)^p_m) in its local finite range, and exponentially tiny tail beyond saturation. Those arguments use only (5), iid residuals, and fixed projected center, and all constants here are uniform over fixed supported queries.

## 2. Single common face-stratum codec

Choose R_m=(K_0 log D_m)^(1/p_m), T_m=B_m R_m for supported proper-face codimensions; K_0 a sufficiently large fixed constant. Set T_max=max T_m, or zero if there are no proper-face queries. For small h, T_max<ζ/2. Mark every facet j with t_j(e)≤T_max and record the entire marked set S. Different nonsimple faces may have many normals; no tangent dimension is inferred from |S|. Instead:

  If S is exactly J_F for a supported proper face F, and Σ_{j∈S}t_j≤T_m where m=codim F, explicitly encode F, each marked depth's geometric bin in t_j/B_m with lower a_ell=2^ell−1 clipped at R_m, and the tangential projection of e into L_F in a covering cell with radius
          η=√(B_m(1+Σ_{j∈S}a_ell(j))).
  If S is empty and interior queries are permitted, encode e in a b-dimensional grid cell of radius √B_0.
  Otherwise assign ONE global default.

For tangent projections, use origin-based projections P_L e and P_L x, so the tangent difference in (3) is P_L e−P_L x. Every projection of the fixed bounded K is covered by O(η^(-f)) cells for f=dim F>0 (and one when f=0). The code's face identity and radial bins determine η; center index encodes a point u_c in the tangent subspace. Thus the construction stores one marked stratum per actual residual, rather than multiplying all face code spaces.

If actual S matches query J_F and is explicitly recorded, every raw depth t_j lies between B_m a_j' and B_m(2a_j'+1), writing a_j' for bin lower (not facet support a_j). The certified excess lower is
        L=2Σ c_j B_m a_j' + max(0,||P_L x−u_c||²/2−η²).     (6)
It is valid by (3) and squared triangle inequality. We intentionally discard the nonnegative normal quadratic rather than try to independently round all redundant normal coordinates. For the actual excess, (4), bounded K and the bin upper imply
       ||u||²+2Σ c_j t_j ≤ C(Σ B_m a_j'+ B_m) ≤ C(L+B_m).
Here ||u||²≤C||u|| by the bounded diameter of K; alternatively depth squared is smaller in the coded thin layer. The tangent true deviation is ≤4z'+6η² where z'=max(0,||P_L x−u_c||²/2−η²), and η² is controlled by L+B_m. Therefore
                      L≤ξ_v(e)≤C L+C B_m                 (7)
uniformly in matching explicit strata, with no nonsimplicity or orthogonal-normal requirement.

If S≠J_F and current query is a proper face, either an active facet j is unmarked, giving depth>T_max≥T_m and linear lower 2c_min T_m, or an inactive marked facet j has t_j(e)≤T_max while t_j(x)≥ζ, hence ||e−x||≥ζ/2. The remaining possibility S=J_F with global default means sum depth>T_m, again linear lower 2c_min T_m. These exhaust all default and mismatching codes, including marked sets that are not face active sets at all. Thus any mismatching explicit code, global default, or interior-grid code has valid known query lower c T_m for fixed c>0 and small h. It is not necessary for the default code to store actual S.

For an interior query, explicit interior grid cells use lower max(0,||v−u_c||²/2−B_0) and corresponding ξ≤4L+6B_0. Any other code necessarily represents a residual with at least one marked facet (because empty S received an interior grid value); it has valid lower ζ²/4 against this strict interior query. If no proper-face query exists, simply encode the entire interior grid, including probability-zero exact boundary points by any covering cell; this is an equivalent trivial special case.

By (7), in the lower-order exact read scan matching candidate count has bounded expectation using the true-score count second moment and kth local upper tail exactly as in the previous box/smooth-code proofs. Mismatch/default candidates require normalized kth≥c R_m (or constant divided by B_0 for interior); their expected number tends to zero with sufficiently large K_0. Hence the shared code achieves the required expected exact-read property for each fixed supported face query. This is not a claim about simultaneous random worst-query expectation.

## 3. Sharp alphabet/entropy upper

A fixed face with codim m and f=b−m has l=|J_F| active facets, potentially l>m. For max radial bin index L, at most (L+1)^l−L^l=O_l((L+1)^(l−1)) tuples exist, and 1+Σa_j'≥2^L. The corresponding tangent cell count is O(B_m^(−f/2) 2^(−Lf/2)). For f>0 summing the convergent polynomial-times-geometric series gives O(B_m^(−f/2)), regardless of l. For f=0 there is O((log R_m)^l) radial-tuple count, polynomial in loglog(1/h). This may overcount feasible tuples, harmlessly. Interior grids use O(B_0^(−b/2)). As q(b−m)/(q+b+m) decreases strictly with m, if m_*<b the total shared alphabet is dominated by the smallest codimension term, proving its upper in (2).

To bound nondefault probabilities for proper faces, choose m independent active facet normals. All their depths lie in [0,T_m], and the decomposition (4) shows that the normal projection has m-dimensional volume O(T_m^m), with fixed Jacobian; tangent projection of K is bounded. Thus any explicit face stratum probability≤C T_m^m, even when more than m depths have been marked. Since B_m^m=h^(2qm/(q+b+m)) decreases polynomially as m grows, among proper-face queries the total explicit probability is O(T_m*^m*). The one global default costs no per-label information beyond its rarity. Hence entropy ≤H₂(π)+π log₂(alphabet−1)=O(T_m*^m* log D_m*) for m_*>0, including the vertex-only polyloglog alphabet case. If interior queries present the alphabet itself gives O(log D_0). These are the entropy uppers in (2), and the same previous sparse dictionary theorem can encode the default-dominated case sublinearly in expectation.

## 4. Lower from one minimal-codimension face, no special code assumptions

Choose a supported face F with codim m=m_* whose allowed x patch contains a relatively open positive-volume subset away from inactive facets. Choose a compact smaller patch of positive measure. For any t→0, the set of actual residuals e=x+u with x in that smaller patch and u∈U_F, ||u||≤t has probability Θ(t^m) by product volume and density bounds; it lies in K for small t as above. For m=0 use the positive-volume interior patch itself.

For any positive-mass code fiber meeting that region, choose an e₀ in the measure support of the intersection, with closest face projection x₀ admissible (choose smaller patch closed). Choose one allowed w at that x₀ satisfying (1) (by definition of the patch). Then its ξ(e₀)=O(t+t²) by (3), with tangent term zero. Essential fiber lower is no larger by continuity and the measure-support convention. Normalize by B_m. At t=B_m, that code has bounded normalized lower for an aligned query. The finite local no-small-score witness from the preceding shared-code proofs forces total fiber probability≤C/D_m, because Θ(D_m) near labels share that code with probability P_fiber and the actual low-mark part has probability only O(1/D_m). Thus covering region mass Θ(B_m^m) requires Ω(B_m^m D_m)=Ω(B_m^{−(b−m)/2}) code values. This proves alphabet lower if m<b (a constant lower when m=b).

At t=λ B_m(log D_m)^(1/p_m), small fixed λ>0, its code's aligned normalized lower is O(1+λ(logD_m)^(1/p_m)). The finite local no-small-score event probability≥D_m^{−1/2}, and low-mark part ≤polylog(D_m)/D_m. As in the previous proof, each touching fiber must then have total probability≤C D_m^{−1/2}, and their total mass≥Θ(t^m). Their entropy contribution is Ω(t^m log D_m), exactly (2), including vertices m=b. For m=0 use the fixed interior patch at t=0; each touching fiber probability≤C/D_0 yields entropy Ω(log D_0).

This alignment chooses different fixed supported queries per fiber; it relies on a uniform per-query expectation bound, not a single-query entropy lower. Effective essential fiber lower handles arbitrary measurable fibers and ignores null sets, without requiring a positive-probability point realization. The lower is not a claim for shared joint compression or query-adaptive re-encoding.

## 5. Controls

Native exact controls use actual rational nonorthogonal nonsimple polytopes and face projections, rational (not necessarily unit) facet normals in equivalent fixed scaled inequalities. They validate the normal/tangent decomposition, depth reconstruction bound, global default/mismatch lower and matching score comparability, and exact scan identities. Finite controls do not establish the probabilistic asymptotic without the preceding proof. 
