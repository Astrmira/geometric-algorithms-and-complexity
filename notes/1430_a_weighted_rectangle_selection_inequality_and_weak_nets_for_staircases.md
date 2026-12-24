# 1430　加权矩形选择不等式与任意拐角阶梯区域的线性对数弱网

2026-12-24 UTC · 手册第 2 问 · [轴平行矩形第二选择引理](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md#main) · [矩形取整](../paper/geometric-transversals/chapters/06-rectangles.tex) · [English proof](#english)

<a id="main"></a>

## 1　允许分数边和重复位置

给两份有限平面点表，概率权为 $\mu_p,\nu_z$。每对的边权满足 $0\le w_{pz}\le\mu_p\nu_z$，总和为 $\alpha>0$。记 $[p,z]_\Box$ 为以两点为对角的闭矩形，可以退化。

**引理。** 某一点 $u$ 满足
$$
             \sum_{p,z:\,u\in[p,z]_\Box} w_{pz}
                       \ \ge\ {2^{-23}\alpha^2\over\log_2(8/\alpha)}. \tag{1}
$$

取整数 $N$，分别作 $\lfloor N\mu_p\rfloor$ 和 $\lfloor N\nu_z\rfloor$ 个副本，添孤点至 $2N$ 个标号。每对位置之间任选 $\lfloor N^2w_{pz}\rfloor$ 条不同的二部边，不足就取全部。总边数 $m_N=(\alpha+o(1))N^2$。副本重合时用 1429 的严格次序保留扰动，刺点可回到原闭矩形。用 $n=2N$ 代入 1429 的常数 $2^{-21}$，除以 $N^2$ 取极限。每对实际入选比例从未超过 $w_{pz}$，故直接得到 (1)。

<a id="stairs"></a>

## 2　共同拐角的矩形并

称 $S$ 是以 $z$ 为拐角的阶梯区域，若 $p\in S$ 总有 $[p,z]_\Box\subseteq S$。四个象限可以同时使用，可以有任意多级。不限制 $z$ 的位置。

**定理。** 对任一有限平面概率分布，所有质量至少 $1/R$ 的上述区域共用一个大小 $O(R\log(2R))$ 的弱网。这个阶在最坏情形下最优。

令 $\alpha=1/(2R)$。相同输入迹可以对应不同的拐角。为保留对迹外刺点的控制，我们按拐角所在的网格单元离散化。将每轴切成输入坐标单点及相邻开区间，包含两条无界尾。每个开区间取一点作为拐角代表。解出代表模型的刺点后，用该坐标所在开区间的所有有限端点分别代替它，单点坐标保持不变，两轴取所有组合。若代表矩形 $[p,z]_\Box$ 内有这个刺点，每轴都能选到一个在 $p$ 的相应坐标与**实际**拐角坐标之间的端点，因为 $p$ 坐标本身在分割表中。若刺点正好是输入坐标，则相对次序不变。故代价至多乘四。

现在拐角表有限，候选刺点也只需各矩形端点在两轴的笛卡尔积。对每个拐角 $z$，任取 $0\le s_p\le\mu_p$，$\sum s_p=\alpha$，组成一项测试。目标是找一份共同的刺点概率 $\lambda$，使
$$
           \sum_p s_p\,\lambda([p,z]_\Box)
                  \ge {2^{-23}\alpha^2\over\log_2(8/\alpha)}         \tag{2}
$$
对全部测试成立。只需考虑选权多面体的有限个顶点。给测试任意概率分布，其拐角边缘为 $\nu$。取 $w_{pz}$ 为测试中 $s_p$ 乘拐角为 $z$ 的指示函数的期望。则 $w_{pz}\le\mu_p\nu_z$，总量为 $\alpha$。由 (1) 存在一点使平均支付达到 (2)，有限极小极大即得 $\lambda$。

于是对每个 $z$，使
$$
                \lambda([p,z]_\Box)< {2^{-23}\alpha\over\log_2(8/\alpha)}
$$
的 $p$ 总质量小于 $\alpha$，否则可组成违反 (2) 的测试。由专著第 6 章的 $\tau\le74\tau^*$，所有其余矩形共用 $O(R\log(2R))$ 个刺点。还原拐角即得上界。若只调用 [Aronov、Ezra 与 Sharir 的矩形强网定理](https://www.cs.cmu.edu/~odonnell/hits09/aronov-ezra-sharir-small-nets-for-boxes.pdf)，同一证明给出额外乘 $O(\log\log(4R))$ 的界。

<a id="sharp"></a>

## 3　只用左下一个象限的下界

在单位正方形中取均匀概率。令 $a>0$ 很小，以 $z$ 均匀遍历 $[1/2,1]^2$，取区域
$$
       S_z=\{z-(u,v):0\le u,v\le1/2,\ uv\le a\}.
$$
它满足上面的拐角条件，面积为 $a(1+\ln(1/(4a)))$。若只用这一整体，面积平均只能给线性下界。为得到对数，允许删去所有已被给定刺点命中的小矩形。

具体地取 $h=\lfloor\log_2(1/a)\rfloor-2$，对 $j=1,\ldots,h$ 使用宽 $2^{-j}$、高 $a2^j$ 的左下矩形。每个面积为 $a$，给定一点落入它的概率至多 $4a$。若刺点少于 $1/(16a)$，期望被击中的矩形数至多 $h/4$。某个 $z$ 处至少 $h/2$ 个矩形未中。只取这些矩形之并。取每个矩形水平方向上距 $z$ 最远的一半作为见证，它们内部互不相交，每份面积 $a/2$。

改用单位方形中足够细的等权小正方形中心网格，每个见证内部的质量均至少 $a/4$，对所有平移同时成立。例如取网格间隔小于最短边的十分之一即可。故未中并集质量至少 $ha/8$。取 $a=32/(R\log_2 R)$，充分大的 $R$ 有 $ha/8\ge1/R$。这给出 $\Omega(R\log R)$。证明只用有限矩形并，允许刺点放在任意位置。

<a id="english"></a>

## English proof

Let two finite point lists have probability weights $\mu_p,\nu_z$, with edge weights $0\le w_{pz}\le\mu_p\nu_z$ summing to $\alpha>0$. Write $[p,z]_\Box$ for the closed axis-parallel rectangle on the pair. Some point meets weight at least
$$
                           {2^{-23}\alpha^2\over\log_2(8/\alpha)} .
$$
Indeed replicate each endpoint with the floor of $N$ times its probability and pad with isolated labels to $2N$. For each pair take the floor of $N^2w_{pz}$ distinct edges or all available edges if fewer. Their number is $(\alpha+o(1))N^2$. Apply Note 1429 with its constant $2^{-21}$ and divide by $N^2$. The closed-box version permits coincident copies.

A staircase with corner $z$ contains $[p,z]_\Box$ for each of its points $p$. All four quadrants are allowed. We claim that the worst weak $1/R$-net size for these sets is $\Theta(R\log(2R))$.

For the upper bound first restrict the corners to a finite list. For each corner and each choice of subweights $0\le s_p\le\mu_p$ of total $\alpha=1/(2R)$ use the payoff $\sum_p s_p{\bf1}_{u\in[p,z]_\Box}$ at a candidate point $u$. It suffices to take the vertices of the subweight polytope and the grid of rectangle endpoints. Against any probability on these tests, take $w_{pz}$ to be the expected subweight at $p$ times the indicator of corner $z$ inside the expectation. These weights satisfy the preceding conditions with $\nu$ the corner marginal. Finite minimax therefore gives a probability $\lambda$ on candidates guaranteeing expected payoff at least $2^{-23}\alpha^2/\log_2(8/\alpha)$ for every test.

For each corner, sites with rectangle mass under $\lambda$ below $2^{-23}\alpha/\log_2(8/\alpha)$ have original mass less than $\alpha$. Otherwise their subweights would violate the guarantee. The linear weak rectangle net in Chapter 6 pierces all remaining rectangles with $O(R\log(2R))$ points. For arbitrary corners, on each axis keep the input coordinates and a single representative in each complementary interval. Replace each piercing coordinate off the input list by the finite endpoints of its complementary interval in all combinations, at cost at most four. A representative rectangle containing the old point then yields a true rectangle containing at least one replacement, since the opposite corner is an input site. The standard strong rectangle net alone gives a variant with an extra $O(\log\log(4R))$.

For the lower bound choose $a=32/(R\log_2 R)$ for large $R$, $h=\lfloor\log_2(1/a)\rfloor-2$, and a uniform corner in $[1/2,1]^2$. Use southwest rectangles with widths $2^{-j}$ and heights $a2^j$ for $1\le j\le h$. Each given point hits each translated rectangle with probability at most $4a$. With fewer than $1/(16a)$ points there is a corner where at least half the rectangles are missed. Their union is still a staircase. The outer horizontal halves have pairwise disjoint interiors and area $a/2$ each. An equally weighted grid of cell centers in the unit square with mesh below one tenth of their shortest side gives mass at least $a/4$ to each interior uniformly over translations. Thus the missed union has mass at least $ha/8\ge1/R$.
