# Exact projective-topological rank stratification and canonical/noncanonical classification of all quaternion scalar-kernel Clifford residual spaces

This theorem completely decides canonical congruence within the four-dimensional quaternion residual construction of158, allowing arbitrary three residual linear forms. It gives a topological classification of the boundary of the PSD cone and an exact finite rank test. It does not claim that every optimum five-dimensional W belongs to this construction.

## 1. Setting and general projective parameterization (full Clifford frame)

Use the Clifford construction of158 with s≥2 and r=s−1 skew-orthogonal pairwise anticommuting matrices J_1,...,J_r on R^s, a full orthogonal frame u,J_1u,...,J_ru for each nonzero u. Let L_j be arbitrary vectors in R^s, and put
\[
 U=|u|^2,\quad E=v^2+\sum_j(L_j\cdot u)^2,\quad
 F=uv+\sum_j(L_j\cdot u)J_j u,\qquad W=\operatorname{span}(U,E,F_1,\ldots,F_s).
\]
By158 this is a genuine entire-space continuous exact ordinary-ball lift subspace into the minimal finite physical dimension 2s+2, has dimension k=s+2, attains the sharp prescribed denominator rank s, and its PSD coefficient cone is exactly
\[
                    a,c\ge0,\qquad 4ac\ge |b|^2
       \quad \text{for }q_2=aU+cE+b\cdot F.
\]
These statements are prerequisites from the explicit full-basis SOS and strict actual-sphere proof of158, not claims about abstract convex cones alone.

The nonzero PSD ray with c=0 is exactly the ray U, of rank s. All other boundary rays have a unique representative with c=1 and can be parameterized by \(y=b/2\in\mathbb R^s\):
\[
                  Q_y=|y|^2 U+E+2y\cdot F .                    \tag{1}
\]
Every such Q_y is a real PSD quadratic form. Its actual rank is
\[
     \operatorname{rank}Q_y=1+\operatorname{rank}T(y)
        =s-\dim\ker(T(y)^T),\qquad
      T(y)=\begin{pmatrix}(L_1+J_1^T y)^T\\
                     \vdots\\ (L_r+J_r^T y)^T\end{pmatrix},   \tag{2}
\]
where T has r rows and s columns, and the kernel in (2) is a real subspace of R^r. This is precisely the full-frame square completion of158; the first v-dependent linear square has an independent v coefficient, with remaining squares represented by T. Interior PSD rays have full rank s+1.

For \(\alpha\in\mathbb R^r\) define \(J(\alpha)=\sum_j\alpha_j J_j\) and \(L^T\alpha=\sum_j\alpha_j L_j\). Anticommutation and skew orthogonality give \(J(\alpha)^2=-|\alpha|^2 I\). Thus for every nonzero α the equation
\[
 T(y)^T\alpha=L^T\alpha+J(\alpha)^T y=0
\]
has the **unique** real y
\[
                  Y([\alpha])=-\frac{J(\alpha)L^T\alpha}{|\alpha|^2},
                \qquad [\alpha]\in\mathbb{RP}^{r-1}.            \tag{3}
\]
This is a continuous real rational homogeneous-quadratic map of projective space, with nonvanishing denominator. For each y,
\[
                     Y^{-1}(y)=\mathbb P(\ker T(y)^T),          \tag{4}
\]
where projectivization of the zero space means the empty fiber. Consequently the full set of boundary PSD rays of rank ≤s−1 (other than the separately known U ray, which has rank s) is exactly the compact image of this projective map in the finite y-chart (1). The rank of every such ray is determined by the dimension of its projective linear fiber. More explicitly, a nonempty projective fiber of dimension h corresponds to rank \(s-h-1\). This is an exact rank stratification, not just a set inclusion.

One may also identify the full normalized boundary ray space of the Lorentz cone with \(S^s\), with the c=0 ray the single point omitted by the affine y-chart. The nontrivial lower-rank locus stays away from that point since (3) has compact image; rank claims below do not require this compactification.

## 2. Exact topological trichotomy in the quaternion case

Take s=4,r=3. For definiteness identify R⁴ with the real quaternions and J_1,J_2,J_3 with left multiplication by i,j,k, although the statements about a fixed full frame use only its defining identities. Let the L_j be arbitrary. Here the incidence source of (3) is the real projective plane RP².

**Theorem.** Exactly one of the following three cases occurs:
1. Y is constant. The lower-rank PSD boundary locus (rank≤3) consists of one ray of rank one. Every other boundary ray has rank four.
2. Y is nonconstant and noninjective. Exactly one fiber is a full projective line RP¹. Every other nonempty fiber is a singleton. The lower-rank PSD boundary locus is homeomorphic to S², with one ray of rank two at the collapsed fiber and all other rays of rank three. Every boundary ray outside that locus has rank four.
3. Y is injective. It is a smooth embedding of RP² in the finite y-chart R⁴. The lower-rank PSD boundary locus is this embedded projective plane, entirely of rank three. Every other boundary ray has rank four.

