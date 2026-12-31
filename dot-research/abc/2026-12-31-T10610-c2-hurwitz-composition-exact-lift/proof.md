# A sharp reduction to real Hurwitz composition numbers for continuous minimal-dimensional exact quadratic-subspace lifts

This is a new structural and extremal theorem linking ordinary-ball trace geometry to normed bilinear multiplication. It concerns entire-space continuous exact lifts at the **minimal finite target dimension** of 154; the subspace W is not fixed in the sharp extremum. It is not a solution of the classical Hurwitz problem itself, nor a complete classification of all individual W supporting such a lift.

## 1. Exact statement and mathematical context

For positive integers s,t let
\[
 p_{\min}(s,t)=\min\{p:\exists\ \text{real bilinear }B:\mathbb R^s\times
        \mathbb R^t\to\mathbb R^p,\quad
                    |B(u,v)|^2=|u|^2|v|^2\}.
\]
This is the classical real sum-of-squares composition number (a normed bilinear map, or an orthogonal multiplication). It is finite by tensor-product multiplication with p=st, and at least max(s,t) by fixing a unit vector in either argument. The general minimization of these composition numbers is a substantial classical problem, not solved here. For context see Paul Y. H. Yiu, [Quadratic forms between spheres and the non-existence of sums of squares formulae](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/quadratic-forms-between-spheres-and-the-nonexistence-of-sums-of-squares-formulae/E636848A431AE8843D91A8DA71A3EE81), Mathematical Proceedings of the Cambridge Philosophical Society 100 (1986), which formulates the least-output-dimension problem for real normed bilinear maps; and Lenzhen, Morier-Genoud and Ovsienko, [New solutions to the Hurwitz problem on square identities](https://ovsienko.perso.math.cnrs.fr/Publis/Jpaa.pdf), JPAA 215 (2011), DOI 10.1016/j.jpaa.2011.04.011, for classical Hurwitz–Radon/Clifford relations and norm-composition constructions. The geometric reduction below is to the **real** composition number, without claiming integrality or a new formula for those classical numbers.

Let \(m=s+t\), with s,t≥1. Consider real quadratic subspaces W⊂Sym_m(R), dimension k>1 containing a positive definite form, whose entire genuine W-ellipsoid family on U=R^m has a continuous exact ordinary-ball lift into the minimal finite target dimension \(d=m+k-1\). By 155, every such chart is a projective homogeneous map M applied to φ_W, with a positive first homogeneous denominator \(d(x)\). Its quadratic part is a form in W, and its matrix rank is an intrinsic quantity for that chart (the projective map is unique up to scalar).

**Theorem.** The smallest possible **nontrivial quadratic subspace dimension k** among all such W and exact continuous charts whose denominator quadratic part has rank s (kernel dimension t=m−s) is
\[
                              k_{\min}(s,t)=p_{\min}(s,t)+2.       \tag{1}
\]
Every exact continuous chart in this class necessarily has \(1\le s<m\), and its Lorentz polynomial identity produces an actual normed bilinear multiplication \((s,t,p)\) with \(p\le k-2\). Conversely every such normed multiplication produces an explicit full-space exact continuous minimal-dimensional ball lift for a suitable subspace W of dimension p+2 (take independent component forms). Thus this is a two-sided sharp equivalence for the extremum over subspaces with the prescribed denominator rank, not just resemblance to a sum-of-squares identity.

It follows that over all nontrivial k>1 subspaces in dimension m, the smallest k permitting any such full-space continuous exact lift is
\[
                         2+\min_{\substack{s+t=m\\s,t\ge1}}
                                      p_{\min}(s,t).              \tag{2}
\]
The trivial k=1 fixed-metric ordinary ellipsoid family has the affine Euclidean realization and is excluded from (1),(2).

## 2. The denominator is a positive semidefinite form of strictly intermediate rank

Whiten a positive definite form in W as in154; the source feature space is the L-dimensional space
\[
                     \mathcal V=\operatorname{span}\{1,
                             x_1,\ldots,x_m,Q:Q\in W\},
                \qquad L=m+k+1.
\]
By the exact criterion of155, the continuous exact lift is dehomogenization of one invertible M with components (polynomials of degree ≤2)
\[
                     M\phi_W=(d,\ell_1,\ldots,\ell_{m+k-1},e).
\]
These L polynomials form a basis of \(\mathcal V\). The leading denominator d(x)>0 for **all** \(x\in\mathbb R^m\). The physical Lorentz relation is the global polynomial SOS identity
\[
                            d(x)e(x)=\sum_a \ell_a(x)^2 .         \tag{3}
\]
No assumption is made that the underlying homogeneous quadratic relation is just a diagonal canonical pencil. Arbitrary cubic/quartic feature syzygies are permitted, as in155.

If d were positive constant, (3) would force all \(\ell_a\) to be affine polynomials: the quartic homogeneous part of a sum of squares of degree-two polynomials is the sum of squares of their homogeneous quadratic parts, vanishing identically only when each is zero; the left side has degree ≤2. Then d and all \(\ell_a\) together span at most m+1 dimensions, and adding e at most m+2. This contradicts their full basis dimension \(m+k+1>m+2\). Thus d is nonconstant. Being positive on all real space, it cannot be a nonconstant affine polynomial. Its genuine quadratic part is positive semidefinite (a negative direction would make it eventually negative along a line), and its linear part has no component on that quadratic matrix's kernel (otherwise it becomes negative along some kernel-direction line). Complete the square. Since d is everywhere strictly positive, its minimum δ is strictly positive. The quadratic matrix \(D\in W\) has rank s≥1.

It cannot have full rank m. By155 the full-space ordinary-ball dual \(\nu=M^{-1}e_\infty\) satisfies \(\nu_0=0,\nu_x=0\) and \(\nu_W(A)>0\) for every positive definite A∈W (vary arbitrary ellipsoid centers and radius levels). But the first row of \(M\nu=e_\infty\) is zero, so evaluating the denominator coefficient row on ν gives
\[
                               0=d_{\rm row}\nu=\nu_W(D).
\]
If D were positive definite this would contradict the strict dual cone. Hence s<m and t=m−s≥1.

Make an invertible affine coordinate change splitting the quadratic kernel and whitening its positive part, and translate its minimizing active position. This preserves the form-space dimension and positive-definite-containing property (linear congruence on W, with translations absorbed by already-present linear/constant features). In these coordinates write \(u\in\mathbb R^s,\ v\in\mathbb R^t\), with
\[
                                  d(u,v)=\delta+|u|^2,\qquad\delta>0.
                                                                    \tag{4}
\]
The transformed feature space remains \(\operatorname{span}(1,u,v,W)\) with a full basis of the physical homogeneous components. In this non-orthonormal coordinate choice we may regard W as its congruent quadratic subspace without changing k.

## 3. The kernel variables force an orthogonal multiplication structure

Write (3) in the split (4). As a polynomial in v, its left side has degree at most two, because d is independent of v and e has total degree≤2. The degree-four homogeneous-in-v part of the right side is the sum of squares of each \(\ell_a\)'s pure quadratic-in-v part (these coefficients are constant in u by total degree≤2). Such a sum of real squares vanishes identically only when every part is zero. Thus every \(\ell_a\) is affine in v and has the form, in vector notation,
\[
                 \ell(u,v)=A(u)v+b(u),\qquad
                         A(u)=A_0+\sum_{j=1}^s u_j A_j,
\]
where A_j are real d×t matrices, and b(u) is a vector of quadratic polynomials in u. Meanwhile write
\[
                     e(u,v)=v^\mathsf T E v+2c(u)\cdot v+e_0(u)
\]
with E constant symmetric, c affine, e₀ quadratic in u. Comparing v-quadratic coefficients in (3) yields the exact matrix identity
\[
                          A(u)^\mathsf T A(u)=(\delta+|u|^2)E .   \tag{5}
\]
In particular E is positive semidefinite.

Moreover E is positive definite. The degree-two parts of all the L basis polynomials d,e,\(\ell_a\) span the entire W: their span is \(\mathcal V\), which contains every form in W, and taking homogeneous quadratic components is linear. Restrict those degree-two parts to the v-coordinate subspace (u=0). The restrictions of d and every \(\ell_a\) are zero at quadratic degree, so the entire restricted W is spanned by the single form \(v^\mathsf T E v\). Because W contains a positive definite form, its restriction to this t-dimensional subspace is positive definite; hence E is nonzero positive definite, and the restriction space \(W|_{\ker D}\) is exactly one-dimensional. This is already a concrete necessary W-structural condition beyond its dimension.

By a further linear whitening of the v coordinates, take E=I_t (this leaves (4) unchanged). Comparing coefficients in (5) now gives
\[
 \begin{split}
     A_0^\mathsf T A_0&=\delta I_t,\\
     A_j^\mathsf T A_j&=I_t \quad (1\le j\le s),\\
     A_i^\mathsf T A_j+A_j^\mathsf T A_i&=0
                           \quad(0\le i<j\le s).
 \end{split}                                                       \tag{6}
\]
The A₀ relation after scaling by \(1/\sqrt\delta\) gives a normed multiplication on \((s+1,t)\) into the physical numerator vector space; we only need its mixed part. Namely
\[
                 B(u,v)=\sum_{j=1}^s u_j A_j v
\]
obeys \(|B(u,v)|^2=|u|^2|v|^2\) by (6). Let p be the dimension of its output linear span, equivalently the rank of the horizontally concatenated matrix [A₁ … A_s] as a map on all mixed coordinate monomials. Identify that span isometrically with R^p. This is a real normed bilinear multiplication of size (s,t,p), so
\[
                               p\ge p_{\min}(s,t).
\]

The matrix identities (6) are precisely the familiar orthogonal-multiplication equations. In square-output instances, normalizing an isometric block to the identity yields skew-orthogonal mutually anticommuting matrices and hence a Clifford representation, as in the classical Hurwitz–Radon framework. In the general rectangular case we claim the normed multiplication identity, not an unwarranted square representation for every physical coefficient matrix.

## 4. Sharp lower bound on the quadratic subspace dimension

The mixed \(u_jv_k\) homogeneous degree-two parts across the physical spatial polynomials \(\ell_a\) are the row components of the bilinear vector B just defined. Their linear span, after projecting the degree-two component to the mixed u-v block, has dimension p. Thus choose p linear combinations of the \(\ell_a\) whose mixed homogeneous quadratic projections are linearly independent. All these homogeneous quadratic parts belong to W, have vanishing pure v² restrictions, and have independent mixed blocks.

The quadratic part of d is the nonzero pure \(|u|^2\) form, with zero mixed and v² blocks; it is independent of those selected p forms by their independent mixed projections. The quadratic part of e has positive definite pure v² block E and is therefore independent of all previous p+1 forms, whose v² blocks vanish. Hence W contains at least p+2 independent quadratic forms:
\[
                              k\ge p+2\ge p_{\min}(s,t)+2.         \tag{7}
\]

This counting does not require the mixed components of e to lie in the mixed span of the \(\ell_a\), nor assume W is precisely an isotropic two-block-plus-mixed space. Additional pure u² or mixed relations may exist; (7) remains necessary. The key links were the full exact global projective criterion, the strict ordinary-ball dual cone forcing a nonzero denominator kernel, and the real SOS identity's noncancellation of pure-kernel quartic squares.

## 5. Exact continuous upper construction from any normed bilinear multiplication

Conversely let \(B:\mathbb R^s\times\mathbb R^t\to\mathbb R^p\) be a normed real bilinear multiplication whose p scalar component forms are independent. A minimal composition number p automatically has this property: if the output linear span were proper, identify it isometrically with a smaller real Euclidean target and contradict minimality. More generally discard dependent output dimensions this way.

Define the homogeneous quadratic subspace on \(x=(u,v)\in\mathbb R^{s+t}\):
\[
    W_B=\operatorname{span}\{
             |u|^2,\ |v|^2,\ B_1(u,v),\ldots,B_p(u,v)\}.
\]
Its dimension is p+2 exactly: the mixed component forms are independent, and the pure u and pure v squared norms independent separately, with distinct block types. It contains the positive definite total squared norm. Put
\[
 X(u,v)=\frac{\big(|u|^2-1,\ 2u,\ 2v,\ 2B(u,v)\big)}{1+|u|^2}.
                                                                    \tag{8}
\]
This is a genuine everywhere finite continuous map into physical dimension
\(1+s+t+p=m+(p+2)-1=m+k-1\), exactly the minimal finite dimension of154 for W_B. It is injective: the first component gives \(|u|^2\) by \(1-X_0=2/(1+|u|^2)>0\), and the u and v components then recover the original input coordinates.

Its squared physical norm satisfies the exact SOS identity
\[
 \begin{split}
  \big||u|^2-1,\ 2u,\ 2v,\ 2B(u,v)\big\|^2
           &=(|u|^2-1)^2+4|u|^2+4|v|^2+4|B(u,v)|^2\\
           &=(1+|u|^2)^2+4(1+|u|^2)|v|^2,\\
              |X(u,v)|^2&=\frac{1+|u|^2+4|v|^2}{1+|u|^2}.
 \end{split}
\]
Thus its homogeneous leading denominator \(d=1+|u|^2\) has quadratic rank exactly s, and its last homogeneous lift coordinate is \(e=1+|u|^2+4|v|^2\). Together d, the numerator components and e form a basis of the full source feature space: \(d\mp(|u|^2-1)\) recover 1 and \(|u|^2\); the linear and mixed components are all retained; \(e-d\) gives \(4|v|^2\). This is an invertible genuine Lorentz relation realization (not merely an SOS with redundant coordinates), consistent with155.

To check **actual ordinary-ball membership for every genuine positive-definite ellipsoid in W_B**, write its power
\[
            q(u,v)=a|u|^2+c|v|^2+\gamma\cdot B(u,v)
                         +b_u\cdot u+b_v\cdot v+F.
\]
Positive definiteness forces both a,c>0 by restricting to v=0 and u=0. One has exact coordinate identities, writing X₀ for the first component of (8):
\[
     \frac1d=\frac{1-X_0}{2},\quad \frac{|u|^2}{d}=\frac{1+X_0}{2},
       \quad \frac{|v|^2}{d}=\frac{|X|^2-1}{4},
\]
and u/d, v/d, B/d are half their corresponding spatial numerator-coordinate groups in X. Therefore \(q/d\) is an ordinary physical sphere power with squared-norm coefficient exactly \(c/4>0\):
\[
 \frac{q(u,v)}d=
      \frac c4 |X|^2+\frac{a-F}{2}X_0
       +\frac12 b_u\cdot X_u+\frac12 b_v\cdot X_v
       +\frac12\gamma\cdot X_B+\frac{a+F}{2}-\frac c4 .
\]
Normalize by c/4 to get a true ordinary sphere quadratic of leading coefficient +1. Its actual radius² is positive because a genuine source ellipsoid has a point with q<0, which gives a negative actual power. All source membership signs, including boundary, are exactly retained since d>0 and the normalization is positive. Thus this is a continuous exact actual-ball lift of the full W_B genuine ellipsoid family on all of R^m, not merely finite trace approximation or exterior sphere incidence.

For p=p_min(s,t), this construction attains the lower bound (7) with k=p+2 and prescribed denominator rank s. This proves (1). Minimizing over allowed splits gives (2).

## 6. Concrete consequences and the role of classical composition algebra

The trivial lower composition bound \(p_{\min}(s,t)\ge\max(s,t)\) follows by fixing a unit vector in one input and preserving the other vector's Euclidean norm. For s=1, scalar multiplication attains p=t. The real normed complex, quaternion and octonion multiplications attain p=s=t respectively for sizes 2,4,8. Hence in those balanced splits (1) gives the following **exact** minimal nontrivial W dimensions among all W with that denominator split:
* m=2, s=t=1: k=3, physical d=4;
* m=4, s=t=2: k=4, physical d=7;
* m=8, s=t=4: k=6, physical d=13;
* m=16, s=t=8: k=10, physical d=25.

These are even the global minima in (2) for those m, since every split has p≥ceil(m/2), attained by the listed balanced classical norm multiplication.

For m=3 the split (1,2) gives global k=4. For m=5,6 the only way to have output p=3 with max(s,t)≤p would require a normed multiplication with one input dimension3 and the other at least2, into R³. Such a multiplication would give two 3×3 orthogonal coefficient matrices after fixing two orthogonal input directions; normalizing one to the identity, their cross condition requires the other to be invertible and skew-symmetric, impossible in odd dimension3. Thus p≥4, and the restriction of quaternion multiplication to input subspaces of dimensions (2,3) or (2,4)/(3,3) attains p=4. For m=7,8, balance lower p≥4 and restrictions/full quaternion multiplication attain p=4. Consequently \(k_{\min}^{\rm nontrivial}(m)=6\) for 5≤m≤8, as well as the explicit m=2,3,4,16 values above. These are simple consequences, not a general closed formula for all composition numbers.

Most importantly **dimension k alone does not decide continuous lift existence** for a fixed W. In m=4,k=4 the diagonal subspace has no exact continuous full chart in its minimal dimension, because its only quadratic relations are the rank≤m+2 diagonal pencil of 151, never nonsingular Lorentz. But the complex multiplication W_B of the same m and k has the full invertible Lorentz null map (8), exact actual ordinary balls. Thus the mixed polynomial relation structure and normed multiplication matter intrinsically, not only parameter-space dimension.

## 7. Scope and further question

The reduction (1) is sharp over the choice of W, with the stated entire-space domain and fixed denominator-rank split. It does not solve the general Hurwitz composition-number problem, does not classify every individual W at or above the optimum, and does not imply the same denominator obstruction for subdomains U whose admissible ellipsoid centers/radii do not range over all real space. The precise general-U algebraic criterion is 155, while the simple strict dual cone used here is specific to U=R^m.

A natural next rigidity question is whether every **dimension-optimal** continuous W (k=p_min(s,t)+2) is, up to affine variable changes and suitable homogeneous/physical normalizations, equivalent to some norm-multiplication block model W_B, or whether the remaining polynomial identities in \(A(u)^\mathsf T b(u)=d\,c(u)\) and \(|b(u)|^2=d e_0(u)\) permit genuinely different optimal W with graph/deformation mixing. This is a meaningful conjectural structural classification, not implied by the dimension lower-bound counting alone. Another open direction is classification of the metric-degenerate asymptotic charts for arbitrary W, where the full-rank basis argument used in §3 need not apply.

## 8. Controls

Native controls evaluate the exact real complex, quaternion and octonion norm-multiplication identities on independent rational/integer inputs and basis pairs, their physical numerator norm identity, full source feature basis/rank, and exact true ordinary-ball powers with positive coefficient for multiple genuinely positive-definite mixed ellipsoids (including noncommuting cross blocks). They also evaluate the orthogonal-multiplication matrix cross identities in the necessary argument and the rank of the quadratic denominator. These are exact physical examples of the theorem, not an empirical substitute for (7) or a computation of general Hurwitz numbers.