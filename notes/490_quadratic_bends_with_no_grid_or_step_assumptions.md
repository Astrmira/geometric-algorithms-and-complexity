# 490　半正定或两线性因子的弯曲无需格盒、步长和维数假设

2026-12-18 · [English proof](#english) · [弦的乘积估计](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#main) · [格点上的方向计数](266_limits_of_quadratic_grid_replacement.md#main)

<a id="main"></a>

## 1　任意维数的任意支撑

实仿射空间 $\mathbb R^h$ 中有 $n$ 个标号，允许重合。给定仿射函数 $X,Y$ 和实齐次二次型 $Q$，映到平面
$$
                            F(p)=(X(p),Y(p)+Q(p)).
$$
令 $R=n/k,\ L=\log(2R)$，查询为所有在原空间共线的 $k$ 元子集的像的凸包。只要求共线，不要求在列中连续出现或等距。每条输入直线可以有任意多个标号。

**定理 1。** 下表中横截数上界的常数均与 $h$ 无关。

| 二次项假设 | 上界 |
|---|---|
| $Q$ 半正定或半负定 | $O(RL^3)$ |
| $Q$ 为两个实线性形式的乘积 | $O(RL^4)$ |

两条都允许任意平面可逆仿射变换。特别地，从平面出发时，任意二次映射只要两坐标的齐次二次部分线性相关，就有 $O(RL^4)$。此处不主张同一结论覆盖高秩不定型或两个无关的高维二次部分。

<a id="proof"></a>

## 2　从一条直线的三个参数读出弦高

写输入直线为 $p+tv$。若 $X$ 沿直线恒定，或 $Q(v)=0$，像共线。否则取 $e=(0,1)$，对 $t_i<t_u<t_j$，像的外弦在中间项处相对该项的纵移精确为
$$
                    E_{iuj}=Q(v)(t_u-t_i)(t_j-t_u).
$$
若 $Q=A B$ 是两线性形式的积，取这两形式本身为 [489](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#main) 的两项函数。速度为 $|A(v)|,|B(v)|$，可取 $C=1$，第二条得证。这里某一速度相对另一速度可任意小。

设 $Q$ 半正定，半负定反射处理。写 $Q(v)=\|Dv\|_2^2$。取一份标准高斯向量 $g$，用同一函数
$$
                           A(u)=B(u)=\langle g,Du\rangle
$$
给全体标号排序。对每条指定的非退化输入线，$|\langle g,Dv\rangle|/\sqrt{Q(v)}$ 分布为标准实正态的绝对值，落在 $[1/2,2]$ 内的概率有绝对正下界。在此事件上用速度 $|\langle g,Dv\rangle|$，取 $C=4$ 即可。489 的固定子集取整份查询，平均时每个小组对应四点固定，这就给出第一条。无须让一次投影同时近似所有方向。$\square$

<a id="condition"></a>

## 3　不定型的有条件版本

若 $Q=Q_+-Q_-$，两项半正定，则对所有满足
$$
              |Q(v)|\ge c\,(Q_+(v)+Q_-(v)),\qquad c>0
$$
的方向同时有 $O_c(RL^3)$。直接对 $Q_++Q_-$ 抽高斯投影即可。因而要用一个固定的高维二次型在这一模型中造超过该界的例子，必须处理两项很接近、方向上的实际二次值非零的部分。恰为零的方向只产生线段。

[294](294_optimal_grid_growth_and_bits_for_four_indices.md#models) 对其他类型的映射给出格线上的上界，使用步向量的算术结构。本篇改为限制二次项，可以去掉对输入支撑和每一列内间距的要求。

<a id="english"></a>

## English proof

Take $n$ possibly repeated labels in $\mathbb R^h$ and the map $F(p)=(X(p),Y(p)+Q(p))$ for affine $X,Y$ and a homogeneous quadratic $Q$. Consider the hulls of the images of all $k$-subsets collinear in the source. With $R=n/k$ and $L=\log(2R)$ the transversal number is $O(RL^3)$ for semidefinite $Q$ and $O(RL^4)$ for a product of two real linear forms. Constants are independent of $h$. There are no restrictions on the support, spacings or line lengths. In particular a planar quadratic map with linearly dependent homogeneous quadratic parts has the latter bound, by an invertible affine output change and classification of real binary quadratics.

On a source line $p+tv$ the images are collinear if $X$ is constant there or $Q(v)=0$. Otherwise take $e=(0,1)$. The signed vertical chord gap is exactly $Q(v)(t_u-t_i)(t_j-t_u)$ for $t_i<t_u<t_j$. For $Q=AB$ take the two linear forms as the keys of [489](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#english), with speeds $|A(v)|,|B(v)|$ and $C=1$.

For the semidefinite case reflect if needed and write $Q(v)=\|Dv\|_2^2$. Take a single standard Gaussian vector $g$ and the common key $\langle g,Du\rangle$ for both orders. For each nondegenerate direction, the ratio $|\langle g,Dv\rangle|/\sqrt{Q(v)}$ has the absolute standard normal law. It lies in $[1/2,2]$ with absolute positive probability. Use $C=4$ and the entire query as the fixed subset in 489. Its averaging argument requires only this per-query probability, so the dimension plays no role.

More generally if $Q=Q_+-Q_-$ for positive semidefinite parts, all directions with $|Q(v)|\ge c(Q_+(v)+Q_-(v))$, $c>0$, have a common $O_c(RL^3)$ bound by projecting the sum. Zero directions yield segments. Near cancellation in a higher-rank indefinite form remains outside this argument. $\square$
