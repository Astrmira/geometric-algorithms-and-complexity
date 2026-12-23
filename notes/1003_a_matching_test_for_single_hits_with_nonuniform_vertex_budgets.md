# 1003　给每种颜色各做一次匹配，取平均后就能检验端点预算

2026-12-23 UTC · [留出一位](1002_one_visible_label_per_edge_instead_of_consistent_vertex_signs.md#weak) · [交段记录](721_pricing_three_segment_connections_between_fixed_intersection_intervals.md#loads) · [English proof](#english)

<a id="main"></a>

## 1　平均图上的准确对偶

给定 1002 的图、集合 $C_e$ 和一个固定的顶点预算向量 $d_v\ge1$。对 $k=1,2,4,\ldots$，在每个坐标上以
$$
                a_i(k)=1-(1-q_i/4)^{1/k}
$$
独立抽取 $T$。对颜色 $i\in T$，令 $G_i(T)$ 只含 $C_e\cap T=\{i\}$ 的边。给非负向量 $b=(b_v)$，写
$$
 \nu_i(T,b)=\max\left\{
    \sum_{e\in G_i(T)}z_e:z_e\ge0,\quad
    \sum_{\substack{e\in G_i(T)\\e\ni v}} z_e\le b_v
                                   \ \text{对所有 }v\right\}.
$$
不同颜色可以重复用同一个顶点的全部容量。在不同样本中也可以重复使用。

**定理 1。** 假设每一档和每个预先给定的 $b\ge0$ 均有
$$
              \mathbb E_T\sum_{i\in T}\nu_i(T,b)
                             \le\sum_v b_v d_v .                  \tag{1}
$$
则 1002 的结论可改为
$$
      \sum_{i\in C_{uv}}M_i
         \le CK(d_u+d_v)(U_u+U_v+|C_{uv}\cap R|),\qquad
      \sup_v\mathbb E e^{c U_v}\le C .                             \tag{2}
$$
这里 $d_v$ 是确定值，可在 998 的小表或 721 的条件资料中预定。常数不依赖预算向量。只需检查 $k\le 2^{\lceil\log_2(2n)\rceil}$，再大的档可用平凡界。

<a id="dual"></a>

## 2　证明与整匹配版本

对给定 $T$，给每个 $(v,i)$ 一个值 $x_{vi}(T)\in[0,1]$，要求
$$
                    x_{ui}(T)+x_{vi}(T)\ge1
                           \quad(uv\in G_i(T)).
$$
所有可能的向量 $(\mathbb E_T\sum_{i\in T}x_{vi}(T))_v$ 成紧凸集。对其加上非负正交锥。若 $d$ 不在所得的闭凸集中，分离它们的最小化线性泛函必有非负系数 $b$，因为该集合沿每个正方向无界。在原紧凸集上这个泛函的最小值恰是 (1) 左侧。确实可逐个 $T,i$ 分开求最小加权分数顶点覆盖，去掉上限一不改最小值，线性规划对偶就是上节的 $\nu_i$。故 (1) 等价于有一批分数表同时达成所有顶点的平均预算。

把 $x_{vi}\ge1/2$ 的位写入 $L_T(v)$，每条单色边都被盖住，且 $\mathbb E|L_T(v)|\le2d_v$。每档可以取不同的函数 $T\mapsto L_T$。1002 式 (2) 只用了这个均值。逐端点把坏批阈值改成 $512kd_v$。在所有二幂档上取超额概率的最后坏档，加一得到 $U_v$，仍有一致指数尾。给一条边取第一个足够大的二幂，其值不超过所需门槛的两倍。若超出所查范围，$2n$ 直接给 (2)。其余完全照 1002 第 3–4 节。

当 $G$ 为二部图时，(1) 只需在任意非负整数重数 $b_v$ 下检查普通匹配。把顶点换为 $b_v$ 个副本，每条原边换为两边副本间全部配对，各色各取一份最大匹配。在源、第一岸、第二岸、汇间建分层网络，源汇相邻弧取容量 $b_v$，中间弧取总容量。由整容量增广路算法，最大分数值等于整值。整数流按各端点的不同副本拆开就是所需匹配。反向把匹配压回得整数流。再由齐次性和连续性得到实权 (1)。连续性也可由分数覆盖在单位盒内取极小看出。$\square$

<a id="cost"></a>

## 3　重复用同一个顶点

令 $D_{uv}=d_u+d_v$，给实际使用的边以非负负载 $t_e$，可依赖所有观察。取固定 $s\ge1$，记
$$
         B_v=\sum_{e\ni v} t_e D_e^s .
$$
对任何先给的 $w_v>0$，由 (2) 及 1001 的负载比较，
$$
 \mathbb E\sum_e t_e
       \left(\sum_{i\in C_e}M_i\right)^s
   \le C_sK^s\left(\sum_v w_v+
       \mathbb E\sum_v B_v\log^s(2+B_v/w_v)
       +\mathbb E\sum_e t_e D_e^s|C_e\cap R|^s\right).              \tag{3}
$$
也可先把 (2) 中观察数那一项移到左边取正部。

当所用边仅在两头负载各不超过一时，可直接按
$D_e^s(U_u+U_v)^s\le C_s(d_u^s+d_v^s)(U_u^s+U_v^s)$
付费。这里有交叉项，**不能**在事后配对时把 $d_u^sU_v^s$ 自动分成两个同名量。可用 (3) 或以 $d_v^{s+\eta}$ 的和控制，$\eta>0$，后者用 Young 不等式。

<a id="english"></a>

## English proof

At each dyadic scale sample the test coordinates with the rates in Section 1. Keep only edges meeting that sample in one label and group them by this label. For every nonnegative vector of vertex capacities take a separate fractional matching for each color. Condition (1) is exactly the feasibility of fractional color covers whose expected total at every vertex is at most its prescribed budget. Indeed the compact convex set of achievable mean load vectors plus the nonnegative orthant can be separated from an infeasible budget by a nonnegative linear functional. Minimizing this functional separates by sample and color and is dual to the matchings. Rounding at one half doubles the mean budgets and still covers every edge.

For bipartite graphs integer capacities amount to taking ordinary matchings after cloning vertices. Use an integral flow between the two sides and split units among vertex copies. Homogeneity and continuity extend the test to all nonnegative capacities.

The insertion identity in Note 1002 needs only the expected list bound. At each scale use the tables for that scale, declaring a list bad at $512 k d_v$. The last bad dyadic scale has a uniform exponential tail. Rounding the requested scale up to the next power of two costs a factor at most two. Beyond $2n$ use the trivial total weight bound. This proves (2). Raise it to a fixed power, sum uses, and apply the load comparison of Note 1001 at each vertex to get (3). Cross terms for adaptively paired endpoints require care when the vertex budgets differ.
