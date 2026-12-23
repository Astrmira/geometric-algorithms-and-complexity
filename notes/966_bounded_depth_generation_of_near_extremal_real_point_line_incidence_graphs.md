# 966　近极值实点线关联图的固定深度生成

2026-12-23 · [非对称端点](960_one_endpoint_from_a_smaller_table_and_one_from_the_parent.md#main) · [同时修剪](961_pruning_all_levels_of_the_dual_partition_at_once.md#dual) · [独立批次](965_backward_missing_sets_and_independent_forward_batches.md#main) · [微分刚性](762_nine_dimensional_rigidity_for_real_point_line_arrangements.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个独立的点线关联结论

给定两侧各自互异的实平面点和实直线。可以只指定真实关联的一部分。写两侧规模中较小的为 $N$，较大的为 $J$，定义
$$
   a=(N^2/J)^{1/3},\qquad m=(J^2/N)^{1/3},\qquad
   I=(NJ)^{2/3}=a^2m^2 .
$$
因而 $N=a^2m,\ J=am^2$。假设 $m\to\infty$、$a\ge m^\kappa$，其中 $0<\kappa\le1$ 固定，且指定关联数 $M\ge I m^{-o(1)}$。

**定理 1。** 可以选取一张保有 $M-o(M)$ 条指定关联的子图。对任意固定 $0<\epsilon<1$，有至多 $m^\epsilon$ 个原点，从它们出发，只用该子图内的下列两种操作，经过 $O(1/\epsilon+1/\kappa)$ 次交替，就能够生成子图中所有非孤立点和线。

* 已知两个不同的点，它们都关联同一条指定线，则连线。
* 已知两条不同的线，它们都关联同一个指定点，则求交。

同一份操作清单适用于该子图的**每一种**保留指定关联且两侧各自单射的射影实现。其余关联可任意增加。因而给定种子点的像，其余像若存在就唯一，各自可用仅依赖 $\epsilon,\kappa$ 的有界次数齐次整系数多项式表示。这里选子图和操作清单时允许用给定的实实现。

此结论研究指定关联的逐步生成。关于极值点线构型的参数和刚性背景见 [Katz–Silier](https://arxiv.org/abs/2303.17186) 与 [Currier–Solymosi–Yu](https://arxiv.org/abs/2409.06115)。微分核的维数、固定若干点后的局部刚性与只许上述两种操作的生成数是不同的量。这里没有证明常数个点足够。

<a id="trim"></a>

## 2　选定共同的子图

必要时先作点线对偶，让点侧有 $N$ 项。选择一般仿射图使全部标号有限，点横坐标互异且直线非竖直，仍保留全部指定关联。所用的 [Szemerédi–Trotter 关联界](https://arxiv.org/pdf/2409.06115#page=1) 给出 965 式 (1)，因 $N/I=1/m,\ J/I=1/a$。

取 $H=m^{o(1)}\to\infty$ 且 $I/H=o(M)$。去掉所有度大于 $Hm$ 的点和度大于 $Ha$ 的线。以点为例，令这些点占比为 $x$，删去的指定关联数除以 $I$ 为 $y$。则
$$
                  Hx\le y\le C(x^{2/3}+2/a)
                  \quad\Longrightarrow\quad
                  y=O(H^{-2}+1/a).
$$
线侧同理。再反复删除度低于 $m/H$ 的点和度低于 $a/H$ 的线，两侧最多再去掉 $2I/H$ 次关联。故所余子图符合 965 的条件，且与后面使用的 $\epsilon$ 无关。

<a id="blocks"></a>

## 3　不平衡时的块预算

固定 $t=\lceil 4/\epsilon\rceil$，$\delta=\min(1/(10^4t^2),\kappa/20)$。与 961 相同，在所余图上用 $s_0=\lfloor a m^{-\delta}\rfloor$ 条入样直线作竖直分解。这里每对真直线至多交一次。至多 $O(s_0^2)$ 个开单元，取一次抽样使每个单元只被 $O((J/s_0)\log m)$ 条活跃线穿过。证明与 380 定理 2 相同，从有限条活跃线和交点选边，有 $m^{O(1)}$ 种候选开梯形。穿过某开梯形的线若有一条入样，该梯形就不可能成为单元。非单纯交点可合并处理，选竖直方向使不同几何交点的横坐标互异，且竖直分割线不经过其他标号点。

暂不使用落在任一入样线上的点，包括未指定它与该线关联的点。每条入样线最多让自身损失 $Ha$ 项，其他每条线各损失至多一项，合计至多 $O(s_0(J+Ha))=I m^{-\delta+o(1)}$。把各开单元中的点再按横序分成至多 $\lceil N/s_0^2\rceil$ 点一块。于是有以下三个上界。
$$
 \#\text{块}\le a^2m^{-2\delta+o(1)},\quad
 \#\text{点每块}\le m^{1+2\delta+o(1)},\quad
 \#\text{线每块}\le m^{2+\delta+o(1)}.                              \tag{1}
$$
去掉少于 $m^{\delta/2}$ 或大于 $m^{3\delta}$ 项的行段。小段用 (1) 的第一、三项相乘，大段用点对不重给出的平方和上界 $I m^{2\delta+o(1)}$。最多损失 $I m^{-\delta/2+o(1)}$ 次关联。

现在逐块用 961 第 3–4 节，$s=m^{1/t}, n_j=m/s^j$。其中 (3) 的三项变为
$$
              I m^{-2\delta+o(1)}/n_j^2,\qquad
              n_jm^{2\delta+o(1)},\qquad I m^{o(1)}/n_j .
$$
分表和同步修剪的损失依次至多 $I m^{-1/t+o(1)}$、$I m^{-\delta+o(1)}+I m^{-2\delta/3+o(1)}$。真直线的全部割线斜率相同，不同过点直线方向各异，454 的分组与 960 的清单选择都可用，不必给角度指定定量下界。于是每块用 $m^{1/t+16t\delta}$ 个点可在 $t-1$ 轮内生成所有存活点，再连一次线得到有保留段的全部行。

<a id="end"></a>

## 4　覆盖所有活跃对象

这一阶段回到第 2 节的子图，重新允许第 3 节暂时不用的关联。除了 $Jm^{-\delta/2+o(1)}$ 条活跃线外，每条活跃线有至少一半指定关联存活，故能在至少 $a m^{-3\delta+o(1)}$ 个块内读出。965 引理 1 给至多 $m^{4\delta}$ 次块调用，种子总数至多
$$
                              m^{1/t+(16t+4)\delta}.
$$
总深度至多 $2t+O(\kappa^{-1}+\log(2/\delta))$。若最初交换过两侧，现在得到的是一批原线种子。每条原线取两个已关联的不同原点，先连一次线，种子数乘二仍小于 $m^\epsilon$。其余操作交换连线和求交。

最后，给定这份有限清单，每个操作都只依赖两个已知而且不同的同类对象，以及它们与指定结果的两条关联。因此在任一所述实现上均得到唯一正确的结果。齐次坐标使用叉积即可，非零性由单射保证。深度有界给出次数、系数和每式所用种子数的界。$\square$

<a id="english"></a>

## English proof

Suppose two families of distinct real points and lines, of smaller and larger cardinalities $N=a^2m$ and $J=am^2$ respectively, determine $M\ge a^2m^{2-o(1)}$ designated incidences, with $m^\kappa\le a\le m$. There is a subgraph retaining $M-o(M)$ incidences in which every active object can be generated from at most $m^\epsilon$ original points by $O(1/\epsilon+1/\kappa)$ alternating joins and meets, for any fixed positive $\epsilon<1$.

Dualize if necessary. By the incidence bound, trimming degrees above $Hm,Ha$ loses $O(I(H^{-2}+1/a))$ flags. Trimming below $m/H,a/H$ loses at most $2I/H$, with $I=a^2m^2$ and $I/H=o(M)$. On this fixed graph sample $a m^{-\delta}$ lines. The vertical decomposition, split by point counts, gives (1). Temporarily omit all sites on sampled lines, paying at most one loss per other line for each sampled line. Short portions are bounded by the number of line-cell pairs and long ones by nonrepetition of point pairs.

Repeat the simultaneous pruning of Note 961 with $I$ replacing $m^4$ in aggregate counts. The local generation cost in each block is unchanged. Except for $Jm^{-\delta/2+o(1)}$ lines, each active line can be read in at least $a m^{-3\delta+o(1)}$ blocks. Note 965 gives the global result. If the original sides were exchanged, first construct each selected line from two original sites. The resulting list is valid in every injective projective realization of the designated graph by uniqueness of joins and meets.
