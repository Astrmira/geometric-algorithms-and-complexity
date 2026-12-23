# 980　临界有限关联表总有一个两侧无原子的观察图

2026-12-23 · [假设与坐标](976_one_diffuse_projection_suffices_for_the_real_flag_limit.md#setup) · [乘法尺度](977_rank_intervals_and_multiplicative_scales_in_an_incidence_table.md) · [三组方向](978_three_distinct_limiting_directions_over_a_common_point_law.md) · [三个投影](979_finite_separated_partitions_and_a_three_projection_entropy_loss.md) · [熵下界](972_entropy_of_two_separated_draws_from_the_same_real_line.md#posterior) · [English proof](#english)

<a id="main"></a>

## 1　结论

**定理 1。** 给定满足 976 第 1 节条件的一列近似关联表。任一子列均有进一步子列，在可用换图后的一批正比例边上，两侧位置有固定常数界，关联律弱收敛到两侧位置边缘都无原子的一份真实关联律。允许先作点线对偶再换回。结合 974，这一极限在关联的三个坐标中绝对连续。

这里两个矩形界用途不同。临界项允许加一致的 $o(1)$，只用在固定有限分划上。带小于临界的指数 $p>1/2$ 的第一项没有余量，用于一维拟合后的两块排除和可变区间。没有假定原横坐标或斜率在任何固定长度上都已分散。

<a id="same"></a>

## 2　三次取样有完全相同的点律

**证明。** 若有一条子列上不可能出现定理的结论，就沿它使用 977 的极限约定。由 976，任何可用图的有界横坐标窗口都没有无原子部分。凡有正质量的无原子极限部分，选取该部分并按连续分界的有限分划取普通子列，即可用 976，矛盾。

用 978 取 $D$、三组线 $B_i$ 和可用新坐标。给点 $P$ 取律 $\pi=\mu|_D/\mu(D)$。在第 $i$ 个试验中，给定 $P$ 后按原条件线律限制到 $B_i$ 再归一化，取 $L_i$。如 978 中用过可用边限制，也只在相应边内取样。令 $\lambda_i$ 为所得分布。三份点律都是 $\pi$，并且 $\lambda_i\le C_0\lambda$，因为逐点的可用概率至少 $\eta$，$D$ 有正质量。

稍后可再将 $\pi$ 条件于任意极限质量至少 $3/4$ 的子集，记所得点律为 $\pi'$，仍按上法取 $L_i$，所得 $\lambda'_i\le 2C_0\lambda$。对任意点集 $U$、线集 $V$，将 $U$ 限制在所留点内，$\mu_0$ 在这里由常数倍 $\pi'$ 支配。故有固定常数 $C_1$ 使
$$
    \lambda'_i(U\times V)
         \le C_1 \big(\pi'(U)\nu_0(V)\big)^{2/3}+o(1).              \tag{1}
$$
不能直接把右侧的 $\nu_0$ 当成新线边缘。因此在下一节保留参考线律。

<a id="entropy"></a>

## 3　对所有固定有限分划的同一熵下界

写 $\nu'_i$ 为新线边缘，给定任一固定有限值域的点标记 $J$，标记方式可随表变化。下面的常数与值域大小、标记方式及上节所选子集无关。沿极限有
$$
       \lim H_{\lambda'_i}(J\mid L_i)
                   \ \ge\ \tfrac12\lim H_{\pi'}(J)-C_2 .            \tag{2}
$$

为证此式，取随机向量 $w=(\Pr(J=j\mid L_i))_j$，在 $\nu'_i$ 零质量处任意补概率向量。线律 $\nu'_i,\nu_0$ 在该紧单纯形上的像分别取极限 $\nu',\nu_*$。实际点标记的极限质量为 $a_j=\int w_j\,d\nu'$。由 (1) 对所有 Borel 集 $V$ 有
$$
                     \int_V w_j\,d\nu'
                       \le C_1(a_j\nu_*(V))^{2/3}.                 \tag{3}
$$
先取两份律的连续集，再由正则性推广。有限表上的条件熵极限恰是 $\int H(w)\,d\nu'$，因为单纯形上的熵连续。

令 $g=d\nu'/d\nu_*$，绝对连续性由 (1) 或对 (3) 求和得。在 $G=\{g\ge1\}$ 可用 $\nu_*\le\nu'$，在 $G_k=\{2^{-k-1}\le g<2^{-k}\}$ 可用 $\nu_*\le2^{k+1}\nu'$，$k\ge0$。在这任一块 $F$ 上令放大倍数为 $D_F=1$ 或 $2^{k+1}$。取 $a_j>0$ 和 $V=F\cap\{w_j\ge t\sqrt{a_j}\}$，用 (3) 两次，得
$$
                \int_V w_j\,d\nu'\le C_1^3 D_F^2 a_j/t^2 .
$$
在实际联合律中对 $j$ 求和，故在块 $F$ 内 $\log_2^+(w_J/\sqrt{a_J})$ 超过 $\ell$ 的概率至多
$$
                   \min\{\nu'(F),C_1^3 D_F^2 2^{-2\ell}\}.
$$
可以在 $G$ 从零积分，在 $G_k$ 先用 $\nu'(G_k)\le2^{-k}$ 积到 $2k+2$ 再对尾部积分。总量有固定上界 $C_2$。把对数拆开即得 (2)。全程不需把小表的一致余项按分划数作无界次求和。

<a id="contradiction"></a>

## 4　有限层反证

预定任意充分大的**固定**整数 $K$。对 $\pi$ 使用 979 引理 1，取 $\alpha=1/4,\ \delta=1/(4K)$。对所得每个子集内的条件点律重复，至共 $K$ 层。每步只有固定有限多份选择，均可沿同一超滤完成。所得末层各团之并 $D'$ 至少保留 $3/4$ 极限质量。现在才条件于 $D'$，用第 2 节的三份 $\lambda'_i$。令 $J$ 为末层团的编号。

每一层的每个母团内，将**该层直接儿子**按 979 第 3 节再分成一棵有限树。给定所在节点和第 $i$ 组的线可以确定对应的横截投影值。点后来被删掉一部分不影响确定性。零质量子节点可以忽略。按 979 式 (3) 对三个试验在该母团内的熵求和，亏损至少为 $c_*$ 乘母团质量减最大儿子质量，均按最终的 $\pi'$ 计算。

对于每一层，所有母团的 $\pi'$ 质量之和为一。所有最大儿子的 $\pi'$ 质量之和在极限中至多
$$
     \frac{\sum_{\text{母团 }U}\pi(U)/4}{\pi(D')}\le1/3.
$$
这是因为**删去后续未选点以前**，每个儿子的 $\pi$ 质量至多母团的四分之一，后来只会减小分子。因此对整棵树逐层用链式法则，得
$$
       \sum_{i=1}^3 \lim H_{\lambda'_i}(J\mid L_i)
                  \le \tfrac32\lim H_{\pi'}(J)-\tfrac23 c_* K .     \tag{4}
$$
每次取条件熵时给定全部祖先编号，正是已知当前节点的情形。由 (2) 左侧至少为 $\tfrac32\lim H_{\pi'}(J)-3C_2$。选择 $K>9C_2/(2c_*)$ 即矛盾。这里先固定方向组和 $C_2$，再固定 $K$，最后取规模极限。

故 976 引理 1 的一维无原子部分必能找到。应用该引理。临界界对所选正比例边的极限仍成立，可用原等权顶点限制在有界端点上的极限作参考测度。残差在换图后仍可忽略，故得到真实关联，974 推论 2 给出绝对连续性。$\square$

<a id="scope"></a>

## 5　为什么没有用有限精度代替熵损失

当三组斜率只收敛而不完全固定时，在一个母团内，线参数包含的额外小量可能很大地影响更细层的位置。式 (4) 只在给定当前母团后比较儿子。相减消去截距，各项再除以这一节点的实际直径。斜率误差只乘归一化后的**相对**横距。原关联误差还要除以直径，这正是 978 保留直径至少为固定倍 $\omega$ 的原因。没有给分支数、尺度比或 $K$ 与原规模之间的关系作任何统一假设。

<a id="english"></a>

## English proof

Every sequence satisfying the hypotheses in 976 admits, on a subsequence and a positive fraction of the edges, a power-controlled chart with a bounded flag limit diffuse on both sides. To prove this on every initial subsequence, suppose one admits no such further subsequence. Use any nonprincipal ultrafilter on its indices. A diffuse horizontal component in an admissible chart would suffice by 976 and ordinary subsequence extraction.

Apply 978 to find three distinct limiting directions above the same point set. In experiment $i$ draw the point from the common law $\pi$ and then draw an incident line conditionally from group $i$. Each law is dominated by a fixed multiple of the original edge law, even after a common point restriction of limiting mass at least $3/4$. This gives (1) with the original reference line law.

For a label with fixed finite alphabet, push both the actual and the reference line law onto the simplex of conditional label probabilities, filling null lines arbitrarily. In the limit this gives (3), and conditional entropy passes to the limit by continuity. On each piece where the reference measure is bounded above by $D_F$ times the actual measure, (3) applied twice gives the tail estimate in Section 3. Where the density of the actual measure relative to the reference is between $2^{-k-1}$ and $2^{-k}$, the mass is at most $2^{-k}$. Integrate this bound up to $2k+2$ and the geometric tail afterwards. This proves (2) uniformly over all fixed finite alphabets.

Fix $K$ sufficiently large. Apply Lemma 979.1 recursively for $K$ layers, keeping children of relative mass at most $1/4$ and losing at most $1/(4K)$ at each layer. Restrict once to the union of the final children. In each parent use the finite tree of 979 to distinguish the immediate children. Conditional on the node the line determines the corresponding limiting projection. The simultaneous entropy deficit is at least $c_*$ times the parent mass less its heaviest child mass. At any layer the heaviest child masses sum to at most $1/3$ in the final law, by the relative bound before deletions and the total retained mass. The chain rule gives (4), contrary to the uniform lower bound (2). All trees are finite before passing to the limit. Only differences within a node are divided by its diameter. Thus the vanishing direction errors need no relation to ratios of different scales. Apply 976 and then 974 to finish.
