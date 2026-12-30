# 2105　从一维边缘搜索熵反例，并按两端都能读到的标号拆表

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md) · [1801](1801_equivalent_discrete_and_continuous_tests_for_the_three_positive_slots.md) · [1808](1808_unique_endpoint_weights_and_one_five_variable_test_for_all_four_positions.md) · [2093](2093_optimal_rotation_and_stability_for_three_gaussian_prefix_columns.md) · [有限核验](../experiments/handbook_20261223/marginal_updates_and_shared_partitions.py)

<a id="main"></a>

把 [1801](1801_equivalent_discrete_and_continuous_tests_for_the_three_positive_slots.md#main) 的三列检验和 [1808](1808_unique_endpoint_weights_and_one_five_variable_test_for_all_four_positions.md#main) 的四列检验用同一个有限求和式写出。联合支持可任意指定。每次只需选七个或八个一维概率向量，就能确定一份候选联合律，同时得到目标函数的一个可复核下界。第二节给出迭代每一步的精确增量。第三节说明可以拆掉哪些分支。第四节接回一般弱网下界。

<a id="s1"></a>

## 1　消掉联合概率

用自然对数，固定 $\beta=\beta_G$，记 $\ell=\beta/3,\ r=1-\ell$。有限非空表 $\Omega$ 的元素为 $(x,u)$，$x$ 是三列或四列，$u$ 是共同平移。不要求预先满足总码单射。令
$$
 \mathcal J(P)=H(F)+cH(X\mid F)+\beta H(U\mid X)
                               -\sum_\nu w_\nu H(O_\nu).
$$
两种选法如下。

* 三列取 $F=X_1+X_2+X_3,\ c=2-5\beta/6$。三个 $X_i$ 各权 $r$，三个 $X_i-U$ 各权 $\ell$，另有 $U$ 权 $2r$。
* 四列取 $F=X_1+X_2+X_3-X_0,\ c=r$。三个正号列的读数和权不变。最后两项改为 $X_0$ 权 $1-2r$、$X_0-U$ 权 $2r$。

给每项观测 $O_\nu$ 在其可能值上任取概率向量 $p_\nu$。定义
$$
 \begin{aligned}
 K_p(x,u)&=\prod_\nu p_\nu(O_\nu(x,u))^{w_\nu/\beta},\\
 B_p(x)&=\sum_{u:(x,u)\in\Omega} K_p(x,u),\\
 C_p(f)&=\sum_{x:F(x)=f} B_p(x)^{\beta/c},\\
 Z(p)&=\sum_f C_p(f)^c .
 \end{aligned}                                                     \tag{1}
$$
所有和只计表上实际存在的值。若 $Z(p)>0$，按次序取
$$
 Q_p(f)=C_p(f)^c/Z(p),\quad
 Q_p(x\mid f)=B_p(x)^{\beta/c}/C_p(f),\quad
 Q_p(u\mid x)=K_p(x,u)/B_p(x).
$$
零质量分支不必定义条件概率。令 $p^+_\nu$ 是 $Q_p$ 在第 $\nu$ 项上的边缘概率。

**命题 1。** 任意这样的表满足
$$
    \max_{P\text{ 在 }\Omega\text{ 上}}\mathcal J(P)
             =\ln\max_p Z(p),\qquad
    \mathcal J(Q_p)=\ln Z(p)+\sum_\nu w_\nu D(p_\nu^+\Vert p_\nu).    \tag{2}
$$
$D$ 为相对熵。特别地，任一 $Z(p)>1$ 都有一份明确的反例。每个联合最优律都来自自己的观测边缘，并在这些边缘允许的全部表项上取正质量。

**证明。** 写
$$
  \mathcal L(P,p)=H(F)+cH(X\mid F)+\beta H(U\mid X)
                     +\sum_\nu w_\nu\mathbb E_P\ln p_\nu(O_\nu).
$$
对固定 $P$，最大值是 $\mathcal J(P)$，差额为 $\sum w_\nu D(P_{O_\nu}\Vert p_\nu)$。另一方面，记
$$
 \mathcal K(P,Q)=D(P_F\Vert Q_F)
       +c\mathbb E_{P_F}D(P_{X|F}\Vert Q_{X|F})
       +\beta\mathbb E_{P_X}D(P_{U|X}\Vert Q_{U|X}).
$$
由三次条件归一化，逐项取对数相加得
$$
                         \ln Z(p)-\mathcal L(P,p)=\mathcal K(P,Q_p).
$$
若 $P$ 给 $Q_p$ 不支持的边正质量，则双方为正无穷。因三个系数严格为正，取等恰为 $P=Q_p$。两种次序取最大值得 (2)。存在性也可由有限单纯形上的连续性看出。证毕。

<a id="s2"></a>

## 2　每次更新的精确增量

将全部 $p_\nu$ 一起替换成 $p_\nu^+$，有
$$
 \ln Z(p^+)-\ln Z(p)=
       \sum_\nu w_\nu D(p_\nu^+\Vert p_\nu)+\mathcal K(Q_p,Q_{p^+}).   \tag{3}
$$
在上一节最后的等式中取 $P=Q_p$，参考边缘取 $p^+$ 即得。因为联合支持有限，右侧两项沿迭代的和有界。如果初值 $Z(p)>0$，则任一聚点都是不动点。确实各相对熵趋零，有限单纯形上由紧性、下半连续性和相对熵零点的唯一性得边缘改变量趋零，且 $Z$ 远离零处更新映射连续。

不动点未必给出全局最大值。浮点数接近一时，不能据此判定有正余量。实际寻找严格证书时可直接输出表上有限有理联合律并取各读数的精确质量，再用 [2093](2093_optimal_rotation_and_stability_for_three_gaussian_prefix_columns.md#s2) 的对数区间在 $\beta_G$ 的包围区间上核对 $\mathcal J$。有严格反例就有有理反例。

<a id="s3"></a>

## 3　按两端都能读到的量拆表

在每个成对的槽上，设 $T_i$ 是原位 $X_i$ 的函数，且也是移后位 $Y_i=X_i-U$ 的函数。令 $T$ 为这些量的元组。对三列检验不必从单独的 $U$ 读出任何 $T_i$。记 $a_i,b_i$ 分别为原位、移后位的权，$a_i+b_i=1$。链式法则给精确等式
$$
 \begin{aligned}
 \mathbb E_T\mathcal J(P_{\mid T})-\mathcal J(P)
  ={}& \sum_i H(T_i)-H(T)+(1-c)H(T\mid F) \\
     &+\sum_i[a_i I(X_i;T\mid T_i)+b_i I(Y_i;T\mid T_i)]\\
     &+\mathbf1_{\{\text{三列}\}}2r I(U;T)\ge0 .                    \tag{4}
 \end{aligned}
$$
因为 $T$ 由 $X$ 确定，条件平移熵不变。总和项和其余原位信息合计减少 $H(T)-(1-c)H(T\mid F)$，而各对读数至少支付 $H(T_i)$。同样的等式适用于可数支撑且各熵有限的表。

例如把一槽允许的 $(X_i,Y_i)$ 画成二部图，连通分支号就是这样的 $T_i$。尚有多个分支时，按它们分表，至少一份非空子表的最优值不低于原表。对每份表反复拆分，整个原表的最优值恰为最后各份中最大的一个。反向只需给其余表项零质量。故最小的有限正反例必须在所有单槽图上连通。

如果 $U$ 在某个子群 $\Lambda$ 的固定陪集中，$X_i\bmod\Lambda$ 就是合法读数。于是也可把原位限制到各自的单个陪集。以下数篇用这个观察检查临界高斯律在平移格点上的离散化。

<a id="s4"></a>

## 4　判据与原问题

对三列或四列的有限整数表，存在一组参考概率使 (1) 大于一，当且仅当对应的 1801 或 1808 检验存在正反例。任一种严格反例即可把平面下界中 $X=\log_2\log_2R$ 的指数从 $\beta_G$ 降低一个正数。这一推论用到 1742 的补齐及几何投影、1801 或 1808 的熵归约。数值搜索未找到严格反例，本文不声称检验已全局解决。
