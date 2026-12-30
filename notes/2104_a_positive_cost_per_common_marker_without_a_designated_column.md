# 2104　不预先指定特殊列时，每一层共同标记仍有固定成本

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) · [1789](1789_six_cross_pairs_and_a_sharp_mixed_moment_for_a_known_translated_negative_slot.md) · [1813](1813_the_exact_entropy_loss_per_rotating_marker_with_joint_coding.md) · [2097](2097_a_terminal_parity_word_pays_for_all_early_square_positions.md) · [2103](2103_weighted_tail_witnesses_for_overlapping_shift_labels.md) · [有限核验](../experiments/handbook_20261223/weighted_tail_witnesses_and_marker_costs.py)

<a id="main"></a>

[1813](1813_the_exact_entropy_loss_per_rotating_marker_with_joint_coding.md#main) 允许把许多层的词联合编码。在该模型中，每层有一列特殊，另外两列的原位都能读出当前标记。这里先把这两项可读性要求全去掉。即使原位每一列都只能读出一部分标记，仍有逐层累加的正常数下界。第四节在尾部差集较小且读完高层后能确定两个可读槽时，得到原来的精确常数。

<a id="s1"></a>

## 1　记录和费用

令 $0<r<1/2$，$\lambda=1-r$，熵及对数均用自然底。每条记录有一个标记串 $J=(J_g,\ldots,J_1)$ 和三个交换群元素 $Y_1,Y_2,Y_3$。给定 $J$，唯一的平移是
$$
                 U=\sum_{i=1}^g x_{i,J_i}.
$$
假设出现的标记串由 $U$ 决定。原位为 $U,X_1,X_2,X_3$，其中 $X_j=Y_j+U$，移后负号恒为零。要求
$$
 F=X_1+X_2+X_3-U=Y_1+Y_2+Y_3+2U
$$
能恢复整条记录。各列可混用全部层的标签和读数。有限表有 $S$ 条记录，$N$ 种平移，$X_j,Y_j$ 的值数分别为 $A_j,C_j$。费用为
$$
 \mathcal D=\ln\frac{N^{1-2r}\prod_j A_j^r C_j^\lambda}{S}.           \tag{1}
$$
各个支持数均按全表计。平方位置不限制在本篇内。

取任意一批收费层 $\mathcal I\subseteq[1,g]$。在收费层 $i$，标记有至多 $m_i$ 种，前面已经读了 $P_i=(J_g,\ldots,J_{i+1})$，$T_i=(J_{i-1},\ldots,J_1)$ 为较低层。设有 $1\le L_i\le\ln(m_i)/12$，满足 [2103](2103_weighted_tail_witnesses_for_overlapping_shift_labels.md#s3) 式 (5)。允许略去固定多个首层。在 $N$ 个标记串的集合上假定
$$
 \#\{J_{\ne i}\}\ \le\ C N/m_i \qquad(i\in\mathcal I).               \tag{2}
$$
即删去一层后，串数至少缩小该层字母表的常数比例倍。各层的整个笛卡尔积满足 (2)。未要求标记在记录中均匀分布。

**定理 1。** 对 $0<t\le r$ 且 $b=1-5r/3-5t/6>0$，令
$$
 c(r,t)=(t+b)\ln(t+b)-t\ln t-b\ln b .
$$
在上述假设下有
$$
             \boxed{\quad \mathcal D\ge |\mathcal I| c(r,t)-O(1).\quad}   \tag{3}
$$
常数可依赖 $r,t,C$ 和给定的级数尾界。在平面下界的 $r=1-\beta_G/3$ 处，取 $p\in(0,1)$ 满足 $p^6=(1-p)^5$，则最好的这一族系数为
$$
 \begin{aligned}
 t&=\frac{(1-5r/3)p}{1-p/6},&
 c(r,t)&=-(1-5r/3)\ln(1-p),\\
 0.23979&<t<0.23980,&0.31179&<c(r,t)<0.31180 .
 \end{aligned}
$$
这里的最优只对 (3) 中的 $t$ 而言。令 $p=t/(t+b)$，求导即得 $-\ln p+(5/6)\ln(1-p)$，它随 $t$ 严格递减。

<a id="s2"></a>

## 2　两次配对压到同一个读数

给记录任意概率。写
$$
 \begin{aligned}
 h&=H(U),\qquad s=H(F)=H(U,Y_1,Y_2,Y_3),\\
 x&=\sum_j H(X_j),\quad y=\sum_j H(Y_j),\\
 B&=Y_1+Y_2+Y_3,\quad W=U+B,\qquad F=U+W,\\
 D_0&=h+y-s,\qquad D_1=x+y-2s .
 \end{aligned}
$$
要用到三条界，
$$
       D_0\ge I(U;B),\qquad 3D_1\ge D_0,\qquad
                       D_1+\tfrac12D_0\ge I(U;W).                    \tag{4}
$$
第一条来自 $H(B)\le y$，且 $U,B$ 共同确定记录。第二条加强了仅用 [1789](1789_six_cross_pairs_and_a_sharp_mixed_moment_for_a_known_translated_negative_slot.md#main) 交叉对所得的 $D_1\ge0$。第三条将同一个差额用于不带特殊列的外推码。

对 $\{i,j,k\}=\{1,2,3\}$ 写 $Z_k=U+Y_i+Y_j$。两对 $(X_i,Y_j),(X_j,Y_i)$ 都知道 $Z_k$，合起来能恢复 $U,Y_i,Y_j$。所以
$$
 H(X_i)+H(Y_j)+H(X_j)+H(Y_i)
             \ge H(Z_k)+H(U,Y_i,Y_j).
$$
对三个无序对求和。给定 $U$ 后，两两联合熵的和至少为三元联合熵的两倍。这可直接由链式法则依次展开，再给每项补全排在它以前的条件。得
$$
                    2x+2y\ge\sum_k H(Z_k)+h+2s .                   \tag{5}
$$

一方面，$Z_k+X_k=F$，所以在 (5) 两边加 $x$，得 $3x+2y\ge h+5s$，即第二条。另一方面，$Z_k+Y_k=W$，故
$$
 \sum_k [H(Z_k)+H(Y_k)]\ge \sum_k H(W,Y_k)
       \ge 3H(W)+H(Y_1,Y_2,Y_3\mid W)=2H(W)+s .
$$
最后一步因为 $W,Y_1,Y_2,Y_3$ 恢复 $U$。在 (5) 两边加 $y$，得到
$2x+3y\ge h+3s+2H(W)$。而 $I(U;W)=h+H(W)-s$，整理即为第三条。证毕。

<a id="s3"></a>

## 3　每层来自同一次交叠

取记录的均匀律，$\Delta=\ln N-h$。由 (1) 和 (4)，
$$
 \begin{aligned}
 \mathcal D&\ge (1-2r)\Delta+(1-2r)D_0+rD_1\\
 &\ge (1-2r)\Delta+tI(U;W)
       +[1-2r+(r-t)/3-t/2]D_0\\
 &\ge (1-2r)\Delta+t I(J;W)+bI(J;B).
 \end{aligned}                                                       \tag{6}
$$
(2) 保证
$$
   \ln m_i-H(J_i\mid P_i,T_i)
              \le\ln m_i+\ln\#\{J_{\ne i}\}-h\le\Delta+\ln C .
$$
此处 $C$ 可增至至少一。对 $W,B=W-U,F=W+U$ 用 2103 定理 2，权为 $t/(t+b),b/(t+b)$。已知 $F$ 后无歧义。令该定理的 $\eta$ 满足 $(t+b)\eta<1-2r$，代入 (6)，即得 (3)。证毕。

不必要求不同层的位移落在不同直和分量内。证明只用了总位移能恢复标记串、两端交叠时的加法等式，以及删去单层的串数条件。若 $U$ 固定，仅有多个同名平移，不可把它们充作不同标签。

<a id="s4"></a>

## 4　按高层结果选择两列，在尾部差集较小时恢复精确常数

现在给一条足够条件。给定高层 $P_i$，从三个正号槽中指定两个 $j$，各自单独给出该槽的 $X_j$ 后可恢复 $J_i$。指定的槽可以依赖 $P_i$。记未指定的槽为 $a(i,P_i)$。对不收费层也须作同样指定，或在以下容许误差内付费。可允许读数有缺失，合计误差写成
$$
 E_*=\sum_{i=1}^g\sum_j
   \mathbb E_{\pi=P_i}\left[\mathbf1_{\{j\ne a(i,\pi)\}}
                              H(J_i\mid X_j,P_i=\pi)\right] .
$$

设 $\mathcal T_i$ 为低层所有可能的总位移 $\sum_{k<i} x_{k,J_k}$，$K_i=|\mathcal T_i-\mathcal T_i|$。对收费层另要求
$
                         K_i e^{12L_i}\le m_i .                      \tag{D}
$
可对低层所有位移对直接计数。例如 $\ln m_i$ 从某层起至少按固定倍率 $3+\theta$ 递增时，取 $L_i$ 为 $\ln m_i$ 的充分小正倍数即可。若低层位移差集只有 $O(\prod_{k<i}m_k)$ 种，倍率大于二即足够。对倍率约 $2.28218$ 且取独立单位向量作位移时，不能从这些估计得到 (D)。原来的固定轮换模型仍可直接用 1813。

**定理 2。** 在第一节及本节 (D) 的假设下，不论上述选择如何，只要计入该误差，就有
$$
       \mathcal D\ge|\mathcal I|[-r\ln r-\lambda\ln\lambda]
                                        -r E_*-O(1).                \tag{7}
$$
在 $E_*=O(1)$ 时系数最优。其中的常数可依赖 (D) 所用级数的尾界。

**证明。** 定义
$$
 T=\sum_j H(Y_j\mid J)-H(Y_1,Y_2,Y_3\mid J)\ge0 .
$$
给定 $J$，原位和移后位等价。因此
$$
 \mathcal D\ge(1-2r)\Delta + T -2rh+
                   \sum_j [r I(J;X_j)+\lambda I(J;Y_j)].            \tag{8}
$$
按高层到低层展开这些互信息。每层中指定两槽的 $r I(J_i;X_j\mid P_i=\pi)$ 在平均后合计支付 $2rh-rE_*$。记第 $i$ 层未指定槽的原位带权信息与全部三槽的移后带权信息之和为 $V_i$，先在给定 $P_i$ 时选槽，再平均。令 $R_i=\sum_{k\le i}V_k$，于是
$$
               \mathcal D\ge (1-2r)\Delta+T+R_g-rE_* .              \tag{9}
$$

**只控制一端的尾部。** 需要 2103 第一节的一个变体，仍用该节的 $P,J,T,W,B$ 记号。本段中 $T$ 是低层标签串。设尾部位移差 $y_s-y_t$ 至多有 $K$ 种，当前标记至多有 $m$ 个值，$K e^{12L}\le m$。对固定的旁信息，记标记律为 $q_i$，条件尾部律为 $q_i(t)$。取合格边时只要求下列条件，

* $q_i\le e^L/m$，且在 $W=w$ 处有 $\nu(i\mid w)\le e^L q_i$。
* 在 $B=b_0$ 处，$\nu(i,t\mid b_0)/(q_i q_i(t))$ 介于 $e^{-L}$ 与 $e^L$ 之间。
* 给定外推码后，实际边的条件质量至少为 $e^{-L}$。

在 $W$ 端只要存在合格见证便把该标记收入 $L_w$。在 $B$ 端仍要求合格低层见证的 $q_i(\cdot)$ 质量至少为 $e^{-2L}$。如 2103，去掉不合格边及另一端未入选的边，平均损失至多
$$
 \epsilon'=2e^{-L}+
 \frac{3+\ln m-H(J\mid P)+I(J;W\mid P)+I(J,T;B\mid P)+d}{L} .
$$
注意这里没有 $I(J,T;W\mid P)$。

对中心边 $(w,j,h)$ 和交叠标记 $i$，在 $w$ 处任选一份合格尾部 $s$。另一端 $b_0$ 的见证 $t$ 仍全部按权 $q_i(t)$ 计。记 $u=b_0+x_i+y_t$。由 $B$ 端两次比较，
$$
      \nu(w,j,h)q_i q_i(t)
                  \le e^{2L}q_jq_j(h)\nu(u,i,t) .
$$
按 $u,j,h,y_s-y_t$ 分组。由 2103 式 (3)，每组至多有 $e^L$ 种第一见证 $(w,i,s)$。对每种，先把允许的 $t$ 求和，有
$\sum_t\nu(u,i,t)\le \nu_W(u)e^Lq_i\le\nu_W(u)e^{2L}/m$，因为 $(u,i,t)$ 合格。再付 $e^{2L}$ 恢复第二端见证的总质量。中心边上的交叠贡献至多
$$
                     K e^{7L}/m\le e^{-L}.
$$
故用同一相对熵比较，2103 式 (2) 中可把 $e^{8L}\mathcal C$ 和 $\epsilon$ 换为 $e^{-L}$ 与 $\epsilon'$。

**逐层使用。** 回到 (9) 的记号，$T$ 仍表示给定全串时的三列联合熵差。在第 $i$ 层给定 $P_i$，对未指定槽 $a=a(i,P_i)$ 取 $W=X_a,\ B=Y_a$，对应外推码为 $F_a=Y_a+2U$。对每个固定槽 $j$，给定 $P_i=\pi$ 时有
$$
 \begin{aligned}
 H(J,Y_j\mid F_j,P_i=\pi)
 &\le H(J,Y_j\mid P_i=\pi)+\sum_{k\ne j}H(Y_k\mid P_i=\pi)-H(F\mid P_i=\pi)\\
 &=T(\pi)+\sum_{k\ne j}I(J;Y_k\mid P_i=\pi).
 \end{aligned}                                                       \tag{10}
$$
这里 $T(\pi)$ 是先在给定 $J$ 时求三列联合熵差，再按 $P_i=\pi$ 的条件律平均。第一步用 $F=F_j+\sum_{k\ne j}Y_k$，第二步用 $F$ 的单射性。于是选槽后的平均歧义至多 $T+R_i/\lambda$，因给定 $P_i$ 后只要计算当前层及更低层的移后信息。

由 (2) 有 $\ln m_i-H(J_i\mid P_i)\le\Delta+\ln C$。变体中的 $I(J;W\mid P)$ 在此至多为 $V_i/r$，$I(J,T;B\mid P)$ 至多为 $R_i/\lambda$。取 $\delta=1/L_i$ 得
$$
       V_i\ge -r\ln r-\lambda\ln\lambda
            -C_{r,C}\frac{1+\ln L_i}{L_i}(1+\Delta+T+R_i).
$$
依 2103 第三节归纳，只在 $R_i\le i[-r\ln r-\lambda\ln\lambda]$ 时用该式。跳过固定多个首层，使所有误差中 $\Delta,T$ 的总系数都小于 $1-2r$。其余误差可和，代入 (9) 得 (7)。

取全部层收费，$\ln m_i$ 按倍率四增长，依 [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md#main) 在每层取独立截断盒，标记比例为 $r$。实际用到的标签呈完整直积，两个普通列都能读出该层标记，且 (D) 成立。每层在 (1) 中贡献 $-r\ln r-\lambda\ln\lambda+O_r(1/m_i)$，故 (7) 的系数可达。证毕。

<a id="s5"></a>

## 5　仍缺的比较

对不指定特殊列的共同标记，(3) 与独立截断盒给出的每层系数分别约为 $0.311793$ 和 $0.649471$。两者之间仍有空隙。第四节也没有去掉 (D)。以上公式都要求一个标记串给出唯一平移，并且完整外推码能恢复记录。它们没有处理每条记录带许多末点平移的一般表，也没有改变平面弱网的上界或下界。
