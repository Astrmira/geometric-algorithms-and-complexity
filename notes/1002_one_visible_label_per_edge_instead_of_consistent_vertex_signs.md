# 1002　只看恰好碰到一张已见面的路，不要求端点符号相容

2026-12-23 UTC · [单包含预测](607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#unit) · [双色试验](998_one_price_per_prediction_instead_of_one_price_per_pair.md#train) · [三段路表](721_pricing_three_segment_connections_between_fixed_intersection_intervals.md#main) · [两端分配](1001_fractional_pairing_of_predictions_with_only_marginal_prices.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只给一位分歧定方向

给定任意有限多重图 $G=(V,E)$，允许圈和重边，不允许一条边的两端是同一点。每条边 $e=uv$ 给标签集 $C_e\subseteq[n]$，不要求来自两行二值向量的差。观察集 $R$ 逐标签独立，入样率 $q_i\in(0,1]$。实际非负权 $M_i\le2$ 可以与本标签的身份相关，要求各标签的数据独立，$\mathbb E M_i\le K q_i$，$K\ge1$。

对任意固定 $T\subseteq[n]$，只保留 $|C_e\cap T|=1$ 的边，以唯一的标签为颜色。在每个顶点写一个颜色表 $L_T(v)\subseteq T$，使每条保留边的颜色至少在一个端点的表中。同一顶点的一种颜色可给任意多条边使用。

**假设 A。** 每个 $T$ 都有这样的表，且 $|L_T(v)|\le d$。不要求各次的方向相容。$d\ge1$。

**定理 1。** 存在依赖实际样本的顶点价格 $U_v\ge1$，满足某些绝对常数 $c,C>0$ 的
$$
 \boxed{\displaystyle
  \mathbb E e^{c U_v}\le C,\qquad
  \sum_{i\in C_{uv}} M_i
     \le CKd\big(|C_{uv}\cap R|+U_u+U_v\big)
         \quad\text{对全部边同时成立}.}                         \tag{1}
$$
在 998 的联合抽薄中先给定小表，取 $M_i=\mu_i$，可用 $K=11$。在 721 的条件恢复中取 $M_i=1$，可用 $K=3$。各端点表只须在给定小表以后存在。

这个条件比要求每张表内所有闭路逐位为偶更灵活。例如把完全图所有边的标签集都设为同一个单元素集。每个三角圈都是奇的，假设 A 仍取 $d=1$。若已知 $C_{uv}$ 是一张 VC 维 $v_0$ 的二值表中两行的异或，则给定 $T$ 把行限制在 $T$，相同行合并，用 607 第 2 节的单包含图定向。将出边对应颜色写回原点，即有 $d\le\max(1,2v_0)$。

<a id="weak"></a>

## 2　留出一位的名单

固定 $T$ 的一种合格表。给任意观察子表 $Y$，对每个顶点写
$$
      H_v(Y)=\{i\notin Y:i\in L_{Y\cup\{i\}}(v)\}.
$$
若 $C_{uv}\cap Y=\varnothing$，则必有 $C_{uv}\subseteq H_u(Y)\cup H_v(Y)$，因为补回其中任何一个标签，边就变为该色。若 $Y$ 独立入样率为 $a_i>0$，逐标签补回一次得
$$
 \mathbb E\sum_{i\in H_v(Y)}a_i
   = \mathbb E\sum_{i\in L_Y(v)}(1-a_i)\le d.                   \tag{2}
$$
这里 $a_i=1$ 的坐标两边贡献都为零。

<a id="boost"></a>

## 3　分成独立小批

给定实际样本，只在 $R$ 中独立以概率 $1/4$ 保留各位，得 $R_*$。平均原样本后边缘概率为 $q_i/4$。对每个正整数 $k$，将其表示为 $k$ 份独立样本 $Y_1,\ldots,Y_k$ 的并，各批的入样率为
$$
                 a_i=1-(1-q_i/4)^{1/k}\ge q_i/(4k).
$$
即给定 $R_*$ 后用独立各批条件于其并为 $R_*$ 的分布。这使得给定全部批次后，原资料按给定 $R_*$ 的条件分布取值。

固定 $v$，按 (2) 每份 $H_v(Y_j)$ 的 $q$ 权均值至多 $4kd$。称超过 $256kd$ 为坏批。各批独立，至少四分之一为坏的概率至多 $2^k64^{-k/4}\le e^{-c_1k}$。令 $H_v^*$ 为出现在至少 $k/3$ 份名单中的坐标集。若坏批数少于 $k/4$，其中每个坐标在好批中至少出现 $k/12$ 次，故 $H_v^*$ 的 $q$ 权至多 $12\cdot256kd$。

若一条边完全避开 $R_*$，对其任一标签，每批至少有一个端点的名单含它。至少一端含它的批数不小于 $k/2$。因此
$$
   C_{uv}\cap R_*=\varnothing
     \quad\Longrightarrow\quad
   C_{uv}\subseteq(H_u^*\setminus R_*)\cup(H_v^*\setminus R_*).
$$

<a id="full"></a>

## 4　恢复实际权和观察到的差异

为传递实际权，只计算 $H_v^*\setminus R_*$。条件于生成的各批，未出现位的资料相互独立，条件期望至多 $4Kq_i/3$。在坏批少时用 $[0,2]$ 上指数割线界，实际权超过 $C_0Kkd$ 的概率至多 $e^{-k}$，只须取足够大的绝对 $C_0$。给定大资料，记这种超额或坏批过多的条件概率为 $p_k(v)$。于是 $\mathbb E p_k(v)\le C_1 e^{-c_2 k}$。取
$$
     U_v=1+\max\big(\{0\}\cup
             \{k:p_k(v)>e^{-c_2 k/2}\}\big).
$$
这给统一指数矩。对任一边取 $k=\lceil C_2(U_u+U_v+|C_{uv}\cap R|)\rceil$，则两端失败概率之和小于 $(3/4)^{|C_{uv}\cap R|}$。有一次未触边且两端表权都小的选择，给出
$$
      \sum_{i\in C_{uv}} M_i\le CKd\big(|C_{uv}\cap R|+U_u+U_v\big).
$$
用于证明一条边的内部分批可以依边而变，价格本身与边无关。$\square$

<a id="english"></a>

## English proof

For every restriction to $T$, color each edge meeting $T$ once by its unique label. Cover each such color at one endpoint, using at most $d$ distinct colors per vertex. For an independent sample $Y$ put a missing label on the list at $v$ if, after adding it alone, it is covered at $v$. Every edge missing $Y$ is covered by the union of the two lists. The insertion identity (2) bounds the expected sample-probability mass of each list by $d$.

Independently retain a quarter of the observed labels and represent the result as the union of $k$ independent batches with marginal probabilities $1-(1-q_i/4)^{1/k}$. In each batch a list has expected $q$ mass at most $4kd$. With exponentially small failure probability fewer than $k/4$ batches exceed $256kd$. Keep labels in at least $k/3$ lists and outside the union. Each occurs in at least $k/12$ good lists, so their total $q$ mass is at most $3072kd$. Conditional on the batches, weights on unobserved labels are independent with means at most $4Kq_i/3$, giving the same order for actual mass except with exponentially small failure probability.

Take conditional failure probabilities given the actual data. The last scale where such a probability exceeds the square root exponential tail has a uniform exponential tail. At a scale a sufficiently large constant times the sum of both vertex prices and the number of observed edge labels, the failure probabilities sum to less than the probability that the quarter sample misses the edge. There is a choice paying the edge with the two lists, which proves the bound with factor $d$ on the whole right hand side.
