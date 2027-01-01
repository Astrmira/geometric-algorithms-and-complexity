# Associative rank-one projector supports: an exact multi-order ordinary-ball density phase

## Theorem and scope
Let A be the real numbers, complex numbers, or quaternions, with real dimension a=1,2,4 respectively. Fix m≥3, put ℓ=m−1,
  d=m−2+a m(m−1)/2,    k=a(m−1).
There is one fixed connected, real-analytic, embedded k-manifold S⊂R^d, neither contained in a sphere nor in a plane, with the following properties.

(i) For each finite generic stock on S, every subset of at most m−1 labels is the strict intersection with an actual bounded ordinary Euclidean ball. This makes all r-trace densities, 1≤r≤m−1, exactly one. Generic stocks can be sampled with an absolutely continuous limiting measure and can be both affine- and sphere-general-position.

(ii) Conversely, any sequence of distinct ambient stocks whose empirical measures converge weakly to a probability ν absolutely continuous on S has o(n^r) distinct exact r-traces for each fixed r≥m. The finite stocks in this implication need not be contained in S. This is a macroscopic sparsity theorem, not a finite prohibition of all m-traces.

(iii) The projective complex Zariski closure of the homogeneous norm lift of S is, for A=R/C/H respectively, the quadratic Veronese P^{m−1}, the Segre P^{m−1}×P^{m−1}, or the Plücker Grassmannian G(2,2m) (two-dimensional vector subspaces). At m=3 these provide actual real ordinary-ball density-one witnesses at the first three equality dimensions (k,d)=(2,4),(4,7),(8,13) of the conditional Hartshorne–Zak bound. This packet does not claim a physical octonionic construction or imply the original free three-dimensional H(16,3).

## 1. Fixed real chart, metric and homogeneous lift
Use a right A-vector space A^m with inner product u* w and the Euclidean real norm ||u||²=u*u. Matrices use transpose plus conjugation *. The real trace of a quaternionic product is cyclic, since Re(ab)=Re(ba) and A is associative. Write u=(v,z), v∈A^ℓ, z∈A, D=||v||². Use the affine projective chart u_1=1, so D≥1. Define
  X(u)=(T,B)=(vv*/D−I_ℓ/ℓ, v bar(z)/D).
Here T lies in traceless Herm_A(ℓ), and B∈A^ℓ. Give their real product space the positive-definite inner product
  <(T,B),(T',B')> = ReTr(T T')+2 Re(B*B').
The dimension is ℓ+aℓ(ℓ−1)/2−1+aℓ=d. Choose any fixed linear Euclidean isometry into R^d. Its metric is explicit; a rational tensor witness is an exact ordinary Euclidean sphere (squared-distance values rational), even if standard orthonormal coordinates use fixed square roots. In the case ℓ=2, simply take coordinates T_11, all components of T_12, all components of B; the tensor metric is exactly twice their standard Euclidean metric, so the physical coordinates and centers are rational without square roots, with squared radii divided by two.

The chart is real-analytically invertible on its image: T_11+1/ℓ=1/D gives D, T_i1= v_i/D for i>1 gives v_i, and B_1=bar(z)/D gives z. Hence it is an embedded connected real-analytic k-fold. The norm identity is
  ||X||² = c_0+2|z|²/D,   c_0=1−1/ℓ.
Indeed vv*/D is a rank-one Hermitian idempotent of trace one, and ||B||²=|z|²/D. Thus the homogeneous lift multiplied by D,
  D(1,T,B,||X||²),
is an invertible real linear coordinate change of the entries of uu*: recover top block vv*=DT+D I/ℓ, off-block v bar(z)=DB, last entry |z|²=(D||X||²−c_0D)/2. Conversely D is the trace of the top block.

The linear span of uu* for u_1=1 is all of Herm_A(m). If a real linear functional vanishes there, by homogeneity and right-normalizing any u with u_1≠0 it vanishes for all such u, then by density all u. Using u=e_i and u=e_i+e_j q isolates arbitrary Hermitian entries, so the functional is zero. The homogeneous lift is therefore nondegenerate, and no sphere or plane contains S.

