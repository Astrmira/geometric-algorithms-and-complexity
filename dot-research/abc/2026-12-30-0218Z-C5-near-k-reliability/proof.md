# Exact near-ball trace identity via pair reliability and spherical depth

This package gives an exact formula for ordinary k-point ball traces of an affine/sphere-general-position stock in R³, reducing them to the reliability polynomials of actual physical owner pairs. It extends the previously used k=3 strong-pair identity to every k and explicitly separates near/far/projective counts. It also proves a positive O(r²) bound for each pair's cumulative depth characteristic. The sharp unrestricted leading coefficients for general k are not claimed.

## 1. Spherical owner-pair arrangement and near half-domain

Use homogeneous physical rows V_i=(1,x_i,y_i,z_i,||P_i||²) in R⁵ and fixed North row N=(0,0,0,0,1). All finite sets of at most five rows and those with North are independent in GP. A nonzero functional with positive coefficient on N is an actual Euclidean near-sphere power after positive normalization; negative labels are inside its ball, and zero labels are contact points. Its radius is automatically positive when at least two distinct contact points or one strictly included point exists. The N=0 directions represent affine halfspaces.

For an unordered pair p,q consider the unit S² in their three-dimensional annihilating functional space. Each other finite label gives an oriented great circle; depth is the number of strictly negative labels, and zero boundary labels do not count negative. Write U_j for the closed depth≤j sublevel; U^+_j=U_j∩{N≥0}, U^-_j=U_j∩{N≤0}, and U^0_j=U_j∩{N=0}. Define
 Φ_r^* = Σ_{j=0}^r χ(U^*_j)
for each domain, with Φ_r=0 at negative r. The full sphere symbol has no superscript. All arrangements are simple by GP (no three comparison circles share a point; with the equator no two comparison circles meet on it).

## 2. Exact reliability generating function and nonnegative cumulative Euler

Independently retain every OTHER label with probability p=1−z (the two owners retained). The probability that a given cell of the full arrangement belongs to the sampled all-nonnegative region is exactly z^d when its depth is d: all its negative labels must be absent and zero/positive labels have no effect. Using Euler characteristic as the alternating number of cells of a finite closed spherical cell complex, and linearity of expectation, gives

  E[χ(U_0(sample))] = Σ_{cells c} (−1)^dim(c) z^depth(c).

This applies equally on the fixed near hemisphere, far hemisphere, equator, or full sphere, taking the restricted finite arrangement. Two cumulative summations in depth therefore give the exact formal power series identity

  Σ_{r≥0} Φ_r z^r = E[χ(U_0(sample))]/(1−z)^2,

and its analogous domain versions. This identity needs no Gauss–Bonnet argument.

For the near hemisphere, a nonempty weak all-good region has a strict positive-sphere-coefficient and strict outsider-comparison point: at an interior function at most two comparison normals vanish, independent, so perturb to make both positive; at the equator at most one comparison vanishes (affine GP prohibits two), and its normal is independent of the equator form, so perturb to make both positive. This yields a literal strict empty-contact sphere through the owners, equivalent to a true strict pair by the nested-ball argument of earlier packages. The nonempty near region is a spherical geodesically convex closed disk, hence χ=1 (including the empty comparison sample, which is the whole hemisphere). Otherwise χ=0. Thus for the near domain, the numerator is exactly the conditional probability that the owner pair is strict on the sampled stock. For the full S², the numerator is the probability of strict projective pair exposure plus the probability z^m of zero sampled comparisons, because with none the all-good set is S² of χ=2; in any other nonempty case it is a contractible hemispherical convex region. Here m=n−2.

