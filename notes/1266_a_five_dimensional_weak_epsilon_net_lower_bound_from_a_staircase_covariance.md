# 1266　用有间隔的整点块在五维得到 $\Omega(R^{5/3})$ 弱网下界

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [查询所在平面的同时投影](265_projecting_flat_queries_and_quadratic_moments.md#transfer) · [此前五维的对数加强](1007_polynomial_grids_in_convex_and_general_position_at_the_higher_dimensional_thresholds.md#main) · [English proof](#english)

**适用范围。** 本篇保留精确整数表的推导。[取整超平面构造](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main)在相同维数给出更强的一般下界。[同号混合差分的紧阶](1272_a_zero_rectangle_controls_all_queries_pierced_at_one_point_and_gives_matching_powers.md#sharp)解释了整数表受限在哪一步。

<a id="main"></a>

## 1　五维的幂次改进

写 $R=1/\varepsilon$，$f_d(R)$ 为有限非空点集关于全部凸集的最坏弱 $1/R$ 网大小，网点在空间任取。下文用 $[q]_0=\{0,\ldots,q-1\}$。

**定理 1。** 对充分大的 $R$，
$$
                          f_5(R)=\Omega(R^{5/3}).
$$
样本可取 $\Theta(R^{5/3})$ 项。使用 [Bhore、Browne 和 Zheng](https://arxiv.org/abs/2610.40982) 的半数子集测试思路。这里改变底层格子，在二阶矩中只保留一个指定方向与其他坐标的混合矩。

取偶数 $q\ge2$，令 $G=4q$。用 $i,j\in[q]_0$ 定义
$$
                           X=Gj+i,\qquad J=j .
$$
取 $Y\in[6q^3]_0$，共 $6q^5$ 个样本。每个 $a,c\in[q]_0$ 和 $b\in[q^3]_0$ 给出一张表
$$
                       Y=a X+c J+b .                              \tag{1}
$$
右端非负且小于 $6q^3$，故每张表都含 $q^2$ 项。共有 $q^5$ 张。提升为
$$
                         (X,J,Y,X^2,XJ,XY)\in\mathbb R^6 .         \tag{2}
$$
在每张表上，取其任意 $q^2/2$ 个提升点的凸包作查询。每个查询至少含样本的 $1/(12q^3)$。

<a id="cost"></a>

## 2　任意刺点的总标记费用至多 $q^2$

给定刺点 $z$，只考虑它实际刺中的查询。对任何一个凸组合表示，将系数看作概率，记对应期望为 $\mathbb E$。(2) 使下列数都只依赖 $z$，与查询和表示无关。
$$
            \mu_X,\ \mu_J,\ \mu_Y,\quad
            V=\operatorname{Var} X,\quad
            W=\operatorname{Cov}(X,J),\quad
            D=\operatorname{Cov}(X,Y).
$$
若 $V=0$，$X$ 等于同一确定值。它唯一决定 $i,j$，再由 $\mu_Y$ 确定 $Y$。每次只标出这个样本。给定 $a,c$ 后 $b$ 已定，费用至多 $q^2$。

若 $V>0$，每对不同的横坐标满足
$$
                  0\le\frac{J'-J}{X'-X}\le\frac1{G-q+1}.
$$
这是同块斜率为零、异块每跨一块至少增加 $G-q+1$ 的结果。用独立同分布的两次抽取写协方差为半个差积的期望，得
$$
                    0\le\frac WV\le\frac1{G-q+1},\qquad
             \frac DV=a+c\,\frac WV \in [a,a+1).                 \tag{3}
$$
因此 $a$ 唯一。

* 若 $W>0$，$c$ 也由 (3) 确定，$b$ 由均值确定。只剩一张表，标出整张表至多 $q^2$ 项。
* 若 $W=0$，差积逐项非负，跨块严格正，故每个表示都只用 $J=\mu_J$ 这一块。至多 $q$ 种 $c$，每种只有一个 $b$，各标这一块的 $q$ 项，总费用至多 $q^2$。

这里要求的是在每张被刺中的表上，标记集与**该表中所有被这个点刺中的半数子集**相交。以上结论控制全部表示，所以满足这一要求。

若一组刺点击中全部查询，在每张表中合计必须标出超过 $q^2/2$ 项，否则还有未被标记的半数子集。因此在六维至少需要 $q^5/2$ 个刺点。

<a id="projection"></a>

## 3　同一次投影到五维

在 (1) 上有两个独立仿射等式，即 (1) 和
$$
                         XY=aX^2+c XJ+b X .
$$
故每张表的提升像在至多四维的仿射平面中。由 [265 引理 2 和推论 3](265_projecting_flat_queries_and_quadratic_moments.md#transfer)，一次一般线性投影到五维可保住样本单射，且每个投影刺点至多要五个原像来代替。五维下界为 $q^5/10$。取最大偶数 $q\le(R/12)^{1/3}$ 即得结论。$\square$

五维恰好少于 [全二阶矩构造](265_projecting_flat_queries_and_quadratic_moments.md#main) 在两个自由坐标时所用的六维。这里没有同时保留 $J^2$。省下它的代价是 $X$ 的长度从 $q$ 增至 $O(q^2)$，因此 $R$ 从二次变为三次。上述优化仍未给出五维紧阶。

<a id="english"></a>

## English proof

The rounded construction in [1274](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#english) gives a higher exponent in the same dimensions. This note treats the exact integer model.

**Theorem.** The worst weak $1/R$-net size for convex sets in $\mathbb R^5$ is $\Omega(R^{5/3})$. We use half-subsets as in [Bhore, Browne and Zheng](https://arxiv.org/abs/2610.40982), with a different grid and a partial moment lift.

For even $q\ge2$ write $[q]_0=\{0,\ldots,q-1\}$, $G=4q$. Let $X=Gj+i$, $J=j$ for $i,j\in[q]_0$, and $Y\in[6q^3]_0$. There are $6q^5$ samples. For $a,c\in[q]_0$, $b\in[q^3]_0$ use the $q^5$ tables (1), each with $q^2$ entries. Lift by (2) and on each table take the hulls of all its half-subsets. Each has mass at least $1/(12q^3)$.

For a piercing point, in any representation by a query interpret coefficients as a probability law. The three means, $V=\operatorname{Var}X$, $W=\operatorname{Cov}(X,J)$ and $D=\operatorname{Cov}(X,Y)$ are common to all representations. If $V=0$, the fixed $X$ determines $i,j$ and the mean of $Y$ gives the unique sample. Mark it in each relevant table. There are at most $q^2$ tables since the slopes determine the intercept.

Otherwise every pair of distinct abscissae gives $0\le (J'-J)/(X'-X)\le1/(G-q+1)$. Covariance is half the expected product of differences of two independent draws. Thus (3) holds and $a$ is determined. For $W>0$ this fixes $c$ and the means give $b$. Mark the entire one table. For $W=0$ the nonnegative difference product is strictly positive across blocks, so every representation uses just the block $J=\mu_J$. At most $q$ choices of $c$ give at most $q$ tables. Mark the $q$ entries in this block on each. In all cases at most $q^2$ marks in total meet all pierced half-subsets, counted separately by table.

To meet every query, more than half of each table must be marked. At least $q^5/2$ piercing points are needed before projection. Equations (1) and $XY=aX^2+cXJ+bX$ are independent affine equations on the lift. Each table therefore lies in an affine space of dimension at most four. By [265, Lemma 2 and Corollary 3](265_projecting_flat_queries_and_quadratic_moments.md#transfer) a common generic projection to five dimensions preserves distinct samples and loses a factor at most five in piercing number. Taking the largest even $q\le(R/12)^{1/3}$ proves the claim. $\square$
