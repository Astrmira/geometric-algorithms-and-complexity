# 2213　联合编码的每一层都可以换槽，费用仍按整次翻动累加

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1813](1813_the_exact_entropy_loss_per_rotating_marker_with_joint_coding.md) · [2104](2104_a_positive_cost_per_common_marker_without_a_designated_column.md) · [2210](2210_entropy_of_signed_bit_changes_from_the_smaller_endpoint.md) · [2211](2211_a_short_list_for_fewer_than_t_bit_changes.md) · [有限核验](../experiments/handbook_20261223/conditional_bit_changes_matching_weights_and_prefix_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只要求能从一对读数看出二进差

沿用 [2104](2104_a_positive_cost_per_common_marker_without_a_designated_column.md#s1) 的计数。给 $S$ 条不同记录 $(J,Y_1,Y_2,Y_3)$，其中 $J=(J_g,\ldots,J_1)$ 有 $N$ 个不同串。平移 $U$ 由 $J$ 决定，正号槽原位为 $X_j=Y_j+U$，移后为 $Y_j$。记两端值数为 $A_j,C_j$。下面只要给定 $J$ 后各对读数互相确定即可。固定 $0<r<1/2,\ \ell=1-r,\ a=1-2r$，令
$$
 \mathcal E=-r\ln r-\ell\ln\ell,\qquad
 \mathcal D=\ln\frac{N^a\prod_{j=1}^3 A_j^r C_j^\ell}{S}.
$$

按记录均匀取样，律记为 $\nu$。另以 $\mu$ 表示不同的 $N$ 个串上的均匀律。按从高到低的顺序读标记，第 $i$ 层已知 $P_i=(J_g,\ldots,J_{i+1})$。给定 $P_i=\pi$，选一个特殊槽 $j=j(i,\pi)$。

* 另外两槽原则上各自由原位读出 $J_i$。实际读不出多少就扣多少，定义
$$
 L=\sum_i\mathbb E_{\pi\sim\nu_{P_i}}
            \sum_{k\ne j(i,\pi)}H_\nu(J_i\mid X_k,P_i=\pi).
$$
* 对每一层要收费的分支，特殊槽有两个二进词 $W=w_{i,\pi}(X_j)$、$B=b_{i,\pi}(Y_j)$，满足 $W-B=\psi_{i,\pi}(J_i)$，其中 $\psi_{i,\pi}$ 单射。长度、映射和槽均可依赖高层。两端各自只用自己的读数和 $\pi$。可略过任意不收费的分支。

不要求知道低层，不限制低层差集，也不要求特殊槽或整个表能从外推码反解。在 [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md)、[2212 第三节](2212_sharp_weighted_matchings_for_signed_binary_differences.md#s3) 的直积中，取当前块的高位就够。更一般时，**能作这样的投影是额外假设**。它使下述结果与 [1813](1813_the_exact_entropy_loss_per_rotating_marker_with_joint_coding.md)、[2104 第四节](2104_a_positive_cost_per_common_marker_without_a_designated_column.md#s4) 所处理的范围不同。

<a id="s2"></a>

## 2　每个分支只用自己的概率偏差

在 $(i,\pi)$ 的条件律中记
$$
 \begin{aligned}
 x&=-\ln\max_z\mu(J_i=z\mid P_i=\pi),\qquad
 \Delta=D_{\rm KL}(\nu_{J_i\mid \pi}\Vert\mu_{J_i\mid\pi}),\\
 b&=1+\min\{H_\nu(W\mid\pi),H_\nu(B\mid\pi)\},\\
 D&=r I_\nu(J_i;W\mid\pi)+\ell I_\nu(J_i;B\mid\pi),\qquad
 Q=D+a\Delta .
 \end{aligned}
$$
不收费处分支费用置零。下式允许 $x$ 任意小，乃至每层都不一样。
$$
                \boxed{\displaystyle
        \mathcal D+rL\ \ge\ \sum_i\mathbb E_{\pi\sim\nu_{P_i}} Q.}     \tag{1}
$$

确实由给定 $J$ 后各对读数等价及条件熵次可加，
$$
 \mathcal D\ge a(\ln N-H_\nu(J))-2rH_\nu(J)
                  +\sum_k[r I_\nu(J;X_k)+\ell I_\nu(J;Y_k)] .
$$
式中第一个括号按相对熵链式法则恰分成各层 $\Delta$ 的期望之和。再按同一顺序展开各互信息，两个非特殊槽的原位项之和为 $2rH_\nu(J)-rL$。只留下特殊槽两项，投影到二进词即得 (1)。这一步不需要将总偏差重复用在每一层。

在收费分支上，取 $m=e^x$，对 [2210](2210_entropy_of_signed_bit_changes_from_the_smaller_endpoint.md#s1)、[2211](2211_a_short_list_for_fewer_than_t_bit_changes.md#s1) 用常数旁信息和上述条件参考律。因 $H_\nu(J_i\mid\pi)\ge x-\Delta$，对仅依赖 $r$ 的充分大常数 $K,C$ 有
$$
 \begin{aligned}
 Q/\mathcal E&\ge (x-C)/\lambda
                   &&(\lambda\ge\max(K,\ln b)),\\
 Q/\mathcal E&\ge t-C_t\min\{1,(b^{t-1}e^{-x})^{c_t}\}
                   &&(t=1,2,\ldots).                               \tag{2}
 \end{aligned}
$$
这里 $K\ge\mathcal E/a$，$C_t\ge t,\ c_t>0$ 可依赖 $t,r$。在每一分支独立选择 $(2)$ 中最有利的一条。若参考标记串是笛卡尔积且第 $i$ 层有 $m_i$ 个标记，则 $x=\ln m_i$。特别地，$t$ 有界时，只要所选各项的误差期望之和有界，就须支付 $\mathcal E\sum_i\mathbb E_\nu t_i-O(1)$，容许 $rL$ 的扣减。

<a id="s3"></a>

## 3　很小的增长也要收费

存在 $c>0$ 仅依赖 $r$，使每个收费分支都有
$$
                      Q/\mathcal E\ge c\min(1,x).                    \tag{3}
$$

在当前分支令 $p_z=\nu(J_i=z\mid\pi)$。给每个正质量的 $z$ 记
$$
 d_z=rD_{\rm KL}(\nu_{W\mid z}\Vert\nu_W)
                   +\ell D_{\rm KL}(\nu_{B\mid z}\Vert\nu_B).
$$
两个不同的 $z,z'$ 在某一位的有号差至少相差一。该位两端在 $z,z'$ 下的四个条件均值，分别减各自的无条件均值，所得绝对值之和至少一。对任一位，条件律到无条件律的相对熵至少是均值差平方的两倍。这可先投影到该位，再用二元相对熵关于第一参数的二阶导数至少为四。由加权 Cauchy 不等式，$d_z+d_{z'}\ge r\ell$。独立取两次标签，得到
$$
        D\ge(r\ell/2)(1-\sum_z p_z^2)\ge(r\ell/2)(1-\max_z p_z).
$$
取实际概率最大的 $z_*$，把参考律在其它标签的质量乘 $\exp(-r\ell/(2a))$ 再归一化。非负相对熵给
$$
 D+a\Delta\ge -a\ln\big[e^{-x}+(1-e^{-x})\exp(-r\ell/(2a))\big],
$$
推出 (3)。这条小量估计让以后对层数、初始尺寸和相邻增长比都不必另设下限。

<a id="s4"></a>

## 4　只有整表删除比例时的版本

若不便逐分支给出 $x$ 的下界，可用 $m_i=N/\#\{J_{\ne i}\}$，这里下标 $\ne i$ 表示去掉第 $i$ 层。设收费层的所有分支都可投影。取 $b_i=1+\min(H(W\mid P_i),H(B\mid P_i))$，按 $P_i$ 选择的词可补零到等长。令 $a_i>0$ 满足 $\sum_i a_i\le a$。则
$$
 \mathcal D+rL\ge\sum_i
 \left[t_i\mathcal E-C_r t_i e^{-\Lambda_i}
     -a_i\ln\left(1+\frac{b_i^{t_i-1}}{m_i}
                        \exp(C_r t_i\Lambda_i+t_i\mathcal E/a_i)\right)\right]   \tag{4}
$$
对收费层任取整数 $t_i\ge1,\ \Lambda_i\ge C_r t_i$。

确实，给定高层选至多 $l$ 个候选，第 $i$ 层通过的参考串至多 $l\#\{J_{\ne i}\}$，因为给定其余标签时也只有至多 $l$ 个选择。适用 [2211 式 (1)](2211_a_short_list_for_fewer_than_t_bit_changes.md#s1)。此时 $(P_i,J_i)$ 的实际律对参考律的相对熵至多 $\ln N-H_\nu(J)$，用 $a_i$ 分配这同一份偏差，代入该篇式 (2) 就得到 (4)。第一种版本的优点是可以对每层都用 $a$。