The coefficients Φ_r and Φ^+_r are NONNEGATIVE. For clarity, this is an elementary application of spherical Gauss–Bonnet. Each depth sublevel of a simple 2D great-circle arrangement is a compact surface with piecewise geodesic boundary (possibly empty or entire sphere). At an interior crossing of two comparison circles, let d be the depth from all other comparisons. The local four sectors have depths d,d+1,d+1,d+2. The crossing contributes a positive exterior angle α (convex good-good wedge) to the Gauss–Bonnet boundary of U_d and the opposite angle −α (all but bad-bad wedge) to the boundary of U_{d+1}. At other levels it is absent or interior. Thus in the cumulative sum of χ the interior corner contributions cancel except positive angles of vertices of exact depth r. In the near domain at a cross of one comparison circle with the fixed geodesic equator, the convex angle contribution at depth d vanishes at d+1 when the whole hemisphere local neighborhood is allowed (no negative partner). Its cumulative contribution is nonnegative as well. All area terms are nonnegative and geodesic edge curvature is zero. This proves Φ_r≥0, Φ_r^+≥0, including whole-sphere cases.

Using the generating identity and nonnegative coefficients, for r≥1 set z=r/(r+2) to obtain

  Φ_r^+ ≤ e² ((r+2)/2)^2,     Φ_r ≤ 2e² ((r+2)/2)^2,

and the trivial r=0 bounds. In particular the cumulative depth characteristic has an O(r²) per-pair upper bound independent of n; no assumption about the number of components of its sublevels is needed.

## 3. Minimal physical blocker unions formula

Let M_r(p,q) be the inclusion-minimal deletion sets of sizes≤r for which the owner pair becomes a true strict pair. Its upward-closed feasibility event is the union over these minimal deletion sets being fully omitted (larger minimal sets do not affect the Taylor coefficients through r). By inclusion-exclusion the reliability numerator at low coefficients is a signed sum of z^{|∪J|}, over nonempty subfamilies J of M_r. Thus

  **Φ_r^+(p,q) = Σ_{∅≠J⊆M_r} (−1)^{|J|+1} (r+1−|∪J|)_+.**          (1)

All objects here are ordinary physical ball deletion conditions. This formula permits exact calculation directly from finite minimal blocker inventories without constructing spherical boundaries. When the pair is true, M_r={empty set} gives Φ_r^+=r+1. With no relevant minimal sets it gives zero. With one or two minimal sets it is always ≤r+1: for two D,E the value equals the sum of their two truncated terms minus the union term. If the union term is positive the value (both terms positive) is r+1−|D∩E|, otherwise either one term occurs or the sum is ≤r+1 because r+1≤|D∪E|≤|D|+|E|. In particular the previously constructed four-binary-branch gap at r=2 has Φ_2^+=4 and is a genuine positive excess. The shallow-three-way/sunflower rarity result controls certain, not all, sources of such excess.

## 4. Exactly recover near k-trace counts from the projective cell formula

We use the precise projective chamber formula of Biswas, Cultrera di Montesano, Edelsbrunner, Saghafian, "Counting Cells of Order-k Voronoi Tessellations in R³ with Morse Theory", SoCG 2021, Theorem 3.5 and Section 4.2, DOI: 10.4230/LIPIcs.SoCG.2021.16. In their double-cover / projective convention (near/far belts joined at infinity), the depth-j spherical chamber count of an n-point GP stock is

  r_j = Σ_{unordered finite pairs} Φ_{j−2} − binom(j,2)n + n,
  1≤j≤n−1.                                                     (2)

In their notation J,M,N, the sum over pairs is N_{j−1}, since Φ uses depth indexed from zero. We explicitly track the boundary correction needed for ordinary near balls; r_j is NOT the ordinary b_j in general.

Let b_j^+,b_j^- be the counts of whole sign chambers intersecting the open positive and negative North hemispheres, and h_j the number realizing that sign set on the equator with strict finite label signs (actual affine halfspace traces). The chambers are sign-pattern cones. If a chamber has points in both open hemispheres their convex combination hits the equator with all finite strict signs; conversely a strict equator point can perturb into both sides. Thus r_j=b_j^++b_j^-−h_j. Add the North hyperplane as an (n+1)-st label, writing the new total projective count as r'_j. Each near chamber section keeps depth j while a far section adds one negative, so r'_j=b_j^++b_{j−1}^-. Here b_j^+=b_j is the ordinary near-ball exact-j count for j≥1 (also b0=1). It follows that

  b_j−b_{j−1}=r'_j−r_{j−1}−h_{j−1}.                            (3)

