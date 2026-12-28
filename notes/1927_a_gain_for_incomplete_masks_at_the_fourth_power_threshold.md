# 1927　用两点激活整行，恢复树在四次方门槛处的余量

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [带权转移](423_weighted_transitions_across_a_geometric_incidence_table.md#kernel) · [叶位掩码](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#message) · [四叶计算](430_four_leaves_for_large_blocks_and_the_quarter_threshold.md#large) · [分块定理](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#main) · [有限核验](../experiments/handbook_20261223/layer_readings_interpolation_masks_and_address_sampling.py) · [English proof](#english)

<a id="main"></a>

## 1　整块一旦给出两点，父行也在可生成集内

固定实数 $h\ge5$。简单关联表的点数、行数均为 $m^{h+o(1)}$，最大度至多 $m^{1+o(1)}$，两不同行至多共一点。以下所有指数以 $m$ 为底。令
$$
 \lambda_h(x)=\min(1,\max(x/h,(x+3-h)/2)),\quad
 T_h(x)=x-\lambda_h(x),\quad F_h(x)=x-T_h(T_h(x)).
$$
假设 [423 定理 2](423_weighted_transitions_across_a_geometric_incidence_table.md#kernel) 的带权转移结论在两方向成立，单步上确界节省为 $\lambda_h(x)$。确切地说，核的行和至多一，每项至多 $m^{-1+o(1)}$，支撑在关联上。若任意族 $f_\gamma\ge0$ 逐点和至多一，各自上界为 $b\le1$，平均至多 $b m^{-x+o(1)}$，则传过核后能各自降至上界 $b m^{-\lambda_h(x)+o(1)}$，所有降量之和的均值为 $o(1)$。均值上界自动保持到 $m^{o(1)}$ 因子。[1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) 将验证几何中的假设。

一条已知行给出其所有点，两个不同的已知点可激活包含它们的行。只在指定的 $m^{h+o(1)}$ 条行中取样。它们分成至多 $m^{v+\Delta}$ 块，$0<v\le h$，块大小至多 $m^{h-v+o(1)}$。假定从给定一块的全部行出发，**再激活一轮**后，在指定行中也至多给出 $m^{h-v+o(1)}$ 条。

按 [424](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#main) 从行经点到行，第二步只依赖中间点和边的位置，两个核均如上。对叶子处理指定块号 $\gamma$ 的概率。先从块指示函数传到点，删去总均值 $o(1)$，剩余 $f_\gamma$ 逐项至多 $m^{-\lambda_h(v)+o(1)}$，只支撑在块内行给出的点上。如果父行上有两个不同的支撑点，把此父行到该块的全部余量删去。按一轮假设，所有这些删除的平均总量至多
$$
              m^{v+\Delta}m^{-v+o(1)}m^{-\lambda_h(v)+o(1)}=o(1)
              \qquad(\Delta<\lambda_h(v)).
$$
剩下每个父行对这个块只可能用一个点。第二步因此再省整个一次幂。还可以只用原均值在上确界目标处截断指数。所得叶子参数为
$$
               c_L=\min(v,1+\lambda_h(v)),\qquad z_L=v-c_L.         \tag{1}
$$
它表示条件概率至多 $m^{-c_L+o(1)}$，对父行取均值还多省 $z_L$。这一步无需把行排成时间序，也不涉及横坐标。

<a id="masks"></a>

## 2　全指定与部分指定

假设树满足 [424 第 1 节](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#main) 的两条支撑条件，上界都是 $m^{h-v+o(1)}$，每个从行到行的特定结果概率至多 $m^{-2+o(1)}$。根上还有一条入边，叶子高度为零。对每个非空掩码用 (1) 起步，空掩码参数为零。合并两孩子时令
$$
 s=\begin{cases}
 v&\text{整棵当前子树的叶子全指定},\\
 \max(z_1,z_2)&\text{其余情形}.
 \end{cases}
$$
全指定的子树称为满。取 $G=\max(0,v-h+2)$。非空内部结点及其入边按下式计算
$$
 b=\begin{cases}
 \max(F_h(s),G)&\text{有满孩子},\\
 F_h(s)&\text{否则},
 \end{cases}
 \qquad c=c_1+c_2+b,\qquad z=\max(0,s-b).                            \tag{2}
$$
这正是 [424 的合并和删除](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#message)。上确界节省 $b$ 可主动取小，按实际取值更新 $z$。固定树高时所有掩码的删除取并，联合损失仍为 $o(1)$。

**定理。** 写 $x=v-h+5$。有以下两条结论，其中 $k$ 为指定叶数。

* $1/2\le x\le4$ 时取高度二，每个非空掩码都满足
$$
                       c_{\rm root}\ge k(x-1+1/50).                 \tag{3}
$$
* $4\le x\le5$ 时，任意固定高度 $H\ge2$ 的每个非空掩码满足
$$
                   c_{\rm root}\ge k(x-1+(5-x)/16)-2 .              \tag{4}
$$
  根不满时可去掉末尾的 $-2$。根满时甚至可把 $(5-x)/16$ 换成 $(5-x)/2$，仍保留 $-2$。

<a id="shift"></a>

## 3　共同平移余量

先把计算降到 $h=5$。令 $u=h-5$。在 $0\le y\le5$ 上有
$$
        \lambda_h(y+u)\ge\lambda_5(y),\qquad
        T_h(y+u)\le T_5(y)+u,\qquad F_h(y+u)\ge F_5(y).
$$
第一式用 $(y+u)/h\ge y/5$，第二式直接，第三式用两次第二式和单调性。在非空叶上故意只取 $h=5,v=x$ 的节省。余量比该计算多 $u$。内部结点也只取该计算的节省，因 $G=\max(0,x-3)$。只要所用节省不超过该计算的 $s$，非空结点的余量就始终多 $u$，与空结点取最大也正确。

在 $x\le4$ 时用 [430 第 2 节](430_four_leaves_for_large_blocks_and_the_quarter_threshold.md#large) 全部指数乘四、该文输入取 $x/4$。该处 $G$ 在被使用的每一步都不超过 $s$。对五种根掩码，节省减 $k(x-1)$ 至少为 $4/50$，且 $k\le4$，即得 (3)。

<a id="partial"></a>

## 4　一个满孩子的费用

现在取 $h=5$ 和 $4\le x\le5$，记 $\delta=5-x$。非空叶节省二，余量 $x-2$。满内部结点只取
$$
                b_*=(x-1)/2=G+\delta/2 .
$$
这是可行的，因为 $\lambda_5(x)=1$ 且 $\lambda_5(x-1)\ge(x-3)/2$。有恰好一个满孩子时只取 $G=x-3$。此时 $s\ge x-2$，因为满孩子的余量至少为 $x-2$。无满孩子时保留 $F_5(s)$。这些选择均不超过 $s$。

根满时直接计入 $2k+(k-1)b_*=k(x-1+\delta/2)-b_*$。否则将 $k$ 个指定叶分成极大满子树。每棵有 $l$ 个叶的树占 $l-1$ 个满内部结点和一个恰有一个满孩子的父结点，各棵的这些父结点互异。单是每个位置记 $G$，合计已得 $2k+kG=k(x-1)$。以下再收余量。

* 若 $l\ge2$，满内部结点多给 $(l-1)\delta/2$。先保留一半付给本树，至少 $l\delta/8$。
* 若 $l=1$，它的父结点有余量 $x-2-G=1$。树高至少二，故有祖父。祖父没有满孩子时，$F_5(s)\ge F_5(1)=9/25$，至多两个这样的单叶分用。若祖父有满孩子，则另一支是一棵有两个叶的极大满子树，前一项剩下的 $\delta/4$ 足以支付这个单叶。只有一个单叶能这样使用它。

这给出 (4) 及所述加强。$\square$

---

<a id="english"></a>

## Margin at the fourth-power threshold for activating a row from two points

Fix $h\ge5$. A simple incidence table has $m^{h+o(1)}$ vertices on each side, maximum degree at most $m^{1+o(1)}$, and distinct rows share at most one point. All exponents use base $m$. Set
$$
 \lambda_h(x)=\min(1,\max(x/h,(x+3-h)/2)),\quad
 T_h(x)=x-\lambda_h(x),\quad F_h(x)=x-T_h(T_h(x)).
$$
Assume the two weighted transition bounds of [423](423_weighted_transitions_across_a_geometric_incidence_table.md#english) with single-step gain $\lambda_h(x)$. Explicitly, use any substochastic kernel supported on incidences with entries at most $m^{-1+o(1)}$. Given nonnegative functions whose sum is pointwise at most one, each bounded by $b\le1$ and with mean at most $b m^{-x+o(1)}$, we can decrease their images to cap them at $b m^{-\lambda_h(x)+o(1)}$ with total decrease of mean $o(1)$. The original mean bound persists up to $m^{o(1)}$. See [1929](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#english) for the application.

**The leaf step.** A known row gives all its points. Two distinct known points on a row activate it. Sample among $m^{h+o(1)}$ designated rows partitioned into at most $m^{v+\Delta}$ blocks of size at most $m^{h-v+o(1)}$, $0<v\le h$. Assume that starting from one whole block, even after one more round we obtain at most $m^{h-v+o(1)}$ designated rows.

Use row–point–row transitions as in [424](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#english). The second step depends only on the intermediate point and tree position. Propagate each specified leaf block indicator to points, applying the weighted bound. After deletions the functions are at most $m^{-\lambda_h(v)+o(1)}$ and supported on points given by the corresponding blocks. Delete a parent row's remaining transition to a block if it has two distinct points of that support. The extra loss, summed and averaged over parents, is at most
$$
                m^{v+\Delta}m^{-v+o(1)}m^{-\lambda_h(v)+o(1)},
$$
which tends to zero when $\Delta<\lambda_h(v)$. Each parent can now reach each block via at most one point. The second step saves a full power. With the cap exponent weakened to at most $v$, this gives (1). A specified block has conditional probability at most $m^{-c_L+o(1)}$ and the mean saves a further $z_L$ powers. No ordering of rows or abscissae is needed.

**Masks.** Suppose the two support bounds of [424](424_partial_leaf_prescriptions_in_binary_recovery_trees.md#english) hold with upper bound $m^{h-v+o(1)}$, and a given row-to-row outcome has probability at most $m^{-2+o(1)}$. Include the incoming edge at the root and count leaves at height zero. A subtree with all leaves prescribed is full. Start nonempty leaves at (1), giving empty masks zero parameters. On merging children take $s=v$ for a full node and $s=\max(z_1,z_2)$ otherwise. Use (2) with $G=\max(0,v-h+2)$, taking the maximum with $G$ when there is a full child. This is the product and deletion argument of 424. One may decrease a gain $b$, updating $z$ accordingly. At fixed height the losses from all masks together are $o(1)$.

**Theorem.** Put $x=v-h+5$. For $1/2\le x\le4$, height two gives (3) for every nonempty mask with $k$ prescribed leaves. For $4\le x\le5$, any fixed height $H\ge2$ gives (4). Omit the final $-2$ when the root is nonfull. For a full root one may use $(5-x)/2$ in place of $(5-x)/16$ while retaining $-2$.

**Proof.** Write $u=h-5$. For $0\le y\le5$,
$$
 \lambda_h(y+u)\ge\lambda_5(y),\qquad T_h(y+u)\le T_5(y)+u,\qquad
 F_h(y+u)\ge F_5(y).
$$
Use $(y+u)/h\ge y/5$ for the first inequality and monotonicity twice for the last. Use just the gains of the calculation with $h=5,v=x$. As long as each gain is at most the corresponding $s$ there, the residual exponent at each nonempty node increases by exactly $u$, including when taking the maximum with an empty child. Also $G=\max(0,x-3)$ is unchanged. For $x\le4$, multiply all the exponents of [430, Section 2](430_four_leaves_for_large_blocks_and_the_quarter_threshold.md#english) at input $x/4$ by four. All its uses of $G$ respect $G\le s$. The five types of root mask have margin at least $4/50$ over $k(x-1)$ and $k\le4$.

It remains to treat $h=5$, $4\le x\le5$. Put $\delta=5-x$. Each specified leaf gains two and leaves $x-2$. Take only $b_*=(x-1)/2=G+\delta/2$ at full internal nodes, possible since $\lambda_5(x)=1$ and $\lambda_5(x-1)\ge(x-3)/2$. With exactly one full child take only $G=x-3$, since that child has residual at least $x-2$. With no full child keep $F_5(s)$. All these gains are at most $s$.

A full root gives $2k+(k-1)b_*=k(x-1+\delta/2)-b_*$. Otherwise partition the specified leaves into maximal full subtrees. Each subtree with $l$ leaves has $l-1$ full internal nodes and a distinct parent with just one full child. Crediting $G$ for each of these already gives $2k+kG=k(x-1)$ in total. When $l\ge2$, reserve half the extra $(l-1)\delta/2$ for that subtree, at least $l\delta/8$. For a singleton, the parent has residual $x-2-G=1$ and there is a grandparent. If the grandparent has no full child, it gains at least $F_5(1)=9/25$, shared by at most two such singletons. Otherwise the other child is a maximal full subtree with two leaves. Its remaining $\delta/4$ pays for this singleton and is called on at most once. This proves all the bounds. $\square$
