# Complete split-independent classification of globally dimension-optimal continuous quadratic-subspace ordinary-ball lifts on R^5

This packet closes the remaining denominator-rank issue of160. Every globally dimension-optimal nontrivial quadratic space in source dimension five that has an entire-space continuous exact lift into its minimal finite ordinary-ball dimension admits a rank-four-denominator chart. Thus the quaternion/projective rank-stratification theorem of159–160 applies to **all** such optimal spaces, not merely a construction family or a specified split.

Here "classification" means the precise intrinsic canonical-versus-noncanonical and PSD boundary-topology trichotomy stated below. It does not claim congruence of every pair of noncanonical spaces, or enumerate all their congruence moduli.

## 1. Global theorem

Let W⊂Sym_5(R) contain a positive definite form, and let k=dim W>1. Among W admitting an entire-space continuous exact ordinary-ball lift into their minimal finite target dimension 5+k−1, the smallest k is six (156). For any such W with k=6 and hence minimal physical dimension ten, the following holds.

**Theorem.** W admits a continuous exact ordinary-ball chart whose denominator quadratic part has rank four. As a consequence:
* W is linearly congruent to a real quaternion residual space of158–159, with its exact positive-semidefinite cone a six-dimensional Lorentz cone in feature-coefficient coordinates.
* The locus of nonzero boundary PSD rays of represented matrix rank at most three is exactly one of (i) a point of rank one; (ii) a two-sphere with a unique rank-two ray and all other rays of rank three; (iii) a smoothly embedded real projective plane of rank-three rays. All remaining PSD boundary rays have rank four, while PSD interior forms have rank five.
* Cases (i) and (ii) are congruent to canonical norm-composition block spaces with splits (4,1), (2,3), respectively. Case (iii) is not congruent to any canonical norm-composition block space at any split. Thus canonical block congruence is equivalent to the existence of a nonzero PSD form of rank at most two. This is intrinsic, independent of which original denominator-rank chart was given. The trace-free Veronese rank test of159 decides the branch in a recovered quaternion representative.

The problem to be proved here is the first rank-four-denominator assertion. The remaining conclusions follow exactly from160 (general rank-four to quaternion residual factorization) and159 (complete quaternion residual topology and canonical congruence). All geometric lifts in the argument below preserve actual ordinary *interior* ball signs, not arbitrary unoriented sphere sections.

## 2. Reduction of every denominator split to a mixed normed multiplication and tangent quadratic residual

By156, every continuous exact minimal lift in this setting has a positive denominator quadratic rank s with 1≤s≤4 and kernel dimension t=5−s. It yields a real normed multiplication B:R^s×R^t→R^p with p≤k−2=4. Every allowed split requires p≥4: if max(s,t)≥4 this is elementary, and for splits (2,3) and (3,2) an output dimension three would require a pair of square isometric coefficient matrices whose relative matrix is invertible skew-symmetric of odd order, impossible. Thus p=4 in all cases.

After the necessary affine source changes and whitening from156 the full homogeneous Lorentz coordinate basis is
\[
 \begin{split}
     d&=\delta+|u|^2,\quad\delta>0,\quad u\in\mathbb R^s,\ v\in\mathbb R^t,\\
     \Lambda&=A(u)v+b(u),\quad A(u)=A_0+A_{\mathrm{mix}}(u),\\
     e&=|v|^2+2(c_0+C u)\cdot v+e_0(u),\qquad
                 d e=|\Lambda|^2 .                            \tag{1}
 \end{split}
\]
All d, spatial numerator component polynomials and e span the full source feature space. The mixed map \(B(u,v)=A_{\mathrm{mix}}(u)v\) has \(|B|^2=|u|^2|v|^2\) and output span S of dimension four. The pure-v quadratic block of every numerator and d vanishes; that of e is |v|². The five-dimensional \(W_0\subset W\) of forms with zero pure-v quadratic part has mixed projection rank p=4 by its generation from d and the spatial numerator quadratics. The kernel of that mixed projection on W₀ is hence exactly span of the nonzero pure-u form |u|².