## 2. Exact strict ordinary balls
For a generic stock in this chart, any at most m vectors u_i are right-linearly independent, and any at most m−1 vectors together with e_m are right-linearly independent. These conditions follow by excluding finitely many proper real-algebraic loci (right linear independence is ordinary full real rank of the real representation). They are genuinely nonempty: u=e_1 and e_1+e_j form bases, also one can choose m−1 with e_m independent. The conditions are dense open and almost sure for any continuous positive-density chart sampling. The same nondegeneracy of the lifted analytic chart ensures that all affine and lifted full-size determinants are generically nonzero in their respective finite products; smaller independent sets follow by extension. Rationals are dense, so rational chart stocks can be chosen in arbitrarily prescribed small neighborhoods of generic samples.

Select any distinct r≤m−1 labels. Let U be their right-linear span; its orthogonal complement has A-dimension m−r. Every other label u_j and the pole e_m are outside U. Each equation u_j*n=0 or e_m*n=0 cuts a proper real-linear subspace of U^⊥. A finite union of such subspaces cannot exhaust U^⊥. Choose one n=(w,b) outside the union; it satisfies n*u_i=0 exactly on the selected labels and b≠0. It may be chosen rational in a rational stock (ordinary rational linear equations and open avoidance).

Set q=||w||²/|b|²,
  C_T=−(w w*−||w||² I/ℓ)/|b|²,
  C_B=−w bar(b)/|b|²,
  R²=c_0(1+q)².
Since ℓ≥2, R²>0. The exact identity for every chart point is
  ||X(u)−C||²−R² = 2 |n*u|²/(|b|²D).       (1)
For completeness, expand the tensor squared norm. The cross term of T and C_T is 2(|w*v|²/D−||w||²/ℓ)/|b|²; that of B and C_B is 4 Re(b w*v bar(z))/(|b|²D). The squared center norm is c_0 q²+2q; subtracting R² and combining c_0 from ||X||² with −2q/ℓ cancels the entire constant part. The remaining terms are 2(|w*v|²+|b|²|z|²+2 Re(w*v bar(z)b))/(|b|²D), which expand the right side of (1). Only associative real/complex/quaternion multiplication and cyclic real trace are used. Equation (1) is a real physical squared-distance identity, not merely a formal affine projective separator.

The selected labels are at power zero, all others strictly positive. Increase R² by any positive number smaller than the minimum positive power, or any positive number if there are no others. The resulting bounded ball has strict interior intersection exactly equal to the selected set. This proves (i). In particular, generic rational finite stocks approximate any positive continuous chart distribution on a compact parameter box (by ordinary rational perturbations of increasingly fine samples). There is no claim every finite stock on S is generic.

## 3. Exact density phase at r=m
Use the general analytic tangent obstruction proved in the published T14320 packet, §2. It asserts that if some r points of a connected real-analytic support have homogeneous lift tangent spaces jointly spanning R^{d+2}, then every ambient stock sequence with area-absolutely-continuous weak limiting measure on that support has o(n^r) exact r-traces. This theorem uses only weak compactness of normalized ordinary-sphere witnesses, density-point tangency, and the analytic zero-set theorem; no complex smooth closure assumption is used in this part.

Under the invertible linear homogeneous coordinate change in §1, the cone tangent at u is precisely the real space of matrices δu u*+u δu* for δu∈A^m. Indeed the map u↦uu* is homogeneous, and a variation in the first component is reduced to variations in the chart plus a radial scale: write δu=δu' + u q with δu'_1=0, q=δu_1, and (u q)u*+u(u q)*=2 Re(q) uu*. Scaling by D changes only the radial combination. Thus this equality follows directly without a global projective manifold theorem.

