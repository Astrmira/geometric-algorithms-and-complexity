# 2241　原位从高往低读，移后端在分段内从低往高读

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2104](2104_a_positive_cost_per_common_marker_without_a_designated_column.md) · [2240](2240_one_tail_factor_after_transferring_a_shift_to_the_other_reading.md) · [有限核验](../experiments/handbook_20261223/opposite_chain_orders_and_single_tail_cost.py)

<a id="main"></a>

<a id="s1"></a>

## 1　可分段的估计

沿用 [2104](2104_a_positive_cost_per_common_marker_without_a_designated_column.md#s1) 的记录 $(J,Y)$，$Y=(Y_1,Y_2,Y_3)$，$J=(J_g,\ldots,J_1)$，平移 $U=\sum_i x_i(J_i)$ 和 $J$ 互相决定，$F=2U+\sum_jY_j$ 单射。取任意记录律，记 $X_j=U+Y_j$，$0<r<1/2$，$\lambda=1-r$，$\mathcal E=-r\ln r-\lambda\ln\lambda$。定义
$$
 D=(1-2r)H(J)+\sum_j [rH(X_j)+\lambda H(Y_j)]-H(J,Y).
$$
第 $i$ 层给定 $P_i=J_{>i}$ 后任选一列 $a_i=a_i(P_i)$，记 $\Sigma=(a_g,\ldots,a_1)$。另两列各自读当前标签时的总歧义记为
$$
 E_*=\sum_i\mathbb E_{\pi=P_i}
                 \sum_{j\ne a_i(\pi)} H(J_i\mid X_j,P_i=\pi).
$$
设 $J_i$ 至多有 $m_i$ 种。再记
$$
 V=\sum_i H(J_i)-H(J),\qquad
 \Delta_*=\max_i(\ln m_i-H(J_i)).
$$

把层序分成一批连续段 $[l,h]$。在段内选若干 $i$ 收费，配上 $L_i\ge1$，要求
$$
 \ln m_i\ \ge\
       \sum_{l\le t<i}\ln m_t+2\sum_{t<l}\ln m_t+8L_i .             \tag{1}
$$
用实际可取的两段平移种数的对数代替对应的和也可以。在全部收费层的集合 $\mathcal I$ 上写 $h(i)$ 为段的高端，$e_i=(1+\ln L_i)/L_i$。则
$$
 \boxed{\begin{aligned}
 D+rE_*+\lambda H(\Sigma\mid Y)+V
 \ \ge\ |\mathcal I|\mathcal E
        -C_r\sum_{i\in\mathcal I}e_i(1+h(i)+V+\Delta_*).
 \end{aligned}}                                                     \tag{2}
$$
在第一段内所有低层都只用一次。分段是为了防止总层数特别大时，高层所给的信息淹没低层的估计。没有要求单列在独自看不到高层标签时也能解码。

<a id="s2"></a>

## 2　先分出两列的费用

记
$$
 \begin{aligned}
 T_*&=\sum_j H(Y_j\mid J)-H(Y\mid J),\\
 A_i&= I(J_i;X_{a_i}\mid P_i),\\
 R_h&=rT_*+r\sum_{i\le h}A_i+
                   \lambda I(J_{\le h};Y,\Sigma\mid J_{>h}).
 \end{aligned}
$$
选定列的互信息是在给定 $P_i$ 后按相应的 $a_i$ 计算。因给定 $J$ 后每列的 $X_j,Y_j$ 等价，沿高到低展开 $I(J;X_j)$，有
$$
 D+rE_*=T_*+r\sum_i A_i+\lambda\sum_j I(J;Y_j).
$$
将最后一项与 $\lambda I(J;Y)$ 比较，两者之差为
$\lambda[\sum_j H(Y_j)-H(Y)-T_*]$。故
$$
                 D+rE_*+\lambda H(\Sigma\mid Y)\ge R_g.             \tag{3}
$$
$R_h$ 非负且随 $h$ 不减。

<a id="s3"></a>

## 3　段内的一层

固定 $[l,h]$，共同旁信息为 $H_*=J_{>h}$。在该段的 $i$ 处，令
$$
 P=J_{[i+1,h]},\quad I=J_i,\quad T=J_{[l,i-1]},\quad C=J_{<l}.
$$
用 $u_A$ 表标签组 $A$ 对平移的贡献。记 $a=a_i$，已知 $P,H_*$ 即知 $a$。在 [2240](2240_one_tail_factor_after_transferring_a_shift_to_the_other_reading.md#s1) 取
$$
 \begin{aligned}
 W&=X_a-u_{P_i},& B&=Y_a+u_T,\\
 y_T&=u_T,& z_C&=u_C,\\
 G&=W+x_i(I)+u_T+u_C=Y_a+2U-2u_{P_i}.
 \end{aligned}
$$
(1) 给出所需的种数条件。以下检查其余项。

* 给定 $H_*$ 后的标签熵损失至多 $\Delta_*+V$。因为 $I(J_i;J_{>h})\le V$。
* $\kappa=I(P,I,u_C;B\mid H_*)\le\ln 3+V+I(J_{\le h};Y\mid H_*)$。确实，先把 $B$ 换为 $(a,T,Y)$，给 $a$ 付 $\ln 3$，给 $T$ 付 $I(P,I,C;T\mid H_*)\le V$，最后补齐整串给 $Y$。
* 给定 $P_i=\pi$ 后，$G$ 加上其余两列及已知常量就是 $F$。故
$$
 \begin{aligned}
 H(W,I\mid G,P_i=\pi)
 &\le H(J,Y_a\mid G,P_i=\pi)\\
 &\le H(J,Y_a\mid P_i=\pi)+\sum_{j\ne a}H(Y_j\mid P_i=\pi)
                                      -H(J,Y\mid P_i=\pi).
 \end{aligned}
$$
平均后至多 $T_*+\sum_j I(J;Y_j\mid P_i)\le T_*+3I(J_{\le h};Y\mid H_*)$。这里使用了 $G$ 由 $J,Y_a$ 给出。这样 $d$ 也受 $O_r(R_h)$ 控制。

2240 的左边在共同旁信息下至多为
$$
 r A_i+r I(J_i;P\mid H_*)+
            \lambda I(J_i;T\mid H_*)+\lambda I(J_i;Y,\Sigma\mid H_*,T).    \tag{4}
$$
此处只需 $\Sigma$ 能给出用哪一列组成 $B$。若固定列序，可删去 $\Sigma$。

<a id="s4"></a>

## 4　两个方向恰好合上

在同一段内，(4) 中第二和第三项分别按高到低、低到高相加。两项合计恰为
$$
 V_{l,h}=\sum_{l\le i\le h}H(J_i\mid H_*)-H(J_{[l,h]}\mid H_*),
 \qquad \sum_{[l,h]}V_{l,h}\le V .
$$
第一项和最后一项的和为 $R_h-R_{l-1}$，最后一项按低到高展开。对未收费层用零下界。于是
$$
 R_h-R_{l-1}+V_{l,h}\ge
    |\mathcal I\cap[l,h]|\mathcal E
      -C_r\sum_{i\in\mathcal I\cap[l,h]}e_i(1+R_h+V+\Delta_*).       \tag{5}
$$
从低段往高段归纳。若 $R_h\ge h\mathcal E$，到这里的累计目标已经成立。否则可以在本段 (5) 的误差中用 $h\mathcal E$ 代替 $R_h$。再用 (3) 即得 (2)。

均匀抽取记录时可把 (2) 中 $D$ 换为 [2104](2104_a_positive_cost_per_common_marker_without_a_designated_column.md#s1) 的 $\mathcal D$。若实际层间相关很大或者选列序列有很大的剩余熵，(2) 中的 $V$ 和 $H(\Sigma\mid Y)$ 不能省去而不另作论证。
