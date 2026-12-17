# 496　四指标弯曲改用任意支撑，仍不能得到超多对数增益

2026-12-18 · [English proof](#english) · [弦高的商](495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#main) · [四指标下界](293_four_direction_indices_in_planar_weak_nets.md#map) · [原来的格线紧阶](294_optimal_grid_growth_and_bits_for_four_indices.md#models)

<a id="main"></a>

## 1　只在所用方向上分解行列式

设 $P$ 是 $\mathbb R^h$ 中任意 $n$ 个标号，
$$
       F(p)=(S(p),W(p))+\rho (Q_1(p),Q_2(p)),\qquad \rho\ne0 ,
$$
其中 $S,W$ 为线性形式，$Q_i$ 为齐次二次型，允许另加平移。记 $R=n/k,\ L=\log(2R)$。考虑任意指定方向上的共线 $k$ 元子集的像凸包。在每个用到的输入线段上，写 $v$ 为任意一个非零方向向量，令
$$
       s_v(p)=dF_1(p)v,\qquad w_v(p)=dF_2(p)v,\qquad
       \Delta_v=s_v(p)Q_2(v)-w_v(p)Q_1(v).
$$
因 $p$ 沿线移动时两导数的增量为同一倍数的 $Q_1(v),Q_2(v)$，$\Delta_v$ 沿线不变。

**定理 1。** 给定固定常数 $C$。设有四个对整个输入定义的实线性形式 $A_1,A_2,A_3,A_4$，在每条所用且像不共线的线段上，对所有 $p$ 满足
$$
       |s_v(p)|\asymp_C |A_4(v)|>0,\qquad
       |\Delta_v|\asymp_C |A_1(v)A_2(v)A_3(v)|>0.                  \tag{1}
$$
则横截数至多 $O_C(RL^{10})$。允许固定常数套形式取并。该结论不限制 $h$、坐标大小、每条线用到的标号间距或同向线覆盖率。

**证明。** 设参数为 $t$，则 $s_v$ 沿线同号。由 [491 式 (2)](491_small_quadratic_bends_of_every_planar_line_table.md#gap)，取 $e=(0,1)$，有
$$
       E_{iup}=\frac{\rho\Delta_v}{s_v((P_i+P_p)/2)}
                                (t_u-t_i)(t_p-t_u).
$$
这里 $P_i,P_p$ 为输入弦端点。按 $A_j$ 排序的速度正是 $|A_j(v)|$。因此用 495，取 $B_u=|\rho|$，依次用 $A_1,A_4,A_2,A_3$，取幂 $1,-1,1,1$ 即证。若某些线段像共线，按像作线段强网补入。$\square$

<a id="four"></a>

## 2　可限制方向而不限制支撑

沿用 [293 §3](293_four_direction_indices_in_planar_weak_nets.md#map) 的线性形式 $A,A',B,B',C,C',Z,x_0$。考虑所有满足下式的方向，包括没有给出任何整数格盒的情形：
$$
 x_0 A'=A^2,\qquad x_0 B'=B^2,\qquad x_0 C'=C^2,\qquad
                         (A+B+C)BCZ\ne0 .                          \tag{2}
$$
这里所有形式都在 $v$ 上取值。对映射
$$
       (S_0,W_0)=(A+B+C,A'-B'-C'),\qquad
       (Q_1,Q_2)=(-x_0Z,-(A-B-C)Z)
$$
有
$$
                       S_0 Q_2-W_0 Q_1=2BCZ
$$
在 (2) 上成立。对于任意先给定的有限标号集，只有有限多个由不同位置决定的方向。故把 $S,W$ 在 $S_0,W_0$ 附近取得足够近，再把 $|\rho|$ 取得充分小，可在所有这些线段上同时满足 (1)，四个键正是 $B,C,Z,S_0$。可最后再小幅改变两个二次型，保持常数倍比较。只由重合项组成的查询单列处理。

因此，即使用任意实数支撑，在更一般的 (2) 方向族上任取每条线的重子集，按此办法作足够小的二次变形，也只需 $O(RL^{10})$ 个刺点。293 的原方向在 (2) 内。这个结论与 [294](294_optimal_grid_growth_and_bits_for_four_indices.md#models) 互补。该篇对格盒或满足覆盖条件的等差列允许一般有界次数映射，得到更紧的对数阶。此处把等差性和覆盖率两项同时去掉，代价是限定弯曲机制及放宽对数幂。

若要沿这一方法构造超过所有固定次多对数的下界，只改支撑或只将格线换成间距不均的行不够。一个还未受到本定理控制的方向是使 $\Delta_v$ 在许多行上因相消而极小，且难以在所用方向上由固定数量的线性因子作常数倍估计。

[有理数核验](../experiments/verify_rank_chord_bounds.py)复算 3,000 组一般二次弦、632 组倒数坐标调和平均、5,103 组内外弦夹逼、586 组负指数和方向恒等式及 5,402 次子表重量收缩。有限核验不代替一般证明。

<a id="english"></a>

## English proof

Let $P$ be any $n$ labels in $\mathbb R^h$, and $F=(S,W)+\rho(Q_1,Q_2)$ up to translation with linear $S,W$, homogeneous quadratics $Q_i$ and $\rho\ne0$. Put $R=n/k$ and $L=\log(2R)$. Use hulls of images of $k$-subsets collinear in prescribed directions. For a direction $v$ write
$$
 s_v(p)=dF_1(p)v,\quad w_v(p)=dF_2(p)v,\quad
 \Delta_v=s_v(p)Q_2(v)-w_v(p)Q_1(v).
$$
The last quantity is constant along the line because the derivatives change by a common multiple of $(Q_1(v),Q_2(v))$. Suppose four fixed linear forms on the input give, throughout every used segment with noncollinear image,
$$
 |s_v(p)|\asymp_C|A_4(v)|>0,\qquad
 |\Delta_v|\asymp_C |A_1(v)A_2(v)A_3(v)|>0 .
$$
Then $O_C(RL^{10})$ points suffice, independently of dimension, spacings and parallel-class coverage. Constantly many such systems are allowed.

Indeed $s_v$ has constant sign, and the chord identity in [491](491_small_quadratic_bends_of_every_planar_line_table.md#english) gives
$$
 E_{iup}=\frac{\rho\Delta_v}{s_v((P_i+P_p)/2)}(t_u-t_i)(t_p-t_u)
$$
for a vertical displacement, where $P_i,P_p$ are source endpoints. Use [495](495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#english) with keys $A_1,A_4,A_2,A_3$, powers $1,-1,1,1$ and $B_u=|\rho|$. Collinear images are covered separately by segment nets.

In particular use the forms of [293](293_four_direction_indices_in_planar_weak_nets.md#map) and all directions satisfying
$$
 x_0A'=A^2,\quad x_0B'=B^2,\quad x_0C'=C^2,\quad (A+B+C)BCZ\ne0
$$
on $v$. Put $S_0=A+B+C$, $W_0=A'-B'-C'$, $Q_1=-x_0Z$ and $Q_2=-(A-B-C)Z$. The identity $S_0Q_2-W_0Q_1=2BCZ$ holds on these directions. For any fixed finite support, take $S,W$ sufficiently close to $S_0,W_0$, then $|\rho|$ sufficiently small, and optionally perturb the quadratics sufficiently little. The bounds hold simultaneously on all used segments with keys $B,C,Z,S_0$ by finiteness and compactness. Repeated locations alone are handled separately.

This includes the four-index directions of 293 on arbitrary real supports. Changing the support and allowing nonuniform spacings alone cannot convert that particular bending mechanism into a gain beyond all fixed polylogarithms. The sharper logarithmic order of [294](294_optimal_grid_growth_and_bits_for_four_indices.md#english) uses additional input structure and permits more general maps. Near cancellation of the determinant without a bounded-factor description of this kind remains outside the present theorem. $\square$

[Exact checks](../experiments/verify_rank_chord_bounds.py) cover general quadratic chords, reciprocal coordinates, rank intervals, ordered powers, the direction identity and the mass decrease at a split. These finite checks supplement the proofs.
