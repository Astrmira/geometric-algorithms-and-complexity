# 1218　平面弱网、分数刺穿与整点位数的同一条新下界

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [初次两表合并](1213_the_two_scale_lower_bound_for_weak_nets_and_fractional_piercing.md#main) · [一次筛选](1216_compressing_all_marked_layers_with_one_collision_deletion.md#main) · [正密度拼接](1217_a_dense_low_interval_and_moving_all_private_digits_to_the_top.md#high) · [坐标精度](934_integer_positions_with_span_proportional_to_the_number_of_records.md#main) · [English proof](#english)

<a id="main"></a>

## 1　主结论

用二进对数，设 $R$ 充分大，令
$$
 X=\log\log R,\quad T=\log X,\quad \ell=\log T,\qquad
 \eta=\log 3-2/3,\qquad
 G(R)=\frac{(\log R)^4(\log\ell)^{\eta-2/3}}{X^2 T^\eta\ell^{2/3}}.
$$
这里 $\ell$ 取实数，用于构造时再向上取整。$f_2(R)$ 为平面上有限非空点集对全体凸集的最坏弱 $1/R$ 网大小，$F_2(R,m)$ 只考虑位于 $[-2^m,2^m]^2$ 的整点集。两者的刺点均可在平面任意位置。

**定理。** 有绝对常数 $C$，使
$$
 \boxed{\displaystyle
      f_2(R)=\Omega(RG(R)),\qquad
      F_2(R,m)=\Omega(R\min\{m,G(R)\})\quad(m\ge C\log R).}         \tag{1}
$$
整点可取无三点共线，点数 $\Theta(R\min\{m,G(R)\})$。同一实例给出有限凸多边形族，分数刺穿数至多 $R$，普通刺穿数至少同阶。与 1213 相比，下界再提高因子 $(\log\ell)^\eta$。这里保留了外部刺点、低位宽段和整点坐标三个条件。

## 2　计数

1217 的记录满足 1213 几何代入所需的全部条件。把其中 $B$ 处的精度上界改成 $16B$，取足够大的固定粗底系数即可。按 1212 选 $h,k$，其余参数依 1217。特别地，$W_0=bD\asymp\ell$，$b\asymp\log\ell$，$2^h\asymp\log\ell$（用 $D_i\le D_{i-1}^2$ 给下界），$2^k\asymp T/\log\ell$。这里 $h$ 表示短表层数。

取共同位置数 $W=\lceil C'W_z K\rceil$。由 1217 式 (1)、(3) 和 1212 的末层选择，
$$
\begin{aligned}
 \frac{S}{W^4}
 &\asymp \frac{S_0}{W_z W_0}\frac{L^2}{3^k X^2}\\
 &\asymp \frac{1}{b\,2^h}\frac{(2^k 2^h/D)^{2/3}}{3^k X^2}\\
 &\asymp \frac{(2^k)^{-\eta}(2^h)^{-1/3}}
               {X^2\ell^{2/3} b^{1/3}}
 \asymp \frac{G(R)}{(\log R)^4}.                                    \tag{2}
\end{aligned}
$$
因此按 [1213 §1](1213_the_two_scale_lower_bound_for_weak_nets_and_fractional_piercing.md#main) 作实数门槛的相邻对数插值，取每粗指标 $H_0=2^n$ 种，令 $p=4n+\lceil\log S\rceil,\ q=2^p$。$q\asymp H_0^4 S\asymp G(R)$。以下重复关键几何条件以说明对剩下的记录只需筛选一次。

* 所有顶端私人数字都在保留的标记记录上独立添加，两个整数码各自解码。每条留下的记录仍有全部规定的正平移和合法的偏移，$O(H_0)$ 个普通坐标和 $S$ 个时钟即可。[686 §3](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#cover) 给出正比例整列。
* 在 [687](687_a_small_slope_correction_shared_by_all_coarse_indices.md#main) 中按实际 $F$ 次序作斜率修正。1217 保证 $J\le0$，十六位修正用到的全部位置计入 $W$。取粗底 $2^{C''B}$，两轮粗筛后的被弃残差小于表内最小间距平方的四分之一。至多四个剩余粗组按 [688](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#charge) 使用 $F,I$ 和修正，1217 的窗口比例总和给每实刺点共 $O(q)$ 个标记。
* [681 §1](681_marking_unequally_spaced_rows_by_two_slope_references.md#proof) 的全部半列测试遂给普通刺穿数 $\Omega(Rq)$，不交副本中每标号赋 $2/q$ 的总分数价至多 $R$。标号数为 $\Theta(Rq)$。

## 3　整数实现

由 1217 式 (3)，$B=\Theta(S)$。普通位置、速度、时刻和修正刻度的初始二进精度均为 $O(B)$。投影系数中粗幂的次数为 $O(H_0^4)$，故所有初始绝对值及公共分母至多 $2^{O(H_0^4 B)}=2^{O(q)}$。线性扰动、二次扰动和弯曲所需的严格余量可在这个精度的常数倍内满足。具体使用 [684 §5](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#precision) 与 [934 §5](934_integer_positions_with_span_proportional_to_the_number_of_records.md) 的步骤，先避开有限个线性投影退化式，再保持初始空交和斜率界，最后把所有三点共线式加入二次扰动的避零清单。由于标号数和列数的对数至多 $O(\log R+\log q)=O(q)$，清单所需的网格分母也只需 $O(q)$ 位。统一放大后即为无三点共线的整数点集。副本之间选分离整平移的额外精度为 $O(\log(Rq))$。故完全增益使用至多 $c_1 G(R)$ 位。

若位数 $m$ 较小，取充分大的 $R'\le R$，使
$$
                 G(R')=\min\{G(R),m/(2c_1)\}.
$$
函数在最终区间连续严格递增，由各对数因子的对数导数直接得到。因 $m\ge C\log R$，有 $R'\to\infty$。在分离盒内放 $\lfloor R/R'\rfloor$ 个该实例的副本，每个测试仍含至少总数的 $1/R$，总分数价至多 $R$。按 684 的跨副本整平移避线计数，多花 $O(\log(RG(R)))\le m/2$ 位即可。点数和刺穿下界均具有 (1) 的量级。$\square$

## 4　边界

本篇只给下界。1215 的单首段模型不包含这里的短时刻表。构造尚未达到 $R(\log R)^4/X^2$，更未匹配 [一般平面上界](1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md#main)。这些对数改进不决定原题中 $R$ 的最优幂次。

<a id="english"></a>

## English proof

Let $X=\log_2\log_2 R$, $T=\log_2 X$, $\ell=\log_2 T$ and $\eta=\log_2 3-2/3$. For unrestricted piercing points the worst planar weak net size is at least a constant times $RG(R)$ as defined above. On an integer grid of $m\ge C\log R$ bits per coordinate the bound is $\Omega(R\min(m,G(R)))$, in general position. The polygon tests have fractional piercing number at most $R$.

By 1217 the low table has $S_0\asymp M$ and $M/W_z\asymp D/2^h$. The complete span is comparable to $S$. The normalized count is (2) because the three last shifts have length $L\asymp(2^k2^h/D)^{1/3}$ in each private coordinate. The two stopping depths give the claimed power $\eta-2/3$ of $\log\ell$. The interval sum and the joint position bound of 1217 transfer through 681 and 686–688 exactly as in 1213, yielding a half-column size parameter $q\asymp G(R)$ and integral cost $\Omega(Rq)$.

The preliminary common denominator and absolute values need $O(H_0^4 B)=O(q)$ bits. The perturbation and separation argument of 684 §5 uses only $O(q)$ bits since the logarithm of the number of labels and columns is also $O(q)$. For smaller budgets apply this at $R'$ with $G(R')=\min(G(R),m/(2c_1))$ and take separated integer translates. This gives (1).
