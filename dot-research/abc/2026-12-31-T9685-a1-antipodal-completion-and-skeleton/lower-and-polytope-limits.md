# Additional exact lower for completion and limiting-polytope stability

## Both endpoint sets can be forced by a code at a slightly wider angle
In the same antipodal guard stock family, now choose any strict horizontal angular packing X with pairwise separation > arccos k, and assume k>1/2 (so 1+k>3/2). Select B arbitrarily large, D=3B, satisfying original guard containments as before (B≥2/δ suffices). Let N=|X|. Choose a common horizontal radial query scale t with
    max(3/2, 1+max_{x≠z∈X} x·z) < t < 1+k .
Such t exists exactly because of the strict horizontal code condition and k>1/2. For each x∈X and sign ζ∈{±1} use completion target v=(x,0) and inverted query
    y=(t x, ζ h),   h=t(2−t)/(2B)>0 .
For B sufficiently large, h²<k²−(t−1)², so this is a real strict bad query: ||y−v||²<k². Both guards fail because 2D h=3t(2−t)≤t²≤||y||² (the first inequality is t≥3/2). Among original endpoints of opposite axial sign, even the same horizontal x has score 2t−2Bh=t²≤||y||²; all others smaller. Among endpoints with the matching axial sign but different horizontal direction z, score
    2t x·z+2Bh < 2t(t−1)+t(2−t)=t²≤||y||² .
Only matching endpoint (x,ζB) improves: score 2t+2Bh=4t−t²>t²+h² for sufficiently large B since t<2. Therefore each of the 2N individual endpoints is mandatory for **completion with original candidates**, despite none needed for the original guard-covered finite stock. The guards are still mandatory. All original sites always cover completion since bad at any w in their convex hull implies at least one original vertex with strict improvement by linearity. Thus this family has exact completion minimum 2+2N and original minimum 2.

For d≥2 and k>1/2 the supremal completion count in the equal-antipodal-guard class is therefore at least
    2 + max{Pack_{S^{d−2}}(α), 2 Pack_{S^{d−2}}(acos k)} .
The first term is the prior midpoint target groups, the second the doubled endpoint requirement. In fixed d=3 as k→1, acos k∼√2 α; the second term has √2 times the leading coefficient of the first by circle packing asymptotics. In d=2 it gives six. For d≥4 the comparison of the two coefficients depends on dimension (equal leading coefficient in d=4, first larger when d>4). These are true lower bounds for the modified completion problem, not for the original finite-stock optimum.

## Any bounded finite degree forces polytope-like Hausdorff limits
For an arbitrary finite inverted stock W (not necessarily guard-covered by containment), let S be its admissible selected set, K=conv({0}∪W), K_S=conv({0}∪S), R=max||w||. In every unit direction u choose a support vertex w of K if h_K(u)>0. If h_K=u·w≤√δ||w||, then h_K−h_{K_S}≤√δ R directly. Otherwise the exact bad-ray condition forces h_{K_S}≥g_w(u), hence
    h_K−h_{K_S} ≤ (h_K−√(h_K²−δ||w||²))/2 ≤ √δ R/2.
The final inequality follows from monotone decrease of x−√(x²−a²) for x≥a, or rationalization. Thus for all directions
    0≤h_K(u)−h_{K_S}(u)≤R√δ,
which is equivalent to Hausdorff distance d_H(K,K_S)≤R√δ for compact convex sets. This holds even if 0 is boundary and no positive support in some direction.

If λ_n↓1, normalize R_n=1 and suppose the original finite optimum is uniformly ≤s. Choose such S_n and a convergent subsequence of its at most s labeled points (padding by zero if needed). By the support/Hausdorff bound any limit of K_n equals the convex hull of these limit points and 0, so is a polytope with at most s+1 vertices. This provides a clean geometric explanation for why a bounded finite-degree regime is fundamentally different from the near-maximal smooth/spherical regime. It does not give the number of additional original vertices needed for exact target convexification, whose finer scale may depend on faces and transitions.
