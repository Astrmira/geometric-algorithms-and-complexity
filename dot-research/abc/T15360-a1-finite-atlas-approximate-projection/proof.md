# A1 supplement: finite ball-cap atlas and approximate-polytope query evaluation

## Statement

The full uniform exterior convex-support common-code theorem can be realized with a FINITE offline atlas instead of continuum wet-set membership, and runtime score lowers need no access to residual density and no exact projection onto K. Under the same model/bounds, p=(q+b+1)/2, B=h^(q/p), D=B^(-(b+1)/2), λ=L_0 log N, the following finite objects suffice:
  (i) a list of O((λh^q)^(-(b−1)/(2p))) actual expanded ball caps, determining the rare explicit region by finite membership tests;
  (ii) an outer polytope P with O(B^(-(b−1)/2)) facets and Hausdorff error O(B);
  (iii) the shared codebook with O(B^(-(b−1)/2)) residual representatives from the previous graph-cover construction, with entropy O(B(log D)^(1+1/p)).
The query evaluates its geometric projection onto the known P, searches a finite stored contact atlas, evaluates one score per relevant shared code representative, and performs the valid exact lower-order scan. Exact per-label residual reads retain the same uniform bounded expectation. Offline construction may still be expensive and depend on K/density; no efficient general encoder, sublinear query time, actual physical IO or latency guarantee is asserted. This is a finite evaluability supplement, not a change to the alphabet/entropy theorem.

## 1. Finite rare set instead of all-query wet union

In the adaptive wet proof, query v has threshold s_v=s_λ(v) solving s_v^(q/2)F_v(s_v)=λh^q. Put a=λh^q and s_min=c a^(1/p). For each dyadic class s_v∈[a_j,2a_j), a_j=2^j s_min, take the normal-bundle cover representatives v_i=x_i+d_i n_i from the actual query subset of that class; store each actual threshold s_i. By the original argument, the number in the class O(a_j^(-(b−1)/2)), and every query in the class has a representative at pair-distance
       (||x−x_i||²+||n−n_i||²)^(1/2) ≤2√a_j≤2√s_i,
with s_i∈[s_v/2,2s_v]. This uses the contact map Φ=x+n and cover radius as in the previous theorem. Sum geometric counts:
       H_atlas=O(s_min^(-(b−1)/2))=O(a^(-(b−1)/(2p))).
No displacement d net is necessary because they range in a fixed positive interval and cap-containment constants are uniform.

