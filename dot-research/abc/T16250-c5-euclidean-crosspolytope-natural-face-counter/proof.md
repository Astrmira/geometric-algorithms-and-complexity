# Natural whole-contained-face failure on ordinary Euclidean crosspolytopes at EVERY p>2

Status: elementary sharpened geometric counterexample, root reviewed. It strengthens the previous finite non-negative-type metric example to actual Euclidean stock, any p>2; NOT a counterexample to existence of some same-vertex simplicial model.

Take ordinary X={±e_i:1≤i≤m}⊂R^m (m≥2), all points on unit sphere. Their antipodal distance is2 and all other distinct distances are sqrt2. For any finite p>2, let a=2^p and b=2^(p/2), so a>2b. With weights x_i,y_i on each antipodal pair, s_i=x_i+y_i, u_i=x_i−y_i, p-diameter power is exactly
           Q=b+(a/2−b)Σ_i s_i²−(a/2)Σ_i u_i².
Uniform probability Q₀=b+(a/2−b)/m. Choose any threshold Q₀<h<a/2, possible since m≥2 and a/2>b. Uniform contraction gives
     Q((1−t)w_uniform+t w)=Q₀+t²(Q(w)−Q₀),
so actual strict/closed p-VR metric thickening is star-shaped contractible.

But its maximal whole-contained-face simplicial complex consists exactly of subsets selecting at most one point from each antipodal pair: any face containing a pair has uniform-pair measure with Q=a/2>h; any transversal face has all off-diagonal distances sqrt2, so Q=b(1−Σw²)≤b<h on entire face. This subcomplex is join of m discrete two-point sets, S^(m−1), and hence not equivalent to the thickening. At p=2 the crucial strict inequality a>2b becomes equality, exactly where the kernel recovers negative type and the prior natural simplicial theorem is valid. Thus the natural full-face model fails on ordinary actual Euclidean point sets at EVERY p>2, in arbitrarily high sphere dimension discrepancy.

This also does not prove p-VR differs from p-Čech homotopy in this example: intrinsic Čech full simplex at these thresholds by constant average distance row sum Q₀, both contractible. The prior Q8 discussion (Adams et al 2024 §9 original question asks some subcomplex, not necessarily natural maximal one) remains unchanged.
Companion arbitrary-metric example:
T16090