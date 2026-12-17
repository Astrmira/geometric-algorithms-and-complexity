# 420　匹配问题的六分之一次幂门槛与低于三次的对数秩条件

2026-12-17 · [English proof](#english) · [平面弱网的归约](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#main) · [共同恢复](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#main) · [加法秩](404_additive_structure_of_logs_of_bounded_rational_expressions.md#main)

<a id="main"></a>

## 1　一般输入的必要条件

记 $f_2(R)$ 为平面凸集弱 $1/R$ 网最坏最小大小，$n$ 为另一问题中的匹配标号数。用 [405](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#main) 的 $Q_D(n)$，即限定每个坐标为至多 $D$ 个参数的整系数有理函数，次数和系数绝对值至多 $D$，整张表至多用 $n^\theta$ 个实参数。保留 379 的其余全部条件，尤其有共同坐标、横向窗口、分离误差区间和共标号时的方向分离。

**定理 1。** 固定
$$
            1/6<\theta<1/2,\qquad
     \ell\ge3,\qquad 0<\delta<1/10,\qquad A\ge1
$$
且 $\ell,A$ 为整数。若不存在 $\epsilon>0$ 使 $f_2(R)=O(R^{3/2-\epsilon})$，则存在固定 $D$，沿一列 $n\to\infty$ 有
$$
                       Q_D(n)\ge n^{3/2-o(1)}.                    \tag{1}
$$
这里的临界参数指数从 405 中的 $23/48$ 降到 $1/6$，端点本身未取到。

还可以要求同一族元组有 $n^{1-o(1)}$ 份上述实现，各份都用原点集中两两不交的一批种子标号的坐标作参数，且所有对应三点误差的相对差均为 $2^{-n^{1/2-o(1)}}$ 以内。这里的原点集指 405 归约中已归一化和抽样的标号表，标号不同仍可能坐标相同。**对 (1) 而言只取一份即可。**

**证明。** 用 [405 第 2 节](405_a_subsquare_root_parameter_reduction_for_planar_weak_nets.md#scale) 的对角选择，得到满足 403 条件的长行，行长 $m$，行数、标号数均为 $m^{3+o(1)}$，有公共横向逼近表，且 $\log R=\Theta(\log m)$。取 $0<\sigma<\min(1/3,2\theta-1/3)$。由 419 及 403 第 4 节，匹配表有 $n=m^{2+o(1)}$ 个标号和 $m^{3+o(1)}$ 个元组，满足原有的全部限制。每份所用参数个数至多
$$
                   2m^{1/3+\sigma}\le n^\theta .
$$
用齐次坐标叉积作固定深度的连线、求交，最后除以非零齐次分量，与 402 相同，所需 $D$ 仅依赖固定参数。419 的组数与相对误差换算即得其余结论。$\square$

<a id="rank"></a>

## 2　对原输入的一个充分条件

对某类平面输入，逐输入选取仿射坐标。设 $\mathcal L$ 是所有横坐标互异的非共线三点的绝对竖直内插误差的二进对数集合。对 $U\subseteq\mathcal L$，令 $d_2(U)$ 为其最大子集大小，要求该子集不同下标子集的和两两相差至少二，含空集。

**推论 2。** 若存在固定 $0\le p<3$，使该类每个输入上的每个两两相距至少一的 $U\subseteq\mathcal L$ 都满足
$$
                    |U|\le R^{o(1)}(1+d_2(U))^p ,                 \tag{2}
$$
其中低阶项在该类中统一，则该类输入有大小 $O(R^{3/2-\epsilon})$ 的弱网，$\epsilon>0$ 与输入无关。

**证明。** 反设没有固定幂次改进。依定理 1 的长行归约，在 419 中取一份恢复，固定 $\sigma>0$ 使 $p(1/3+\sigma)<1$。每个保留的非空误差区间取一个合格三元组，取其**真实**误差对数，所得 $U$ 两两相距至少一且 $|U|\ge m^{1-o(1)}$。抽样、平移缩放横坐标及纵坐标反射不产生新的真实误差值。由 404 定理 1 和 419 式 (2)，
$$
                         d_2(U)=O_\sigma(m^{1/3+\sigma}).
$$
因 $R^{o(1)}=m^{o(1)}$，代入 (2) 矛盾。$\square$

例如 (2) 已容许关于 $1+d_2(U)$ 的二次增长。它不自动适用于所有输入。取三组各 $q$ 个参数，分别为 $2^i,2^{qj},2^{q^2k}$，$0\le i,j,k<q$。乘积的对数给出从 $0$ 到 $q^3-1$ 的全部整数，但其中 $d_2$ 只有 $O(\log(2q))$，因为 $l$ 个所选整数的子集和均在长度至多 $lq^3$ 的区间内。此例只涉及数值，未构成满足 (1) 的匹配。

<a id="english"></a>

## English proof

Let $f_2(R)$ be the worst minimum size of a planar weak $1/R$-net for convex sets. Use the matching extremal function $Q_D(n)$ from 405, retaining all requirements of 379 and allowing at most $n^\theta$ real parameters for the whole table. Each coordinate is an integer-coefficient rational function of at most $D$ parameters with degree and absolute coefficients bounded by $D$.

**Theorem.** Fix $1/6<\theta<1/2$, integers $\ell\ge3,A\ge1$, and $0<\delta<1/10$. If $f_2(R)=O(R^{3/2-\epsilon})$ holds for no $\epsilon>0$, then for some fixed $D$ along a sequence $n\to\infty$ one has $Q_D(n)\ge n^{3/2-o(1)}$. The lower threshold on $\theta$ in 405 drops from $23/48$ to $1/6$, with no endpoint assertion.

Use the diagonal selection of 405 §2. The rows of length $m$ satisfy the hypotheses of 403 including the horizontal approximation table, and $\log R=\Theta(\log m)$. Take $0<\sigma<\min(1/3,2\theta-1/3)$. By 419 and the sampling of 403 §4 there are $n=m^{2+o(1)}$ labels and $m^{3+o(1)}$ tuples satisfying all the original requirements. Each copy uses at most $2m^{1/3+\sigma}\le n^\theta$ real parameters. Bounded-depth homogeneous cross products and the final division by a nonzero coordinate give the fixed bound $D$. One copy suffices. In fact the same tuples have $n^{1-o(1)}$ realizations using disjoint seed label sets from the normalized sampled table. Corresponding triple errors differ by relative error at most $2^{-n^{1/2-o(1)}}$. Distinct labels may have equal coordinates.

**Corollary.** Allow affine coordinates chosen for each input in a class. Let $\mathcal L$ consist of binary logarithms of the absolute vertical interpolation errors of noncollinear triples of distinct abscissae. For $U\subseteq\mathcal L$ write $d_2(U)$ for the largest size of a subset whose distinct index-subset sums, including the empty sum, are pairwise at distance at least two. If for some fixed $0\le p<3$ every pairwise unit-separated $U$ satisfies $|U|\le R^{o(1)}(1+d_2(U))^p$ uniformly over the class, the class admits weak nets of size $O(R^{3/2-\epsilon})$ for some $\epsilon>0$.

Otherwise choose one reconstruction in 419 with $p(1/3+\sigma)<1$. Take one good triple per nonempty retained interval and its true log error. The resulting unit-separated set $U$ has size at least $m^{1-o(1)}$. Sampling, horizontal affine normalization and vertical reflection introduce no new true errors. By 404, Theorem 1, and 419 (2) one has $d_2(U)=O_\sigma(m^{1/3+\sigma})$. Since $R^{o(1)}=m^{o(1)}$, this contradicts the assumed bound.

The hypothesis permits quadratic growth, but it need not hold for bounded rational expressions. Three groups $2^i,2^{qj},2^{q^2 k}$ with $0\le i,j,k<q$ give products whose binary logs are all integers from $0$ to $q^3-1$. Their $d_2$ is $O(\log(2q))$ since all subset sums of $l$ chosen integers are in an interval of length at most $lq^3$. This numerical example supplies no matching.
