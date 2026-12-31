# Optimal quadratic spaces which really are noncanonical under every denominator split, and the exact re-splitting of the one-complex-twist example

This packet first gives the precise alternate canonical split for the single-J example in 157, then proves that the stronger split-independent canonical conjecture nevertheless fails. The counterexample is a genuine continuous exact ordinary-ball chart at the minimal finite dimension, with globally smallest nontrivial W dimension in source dimension five.

## 1. The one-J deformation is canonical after changing the denominator split

Let s≥4 be even, J skew-orthogonal on R^s, and ℓ_0(u)=L·u with L≠0. The one-J space of157 is
\[
 W=\operatorname{span}\{|u|^2,\ v^2+\ell_0(u)^2,\ u_i v+(Ju)_i\ell_0(u):i=1,\ldots,s\}.
\]
It is genuinely not congruent to a canonical block space for the *specified* split (s,1) (the rank-one obstruction of157), but there is an explicit congruence to another split.

Choose an orthonormal real coordinate system with L=l e_1, l=|L|>0, and J on the first two coordinates given by (Ju)_1=-u_2, (Ju)_2=u_1. This follows by taking e_2=Je_1, since J²=-I; the orthogonal complement of their span is J-invariant, denote its restricted skew-orthogonal matrix by J'. Taking v scalar, set
\[
 w_0=v,\qquad w_1=l u_1,\qquad
 z_2=u_2-v/l,\qquad z_i=u_i\ (3\le i\le s).
\]
This is an invertible linear change of the s+1 source coordinates, with w∈R² and z∈R^{s-1}. Define Q=|w|² and
\[
 B(w,z)=(-w_1z_2,\ w_0z_2,\
                    w_0(z_3,\ldots,z_s)+w_1J'(z_3,\ldots,z_s)).
\]
The normed multiplication identity is exact:
\[
 |B(w,z)|^2=|w|^2 z_2^2+
  (w_0^2+w_1^2)|(z_3,\ldots,z_s)|^2=|w|^2|z|^2 .
\]
Its s component forms are independent: the first two have independent monomials w_1z_2 and w_0z_2, and the others have distinct monomials w_0z_i for i≥3.

The original second quadratic is Q. Direct substitution shows the original mixed-deformed forms obey
\[
 F_1=B_1,\qquad F_2=B_2+Q/l,\qquad F_i=B_i\ (i\ge3),
\]
and
\[
 |u|^2=|z|^2+2B_2/l+Q/l^2 .
\]
Thus the *entire* original space is exactly
\[
                  W=\operatorname{span}\{Q,|z|^2,B_1,\ldots,B_s\}
\]
in the new linear coordinates. Consequently the canonical construction of156,
\[
 X'(w,z)=\frac{(|w|^2-1,2w,2z,2B(w,z))}{1+|w|^2},
\]
is a second genuine continuous exact chart, now with denominator quadratic rank two (kernel dimension s−1), into the **same minimal physical dimension** 2s+2. Its real normed multiplication is size (2,s−1,s). Since s−1 is odd, its output cannot be s−1: such a multiplication would give an invertible real skew-symmetric odd-square coefficient matrix by the argument of156. Hence p_min(2,s−1)=s, the exhibited chart is also optimal for its new split. This fully explains why failure of same-split canonical congruence does not alone disprove the stronger split-independent conjecture.

## 2. Clifford residual construction, with strict ordinary-ball signs

The preceding re-splitting does not generalize to all deformations. We start with a general exact construction. Suppose u∈R^s, v∈R, and there are r skew-orthogonal real matrices J_1,...,J_r on R^s which anticommute pairwise: J_i J_j=-J_j J_i for i≠j. Let ℓ_j(u)=L_j·u be arbitrary real linear forms (zero is allowed). Put
\[
 U=|u|^2,\quad E=v^2+\sum_j\ell_j(u)^2,\quad
 F(u,v)=uv+\sum_j\ell_j(u)J_j u,\qquad
 W=\operatorname{span}\{U,E,F_1,\ldots,F_s\}.                 \tag{1}
\]
Because (u,J_1u,...,J_ru) are orthogonal vectors of equal norm (the anticommutation makes J_i^T J_j skew-symmetric, and J_i itself is skew-symmetric), one has
\[
                              |F(u,v)|^2=U E.                  \tag{2}
\]
The s mixed-degree blocks u_iv are independent, E has nonzero pure v² block, U is nonzero pure u², so dim W=s+2. It contains the positive definite U+E. Its source dimension is m=s+1 and its minimal physical target dimension from154 is 2s+2.

Choose a constant C>0 and an invertible real R with
\(R^T R=C I+\sum_jL_jL_j^T\). Define
\[
 d=1+U,\qquad\Lambda=(F,v,\sqrt C,Ru),\qquad X=\Lambda/d .
\]
Here d denotes the homogeneous denominator, not physical dimension, and Lambda has exactly 2s+2 spatial components. Equation (2) gives the exact identity
\[
 |\Lambda|^2=U E+v^2+C+C U+\sum_j\ell_j^2
                           =(1+U)(E+C)=d(E+C).
\]
Thus the homogeneous polynomial coordinates (d,Lambda,E+C) form a full basis of the source feature space: recover 1 from the nonzero constant numerator coordinate, all original linear coordinates from v and Ru, every full quadratic feature of (1) from d,E+C,F. This is a nonsingular homogeneous Lorentz-null map. In particular the actual physical points are distinct, since the constant numerator divided by d recovers d, and the linear groups then recover u,v.

For absolute clarity about real ball membership, take the power of **any genuine positive definite source W-ellipsoid**
\[
 q=aU+cE+b·F+D·u+Gv+H .
\]
Positive definiteness forces c>0 by restricting to u=0. Its physical power after coordinate transformation is
\[
 q/d=a+c|X|^2+b·X_F+D·R^{-1}X_u+G X_v+
                    (H-a-cC)X_{\sqrt C}/\sqrt C.
\]
Therefore q/(cd) is the actual sphere-normalized power with positive quadratic coefficient one. Its radius² is positive since the genuine source ellipsoid contains a point with q<0; d,c are positive, so the ordinary sphere power is negative there. Interior, exterior, and boundary signs agree exactly and everywhere. There is no finite-bank approximation, limiting radius or wrong exterior orientation in this chart. It attains k=s+2=p_min(s,1)+2, the sharp dimension from156.

## 3. The exact positive cone as a matrix-rank diagnostic

The following computation applies to (1), with no assumption about `L_j` beyond reality. Write a homogeneous quadratic form in W as
\(q_2=aU+cE+b·F\). If it is PSD then c≥0 by restriction to u=0. If c=0 PSD forces b=0: otherwise for a fixed u with b·u≠0 the expression is affine in v with nonzero slope and takes negative values. In that case PSD iff a≥0, with nonzero rank s when a>0.

Suppose c>0. Complete all the squares using the orthogonality of b,J_1^T b,...,J_r^T b. For b≠0 let P_b denote orthogonal projection onto their span, of dimension r+1. Then
\[
 \begin{split}
 q_2={}&c(v+b·u/(2c))^2+
 c\sum_j(\ell_j(u)+(J_j^T b)·u/(2c))^2\\
 &+a|u|^2-\frac{|b|^2}{4c}|P_b u|^2 .                         \tag{3}
 \end{split}
\]
If b=0 interpret the last term as zero. The condition a≥|b|²/(4c) suffices for PSD by (3). It is necessary: if b≠0 and a<|b|²/(4c), choose a nonzero u in the (r+1)-dimensional image of P_b simultaneously annihilating the r homogeneous linear forms in the sum of squares. This is possible by rank-nullity, irrespective of L_j. Take v to cancel the first square. Then q₂<0. If b=0 and a<0 simply choose a nonzero u in the common kernel of the r L_j; r≤s−1 by the orthogonal family property. Thus the exact PSD parameter cone is
\[
                         a,c\ge0,\qquad 4ac\ge |b|^2.          \tag{4}
\]
It is a full Lorentz (second-order) cone in coefficient dimension s+2. But its realization as a spectrahedral cone is *not* determined solely by this parameter cone: the rank of the represented matrices also matters.

The particularly useful case r=s−1 makes P_b=I for b≠0. For b=0 the same final expression is valid. Then for c>0, with Δ=a−|b|²/(4c),
\[
 q_2=c(v+b·u/(2c))^2+
  c\sum_{j=1}^{s-1}(\ell_j(u)+(J_j^T b)·u/(2c))^2+\Delta |u|^2.
                                                                    \tag{5}
\]
For Δ>0 the form is positive definite. At Δ=0 its rank is exactly
\[
  1+\operatorname{rank}\begin{pmatrix}
          (L_1+J_1^Tb/(2c))^T\\
                    \vdots\\
          (L_{s-1}+J_{s-1}^Tb/(2c))^T
                          \end{pmatrix}.                       \tag{6}
\]
Indeed the first square has a nonzero v coefficient and all remaining affine-in-u homogeneous linear squares have zero v coefficient. The matrix of a real homogeneous sum of squares has rank equal to the rank of the rows of linear forms, as follows from equality of their common kernels. This yields the exact rank stratification in terms of an affine matrix pencil for this branch, not a sampled test.

## 4. A globally optimal source-dimension-five counterexample under *every* split

Identify R⁴ with the quaternions H, endowed with the standard Euclidean real basis (1,i,j,k) and the conventional i j=k, j k=i, k i=j. Take s=4,r=3, with J_1,J_2,J_3 left multiplication by i,j,k respectively. These are real skew-orthogonal and pairwise anticommute. Choose the specific coefficient vectors
\[
                       L_1=0,\quad L_2=A\,1,\quad L_3=A\,k,
                 \qquad A=3/4 .
\]
They are allowed in (1), and R can be the explicit rational matrix diag(5/4,1,1,5/4) when C=1. Therefore this is a genuine rational-coordinate lift of dimension physical 10 for source dimension m=5 and quadratic dimension k=6. The chart is optimal for denominator rank4 by156. It is even globally nontrivial dimension-optimal in source dimension five: by156 any split would require p≥4 (the only smaller possible p=3 has an odd square operand and an orthogonal pair, which is impossible), so k≥6.

We now prove the invariant ruling out **all** canonical blocks, independently of denominator split. Every nonzero PSD form in this W has rank at least three. By §3, the c=0 nonzero PSD cases have rank4, and Δ>0 cases have rank5. For c>0 and Δ=0, let the quaternion y=b/(2c). Because J_j^T is left multiplication by the negative corresponding imaginary unit, the rows in (6), identified with quaternions, are
\[
                         -i y,\qquad A-j y,\qquad A k-k y .
                                                                    \tag{7}
\]
If y=0 the last two rows are real-linearly independent. If y≠0 the first row is nonzero. Were the row rank at most one, there would be real t,h with
\[
        A-j y=-t i y,\qquad A k-k y=-h i y .
\]
The first equality gives \(A=(j-t i)y\). Since
\((j-t i)^2=-(1+t^2)\), its nonzero quaternion inverse yields
\[
                 y=\frac{A(t i-j)}{1+t^2}.
\]
The second equality would then require
\[
        A k=(k-h i)y
              =\frac{A}{1+t^2}(t j+i+h t+h k).
\]
But its right side has nonzero i-component A/(1+t²)>0, whereas the left side A k has i-component zero. Contradiction. Thus (7) always has rank at least two, and (6) proves the rank≥3 assertion for every PSD form at Δ=0. In fact rank3 is attained at a=0,b=0,c>0, where E=v²+A²u_1²+A²u_4².

For any canonical block model \(W_B=\operatorname{span}(|w|^2,|z|^2,B_1,...,B_p)\) on R⁵, both split dimensions are positive and sum to five. At least one dimension is ≤2, so the corresponding pure squared norm is a nonzero PSD form of rank ≤2. Such a rank is impossible in the above deformed W. A linear congruence preserves ranks and positive semidefiniteness, hence preserves the least positive PSD rank of a subspace. Translations affect only lower-degree terms. Consequently this W is not linearly congruent to **any** canonical norm-composition block space on R⁵, at **any** split or output dimension. This is the stronger genuine counterexample that the single-J model could not give.

## 5. Structural meaning

The exact extremal dimension reduction of156 remains sharp; however the set of individual optimum subspaces is strictly richer than all canonical normed multiplication block spaces, even without fixing the denominator rank. The canonical square-output theorem in157 also remains sharp; the new example is rectangular in its actual denominator split.

The mechanism is different from merely perturbing a coordinate system. Real quaternion/Clifford multiplication supplies several orthogonal residual quadratic fields, keeping an exact degree-four norm identity. The resulting W has the same Lorentz PSD coefficient cone (4) as certain canonical spaces, but a genuinely different physical rank stratification of that cone. The least positive PSD rank is an intrinsic invariant and is what excludes *all* canonical splits. This is a concrete connection between ordinary-ball exact geometry, norm composition, spectrahedral representations of the second-order cone, and real algebraic matrix-rank geometry.

No general classification of optimal W or of all Lorentz-cone spectrahedral representations is claimed. In particular arbitrary optimal W need not arise by (1); the theorem proves explicit genuine nonlinear graph-deformations and their structural distinction. A deeper precise question is whether the set of all such optimal physical subspaces can be understood by intrinsic rank stratifications of convex cones, with the normed-multiplication coefficient algebra specifying both dimension and topology of that stratification.

## 6. Independent controls

The native checks separately replay the alternate canonical split with exact rational coordinates, both quadratic feature directions and genuine canonical ordinary sphere powers. They then check the quaternion deformed example's exact orthogonality and SOS, full homogeneous basis, genuine PD source ellipsoid to true real ordinary ball signatures, and PSD boundary rank computations at exact rational banks (including the explicit contradiction family). The analytical rank proof in §4, not finite sampling, excludes all canonical splits.
