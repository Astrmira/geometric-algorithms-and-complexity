# C1/C2: curvature of the allowed ball-center surface and a fixed-radius singularity on the sphere

Ordinary three-dimensional Euclidean balls, selectable actual data labels. This restricts **query centers**, not sample supporting surfaces. Main A0951/A0952/A0976 concern nonumbilic *sample* surfaces; our sphere-center result works at umbilic points. The sharp pointwise/critical-window combinatorics and digit table are existing inputs, not a solution of C1's common whole polynomial window or C2's logarithmic bits.

Define H_{Σ,U,J}(N,k) as the largest over N distinct samples of the minimum size of a subset hitting each genuine open ball with center in Σ∩U, radius in J, containing at least k labels. Put R=N/k. We also explicitly restrict the sample cylinder where indicated.

## 1. The theorem

(i) Suppose Σ contains a local embedded C² surface through o at which the second fundamental form is nonzero. Fix any neighborhood U of o, any r₀>0 and η>0. There is a circular cylinder of radius r₀ fixed by a tangent direction at o and a point p₀ on it such that, even with all data restricted to ANY open neighborhood of p₀ on that cylinder,
\[
 H_{\Sigma,U,(r_0-\eta,r_0+\eta)\cap(0,\infty)}(N,k)
 = (1+o(1))N(1-e^{-\ln R/k})\quad(R\to\infty).
\]
The existing compact critical window simultaneous leading profile (k/ln R within a fixed positive compact interval) holds as well. Every witness can contain o strictly. All claims permit arbitrarily high precision. In fact every finite one-table digit-switch bank of the source type, including finitely many disjoint group copies, has an exact physical implementation under these restrictions with strictly correct trace signs.

(ii) For centers in an affine plane, unrestricted radii and samples give O(N/k), with a matching lower if allowed centers include an open plane disk, even with any prescribed positive singleton radius. Hence among connected embedded C² two-dimensional surfaces there is a sharp planar/curved dichotomy when radius may vary in any positive-width band around a fixed positive r₀: a surface with zero second fundamental form everywhere lies in a plane.

(iii) For centers on a sphere S_ρ(O), ρ>0, and **any single fixed radius r>0**, the worst case is Θ(N/k) with absolute constants, independent of stock, ρ, r (upper also for arbitrary subsets of centers, lower for any open spherical patch). In contrast, for every η>0 even with centers in an arbitrarily small open neighborhood of any o on S_ρ(O) and radii in (max(0,ρ−η),ρ), the full sharp profile in (i) holds. All witness radii can be strictly below ρ. This does not assert that a palette with a fixed finite number greater than one suffices.

## 2. The true curved center construction

Choose Euclidean coordinates so o=0, tangent plane x,z, a unit x tangent with nonzero normal curvature, and signed y normal giving positive curvature. Write the local surface as
\[
 c=(A,f(A,B),B),\quad f(0,0)=0,\ Df(0,0)=0,\ f_{AA}(0,0)=\kappa>0.
\]
For each |θ|≤θ₀<π/4 solve
\[
 B=f(A,B)\tan\theta.                                           \tag{1}
\]
The derivative of the difference in B at A=B=0 equals one uniformly. Choose a rectangle where |f_B|tan θ₀<1/2. Local implicit solutions at (0,θ) join by uniqueness and compactness of the closed angle interval gives a common A-window. Implicit differentiation gives B(0,θ)=B_A(0,θ)=0 and Taylor uniformly gives B=O(A²). Substitution in the second order Taylor expansion gives f(A,B)=(κ/2)A²+o(A²) uniformly. Therefore for all sufficiently small A>0,
\[
 c=(A,\lambda\cos\theta,\lambda\sin\theta),\quad
 \lambda=f(A,B)/\cos\theta,\quad K_1 A^2\le\lambda\le K_2 A^2       \tag{2}
\]
for fixed positive constants K₁,K₂. All centers are genuine points of Σ, arbitrarily near 0.

Put sample points on the fixed cylinder about x axis, near p₀=(0,r₀,0):
\[
 P(w,\phi)=(w,r_0\cos\phi,r_0\sin\phi).
\]
Define the actual query radius by
\[
 r_c^2=r_0^2+|c|^2-2r_0\lambda.                                \tag{3}
\]
This is positive for small A and tends uniformly to r₀². Also r_c²−|c|²=r₀²−2r₀λ>0, so all balls contain o strictly. Their exact physical power is
\[
 |P(w,\phi)-c|^2-r_c^2=w^2-2Aw+2r_0\lambda(1-\cos(\phi-\theta)). \tag{4}
\]
On dividing by A² and writing x=w/A, membership is
\[
 2r_0\lambda A^{-2}(1-\cos(\phi-\theta))<2x-x^2.                  \tag{5}
\]
The left side is between fixed positive multiples of (φ−θ)² for a small fixed angle interval, and between fixed positive multiples of (y−s)² if φ=2 arctan y, θ=2 arctan s with small y,s. Constants depend on the chosen local geometry but not the digits, query or point.

## 3. Exact implementation of every finite switch bank

