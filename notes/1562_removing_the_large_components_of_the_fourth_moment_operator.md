# 1562　去掉四阶矩算子的大分量，分离解数的对数降到维数的 $6/13$ 次幂

2026-12-25 UTC · 手册第 2 问的计数路线 · [局部二次式](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english) · [加权矩](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md#english) · [English proof](#english)

<a id="main"></a>
## 1　一个有精度条件的计数定理

在 $d$ 维实 Hilbert 空间中考虑取值于若干个 $L^2$ 空间的齐次二次方程。每个分量是固定项数的两个线性读数的乘积之和，读数的 $L^6$ 范数受控。在每个候选方向上，除固定维数外，方程的一阶导数都有一致下界。对于两两内积一致趋零的单位向量，如果每个方程误差至多 $d^{-C}$，则对任意 $\beta>6/13$，取充分大的固定 $C=C(\beta)$ 后，
$$
                    \log \#\{\text{候选方向}\}=O(d^\beta\log(2d)).
$$
新的一步是为方程选左逆时，允许去掉公共四阶矩算子的少数大分量。方程本身仍在原来的方向上检验。因而去掉分量时只需损失小常数，不会将假设中的多项式精度换成常数精度。

<a id="english"></a>
# Counting nearly orthogonal solutions by removing large fourth moment components

**Abstract.** We count nearly orthogonal approximate solutions of homogeneous quadratic systems with a uniform derivative bound apart from a bounded number of directions. For systems represented by products of linear maps into $L^6$, a fourth moment operator gives an exponent $6/13$ in the logarithm of the count. Only the left inverse is modified when large components of this operator are removed.

## 1. Statement

Let $E$ be a real Hilbert space of dimension $d\to\infty$. Let $B:E\times E\to\mathcal H$ be symmetric bilinear, where $\mathcal H$ is an orthogonal sum of a bounded number of real $L^2$ spaces of probability measures. In each summand $B(v,w)$ is a sum of boundedly many terms
$$
                           (J_1v)(J_2w)
$$
with linear maps of uniformly bounded norm into $L^6$. Bounded scalar coefficients are allowed. All spaces and maps may vary with $d$.

Consider finite lists $\mathcal X$ of unit vectors with
$$
               \max_{x\ne y}|\langle x,y\rangle|=o(1).
$$
At each $x$ let $B_x h=B(x,h)$. Suppose that on $x^\perp$ at most $k$ singular values of $B_x$, counting zeros with their multiplicities on the domain, are below $c$. Here $k$ and $c>0$ are fixed.

**Theorem 1.** For each $\beta>6/13$ there is a constant $C$ such that if $\|B(x,x)\|\le d^{-C}$ for every entry then
$$
                       \log|\mathcal X|=O(d^\beta\log(2d)).
$$
For exact zeros or errors smaller than every inverse power the exponent is $6/13+o(1)$. With no exceptional directions, $k=0$, one may replace $6/13$ by $3/7$.

We give the proof including the modification in the last statement. The argument does not require that all unit solutions belong to the list.

## 2. A common choice of large components

For $b\in E$ let $T_b$ be the trilinear form
$$
                 T_b(h,v,w)=\langle B(b,h),B(v,w)\rangle .
$$
Regard $b\mapsto T_b$ as a linear map $\mathcal T$ into the space of coefficient tensors with Hilbert--Schmidt norm. We have
$$
                   \|\mathcal T^*\mathcal T\|_{\rm HS}^2=O(d^3).       \tag{1}
$$
Indeed, for one of the terms write the four maps as $J_0,J_1,J_2,J_3$. With $e_i$ an orthonormal basis put
$$
             L_j(s,t)=\sum_i J_je_i(s)J_je_i(t).
$$
Integrating in $t$ first and using the triangle inequality in $L^3$ yields $\|L_j\|_{L^6}\le C_1\sqrt d$. The Gram operator for this term is $J_0^* R J_0$ where $R$ has kernel $L_1 L_2 L_3$. Its Hilbert--Schmidt norm is $O(d^{3/2})$ by Hölder. For a fixed number $b_0$ of terms the full Gram operator is bounded in positive semidefinite order by $b_0$ times the sum of their Gram operators, giving (1).

For $0<\alpha<1$ let $P$ project onto the eigenvectors of the Gram operator above $d^{3/2-\alpha/2}$. Thus
$$
                 \dim PE=O(d^\alpha),\qquad
       \|T_{(I-P)x}\|_{\rm HS}^2\le d^{3/2-\alpha/2}.                 \tag{2}
$$
Fix a sufficiently small constant $\rho>0$. Entries with $\|Px\|>\rho$ number at most $\exp(O_\rho(d^\alpha))$. To see this, cover the unit ball in $PE$ by balls of radius $\rho/4$. Any ball containing such an entry and used for these entries gives a unit direction whose inner product with every such entry in it is at least $\rho/2$, by taking the direction of the center. The squared norm of the mean of $h$ different entries is at most $1/h+o(1)$. This bounds the occupancy by a constant.

## 3. A left inverse at one remaining direction

Fix $x$ with $\|Px\|\le\rho$. Use the orthogonal singular decomposition $x^\perp=U\oplus G$ of $B_x$ at threshold $c$, with $G$ the small part. In the output space let $Q$ project off $B_x G$, so $Q B_x=B_x$ on $U$ and $Q B_x=0$ on $G$. Define
$$
                 S=Q B_{(I-P)x}|_U,\qquad
                 M=S^* B_x|_U .
$$
The bilinear norm of $B$ is uniformly bounded by Hölder. Thus $M$ differs by $O(\rho)$ in operator norm from the Gram operator of $B_x|_U$, which is at least $c^2 I$. Choose $\rho$ small enough that $\|M^{-1}\|\le 2/c^2$.

For $y=tx+z$ with $z\perp x$, apply $M^{-1} S^*$ to
$$
          B(y,y)=t^2 B(x,x)+2t B_x z+B(z,z).
$$
We obtain the local relation of [Note 1561](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english) with error $O(d^{-C})$, where
$$
          D_x^*(v\otimes w)=-\tfrac12 M^{-1} S^* B(v,w)
                               \qquad(v,w\in x^\perp).               \tag{3}
$$
The accuracy comes from $B(x,x),B(y,y)$ alone. In particular there is no residual proportional to $\rho$.

The tensor in (3) satisfies the weighted inequality (1) of [Note 1560](1560_choosing_the_next_tensor_slot_by_a_positive_matrix.md#english). First ignore the projection $Q$. Each term of $T_{(I-P)x}$ is an integral of three linear readings of $h,v,w$ in $L^6$ multiplied by a fixed function of bounded $L^6$ norm. Absorb the last function into the reading of $h$, which is then bounded in $L^3$. Composition in the first slot with the bounded transpose inverse and restriction of the other slots preserve the representation. To restore $Q$ subtract at most $k$ terms of the form $\ell(h)A(v,w)$ with linear and bilinear norms $O(1)$. Each has squared coefficient sum $O(d)$ and satisfies the weighted inequality. Indeed for positive weights $R_1,R_2,R_3$ use
$$
 \langle\ell,R_1\ell\rangle\le\|\ell\|^2\|R_1\|_{\rm HS},\qquad
 |\operatorname{tr}(R_2 A R_3 A^*)|
                 \le\|R_2\|_{\rm HS}\|R_3\|_{\rm HS}\|A\|^2 .
$$
Here $A$ is identified with its matrix. By (2) and (3),
$$
                       \|D_x\|_{\rm HS}^2=O(d^{3/2-\alpha/2}).
$$

## 4. Exponents

Take $a=1/2-\alpha/6$. The remaining entries meet Theorem 1 of [Note 1561](1561_entropy_of_separated_directions_from_local_quadratic_identities.md#english) after increasing $C$ by a constant. We can use any exponent strictly above
$$
                 \max\{\alpha,(1+2a)/4\}
                       =\max\{\alpha,1/2-\alpha/12\}.
$$
Choosing $\alpha=6/13$ proves the claim. When $k=0$, the proof there has no terms ending in $G\otimes G$ and no initial cost for $G$. Its last continuing term alone requires $\beta>a$. Taking $\alpha=3/7$ gives $a=3/7$, as asserted. $\square$

## 5. Additional scalar forms and an example

**Extension.** The same theorem holds if $B$ includes a bounded number of extra terms $A(v,w)e$ for bounded bilinear forms $A$ and bounded fixed vectors $e$ in $\mathcal H$. Use only the product terms in constructing $P$. Take the full $B$ in $S$ and $M$, so the perturbation estimate is unchanged. Each extra term in $T_{(I-P)x}$ involving at least one scalar form is again $\ell(h)A'(v,w)$ with both norms bounded. Its weighted estimate and squared coefficient sum are covered by Section 3, which proves the extension.

Let $J:E\to L^2$ be an isometry with bounded $L^6$ norm on unit vectors. Take nearly orthogonal unit vectors with $|Jx|=1$ almost surely. The quadratic equations are given by
$$
                B(v,w)=(Jv)(Jw)-\langle v,w\rangle\,1.
$$
The derivative on $x^\perp$ is multiplication by $Jx$ after $J$, hence is isometric. By the extension with $k=0$ the log count in this example is at most $d^{3/7+o(1)}$.
