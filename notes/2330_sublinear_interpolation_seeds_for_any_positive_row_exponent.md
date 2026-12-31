# 2330　每行只保留任意固定正幂个位置，也能用少于一次幂的种子

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2319](2319_row_activation_in_sparse_hereditary_incidence_graphs.md) · [2329](2329_saving_a_power_for_every_mask_of_an_unbalanced_recovery_tree.md) · [有限核验](../experiments/handbook_20261223/contact_selectors_masks_and_homogeneous_recovery.py)

<a id="main"></a>

<a id="s1"></a>

## 1　插值起点的数目

取 [2328 第 1 节](2328_weighted_transfer_and_two_row_switches_on_sparse_subsets.md#s1) 的图。位置度 $m^{1+o(1)}$，行长 $m^{b+o(1)}$，行数 $m^{j+o(1)}$，$0<b\le1$，$j\le3$。任意两位置至多共一行，并有 [2319 式 (1)](2319_row_activation_in_sparse_hereditary_incidence_graphs.md#s1)。已知一行即知其全部位置，每当一条行上有两个不同已知位置便激活该行。

**定理。** 对任意固定 $\epsilon>0$，至多
$$
                               m^{1-b/4+\epsilon}                   \tag{1}
$$
条种子行在有界轮内能激活至少 $m^{j-\epsilon}$ 条行。还可给激活数另取任意小的固定指数亏损。以上适用于整个序列，轮数界允许依赖序列。没有要求行上的位置在母图中均匀分布。

若只要沿子列保住行数主幂，可让 $\epsilon$ 充分慢地趋零，使轮数为 $o(\ln m)$，展开一份读数仍至多有 $m^{o(1)}$ 片叶。

<a id="s2"></a>

## 2　选到稳定的分块

固定 [2329](2329_saving_a_power_for_every_mask_of_an_unbalanced_recovery_tree.md#s1) 的高度 $H$，令 $M=2^H$。从单条行及空集组成的 $\mathcal S_0$ 开始，每级可将至多 $M$ 个上一级的集合合并，更新 $H+1$ 轮，然后取任意子集。记 $n$ 为实际行数，$q_i$ 为用 $\mathcal S_i$ 集覆盖至少 $(1/2+2^{-i-1})n$ 条行所需的最少集合数。

如果结论失败，沿子列令可用轮数趋于无穷而目标仍达不到。取对角子列，令各固定 $i$ 的 $\log_m q_i$ 收敛到 $v_i$。其极限 $v=\inf_i v_i$ 必有
$$
                             1-b/4\le v\le j .
$$
否则某个固定 $i$ 直接合并 $q_i$ 个集合的全部种子即可。每集只需至多 $M^i$ 条种子和 $i(H+1)$ 轮。现在取 $i=i(m)$ 增长充分慢，仍使 $M^i=m^{o(1)}$，$i(H+1)+H+1$ 不超过所取反例中的轮数，且 $q_i,q_{i+1}=m^{v+o(1)}$。

用 [2319 第 2 节](2319_row_activation_in_sparse_hereditary_incidence_graphs.md#s2) 的删除。逐个用 $\mathcal S_{i+1}$ 集删掉超过 $2n/q_{i+1}$ 条剩余行，直到不能。所删行数低于下一级覆盖门槛。本级最优覆盖中未删的行仍有 $m^{j+o(1)}$ 条，分给各自的一个覆盖集，得到至多 $m^{v+o(1)}$ 个不交块。每块都在本级一个集合内，故由 $M^i$ 条以内的原行可激活。任意至多 $M$ 块再经 $H+1$ 轮，在未删行中至多激活 $m^{j-v+o(1)}$ 条。

在分块的这些行与全部位置间剥去初始平均度四分之一以下的顶点，仍有 $m^{j+b+o(1)}$ 面旗，两侧的度数主幂分别为 $1,b$。限制每块到余行。上面两条激活性质仍成立，第一条允许用母图推导整块，第二条甚至允许在母图内更新后再数余行。

<a id="s3"></a>

## 3　从块中抽取叶子

对余图用 [2329](2329_saving_a_power_for_every_mask_of_an_unbalanced_recovery_tree.md#s1)，分别给入根边指定两种不同的位置类。除 $o(1)$ 比例输入行外，两种推导各自删后质量均至少一半。固定一条这样的输入行及一种位置类，按删后质量归一。每个叶位各自独立地把每块以概率
$$
                  p=\min(1,m^{-(v-1+b/4)+\epsilon_0})
$$
选中，$0<\epsilon_0<\epsilon/3$。所有输入行共用同一次抽样。

记 $X$ 为给定抽样后，一份随机推导的所有叶块都在各自叶位入样的概率。$\mathbb E X=p^M$。若 $p<1$，独立抽两份推导，逐位核对其块号。每个重合叶位相对独立时至多增加因子 $p^{-1}$。先固定第一份，再对第二份用 [2329 式 (1)](2329_saving_a_power_for_every_mask_of_an_unbalanced_recovery_tree.md#s1)，得
$$
          \frac{\mathbb E X^2}{p^{2M}}
           \le 1+\sum_{k=1}^M\binom Mk
                    p^{-k}m^{-k(v-1+b/4)+o(1)}=1+o(1).
$$
所以 $X>0$ 的概率趋于一。$p=1$ 则直接成立。两种位置类同时成功就能在固定轮内激活输入行，因为两棵树先各自激活根行，再从输入行的两个不同位置激活该行。

平均有 $1-o(1)$ 比例的余行被激活。两套抽样合计所需的原种子行数期望至多
$$
                      2M\cdot m^{v+o(1)}p M^i
                         \le m^{1-b/4+\epsilon_0+o(1)} .
$$
用 Markov 不等式同时控制未激活行数和种子数，就有一次满足 (1) 而激活至少一半余行。轮数按第 2 节选择，矛盾。
