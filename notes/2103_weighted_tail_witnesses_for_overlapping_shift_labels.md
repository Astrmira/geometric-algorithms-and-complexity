# 2103　不按尾部标签的个数付费的两端交叠估计

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1812](1812_a_weighted_intersection_count_for_dependent_translation_labels.md) · [1813](1813_the_exact_entropy_loss_per_rotating_marker_with_joint_coding.md) · [2104](2104_a_positive_cost_per_common_marker_without_a_designated_column.md) · [有限核验](../experiments/handbook_20261223/weighted_tail_witnesses_and_marker_costs.py)

<a id="main"></a>

[1812](1812_a_weighted_intersection_count_for_dependent_translation_labels.md#main) 把单个外推码的标记成本加到许多层。那里的计数用一对尾部标签复原一个交叠事件，所需的标签分散程度随尾部长度增长。这里对一对尾部见证按概率加权。第一节给一个只涉及两次条件抽样的充分条件。第二节在任意长度的尾部下只看当前标签在给定其余标签后的熵。只在部分层收费时，第三节的矩形等式只须对这些层成立。

<a id="s1"></a>

## 1　两份尾部能否猜到当前标记

用自然对数。所有随机变量有限支撑，位移在任意交换群内。有旁信息 $P$、当前标记 $J$、尾部 $T$ 和端点 $W$。给定 $P$，记
$$
 B=W-x_J-y_T,\qquad F=W+x_J+y_T .
$$
两个位移表可随 $P$ 变动，允许重复值。令 $a,b>0,\ a+b=1$，
$$
 \begin{aligned}
 e(a)&=-a\ln a-b\ln b,\quad
 Q=aI(J;W\mid P)+bI(J;B\mid P),\\
 D&=aI(J,T;W\mid P)+bI(J,T;B\mid P),\quad
 d=H(W,J,T\mid F,P).
 \end{aligned}
$$
在给定 $P$ 的概率空间中写 $q_i=\Pr(J=i\mid P),\ q_i(s)=\Pr(T=s\mid J=i,P)$，无质量的标记略去。任选事先给定的集合 $G_P\subseteq\{(i,s)\}$。置
$$
 \begin{aligned}
 z&=\Pr\{(J,T)\notin G_P\},\\
 \mathcal C&=\mathbb E_P\sum_{s,t}
       \max_{\substack{i:(i,s),(i,t)\in G_P}}
                     q_i q_i(s)q_i(t).
 \end{aligned}                                                   \tag{1}
$$
无可选下标时最大值取零。不作截取时，$\mathcal C$ 是先抽 $P,J$、再给定它们独立抽两份尾部后，仅由 $P$ 和两份尾部猜出 $J$ 的最优成功率。

**引理 1。** 任取 $L\ge1$，$0<\delta\le1$。令
$$
 \epsilon=z+4e^{-L}+\frac{D/\min(a,b)+2+d}{L}.
$$
则
$$
 Q\ \ge\ e(a)-2\delta-e^{8L}\mathcal C
                        -(1+\ln(1/\delta))\epsilon .               \tag{2}
$$

**证明。** 暂时固定 $P$，省略条件，联合律记为 $\nu$，$q(i,s)=q_iq_i(s)$。先只保留 $(i,s)\in G_P$，并要求边 $(w,i,s)$ 在两个端点 $V=W,B$ 处都满足
$$
 e^{-L}\le\frac{\nu(i,s\mid V)}{q(i,s)}\le e^L,\qquad
                        \nu(w,i,s\mid F)\ge e^{-L}.
$$
称为合格边。各对数似然比的负部均值至多一，负尾概率至多 $e^{-L}$，正部均值至多相应互信息加一。对最后一个自信息用 Markov 不等式。平均于 $P$，以上要求损失至多 $\epsilon-2e^{-L}$。

给每一端点 $v$ 收集标记 $i$。只有当在 $v$ 处形成合格边的所有尾部在 $q_i(\cdot)$ 下的质量至少为 $e^{-2L}$，才把 $i$ 放入 $L_v$。从合格边中再去掉自身标记在任一端未入选的边。对固定端点，未入选标记 $i$ 的合格边条件质量小于 $e^Lq_i e^{-2L}$，故两边合计至多再损失 $2e^{-L}$。最后保留的边称为中心边。

写 $p_v=\sum_{i\in L_v}q_i$。任取中心边 $(w,j,h)$，另一端 $b_0=w-x_j-y_h$。对 $i\in L_w\cap L_{b_0}$，取 $w$ 处标记 $i$ 的合格尾部 $s$ 和 $b_0$ 处同标记的合格尾部 $t$。令
$$
 u=b_0+x_i+y_t,\qquad
           w+x_i+y_s=u+x_j+y_h+y_s-y_t .                            \tag{3}
$$
固定 $u,j,h,s,t$ 后，右端给出第一份见证的外推码。至多 $e^L$ 条合格边有这个码，每条确定 $w,i$，于是中心边也确定。两次比较端点概率得
$$
        \nu(w,j,h)\le e^L\nu_B(b_0)q(j,h)
                    \le e^{3L}\nu_W(u)q(j,h).
$$
第二次用了边 $(u,i,t)$ 的两个端点。

每个入选标记所给见证对在 $q_i(s)q_i(t)$ 下的质量至少为 $e^{-4L}$。因此计算中心边上的交叠质量 $\sum_i q_i\mathbf1_{\{i\in L_w\cap L_{b_0}\}}$ 时，可改为把每对见证的权取成 $e^{4L} q_i q_i(s)q_i(t)$ 后求和作为上界。按 $(u,j,h,s,t)$ 分组，三个因子分别是 $e^{4L}$、$e^{3L}$ 和 $e^L$。对 $u,j,h$ 的概率求和等于一，对 $s,t$ 及 $P$ 使用 (1)。故
$$
                \mathbb E(p_W+p_B)\le1+e^{8L}\mathcal C+\epsilon .
$$
对任一端点用参考概率 $q_i(\mathbf1_{\{i\in L_v\}}+\delta)/(p_v+\delta)$ 比较条件标记律。相对熵非负和 Jensen 不等式给
$$
 I(J;V\mid P)\ge-\ln(\mathbb E p_V+\delta)-\epsilon\ln(1/\delta).
$$
两式按 $a,b$ 相加，用 $x^a y^b\le a^a b^b(x+y)$ 和 $\ln(1+u)\le u$ 得 (2)。证毕。

<a id="s2"></a>

## 2　以熵代替尾部尺寸

假设当前标记有至多 $m$ 个取值，定义
$$
 \Delta_J=\ln m-H(J\mid P,T).
$$
取 $G_P$ 满足以下两条，即只留下两条上界同时成立的下标，
$$
                  q_i\le e^L/m,\qquad
                  q_i(s)\le e^L\Pr(T=s\mid P).
$$
用第一节的正对数似然比均值估计，分别对照均匀标记和给定 $P$ 的尾部律，有
$$
 z\le(\Delta_J+2)/L,\qquad \mathcal C\le e^{3L}/m .                 \tag{4}
$$
第一式用了 $\ln m-H(J\mid P)+I(J;T\mid P)=\Delta_J$。第二式先逐项用尾部边缘概率的乘积上界，再求和。因而 $12L\le\ln m$ 就能在 (2) 中把 $e^{8L}\mathcal C$ 换成 $e^{-L}$。没有尾部数目。若 $J$ 给定 $P$ 后均匀且与 $T$ 条件独立，不截取便有 $\mathcal C=1/m$。

**改用非均匀先验。** 若预知给定 $P$ 的参考律 $\pi_P(i)$ 满足 $\max_i\pi_P(i)\le e^{-12L}$，也可在 (4) 的第一式用 $\mathbb E D_{\rm KL}(\Pr(J\mid P,T)\Vert\pi_P)$ 代替 $\Delta_J$。第一条截取条件用 $q_i\le e^L\pi_P(i)$，其余完全相同。此项允许按高层标签使用不同标记表。

<a id="s3"></a>

## 3　沿任意多层求和

令 $J=(J_1,\ldots,J_g)$，$U=\sum_i x_{i,J_i}$，$B=W-U,\ F=W+U$。允许旁信息 $P_0$，包括额外的不收费高层和相应已知位移。记
$$
 P_i=(P_0,J_g,\ldots,J_{i+1}),\quad T_i=(J_{i-1},\ldots,J_1).
$$
对以下结论，$U$ 还可换成任意标签函数，只要在每个收费层的 $P_i$ 下有
$$
 U(j,s)-U(j,t)=U(k,s)-U(k,t)
$$
对给定高层下所有当前、低层标签组合成立。等价地，在该矩形表上可分写为 $x_j+y_s$。单层版只需在实际支持上有这种加法表示。

**定理 2。** 设 $|\operatorname{supp}J_i|\le m_i$，除固定多个初层外有 $1\le L_i\le(\ln m_i)/12$，且
$$
              \sum_i \frac{(1+i)(1+\ln L_i)}{L_i}<\infty .         \tag{5}
$$
记 $d_*=H(W,J\mid F,P_0)$，
$\Delta_*=\max_i[\ln m_i-H(J_i\mid P_i,T_i)]$。
任意固定 $\eta>0$ 都有
$$
 aI(J;W\mid P_0)+bI(J;B\mid P_0)
          \ge g e(a)-O_{a,(L_i),\eta}(1)-\eta(\Delta_*+d_*).       \tag{6}
$$
可在一串层中只对指定的层收费。此时 $g e(a)$ 换成收费层数乘 $e(a)$，而未收费层仍须计在左端。若只对指定层使用第一节的 $\mathcal C$ 界，则只需这些层满足分散假设。

**证明。** 令 $Q_i$ 为第一节对第 $i$ 层的 $Q$，$D_i=\sum_{k\le i}Q_k$。后一个等式就是条件互信息的链式法则。该层的 $d$ 不超过 $d_*$。按 $i$ 从小到大归纳。若 $D_i$ 已超过前 $i$ 层的目标和，本步不必再付误差。否则 $D_i\le i e(a)$。对收费层代入 (2)、(4)，取 $\delta=1/L_i$，得到
$$
 Q_i\ge e(a)-C_a (1+\ln L_i)(1+i+\Delta_*+d_*)/L_i .
$$
不收费的层用 $Q_i\ge0$。(5) 使绝对误差可和，且跳过固定多个初层可把 $\Delta_*+d_*$ 的系数降到任意 $\eta$。这就给出 (6)。右侧的常数可依赖统一的级数尾界。证毕。

特别地，若无旁信息，则相对于积上均匀律的熵亏损 $\sum_i\ln m_i-H(J)$ 控制每个 $\ln m_i-H(J_i\mid P_i,T_i)$。取 $\ln m_i\asymp i^{2+\theta}$、任意固定 $\theta>0$ 已足够。此时前面所有标签数的乘积可远大于本层标记数。旧的逐尾部计数不能直接给出这条结论。
