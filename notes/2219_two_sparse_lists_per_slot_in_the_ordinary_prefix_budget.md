# 2219　接回三列普通前缀，特殊槽的标签可由两张表任意稀疏地相加

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1813](1813_the_exact_entropy_loss_per_rotating_marker_with_joint_coding.md) · [2097](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md) · [2214](2214_optimal_prefix_cost_with_arbitrary_marker_growth.md) · [2217](2217_charging_deleted_coordinates_with_only_two_endpoint_tests.md) · [2218](2218_a_sharp_prefix_bound_for_two_arbitrarily_sparse_lists.md) · [有限核验](../experiments/handbook_20261223/sparse_marker_copies_overlap_and_three_slot_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　各层的允许集没有密度要求

用 [1813](1813_the_exact_entropy_loss_per_rotating_marker_with_joint_coding.md) 的固定特殊槽读数和 [2097 第三节](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md#s3) 的普通前缀预算。这里**不再要求** [2214](2214_optimal_prefix_cost_with_arbitrary_marker_growth.md) 的二进差投影，也无须按 [1813](1813_the_exact_entropy_loss_per_rotating_marker_with_joint_coding.md) 式 (1) 检查较低层的同槽标签数。

设有若干层，按更新次序编号。第 $i$ 层指定一个特殊槽 $a(i)\in\{1,2,3\}$，其标签是两张表上一个允许的下标对，标签位移为这两项之和。记允许下标对数为 $N_i$，允许集任意。一张表时另一张取常数。状态为三列累计的 $\ln N_i$，可有初值，在使用行向量 $p,f$ 时按降序排成 $s$。每步只要求两张表各自的长度不超过
$$
                         \exp(fs+C_0),                              \tag{1}
$$
然后在实际特殊槽所在的列加 $\ln N_i$。$C_0$ 是固定常数，$p,f,\tau$ 见 [2214 第二节](2214_optimal_prefix_cost_with_arbitrary_marker_growth.md#s2)。

把同一槽 $j$ 特殊时的标签串及其总位移记为 $J_j,X_j$，记 $J=(J_1,J_2,J_3)$。取 $S$ 条不同的记录 $(W,J)$，$W=(W_1,W_2,W_3)$。负号槽为 $J$，正号槽原位为 $(W_j,J_{\ne j})$，移后为 $B_j=W_j-X_j$。要求 $(W_j+X_j)_{j=1}^3$ 恢复整条记录。允许跨层联合选词、任意删边和依赖。$J$ 的实际值数为 $N$，正号槽两端实际值数分别为 $A_j,C_j$。令
$$
 \begin{aligned}
 \mathcal D&=\ln\frac{N^{1-2r}\prod_j A_j^r C_j^{1-r}}{S},
 &L_*&=\sum_i\ln N_i-\ln N,\qquad H=1+ps ,
 \end{aligned}
$$
$r=1-\beta_G/3,\ \mathcal E=-r\ln r-(1-r)\ln(1-r)$。$L_*$ 只计算整串支持相对逐层允许集乘积的损失，单层内任意稀疏均不产生这项。

**定理。** 对任意固定 $\epsilon>0$，
$$
 \boxed{\displaystyle
   \mathcal D+\epsilon L_*
          \ \ge\ \frac{\mathcal E}{\ln\tau}
               \left(\ln\frac{H_{\rm end}}{H_{\rm start}}
                    +b\ln\frac{\tau^2}{\tau+1.5}\right)-O_\epsilon(1).}          \tag{2}
$$
$b$ 是第二节中两张表都计费的整块数。若整串支持是各层允许集的直积，则 $L_*=0$，不限制实际记录在不同标签串上的权重。初值有界、终值达到 $n$ 时，仍须付 $(\mathcal E/\ln\tau)\ln n-O(1)$，主系数由 [2214 第四节](2214_optimal_prefix_cost_with_arbitrary_marker_growth.md#s4) 的单表例子取到。

<a id="s2"></a>

## 2　在同一列中合并短步，按全局次序结算

三槽分别保留尚未结算的步。下一次结算是全局第 $h$ 次时，取 $t_h=h^{10}$。每走一步，把它加入所属槽。一旦某槽未结算步的 $\ln N_i$ 之和达到 $t_h$，把该槽这些步组成整块结算，清空该槽，另两槽不动，令 $h$ 加一。其余槽留存量各自仍不足下一门槛。结束后各槽尾部不收费。

只把结算过的量加入一份比较状态 $\bar s$，初值相同。令 $\bar H=1+p\bar s$。在第 $h$ 块最后一步之前，各槽至多差 $t_h$，排序后对应项也至多差 $t_h$。把本块较早的步号全部并入最后一步第一张表。由 (1)，两张新表的对数长度均至多
$$
                   Y=f\bar s+C_1t_h .
$$
取 $C_1$ 充分大，可依赖 $C_0$。设本块步号数为 $e^x$，按每步允许集作乘积，则 $t_h\le x\le2Y$。

若 $x\ge Y+(1+x)^{3/4}$，两个坐标各自删除后均满足 [2217 式 (1)](2217_charging_deleted_coordinates_with_only_two_endpoint_tests.md#s1)，记 $b_h=2$。否则并成一张表，记 $b_h=1$。这时 $x\ge(1+x)^{3/4}/2$。统一取 $c=1/2$。记 $b=\#\{h:b_h=2\}$，$\mathcal L=\sum_h b_h$。

<a id="s3"></a>

## 3　三槽分摊外推歧义

记录均匀取样。令 $V_j=(W_j,J_j)$，
$$
 T(V)=\sum_j H(V_j)-H(V_1,V_2,V_3),\quad
 d_j=H(V_j\mid W_j+X_j),\quad \Delta_*=\ln N-H(J).
$$
本节符号 $H(\cdot)$ 表示熵。记
$Q_j(P)=rI(J_j;W_j\mid P)+(1-r)I(J_j;B_j\mid P)$。由 [1813 式 (4)、(5)](1813_the_exact_entropy_loss_per_rotating_marker_with_joint_coding.md)，
$$
 \begin{aligned}
 \mathcal D&\ge(1-2r)\Delta_*+(r/8)T(V)
       +\sum_j[\tfrac34 Q_j(J_{\ne j})+\tfrac14Q_j(\varnothing)],\\
                 \sum_j d_j&\le T(V).
 \end{aligned}
$$
对每个槽依次取这两种旁信息，应用 [2217](2217_charging_deleted_coordinates_with_only_two_endpoint_tests.md#s1)。同槽整块按完成次序排列，槽内第 $a$ 块的全局编号 $h\ge a$，故该篇式 (2) 可用 $l_a=a^{10}$。对按槽合并的全部步号，任一种旁信息下的熵亏损都不超过
$$
                         \sum_i\ln N_i-H(J)=L_*+\Delta_* .
$$
条件外推歧义至多 $d_j$。于是上式两种 $Q_j$ 均至少为该槽的整块收费数乘 $\mathcal E$，减去 $O_\delta(1)+\delta(L_*+\Delta_*+d_j)$。取 $3\delta\le\min(\epsilon,1-2r)$ 且 $\delta\le r/8$，得
$$
                   \mathcal D+\epsilon L_*\ge\mathcal E\mathcal L-O_\epsilon(1).      \tag{3}
$$

<a id="s4"></a>

## 4　同一个临界增长率

[2214 式 (3)](2214_optimal_prefix_cost_with_arbitrary_marker_growth.md#s2) 的重排证明给 $p\bar s'\le\tau p\bar s+x-f\bar s$ 和 $f\bar s\le1.5p\bar s$。当 $b_h=1$ 时，
$$
 \bar H'\le\tau\bar H+C(t_h+\bar H^{3/4}).
$$
这里用了 $x<Y+(1+x)^{3/4}$ 和 $x\le2Y$。当 $b_h=2$ 时，直接有 $\bar H'\le(\tau+1.5)\bar H+Ct_h$，且 $\tau+1.5<\tau^2$。

第 $h$ 块结算前 $\bar H\ge1+\sum_{a<h}t_a$。因此 $\sum_h\bar H^{-1/4}$ 有界。每步的乘数至少为二，$\sum_h2^{-h}t_h$ 有界。与 [2218 第三节](2218_a_sharp_prefix_bound_for_two_arbitrarily_sparse_lists.md#s3) 相同地除去累计乘数再求和，末尾三份未结算量各不足下一门槛，得到
$$
 H_{\rm end}\lesssim H_{\rm start}\tau^{\mathcal L}
                    ((\tau+1.5)/\tau^2)^b .
$$
与 (3) 合并即得 (2)。$\square$

这一限制使用了每层两张表的长度上界、固定的特殊槽和各槽的实际读数。若特殊槽只能识别一个联合标记的一部分，或可取三张以上的短表，不能直接套用 (2)。
