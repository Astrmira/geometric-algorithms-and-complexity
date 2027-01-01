# Improving even minimal halfplane covers to 4k−3 by a Fourier perturbation

## Theorem

For every even integer k≥4 there exists a minimal k-fold plane cover by 4k−3 open halfplanes. It can be rational and strictly generic. This improves the even construction of size 4k−4 in the preceding alternating-strip packet. With the odd construction, N(k,2)≥4k−2 for odd k≥3 and N(k,2)≥4k−3 for even k≥4; asymptotic lower coefficient 4. Applying the preceding lift interpretation gives an actual deepest-hidden vertex of free F_{k+1} with 4k−3 shallow partners. This is a local degree lower, not a global F_{k+1} upper count or A4 minmax closure.

## 1. Perturbed regular strips

Fix even k=2t≥4, m=2k−1, θ=π/m, A=(k−1)θ=π/2−θ/2. Write T=tan A, Z=tan θ, α=Z/T=sec θ−1, ρ=cos θ/cos A. All indices j are cyclic modulo m.

Start from regular unit normals n_j at angles 2jθ. Perturb them to angles 2jθ+ε h_j, and use strips of negative projection magnitudes between a_j=1+ε u_j and b_j=ρ(1+ε v_j), where ε>0 will be sufficiently small. For each j initially form the two disjoint open halfplanes I_j={s:n_j·s>−a_j} and O_j={s:n_j·s<−b_j}. The number of active halfplanes is m minus the number of closed strips. We will delete O_0 eventually.

For small perturbations no direction has more than k strictly negative dot products; any k such normals form a block of k consecutive normals. Number its two central normals j,j+1, and its extreme normals L=j−t+1,R=j+t. For a unit direction w=−s/||s|| with these k positive dot products c_i=n_i·w, let R_min(w)=max_i a_i/c_i. If every magnitude in the block is at least a_i, then the radius is ≥R_min(w).

For sufficiently small ε throughout each block's admissible direction sector, the maximum is attained by one of the two extreme normals. To verify the uniformity, at ε=0 each nonextreme normal is angularly closer to w than the farther extreme by at least the regular spacing unless it is the nearer extreme itself; the nonextreme with greatest angular distance is still separated from the farther extreme by a positive angular gap. The ratio of its cosine to the farther extreme cosine is uniformly greater than one on the open admissible sector: on compact subsectors by strict inequality, and at the endpoints the extreme cosine tends to zero while every nonextreme cosine remains positive. This strict multiplicative gap persists when angles and all a_i near one are perturbed, using the same compact/endpoint argument. Thus R_min(w)=max(a_L/c_L,a_R/c_R).

There is a unique balancing direction within this sector at which a_L/c_L=a_R/c_R. On one side the left extreme controls, on the other the right extreme controls, because the ratio c_L/c_R changes strictly monotonically and ranges from zero to infinity. For any nonextreme member i, the product R_min(w)c_i is strictly minimized at the balancing direction: on either side it equals a_L cos(α_i−ω)/cos(α_L−ω) or a_R cos(α_i−ω)/cos(α_R−ω), with α_i the normal angle and ω the direction angle. The derivative of the quotient of two cosine terms has sign sin(α_i−α_extreme), constant positive for the left extreme and negative for the right; the left controls to the right of balance, the right to the left. This gives the strict minimum.

Denote by L_j and R_j the coefficients of ε in the relative expansions of the two central magnitudes at this balancing radius, normalized by their common unperturbed value ρ. Direct expansion follows. Put

    l=j−t+1, r=j+t,
    B_j=(u_l+u_r)/2+T(h_r−h_l)/2,
    δ_j=(u_r−u_l)/(2T), H_j=(h_l+h_r)/2.

The balancing direction differs from the perturbed extreme midpoint by εδ_j+O(ε²); its radius is (1+εB_j+O(ε²))/cos A. The central normals initially have angular offsets −θ and +θ. Their relative magnitudes are therefore

    1+εL_j+O(ε²),   L_j=B_j+Z(h_j−H_j−δ_j),
    1+εR_j+O(ε²),   R_j=B_j−Z(h_{j+1}−H_j−δ_j).

For example the radius expansion follows by equating
(1+εu_l)/cos(A+ε((h_r−h_l)/2+δ_j))
and
(1+εu_r)/cos(A+ε((h_r−h_l)/2−δ_j));
the two cosine expansions at offsets ±θ give the displayed central coefficients. All expansions are of differentiable finite-dimensional data at regular, nonparallel extremes.

## 2. A surjective cyclic difference system

We need prescribe the cyclic differences D_j=L_j−R_{j−1}. The map from the two real vectors u,h to D is linear and its image is exactly the zero-sum subspace. Here is a direct proof with discrete Fourier modes; no numerical solvability assumption.

The u-only formulas are

    L_j=a u_{j−t+1}+b u_{j+t},
    R_j=b u_{j−t+1}+a u_{j+t},

where a=(1+α)/2,b=(1−α)/2. For mode z^j with z=e^{iφ}, φ=2πl/m, the multiplier for D is

    λ_u(φ) = 2i [b sin(tφ)−a sin((t−1)φ)].

Its zeros among the m Fourier modes are precisely l=0,1,m−1. Indeed α=tan θ tan(θ/2)=sec θ−1, so b/a=2cosθ−1. Since m=2k−1 and k=2t,

    tφ = lπ/2 + lθ/2,
    (t−1)φ = lπ/2 − 3lθ/2.

For 0<l<m write x=lθ/2 in (0,π/2). If l is even, λ_u=0 exactly when sin3x/sinx=−b/a, giving 3−4sin²x=−(2cosθ−1), or x=π/2−θ/2, hence l=m−1. If l is odd, it is equivalent to cos3x/cosx=b/a, giving 4cos²x−3=2cosθ−1, or x=θ/2, hence l=1. All divisions are legitimate since x∈(0,π/2).

