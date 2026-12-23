# 965　沿未恢复集倒推，再用互不依赖的批次正向生成

2026-12-23 · [同时读两列坐标](962_joint_recovery_of_every_site_from_an_arbitrarily_small_power.md#main) · [单列读取的分批法](948_recovering_all_early_heights_from_subpower_many_real_sites.md#grow) · [English proof](#english)

<a id="main"></a>

## 1　不数同侧行束的另一种传递法

设 $m^\kappa\le a\le m$，固定 $0<\kappa\le1$。一张点行关联表有 $N=a^2m$ 个点位、$J=am^2$ 个行位，写 $I=a^2m^2$。允许两边各有一部分闲置。活跃点的度为 $m^{1+o(1)}$，活跃行的度为 $a m^{o(1)}$，均为双向一致的量级。给定两侧子集，在各自整侧中所占比例为 $x,y$，它们之间的关联数除以 $I$ 至多为
$$
             m^{o(1)}\big((xy)^{2/3}+(x+y)/a\big).                 \tag{1}
$$
下文交替时 $x,y$ 可交换。已知两个合用的点就可得到行，已知两条合用的行就可得到点。只要求每个活跃对象的任意超过 $m^{o(1)}$ 个已知邻居中总能找到合用的一对，余项一致。

固定 $0<\delta<\kappa/10$。假设有一族可分别调用的块。一个块用至多 $S$ 个允许的点作种子，经过至多 $d$ 个半轮可给出一批行。半轮为从点更新行或从行更新点。不要求各块给出的行互异。假定

1. 块总数至多 $a^2 m^{-2\delta+o(1)}$；
2. 除至多 $Jm^{-\delta/2+o(1)}$ 条活跃行外，每条活跃行能由至少 $a m^{-3\delta+o(1)}$ 个不同块给出。

**引理 1。** 至多调用 $m^{4\delta}$ 个块就能生成全部活跃对象，所用半轮数至多
$$
                      d+O(\kappa^{-1}+\log(2/\delta)).             \tag{2}
$$
块与块之间无需串行读取。决定选哪些块时，可以使用整张关联表。

<a id="back"></a>

## 2　先试着完成剩下部分

令 $K$ 为前面各批已独自生成的点的并集，初始为空。试着以 $K$ 为起点交替更新，试作中无需新种子。记 $X_0$ 为未在 $K$ 中的活跃点，$X_j$ 为第 $j$ 次更新后该侧仍未生成的活跃对象。每次保留原有结果。每个 $X_j$ 的对象至多有 $m^{o(1)}$ 个邻居不在 $X_{j-1}$。写 $x_j$ 为 $X_j$ 占该整侧的比例。由最小度和 (1) 立刻有
$$
                     x_j\le m^{o(1)}(x_{j-1}^2+x_{j-1}/a).          \tag{3}
$$
事实上两集合间关联至少为 $x_j I m^{-o(1)}$，而 (1) 中 $x_j/a$ 项可吸收。

选奇数 $p$ 使 $2^{-p}<\delta/4$，取最小的这样一个正奇数。若 $x_p<m^{-\delta/10}$，则每半轮指数亏量由 $\lambda$ 至少变为 $\min(2\lambda,\lambda+\kappa)$，允许 $o(1)$ 余量。先倍增到 $\kappa$，再加到严格超过三。故再过 $q=O(\kappa^{-1}+\log(2/\delta))$ 个半轮，结果覆盖两侧。各侧总数至多 $m^3$，最后留一半轮更新另一侧。若试作在 $p+q$ 半轮后仍失败，则
$$
                                     x_p\ge m^{-\delta/10}.
$$

<a id="forward"></a>

## 3　一次新批次能给出多少点

从 $X_p$ 中略去例外行，仍有至少 $Jm^{-\delta/10}/2$ 条。均匀有放回抽 $\lceil m^{3\delta}\rceil$ 个块。对任意一条余行，单次抽中给出它的块的概率至少是 $m^{-\delta+o(1)}/a$。故被这一批读出的概率至少为 $m^{2\delta+o(1)}/a$，这里用 $m^{2\delta}/a=o(1)$ 和 $1-(1-u)^l\ge\min(lu,1)/2$。按期望可固定一批，使读出的 $X_p$ 行数占全部 $J$ 的比例至少为 $m^\delta/a$。

只使用这一批，**不使用 $K$ 的任何数值**。若已生成 $X_j$ 内占整侧 $\alpha\ge m^\delta/a$ 的对象，它们通向 $X_{j-1}$ 的关联至少为 $\alpha I m^{-o(1)}$。去掉在这一批中已知邻居不够多的接收者，至多损失 $m^{o(1)}\max(N,J)=I m^{o(1)}/a$，为可忽略的比例。其余接收者在这一批中可读。记它们占整侧的比例为 $\beta$。由 (1) 和 $1/a\le m^{-\delta}\alpha$，
$$
                      \beta\ge m^{-o(1)}\sqrt{\alpha}.             \tag{4}
$$
该下界仍至少是 $m^\delta/a$，因为 $\delta<\kappa/10$。沿 $X_p,X_{p-1},\ldots,X_0$ 执行 $p$ 次。由 $a\le m$，所得 $X_0$ 中新点占全部 $N$ 的比例至少为 $m^{-2^{-p}-o(1)}\ge m^{-\delta/2}$。

把这批点加入 $K$，回到第 2 节。至多进行 $\lceil m^{\delta/2}\rceil$ 批，不同批付费的新增点不重复。每批都可从它自己的块独立生成，前面试作只决定组合选择。把所有这些批次同时做完，再做最后一次成功的试作。调用块数至多 $\lceil m^{\delta/2}\rceil\lceil m^{3\delta}\rceil\le m^{4\delta}$，深度满足 (2)。$\square$

在 961 中取 $a=m$，允许总数的 $m^{o(1)}$ 因子并入 (1) 及度条件。按行汇总 961 的损失得第二条，每个有保留段的块再连一次线即可。故这是 962 第 2–3 节的另一份证明。它也允许两侧规模相差一个固定次幂。

<a id="english"></a>

## English proof

Normalize side sizes by $a^2m,am^2$ and incidences by $a^2m^2$. The two degrees are $m^{1+o(1)}$ and $a m^{o(1)}$, $m^\kappa\le a\le m$. Assume (1) and that a subpower number of known neighbors suffices at each active object. Suppose at most $a^2m^{-2\delta+o(1)}$ available blocks each generate a list of rows. Apart from a fraction at most $m^{-\delta/2+o(1)}$ of all rows, each active row is available from at least $a m^{-3\delta+o(1)}$ blocks.

Try to finish from the sites already obtained by independent batches. The missing fractions obey (3), since nearly every neighbor of a missing object is missing in the preceding step. If this trial fails, the missing fraction at an odd step $p$ with $2^{-p}<\delta/4$ must be at least $m^{-\delta/10}$. Sample $m^{3\delta}$ blocks. By expectation they generate a fraction at least $m^\delta/a$ of all rows inside that missing set. Working only from these blocks, pass backwards through the missing sets. Nearly all edges from the current subset enter the preceding missing set. The receivers with too few known neighbors cost at most $I m^{o(1)}/a$. Equation (1) therefore gives (4) at each step. This batch alone supplies at least $Nm^{-\delta/2}$ formerly missing sites. The batches do not need one another's values, so after at most $m^{\delta/2}$ batches only the final successful trial adds depth.
