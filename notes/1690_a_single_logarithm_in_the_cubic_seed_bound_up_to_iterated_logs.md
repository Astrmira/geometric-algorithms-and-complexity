# 1690　割线图的三次方种子估计只需一个对数及二重对数幂

2026-12-26 UTC · 手册第 2 问 · [多尺度切分](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) · [原估计](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main) · [无四圈](1689_prescribed_leaves_in_binary_trees_without_four_cycles.md#main) · [有限核验](../experiments/handbook_20261223/prescribed_leaves_and_scale_costs.py) · [English proof](#english)

<a id="main"></a>

用 1686 的双向割线图和两邻居同时生成规则。下列两个估计中的常数均绝对。

**定理 1。** 图有 $n$ 个顶点、至少 $nd$ 条边，$d>0$。置 $Z=\log_2(2n)$，$Y=\log_2(2Z)$。有非空诱导子图 $H$，其顶点数为 $v$，边数至少 $vd/2$，全图 $H$ 的种子数和生成轮数满足
$$
                    S\le C\,\frac{v}{d^3} ZY^2,\qquad
                    h\le C ZY^5 .                                    \tag{1}
$$
若任意比例 $x$ 的顶点所含边比例至多 $x^{1+1/Z}$，可取原图为 $H$。

**定理 2。** 在 1686 定理 2 的条件下，令 $D_0=\log(2/\Delta)$，$Y_0=1+\log(2+D_0)$，$\ell=1+\log\log(4m)$。原图可用
$$
             S\le C\Delta^{-3}D_0Y_0^2,\qquad
             h\le C(D_0Y_0^5+\ell)                                   \tag{2}
$$
生成。事实上，只需把该证明中最底层的调用换成 (1)，该处 $n\le C T^3$，$T=(C_2/\Delta)^{1000}$，$d=c\Delta T/2$。返回图的大小下界不变，其余用原证明。

## 1　带对数的割边条件

体积为顶点度数和。对有 $v_P$ 个顶点的图 $P$，记两侧较小体积为 $b$，总体积为 $V$。使用条件
$$
                    |\partial A|\ge \lambda b\log_2(V/b)              \tag{3}
$$
（零体积时右端为零），$\lambda\le 1/(4Z)$。若最小度至少 $a$ 且 $\lambda a\ge 32$，则已知体积一旦达到 $8v_P/\lambda$，在 $O(Y/\lambda)$ 轮内可知全部。已知体积较小时，割边数至少 $8v_P$，未知体积较小时，割边数至少为未知顶点数的 $32$ 倍。每种情形中至少一半的割边都能用于更新，转移体积至少为 $\lambda b\log_2(V/b)/2$。当已知侧较小时，已知体积占比的负对数每轮乘至多 $1-c\lambda$，因 $\lambda\log_2 V\le1$。换为未知侧较小时，其占比的负对数每轮乘至少 $1+c\lambda$。所有非零体积在 $1$ 与 $n^2$ 之间，故得轮数。

给任意图，可反复切开违反 (3) 的割，丢掉跨边。每次将费用 $\lambda\log_2(V/b)$ 分给较小侧每个边端。每次被计费后，该端若留存，所在图的总体积至多为 $b$。因此沿任一边端的全部费用至多 $2\lambda Z$，包括端点被删掉的最后一次。总损失至多原边数的 $4\lambda Z$。切分时可以穿插剥去低度顶点，其损失另计，体积仍单调。各余块顶点不交。

根用 1686 式 (2) 的最大者 $H$，各次递归共用初始 $Z,Y$。对本次输入的度数下界 $d$，写 $D=|E(H)|/v\ge d/2$。根最小度至少 $D$，且满足 (3)，$\lambda=c/Z$。为核对小体积情形，设 $x=b/(2Dv)\le1/2$，相应顶点占比为 $z$。有 $z\le2x$。若割边已达 $b/2$ 即够，否则由内部边数至多 $Dvz$ 得 $z\ge x/2$。对 $x\le1/4$，割边至少为
$$
          Dvz(1-z^{1/Z})\gtrsim (b/Z)\log_2(1/x).
$$
这里用另一侧内部边至多 $Dv(1-z)$，以及 $z\ge1/n$。$x>1/4$ 用 1686 式 (3) 后的体积估计。

## 2　一次建立所有层

记 $M=v/d^3$。先固定充分小的绝对常数 $\epsilon>0$，再取充分大的 $C_0$。令
$$
              t_0=C_0 Z,\qquad t_{j+1}=2t_0(t_j/t_0)^{11/10}.
$$
若 $d<2t_0$，用 1689 于 $H$，小度数时全取，成本 $O(M ZY^2)$，轮数满足 (1)。以下取全部满足 $t_{j+1}\le d$ 的 $j\ge0$，其上另加尺度为 $d$ 的根。按此顺序给层编号，根的编号为最后一个 $j$ 加一。层数 $O(Y)$。

非根层用 1652 定理 1，一开始将两侧各补至 $v$。在第 $j$ 层取两参数同为 $v^{1/3}t_j/d$，截尾参数取充分大的固定常数加 $10j$。参数至少为一，因为 1303 给出 $d\lesssim v^{1/3}$。第 $j$ 层按该级及更高级块名元组分组。由该篇式 (1)、(2)，切分共可只损失根的 $1/8$ 边，单块顶点数及该层副本总数分别至多
$$
                 C(j+1)M t_j^3,\qquad C(j+1)vd/t_j .                 \tag{4}
$$
确实切分的非指数项合计 $O(vd/t_0)$。根的单块界仍成立，约定根尺度写作 $t_j=d$，不再用该下标表示原数列的值。

按**自顶向下**顺序处理。在每个已得父块内取下一层分组，反复剥去度低于 $a_j$ 的顶点及切开违反 (3) 的割，直到稳定，参数为
$$
          a_j=\epsilon t_j/(j+1)^3,\qquad
                    \lambda_j=\epsilon/(Z(j+1)^2).                   \tag{5}
$$
根本身已合格。父块的生成仍可用处理下一层以前的边。附加切割只将一个分组的顶点分成不交部分，故不增加 (4) 的副本数。更明确地，固定顶点及全部较粗块名后，每次切割该顶点只留在一侧。因此总剥离费用至多 $C\epsilon vd\sum (j+1)^{-2}$，按第 1 节总切割费用也至多 $C\epsilon |E(H)|\sum(j+1)^{-2}$。底层合计保有至少一半根边。

自底向上标出可用块。所有非空底块可用。第 $j$ 层的父块若其可用直接子块合计至少占它的 $\rho_j=\epsilon/(j+1)^2$ 比例的边，就也可用。根可用，否则每条底边沿祖先第一次遇到不可用块时都计在该层的可用子块内，总计至多 $|E(H)|\sum_j\rho_j$。这里每层各块边不交。

## 3　只在所有可用子块都小时重新调用

从根开始。当前可用块 $P$ 在第 $j\ge1$ 层，取
$$
                      k_P=8v_P/(\lambda_j a_j).
$$
若有一个可用直接子块至少有 $k_P$ 个顶点，只进入它。生成该子块后，第 1 节生成 $P$。若这样一直到底，用 1689 及 (4)、(5)，成本 $O(M ZY^2)$。这些层之间没有种子费用的常数累乘。

否则所有可用直接子块均小于 $k_P$。收集不交的已知集，记并为 $U$，直到其在 $P$ 内的体积至少为 $8v_P/\lambda_j$。此前 $|U|<k_P$，且与 $U$ 相接的边数至多为其体积，小于 $\rho_j |E(P)|/4$。最后一步用 $\lambda_j a_j\rho_j\ge 64$，由 $t_j/t_0\ge2^j$ 和 $C_0$ 足够大得到。总有一个可用子块删去 $U$ 后仍有一半以上的边。在其余图上递归调用定理 1，传入
$$
                         d'=a_{j-1}/4 .
$$
因子块原最小度至少 $a_{j-1}$，此下界足够。把返回的整个诱导子图的顶点加入 $U$。每次至少增加一个新顶点，最后一次加入仍小于 $k_P$。各次返回的顶点数 $v_i$ 因而满足 $\sum v_i\le2k_P$。各次选择只看图，可同时生成，再用第 1 节。

设 $u=t_{j-1}/t_0\ge2^{j-1}$。由停层方式，即使父块是根，$t_j/t_0\le 2^{21/10}u^{121/100}$。用 (4)、(5) 得
$$
     \sum_i\frac{v_i}{(d')^3}
        \le C_\epsilon M (j+1)^{15}\frac{Z t_j^2}{t_{j-1}^3}
        \le \frac{C'_\epsilon M}{C_0}(j+1)^{15}u^{-29/50}
        \le M/2.                                                       \tag{6}
$$
故各次调用的种子数之和可由同一归纳常数控制。沿调用链，每次 $d'/t_0\le(d/t_0)^{10/11}$，到基本情形只需 $O(Y)$ 次调用。每次沿可用块上升，用时至多 $O(\sum_j Y/\lambda_j)=O(ZY^4)$，底层 1689 用时也在此限内。得到 (1)。$\square$

<a id="english"></a>

## A single logarithm in the cubic seed bound, up to iterated logarithms

**Theorems.** Use the two-sided secant graphs and simultaneous two-neighbor generation of 1686. Given $n$ vertices and at least $nd$ edges with $d>0$, put $Z=\log_2(2n)$ and $Y=\log_2(2Z)$. Some nonempty induced subgraph $H$ on $v$ vertices with at least $vd/2$ edges admits (1). If every vertex fraction $x$ spans at most an $x^{1+1/Z}$ fraction of the edges, one can take the whole graph. Under the hypotheses of Theorem 2 of 1686 one obtains (2) for the entire graph, with $D_0=\log(2/\Delta)$, $Y_0=1+\log(2+D_0)$ and $\ell=1+\log\log(4m)$. Indeed substitute (1) at the bottom of that proof, where $n\le CT^3$, $d=c\Delta T/2$ and $T=(C_2/\Delta)^{1000}$. Its lower bound on the returned size is unchanged.

**Expansion.** Use (3) with volume equal to the sum of degrees, $b$ the smaller volume, $V$ the total and $\lambda\le 1/(4Z)$. If minimum degree is at least $a$ and $\lambda a\ge32$, known volume $8v_P/\lambda$ suffices on a piece of $v_P$ vertices. If known volume is smaller there are at least $8v_P$ crossing edges. If unknown volume is smaller there are at least 32 times as many crossing edges as unknown vertices. At least half the crossing edges therefore contribute to the update. While known volume is smaller, the negative logarithm of its fraction contracts by a factor at most $1-c\lambda$ per round, using $\lambda\log_2 V\le1$. Once unknown volume is smaller, the negative logarithm of its fraction increases by a factor at least $1+c\lambda$ until exhaustion. All positive volumes lie between one and $n^2$. This takes $O(Y/\lambda)$ rounds.

Split recursively along cuts violating (3). Charge $\lambda\log_2(V/b)$ to each edge end on the smaller side. The next volume seen by a surviving charged end is at most $b$. Thus the charges telescope to at most $2\lambda Z$ per end, including the last charge before deletion. The loss is at most $4\lambda Z$ times the original edge count. Interleaved degree peeling only decreases volumes and can be charged separately.

For the root use the maximizer from (2) of 1686 with the initial $Z,Y$ held fixed throughout recursion. It has minimum degree at least $D=|E(H)|/v\ge d/2$. To check (3) with $\lambda=c/Z$, let $x=b/(2Dv)\le1/2$ and let $z$ be the corresponding vertex fraction. Then $z\le 2x$. Unless at least $b/2$ edges cross, the induced edge bound implies $z\ge x/2$. For $x\le1/4$ the crossing count is at least $Dvz(1-z^{1/Z})\gtrsim b\log_2(1/x)/Z$, since $z\ge1/n$. For larger $x$ use the volume estimate after (3) of 1686.

**Hierarchy.** Put $M=v/d^3$. Choose a sufficiently small fixed $\epsilon$ and then a sufficiently large $C_0$. Set $t_0=C_0 Z$, $t_{j+1}=2t_0(t_j/t_0)^{11/10}$. If $d<2t_0$, use 1689 at the root, or all vertices for bounded $d$. This costs $O(M ZY^2)$ seeds. Otherwise use every $j\ge0$ for which $t_{j+1}\le d$, then append the root with scale $d$ at the next index. There are $O(Y)$ levels.

Pad both sides to $v$ and apply Theorem 1 of 1652 with both parameters equal to $v^{1/3}t_j/d$ at nonroot levels and truncation a large constant plus $10j$. These parameters are admissible by 1303. Refine by all coarser names. At most an eighth of the root edges are lost, as the nonexponential terms sum to $O(vd/t_0)$. The size of each piece and the total number of copies at level $j$ satisfy (4). At the root use $t_j=d$ in these bounds and (5).

Proceed downwards. In each group inside a parent, peel vertices of degree below $a_j$ and split along cuts violating (3) with parameters (5) until stable. The root already qualifies. Keep the parent before processing its children for later generation. These extra cuts do not increase the copy bound, since at a vertex with all coarser names fixed each cut retains it on just one side. Summed over levels, peeling costs at most $C\epsilon vd\sum(j+1)^{-2}$ and cutting at most $C\epsilon |E(H)|\sum(j+1)^{-2}$. At least half the root edges reach the bottom.

Call every nonempty bottom piece usable. A parent at level $j$ is usable if usable immediate children contain at least a fraction $\rho_j=\epsilon/(j+1)^2$ of its edges. The root is usable. Otherwise charge each surviving bottom edge where it first reaches an unusable ancestor, accounting for at most $|E(H)|\sum_j\rho_j$ such edges by edge disjointness within each level.

**Restart only at small children.** From a usable piece $P$ at level $j\ge1$, descend into any usable child with at least $k_P=8v_P/(\lambda_j a_j)$ vertices if one exists. Generating it suffices for $P$ by expansion. If this continues to the bottom, (4), (5) and 1689 cost $O(M ZY^2)$ seeds in total.

Otherwise gather disjoint returned sets into $U$ until its volume in $P$ reaches $8v_P/\lambda_j$. Before the last addition $|U|<k_P$ and the edges incident to it account for less than $\rho_j |E(P)|/4$, since $\lambda_j a_j\rho_j\ge64$ by the choice of $C_0$ and $t_j/t_0\ge2^j$. Some usable child retains at least half its edges outside $U$. Recurse there with $d'=a_{j-1}/4$, justified by its original minimum degree. Add all vertices of the returned graph. Each addition is nonempty and smaller than $k_P$, so the returned sizes sum to at most $2k_P$. The calls can run in parallel, followed by expansion.

For $u=t_{j-1}/t_0\ge2^{j-1}$ the stopping rule gives $t_j/t_0\le2^{21/10}u^{121/100}$ even for a root parent. Substitution into (4), (5) gives (6), so one inductive constant suffices. Each recursive step has $d'/t_0\le(d/t_0)^{10/11}$, giving depth $O(Y)$. One ascent costs $O(\sum_j Y/\lambda_j)=O(ZY^4)$ rounds, covering also 1689. This proves (1). $\square$
