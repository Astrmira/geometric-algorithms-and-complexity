# Canonical and genuinely noncanonical same-chirality module graphs in optimal source dimension ten

The lower-dimensional remainder of the octonion-optimal interval includes genuine quaternion-module mixed multiplications which cannot be treated by a full square octonion frame. This theorem classifies the entire transpose-module (4,6) branch, including an explicit noncanonical family with a new lower-rank topology. It is a complete result for this mixed branch, **not** a classification of all globally optimal m10 W.

## 1. Statement

Let W⊂Sym_10(R) have globally least nontrivial dimension k=10 (163a), contain a positive definite form, and admit an entire-space continuous exact ordinary-ball lift into its minimal finite R¹⁹. Assume one chart has denominator rank s=4 and kernel t=6, with real mixed norm multiplication congruent by isometric changes to
\[
          B(u,v)=z_v u,\qquad u\in\mathbb H,\quad
              z_v\in V\subset \mathbb H^2,\quad \dim_{\mathbb R}V=6 ,
                                                               \tag{1}
\]
where the product is componentwise right scalar quaternion multiplication. In particular (1) occurs in the same-chirality branch of completing a codimension-two (6,4,8) product and then transposing its inputs (170). We assume exactly this module type, not arbitrary (4,6,8) mixed multiplication.

Then the actual W is a linear missing-input quaternion graph of the specified form in §2. Let \(n_1,n_2\) be a real orthonormal basis of \(V^\perp\). Their quaternionic output lines \(n_1\mathbb H,n_2\mathbb H\subset H^2\) are either equal or distinct.

* If they are distinct, W is necessarily canonical (4,6). The nonzero PSD boundary locus of rank≤7 is the ordinary two-tip suspension of the unit rank-one real 2×4 matrix directions \((S^1\times S^3)/\{(\alpha,\beta)\sim(-\alpha,-\beta)\}\), with one tip rank four and the other rank six, all other points rank seven.
* If they coincide, there is a well-defined residual shift obstruction \(d\in\mathbb R^4\) in coordinates described below. For d=0, W is canonical (4,6), with rank≤7 PSD boundary locus S⁴, one point of rank four and all other points rank six. For d≠0, W is **noncanonical under every denominator split**, with rank≤7 locus homeomorphic to the one-point compactification \((S^1\times\mathbb R^4)^+\) (equivalently the Thom space of a trivial rank-four real vector bundle over S¹). Its one point at infinity has rank four; every other point has rank seven. In this latter case no rank-six PSD ray exists anywhere in W, nor any complementary-rank pair.

All other PSD boundary rays in these three cases have rank eight; PSD interior forms are full rank ten. All three cases are genuinely realizable with actual real ordinary-ball exact continuous lifts at minimal dimension; the global k10 optimum follows from163a. The rank-topological types are intrinsic, but we make no claim of congruence of every pair of W within each type.

## 2. Exact linear graph recovery for this mixed branch

Use the necessary optimal graph reduction165, after the given isometries:
\[
            U=|u|^2,\ E=|v|^2+H(u),\ F=z_v u+w(u),\qquad
         w\perp (V u),\quad |w|^2=U H(u) ,
\]
with all eight mixed output coordinates and the two squared forms spanning the actual W. For each nonzero quaternion u, the real linear map \(G_u:z\mapsto z u\) on H² is an invertible isometry times |u|. Thus its complement to \(V u\) is spanned by the two orthogonal equal-length normal vectors \(N_j(u)=n_j u\). Let \(P_j(u)=\langle w(u),N_j(u)\rangle\), real homogeneous cubics. Orthogonal expansion gives
\[
                P_1(u)^2+P_2(u)^2=U |w(u)|^2=U^2 H(u).
\]
The quadratic \(U=x_1^2+\cdots+x_4^2\) of rank four is irreducible even over C (a product of linear forms has rank at most two). In the complex UFD, factor the left side as \((P_1+\mathrm i P_2)(P_1-\mathrm i P_2)\); coefficient conjugation fixes U and exchanges the factors, so their U-divisibility exponents agree, and their product divisible by U² forces each divisible by U. The identically zero case is immediate. Consequently \(P_j/U=\ell_j(u)\) are real homogeneous-linear scalars. The actual orthogonal decomposition gives
\[
         w(u)=\ell_1(u)n_1 u+\ell_2(u)n_2 u,\qquad
                         H=\ell_1^2+\ell_2^2.
\]
Write \(\ell_j(u)=L_j\cdot u\) in Euclidean real quaternion coordinates. This is an exact degree-two polynomial conclusion, including u=0. Hence the entire W is
\[
       U=|u|^2,\qquad E=|z|^2,\qquad F=z u,\qquad
                           z=z_v+\ell_1(u)n_1+\ell_2(u)n_2 .
                                                               \tag{2}
\]
This is the asserted linear missing-input graph. We used the two-square complex divisibility argument (not the four-square lemma168, whose s≥5 hypothesis would fail here).

