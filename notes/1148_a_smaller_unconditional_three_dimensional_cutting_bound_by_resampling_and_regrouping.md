# 1148　三维切割的无条件改进，按补抽后的整面重新合并

2026-12-24 UTC · [手册第七问](151_handbook47_cuttings_and_exact_subdivisions.md) · [前一上界](1074_a_single_logarithm_of_inverse_ackermann_for_three_dimensional_cuttings.md#main) · [后段](1121_stopping_the_priority_sweep_at_an_arbitrary_rate_bounds_both_ends.md#late) · [局部稠密项](1122_local_refinement_at_a_finer_quota_charges_the_inverse_ackermann_factor_only_on_rims.md#dense) · [中段换格](1146_refining_low_rim_mass_polyhedral_partitions_without_paying_all_parent_pair_visits.md#main) · [常面数旧格](1147_all_fixed_moments_of_small_balanced_sweep_cells_and_their_early_rim_mass.md#main) · [English proof](#english)

<a id="main"></a>

## 1　结果

给 $\mathbb R^3$ 中 $n$ 个有标号的闭三角形，$m$ 为有公共点的无序三元组数。取 $1\le r\le n$，令
$$
 \begin{gathered}
   M=m(r/n)^3,\qquad a=M/r^2,\qquad
   \mathcal A(v)=1+\alpha(\lceil v\rceil+2),\quad
   L(v)=1+\log(2+\mathcal A(v)),\\
   T=2+L(r),\qquad J=1+\log T,\qquad B=J L(T).
 \end{gathered}
$$
$\alpha$ 取 879 中的版本。$\tau(r)$ 是覆盖空间、开内部两两不交、每只开内部至多遇到 $n/r$ 张输入的四面体切割的最小大小。沿用 151 中的外部约定。

**定理 1。** 对 1074 的绝对常数 $\eta>0$ 及任意固定 $0<\eta'<\eta$，
$$
             \boxed{\displaystyle
        \tau(r)=O_{\eta'}\big(M+r^2(1+a)^{1-\eta'} B\big).}       \tag{1}
$$
因 $L(T)=O(1+\log T)$，有 $B=O((1+\log T)^2)=o(L(r))$。特别地，$mr\le n^3$ 时有
$$
           \boxed{\displaystyle
             \tau(r)=O\!\left(r^2
                   [1+\log(2+\log(2+\mathcal A(r)))]^2\right).}   \tag{2}
$$
(1) 保留了略小的 $L(T)$。若 $(1+a)^{\eta'}\ge B$，即已达到手册预算。**稀疏情形仍缺常数因子界。**

<a id="cut"></a>

## 2　只用一个时刻把粗划分分开

先取充分大的 $r$ 使 $s=T^{4096}\le r$。这是固定次数，$\mathcal A(r)=O(1+\log\log(3+r))$ 即够。取
$$
           u=r/s,\qquad q=u/n,\qquad t=T^{-4096},
                 \qquad N=u^2+m q^3.
$$
在代数独立输入上，以 $u$ 作 1066 的几何抽样和 838 的随机次序。按下列方式覆盖大框。

* 将 1058 的中间凸包、1068 的最终复原，以及严格晚于 $t$ 的整批操作，用粗配额 $1/q$ 切完。第三项直接用 1121 式 (2)。这些粗四面体合在一起作 1146 的外部 $\mathcal O$，期望数量至多
$$
                         G=C N J .                               \tag{3}
$$
* 从开始到 $t$ 的全部操作，以 1147 的平分树给出常面数凸格 $\mathcal P$。不预先切到粗配额。同一优先数下红拆先于蓝并，整批在同一侧处理。平分树只改变一批内部的填法，不改变它结束以后的四角图，故与前项配合仍给原来的体积分割。

由 1147 式 (1)，$L(u)\le T$，且 $t^{1/8}=T^{-512}$。故 1146 的全部条件成立。按该定理，中段可直接做到精配额，期望费用
$$
                  O(r^2+M+s^2G)=O(M+r^2 J),                      \tag{4}
$$
因为 $s^2 N=r^2+M/s$ 且 $J/s$ 有界。这里既不用较小的起步时刻，也没用 1120 或 1136 的未知余项。

<a id="outer"></a>

## 3　外部的粗四面体只要在小参数重用旧上界

在外部全部粗四面体上用 1122 式 (4)。取 $D=s^2 G=O((r^2+M/s)J)$，外部期望费用至多
$$
                     O_{\eta'}\big(M+L(s)D^{\eta'}(D+M)^{1-\eta'}\big).
                                                                    \tag{5}
$$
此处使用 1074 的既有上界。由逆 Ackermann 函数的固定幂比较，$L(s)=O(L(T))$。又 $D+M\le C r^2(1+a)J$，所以 (5) 中第二项至多
$$
       C_{\eta'} r^2 L(T) J
                        \left((1+a)^{1-\eta'}
                                  +a^{\eta'}s^{-\eta'}(1+a)^{1-\eta'}\right).
$$
当 $a\le1$ 第二项括号中的第二部分并入第一部分。当 $a>1$，$J L(T)s^{-\eta'}$ 对固定 $\eta'$ 有界，故该部分费用为 $O_{\eta'}(M)$。结合 (4) 得到 (1)。取一份不超过常数倍均值的结果，按 1145 和 151 的极限论证回到一般输入。有限的较小 $r$ 范围用固定维数超平面切割 $O(r^3)$ 并入常数。$\square$

<a id="reason"></a>

## 4　为何没有沿旧实交段重复付款

旧的交对计数先确定粗格，在每格独立做细分。同一实交段横穿许多粗格时，真实交对费随之重复。这里先在原格间使用**同一份**补抽标号。在原边未被补抽到的格中，用补抽片的完整平面截面细分。若实交线过人工分界，且两侧小面片都在各自原框的内部，1142 允许直接合并，1143 只对触框部分收线性区域费。补抽面本身新造成的换格由实际三重交支付。为限制合并以后的原边量而断开的接缝，按 1144 只在少量原格上重新计入。最后 1146 把合并后的实际量放回 1122。这只控制了**新格**上的交对数，不宣称此前记录的 $\mathcal E_\nu$ 或 $\mathcal R_{b,\nu}$ 有同样上界。

<a id="english"></a>

## English proof

Let $T=2+L(r)$, $J=1+\log T$ and choose $s=T^{4096}\le r$ for sufficiently large $r$. Work at the coarse parameter $u=r/s$. Put the middle hulls, the terminal restoration and all operations strictly after $t=T^{-4096}$ into the outside list. Notes 1058, 1068 and 1121 give coarse tetrahedra with expected count $O((u^2+m(u/n)^3)J)$. Use balanced constant-size cells for the whole earlier sweep. The root graph after any batch is unchanged. The moment and early rim bounds of Note 1147 imply the hypotheses of Note 1146, since $t^{1/8}=T^{-512}$. Regroup and refine this early region at cost (4).

Apply the previous dense estimate of Note 1122 to the outside tetrahedra, with the small local scale $s$. This gives (5). Since $L(s)=O(L(T))$ and $J L(T)s^{-\eta'}$ is bounded, the part of $D$ coming from triples costs at most the claimed expression. The remaining term is $O_{\eta'}(r^2(1+a)^{1-\eta'}J L(T))$. Compactness handles arbitrary input. This improves the three-dimensional sparse bound without estimating repetitions for the old unmerged cells. The remaining factor is still unbounded.
