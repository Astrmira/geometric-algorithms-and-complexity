# 797　有限截段为什么要用整块闭层，外链交接的有理数核对

2026-12-19 · [English checks](#english) · [回弦证明](793_return_to_the_preceding_chord_on_the_same_outer_wall.md#back) · [查找范围](794_one_anchored_corner_and_a_short_rank_search_for_every_incoming_graph.md#read) · [交接次序](795_merge_the_new_rows_before_extending_the_old_prefix_on_a_path.md#recursion) · [整路径定理](796_sharp_three_dimensional_cuttings_for_all_straight_through_paths.md#main)

<a id="main"></a>

## 1　一条会在退回中途截停的实际截段

在同一面外墙上，以 $0,1,2,3,4$ 为折点，屋面高度依次为 $0,9,15,18,18$。取
$$
 s_r=0,\qquad d_0=1,\qquad v=2,\qquad w=4,\qquad
 g(x)=\frac{19+5x}{2}.
$$
$g$ 与 $[2,4]_U$ 交于 $c=5/2$，在 $\theta=17/5$ 穿出屋面。前弦 $[1,2]_U$ 的交点为 $c'=13/7$。现在只让实际截段存在于 $[9/4,37/10]$。穿出与 $c$ 都仍实际存在，$c'$ 已不在截段上。

左端高度为 $121/8$，低于新行弦的 $123/8$，高于整块弦 $[0,4]_U$ 的 $81/8$。右端在屋面以上。仅查新行层，两个截段端点都不在其中。查整块闭层，则左端作为实际原边被检出。这个例子只针对墙上截段的推理。

<a id="check"></a>

## 2　有限复算

在仓库根目录运行 [复算程序](../experiments/verify_return_chord_and_path_merges.py)。只用 Python 标准库。

* 对三套折点、两套严格递减的斜率，在多组首端、新行起止及直线下枚举 119,760 条有限截段。共有 1,820 组直线需要回到前弦，另有 10,880 组在首端为负。34,554 次未遇原边截停。7,280 次若只查新行层会漏掉退行截停。每次须到的接点都存在或有端点落在整块闭层。
* 外链长度一至五，每项取零增量、零费，或增量在 $\{1,3\}$、费用在 $\{0,1,2\}$。穷举 $7+7^2+\cdots+7^5=19{,}607$ 条，再加入 72 条固定种子生成的外链。按半开区间读写每张图，核对每个输入只消费一次，最终恰余各单项整图。共 386,864 次图交接，98,105 个轻段二叉节点，38,209 个轻段和 27,170 个重段。并检验逐档重数及右端反向秩的范围。
* 在后 72 条上另外构造不等距、左右端独立取距的屋面，各行斜率依序下降。按四个真角中所有三点组合的重心坐标取上壳，在小格重心逐次比较交接前后的两张图。共 61,786 次有理高度比较，其中 40,922 次严格下降。每次还检验在 $f$ 裁过后的行列单位无重复、无遗漏。

程序的每个单项 $P_i$ 用一个抽象宽度单位，不展开离链子树。测试没有构造完整的空间抽样，也不替代 792–796 的总期望、所有投影点的单调性和闭覆盖证明。

<a id="english"></a>

## English checks

### 1. A finite trace that ends during the return

On a single wall take knots $0,1,2,3,4$ and heights $0,9,15,18,18$ in order. Set
$$
 s_r=0,\qquad d_0=1,\qquad v=2,\qquad w=4,\qquad
 g(x)=\frac{19+5x}{2}.
$$
The intersection with $[2,4]_U$ is $c=5/2$ and the exit through the roof is $\theta=17/5$. The preceding chord $[1,2]_U$ meets the line at $c'=13/7$. Restrict the actual trace to $[9/4,37/10]$. Both $c$ and the exit are still present, but $c'$ is absent.

The left endpoint height is $121/8$, below the fresh chord height $123/8$ and above the whole chord height $81/8$ on $[0,4]_U$. The right endpoint is above the roof. The fresh layer contains neither trace endpoint. The whole closed layer detects the left endpoint on an original edge. This example concerns the inference about a wall trace alone.

### 2. Finite checks

Run the [checker](../experiments/verify_return_chord_and_path_merges.py) from the repository root using the Python standard library.

* With three knot sequences, two strictly decreasing slope sequences and several choices of initial knot, fresh range and line, test 119,760 finite traces. There are 1,820 line cases requiring the preceding chord and 10,880 with negative initial sign. In 34,554 trials no original edge intervenes. Testing only the fresh layer misses 7,280 truncations on the return. Every required contact exists or an endpoint is in the whole closed layer.
* For chain lengths one through five, each item has zero increment and zero cost, or an increment in $\{1,3\}$ and a cost in $\{0,1,2\}$. Exhaust the $7+7^2+\cdots+7^5=19{,}607$ chains and add 72 chains from a fixed seed. Track each graph on half-open intervals, consume inputs once and check that the only remaining graphs are the completed individual items. There are 386,864 graph transfers, 98,105 binary nodes in light parts, 38,209 light parts and 27,170 heavy parts. The checks include multiplicity per bin and the rank range of the backward search.
* For the last 72 chains additionally construct roofs with independent nonuniform spacings on the two sides and decreasing slopes across rows. Compute the upper hull by barycentric coordinates for all triples of true corners. At each cell centroid compare incoming and resulting graphs. Of 61,786 rational comparisons, 40,922 are strict decreases. Check also that the row and column units after clipping at $f$ have neither repetitions nor omissions in each transfer.

The checker represents each $P_i$ by one abstract unit of width without expanding its off-chain subtree. It does not build a complete spatial sample. The expectation, monotonicity at all projection points and closed coverage rely on the proofs in 792–796.
