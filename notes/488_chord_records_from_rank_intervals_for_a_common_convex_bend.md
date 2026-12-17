# 488　用秩区间的弦，同时处理任意疏密的共线子集

2026-12-18 · [English proof](#english) · [稀疏数位直线](482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#main) · [等差列模型](294_optimal_grid_growth_and_bits_for_four_indices.md#models) · [手册第 47 章](https://arxiv.org/pdf/1702.03676)

<a id="main"></a>

## 1　一个适用于所有输入直线的共同变形

有 $n$ 个平面标号 $(x_u,y_u)$，允许重合。在含有全部横坐标的区间上给定一个实值凸函数 $\phi$，令
$$
                     F(x,y)=(x,y+\phi(x)).
$$
给整数 $1\le k\le n$，写 $R=n/k,\ L=\log(2R)$。对每一份 $k$ 元共线标号子集 $S$，把 $\operatorname{conv} F(S)$ 作为查询。也可只取其中部分查询。

**定理 1。** 存在至多
$$
                            \boxed{O(RL^3)}                        \tag{1}
$$
个点同时刺中全部查询。凹函数同样成立。输入的方向数、每行的间距比和函数的光滑性都不受限制。

这里的查询只取原来共线的子集。结论也覆盖每条富直线的全部半数子集取凸包的办法，前提是每个所取子集都至少有 $k$ 项。特别是 [482](482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#main) 的全部数位直线做这样的共同弯曲后，不能将其超过任何固定次多对数的关联增益原样转成弱网下界。

<a id="rank"></a>

## 2　秩区间与共同细分

将 $n$ 个标号按一个实值坐标排序，并列任意，按项数平衡二分，至深度 $\lceil\log_2(128R)\rceil$ 或单项即停。每个标号的路径有 $O(L)$ 个节点。给定坐标值的一个闭区间，其内所有标号在此顺序中连续。取完全在该段内的极大节点，至多 $O(L)$ 个，只可能漏掉两个被截断的叶子。若 $k\ge128$，两叶共至多 $2\lceil k/128\rceil\le k/32$ 项。深度常数 $128$ 可按需加大。

同时给定固定 $b$ 份这样的树，若在所关心的子集上每个坐标均为某一实参数的严格单调函数，则同一参数区间的各份分解在子集上有 $O_b(L)$ 段共同细分。对每份树去掉两片可能的边界残余，其余节点沿参数顺序成段，逆序亦可，只须合并各份分割点。参数相等的标号在不同树中的次序可能不同，具体处理见 §4。

<a id="proof"></a>

## 3　同一节点上的记录重新共线

若 $k<128$，取全部像点即可。预先对像点表作门槛 $k/2$ 的闭线段强网，费用 $O(RL)$。这里及下文用有界 VC 维的强网定理，允许重数。线段及固定个数闭半平面之交都有有界 VC 维。竖直输入线因此已处理。

在横坐标树中，对每个节点取最小和最大横坐标 $A,B$。记 $\ell_{AB}$ 为连结 $(A,\phi(A))$、$(B,\phi(B))$ 的仿射函数，$A=B$ 时用常数。对节点内每项 $u$ 加入一份记录点
$$
                            (x_u,y_u+\ell_{AB}(x_u)).
$$
总共 $O(nL)$ 份。对这份带重数的点表在门槛 $c k/L$ 作线段强网，$c>0$ 取足够小的绝对常数。费用为 $O(RL^3)$。

给定非竖直输入线 $y=g(x)$ 上的查询 $S$，设其最小和最大横坐标为 $a,b$。在 $[a,b]$ 的分解中，有一个节点含至少 $c k/L$ 个指定标号，$a\le A\le B\le b$。对这些标号，
$$
        g(x_u)+\phi(x_u)\le g(x_u)+\ell_{AB}(x_u)
                         \le g(x_u)+\ell_{ab}(x_u).
$$
第一式由凸性，第二式只需在 $A,B$ 检查。上下两端均在查询内，故记录点都在查询内，且它们在同一直线 $y=g(x)+\ell_{AB}(x)$ 上。其最小包含线段在查询内，已被击中。$a=b$ 时直接处理重合点。凹函数反射即可。$\square$

<a id="ties"></a>

## 4　多份排序有平局时

后续在同一直线参数上取多份实仿射坐标，斜率非零。若原输入有重合，先把同一输入位置的所有副本连续放置，在每棵树内都按相同次序排列。反向读一棵树会翻转一批副本，因此对每个反向坐标可以提前再准备一棵按负坐标正向排序的树。沿指定行统一按参数递增读所选树，就能使所有副本顺序一致。只增加常数倍记录。这样 §2 的共同细分仍成立。

<a id="english"></a>

## English proof

For $n$ planar labels, allowing repetitions, let $F(x,y)=(x,y+\phi(x))$ for a common real convex or concave function on an interval containing the abscissae. Put $R=n/k$ and $L=\log(2R)$. The convex hulls of the images of all collinear $k$-subsets have a transversal of size $O(RL^3)$. Input spacings may be arbitrary. Only sets collinear before applying $F$ are used here.

Sort by a real coordinate and split by rank into balanced halves to depth $\lceil\log_2(128R)\rceil$, stopping at singletons. Each coordinate interval is covered by $O(L)$ maximal complete nodes and at most two partial leaves. When $k\ge128$ the partial leaves together lose at most $2\lceil k/128\rceil\le k/32$ labels. The constant $128$ can be increased. For a fixed number of coordinates strictly monotone in a common parameter on a subset, the complete pieces for a parameter interval induce just $O(L)$ common runs on that subset after dropping all partial leaves. Merge their division points in parameter order. For repetitions, prepare both signs of each coordinate and always order ties by label index. Reading only increasing coordinates for the particular row then keeps all identical copies in the same order.

For $k<128$ take all images. Otherwise first use a strong net on the images for segments containing $k/2$ labels, at cost $O(RL)$, covering vertical lines. Here and below the bounded VC dimension theorem applies with multiplicities to segments and intersections of constantly many halfplanes. For each node of the abscissa tree let $A,B$ be its extreme values and $\ell_{AB}$ the chord of $\phi$ there, constant if $A=B$. Record $(x_u,y_u+\ell_{AB}(x_u))$ for each label in the node. There are $O(nL)$ records. A segment net at threshold $ck/L$ for a sufficiently small absolute $c$ costs $O(RL^3)$.

On a nonvertical input line $y=g(x)$ take a specified subset with extreme abscissae $a,b$. One complete node of $[a,b]$ contains at least $ck/L$ of the labels. At their abscissae,
$$
              g+\phi\le g+\ell_{AB}\le g+\ell_{ab},
$$
where the second comparison follows at $A,B$ and then throughout. The lower endpoint is a selected image and the upper one is on the outer chord. The records therefore lie inside the query on the same line, so the segment they span is hit. Coincident images are covered by the initial net and concavity follows by reflection. In particular, the large incidence gain in [482](482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#english) cannot be converted directly into a comparable lower bound by a common convex vertical bend. $\square$