The reduction from160 generalizes directly to arbitrary t here; for clarity the crucial operations are detailed. Let b₂ be the homogeneous quadratic part of b. Every physical vector perpendicular to S annihilates the mixed quadratic projection of its scalar numerator and hence its component of b₂ is proportional to |u|² by the preceding kernel calculation. Thus the perpendicular projection of b₂ is \(b_\perp |u|^2\) for fixed \(b_\perp\in S^\perp\). Translate the physical chart by \(-b_\perp\): replace \(\Lambda\) by \(\Lambda-b_\perp d\), e by \(e-2b_\perp\cdot\Lambda+|b_\perp|^2d\). This keeps the full basis and SOS identity, leaves A(u) and the mixed-degree linear map C unchanged because \(A_{\mathrm{mix}}^Tb_\perp=0\), and puts b₂ entirely in S.

Compare the v-linear and then degree-three-in-u coefficients in (1):
\[
             A_{\mathrm{mix}}(u)^T b_2(u)=|u|^2 C u.
\]
Use the invertible source shear \(v'=v+C u\). Since \(A_{\mathrm{mix}}(u)^T A_{\mathrm{mix}}(u)=|u|^2I_t\), the new quadratic residual is
\[
             w(u)=b_2(u)-A_{\mathrm{mix}}(u)C u\in S,\qquad
                                A_{\mathrm{mix}}(u)^Tw(u)=0.    \tag{2}
\]
The constant A₀ contribution of the shear is affine in u and does not affect (2). The new e has no quadratic mixed v'-u term because the v cross term completes exactly; it is \(|v'|^2+2c_0\cdot v'+e'_0(u)\). On v'=0 the SOS's quartic part gives
\[
                                |w(u)|^2=|u|^2 H(u),           \tag{3}
\]
where H is the homogeneous quadratic part of e'_0. Thus all homogeneous quadratics of the full basis generate exactly
\[
       W=\operatorname{span}\left\{|u|^2,\ |v'|^2+H(u),\
                            B(u,v')+w(u)\ \text{(4 components)}\right\}.
                                                                    \tag{4}
\]
The components here mean after any isometric identification S≅R⁴; this mixes feature components invertibly and cannot change W. Full quadratic span and the independent mixed blocks guarantee equality of spaces. We henceforth drop the prime on v. No assumptions on the lower terms of the original chart or e'_0 were imposed.

For s=4,t=1 this is exactly the situation of160 and already proves the desired theorem. We prove the remaining s=1,2,3 cases by explicit quaternion normal forms and denominator change.

## 3. Elementary classification of the mixed (2,3,4) normed multiplication

We first need the normal form of a rectangular real normed multiplication with two-dimensional and three-dimensional inputs and four-dimensional output. Write
\[
       B((u_1,u_2),v)=u_1 A_1 v+u_2 A_2 v .
\]
Its identity imposes \(A_1^T A_1=A_2^T A_2=I_3,\ A_1^T A_2+A_2^T A_1=0\). After output orthogonal coordinates take \(A_1=\binom{I_3}{0}\), and write \(A_2=\binom{K}{w_0^T}\), K real 3×3 skew-symmetric. Then \(K^TK+w_0w_0^T=I_3\), and the Euclidean norm of w₀ is at most one because A₂ is an isometry (any row of an isometry into Euclidean space has length at most one). An odd-dimensional skew-symmetric matrix K has a nonzero kernel; for any unit kernel vector z, the identity gives \((w_0\cdot z)^2=1\). Thus w₀ is unit and parallel to z, so K w₀=0. Now the square extension
\[
                        J=\begin{pmatrix}K&-w_0\\ w_0^T&0\end{pmatrix}
\]
is skew-symmetric and orthogonal: use \(K^T K+w_0w_0^T=I_3\), \(K w_0=0\), and \(|w_0|=1\) to check \(J^TJ=I_4\). Its first three columns equal A₂, hence A₂=JA₁. This explicitly realizes every such rectangular multiplication as one restriction of a two-coefficient orthogonal complex multiplication, not just a dimension argument.

Every orthogonal skew J on R⁴ can be identified isometrically either with left quaternion multiplication by i or with right quaternion multiplication by i (choose an orthonormal basis of two invariant J-planes and the corresponding standard quaternion basis for the desired handedness). Therefore:
* for s=2,t=3, choose the left multiplication identification, let \(a(u)=u_1+i u_2\in\mathbb H\), and let \(z_v=A_1v\in V\) be a real linear isometric embedding into a three-dimensional subspace V⊂H. Then \(B(u,v)=a(u)z_v\).
* for s=3,t=2, exchange the roles of the original inputs before applying this proof and choose the right multiplication identification. Then \(a(u)=A_1u\) is a real isometric embedding into a three-dimensional hyperplane of H, and \(z_v=v_1+i v_2\in V=\operatorname{span}_{\mathbb R}(1,i)\); again \(B(u,v)=a(u)z_v\).