The h-only multiplier is

    λ_h(φ) = T[cos(tφ)−cos((t−1)φ)]
             + Z[2−cos(tφ)−cos((t−1)φ)].

Both multipliers vanish at l=0. At l=1 (and by evenness also m−1), put x=θ/2. The first term is −4cos³x, and the second is tan(2x)[2−2sin x cos(2x)]. Their sum is negative: since m≥7, x≤π/14, the first term is at most −4cos³(π/14), while the second is at most 2tan(π/7); the magnitude of the former exceeds the latter (for example cos(π/14)>√3/2 and tan(π/7)<1). Thus h supplies both missing nonconstant real modes. The u multiplier supplies every other nonconstant mode. Both real maps preserve complex conjugation, so the joint map is onto the real mean-zero cyclic vectors.

Choose real u,h giving exactly

    D_0=−(m−1),   D_j=1 for j≠0.

One explicit choice is to assign the normalized Fourier coefficients of this D (equal to −1 at every nonconstant mode) to u/λ_u on modes l=2,…,m−2, and to h/λ_h on modes 1,m−1, with constants zero. The inverse Fourier transform is real.

## 3. Winner pattern and removal

Choose numbers v_j satisfying

    v_0 > max(L_0,R_{m−1}),
    v_1 < min(R_0,L_1),
    R_{j−1}<v_j<L_j for j=2,…,m−1.

The last intervals are nonempty by D_j=1. Thus in block j,j+1 for j≥1 the left central label j has b_j strictly below its required magnitude at balance (winner), and the right one has b_{j+1} strictly above its required magnitude (nonwinner). In block 0,1 the right label 1 wins and the left label 0 does not. For small positive ε these inequalities hold literally because the first-order margins are strict. Every noncentral member has strictly smaller unperturbed cosine than the two central members, so its b_i remains above its magnitude at balance. The winning magnitude, however, is greater than b_winner at the minimum radial radius for any direction in its block by the monotonic ratio lemma in §1.

Consequently no k strips can overlap. If there are at most k−1 negative normals this is immediate; if there are k of them and each is in its strip, the radius is at least R_min, but the designated winner's magnitude already exceeds b_winner at R_min. Contradiction. Therefore all 2m halfplanes give a k-fold open cover.

At the balancing direction of a block choose radius just greater than its balancing R_min. The winner is strictly outward-active; the other k−1 members are strictly inside their strips, since their magnitudes can be increased a little above all a_i while remaining below their b_i. All remaining normals have nonnegative dot product with s and are inward-active. This is a strict depth-k witness containing the designated O_winner. Together these witnesses certify every O_j except O_0.

Each inward halfplane also has a strict depth-k witness. At ε=0 take the exact midpoint direction of a block of k−1 consecutive negatives (odd number, so a true middle normal). Its extreme cosine is c'=sin(3θ/2)>0; every other direction is strictly nonnegative on s (the next angular spacing is beyond π/2). Choose radius R strictly between 1/c' and ρ. This interval is nonempty since
    sin(θ/2)<cosθ sin(3θ/2)
for m≥7, equivalently cosθ(1+2cosθ)>1. Then all k−1 negatives are strictly in strips, every other normal inward-active, and no outward-active label. Thus exactly k inward halfplanes are active. Rotating the chosen block at ε=0 establishes witnesses for each inward label, and all strict inequalities persist for small ε.

Finally O_0 is never active at any depth-k point of the 2m cover. A depth-k point lies in m−k=k−1 strips. If it has at most k−1 negative normals, these are all in strips and no outward label is active. If it has k negative normals, there is at most one negative label outside the k−1 strips. If O_0 were active it would be that label, hence all k negative magnitudes would be at least their lower bounds a_i. But the block winner is always a different label from 0 and must be outward-active at any radius ≥R_min. This is impossible. Thus removing O_0 preserves k-covering of every point; the depth-k private witnesses of every other label already exclude O_0. All remaining 2m−1=4k−3 halfplanes are essential, proving the theorem.

## 4. Rational generic stability after removal

All required witness signs are strict, and on every fixed compact disk the k-th largest signed margin among remaining halfplanes is continuous and strictly positive, so small perturbations preserve k-fold coverage there. At large ||s||, because m is odd and normals are a small perturbation of equally spaced normals, at most one of the original m unoriented normal directions can have dot product of magnitude less than a fixed positive threshold relative to ||s||. Every other intact pair I_j,O_j contributes one covering halfplane robustly. Excluding the one removed outward halfplane may cost at most one unit. Thus at infinity there remain at least m−2=2k−3≥k covering halfplanes for k≥4, uniformly under small perturbations. This allows arbitrary small rational general-position perturbations preserving the cover and all private witnesses. The preceding packet's direct lifting then gives genuine generic spatial stocks with p=(0,0,0).

## 5. Independent exact physical controls

The companion verifier contains rational/integer examples at k=4,6,8,10,12,16,20,24 obtained from the Fourier solution and strict perturbation, then rounded to integer coefficients and perturbed generically. It does not use approximate spectral calculations as proof: it explicitly evaluates every arrangement vertex and verifies exact minimum k, all 4k−3 essential halfplanes, every projected triple and lifted quadruple. As before, min-depth vertex masks correspond to genuine strict min-depth chambers by independent perturbation of the two tied signs. The replay checks 11384 vertices, 798408 signs, 376 essential labels, 1350 exact-minimum vertices, 277520 projected triples and 5306492 lifted quadruples across eight physical banks.
