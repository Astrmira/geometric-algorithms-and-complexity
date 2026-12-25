# 1485　各重子表独立选射影坐标，共同实参数上的代数输入有近三次弱网

2026-12-25 UTC · 手册第 2 问 · [多项式商的对数尺度](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md) · [五维交比判据](1484_a_menu_of_logarithmic_cross_ratio_scales_for_five_dimensional_weak_nets.md) · [English proof](#english)

<a id="main"></a>
## 1　允许逐坐标选根

固定正整数 $q$、常数 $A>0$ 和 $0<\eta\le1$。给定 $R\ge2$，预先给出 $M\ge1$ 个 $\mathbb R^q$ 中的参数向量，允许完全任意的实数。称 $u$ 对参数 $z$ 合格，如果有整系数多项式 $G$ 满足
$$
 \deg G\le R^A,\quad \log_2\|G\|_1\le R^A,\qquad
                 G(z,Y)\not\equiv0,\quad G(z,u)=0 .                \tag{1}
$$
这里 $\|\cdot\|_1$ 是系数绝对值之和。最后两个条件排除把所有系数都代成零。

**定理。** 在任意五维实点表中，若每个 $k=\lceil n/R\rceil$ 项子表含至少 $\eta k$ 项的 $T$，满足下列条件之一，则对任意固定 $\xi>0$ 有大小至多
$$
                            C_{q,A,\eta,\xi} M R^{3+\xi}           \tag{2}
$$
的凸集弱 $1/R$ 网。

* $T$ 的齐次秩小于六。
* 对某个预给参数 $z$，将 $T$ 的齐次列经过共同可逆实线性变换并各自作非零实缩放后，每个坐标对 $z$ 合格。

变换、缩放和参数编号由 $T$ 选，方程和实根可逐坐标另选。$M=R^{o(1)}$ 即得近三次。特别允许同一个任意实数的次数为 $R^{O(1)}$ 的幂、每个坐标独立取代数分支，以及趋近代数奇点到任意精度。[1395](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md) 允许第五坐标完全任意，本篇控制全部齐次坐标。两条充分条件可逐表任选，合并各自的网即可。

<a id="proof"></a>
## 2　消去常数个根

一个六阶行列式至多涉及 36 个代数读数。对每个读数，将其方程删去在 $z$ 处为零的首项，保留正次数 $d_i$ 与在 $z$ 处非零的首项系数 $a_i$。取各自的伴随矩阵，在张量积空间上分别作用在自己的因子。维数 $N=\prod_i d_i\le R^{36A}$。代入 $z$ 后所取各根有共同特征向量，即各因子相应特征向量的张量积。

将行列式这个固定次数的多项式作用在这些交换矩阵上。同乘 $\prod_i a_i^6$ 得整系数多项式矩阵 $B$。各项次数和系数一范数的对数均为 $R^{O_{A}(1)}$ 以内。事实上每个单项式只乘至多六个矩阵，清分母时再乘有界个首项系数，矩阵乘法每次至多相加 $N$ 项。于是
$$
                  \det\!\left(Y\prod_i a_i^6\,I_N-B\right)
$$
次数和系数一范数的对数仍为多项式量级，按排列展开最多增加 $\log_2(N!)$ 的对数费用。首项在 $z$ 处非零，行列式读数是根。整个论证不要求根简单，也没有把不同标号的全部坐标放到同一个大扩张中。

## 3　从代数根回到交比

设 $u\ne0$ 是所得次数 $N$ 方程的根。最大绝对值项至多为次大项的 $N$ 倍。比较两项可得
$$
          \left|m\log_2|u|-\log_2|P(z)/Q(z)|\right|
                               \le \log_2 N,\qquad 1\le m\le N .
$$
用四次这个结论，统一分母并合并多项式乘积。对 [1484 式 (1)](1484_a_menu_of_logarithmic_cross_ratio_scales_for_five_dimensional_weak_nets.md) 中每个 $\lambda$ 有
$$
            |b\lambda-v|\le W,\qquad 1\le b\le W,\qquad
                      v\in\mathcal L(z;W,W),\qquad W=R^{O_A(1)} .  \tag{3}
$$
可向上取整，$\mathcal L$ 如 [1483](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md)。这里直接给对数等式同乘四个 $m$ 之积，所需多项式的次数与对数高度仍是多项式量级。

按 1483 定理 1 取 $B_*,E$。若 $v\le E+2W$，则 $\lambda\in[1,E+3W]$。若 $v>E+2W$，其所在区间为 $[a,2B_*a]$，则 $\lambda$ 落在
$$
         [\max(1,a/(2W)),\,4B_*a] .
$$
区间的上端与下端之比至多 $8B_*W$。总共每个参数至多 $q+1$ 段，宽度倍率可统一放大到 $R^C$，$C=C(q,A)$。行列式交比消去一切列缩放与共同实变换。对所有参数取并，用 [1484 定理](1484_a_menu_of_logarithmic_cross_ratio_scales_for_five_dimensional_weak_nets.md)，其中 $Q=q+1,P\le M(q+1)$。取 $C\delta<\xi/2$ 并吸收次幂余因子，得到 (2)。本结论没有给任意实点表构造这样的局部表示。

<a id="english"></a>
# Local projective models with algebraic coordinates over real parameters

**Abstract.** In dimension five we obtain almost cubic weak nets when each heavy list has a positive fraction admitting a projective model with coordinates individually algebraic over a shared tuple of arbitrary reals. Equations and root choices can vary from coordinate to coordinate. Degrees and logarithmic heights may grow polynomially in the reciprocal threshold. We also allow a short dictionary of such tuples and independent projective changes on the separate lists.

## 1. Models on individual lists

Fix a positive integer $q$, $A>0$ and $0<\eta\le1$. For $R\ge2$ prescribe $M\ge1$ tuples $z\in\mathbb R^q$. A real number $u$ is admissible at $z$ if there is an integer polynomial $G$ with
$$
 \deg G\le R^A,\quad \log_2\|G\|_1\le R^A,\qquad
                 G(z,Y)\not\equiv0,\quad G(z,u)=0 .                \tag{1}
$$
We use the coefficient one-norm. The condition on specialization is essential.

**Theorem.** In a list of $n$ points in $\mathbb R^5$ suppose each sublist of $k=\lceil n/R\rceil$ labels contains a sublist $T$ of at least $\eta k$ labels of one of the following two kinds.

* The homogeneous rank of $T$ is below six.
* After a common invertible linear transformation of the homogeneous columns of $T$ and separate nonzero real scalings, all their coordinates are admissible at one of the prescribed tuples.

Then for each fixed $\xi>0$ there is a weak $1/R$-net for convex sets of size at most
$$
                            C_{q,A,\eta,\xi} M R^{3+\xi}.           \tag{2}
$$
In particular $M=R^{o(1)}$ gives a bound $R^{3+o(1)}$. The transformation, scalings and choice of tuple can depend on $T$. Equations and real roots may be chosen independently for every coordinate. For instance this permits powers up to polynomial degree of an arbitrary real parameter. There is no lower bound on distances to singularities.

The [earlier projection criterion](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english) allows a completely free fifth coordinate. Here the model applies to all homogeneous coordinates. Since both arguments construct nets for qualifying targets, one can also take their union when each target satisfies either sufficient condition.

## 2. Eliminating a bounded number of roots

A determinant on six columns involves at most 36 admissible numbers. For each, truncate its equation at its highest term nonzero at $z$, leaving degree $d_i\ge1$ in the root variable and leading coefficient $a_i$ nonzero at $z$. Take its companion matrix, acting on the corresponding factor of a tensor product of dimension
$$
                         N=\prod_i d_i\le R^{36A}.
$$
These commuting matrices have entries with denominators dividing the corresponding $a_i$. After evaluation at $z$ the chosen roots are their eigenvalues on one common vector, the tensor product of corresponding eigenvectors. This works also for multiple roots.

Apply the determinant polynomial in the entries of a six by six matrix to these commuting matrices. Multiplication by $a=\prod_i a_i^6$ gives a polynomial matrix $B$ over the integers. The degrees and logarithms of the coefficient norms of its nonzero entries are bounded by $R^{O_A(1)}$. Indeed a monomial uses at most six matrix factors, each matrix multiplication sums at most $N$ terms per entry, and clearing denominators adds at most a bounded number of leading coefficients as factors. Thus
$$
                            \det(Ya I_N-B)
$$
still has degree and logarithmic coefficient norm polynomial in $R$. Expansion costs at most another $\log_2(N!)$ in the logarithmic bound beyond the product estimate. The leading coefficient is nonzero at $z$. The determinant reading in question is a root. Only the coordinates entering this one determinant were used.

## 3. Returning to cross-ratios

For any nonzero root $u$ just obtained, the largest term in absolute value in its degree $N$ equation is at most $N$ times the second largest. Comparing the two terms, with $m$ their positive exponent difference, gives
$$
          \left|m\log_2|u|-\log_2|P(z)/Q(z)|\right|
                               \le \log_2 N,\qquad 1\le m\le N .
$$
Apply this four times to a logarithmic cross-ratio $\lambda\ge1$ in the [five-dimensional dictionary criterion](1484_a_menu_of_logarithmic_cross_ratio_scales_for_five_dimensional_weak_nets.md#english). Multiply through by the product of the four integers $m$ and combine the polynomial factors. With an integer $W=R^{O_A(1)}$ uniform over all these choices,
$$
            |b\lambda-v|\le W,\qquad 1\le b\le W,\qquad
                          v\in\mathcal L(z;W,W).                   \tag{3}
$$
Here $\mathcal L$ is the set of logarithms in the [polynomial quotient theorem](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md#english) with degree and logarithmic coefficient bound both $W$. The integer exponents used to combine the factors are polynomially bounded, so the new degree and logarithmic height have the same type of bound.

Use Theorem 1 there, with constants $B_*,E$. If $v\le E+2W$ then $1\le\lambda\le E+3W$. Otherwise $v$ belongs to one of at most $q$ intervals $[a',2B_*a']$. Since $v>2W$, (3) gives
$$
                 \max(1,a'/(2W))\le\lambda\le 4B_*a'.
$$
The ratio of the endpoints is at most $8B_*W$. Thus one tuple requires at most $q+1$ intervals, all with multiplicative widths bounded by $R^C$ for $C=C(q,A)$. Invertible real transformations and separate column factors cancel in each cross-ratio. Take the union of the dictionaries and use the criterion with $Q=q+1$, $P\le M(q+1)$ and $C\delta<\xi/2$. Absorbing the subpower factor gives (2). $\square$

No such inexpensive models for arbitrary real input lists are asserted here.