This covers all rectangular multiplications here with their actual Euclidean output geometry, allowing arbitrary isometries of the embeddings. No universal classification of other composition sizes is asserted.

## 4. In both rectangular cases the residual is linear inside the missing quaternion block

The exact tangency (2) says \(w(u)\perp a(u)V\) in H. For nonzero u, left multiplication by a(u) is Euclidean scaling by |u| times an orthogonal map, so its orthogonal complement is exactly \(a(u)V^\perp\).

### Case s=2,t=3

Choose unit n spanning V^\perp. Then w(u) is parallel to \(a(u)n=u_1 n+u_2 i n\) whenever u≠0. Its components perpendicular to the fixed plane span(n,i n) vanish as polynomials. There are homogeneous quadratic polynomials f,g with \(w=f n+g i n\). The parallelism gives \(u_2 f-u_1 g=0\) identically. Since the independent coordinate polynomials u₁,u₂ are coprime in the real polynomial ring, there is a real homogeneous-linear λ with \(f=u_1\lambda,\ g=u_2\lambda\) (including the zero case). Thus \(w(u)=a(u)L(u)\) for \(L(u)=\lambda(u)n\in V^\perp\), a real linear map. Equation (3) now gives H=|L|² by norm multiplication and cancellation of |u|².

### Case s=3,t=2

Here \(V^\perp=\operatorname{span}(j,k)\). For each nonzero u the two vectors \(a(u)j,a(u)k\) form an orthogonal basis of the residual perpendicular space, each of length |u|. Define real homogeneous cubic polynomials
\[
                 p_1(u)=\langle w(u),a(u)j\rangle,\qquad
                 p_2(u)=\langle w(u),a(u)k\rangle .
\]
Their exact orthogonal expansion implies
\[
         p_1^2+p_2^2=|u|^2|w(u)|^2=|u|^4 H(u).                 \tag{5}
\]
The polynomial \(D=|u|^2=u_1^2+u_2^2+u_3^2\) is irreducible even over C: a quadratic product of two homogeneous linear forms has symmetric quadratic rank at most two, whereas D has rank three. Any degree-one factorization could be taken homogeneous because D is homogeneous (or compare lowest/highest degrees). In the complex unique factorization domain, (5) factors into \((p_1+\mathrm i p_2)(p_1-\mathrm i p_2)\), divisible by \(D^2\). If either factor is identically zero, both real p_i vanish identically and the desired residual is zero. Otherwise the involution of coefficient-wise complex conjugation exchanges these factors and fixes D, so their exact D-divisibility exponents agree. The product has exponent≥2, hence each factor is divisible by D. Therefore p_1,p_2 are divisible by D. Their quotients \(\ell_i=p_i/D\) are real homogeneous-linear polynomials (uniqueness and conjugation again give real coefficients). Orthogonal expansion on u≠0 now yields
\[
                 w(u)=a(u)(\ell_1(u)j+\ell_2(u)k);
\]
polynomial equality extends to zero. This is \(w=aL(u)\) with L real linear into V^\perp, and (3) yields H=|L|² exactly. Unlike the analogous four-dimensional determinant quadric, the complex irreducibility in three variables here is what forces the *individual* scalar divisibilities.

### Case s=1,t=4

Here p=t=4 and for every nonzero u the image B(u,R⁴) is all S. Equation (2) then forces w=0 everywhere. Identify a(u) with the scalar quaternion u, and z_v with the linear isometric identification of B(1,v) in H. This case has V=H,L=0, H=0 and is already canonical.

Consequently in **all remaining splits** (s≤3) the entire W in (4) is represented as
\[
              U=|a|^2,\qquad E=|z|^2,\qquad F=a z,\qquad
             z=z_v+L(u),\quad z_v\in V,\ L(u)\in V^\perp,      \tag{6}
\]
where \(a:\mathbb R^s\to\mathbb H\) and \(z_v:\mathbb R^t\to V\) are real-linear isometries, L real-linear, and the four quaternion coordinate components F together with U,E form a basis of W. In particular this is not an abstract possible dimension: it is an exact identification of the actual W. The map x=(u,v)→(a,z) is injective and linear; it recovers u from a and v from z−L(u).

