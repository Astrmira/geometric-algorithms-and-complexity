# 1011　曲面相交图中只给附近的短圈增设入口

2026-12-23 UTC · [平面情形](607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#string) · [Lee 推论 4.3](https://arxiv.org/pdf/1608.01612#page=15) · [随机分隔的定义](https://arxiv.org/pdf/1608.01612#page=11) · [English proof](#english)

<a id="main"></a>

## 1　把直径保成常数

设 $K$ 是嵌入可定向曲面的有限图。给定其有限个非空连通子图 $Z_v$，允许重复，以公共点定义相交图 $H$。只需用到它们的并，所有交会均已细分成图点。先分别处理 $H$ 的每个连通分支。将该分支载体的细正则邻域沿全部边界封盘，所得闭曲面的亏格记作 $g$。

**定理 1。** 可以随机给出一批允许重叠的顶点块，满足

1. 每块在 $H$ 中的弱直径至多一个绝对常数 $D$。
2. 对每条事先指定的边，其两端至少以概率 $3/4$ 在同一块。每点至少有一块。
3. 有至多 $g$ 条依次选定的闭路。每条闭路按相继走过的区域分段。令 $t_v$ 为其中有一段的所用名字距 $v$ 至多二的闭路数，按选圈时尚保留的相交图计。每点的入块次数逐次至多 $1+11t_v$。

这里的弱直径允许经过块外顶点。特别地，任意多洞的平面域仍只需一次入块。一般曲面在一条闭路上可以遇见任意多个区域，结论没有乘上沿途的区域数。

<a id="cut"></a>

## 2　用段数最少的非零闭路消去亏格

在当前闭曲面和载体上，若有模二同调非零的闭路，取这样的闭路中**所用区域段数最少**的一条。每段是任意一张 $Z_v$ 内的路，不要求简单。只在载体仍完整的区域上做这个选择。写该最小数为 $k$。

对其循环区域序列 $v_1,\ldots,v_k$，两处循环下标距离为 $s$ 时，
$$
                     s\le \operatorname{dist}_{H_{\rm now}}(v_i,v_j)+1 . \tag{1}
$$
确实，若两者距离为 $a<s-1$，取它们之间的最短区域链。在两个指定段内各选一个载体点，沿链用至多 $a+1$ 段接通。原圈分成两条弧，较长者用至多 $k-s+1$ 段。分别用新路闭合，两圈总和为原模二类，至少一个仍非零。新圈各用至多 $k-s+a+2$ 段。为得到严格不等式，在端部同区域内把连接路与原弧的首末段各并成一段，$a\ge1$ 时省去两段，$a=0$ 时至少省去一段。于是两圈均短于 $k$，矛盾。这里 $s\ge2$，两弧均含端部所在的段，可以保留零长端部。也可直接用连接路连接弧的两端所在区域内的任意指定点。

把这条闭路的像记为 $P$。删掉所有与 $P$ 相交的区域，得到下一步的载体。为每个 $i$ 取当前图中距 $v_i$ 至多二的球作一块。凡本次消失的边至少有一端的区域遇到某个指定段，故两端在一块内。若一个点入块，至少有它自己的区域或一个相邻区域接触**该段所在区域**。由 (1)，一次入块的所有下标间循环距离至多五，每点本次至多入十一块。

每次所选圈的同调类在原闭曲面上非零，后续圈与旧圈不交，但可能平行。为避免重复支付，**每次删后**分别对剩下载体取细正则邻域并封盘，再用新的曲面同调。亏格总和至少减一。事实上原圈中含一个同调非零的简单圈，将其切开使连通闭曲面变成亏格少一、有两个边界的曲面。新的邻域彼此不交，均可放在切开后的曲面内。它们的亏格和至多为后者的亏格，可对各自的标准相交圈对在封盘后的环境中取模二交数。若载体的封盘曲面有正亏格，一定有可选圈，因为正则邻域收缩回图，补盘不会增加一维同调。

最后各分支的载体平面。应用 Lee 的推论 4.3，取全一顶点权，$h=5$，分隔半径参数取足够大的绝对常数。依其随机分隔定义，以球半径二使每点被删概率至多 $1/8$。保留的各分支有常数弱直径，被删点另作单点块。余边的同块概率至少 $3/4$。删区以前的距离只会更短。每次被删去的区域本身也至少进了一块。

因每次取圈都至少消去一个亏格单位，全部固定闭路不超过 $g$ 条。合并两类块即得三项结论。$\square$

<a id="english"></a>

## English proof

The blocks have bounded weak diameter and each edge is covered with probability at least $3/4$. There are at most $g$ fixed closed walks. Let $t_v$ count walks with a region name at distance at most two from $v$ in the current intersection graph. The load is at most $1+11t_v$.

In a connected carrier with positive genus after capping a regular neighbourhood, minimize the number of region pieces in a closed walk whose mod-two class in this capped surface is nonzero. Such walks exist since the carrier surjects on first homology. For any two of its $k$ cyclic positions at index distance $s$, the current distance $a$ of their names satisfies $s\le a+1$. Otherwise join points in the two pieces along a shortest region chain with at most $a+1$ pieces. The longer old arc uses at most $k-s+1$ pieces. Closing both arcs with this chain, merge consecutive pieces in the same region at least once. Each closed walk then has fewer than $k$ pieces and their sum has the old class, a contradiction.

Use all current radius-two balls centred at these names. A vertex lies in at most eleven balls counting repeats, since any two such indices have cyclic distance at most five. Delete all regions touching the walk. The balls cover every lost edge. A simple nonseparating cycle in the walk's image is disjoint from what remains. Cutting along it decreases genus by one. Pairwise disjoint regular neighbourhoods of the remaining components have total genus at most this smaller number, as seen from their independent intersection pairs. Cap them separately before repeating, so parallel curves cannot incur repeated charges of the same handle. On planar carriers use Lee's random separator for region intersection graphs with unit weights and sufficiently large constant diameter, giving deletion probability at most $1/8$ per vertex. Include deleted vertices as singletons. Remaining edges are covered with probability at least $3/4$. Distances measured before removals suffice throughout.