For a fixed real vector \(y\in H^2\cong\mathbb R^8\), the map \(G_u^T\) denotes the ordinary real adjoint of \(z\mapsto z u\). Since this is a square norm scaling on the entire H², \(G_uG_u^T=U I_8\) and \(|G_u^T y|^2=U|y|^2\). The adjoint shift \(z'=z+G_u^T y\) gives the exact invertible feature change
\[
               E'=E+2y\cdot F+|y|^2U,\qquad F'=F+Uy.
\]
Thus W is unchanged. The V-free component of the shift can be absorbed by an invertible real source shear of v (z_v spans V isometrically). The two residual scalar coefficients change by the real-linear functionals \(u\mapsto\langle n_j u,y\rangle\), i.e. the residual coefficient vectors become
\[
                                  L_j+N_j^T y ,
                                                               \tag{3}
\]
where \(N_j:u\mapsto n_j u\) is a real-linear isometry from H into the quaternion line \(n_j H\). This shift uses square norm scaling in the full eight-dimensional variable z; it does not rely on the product being full-square in the four-dimensional variable u.

## 3. Exact actual physical chart and PSD rank formulas

Every such graph (2) has a direct true continuous ordinary-ball exact lift, confirming realizability and signs independently of the original-chart reduction. Its ten features are independent: the mixed V product spans all H² because a real six-dimensional V cannot be contained in a single quaternion line of dimension four, so it has quaternion span H² and output \(z_vu\) spans all eight real directions. The E pure-v and U pure-u blocks add the two independent norms. It contains the positive definite U+E. For C>0 choose real invertible \(R^T R=C I_4+L_1L_1^T+L_2L_2^T\). Use real spatial numerator \(\Lambda=(F,v,\sqrt C,Ru)\), denominator \(1+U\), yielding a map into R¹⁹. The exact SOS identity
\[
                     |\Lambda|^2=(1+U)(E+C)
\]
holds by \(|F|²=UE\), since |F|²=|z|²|u|². Its full homogeneous coordinate tuple spans the original features and linears (constant numerator, invertible Ru and v, d−1 gives U, e−C gives E, F coordinates). It is continuous, injective by recovery from the constant numerator and linear groups, and at the minimal finite dimension by154. Every genuine source PD ellipsoid \(q=aU+cE+b\cdot F+\ell_{\rm lin}+H_0\) has c>0 by free v at u=0, and division by d yields real ordinary-sphere power with positive coefficient c on |X|² because \(E/d=|X|²-C/d\); all other terms become affine physical coordinates. Its normalized radius is genuinely positive due to a source enclosed point. Thus the chart is an actual ordinary Euclidean lift, not a formal sphere-incidence model.

The source PSD cone is Lorentz (2) of173a by165 or directly: for c>0 complete all eight squares in the z-frame as in171, projected onto V and V^\perp. This gives
\[
 q_2=c|z_v+\operatorname{proj}_V(G_u^T b)/(2c)|^2
     +c\sum_{j=1}^2\big((L_j+N_j^T b/(2c))\cdot u\big)^2
                               +(a-|b|^2/(4c))U.
\]
If the last coefficient is negative, choose nonzero u in the kernel of the two residual linear rows (possible in dimension four), then choose free v to cancel the first square; q₂ negative. The reverse implication immediate; c=0 forces b=0 by full mixed output span and varying free v. Thus cone exactly \(a,c\ge0,4ac\ge|b|²\), interior PD. For boundary finite chart c=1, y=b/2,a=|y|², first six free-v square coefficient rows independent; all remaining u-only linear squares are exactly the two residual rows. Hence
\[
                    \operatorname{rank} Q_y=
                         6+\operatorname{rank}(L_1+N_1^T y,\
                                                     L_2+N_2^T y).
                                                               \tag{4}
\]
The two-vector rank is dimension of their real span in R⁴. The unique c=0 nonzero boundary ray is pure U rank four. Normalizing coefficients by a+c=1 identifies this omitted ray with the one point at infinity of the y∈R⁸ coordinate chart (uniformly in direction).

## 4. Distinct quaternion lines of the missing normals

If \(n_1H\ne n_2H\) then these real four-dimensional quaternion lines have trivial intersection: a nonzero common vector generates the same right quaternion line. Hence their real vector-space direct sum spans H². Equivalently the real linear map \(y\mapsto(N_1^Ty,N_2^Ty)\) from eight-dimensional output space to \(\mathbb R^4\times\mathbb R^4\) is invertible (its adjoint maps the two factors isometrically onto the two complementary lines). Thus one shift (3) can cancel both residual rows identically, proving W canonical(4,6).

After making L₁=L₂=0, the same map \(y\mapsto (x_1,x_2)=(N_1^T y,N_2^T y)\) is a real-linear homeomorphism onto the entire space of pairs of four-dimensional vectors, equivalently real 2×4 matrices. According to (4), rank≤7 in the finite chart iff the matrix of these rows has rank≤1. The unique finite rank-six point is its zero matrix; nonzero rank-one matrices all rank-seven source rays. The unit Frobenius-norm rank-one directions in real 2×4 matrices are exactly those \(M=\alpha\beta^T\) with unit \(\alpha\in S^1,\beta\in S^3\), quotient by the simultaneous sign change (the unique factorization up to simultaneous sign at fixed unit norms). The continuous map from the compact quotient to matrix directions is a bijection to Hausdorff unit directions, hence a homeomorphism. Call this compact direction space K. Nonzero rank-one matrices then give \(K\times(0,\infty)\) via radius; the finite zero rank-six point collapses all directions at radius zero, and the c=0 pure U rank-four ray collapses all directions as radius tends to infinity. Since the y coordinate map to matrices is invertible linear, norm escape is equivalent in the two charts, uniformly from compact directions. Thus the resulting lower-rank locus is exactly the ordinary two-tip suspension of K. This proves the first topology claim.

## 5. Equal quaternion lines of the missing normals

If the two quaternion lines coincide then \(n_2=n_1 q\) for a unit quaternion q. This follows from nonzero n₁ and normalization: n₁ times a scalar gives an isometry. Orthogonality of the two real normal vectors gives \(\operatorname{Re}q=0\). Thus \(q\) is a unit imaginary quaternion. Consequently \(N_2=N_1 L_q\) on the real H coordinate u, with \(L_q:u\mapsto q u\) skew-orthogonal. Put \(J=L_q^T\) (also skew-orthogonal), and set x=N₁^T y∈R⁴. Then \(N_2^Ty=Jx\). Since N₁ is an isometry, x ranges over all R⁴ and its kernel in y-space is the real four-dimensional quaternion-line orthogonal complement.

Shift once so the first residual row vanishes, possible since x is surjective. In these shifted graph coordinates the two rows of (4) become
\[
                                  x,\ Jx+d,\qquad
                                  d=L_2-JL_1,                 \tag{5}
\]
where d is the fixed difference of the original coefficient vectors in this chosen normal basis and is unchanged by subsequent shifts (3). We only use whether it is zero or not. All finite boundary ranks are given by these two rows.

If d=0 both residuals can be canceled and W is canonical (4,6). For x≠0 the vectors x,Jx are independent (orthogonal of equal norm), so residual rank two and source rank eight. The finite lower-rank locus is x=0, i.e. a real four-dimensional affine subspace in the y chart (after the chosen shift, a linear kernel), all source rank six. Compactify it by the pure U rank-four endpoint at infinity to obtain S⁴, exactly as claimed.

If d≠0, the two rows in (5) can never simultaneously vanish. All finite boundary ranks are therefore seven or eight. The pure U ray rank four is the only lower-rank possibility. There is no rank-six ray anywhere. Hence no two distinct PSD boundary rays have complementary ranks summing to ten: a pair including the rank-four ray would require rank six, absent; without it both positive ranks are at least seven. By the universal complementary-rank iff theorem173a (or its necessary direction) this W cannot be congruent to any canonical block model under any split. This is a genuine noncanonical global optimum in m10 because (2) yields an actual minimal exact lift and k10 is globally least by163a.

We identify the precise finite rank-seven locus. At x=0 residual rank one because d≠0. For x≠0 rank one iff \(Jx+d=\tau x\) for some real τ. Since \(J^2=-I\), the linear map \(\tau I-J\) is invertible, giving exactly
\[
                          x=\frac{\tau d+Jd}{1+\tau^2}.
\]
This curve for all real τ, together with x=0, is the circle in the real orthogonal equal-norm plane span(d,Jd) centered at Jd/2 of radius |d|/2: writing x=ξ d+η Jd gives \(\xi^2+(\eta-\tfrac12)^2=\tfrac14\), and the parametrization covers the circle minus zero (for η>0 recover τ=ξ/η), adding zero completes it. Thus finite deficient x form S¹, every one residual rank one, actual rank seven.

The y map \(N_1^T\) is a surjective orthogonal projection after isometry with kernel R⁴, so the finite deficient y locus is homeomorphic to \(S^1\times\mathbb R^4\) (a trivial rank-four real vector bundle over the circle). It is closed in the finite chart. The full lower-rank PSD boundary locus is exactly its one-point compactification at the pure U ray. Indeed the whole normalized boundary ray chart attaches one point for |y|→∞ in every direction; on this restricted closed set with bounded circle coordinate and noncompact R⁴ fibers, escape is exactly to that single endpoint. The finite points retain rank seven, and the endpoint rank four. Thus the topology is \((S^1\times\mathbb R^4)^+\), equivalently the Thom space of the trivial rank-four bundle on S¹. We make no stronger identification with a wedge homeomorphism, which need not follow from a homotopy calculation.

## 6. Attainability and scope

All three types have actual rational examples. For the distinct lines choose \(n_1=(1,0), n_2=(0,1)\) in H², so V is their real orthogonal complement and take L₁=L₂=0. For equal lines choose \(n_1=(1,0),n_2=(i,0)\); take both L rows zero for the canonical case, or \(L_1=0,L_2=\mu e_1\ne0\) for the noncanonical case with e₁ a fixed real quaternion-coordinate unit vector and μ=3/4. Then \(R=\operatorname{diag}(5/4,1,1,1)\) when C=1 and the nonzero row is the first coordinate. All physical charts of §3 are rational on rational inputs in these examples, with exact interior-ball signs.

The noncanonical same-line type is distinguished from the full-octonion-frame residual examples in m10 by its distinctive PSD rank spectrum and lower-rank topology (whether some other unrelated full-frame graph could share this exact topology is not decided here). Within this scoped module branch the classification is complete. It does not address m10 mixed splits (5,5), (7,3), (8,2), or other residual types, nor claim same-split congruence moduli classification.

## 7. Native controls

Native replay computes the three row-rank patterns with actual rational quaternion normal lines and symmetric source matrices, exact circle parameter and its free-kernel fibers in the genuinely noncanonical case, true ordinary sphere powers and the full coefficient feature identities on rational stocks. The topology, classification, and every-y rank claims are proved analytically above.
