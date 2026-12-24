# 1354　从任意局部键到共同直线，代价不依赖行数

2026-12-24 UTC · 手册第 2 问 · [全族取键](1353_from_disjoint_intervals_in_short_samples_to_common_keys_for_all_rows.md#main) · [任意高度的线段](1098_vertical_segments_at_unknown_heights_and_logarithmic_horizontal_concentration.md#shear) · [English proof](#english)

<a id="main"></a>

## 1　两个形式的竖段

给标号 $(x_v,y_v)$，其中 $x_v>0$，在各标号上给出一组实数键 $Z_v$，共 $T=\sum_v|Z_v|$ 条记录。固定整数 $1\le D\le T$。后选任意凸集 $Q$ 及任意直线 $g(x)=ax+b$，记 $h_v=y_v-g(x_v)$。在至少 $D$ 个互异标号上，要求 $h_v\ge0$、从输入点到 $(x_v,g(x_v))$ 的竖段包含在 $Q$ 中，并各有一个键 $q_v\in Z_v$。考虑以下任一种要求。

1. **单侧。** $a\le q_v\le (y_v-b)/x_v$，允许零高。
2. **同高档。** 有共同的 $H>0$，有 $H\le h_v<2H$ 且 $|q_v-a|\le128h_v/x_v$。

**引理。** 至多
$$
                         C(T/D)\log^4(2T/D)                           \tag{1}
$$
个横坐标为正的点同时击中以上两种情形的全部 $Q$。实数 $a,b,H$ 都无需事先离散化。

<a id="search"></a>

## 2　只在记录上建截断搜索树

对 $T$ 条带标号记录上的一个实数值建树。每节点按值选一个中位键，将严格小和严格大的分别送入孩子，相等者在本处终止。节点记录数不超过 $D/8$ 时直接停止，不再设键。因中位数至少平分两侧，搜索路径上键数至多 $L=\lceil\log_2(8T/D)\rceil+2$。

对任意实数 $a$，除至多 $D/8$ 条记录外，每条记录的值 $q$ 与 $a$ 之间（含端点）都有一个共同搜索键，同时在 $a$ 和 $q$ 的路径上。的确，首次分开或一方命中时即可取该键。唯一可能的例外全在 $a$ 通向的同一终止小表。相等记录不必拆开。

<a id="one"></a>

## 3　单侧情形

每条记录以 $q$ 和 $r=y_v-qx_v$ 在两棵树上搜索，在每对路径键 $(q',r')$ 处登记横坐标 $x_v$，每个标号在同一键对处只记一次。总代价至多 $TL^2$ 条。对一组见证，选择 $D$ 个不同标号及其见证记录。有 $q\ge a,\ r\ge b$。除去至多 $D/4$ 条记录，分别在 $a,b$ 的固定路径上可取
$$
                        a\le q'\le q,\qquad b\le r'\le r.
$$
因为 $x_v>0$，有 $g(x_v)\le q'x_v+r'\le y_v$。至少 $\lceil D/(2L^2)\rceil$ 个标号有同一键对。对应直线上这些点及其连接线段均在 $Q$ 内。在每个键对的登记横坐标中按顺序每隔 $\lceil D/(2L^2)\rceil$ 项取一点，就给出 (1) 的代价。横坐标有并列时，闭跨度仍含相应的取点。

<a id="height"></a>

## 4　同高档情形

只登记斜率的路径键，记录总数至多 $TL$。在同一 $a$ 的路径上可找到一个共同键 $q'$，供至少 $D/(2L)$ 个标号使用，逐个介于 $q_v$ 与 $a$ 之间。于是
$$
         |(y_v-q'x_v)-b|\le129h_v<258H.
$$
将长 $516H$ 的区间分成 516 份，至少 $D'=\lceil D/(1032 L)\rceil$ 个标号的剪切坐标 $y_v-q'x_v$ 跨度至多 $H$，且各有长 $H$ 的向下竖段在 $Q$ 内。

对每个键去重后设有 $T'$ 个标号，小于 $D'$ 的跳过。按 1098 引理 1 可用 $O((T'/D')\log^2(2T'/D'))$ 个横坐标取自标号的点。具体地，按剪切坐标对半分到叶大小至多 $D'/2$，$D'\le3$ 时直接取全表。在通往所选最小项的搜索路径上，各右兄弟合计至少有 $D'/2$ 个所选项。故某个右兄弟至少有 $\lceil D'/(2l)\rceil$ 项，$l$ 为树高。以该次分割的左侧最大值作剪切等值线，右边所选竖段均到达该线。预先在每个右兄弟的横序上以此门槛等距按秩取点即可。用 $\log(2T'/D')=O(L)$ 并对键求和，得到 (1)。$\square$

<a id="english"></a>

## English proof

At each positive-abscissa label $(x_v,y_v)$ give a finite set of real keys, $T$ records altogether. Fix $1\le D\le T$. A convex set contains downward segments from $D$ distinct labels to a common line $ax+b$ with heights $h_v\ge0$. Each has a key $q_v$. Suppose either $a\le q_v\le(y_v-b)/x_v$ throughout, or $H\le h_v<2H$ and $|q_v-a|\le128h_v/x_v$ throughout for some common $H>0$. We can hit every such set by $O((T/D)\log^4(2T/D))$ points of positive abscissa.

On any real field of the records build a median search tree, ending equal keys at the node and stopping without a key at sizes at most $D/8$. Paths have length at most $L=\lceil\log_2(8T/D)\rceil+2$. For any real target, all but at most $D/8$ records have a common search key between the target and their value on both paths. Only the final small bucket of the target can be exceptional.

In the first case register each record at all pairs of path keys for $q_v$ and $y_v-q_vx_v$. Deduplicate each label within each pair. At most $D/4$ of the selected records can be exceptional for targets $a,b$. For the others, intermediate keys $q',r'$ give $ax_v+b\le q'x_v+r'\le y_v$. Some pair on the two target paths works for at least $\lceil D/(2L^2)\rceil$ labels. Take every such rank in sorted abscissa on the line of each pair. The segment between the extreme selected points is contained in the convex set, and there are at most $TL^2$ registrations.

In the second case register only the slope paths. Some intermediate key $q'$ works on at least $D/(2L)$ labels. The values $y_v-q'x_v$ are within $258H$ of $b$, giving at least $D'=\lceil D/(1032L)\rceil$ labels of span at most $H$ with downward segments of length $H$. For each deduplicated key list of size $T'\ge D'$ use 1098, Lemma 1. Split by rank in the sheared coordinate until leaf sizes are at most $D'/2$, taking the whole list if $D'\le3$. Along the path to the first designated label some right sibling contains at least $\lceil D'/(2l)\rceil$ designated labels, with $l$ the tree height. Their segments reach the cut at the left child's maximum. Taking every such rank by abscissa in each right sibling on the corresponding cut line costs $O((T'/D')\log^2(2T'/D'))$. Sum over at most $TL$ registrations to finish. $\square$
