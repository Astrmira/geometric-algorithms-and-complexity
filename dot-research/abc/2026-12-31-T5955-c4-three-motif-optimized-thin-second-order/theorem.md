# Exact optimized second-order thin-ellipse coefficient with three motif sites

Let δ₃(K) be the normalized density infimum for periodic stocks having exactly three distinct motif residues and meeting every translation and rotation of an ellipse of fixed area and aspect K. The preceding global strip theorem gives c₃=sqrt3/2−3/4 and triangular period as the unique limiting period shape, with the six Latin-gap motif descriptions equivalent up to label-cycle, translation and lattice reflection. A fixed limiting motif itself has second-order coefficient sqrt3 in δ/K.

**Theorem.** After optimizing the real stock with K, the exact second-order asymptotic is
        δ₃(K)/K = (sqrt3/2−3/4) + [7(3−sqrt3)/8] K^−2 + o(K^−2).       (1)
The improved coefficient is about 1.10945554 (rather than sqrt3). An actual matching family keeps the period exactly triangular. Put r=1/sqrt3, t=1−r, l₀=2r−1, and d=2sqrt3/3−1/2. For sufficiently large K use lattice-coordinate motif
              (0,0), (t+d/K², l₀−2d/K²), (r−d/K²,r−d/K²).
These are three genuine distinct points. The resulting actual covers can be made strict by any arbitrarily smaller-order addition to the optimal minor radius, then common scaling to the required area. No exact identity at finite K is asserted. The proof includes genuine split-row perturbations; it does not assume the old coincident projected rows remain coincident in arbitrary optimizing stocks.

## 1. A local six-dimensional real geometric chart

Use scale and orientation invariance to fix period area h₀=sqrt3/2. Let the base period basis v=(1,0), w=(1/2,sqrt3/2), and base motif in physical coordinates P₀=(0,0), P₁=t v+l₀ w, P₂=r(v+w). Put G₀=h₀ t=(sqrt3−1)/2. Near this stock, the period basis after a rotation is T times the base basis, with T symmetric positive definite and determinant one (polar decomposition). Write T=exp S where S is symmetric trace-free. Lift and label the motif near the base as T P_i+z_i, with z₀+z₁+z₂=0 by translation. The real chart is six-dimensional, using the two entries a,b of S=[[a,b],[b,−a]] and four components of z₀,z₁ (z₂=−z₀−z₁). The old six limiting Latin-gap arrangements are equivalent in this chart: cyclically renaming the starting label permutes the columns cyclically, and swapping x,y via reflection of the triangular basis changes the parity of that column assignment. They generate all six. Thus every convergent strip-minimizing sequence admits this chart after similarity and choice of phase origin.

For any primitive base unit tangent u with normal n, the deformed primitive unit normal is n_T perpendicular to T u, signed consistently. The exact normal identity
                    n_T·T p = det(T) (n·p)/|T u|
implies its first-order signed normal displacement at a base point on a maximum-strip boundary (relative to the transformed base gap midpoint reference) is
             r_{i,σ} = −σ G₀ (uᵀ S u)/2 + n·z_i,       σ=±1.         (2)
Here σ is the upper/lower boundary sign. Formula (2) also holds when two distinct actual sites share a boundary row before perturbation. The relative leading gap shift between two outer clusters is the upper-minus-lower row shift, with the innermost row selected if a shared row splits. The normalized strip square derivative is L times the actual gap shift, where
                    L=3G₀/(2h₀)=(3−sqrt3)/2.

There are six primary maximal gaps, two in each of directions u=v,w,w−v (length one), with one real phase on each boundary. Number them using the following (u; upper label,lower label) list:
  (v;2,1), (v;0,2), (w;2,0), (w;0,1), (w−v;1,0), (w−v;2,1).
Write their normalized first-order strip derivatives
             p_j = L [n·(z_upper−z_lower)−G₀ uᵀ S u].             (3)
All six gaps persist smoothly near the base stock. Let r₃=sqrt3. The linear map from (a,b,z₀x,z₀y,z₁x,z₁y) to p/L is invertible: its determinant is (243/16)(3−2r₃)≠0, by direct calculation. Hence p=(p₁,...,p₆) is an exact local linear coordinate on infinitesimal geometric deformations, not a freely assigned artificial gap vector.

There are also exactly three secondary maximal gaps in directions v+w, 2w−v, w−2v, each of primitive length sqrt3. Their boundary label groups (upper,lower) are respectively
                      ({1},{0,2}), ({0,1},{2}), ({0},{1,2}).
Let s_j denote the normalized mean gap derivative (average both heights on the doubled row), and Δ_j the normalized difference of the two projected site displacements on that doubled row, with the label order shown. In formulas, writing singleton label i, double labels k,l, and σ the singleton's sign,
 s_j=L[σ n·(z_i−(z_k+z_l)/2)−G₀ uᵀ S u],  Δ_j=L n·(z_k−z_l).
Direct substitution of (3) gives
 s = A p,   Δ=B p,
