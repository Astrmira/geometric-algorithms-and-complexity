# 1012　两条短路可以给出不同的穿越记录，只在一端付秩的对数

2026-12-23 UTC · [单名估计](998_one_price_per_prediction_instead_of_one_price_per_pair.md#main) · [闭路的奇偶](1000_odd_boundary_crossings_on_a_tree_of_routed_edges.md#main) · [曲面上的块](1011_short_routes_in_region_intersection_graphs_on_a_surface.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许看完样本再选路

沿用 998 的小资料及条件分布。以下先固定小资料。输入是固定维 $d$ 的闭余维一单形 $T_i$，也可用整张超平面。以下结论同样适用于固定单形和超平面之外的部分标签被**预先**置零，或按 1002 的条件独立模型取权，实际权的条件均值至多真概率的常数倍。对一条折线 $P$，令 $x(P)$ 逐位记录各段遇到 $T_i$ 的次数模二。拼接时保留所有分段，逆路用同一分段。写
$$
          |x|_\mu=\sum_{i:x_i=1}\mu_i,\qquad
          |x|_R=\#\{i\in R:x_i=1\}.
$$

给定图 $H$，每个顶点名 $v$ 给一个点 $a_v$。允许的各条边路从一端的点到另一端的点，至多 $b$ 段，每边至少有一条。可以有无限多种，每边固定一条备用路。所有可选范围先给定，实际取用可以看完大资料。给一份只用小资料的随机块覆盖，每条边同块概率至少 $3/4$，每点至多进 $m_v\ge1$ 块，每块在 $H$ 中弱直径至多 $D$。不要求块内任两点相邻。$d,b,D$ 固定。

令 $h_v$ 为从 $a_v$ 出发回到 $a_v$、至多 $2D+1$ 步的闭行穿越向量所张成的二元空间维数。一步是走一条允许边路，可任意选择，也可反向走。

**定理 1。** 有随大小资料确定的顶点价格 $U_v\ge1$，对每个由小资料给定的顶点满足
$\mathbb E[\exp(c U_v)\mid\mathcal S]\le C$。对所有边 $uv$、所有实际路 $P$，同时有
$$
\boxed{\displaystyle
 |x(P)|_\mu\le C\left(|x(P)|_R+U_u+U_v+
          \log(m_u m_v)+\log(1+\min(h_u,h_v))\right).}          \tag{1}
$$
常数与名字数、候选边数、全图直径无关。特别是一个端点附近所有短闭行都逐位为偶时，该边的秩项就是零。

<a id="proof"></a>

## 2　只留能辨别闭行的坐标

对至多 $(D+1)b$ 段的全部折线使用 998 的同一套价格 $D_*(f)$。这是固定 VC 维的类。与 999 的单段情形相同，对 $j$ 个指定标签只需有界维参数上的 $O(j)$ 个有界次多项式的符号，单项式提升给出至多 $C(1+j)^a$ 份记录，$a$ 固定。逐段异或不增加符号表数。对一般独立权只须在 998 的训练和条件割线界中用实际的均值常数。

对给定的块 $B$ 固定一名 $o$。对每个 $v\in B$，按图上最短路走备用路，得从 $a_o$ 到 $a_v$ 的 $P_v$，至多 $D$ 步，取 $P_o$ 为空路。给 $v$ 写下
$$
 \mathcal F_{Bv}=\{x(P_v)\}\ \cup\
   \{x(P_u)\oplus x(P):u\in B,\ uv\in E(H),\
                           P\text{ 是从 }u\text{ 到 }v\text{ 的允许路}\}.
$$
表中每项与 $x(P_v)$ 相差从 $v$ 出发的一个短闭行向量。该空间有 $h_v$ 个坐标使限制在其上为单射，取任一基矩阵的主列即可。故限制到这 $h_v$ 列就能分清整张表。上段的符号界给出
$$
                        |\mathcal F_{Bv}|\le C(1+h_v)^a .         \tag{2}
$$
这里没有把全部 $2^{h_v}$ 个可能的线性组合都列为预测。

<a id="quantile"></a>

## 3　块可以依边另选，价格只有一份

固定一份覆盖，对每名取所在各块的全部 $D_*(f)$ 的最大值 $Z_v$，空表置零。由条件指数矩与 (2)，
$$
          \mathbb E[e^{Z_v}\mid \mathcal S,\text{覆盖}]
                      \le C m_v (1+h_v)^a .
$$
覆盖用独立的额外随机性，价格 $D_*$ 对所有覆盖共用。还以 $Z_v^0$ 表示只查每块单独的 $x(P_v)$ 时的最大值，其上界可去掉 $(1+h_v)^a$。令
$$
  W_v=\max(0,\ Z_v^0-\log m_v,\ Z_v-\log m_v-a\log(1+h_v)).
$$
给定两份资料，把 $U_v$ 取为一加 $\log\mathbb E_{\rm 覆盖}e^{W_v}$。于是有条件指数矩。对一条边，在同块事件中可同时要求两端 $W_j\le U_j+\log 8$，因各自失败概率小于 $1/8$。取满足此条件的一块。若 $h_u\ge h_v$，比较 $x(P_u)$ 与 $x(P_u)\oplus x(P)$，前者按 $Z_u^0$ 计，后者按 $Z_v$ 计。两者的异或恰为 $x(P)$。998 的同时估计给出 (1)。反向同理。$\square$

**可替换项。** 只要每张 $\mathcal F_{Bv}$ 的不同记录数至多预定的 $k_v$，可将秩项换成 $\log\min(k_u,k_v)$。也可以只保留一个固定代表表，其余记录与表中某项相差 $y$。比较时另付 $C(|y|_\mu+|y|_R)$，逐位三角不等式即证。

<a id="english"></a>

## English proof

Condition on the small data of Note 998. A name gives an anchor, an allowable edge route has at most $b$ segments, and a random cover of weak diameter $D$ contains each edge with probability at least $3/4$ and each name in at most $m_v$ blocks. Write $x$ for the parity of actual segment contacts by label. Let $h_v$ be the binary rank of the records of closed walks based at $v$ of at most $2D+1$ steps, each step an arbitrary allowed route. Then (1) holds simultaneously, with a uniformly exponentially integrable price per fixed name.

Use the simultaneous estimate of Note 998 for all routes of at most $(D+1)b$ segments. They have at most $C(1+j)^a$ binary records on any $j$ labels by the bounded-degree sign argument of Note 999. In a block choose a root and fixed routes $P_v$ of at most $D$ steps from it to each name, possibly through outside names. At $v$ list $x(P_v)$ and all records $x(P_u)\oplus x(P)$ for neighbours in the block and routes from them to $v$. The list lies in the translate by $x(P_v)$ of the short closed-walk space. Pivot coordinates of a basis matrix separate its elements. The polynomial trace bound on these coordinates gives (2).

Take the maximum price over the lists containing a name and separately over just its root routes. Their exponential moments are at most $Cm_v(1+h_v)^a$ and $Cm_v$. Subtract the respective logarithmic allowances and take the maximum with zero, obtaining $W_v$. Set $U_v=1+\log\mathbb E_{\rm cover}e^{W_v}$ given both data sets. The conditional moment bound follows by averaging. For each edge one can choose a common block where both excesses are at most their prices plus $\log 8$. Orient towards the smaller rank and compare the source root record with its extension by the actual route, listed at the target. Their difference is exactly the queried parity. Only the target uses the extended list. This proves (1) without a simultaneous choice of one cover for all edges.