The topological locus is a subset of the actual PSD ray space of the represented quadratic forms, not of physical points of the ordinary-ball chart.

To prove completeness, use (4): every nonempty fiber is a projective linear subspace, hence a singleton, a line, or all of RP². The last implies constant Y and rank one by (2). If Y is nonconstant then there cannot be two different projective line fibers: any two projective lines in RP² intersect, whereas distinct-value fibers of a function are disjoint. Nor can there be two distinct lines with the same value without the fiber being all of RP², since the underlying two-dimensional vector subspaces together span R³. Thus there is at most one line fiber. A noninjective Y must have a line fiber by (4), and it is therefore exactly the sole nonsingleton fiber. Equation (2) identifies all the stated ranks.

In the one-line case, the image is homeomorphic to the topological quotient \(RP^2/RP^1\): equivalence classes are exactly that one collapsed line and all other singletons, and the continuous map from the quotient to its image is a bijection from a compact space to a Hausdorff space. This quotient is S². For example move the chosen projective line by an invertible real linear transformation to the usual projective line in the standard disk-with-antipodal-boundary representation of RP². Collapsing the entire projective line then collapses the whole disk boundary to a single point, giving D²/∂D²≅S². In the injective case compactness already yields a topological embedding; smooth immersion is verified in §3. The constant case is immediate.

## 3. A finite exact algebraic test for the projective-plane branch

Write the map (3) in linear Veronese notation:
\[
 Y([\alpha])=\mathcal A(\alpha\alpha^T/|\alpha|^2),\qquad
 \mathcal A:\operatorname{Sym}_3\longrightarrow\mathbb R^4,\quad
 \mathcal A(H)=-\sum_{i,j=1}^3 H_{ij}J_i L_j .
\]
Let \(\mathcal A_0\) be the restriction to the five-dimensional trace-zero symmetric matrices. This is a concrete 4×5 real matrix in any chosen basis, computable from the original three residual vectors and the given fixed J_i. Then
\[
                       Y\text{ is injective}\quad
                      \Longleftrightarrow\quad
                     \operatorname{rank}\mathcal A_0=4.       \tag{5}
\]

First, noninjectivity is equivalent to the kernel of \(\mathcal A_0\) containing a *nonzero singular* matrix. Indeed equal values at distinct projective unit vectors α,β yield the nonzero trace-zero symmetric difference \(\alpha\alpha^T-\beta\beta^T\), of rank two. Conversely a real nonzero singular trace-zero symmetric 3×3 matrix has rank exactly two (rank one would have nonzero trace), with nonzero eigenvalues λ and −λ and orthonormal eigenvectors α,β. Dividing by λ makes it the difference of their rank-one projectors, so membership in the kernel yields Y([α])=Y([β]).

If \(\operatorname{rank}\mathcal A_0<4\), its kernel has dimension≥2. Choose a two-dimensional real linear subspace of its kernel. On its unit circle the determinant is a continuous odd homogeneous cubic. It either vanishes identically, or takes opposite nonzero values at an antipodal pair, so by the intermediate value theorem it vanishes at some point of that circle. This is a nonzero singular matrix, forcing noninjectivity.

Conversely if Y is noninjective, some fiber contains two independent directions and thus contains the entire projective line of their real span V by (4). Therefore \(\mathcal A\) is constant on all the unit rank-one projectors from V. Differences of these projectors span the two-dimensional space of symmetric trace-zero matrices on the plane V: in an orthonormal basis e,f of V, take \(ee^T-ff^T\) and the difference of projectors for \((e+f)/\sqrt2\), \((e-f)/\sqrt2\), namely \(ef^T+fe^T\). These are independent kernel elements of \(\mathcal A_0\). This forces rank≤3. Together these implications give (5). In particular the special Clifford-induced structure ensures that when \(\mathcal A_0\) has maximal rank four its one-dimensional kernel is generated by a nonsingular trace-zero symmetric matrix; the pathological singular one-dimensional kernel of an arbitrary linear map cannot occur here.

For completeness, in that maximal-rank branch Y is a smooth immersion. Represent tangent directions at [α] by h⊥α for a unit α. The derivative is \(\mathcal A_0(\alpha h^T+h\alpha^T)\), a nonzero output for all h≠0 because that matrix is nonzero trace-zero rank two and the kernel has no such matrices. Together with the compact injective smooth map this establishes a smooth embedded RP² as asserted in case3.

This is an exact finite algebraic decision procedure, without discretization of the continuum of ellipsoid parameters or any need to reconstruct all PSD extremal rays first.

## 4. Canonical block congruence is exactly the noninjective branch

We now prove that within this quaternion residual family, the property of being linearly congruent to *some* canonical real norm-composition block model (with **any denominator split**) is equivalent to Y being noninjective. This is stronger than just the one direction obtained from the minimum PSD rank obstruction in158.