Formula (2) applies to the stock enlarged by North. To check this, normalize the lift rows by their positive coordinates 1+||x||² and use (2x,||x||²−1) as the corresponding S³ coordinates; North is the north pole of that sphere. Choose a different generic stereographic pole (not a labeled point nor lying in the finitely many projective hyperplanes spanned by four rows), so all n+1 points become finite Euclidean GP points in a new stereographic chart. The linear rotation/homogeneous positive scalings preserve the projective arrangement sign combinatorics. Thus the quoted formula has its exact required hypotheses.

For each old pair, its new spherical sublevel when North is counted as a comparison splits into U^+_r union U^-_{r−1}, with intersection U^0_{r−1}. Therefore new Φ'_r equals Φ^+_r+Φ^-_{r−1}−Φ^0_{r−1}. Subtract old Φ_{r−1}=Φ^+_{r−1}+Φ^-_{r−1}−Φ^0_{r−1}, leaving χ(U^+_r).

For the new n pairs involving North, put Ψ_r=Σ_p Φ_r(p,N) in their full S² restrictions. These are exactly the 3D affine-halfspace oriented line-through-p normal arrangements (comparisons formed by P_i−p). For j≥2, substitution of (2) into (3) now gives

  b_j−b_{j−1}
     = Σ_{old pairs} χ(U^+_{j−2})
       + Ψ_{j−2} − (j−1)n − binom(j,2)+1 − h_{j−1}.

Summing from j=2 to k and using b1=n gives

  b_k=Σ_{pairs} Φ^+_{k−2}
       +n+Σ_{j=2}^k [Ψ_{j−2}−(j−1)n−binom(j,2)+1−h_{j−1}].     (4)

This expression itself is exact with no asymptotic estimate or unexplained near/far equivalence.

## 5. Eliminate the halfspace counts and obtain a clean exact formula

The following calculation uses ordinary point-hull sampling, with all boundary cases stated. Use the full S³ arrangement on normals (1,P_i) whose top-dimensional chambers of depth j count h_j (actual strict halfspace sign sets). Denote its depth-j vertex, edge, polygon, chamber counts V_j,E_j,F_j,h_j. Write V(z),H(z) for their generating polynomials. For the full S³ depth characteristic e_j=χ(U_j)−χ(U_{j−1}), have e_0=1,e_n=−1, others zero: the common all-positive direction retracts every depth≤j<n sublevel along shortest rays, while U_n=S³ has Euler zero (not two). Thus e(z)=1−z^n.

Let e^{(2)}_j be the alternating sum of exactly-depth-j cells over all S² restrictions to one comparison sphere. Each cell of dimension d belongs to 3−d such restrictions; hence e^{(2)}_j=3V_j−2E_j+F_j. Each S³ vertex of depth j has 3 incident edges retaining depth j and 3 increasing depth to j+1; counting edge endpoints gives 2E_j=3(V_j+V_{j−1}). Full Euler gives e_j=V_j−E_j+F_j−h_j. Eliminating E_j,F_j yields

  H(z)=(-1+3z)V(z)/2+ e^{(2)}(z) − (1−z^n).                    (5)

Let h(S) be vertex count of the ordinary 3D convex hull of a Bernoulli-p sample. The expected oriented plane-through-three empty side count is p³ V(z): every actual oriented plane contact of depth d survives as an empty side iff its contacts retained and d wrong-side labels absent. For sample sizes≥4, simplicial hull triangle count=2h(S)−4. For size3 count its unique plane in BOTH directions (two, agreeing with 2h−4); for size2 count zero (also agrees). For singleton and empty sample add +2 and +4 respectively to cancel the negative formula. Thus

 p³ V(z)=2 E[h(S)]−4+2np z^{n−1}+4z^n.

For a given label p, its S² comparison arrangement has all-good region of Euler 1 if and only if it is extreme in the retained physical substock, with other labels independently sampled (positive strict support). When no other label retained, that all-good region is S² with Euler2 instead of1. Weak-only support at a GP vertex cannot create an additional case. Summing the reliability identity over p therefore gives, with Ψ(z)=Σ Ψ_r z^r,

 Ψ(z)=E[h(S)]/p³+n z^{n−1}/p²,   e^{(2)}(z)=p² Ψ(z).