## 5. Shift one quaternion block to create a denominator of rank four

For any fixed quaternion y∈H replace the auxiliary linear map z by
\[
                             z'=z+\bar a\,y .
\]
Here \(\bar a\) denotes quaternion conjugation, real-linear in u. This need not be an invertible transform of the ambient pair (a,z) onto all H×H, but on the original source it is simply an injective linear re-embedding with the same recoverability. Real quaternion identities give
\[
              E'=|z'|^2=E+2y\cdot F+|y|^2 U,\qquad
                          F'=a z'=F+U y .                       \tag{7}
\]
Indeed \(\langle z,\bar a y\rangle=\langle a z,y\rangle\) and \(a\bar a=|a|^2\). The transformation from (U,E,F) to (U,E',F') is invertible on the six feature coefficients, so W is unchanged exactly.

We choose y so that the real linear map x→z'(x) has rank four. Its v-part surjects onto V of dimension t. It remains to obtain rank \(4-t=s-1\) on the orthogonal complement V^\perp from the u-part
\[
            L(u)+\operatorname{proj}_{V^\perp}(\overline{a(u)}y).
                                                                    \tag{8}
\]
For s=1 the codomain is zero and rank four is automatic. For s=2 the codomain has dimension one; choose nonzero u and a nonzero n∈V^\perp, solve \(\overline{a(u)}y=n\) in the quaternion division algebra. The projection then gives a nonzero map. For s=3 the image \(\overline{a(\mathbb R^3)}\) is a real hyperplane in H. Choose a unit normal n₀ to it and a unit vector n∈V. Right multiplication by a unit quaternion is orthogonal and acts transitively on the unit vectors of H: specifically y=n₀^{-1}n sends n₀ to n. Then the right-multiplied hyperplane has normal n∈V and contains V^\perp, so projection of that hyperplane onto V^\perp is surjective. Thus in each case one can choose a y₁ for which the projection term alone has the full complement rank. Replacing it by T y₁ for sufficiently large real T keeps full rank after adding the fixed L in (8): some full-rank minor is a polynomial in T with nonzero leading coefficient and hence is nonzero for all sufficiently large T. This proves the desired rank, with no perturbation of W and no limiting chart.