If Y is injective, all nonzero PSD ranks are ≥3 by §2 (indeed rank3 is attained). But any canonical norm-block space in source dimension five has two nonzero pure squared-norm PSD forms with ranks summing to five, so one rank≤2. Rank and positivity are invariant under invertible linear congruence. Hence this injective branch is genuinely noncanonical under all splits.

Suppose instead that some boundary ray \(Q_{y_0}\) has rank≤2, as guaranteed in the other two cases of §2. Make the explicit invertible linear source shear
\[
                v'=v+y_0\cdot u,\qquad
                L'_j=L_j+J_j^T y_0.
\]
Let \(\ell'_j=L'_j\cdot u\) and define the transformed residual expressions
\[
                    E'=(v')^2+\sum_j(\ell'_j)^2,\qquad
                  F'=u v'+\sum_j\ell'_j J_j u .
\]
The exact full-frame orthogonal projection identity for every u is
\[
       u(y_0\cdot u)+\sum_j J_j u\,(y_0\cdot J_j u)
                                      =|u|^2 y_0 .             \tag{6}
\]
For u≠0 this is the orthogonal expansion of y_0 in the full frame \(u,J_1u,J_2u,J_3u\), all of common norm |u|; for u=0 both sides vanish. Completing the squares from158, or directly expanding, now gives
\[
                      E'=Q_{y_0}=|y_0|^2 U+E+2y_0\cdot F,
                        \qquad F'=F+U y_0.                     \tag{7}
\]
The tuples (U,E,F) and (U,E',F') undergo invertible linear change of feature coefficients: recover F=F'−U y_0 and then E=E'−|y_0|^2 U−2y_0·F. Hence this transformation preserves the entire quadratic space W, in the new linearly sheared source variables; it is not just an equivalence of isolated PSD rays.

By (2), \(\operatorname{rank}(L'_1,L'_2,L'_3)\) equals rank Q_{y_0}−1.

* If the ray has rank one, all L'_j are zero. Then W is exactly the canonical scalar multiplication block space \(\operatorname{span}(|u|^2,(v')^2,u_i v')\), denominator split (4,1).
* If the ray has rank two, the three L'_j span one nonzero linear form: write \(L'_j=\eta_j L_*\) with fixed nonzero L_* and nonzero vector η∈R³. Put \(J_*=\sum_j\eta_j J_j/|\eta|\); it is skew-orthogonal by the Clifford identities. The transformed residual satisfies
\[
            E'=(v')^2+|\eta|^2(L_*\cdot u)^2,\qquad
            F'=u v'+|\eta|(L_*\cdot u)J_* u.
\]
This is precisely the one-J model of158, with nonzero residual linear form \(|\eta| L_*\cdot u\). Its explicit linear re-splitting in §1 of158 makes it a canonical norm block space with split (2,3), still optimal (norm multiplication output dimension four).

Thus both noninjective cases are genuinely canonical under a permissible split. Conversely the rank argument already showed the injective case cannot be. This establishes the promised classification.

More fully, all quaternion residual W have one of these three intrinsic canonical/noncanonical types:
\[
\begin{array}{c|c|c}
\text{lower-rank PSD locus} &\min_{q\ne0,\ q\succeq0}\operatorname{rank}q
                                      &\text{block congruence}\\ \hline
\{\mathrm{point}\} &1 &\text{canonical split }(4,1)\\
S^2                 &2 &\text{canonical split }(2,3)\\
RP^2                &3 &\text{none at any split}.
\end{array}
\]
The rank-four test (5) decides the third branch immediately; distinguishing the first two can also be done by whether \(\mathcal A_0=0\) (constant Y because differences of rank-one projectors span the trace-zero space). The table classifies these three types, not all congruence moduli of the noncanonical branch.

## 5. Scope and mathematical connection

Each original W here has source dimension five, k=6 and exact continuous ordinary-ball lift at minimal physical dimension ten, with k the globally least nontrivial source quadratic dimension from156. The cone in all three families has exactly the *same* Lorentz coefficient inequality. In marked contrast, the represented rank-three-or-less boundary locus switches its topology from a point to a two-sphere to a smoothly embedded real projective plane. This topology is congruence-invariant because a source congruence transports its PSD rays and preserves their matrix ranks continuously and bijectively. The difference is not an arbitrary choice of normalization and directly distinguishes canonical from all-split noncanonical examples in this family.

For higher full frames, (3),(4) remain exact and link lower-rank PSD strata to images of projective spaces via maps with projective linear fibers. The simple RP² trichotomy uses that two projective lines in RP² necessarily intersect; in larger dimension disjoint fibers are possible. No analogous topological classification in dimension eight or beyond is asserted. Nor do we assert every continuous optimal W in source dimension five is of this residual form. Those broader questions concern intrinsic moduli of norm composition and spectrahedral rank stratification.

The native controls evaluate exact projective kernel equations, real PSD boundary quadratic-form ranks and shear equivalence, and the rank-four Veronese test for representatives of all three branches. The topology and canonical equivalence are proved above; finite tests do not replace their universal arguments.