Here p=1−z in generating expressions (not the owner label). Substitute in (5). At degrees 1≤j≤n−2 all small-sample tail corrections beginning at degree n−1 vanish, giving

 H(z)=(z+z²) Ψ(z)+(2−6z)/(1−z)^3−1    modulo terms of degree≥n−1.

The elementary coefficient of (2−6z)/(1−z)^3 at j≥1 is 2−2j². Hence

  h_j=Ψ_{j−1}+Ψ_{j−2}+2−2j²,    1≤j≤n−2.                       (6)

Using (6) in (4) and summing the elementary quadratic/linear terms gives the promised exact near formula:

  **b_k(P)= Σ_{p<q} Φ^+_{k−2}(p,q)
             − Σ_{r=0}^{k−3} Ψ_r
             − [binom(k,2)−1](n−k+1),**
       n≥5, 2≤k≤n−1.                                        (7)

An empty second sum is zero. All Φ^+ and Ψ are nonnegative by the earlier Gauss–Bonnet observation. Thus b_k≤Σ Φ^+_{k−2} without any additive positive error. For k=2 this states simply b2 equals actual pair count. For k=3, a present pair contributes Φ1=2, a missing pair contributes its number of single-label unlockers u (zero to three), and Ψ0=h is ordinary hull vertex count. Equation (7) then reduces exactly to the established b3=(n−2)^2+n−h+s−m1−2m0. This agrees in both sign and constant with the previous C5 analysis.

The uniform O(r²) per-pair estimate from Section 2 also yields an explicit general bound b_k≤(e² k²/4) binom(n,2) for k≥3; this is not asserted to improve all previous fixed-threshold bounds. More importantly (7) and (1) exactly separate the true finite ball-pair blocker contribution from every correction. The correction is O(k³ n) for fixed k, since Ψ_r≤2e²((r+2)/2)^2 n. Same-group/cross-group exceptional pairs that are O_r(n) therefore make only linear-order positive contributions at fixed threshold, but the residual global combinatorial topology is still needed.

## 6. Independent exact physical and spherical replay

Five actual rational/integer GP stocks: H16 joint-neutral representative, two all-subset-apex plane/sphere controls, and two distinct two-plane controls. All physical finite pair/triple/four/five ball trace catalogs are reconstructed by literal four-contact sphere powers (and independently adding all equator chamber sign choices gives no extra near traces). Strict halfspace traces are enumerated by actual oriented affine planes through triples with all boundary subset choices. Both projective orientations are enumerated independently.

For every owner pair, the actual bisector S² arrangement is enumerated exactly from integer homogeneous comparison normals: every vertex is the cross product of two defining normals (both orientations), and its incident edge and chamber sign patterns are generated by independently resolving its two zero signs. These are unique spherical convex sign cells. Adding the equator normal and filtering its nonnegative side gives the near cell complex. Euler characteristics of every depth sublevel through 3 are counted directly by dimension-alternating cell signs. The near result agrees for every pair with the distinct minimal deletion-set reliability formula (1). For all North-owner pairs, vertex exposure after deletion is independently tested via the actual positive four-normal circuits (Helly/Gordan), then the minimal deletion reliability agrees with the literal S² cell Euler count.

The replay checks the quoted full projective formula (2), the near difference (4), the exact halfspace formula (6), and clean near formula (7) at k=2,3,4,5 separately in all five stocks. It reports the near cumulative sums and correction, actual ordinary vs projective counts (often substantially different), and maximum individual near contribution. There is no floating point, and no external untested proof is inferred from numerical equality. The projective counting theorem is a previously published SoCG result; the new formula is an explicit near-domain specialization using it and exact reliability. The present literature check did not independently establish that no equivalent specialization exists elsewhere, so novelty is in this proved usable transfer for the current C5 program, not a claim of priority over all combinatorial depth formula literature.

No external packing hypothesis (P) is used. Finite H16 and sharp general fixed-k ball-trace upper coefficients are not settled by this identity.

Replay aggregate: {"stocks":5,"n":73,"checks":70135,"pairChecks":500,"planeChecks":70135,"eulerSigns":1032330,"bothMono":402}
