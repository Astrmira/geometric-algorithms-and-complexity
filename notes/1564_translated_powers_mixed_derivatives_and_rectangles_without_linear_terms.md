# 1564　平移幂的秩限制混合导数，沿两侧的核划分矩形

2026-12-25 UTC · 手册第 2 问 · [单侧接触模型](1277_the_minimum_dimension_of_smooth_contact_lifts_and_the_veronese_equality_case.md#main) · [平方损失与最大矩形](1520_a_rectangle_bound_for_nonnegative_affine_losses_and_a_sharp_profile_gap.md#main) · [English proof](#english)

<a id="main"></a>
## 1　允许两个方向都多出参数

给实函数 $F(x,y)$ 和整数 $m\ge1$，以 $(x,b)$ 为行、$(y,t)$ 为列，$b,t$ 独立取实数。记
$$
    \rho_m(F)=\operatorname{rank}\big[(b+t+F(x,y))^m\big].
$$
任意集合上的秩取有限子表的上确界。把每行、每列各平移一个常数不改变它。每个 $x$ 和每个 $y$ 只要各有 $m+1$ 个不同的平移量即可测出完整的秩。

**局部定理。** 在两个开集的积上设 $F$ 为 $C^3$ 函数。如果混合导数矩阵 $F_{xy}$ 在一点的秩为 $s$，则
$$
                         \rho_m(F)\ge\binom{s+m+1}{m}.
$$
如果附近混合秩恒为 $s$，则存在该点的乘积邻域，使其中两边的任意有限表，在任意精度 $0<\tau<1$ 下，对每个固定 $\xi>0$ 都可以分成至多 $C_\xi\tau^{-s-\xi}$ 个两两不交的矩形。在每个矩形内，$F$ 与一项行函数加一项列函数逐项相差至多 $\tau$。这里 $C_\xi$ 可依赖函数和邻域，不依赖两侧表长。矩形指行集与列集的积。

下界在 $F=x\cdot y$ 的 $s$ 维情形取等。二次情形给出的三角数是 $\binom{s+3}2$。与只看整组变量的维数不同，混合秩在两侧的变量数都大时仍可以很小。

## 2　为什么每个方向只付一次

在秩为 $s$ 的区域把每侧分成 $s$ 个坐标和剩下的坐标。在一个给定中心处，固定对另一侧前 $s$ 个坐标的一阶导数，就在本侧划出一条余维 $s$ 的光滑水平集。两侧的水平集取积时，扣掉已知的行项和列项，剩余函数连同全部一阶导数都消失。证明要用混合导数矩阵余块的恒等式，单看中心的切空间不足以推出这个结论。

还要将两个水平集的位置同时确定。两边交替利用对方给出的中心近似，各自只更新 $s$ 个坐标。缩小初始邻域能把误差压缩倍率做得任意小，因此用 $O_\xi(\tau^{-s-\xi})$ 个不同的记录，就能使每边距相应水平集为 $O(\sqrt\tau)$。每份记录是一整个矩形。二阶余项给出所需精度。

<a id="english"></a>
# Translated powers, mixed derivatives and rectangular partitions

**Abstract.** The rank of an independently translated power of a function imposes a binomial lower bound in terms of its mixed Hessian rank. Where the latter is locally constant, it also controls the exponent in a partition into rectangles on which the function is approximately a sum of separate functions. We prove the local assertion even when both sets of variables have larger dimension than the mixed rank.

## 1. Two ranks

Let $m\ge1$ be an integer. For a real function $F$ on $X\times Y$ write
$$
    \rho_m(F)=\operatorname{rank}
        \big[(b+t+F(x,y))^m\big]_{(x,b)\in X\times\mathbb R,\ (y,t)\in Y\times\mathbb R}.
$$
The rank is the supremum of finite submatrix ranks. Independent additive changes on the rows and columns of $F$ and a common nonzero scaling do not change it. For each $x$ and $y$ it suffices to retain any $m+1$ distinct translates on that fiber, by interpolation first in $b$ and then in $t$.

We use the mixed Hessian $F_{xy}$, with rows indexed by the coordinates of $x$. Its rank also occurs in lower bounds for exact algebraic communication, as discussed by [Blanc, Dwivedi, Hansen, Limaye and Mahajan, Section 4](https://www.prateekdwivedi.in/papers/real_communication.pdf#page=21). Here the approximation is allowed separate row and column terms on each final rectangle. Compare [the contact bound for a smooth lift](1277_the_minimum_dimension_of_smooth_contact_lifts_and_the_veronese_equality_case.md#main).

**Proposition 1.** If $F$ is $C^2$ on a product of open sets and $F_{xy}$ has rank $s$ at a point, then
$$
                            \rho_m(F)\ge {s+m+1\choose m}.            \tag{1}
$$

*Proof.* Center there and subtract the two restrictions to the axes, adding back the common value. Restrict to two $s$-planes on which the mixed derivative pairing is invertible, choosing linear coordinates to make it the identity. On replacing $x,y$ by $\lambda x,\lambda y$ and dividing the centered function by $\lambda^2$, we get the limit $x\cdot y$ as $\lambda$ tends to zero. Every fixed finite array of shifted powers of the limit is a limit of such arrays with rank at most $\rho_m(F)$.

In $(b+t+x\cdot y)^m$ each row monomial $x^\alpha b^i$ with $|\alpha|+i\le m$ is paired with precisely the column monomial $y^\alpha t^{m-|\alpha|-i}$ with nonzero coefficient. The monomials on either side are independent on open sets, giving (1) and equality for this model. The same computation covers $s=0$. $\square$

For a real matrix or function $G$ on a product put
$$
   \omega(G)=\sup_{x,x',y,y'}
        |G(x,y)-G(x,y')-G(x',y)+G(x',y')|.
$$
On any nonempty rectangle with $\omega(G)\le\tau$, fixing $x',y'$ gives a sum of a row and a column function with uniform error at most $\tau$.

## 2. Two level sets

**Lemma 2.** Suppose $F$ is $C^3$ near the origin and $F_{xy}$ has constant rank $s>0$. Choose coordinates $x=(u,v)$ and $y=(z,w)$, with $u,z$ of dimension $s$, so that $F_{uz}$ is invertible. For centers $x_0=(a,0), y_0=(c,0)$ near the origin take the two local graphs
$$
 \begin{split}
      F_z(x,y_0)&=F_z(x_0,y_0),\qquad u=U(v;a,c),\\
      F_u(x_0,y)&=F_u(x_0,y_0),\qquad z=Z(w;a,c).
 \end{split}                                                         \tag{2}
$$
On the product of these graphs,
$$
 G(x,y)=F(x,y)-F(x,y_0)-F(x_0,y)+F(x_0,y_0)
$$
and its full first derivative vanish. The neighborhoods can be taken uniform in the centers.

*Proof.* The implicit function theorem gives $C^2$ graphs with $U(0;a,c)=a$ and $Z(0;a,c)=c$. Write $A(v)=(U(v;a,c),v)$ and $B(w)=(Z(w;a,c),w)$. Let $P,Q$ be the constant inclusions into the first $s$ coordinates on the two sides. At $(A(v),B(w))$ define
$$
 \begin{gathered}
 H=F_{xy},\quad M=P^\top H Q,\quad
 C=P^\top H B'(w),\quad D=A'(v)^\top H Q .
 \end{gathered}
$$
By (2), $C(0,w)=0$ and $D(v,0)=0$. Rank $s$ gives
$$
                 A'(v)^\top H B'(w)=D M^{-1} C.                    \tag{3}
$$
This algebraic identity holds also when $H$ is evaluated at a nearby independent pair of points with the two tangent matrices held fixed.

Differentiate that identity in any first coordinate on the $x$ side, keeping the tangent matrices fixed. Symmetry of the third derivatives makes the left side the corresponding row of the derivatives of $C$ in $v$, with the indices arranged accordingly. The right side is bounded by a constant times $\|C\|+\|D\|$, since every differentiated product keeps at least one of these two factors. Differentiating in a first coordinate on the $y$ side gives the same bound for the derivatives of $D$ in $w$. Thus on a sufficiently small closed product of boxes,
$$
           \|\partial_v C\|+\|\partial_w D\|\le K(\|C\|+\|D\|).
$$
The constant is uniform near the original centers since third derivatives, tangent matrices and $M^{-1}$ are bounded. Integrate from $v=0$ and $w=0$ respectively. With box radii small enough, the supremum of $\|C\|+\|D\|$ is at most half itself. Hence $C=D=0$.

Since $H=H Q M^{-1}P^\top H$, it follows that $H B'=0$ and $A'^\top H=0$. Integration along the graphs gives $G_x=G_y=0$ on their product. There $G$ is constant and vanishes at the center. Empty blocks cause no change, with their derivatives interpreted as zero. $\square$

## 3. Rectangles given by successive approximations

**Theorem 3.** Under the constant rank assumption, for each $\xi>0$ there is a product neighborhood of the point such that any two finite lists in it admit a partition of their product into at most
$$
                            C_\xi \tau^{-s-\xi}                      \tag{4}
$$
rectangles, each with $\omega(F)\le\tau$, for every $0<\tau<1$. The constant may depend on the function and the neighborhood. The same partitions can be made on the entire neighborhood.

*Proof.* Rank zero gives a sum of two functions by integration. For positive rank use (2). Write $\theta=(a,c)$ and use maximum norms. For given $x,y$ set
$$
        T_{x,y}(\theta)=(u+a-U(v;a,c),\, z+c-Z(w;a,c)).
$$
Its derivative in $\theta$ vanishes at $v=w=0$, uniformly for the centers. Fix $0<\lambda<1/8$, to be chosen sufficiently small. By taking the neighborhood small the map is $\lambda$-Lipschitz in $\theta$ on a closed box of radius $l>0$ centered at zero and sends that box into itself. Indeed take the displacement at zero at most $l/2$ and use the Lipschitz bound. The fixed point lies in the box.

Start with center zero and error radius $l$. If the common center is $\theta_j$ with error radius $e_j$ from the fixed point, then $T_{x,y}(\theta_j)$ is within $\lambda e_j$ of the fixed point and within $(1+\lambda)e_j$ of $\theta_j$. Quantize the first $s$ coordinates using only $x$ and the previous choices and the last $s$ using only $y$ and those choices. A grid of at most $(C/\lambda)^{2s}$ joint choices suffices for error $\lambda e_j$. Clip the new center to the box. The new radius is $e_{j+1}=2\lambda e_j$. Deterministic rounding gives disjoint rectangles since at each step the two decisions are separate on every previous rectangle.

After $j$ steps each pair with the same record is within $O(e_j)$ in the first coordinates of the product of the two graphs for its final common center, with $v,w$ unchanged. This follows from the Lipschitz estimate and the fixed point equation. By Lemma 2 and Taylor's theorem, $|G|\le C_F e_j^2$ on that rectangle. Thus $\omega(F)\le 4C_F e_j^2$. Take the first $j$ making this at most $\tau$. The exponent of $1/\tau$ in the resulting count is at most
$$
                         \frac{s\log(C/\lambda)}{\log(1/(2\lambda))}.
$$
Choose $\lambda$ so this is at most $s+\xi$. All local choices then precede the choice of $\tau$. $\square$

The local statement alone gives no uniform bound in terms of rank for arbitrary finite arrays. The neighborhoods may be small and the input measures may be singular.