where
 A = [
  (−r₃/3, 1/3, 1/3, −r₃/3, −1/3−r₃/6, −1/3−r₃/6),
  (−1/3−r₃/6, −1/3−r₃/6, −r₃/3, 1/3, 1/3, −r₃/3),
  (1/3, −r₃/3, −1/3−r₃/6, −1/3−r₃/6, −r₃/3, 1/3)
 ],
 B = (r₃/9) [
  (−2, 2, −2, 2, 1, −1),
  (1, −1, −2, 2, −2, 2),
  (2, −2, −1, 1, 2, −2)
 ].
The following exact identities are the key:
 every column of A sums to −r₃/2;
 every row of B sums to zero;
 every column of |B| sums to 5r₃/9.
These matrices are independent of K. Their derivation is verified symbolically in the replay directly from true unit normals and deformations.

## 2. Strip stability even when a projected row splits

The limiting secondary gap in each of the three directions separates two real row clusters with one cluster containing two projections at the same normal height. In a nearby stock the innermost member of each cluster bounds the new open gap. Thus the derivative of this corresponding actual gap's normalized strip term is
                         s_j−|Δ_j|/2.                 (4)
This holds for either upper or lower splitting; it is simply min or max of two smooth real normal-height expressions. Its uniform first-order remainder is O(||(S,z)||²), since the smooth height functions have that remainder and min/max are Lipschitz. There are no additional rows approaching the gap except the two already coalesced sites, because the base projection is a finite union of evenly spaced rows.

For any real p with p_j≤P for every j, put E_j=P−p_j≥0 and E=sum E_j. The matrices above imply
   (1/3) sum_j s_j = −r₃ P + (r₃/6) E,
   (1/6) sum_j |Δ_j| ≤ (5r₃/54) E,
where the second follows from B1=0 and the column absolute sums. Therefore
              (1/3) sum_j [s_j−|Δ_j|/2]
                 ≥ −r₃ P + (2r₃/27) E.               (5)

In particular the maximum of the six forms p_j and three forms s_j−|Δ_j|/2 is positive in every nonzero deformation. Otherwise take P=0 in (5); all the secondary forms≤0 would imply E=0, hence p=0 and the true geometric deformation is zero by invertibility. By compactness of the unit sphere this maximum is bounded below by a positive constant times deformation norm. All the relevant actual strip terms have the stated uniform quadratic remainders, and the true G is at least each of their gaps. It follows that the exact strip coefficient has strict linear local growth from c₃:
                     c(P) ≥ c₃+κ ||(S,z)||             (6)
for sufficiently small physical deformation, with a fixed positive κ. This is stronger than uniqueness.

Any stock with c(P)→c₃ approaches this local chart after the elementary symmetries. Indeed under shortest-period normalization, c(P)≥h/12 bounds its reduced height; the finite motif torus and reduced period shapes are compact, and G is a continuous finite-direction maximum (uniform projection bound G≥h/3 makes only primitive lengths≤3 relevant). A coincident-motif limit has effectively at most two distinct residues and hence strip coefficient at least (3/2)c₂=1/4>c₃, by the previous exact c₂ theorem; the one-residue case is no smaller. Thus all limiting contours are the genuine triangular Latin-gap minimizers. Area normalization and rotation-dependent polar chart then converge as above. The quadratic upgrade upper and (6) show that any sequence within o(K^−2) of the actual finite-K infimum must satisfy
                          S,z=O(K^−2).
Consequently we may pass to convergent subsequences of the scaled tangent variables in Sections 1–2. The use of split rows here is necessary: merely differentiating one chosen maximum-gap branch would not prove (6).

## 3. True local finite-aspect lower, including split rows

Consider such a scaled subsequence K²(S,z)→(S*,z*) and use p,s,Δ for the resulting normalized derivatives. For a chosen base maximal strip direction, reference the current transformed base midpoint and current primitive tangent. Choose physical tangent phase x, scaled normal-center offset a_*=K²δ and scaled angle b_*=K²θ, all bounded. The actual boundary phase points have normal height σG₀/2+K^−2 r_{i,σ}+o(K^−2), with r given by (2) at the scaled deformation. For their tangential difference t_i from x, the true second-order power expansion is
    K² (actual power square−G₀²/4)
        = t_i²−σ G₀(a_*+b_* t_i)+ W_i+o(1),
            W_i=−G₀² uᵀ S* u/2 + σ G₀ n·z_i*.        (7)
Here power square means the required squared minor radius, i.e. N²+Tangent²/K². This follows by expanding the actual rotated normal and tangent components. The actual near-row tangential phases converge to their base values. All other rows remain uniformly separated from the two boundary clusters, and taking a bounded local query guarantees a boundary candidate with power G₀²/4+O(K^−2). The same quadratic coercivity argument as in the fixed-stock theorem shows all potential winners first have O(K) displacement, excluding non-boundary clusters by their fixed normal margin, and then bounded tangent displacement within the remaining clusters because the scaled power is bounded below by t²/4−C(1+|t|). Thus (7) legitimately passes through the actual site minimum, including every split-row phase. Nothing fictitious is inserted into the site set.