If u_1,...,u_m are a right basis, let U be their invertible column matrix. Congruence M↦U M U* is an invertible real transformation of Herm_A(m), by associativity. It sends the cone tangent at e_i to that at u_i, because δu ranges over all A^m. At e_i the tangent matrices fill the whole i-th off-diagonal row-column pair and i-th real diagonal. The sum over i equals all Herm_A(m). Such a basis exists in the chart, e_1,e_1+e_2,...,e_1+e_m. Hence the full-span test applies for r=m and, by adding arbitrary additional points, for every fixed r≥m.

Combining with (i), generic area-distributed samples from this same support exhibit an abrupt exact asymptotic phase: densities of strict r-traces equal 1 for r<m and tend to 0 for r≥m. The threshold uses rank-one tensor structure, not generic dimension counting or upper-bound asymptotics. This does not assert a positive lower rate in the sparse phase.

## 4. Complex algebraic closures (independent of the real ball proof)
For real A, in homogeneous uu^T coordinates the complexified affine chart u_1=1 is the standard affine piece of the quadratic Veronese parameterization. Its real parameter box is Zariski dense in the complex chart, and the projective closure is the Veronese image of P^{m−1}.

For complex A, complexification of the real and imaginary chart components makes u and bar(u) independent complex vectors with first coordinates one. The matrix uu* becomes x y^T, whose parameterization fills the standard affine big chart of the Segre product. Therefore its complex projective closure is exactly the Segre P^{m−1}×P^{m−1}.

For quaternion A write q=z+w j and use the associative complex matrix realization
  ρ(q) = [[z,w],[-bar(w),bar(z)]],   J=[[0,1],[-1,0]].
One checks ρ(q*)=ρ(q)*, ρ(q)J=J bar(ρ(q)), and ρ is multiplicative. Let J_m be block diagonal with m copies of J. For any Hermitian M, ρ(M)J_m is skew-symmetric, using ρ(M)^T=bar(ρ(M)). The resulting real-linear embedding complexifies to an invertible linear map from Herm_H(m)⊗C onto the skew matrices on C^{2m}: if two real Hermitian images are related by multiplication by i they must both vanish, so complexification is injective, and dimensions are equal to m(2m−1). For u, let Q be the 2m×2 matrix ρ(u) in blocks. From QJ=J_m bar(Q) we get Q*J_m=JQ^T; therefore ρ(uu*)J_m=Q J Q^T, the decomposable alternating 2-tensor of the two columns. On the chart u_1=1 the top block of Q is I_2. Each remaining quaternion has four real coordinates; after complexification its 2×2 block can be any complex matrix. Thus the complexified parameterization fills the standard affine big cell of G(2,2m) represented by [I_2; arbitrary matrix]. This cell is dense, so the claimed projective closure is exactly the Grassmannian.

In all three cases the real parameter chart is Zariski dense in its complexification; a multivariate complex polynomial vanishing on a real open box is identically zero by successive one-variable identities. The three projective varieties are smooth, irreducible, nondegenerate, with respective complex dimensions m−1, 2(m−1), 4(m−1), matching the real support dimensions. The linear coordinate change in §1 preserves these properties for the homogeneous norm lift.

At m=3 this gives actual physical witnesses for the first three Severi cases; cf. the separate conditional bound packet cited above. The real associative sphere identity is not an inference from the abstract classification. No use of nonassociative octonions occurs.

## 5. Native exact controls
control.py constructs deterministic rational chart banks, solves real rational normal equations for each maximal contact size m−1 with b=1, clears denominators, and independently verifies every ordinary squared-distance power with the integer tensor formula and strict inflation margin. For m=3 it additionally computes ordinary rational standard coordinate distances independently (divide tensor metric by two). All selected v-column independence checks and actual affine/norm-lift general-position rank checks use two prime moduli; nonzero mod either certifies nonzero over Q. The saved raw JSON contains every normal and strict margin, with large integers serialized as decimal strings. Re-run python3 control.py verify < concatenated-raw.json; this mode reads the fixed raw table and does not solve normal equations. The default mode regenerates the chosen banks (may try deterministic seeds), verifies all exact equations, and emits the same raw table. Exact controls illustrate the theorem and do not replace its proof.