Existing source: Astrmira/geometric-algorithms-and-complexity, main, paper/geometric-transversals/chapters/09-switch.tex, blob SHA-256 6b5143af1412010877521784576a58dde241bfbf9a053da88ee3ffa36a52b57f, thm:profile, lem:switch, sec:intervalgeom, sec:switch-groups, and leading term proof. The combinatorial bank and dense/sparse estimates are existing. The new statement is exact implementation with physical centers on the prescribed curved surface. Main notes 49,51,84,91,93 already handle congruent/tangent-line/finite-cylinder constructions, which are not claimed new.

Use the source notation: finite digits h, radices m_i≥2, start a, output t, output address v(h) under the prescribed sequence of identity or suffix moves. Put
\[
 A_z=3^z,\ B_1=1,\ B_{i+1}=16 A_{m_i-1}B_i,\quad
 H_h=1+\sum_i A_{h_i}B_i,\quad
 w_h=q C^{-4H_h},\ T(v)=\sum_i C^{-3A_{v_i}B_i}.
\]
Here C≥128 is a large base, taking account of the constants in (5) and any group offsets below; q>0 is a common small horizontal scale. For query a set A=w_a/8, thus x=8C^{-4(H_h-H_a)} exactly. The stock is finite; make all A lie in the window (2) and w_h as small as desired by choosing q sufficiently small, leaving the ratios unchanged.

For a single group put φ=2 arctan T(v(h)), θ=2 arctan T(t). For any fixed finite number of group copies choose distinct small positive offsets b_j and put y=b_j+T(v(h)), s=b_selected+T(t) in the arctangent angle formulas. Choose offsets inside any arbitrarily small desired angular neighborhood. For finitely many offsets there is strictly positive mutual separation; choose C sufficiently large after them. The same C,q work for all points and queries in the finite bank.

Lexicographic input order uses the highest differing digit. If h≤a, then H_h≤H_a and x≥8>2; (5) is strictly false. Otherwise let i be the highest differing input digit, z=h_i>a_i, Δ=H_h-H_a. The leading difference is (A_z−A_{a_i})B_i between (2/3)A_zB_i and A_zB_i; lower digits contribute absolute value at most Σ_{ℓ<i} A_{m_ℓ−1}B_ℓ < B_i/15, because the sequence B grows by factors at least 16. Since A_z≥3, it follows
\[
 0.6 A_zB_i<\Delta<1.1 A_zB_i .
\]
Thus Δ≥1, 0<x<1, and the right side of (5) is between x and 2x, hence between 8C^{-4Δ} and 16C^{-4Δ}.

In the selected group if v(h)=t, the left side is zero, hence strict inclusion for h>a. Otherwise let j be the earliest differing output digit and E=A_min(v_j(h),t_j)B_j. The first different term of T gives the magnitude C^{-3E} up to constant factors, since the other term at that digit is exponentially smaller and all later digits start at exponent at least 3·16 A_{m_j−1}B_j. A geometric series bounds the tail, giving for C≥128 the absolute T difference between (1/2)C^{-3E} and 2C^{-3E}. The left side of (5) is thus between constant positive multiples of C^{-6E}. For sufficiently large C the comparison is exactly 3E>2Δ: equality is impossible since
- j<i gives 3E≤3B_i/16<2Δ;
- j>i gives 3E≥48A_zB_i>2Δ;
- j=i and min(v_i(h),t_i)≥z gives 3E≥3A_zB_i>2Δ;
- j=i and min(v_i(h),t_i)<z gives 3E≤A_zB_i<2Δ.

The nonzero integer gap in 3E−2Δ absorbs all fixed comparison constants. This reproduces precisely the source switch rule: highest differing input digit z>a_i, equal earlier output prefix, and either v_i(h)=t_i or min(v_i(h),t_i)≥z. All signs are strict. For a different group, the angle difference is bounded below positively by the offset separation (take C large after choosing offsets); for h>a the right side is at most 16C^{-4}, the left strictly bounded below from (2). For h≤a the right side is negative. Thus every different-group label is strictly excluded as required.

All sample points are distinct: within a group the w_h differ by distinct input codes, across groups the angle intervals are disjoint. Multiple groups with a leading radix identity digit can equivalently use the original equal query input/output for that radix. The existing b=1 leading-profile proof selects only one group, so no b>1 simultaneous group selection is claimed here.

All finite signs are strict; any label can be replaced by a finite number of distinct actual cylinder points in an arbitrarily small neighborhood while preserving each witness trace with multiplicity. Filler labels outside every witness can be taken on the same requested cylinder patch with w<0 sufficiently small in norm: the first two terms in (4) sum to a strictly positive quantity, the angular term is nonnegative. This handles exact N and the replication/filler steps.

## 4. Transferring the existing profile

