# 912　把抽样交对的误差从顶点总权降到最大邻居权

2026-12-19 · [English proof](#english) · [原估计](708_transferring_induced_edge_counts_with_a_vertex_weight_remainder.md#main) · [实际交对](824_charging_a_visit_by_the_end_away_from_its_entry_wall.md#main) · [屋面平方和](825_a_quadratic_account_for_rows_cut_at_selected_red_seams.md#sum)

<a id="main"></a>

## 1　含重数的图

给定有限点集及对称非负矩阵 $(m_{ij})$，对角为零。允许重边。令 $0<p\le1$，各点独立以至少 $p/4$ 的概率入 $G$，允许一些点必入。写 $X_i={\bf1}_{i\in G}$，$\mu_i=p+X_i$，并置
$$
 a=\sum_{i<j}m_{ij}X_iX_j,\qquad
 Q=\sum_{i<j}m_{ij}\mu_i\mu_j,\qquad
 \Delta=\max_i\sum_j m_{ij}\mu_j .
$$
空集的最大值取零。

**引理 1。** 有绝对常数 $c,C>0$ 使
$$
 \boxed{Q\le321a+Z\Delta,\qquad \mathbb E e^{cZ}\le C}              \tag{1}
$$
对某个 $Z\ge0$ 成立。度数最大者及其邻居的权可以在抽样后确定。

**证明。** 对预定的 $0\le s_i\le1$，用 708 式 (2)，或对负指数直接计算，
$$
 \Pr\{p\sum s_i-8\sum X_i s_i\ge t\}\le e^{-c_0t},\quad
 c_0=(1-e^{-1})/4-1/8>0,\quad t>0.                               \tag{2}
$$
实际上对差值的 $1/8$ 倍取指数的期望至多一。记 $e=\sum_{i<j}m_{ij}$，$d_i=\sum_jm_{ij}$，$d=\sum X_i d_i$，$D=\max d_i$，$D_G=\max_i\sum_j m_{ij}X_j$。比值 $0/0$ 记零。对 $s_i=d_i/D$ 用 (2)，则
$$
 Z_1=(2pe-8d)_+/D
$$
有统一指数尾。只需再证 $Z_2=(pd-64a)_+/D_G$ 也有统一指数尾。

独立地给各点公平染左右两色。$b$ 为从入选左点到全体右点的重边量，$a'$ 只计其中右端也入选者。固定抽样后 $\mathbb E b=d/4$，$b\le d$，故 $b\ge d/8$ 的条件概率至少 $1/7$。在此事件上若 $Z_2\ge t>0$，则
$$
  pb-8a'\ge t D_G/8\ge t D_L/8,\qquad
  D_L=\max_{j\ {\rm 右}}\sum_{i\ {\rm 左}}X_i m_{ij}>0 .
$$
最后一个严格号用 $d>0$ 和 $b\ge d/8$。反过来固定染色及左点状态。$D_L$ 已知，若为正，对右点用 (2)，系数为入选左邻居重数除以 $D_L$。故 $\Pr(Z_2\ge t)\le7e^{-c_0t/8}$。这里没有对随机的 $D_G$ 作条件化。

最后 $Q=p^2 e+pd+a\le5pd+a+pD Z_1/2$，且 $pD,D_G\le\Delta$。取 $Z=5Z_2+Z_1/2$，由两笔尾界得 (1)。$\square$

<a id="bins"></a>

## 2　闭段名单的平方和

给出 $h\ge1$ 份预定集合 $J_y$，每个标签至多出现在 $k$ 份中，$k$ 固定。记 $g_y=|J_y\cap G|$，$w_y=\sum_{i\in J_y}\mu_i$。有一份 $Z\ge0$ 满足 $\mathbb E e^{c_k Z}\le C_k$ 且
$$
 \sum_y w_y^2\le C_k\left(h+\sum_y g_y^2+ Z^2\right).             \tag{3}
$$

令 $m_{ij}$ 为两标签共同出现的次数，仅在异点间取值。则 $2a\le\sum g_y^2$，$\Delta\le k\max w_y$，平方和 $H=\sum w_y^2$ 中的对角项至多 $2\sum w_y\le 2\sqrt{hH}$。用 (1) 得 $H\le321\sum g_y^2+2(kZ+\sqrt h)\sqrt H$，吸收即得。$\square$

两式都可在给定小表之后使用，须先固定矩阵或名单。对已经按恢复结果选出的接触还需另作候选数和使用重数的估计。

<a id="english"></a>

## English proof

Fix a symmetric matrix of nonnegative edge multiplicities $m_{ij}$ on a finite set, with zero diagonal. Include each vertex independently with probability at least $p/4$, where $0<p\le1$. Deterministic inclusions are allowed. Write $X_i$ for inclusion and $\mu_i=p+X_i$. Let $a,Q$ be the unordered edge sums with factors $X_iX_j,\mu_i\mu_j$, respectively. Set $\Delta=\max_i\sum_jm_{ij}\mu_j$. Then
$$
 Q\le321a+Z\Delta,\qquad \mathbb E\exp(cZ)\le C
$$
for an absolute choice of $c,C>0$ and some $Z\ge0$.

For deterministic $s_i\in[0,1]$, the expectation of $\exp(p\sum s_i/8-\sum X_i s_i)$ is at most one, by $1-e^{-s}\ge(1-e^{-1})s$. Hence the upper tail of $p\sum s_i-8\sum X_i s_i$ at $t>0$ is at most $e^{-t/8}$. Let $e$ denote total edge multiplicity, $d_i$ the ordinary weighted degree, $d=\sum X_i d_i$, $D=\max d_i$ and $D_G=\max_i\sum_jm_{ij}X_j$. Empty maxima and $0/0$ are zero. Applying the tail bound to $d_i/D$ controls $Z_1=(2pe-8d)_+/D$.

To control $Z_2=(pd-64a)_+/D_G$, independently color vertices left or right with equal probabilities. Let $b$ count edges from selected left vertices to all right vertices, with multiplicity, and $a'$ the subcount with selected right endpoint. Conditional on the sample, $b\le d$ and $\mathbb E b=d/4$, so $b\ge d/8$ with probability at least $1/7$. On this event and $Z_2\ge t>0$ we have
$$
 pb-8a'\ge tD_G/8\ge tD_L/8,
$$
where $D_L>0$ is the maximum selected left neighbor multiplicity among right vertices. Conditioning instead on the coloring and the left states fixes $D_L$. Apply the preceding tail inequality on the right with coefficients given by the selected left neighbor multiplicities divided by $D_L$ whenever it is positive. This gives $\Pr(Z_2\ge t)\le7e^{-t/64}$. Now $Q=p^2e+pd+a\le5pd+a+pD Z_1/2$, and $\Delta$ dominates both $pD$ and $D_G$. Use $Z=5Z_2+Z_1/2$.

For $h\ge1$ fixed lists $J_y$, each label in at most $k$ lists, let $g_y$ be their selected counts and $w_y$ their $\mu$-weights. Use as multiplicity the number of common lists of distinct labels. We have $2a\le\sum g_y^2$ and $\Delta\le k\max w_y$. In $H=\sum w_y^2$ the diagonal contributes at most $2\sum w_y\le2\sqrt{hH}$. Thus $H\le321\sum g_y^2+2(kZ+\sqrt h)\sqrt H$, giving (3). Applications with a random choice of lists must account for the choice separately.
