# 1531　从短 Taylor 展开恢复整块有理点的仿射坐标

2026-12-25 UTC · 手册第 2 问 · [曲线上各阶同时展开](1529_one_local_algebra_for_all_derivatives_on_rich_rational_curves.md#main) · [Bézout 不等式](https://arxiv.org/pdf/1307.1633#page=3) · [English proof](#english)

<a id="main"></a>
## 1　从一条参数曲线放宽到任意低维点列

给定 $k$ 个标号，向量 $P_u\in\mathbb Q^M$ 的仿射维数至多 $s$。允许重复。每个向量内部共用一个正分母，分母和各分子的绝对值至多 $2^H$，$H\ge1$。记 $T\ge2$ 为整数，$s$ 固定。取
$$
               e_s=s(s+1)/2,\qquad B_*=T^{s+1}H .
$$

**引理。** 能取一个子列 $U$，长度至少 $c_s k/T^{e_s}$，满足以下性质。记 $h=\dim\operatorname{aff}P_U$。每个真仿射超平面装不下这块在自身仿射空间内的十分之一。对至少九成 $u\in U$，存在以 $P_u$ 为常数项的至多 $h$ 元、截到 $h$ 次的 Taylor 展开，具有三条性质。

1. 在至少四分之一 $U$ 上消失的任意次数不超过 $T$ 的多项式，在 $U$ 上恒零，代入该展开也恒零到 $h$ 阶。
2. 全部坐标的全部展开系数共用分母，分子分母只需 $O_s(B_*)$ 位，与 $M$ 和 $k$ 无关。
3. 对任何 $v\in U$，向量 $(1,P_v)$ 都是 $(1,P)$ 的这些展开系数向量的有理线性组合，组合系数共用分母且仍只需 $O_s(B_*)$ 位。

这里第三条把某一点的局部展开和整块的实际点接了起来。只控制一阶切空间对抛物线就不够。证明先选一个不会在低次方程下再集中到真子簇上的子列，再从少数低次方程中挑出一个隐函数图。隐函数图可以比子簇大，故不能默认它的坐标微分在子簇函数域上有定义。下面的证明分别处理有限阶消失和真正的函数域求导。

<a id="english"></a>
# Recovering a rational flat from short Taylor expansions

**Abstract.** We select a substantial part of a finite list in a flat of dimension at most $s$. At most sites a Taylor expansion of order at most $s$ both annihilates the equations of a specified degree and recovers the entire selected affine span. For rational points the coefficients and the recovery weights have a common-denominator bound independent of the ambient dimension. The expansions may be taken on an implicit graph of dimension larger than the variety used in the selection.

## 1. Statement

Call a rational array of size parameter $H$ if one positive common denominator and the absolute values of all numerators are at most $2^H$. The denominator is shared even across a very long array. Let $s\ge0$ be fixed, $H\ge1$, and let $T\ge2$ be an integer. Put
$$
                        e_s=s(s+1)/2,\qquad B_*=T^{s+1}H .
$$

**Lemma 1.** Let $P_u\in\mathbb Q^M$ be a list on $k\ge1$ labels of affine dimension at most $s$, with each vector of size parameter $H$. Repetitions are allowed. There is a sublist $U$ of at least $c_s k/T^{e_s}$ labels such that, writing $F=\operatorname{aff}P_U$ and $h=\dim F$, every proper affine subspace of $F$ contains less than $|U|/10$ labels of $U$. For at least $9|U|/10$ labels $u$ of $U$ there is an algebra map
$$
 \Theta_u:\mathbb R[Z_1,\ldots,Z_M]\longrightarrow
                   \mathbb R[z_1,\ldots,z_b]/(z_1,\ldots,z_b)^{h+1}
                    \qquad(0\le b\le h)
$$
whose constant term is evaluation at $P_u$, with the following properties.

1. If a polynomial of degree at most $T$ vanishes at at least $|U|/4$ labels of $U$, it vanishes throughout $U$ and its image under each of these maps is zero.
2. The entire array of coefficients of $\Theta_u(1,Z)$ has size parameter $O_s(B_*)$.
3. For every $v\in U$ there are weights of size parameter $O_s(B_*)$ such that
$$
             (1,P_v)=\sum_{|\alpha|\le h}
                       \lambda_{v,\alpha}[z^\alpha]\Theta_u(1,Z).    \tag{1}
$$

The choices of the weights may depend on $u$. Without the rationality assumption the same conclusions hold for real points, with real coefficients and weights and without the size bounds.

## 2. Selection and equations

Take $a=(s+2)^2$, $D_j=a^j T$ for $0\le j\le s+1$ and $B=a^{s+3}T$. Start with the complexified affine span and the whole list. While a polynomial of degree at most $B$ cuts a proper subset of the current irreducible variety and vanishes at at least a tenth of the current labels, intersect with its zero set. Retain an irreducible component carrying the most current labels and the labels on it. At step $i$ the sum of component degrees is at most $B^i$ by the [Bézout inequality, equation (1)](https://arxiv.org/pdf/1307.1633#page=3), applied to projective closures and then restricted to the affine chart. We retain a fraction at least $1/(10B^i)$. Each step strictly reduces dimension, so there are at most $s$ steps.

Write $V,U$ for the final variety and list. This gives the claimed length bound. A polynomial of degree at most $B$ vanishing at a tenth of $U$ vanishes on $V$. In particular the affine span of $V$ is the complexification of $F$, and no proper affine subspace of $F$ contains a tenth of $U$. For $h=0$ use evaluation. Otherwise choose $h$ original coordinates $x$ identifying $F$ with $\mathbb R^h$. All remaining coordinates are affine in $x$, with a single size parameter $O_s(H)$ for their entire array of coefficients. Indeed, solve for all the affine functions with the same matrix of $h+1$ independent labels, clearing one denominator per label. We henceforth view $V$ inside $\mathbb C^h$.

For $0\le j\le h+1$ take all equations of $V$ of degree at most $D_j$. This is also the space of all such equations of $U$. It has an integer basis over $\mathbb C$ of size parameter $O_s(B_*)$ in the rational case. The evaluation matrix has at most $m=O_s(T^s)$ columns. Clearing each row gives integers with $O_s(TH)$ bits. Choose a full rank minor and solve for the pivot entries in terms of each free entry in turn, clearing the determinant. The minors have $O_s(m(TH+\log(2m)))=O_s(B_*)$ bits. For real points take real bases.

## 3. An implicit graph to finite order

Over the function field $K=\mathbb C(V)$ let $c_j$ be the rank of the gradients of the equations at level $j$. There is an adjacent equality $c_j=c_{j+1}=c$ since the ranks are nondecreasing in $[0,h]$. Pick $c$ equations $P=(P_1,\ldots,P_c)$ from the level $j$ basis and $c$ pivot coordinates $y$ with $d=\det P_y$ nonzero in $K$. Write $t$ for the other $b=h-c$ coordinates. In the polynomial ring define
$$
        \delta_i=d\,\partial_{t_i}
                -\big(\operatorname{adj}(P_y)P_{t_i}\big)
                                                       \cdot\partial_y .
$$
For $c=0$ use $d=1$ and ordinary derivatives. These fields annihilate $P$ identically and their coefficients have degree at most $cD_j$.

For every equation $Q$ of $V$ of degree at most $D_{j+1}$ we have $\delta_i Q=0$ on $V$, by equality of the gradient ranks. Hence for an equation of degree at most $T$, all words of length at most $h$ in the fields applied to the equation vanish on $V$. This follows by induction since $T+hcD_j\le D_{j+1}$. All operations are performed on polynomials before restriction. No action of the fields on the full function field is assumed.

At a real label with $d\ne0$, solve $P=0$ near it with $t=t_u+z$ by the implicit function theorem. On this graph the fields act as $d$ times the corresponding partial derivatives. A word of length $l$ gives $d^l$ times the associated mixed partial plus derivatives of smaller order. Thus the Taylor map through degree $h$ on the graph, followed in the coordinate formulas by the affine parametrization of $F$, has property 1. Equivalently, first restrict a polynomial to $F$, then substitute the graph and truncate.

## 4. Why the coefficients span

Form a matrix $W_l$ with rows given by all words of length at most $l$ applied to $(1,x)$, including the empty word. Take its rank after restriction to $K$. We claim $W_h$ has rank $h+1$.

Otherwise for some $l<h$ the ranks at $l$ and $l+1$ agree at $p<h+1$. Choose $p$ rows $A$ of $W_l$ and $p$ columns $C$ with $\det A_C\ne0$ in $K$. Normalize to $M_0=A_C^{-1}A$, using rational representatives before restriction. Each $\delta_i M_0$ restricts to zero. In fact the rows of $\delta_i A$ belong to $W_{l+1}$, hence after restriction $\delta_i A=L_i A$ for some matrix $L_i$. The quotient rule gives
$$
       \delta_i M_0=A_C^{-1}\big(\delta_i A-(\delta_i A_C)M_0\big).
$$

To see that the entries of $M_0$ restrict to constants, take any actual $\mathbb C$-derivation of $K$. Its values on $x$ form a vector in the kernel of the Jacobian of $P$. Over $K$ this kernel is spanned by the coefficient vectors of the fields $\delta_i$, since $d\ne0$. By the chain rule the derivation kills each entry of $M_0$. A nonconstant element of $K$ would be transcendental over $\mathbb C$ and could be included in a transcendence basis. Differentiation in that element on the rational function field extends through the finite separable extension to $K$, a contradiction. Indeed for a simple algebraic extension one differentiates the minimal polynomial relation, solving for the derivative of the generator by its nonzero polynomial derivative. This defines a derivation on the quotient and hence its fraction field.

Thus $(1,x)$ lies in a fixed proper linear subspace over $\mathbb C$, contradicting the affine span of $V$. This proves the claim.

Multiply a nonzero maximal minor of $W_h$ by $d$. Its degree is at most
$$
                  cD_j+(h+1)(1+hcD_j)\le B .
$$
It is nonzero in $K$, so it is nonzero at more than nine tenths of $U$. At each such label the triangular relation between words and ordinary partials proves that the Taylor coefficient vectors of $(1,x)$ span $\mathbb R^{h+1}$. Affine interpolation of the original coordinates gives (1).

## 5. Common denominators

Taylor coefficients of $P$ at a label up to order $h$ have size parameter $O_s(B_*)$. The input coefficients are integral of the asserted bit size, evaluation uses at most the $D_j$-th power of the label denominator, and the number of monomials is $O_s(T^s)$. The derivatives of the bounded orders add only $O_s(\log(2T))$ bits. In the implicit expansion, each positive homogeneous degree up to $h$ uses the same invertible $P_y$ at the label. Its right hand sides are polynomials of bounded degree in previously found coefficients and the Taylor coefficients of $P$. Only a bounded number depending on $s$ of these rational operations is required. Cramer's rule therefore preserves the bound. Applying the common affine coordinate array of Section 2 uses one common denominator for all $M$ coordinates. Finally solve (1) on $h+1$ independent Taylor vectors in the $1,x$ columns. The system has bounded size, and this gives the same bound for the weights. $\square$