Choose a fixed expansion C_0 sufficiently large, made precise below to allow approximate-contact errors. Store W'=union_i C(v_i,C_0 s_i), the finite union of real caps on K. The preceding cap containment proof implies W'⊃W once C_0 is sufficiently large, since each actual query cap is at scale at most 2s_i with nearby representative. Moreover using the uniform cap dilation inequality and dyadic counts,
 P(W')≤∑_j O(a_j^(-(b−1)/2)) × O(a a_j^(-q/2))
       =O(a^(1/p))=O(B (log D)^(1/p)).
In particular even the enlarged finite region is rare. Every e∈W' is in one actual cap with threshold C_0 s_i=o(1) uniformly, because all original s_i tend polynomially to zero. Therefore the radial chart vertical depth for all such e tends uniformly to zero by the same positive n_a argument, and the strongly convex graph/depth-bin encoder applies unchanged using W' as its explicit membership condition. All other e share a global default. The alphabet and entropy bounds are identical to the full theorem. Membership in W' is simply finitely many Euclidean ball tests (actual e∈K by model); no all-query union or density evaluation is needed after atlas creation.

## 2. Approximate exterior projection with a finite outer polytope

Use the established Banach–Mazur approximate-polytope result, Arya–da Fonseca–Mount, “Economical Convex Coverings and Applications,” SODA 2023 Theorem 1.2 (arXiv HTML Theorem 2, https://arxiv.org/html/2303.08349v1), in its facet version. Center K at its centroid to apply it with approximation parameter B. Translating back, there is a polytope P with O(B^(-(b−1)/2)) facets such that
                 K⊂P⊂K+δ B_unit, δ≤C B.                 (1)
This follows directly from P⊂centroid+(1+B)(K−centroid) and bounded diameter. We use only this published existence statement; the earlier economical-cover theorem is the distinct input to the code. No new approximate polytope theorem is claimed.

For permitted v let x be its true metric projection on K, d=||v−x||≥d_min, n=(v−x)/d. Let x_P be its metric projection onto P, d_P=||v−x_P||, n_P=(v−x_P)/d_P. For h sufficiently small, d_P≥d_min/2 uniformly. From (1), d_P≤d≤d_P+δ so
                 0≤d²−d_P²≤C_d B.                      (2)
Since x∈K⊂P, the optimal projection on P obeys (v−x_P)·(x−x_P)≤0. Expanding the distance gives
                ||x−x_P||²≤d²−d_P²≤C_d B.               (3)
Difference of normalized displacement vectors satisfies ||n−n_P||≤C √B using d_P,d≥d_min/2 and (2),(3). Thus for the pair metric,
              dist_pair((x_P,n_P),(x,n))≤E √B            (4)
with uniform constant E. If preferred approximate n_P numerically to an additional certified O(√B) Euclidean error, enlarge E; all subsequent tests use that combined bound. The proof does not require knowledge of actual x,d,n at runtime.

Projection onto known P is a finite convex quadratic problem in fixed dimension. For example enumerate all subsets of at most b linearly independent facet normals, compute orthogonal projection of v onto their common affine boundary, retain feasible points in P, and choose nearest. The true x_P is included because its active facet normals span its displacement (normal-cone characterization), so a linearly independent spanning subset suffices; empty subset covers an interior point if needed, though d_P>0 here. This gives a finite, not necessarily fast, real-arithmetic computation with polynomial work in the number of facets for fixed b. We do not claim it improves actual ANN compute time.

## 3. Default lower from atlas contact search (no true threshold/density at query time)

For each atlas entry i define a passing test
       dist_pair((x_P,n_P),(x_i,n_i))≤A_* √s_i,           (5)
with A_* fixed large enough. From s_i≥s_min≥c B for λ≥1, (4) contributes at most (E/√c)√s_i. Each query's original dyadic representative in Section 1 passes (5) if A_*≥2+E/√c. Conversely every passing entry has TRUE contact pair-distance≤(A_*+E/√c)√s_i. Apply the normal-pair cap-containment proof with this enlarged constant: for fixed C_0 large enough,
                   C(v,s_i)⊂C(v_i,C_0 s_i)              (6)
for every passing entry, regardless of its original dyadic class or displacement d_i. Choose C_0 also large enough for the W'⊃W inclusion in Section 1 (query original scale≤2s_i); all are fixed dimension/aspect constants. The atlas count/mass proof still holds at this constant expansion by cap dilation. This fixes W' and runtime test coherently.

Set L_def(v)=max{s_i: entry i passes (5)}. There is always a passing representative from the true query's original dyadic class, so L_def(v)≥s_v/2. For every residual e outside W', (6) implies ξ_v(e)>L_def(v). Therefore a valid raw normal squared-score lower for its global default is
                        d_P²+L_def(v).                 (7)
It is computed from the finite P projection and stored contact atlas alone, no density, s_v solve, or original true projection at runtime. The use of a possibly much larger passing entry only tightens the lower; no statistical assumption about contact-search ties.

In the exact lower-order scan a default read requires the actual kth RAW total score≥d_P²+L_def(v) (because projected squared distance nonnegative). Subtract true d² and use (2), L_def≥s_v/2. Since s_v≥c B(log N)^(1/p) uniformly, for small h this requires kth excess≥s_v/4. By the same cap dilation and inscribed projected ball argument from the wet proof (now at scale s_v/4), its true count has mean≥c λ; probability kth excess≥s_v/4 is≤exp(k−c' λ), negligible times N. Thus finite atlas default handling has the same bounded expected exact-read cost and uses valid lowers even on all deterministic inputs.

## 4. Raw explicit-code lower using P distance only

The full graph-cover proof gives within every explicit code and near query ξ_v(e')≤M ξ_v(e)+M B. This inequality in fact holds uniformly for ALL permitted queries after increasing M: the far chart case has ξ_v(e)≥d_min r for every residual in the code and ξ_v(e')≤R²+2d_max R (bounded diameter), so it is automatically comparable. The reverse follows by swapping residuals. Thus no n_a chart case need be evaluated during representative scoring.

Fix e_* representative of a nonempty explicit code (selected from the actual W' fiber). Let u=d_P² and raw representative R_*=||e_*−v||². From comparability and (2),
             R_*−u = ξ_v(e_*)+(d²−u)
                        ≤M ξ_v(e)+(M+C_d)B.
Take ρ=1+C_d/M and define
 l(v,code)=max(0,(R_*−u)/M−ρ B),
 raw lower = u+l(v,code).                               (8)
It is valid for every residual e in the code, since l≤ξ_v(e) and u≤d². Conversely by reverse comparability and nonnegative distance error,
    ξ_v(e)≤M ξ_v(e_*)+MB≤M(R_*−u)+MB
                          ≤M² l+(M²ρ+M)B.
The last holds even when the maximum in l is clipped. Consequently a read triggered by the raw lower plus projected term before actual kth occurs only when its true score excess (normal + projected, subtract true d²) is≤C(S_k+1) B_v, where B_v=s_1(v), S_k actual normalized kth, and B_v≥cB. To see this, u+l+projected≤d²+B_v S_k implies l+projected≤B_v S_k+C_d B, and projected≥0 can be absorbed into factor M²≥1. The prior uniform count second moment and local kth tail imply a bounded expected number of such reads. Thus (7),(8) preserve the exact ordered top-k search result with the same expected exact per-label read guarantee, without evaluating query-dependent cap volumes or exact K geometry online.

All resource orders remain unchanged: P stores O(B^(-(b−1)/2)) facet records, the atlas no more than that order, and the shared representative count of the same order. Encoding each explicit code as in the full lift proof and using W' finite ball membership leaves the sharp per-label entropy. Numeric precision, construction runtime, shared codebook size in bytes, and potential nearest-contact acceleration are separate engineering problems. This supplements the existence theorem with a finite postconstruction evaluation path, not a production performance benchmark.

## 5. Controls

Independent rational native controls use true cube residual supports and actual exterior contact pairs, outer expanded cube P with exact clamp projection, a finite dyadic selected-query atlas of actual caps, computed approximate normals via certified dyadic square-root interval, and finite code fibers. They check true-vs-approximate projection inequality, passing contact containment and default lower, raw representative lower and scan outcome. The finite atlas thresholds are prescribed for this geometric control, not sampled continuum adaptive volumes. The theorem's continuum resource/count proof is above with the preceding wet and economical graph packets.
