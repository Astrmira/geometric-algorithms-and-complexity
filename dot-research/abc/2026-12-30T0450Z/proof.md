
# A precision-free coalescing-key extension of the bounded-curve terminal regime

The previous bounded-curve result for the ten-equation mean first-moment problem allows any four actual weighted anchors whose two transverse coordinates have uniformly bounded coefficients in the local basis \((1,t,L,tL)\), \(L=t^2+\|Y\|^2\). Its elementary cubic-scale sufficient condition used separated longitudinal keys. That separation is unnecessary when the transverse anchor shape has bounded discrete third divided differences. In particular this closes smooth aligned anchor degenerations with arbitrarily tiny relative longitudinal distances, including triple coalescence.

## 1. The precise additional condition

In the fixed stereographic chart of the preceding result, let the four distinct keys be
\[
                    t_0<t_1<t_2<t_3,\qquad |t_j|\le D,
\]
where one of the keys equals zero, its anchor is the north pole, and that anchor has \(Y=0\). Here \(D\to0\); it can be any uniform chart radius comparable to or bounding the physical anchor diameter. Assume the vector Newton divided differences of \(Y_j\in\mathbb R^2\) of orders one, two and three have norm at most a fixed \(K\), for every consecutive key subsequence of the relevant length. This includes all the consecutive subsets used below. It implies \(\|Y_j\|\le 2KD\) by summing first differences from the zero key. There is **no positive lower bound on any key gap**.

An equivalent useful sufficient geometric formulation is that the four anchors lie on one local graph \(Y(t)\) having a fixed bound on its \(C^3\) norm over the key interval, with \(Y(0)=0\): by the standard divided-difference mean-value formula each scalar component's \(j\)-th difference has magnitude at most \(\sup |Y^{(j)}|/j!\). This is a condition only on the four chosen actual anchors, not a pre-assumption that all stock points lie on that graph.

## 2. Newton normalization and exact determinant identity

Write \(f[t_i,\ldots,t_j]\) for a divided difference. Define
\[
 a=L[t_0,t_1,t_2],\qquad
 b=L[t_0,t_1,t_2,t_3],\qquad
 c=L[t_0,t_1].
\]
The divided-difference product rule for scalar functions is
\[
 (fg)[t_i,\ldots,t_j]
   =\sum_{\ell=i}^{j} f[t_i,\ldots,t_\ell]\,g[t_\ell,\ldots,t_j].
                                                        \tag{1}
\]
It also holds for the Euclidean inner product by summing coordinate identities.

For \(L=t^2+Y\cdot Y\), the polynomial part has divided differences \(t_0+t_1,1,0\) of orders one, two, three respectively. The order-one \(Y\)-product terms are \(O_K(D)\). The order-three terms are uniformly \(O_K(1)\), because all factors are either a bounded divided difference or an \(O_K(D)\) value. For the order-two terms, the two extreme product-rule summands contain an \(O_K(D)\) value. The middle term is \(U\cdot V\), where \(U=Y[t_0,t_1]\) and \(V=Y[t_1,t_2]\); by the divided-difference recursion
\[
         V-U=(t_2-t_0)Y[t_0,t_1,t_2],
\]
and so \(U\cdot V\ge -2K^2D\). It follows that
\[
                a\ge1-O_K(D),\qquad |a|+|b|\le C_K,\qquad |c|\le C_K D.       \tag{2}
\]

Transform the four interpolation rows from values to successive Newton divided differences at initial key groups. This operation is invertible for distinct real keys, regardless of their gaps. The first two columns corresponding to \(1,t\) have zero entries in rows of order two and three. By (1),
\[
       (tL)[t_0,t_1,t_2]=t_2a+c,\qquad
       (tL)[t_0,t_1,t_2,t_3]=t_3b+a.
\]
Therefore the last two columns in the last two rows give the exact two-by-two block
\[
 M=\begin{pmatrix}a&t_2a+c\\ b&t_3b+a\end{pmatrix},
 \qquad
 \boxed{\det M=a^2+(t_3-t_2)ab-bc.}                              \tag{3}
\]
All matrix entries are bounded uniformly in the key spacings. By (2) and \(|t_3-t_2|\le2D\), the determinant is bounded below by a positive constant for sufficiently small \(D\) depending on \(K\) alone; for example it tends to at least one in the lower consistently bounded estimate as \(D\to0\). Thus \(\|M^{-1}\|=O_K(1)\). The original interpolation matrix is invertible because the first two columns in the first two Newton rows give a nonsingular two-by-two block of determinant one.

## 3. Bounded transverse coefficients and linear strong nets

Solve
\[
           Y_j=A+B t_j+C L_j+E t_j L_j
\]
for vector coefficients \(A,B,C,E\in\mathbb R^2\). The last two Newton rows have right-hand sides \(Y[t_0,t_1,t_2]\) and \(Y[t_0,t_1,t_2,t_3]\), of norm at most \(K\). Formula (3) gives \(\|C\|+\|E\|=O_K(1)\). Substitute into the order-one row; its \(t\) coefficient is one, its constant coefficient zero, and the remaining entries bounded by the product-rule estimates. Thus \(\|B\|=O_K(1)\). At the zero key both \(L\) and \(Y\) are zero, giving \(A=0\) exactly. We have obtained the previous bounded-curve hypothesis without a lower key-gap bound.

The weighted actual-anchor reconstruction and fixed-format curve theorem now imply a linear strong net \(O_{C,K}(R)\) for all separated affine tests of the full ten-equation stock. In particular the conclusion holds when two pairs of anchor keys coalesce, or three keys coalesce at arbitrary relative speed, provided their discrete smoothness remains bounded. As before a fixed lower anchor diameter is already covered by the noncollapse theorem; we used small \(D\) only to obtain a uniform determinant in the collapsing chart.

This does not treat arbitrary aligned coalescence. Bounded first key slopes alone cannot force bounded higher differences. The regularity assumption is substantive; the theorem does not assert that all four-anchor data satisfy it, nor does it claim the unrestricted ten-equation endpoint.

## 4. Independent exact interpolation controls

The exact BigInt rational control evaluates actual \(S^3\) anchors with chart extent \(D_0=2^{-8}\), keys \((0,h,D_0-h,D_0)\) at \(h=2^{-120}\), and \((0,h,2h,D_0)\) at \(h=2^{-200}\). The transverse graph is
\[
                  Y(t)=(t^2+t^3/2,\ -t^2/3+t^3/5).
\]
These are not fixed-separated keys. The raw value interpolation determinant is nonzero, and the Newton-normalized block determinants, downward-rounded to six decimal places only for reporting, are respectively \(1.000034\) and \(1.000017\). Both exact maximum interpolation coefficients are below 3. The direct rational value solve and independently transformed divided-difference solve agree coefficient by coefficient.

A rough third bank at \(h=2^{-80}\) uses the triple-coalescent keys and adds \(h\) to just the first transverse component at the second key. It remains actual spherical data, has a nonzero raw interpolation determinant, but its normalized determinant is negative and near zero and the solved coefficient norms exceed \(10^{40}\). Thus the bounded smoothness criterion is not implied by longitudinal coalescence or small transverse point positions. This is a method control, not a net lower bound.

The replay checks 12 actual sphere points, 24 coefficient comparisons, 24 evaluations of the literal vanishing interpolation numerators and 24 exact product divided-difference identities. These controls audit the anchor interpolation mechanism only. The previous curved-terminal replay separately checked actual weighted max-volume selections and the off-anchor physical error and root-bracket steps; no such selection is asserted for this standalone extreme-gap interpolation bank.