The decomposition can be restored to the same graph form by the invertible linear source shear \(z_{v'}=z_v+\operatorname{proj}_{V}(\bar a y)\), possible because v→z_v is an isometry onto V. Then
\[
                  z'=z_{v'}+L'(u),\quad L'(u)\in V^\perp.
\]
The rank (8) is exactly the rank of L', so \(E'=|z'|^2\) is a positive semidefinite quadratic form of rank four on the original five-dimensional linear source (one-dimensional kernel).

## 6. Verify that the swapped denominator gives a true ordinary-ball exact chart at the minimal dimension

It is essential to check strict positive orientation of every genuine PD ellipsoid, and the dimensional compression. A quadratic source form is uniquely \(q_2=\alpha U+c E'+b\cdot F'\). Restricting to u=0 (v' free) shows that positive definiteness requires c>0. For any c>0, quaternion adjoint multiplication gives the universal square completion
\[
 \begin{split}
 q_2={}&c\big|z_{v'}+\operatorname{proj}_V(\bar a b)/(2c)\big|^2\\
       &+c\big|L'(u)+\operatorname{proj}_{V^\perp}(\bar a b)/(2c)\big|^2
                          +\left(\alpha-\frac{|b|^2}{4c}\right)U .
                                                               \tag{9}
 \end{split}
\]
If \(\alpha-|b|²/(4c)\le0\), choose a nonzero u in the common kernel of the second square's homogeneous linear map to V^\perp. This exists because its codomain has dimension s−1 whereas the u domain has dimension s. Choose v' to cancel the first square. Then q₂≤0 on a nonzero source point, contrary to positive definiteness. Hence genuine positive definite q₂ implies
\[
                             c>0,\qquad \alpha>|b|^2/(4c)\ge0 .
                                                               \tag{10}
\]
The positivity of α will give the needed swapped interior-ball orientation. It is not assumed merely from the PSD nature of E', whose kernel is nontrivial.

Take the explicit *swapped* physical chart, initially into true ordinary Euclidean R¹³:
\[
    d_*=1+E',\qquad
    X_*=\frac{\big(E'-1,\ 2z',\ 2a,\ 2F'\big)}{d_*}.             \tag{11}
\]
Here multiplication is still F'=a z', so its norm identity \(|F'|^2=U E'\) is unaffected by order. It gives
\[
                |X_*|^2=1+4U/d_*.
\]
The map is continuous and injective everywhere: \(d_*>0\) can be recovered from the first coordinate using \(1-(E'-1)/(1+E')=2/d_*\), then recover (a,z') and hence all source coordinates. The denominator quadratic part E' has rank four by §5.

For any genuine source ellipsoid power
\(q=\alpha U+c E'+b\cdot F'+\ell_{\rm lin}(x)+H_0\)
in W, the real-linear term can be expressed as a linear functional of the pair (a,z') because that linear embedding of the five source variables is injective. Divide by d_* in (11). The constant and E' terms are affine-linear in X_*'s first component, the original linear forms and F' terms affine-linear in its other components, and \(U/d_*=(|X_*|^2-1)/4\). Thus \(q/d_*\) is the actual sphere power with squared coefficient \(\alpha/4>0\) by (10). Normalize by this positive coefficient; its true squared radius is positive because a genuine source ellipsoid has some point q<0, giving a negative physical sphere power. The entire interior, exterior and boundary signs are exactly preserved.

Finally the physical image in R¹³ has affine span of dimension **exactly ten**. Indeed the homogeneous denominator plus all spatial numerator functions in (11), considered as ordinary real polynomial functions of the original source coordinates, span
\[
              \operatorname{span}\{1,E',\ \text{all original linears},\
                          F'_1,F'_2,F'_3,F'_4\},
\]
of dimension \(2+5+4=11\): the pair (a,z') spans all original linears, and the five independent homogeneous quadratic forms E',F' remain independent because (7) preserves the full six-feature basis. Dividing by the everywhere positive d_* preserves linear relations exactly. Hence the dimension of the span of real functions (1, all X_* coordinates) is eleven, and the affine dimension of their physical point image is ten. Choose an affine Euclidean isometry of that actual affine hull onto R¹⁰. Restrict every genuine source's actual ordinary ball to the affine hull: in its induced Euclidean metric, squared center distance along the orthogonal complement merely changes the squared radius by a constant, and the radius on the hull remains positive because the ellipsoid contains an actual image point. Thus after isometry we have a continuous exact ordinary-ball lift at precisely the minimal finite target dimension, not just a higher-dimensional realization.

The homogeneous denominator under this affine Euclidean compression is still d_*. In fact the original (d_*, spatial numerators) span has rank eleven as shown, and adding the squared-norm coordinate \(d_*|X_*|^2=d_*+4U\) gives rank twelve by independence of all W features. Under an affine Euclidean isometry on the hull the squared norm changes only by an affine-linear function of its points, so the homogeneous rank remains twelve and d_* unchanged. Thus this is genuinely the full rank-four denominator chart of the kind classified by155–160, not a redundant parametrization with a spurious denominator rank.

This completes the rank-four assertion and proves the global theorem in §1.

## 7. Scope, exactness and structural significance

The reduction is for the first globally optimal nontrivial source-dimension-five case k=6, with entire-space exact continuous lifts at the ordinary-ball minimal finite dimension. It does not assert that arbitrary W in dimension five at larger k, higher source dimensions, or arbitrary smaller source domains have the same classification. The theorem combines the true geometric positive-dual/SOS criterion, norm composition, residual polynomial algebra (including the two distinct complex-irreducibility mechanisms in dimensions three and four), quaternion division and physical dimensional compression. The invariant projective-plane branch is a real genuine new category of exact ordinary-ball geometry, not simply a change of split or a coordinate twist.

The native controls independently replay both rectangular orthogonal matrix extensions, residual linear recovery, the explicit quaternion denominator shift in every s≤3 split, actual rank-four homogeneous forms and rank-ten affine image spans, and exact positive ordinary-ball sphere powers before/after the swapped chart on rational stocks. Their purpose is to control the physical algebra and rank claims, while the universal theorem is proved by the above identities.
