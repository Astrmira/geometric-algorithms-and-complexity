# 1673　平面凸集弱网上界中的平方根对数

2026-12-26 UTC · 手册第 2 问 · [横距集中与短区间](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) · [多尺度方向配权](1672_angular_packing_for_rows_spread_over_many_horizontal_scales.md#main) · [English proof](#english)

<a id="main"></a>
**定理 1。** 每个有限支撑的平面概率都有大小
$$
                          O\big(R^{3/2}\sqrt{\log(2R)}\big)
$$
的弱 $1/R$-网，$R\ge2$，范围为全体凸集。第一种证明只需三角形抽样、方向配权和[笔记 1671](1671_rank_blocks_from_two_mass_distributions_with_a_floor.md#main) 的秩块估计。第二种证明用梯形的配权替代预先对三角形的抽样。两者均无需有序关联表的代数模型。下界见[笔记 1508](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main)，$R$ 的幂次仍未对齐。

## 1　短区间内的简化计数

用[笔记 1434 引理 2b](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) 的几何。带权记录包括起点和过它的直线。起点在长 $w$ 的横向区间 $I$ 内，分属 $s$ 个有序竖条，各分界避开起点。总权 $U$。把 $I$ 两端各延长 $100w$ 得 $I^+$。凸包在 $I^+$ 上包含一条基线，从起点在包内且直线在 $I^+$ 上支配基线的记录中取权至少 $q$，每条记录不超过原权，每个竖条不超过 $q/(4D_0)$，$D_0=7000^2$。则 $O(sU/q)$ 点足以刺穿所有这些包。

为完整起见，在记录参数的二进方格树上给出直接证明。暂取任意有限树，阈值 $v=q/D_0$。自下而上累计还未计费的叶权，达到 $v/2$ 时标记该点并把这部分从向上传递的权中扣除。再标记有至少两个子树含标记的节点。后加标记数不超过原标记数，因它们是通往原标记的树的分叉。每个标记处放全部竖条分界。任一子树内取权至少 $v$，每条带至多 $v/4$ 时，必有唯一最高标记，且其子树外的权小于 $v/2$。于是它的子树含两个不同竖条上的所取记录。

取 $I$ 中点 $c$ 及凸包上界在该处超出基线的高度 $H$。凹性给出 $I$ 内的上界高度在 $[0.99H,H/0.99]$ 内，所取直线 $L$ 的斜率与基线斜率之差至多 $H/(99w)$。若 $H=0$，所取直线即基线，在每条权重达到 $q$ 的直线中点位置放一点即可。否则在 $(L(c),wL')$ 平面用边长 $H/2000<a\le H/1000$ 的二进方格。所取记录落在边长 $3H$ 的方块内，至多占 $D_0$ 格，有一格内取权至少 $v$。

在该格的一个标记后代（可为自身）有竖条分界 $z$ 分开两条所取记录。任选此标记格内一条直线 $L$，记格长 $a'\le a$。放置的两个点高度为 $L(z)\pm3a'$。格内直线在 $I$ 内相差至多 $2a'$，故低点不高于两起点的弦。它若在基线以下，高点就在基线与上界之间，因 $6a'<0.99H$。在最细端把不同参数分开即停，叶上用精确直线。在最粗端保留最终稳定分区的最细一级，使用的边长只会减小。总成本如称。

## 2　把竖条宽度和占用档一起选

按[笔记 1434](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) 先考虑一般位置的 $n$ 个等权标号，横坐标互异，$k=\lceil n/R\rceil$。允许先等量复制使 $k$ 任意大再微扰。记
$$
              T=\lceil\log_2(2R)\rceil,\qquad u_*=\sqrt{R/T}.
$$
取大常数 $P$，分成 $P$ 个均衡竖带。若某带有至少 $k/100$ 个所取标号，递归。否则按横坐标取中间一半，某带含其中至少 $k/(3P)$ 个，两侧带外各有一个所取点。连线给出贯穿本带的基线。把带归一化至 $[0,1]$，考虑上下、左右反射后，有至少 $\beta k$ 个所取点在基线上方且 $0<x\le1/2$，$\beta=1/(12P)$。

在左半带以 $\lceil\beta k/4\rceil$ 为阈值，用笔记 1434 引理 5 的横距集中，成本 $O_\beta(R^{5/4})$。未中包可保留至少 $\beta k/2$ 个所取点，分布在至多 $A T$ 个二进横距档，$A$ 只依赖 $\beta$。按每档实际保留数分组
$$
         k/(2B)<m_{\rm bin}\le k/B,\qquad B=1,2,4,\ldots .
$$
删去 $B>C_0 T$ 的各组至多损失 $AT\cdot k/(C_0T)$，取 $C_0>4A/\beta$。因 $\sum_B B^{-1/4}<\infty$，必有一组贡献至少 $2t$ 个点，其中
$$
          t=\lfloor c k B^{-1/4}\rfloor,\qquad D=n/t\lesssim R B^{1/4}
$$
且 $c>0$ 是足够小的固定常数。该组至多用 $2B$ 档。对本包保留该组 $S_Q$，对所有可能的 $B$ 分别付费。

本组另把每带分为 $s_B=\lceil M B^5\rceil$ 个均衡竖条。若有一条含 $k/(C B^2)$ 或更多所取标号就递归。其余按下节处理，$C$ 在 $M$ 之前选择。无须让所有细分交叠后再递归。

## 3　第一种证明

预先用有界 VC 维的强网刺穿含至少 $k/(128u_*)$ 个标号的所有闭三角形。成本 $O(Ru_* T)$。对每个 $B$ 及相应带和反射，取所有测试 $(Q,T_i)$，$T_i$ 遍历 $S_Q$ 的 $t$ 元子集。用[笔记 1672](1672_angular_packing_for_rows_spread_over_many_horizontal_scales.md#main) 的方向区间，$\xi=1/8$。取 $r=B^{32}$，对有界的初始 $B$ 改用 $r=1$。确实每档至多 $k/B$，对充分大 $B$ 它不超过 $t/(C_\xi\log(2r))$。

记录 $(p,a)$ 表示过点 $p$ 的斜率为 $a$ 的直线。若 $p\in T_i$ 且 $a\in C_{ip}$，该记录服务此测试。只留每种服务方式的一个代表。最小化非负总记录权，要求每个测试得到至少 $t$。有限线性规划对偶的目标为 $tW$，约束恰为方向覆盖约束。用笔记 1672 (1)，$u=u_*t/k$，对所有 $B\le C_0T$ 一致趋于无穷。因而存在总权 $tW$ 的记录，满足
$$
      W\lesssim R^{3/2}\sqrt T\, B^{3/4} B^{-24} + R B^{17/4}.        \tag{1}
$$
初始各组的常数已吸收。每个包在每起点把兼容权上截到一后仍有至少 $t$。若不到 $t$ 个点达到一，可测试其余点中的任意 $t$ 个。

每档 $[X,2X)$ 等分为 $2^{18}$ 个短区间，端点唯一归属。每条记录只按起点计入一次。某一短区间至少收到 $q=t/(2^{20}B)$ 权，甚至总权只有 $t/2$ 时也够。选 $C$ 大到 $k/(CB^2)\le q/(4D_0)$。每条兼容直线在 $I^+$ 上支配基线，因为横向移动至多 $101X/2^{18}<x_p/1000$。用第一节，成本至多 $O(s_B B W)$。对二次幂 $B\le C_0T$ 求和，由 (1) 得
$$
 O(R^{3/2}\sqrt T+R\,T^{11})=O(R^{3/2}\sqrt T).
$$

## 4　第二种证明与递归

可撤去三角形网。对同一批测试采用[笔记 1663](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#main) 的概率与配权，改用约束
$$
     \sum_{e\ {\rm 服务}\ i}a_e+b\,g_i(\mu)\ge t,
        \qquad \text{最小化 }\sum_e a_e+T b ,
$$
其中 $g_i$ 是本测试的竖段梯形之最大质量。若对某个概率成本至多 $tW_0$，以 $T/(2W_0)$ 为阈值的四边形网代价为 $O(W_0)$，因 $\log(2W_0)=O(T)$。其余测试仍得 $t/2$ 的方向权。否则对每个概率有总权 $W_0$ 的方向可行解 $\nu$ 且 $\nu\cdot g\le T$。投影不动点使平移分布由同一组权生成。删去 $g_i>2T/W_0$ 的行后至少留下 $W_0/2$，梯形负载至多 $2Tt$。这与笔记 1672 (2) 矛盾，只需取
$$
     W_0=C_1\big(R^{3/2}\sqrt T\,B^{3/8-12}
                      +R B^{1/4}(T+B^4)\big)
$$
且 $C_1$ 充分大。乘 $s_B B$ 后仍可求和，得到同一上界。

考虑取整后的递归，对于 $R^{3/2}\sqrt T$，相对系数之和至多
$$
        {200^{3/2}\over\sqrt P}+
        {(2C)^{3/2}\over\sqrt{PM}}\sum_{B=1,2,4,\ldots}B^{-1/2}.
$$
前一项来自 $P$ 次参数 $200R/P$ 的调用，后者来自各 $P s_B$ 次参数 $2CB^2R/(P s_B)$ 的调用。先取 $P$，再按上述顺序取常数，最后取 $M$，使两项都小于四分之一并使参数至少减半。在有界范围用初等二次界。对有限多个原凸包的任一空交，充分小微扰都保持空交，故刺点可换回原包的共同点。概率以总变差小于 $1/(2R)$ 的有理数逼近，在 $2R$ 用等权结论即得。$\square$

<a id="english"></a>

# A square root of a logarithm in the planar weak net bound

**Theorem 1.** Every finitely supported planar probability has a weak $1/R$-net for all convex sets of size
$$
                        O\big(R^{3/2}\sqrt{\log(2R)}\big),
                        \qquad R\ge2.
$$
The first proof uses a triangle net and the rank estimate of [Note 1671](1671_rank_blocks_from_two_mass_distributions_with_a_floor.md#english). The second uses weighted trapezoids in place of the triangle net. Neither needs the algebraic model of ordered tables. The powers of $R$ still differ from the [lower bound](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#english).

## 1. A short interval

Use the geometry of [Note 1434, Lemma 2b](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english). A weighted record consists of a start and a line through it. The starts lie over an interval $I$ of length $w$ with $s$ ordered strips whose boundaries avoid starts. Let $U$ be the total weight. Extend $I$ by $100w$ at each end to form $I^+$. A hull contains a baseline on $I^+$ and selects weight at least $q$ from records with starts in the hull and lines dominating the baseline there. Require each selected weight to be at most its original weight and each strip to supply at most $q/(4D_0)$ with $D_0=7000^2$. All such hulls can be pierced with $O(sU/q)$ points.

Here is a direct tree count. On a finite tree use threshold $v=q/D_0$. Accumulate residual leaf weight from below, marking a node whenever its residual reaches $v/2$ and then passing zero upward. Also mark every node with at least two child subtrees containing marks. There are at most as many additional marks as original ones by branching. Put all strip cuts at every mark. A subtree with selected weight at least $v$ and cap $v/4$ per strip contains a unique highest mark. The weight in the subtree outside this mark's subtree is below $v/2$. Hence two selected records in different strips occur under that mark.

Write $c$ for the midpoint of $I$ and $H$ for the hull's upper height above the baseline there. By concavity the corresponding heights in $I$ lie in $[0.99H,H/0.99]$. The slope of a selected line differs from the base slope by at most $H/(99w)$. If $H=0$, put a point over $c$ on each line of weight at least $q$. For $H>0$ use dyadic squares of side $H/2000<a\le H/1000$ in the plane of $(L(c),wL')$. The selected records fit in a square of side $3H$ and occupy at most $D_0$ cells. Some cell carries at least $v$.

At a marked descendant of this cell, possibly itself, a cut $z$ separates two selected records. For any line $L$ in that marked cell of side $a'\le a$, place the two points of heights $L(z)\pm3a'$. All its lines differ by at most $2a'$ in $I$, so the lower point is below the chord of the two starts. If below the baseline, the higher works since $6a'<0.99H$. Stop at the fine end when distinct parameters separate and use the exact line at a leaf. At the coarse end retain the finest level of the eventual stable partition, which can only reduce the side length used. This proves the count.

## 2. Matching the strip threshold to bin occupancy

As in [Note 1434](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) consider $n$ equal labels in general position with distinct abscissae and $k=\lceil n/R\rceil$. Uniform replication before perturbation allows arbitrarily large $k$. Write
$$
              T=\lceil\log_2(2R)\rceil,\qquad u_*=\sqrt{R/T}.
$$
Divide into a large constant $P$ of balanced slabs. Recurse if one contains at least $k/100$ selected labels. Otherwise one slab contains at least $k/(3P)$ of the middle half of the selection in horizontal order. There are selected points outside the slab on both sides. Their line supplies a baseline. Normalize the slab to $[0,1]$. Allowing both reflections, at least $\beta k$ selected points are strictly above it at $0<x\le1/2$, $\beta=1/(12P)$.

On the left half apply horizontal concentration from Note 1434, Lemma 5, with threshold $\lceil\beta k/4\rceil$ at cost $O_\beta(R^{5/4})$. A missed hull keeps at least $\beta k/2$ selected labels in at most $AT$ dyadic abscissa bins for constant $A$. Group the bins by retained count,
$$
         k/(2B)<m_{\rm bin}\le k/B,\qquad B=1,2,4,\ldots .
$$
Dropping groups with $B>C_0 T$ loses at most $AT\cdot k/(C_0T)$ labels, so take $C_0>4A/\beta$. Since $\sum_B B^{-1/4}<\infty$, some group contributes at least $2t$ labels, where
$$
          t=\lfloor c k B^{-1/4}\rfloor,\qquad D=n/t\lesssim R B^{1/4}
$$
for a fixed sufficiently small $c>0$. This group occupies at most $2B$ bins. Keep this list $S_Q$ for the hull and pay separately for each possible $B$.

For this group divide each slab into $s_B=\lceil M B^5\rceil$ balanced strips. Recurse if one strip contains at least $k/(C B^2)$ selected labels. Otherwise use the following argument. Choose $C$ before $M$. There is no need to take the common refinement for the recursive calls.

## 3. First proof

First pierce all closed triangles with at least $k/(128u_*)$ labels by a bounded VC dimension strong net of cost $O(Ru_* T)$. For each $B$, slab and reflection take all tests $(Q,T_i)$ with $T_i$ a $t$-element subset of $S_Q$. Use the intervals of [Note 1672](1672_angular_packing_for_rows_spread_over_many_horizontal_scales.md#english) and $\xi=1/8$. Take $r=B^{32}$ except that $r=1$ for a bounded initial range. Indeed the cap $k/B$ is at most $t/(C_\xi\log(2r))$ for all sufficiently large $B$.

A record $(p,a)$ is the line of slope $a$ through $p$. It serves the test if $p\in T_i$ and $a\in C_{ip}$. Keep one representative per service pattern and minimize the total nonnegative record weight subject to each test receiving at least $t$. The finite linear program has dual objective $tW$ with precisely the angular loads as constraints. In Note 1672 (1) take $u=u_*t/k$, tending to infinity uniformly over $B\le C_0T$. We obtain total weight $tW$ with
$$
      W\lesssim R^{3/2}\sqrt T\, B^{3/4} B^{-24} + R B^{17/4}.        \tag{1}
$$
The initial groups are absorbed in the constant. Capping compatible weight at one per start leaves at least $t$ on each hull. If fewer than $t$ labels reach one, test any $t$ of the others.

Divide each bin $[X,2X)$ into $2^{18}$ equal short intervals with unique assignments. Use each record once at its start. Some short interval receives at least $q=t/(2^{20}B)$ even if only $t/2$ weight was available. Choose $C$ large enough that $k/(CB^2)\le q/(4D_0)$. Every compatible line dominates the baseline on $I^+$ by the horizontal distance bound $101X/2^{18}<x_p/1000$. Section 1 costs $O(s_B B W)$. Summing (1) over dyadic $B\le C_0T$ with this factor costs
$$
              O(R^{3/2}\sqrt T+R\,T^{11})=O(R^{3/2}\sqrt T).
$$

## 4. Second proof and recurrence

Omit the triangle net. For the same tests use [Note 1663](1663_one_distribution_controlling_angular_overlap_and_all_inscribed_quadrilaterals.md#english) with the modified constraints and cost
$$
     \sum_{e\ {\rm serving}\ i}a_e+b\,g_i(\mu)\ge t,
        \qquad \text{minimize }\sum_e a_e+T b ,
$$
where $g_i$ is the maximum probability of a prescribed trapezoid of the test. For a program of cost at most $tW_0$, a quadrilateral net of threshold $T/(2W_0)$ costs $O(W_0)$ since $\log(2W_0)=O(T)$. Each remaining test receives at least $t/2$ in records. Otherwise every probability admits angular feasible weights $\nu$ of sum $W_0$ with $\nu\cdot g\le T$. The projection fixed point gives the shift distribution generated by the weights themselves. Dropping rows with $g_i>2T/W_0$ retains at least $W_0/2$ and bounds trapezoid loads by $2Tt$. This contradicts Note 1672 (2) upon taking
$$
     W_0=C_1\big(R^{3/2}\sqrt T\,B^{3/8-12}
                      +R B^{1/4}(T+B^4)\big)
$$
with $C_1$ sufficiently large. Again the cost is summable after multiplication by $s_B B$.

Including rounding, the recursive coefficient for $R^{3/2}\sqrt T$ is at most
$$
        {200^{3/2}\over\sqrt P}+
        {(2C)^{3/2}\over\sqrt{PM}}\sum_{B=1,2,4,\ldots}B^{-1/2}.
$$
There are $P$ calls at $200R/P$ and, for each $B$, $P s_B$ at $2CB^2R/(P s_B)$. Choose $P$ first, then the constants above and finally $M$, making both terms below a quarter and at least halving the parameters. Use the elementary quadratic bound on the bounded initial range. Each empty intersection among the finite original hulls remains empty for sufficiently small perturbations, so piercing points can be replaced by common points of the corresponding original hulls. Approximate finite probabilities by rationals within total variation $1/(2R)$ and apply the equal-weight result at $2R$. $\square$