For either boundary row cluster replace the weights W_i by their minimum in that cluster. This only decreases the resulting local minimum, so gives a valid lower for the real local functional. Now choose x,b_* from the preceding exact base phase-gap corner theorem, and choose a_* to balance the two opposite row expressions after these two constant weight shifts. Since their slopes in a_* are ±G₀, this increases the optimized value by exactly the mean of these two chosen weights, compared with the base gap coefficient. For the primary two singleton rows this mean normalized by 3/h₀ is exactly p_j. For the secondary singleton/double row, this normalized shift is s_j−|Δ_j|/2: using the smaller of its two weights subtracts half their normalized difference in the final mean. Therefore the true global rescaled density correction has lower limit at least
            max { 3/4+p_j (six primary),
                  sqrt3+s_j−|Δ_j|/2 (three secondary) }.            (8)
We used the exact base phase coefficients from the fixed-stock theorem: each primary has Λ=sqrt3/8 giving normalized 3/4, and each secondary has Λ=1/2 giving normalized sqrt3. In each secondary, the double row's larger phase gap has physical length one, and its midpoint coincides with the singleton row gap midpoint, confirming Λ=(1+3)/8=1/2. All components here are actual boundary phases.

Let M be the maximum in (8), or any larger limiting correction. Take P=M−3/4, so all p_j≤P. Averaging the three lower secondary terms and using (5),
                  M ≥ sqrt3−sqrt3(M−3/4)+(2sqrt3/27)E.
Dropping E≥0 and solving gives
                  M ≥ (7sqrt3/4)/(1+sqrt3)=7(3−sqrt3)/8.           (9)
This yields the optimized lower limit along any actual near-infimum sequence, irrespective of whether double rows split. Moreover equality in (9) forces E=0, so all six p_j must equal P; invertibility makes the limiting deformation unique in the normalized chart.

## 4. Matching real shape-preserving deformation

Keep S=0 (the triangular period fixed) and take the following scaled physical motif displacements, which sum to zero:
              z₀*=d(1/2,h₀), z₁*=d(1/2,−h₀), z₂*=d(−1,0).
They are the cyclic 120-degree motif-symmetric motion. After translating the motif's first site to zero, they give the lattice-coordinate family stated in the theorem. In each primary direction both large gaps shift by h₀ d times K^−2; in each secondary direction its singleton/double gap shifts by −3d/2 times K^−2. The two phases in its doubled boundary cluster have identical projected displacement, so they remain on exactly one actual row, not merely to first order. By (3) and (4), all six p_j=3G₀ d/2, all three s_j=−9G₀ d/(4h₀), and Δ=0.

Choose d=(sqrt3−3/4)/(3/2)=2sqrt3/3−1/2, using 3G₀/2+9G₀/(4h₀)=3/2. Then the two kinds of coefficient in (8) agree at 7(3−sqrt3)/8.

For this explicit real family, all nine previously maximal gaps persist and the double boundary rows remain tied with two distinct tangential phases. Their other neighboring rows stay separated by a uniform positive normal margin. Thus the exact uniform localization proof from the optimized two-motif theorem applies verbatim to each corresponding current gap: any sequence of true maximizing angles/centers must converge to one of the nine limiting gap midlines, and the sign-directed actual row argument bounds its angle/normal offset from the current midpoint by O(K^−2). Coercivity and the separated other rows then reduce the scaled functional to the bounded actual boundary phases; these phase circles converge to the base phase circles. The exact local maximum in each current gap is consequently, in the scaled limit, its own normalized strip derivative plus its base corner coefficient. For the present family these are exactly the common value just calculated. This proves the matching true all-angle upper limit, not only a near-critical query lower. The K-dependent minor radius infimum can be exceeded by any o(K^−2) minor-square increment to obtain strict-open queries without changing the coefficient. Together with (9) this proves (1).

The unique limiting scaled deformation within the chart follows from equality E=0 and the invertible six-variable matrix; the explicit symmetric vector attains it. This second-order result is for exactly three motif sites. No claim is made about other motif counts or finite K exact minimizers.

## 5. Exact controls

The replay derives A,B and invertibility by SymPy in Q(sqrt3) using literal primary and secondary unit normals, confirms all column/row identities and symmetric matching deformation, and reconstructs every actual base maximum strip and its boundary phases. It tests the explicit near-optimal motif family at several finite K by constructing actual physical queries from each of the nine current gap phase-corner optimizers, computing the true minimum over all supplied sites through exact row minimization and continuous lower bounds to exclude farther rows. In separate nonsymmetric actual deformations the two-phase projected rows really split; queries are formed from base gap/phase parameters using the actual minimum weight of the split phases as in Section 3, and original physical minima are again evaluated exactly. These tests do not replace the analytic upper/lower proof.