For b=1,D=4 the cited thm:profile derives the pointwise lower in regime k/ln R→∞ from dense switch tables with copies and strict local replication/filler. The regime k/ln R in any fixed positive compact interval uses retained sparse tables, finitely many chosen tangent parameters and group copies, querying one group at a time. The group count, angles and base may depend on the finite stock size, allowed here. The regime k/ln R→0, R→∞ follows by monotonicity from arbitrarily small fixed positive critical ratios. Each finite witness bank in those arguments was just implemented exactly; combinatorial bounds, rounding slack, compact critical mesh and diagonal accuracy choice transfer verbatim to the same cylinder and arbitrarily narrow center/radius neighborhoods. Unrestricted ordinary R³ ball upper from the same cited theorem applies unchanged, since restrictions only reduce H. Thus (i) including simultaneous compact critical window follows. No new coordinate bit bound, polynomial-width common sample, or fixed-law result is inferred.

## 5. Plane center reduction and sphere center singleton reduction

For plane centers c=(u,0,v), use the labeled 3D feature \(\psi(p)=(p_x,p_z,|p|²)\). The test is
\[
 \psi_3-2u\psi_1-2v\psi_2<r^2-u^2-v^2.
\]
Hence ordinary 3D halfspace epsilon nets give O(N/k). We use the standard weighted or label-multiplicity form, which also follows by generic distinct perturbation preserving a representative of each finite strict halfspace trace. Reference J. Matoušek, R. Seidel, E. Welzl, How to net a lot with little: Small epsilon-nets for disks and halfspaces, SoCG 1990 pp.16–22, corrected version listed at https://kam.mff.cuni.cz/~matousek/oldpaps.html.

For a matching lower when allowed plane centers contain an open disk, choose M=floor(N/k) distinct centers on a short segment in that disk, minimum spacing d>0. Given r₀>0 choose 0<ε<min(d/3,r₀); seeds directly normal above each center at depth sqrt(r₀²−ε²) lie strictly inside their own radius-r₀ ball and outside all others. Replace each seed by k distinct nearby points and fill outside all finitely many balls. The M disjoint k-traces force τ≥M. A connected C² surface with identically zero second fundamental form has locally constant unit normal by the Weingarten equation, hence locally constant direction tangent plane, globally constant by connectedness. Its orthogonal offset is locally constant and hence globally constant too; it lies in one affine plane. Otherwise (i) applies at a point with nonzero second fundamental form. This proves (ii).

Now translate the center O of the sphere S_ρ(O) to zero. For every |c|=ρ and fixed radius r, put D_p=|p|²+ρ²−r², so the exact test is 2c·p>D_p. Partition the **data labels** by D_p positive, zero, negative. On the first/third class use ψ(p)=p/|D_p|, on the zero class use ψ(p)=p. Tests respectively are 2c·ψ>1, 2c·ψ>0, 2c·ψ>−1. All are halfspaces in 3D feature space. A k-heavy ball has some class contributing at least ceil(k/3) labels. Take linear halfspace nets on each class at this absolute threshold, omit classes too small, and unite, total O(N/k) with absolute constant. Coincident features, zero denominator class, and r=ρ cause no exception. For a fixed r it is legitimate to classify the stock before querying any center.

For matching lower choose M=floor(N/k) centers c_i=ρu_i on any allowed open sphere patch, |u_i|=1 and all u_i distinct. At ε=0 a seed p_i=(ρ+r)u_i lies at distance r from c_i; for j≠i the squared distance is r²+2ρ(ρ+r)(1−u_i·u_j)>r². Replace p_i by (ρ+r−ε)u_i for small 0<ε<r. All own distances become strictly below r, cross distances remain above r by finite strict continuity. Replicate seeds and fill outside as above. The forced M disjoint traces give M≥N/(2k). Hence the matching lower is universal in the radii, without bounds on precision. Upper for closed balls likewise uses weak halfspace tests or strict threshold perturbation on finite traces; lower witnesses are already strict.

## 6. One-sided sharp band on same center sphere

In the local coordinates of §2 at any o on S_ρ(O), O=(0,ρ,0), so every true center satisfies |c|²=2ρc_y=2ρλcosθ. Set r₀=ρ in (3):
\[
 r_c^2=\rho^2-2\rho\lambda(1-\cos\theta).
\]
Use strictly positive, arbitrarily small query angles (all offsets positive). All constructed radii are then strictly below ρ, but tend uniformly to ρ as A→0. Make all lie in (max(0,ρ−η),ρ). Equations (4)–(5), exact bank implementation and transfer of the existing profile are unchanged. This proves (iii): a real asymptotic worst-case transition between one radius and every arbitrarily narrow nonzero one-sided band on a fixed sphere of centers.

## 7. Scope

Center curvature, not a sample nonumbilicity hypothesis, is sufficient to recover the complete pointwise logarithmic profile, with strictly constrained true centers, actual cylindrical sample stock, and arbitrarily narrow radius band. Spherical-center singleton/band differs from previous sample cylinder IID phase transition. Native controls below use exact rational genuine centers on a sphere and two paraboloids, strict real powers, finite switch banks/group exclusions, and the three fixed-radius feature-sign classes. They are independent arithmetic checks, not proof of the cited probabilistic combinatorics. C1 full same-sample polynomial window, C2 O(log N) bits, and any fixed-law extension remain open.
