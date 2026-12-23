# 1031　三维只需原蓝接触的一个对数乘三次双对数，不再要求交段矩

2026-12-23 UTC · [原单表条件](937_a_nearly_second_log_moment_for_unrestricted_spatial_cycles.md#main) · [两表条件](943_a_logarithmic_moment_on_actual_segments_and_blue_contacts.md#main) · [原边终点](1029_charging_physical_stops_on_a_probe_rim_by_a_single_real_gap.md#main) · [真面终点](1030_a_real_stop_is_next_to_a_blue_contact_as_wide_as_the_walk.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个条件

沿用 782 的原长列抽样。三维 $n$ 张三角形，$m$ 为有公共点的三元组数，$p=r/n$，$N=r^2+mp^3$，$1\le r\le n$。$w_b$ 为原蓝接触 $b$ 内部的红横穿总数，直接与横侧均计。取
$$
             L(t)=1+\log(1+t),\qquad J(t)=1+\log L(t).
$$

**定理 1。** 一般位置下，有满足手册第 7 问开冲突限额、内部两两不交的普通四面体切割，规模为
$$
                 \boxed{\displaystyle
          O\left(N+\mathbb E\sum_b L(w_b)J(w_b)^3\right).}          \tag{1}
$$
若一般位置趋近列上有统一上界，151 的极限处理给退化情形。充分条件之一为，存在固定 $\eta>0$，对所有整数 $a\ge0$ 有
$$
            \mathbb E\#\{b:w_b\ge 2^a\}
                   \le C_\eta N/(1+a)^{1+\eta}.                    \tag{2}
$$
也可将分母换为 $(1+a)(1+\log(2+a))^{4+\eta}$。两项各自都足够，均不对非真标签的实际相交段加条件。

## 2　变动的位置

**证明。** 保留 940 式 (2) 及 942 的五类分配。记 $E_0$ 为 940 的步费。对前三类和第 4 类照 943 §§2–3，合计 $O(E_0)$。在第 5 类仅选一份终点。按实际交段在向指定端行走时首先遇到的障碍分类。

* 原边停止用 1029，期望 $O(E_0)$。这是按最后延长矩形的档估计每个实际原边交点的使用次数，继而按原边上真面间隔的重量截尾。
* 真面停止用 1030，期望 $O(N+\mathbb E\sum_b L(w_b)J(w_b)^2)$。这里按到达行旁边的一次原蓝接触截断名次。到达行包括 942 §4 允许借用的单格。

保留 940 式 (3) 对 $E_0$ 的估计，得到 (1)。证明从未以整条交段的长度或其横穿数为截断值。单独估计 943 的最后一项可能仍然很难；(1) 无须该估计。

原蓝接触总数的期望为 $O(N)$。函数 $L(2^a)J(2^a)^3$ 的一阶差为 $O((1+\log(2+a))^3)$，用二进分部求和即得两项充分条件。$\square$

## 3　所剩的几何问题

第 937 篇要求单表 $L^2J$，第 943 篇允许 $LJ^3$ 但还需要另一张交段表。现在 $LJ^3$ 单独足够。例如一个形式上的分档分布 $\Pr(w\ge 2^a)\asymp(1+a)^{-3/2}$ 满足本篇要求，而未截断的 $L^2J$ 矩发散。这个比较只涉及条件本身。

(2) 仍按**实际接触**计数。不能把一条交线上的许多段合为一个标签对，不能遗漏 $x=$ 常数的横侧。到此没有得到任意输入上的 (2)，没有闭合手册原问。

<a id="english"></a>

## English proof

For the original contact surface of Note 782, count all interior red crossings of each actual blue contact, including transverse ones. The tetrahedral cutting bound is (1). Retain the selected-subtree argument of Note 940 and the five classes of Note 942. The first four classes cost $O(E_0)$ by Note 943. Choose just one final stop for each remaining through pair per selected subtree. Physical rim stops cost $O(E_0)$ by Note 1029, using the gaps on input edges. Real stops cost the blue sum with exponent two on $J$ by Note 1030, using a neighbouring blue contact of the terminal row to truncate the rank. Apply Note 940 (3). This argument bypasses the full pair-segment moment. Dyadic summation gives both sufficient tails. They concern separate contacts and remain unproved in general.
