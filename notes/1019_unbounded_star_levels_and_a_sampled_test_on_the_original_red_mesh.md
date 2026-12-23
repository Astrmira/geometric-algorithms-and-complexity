# 1019　固定红图上的任意多轮抬升，额外试验只数真正进入体内的面

2026-12-23 UTC · [局部名单](997_a_path_to_one_corner_pays_local_roof_changes_without_thinning.md#main) · [平均迹数](1013_expected_trace_prices_and_sampled_binary_rank.md#main) · [分隔格求和](1017_one_separator_cell_controls_a_whole_adaptive_simplex.md#sum) · [删星](381_removing_lower_vertices_without_creating_tilted_maxima.md#star) · [平面分隔](https://www.cs.princeton.edu/courses/archive/fall06/cos528/handouts/sepplanar.pdf) · [定亏格分隔](https://ecommons.cornell.edu/entities/publication/703aaace-92f1-462c-9ce8-d2e4255f6735) · [English proof](#english)

<a id="test"></a>

## 1　只加一批测试位，原分割不动

取 985 原来的上下图册。对上端记真上界为 $U$，初始分隔面为 $a$，初始红三角形为 $T$，有 $a\le U$。下端翻转同理。使用 997 的名单 $I(T)$ 和权 $c_T=\sum_{i\in I(T)}\mu_i$，$N=r^2+mp^3$，$\mu_i=p+{\bf1}_{i\in L}$。有
$$
               \mathbb E\sum_T e^{c c_T}=O(N).                     \tag{1}
$$
先给定这些资料。按标签独立取额外测试集 $W$，令
$$
                 q_i=\Pr(i\in W)=\lambda\mu_i,\qquad 0<\lambda\le1/4 .
$$
只在本篇中这不是原真面抽样。测试面不自动成为屋面，不增设任何墙。允许全部后续操作读完 $W$ 再作决定。固定 $\lambda$ 时各常数可依赖它。

在原红三角形的共边图上取 1017 式的递归分隔，可只在预定域内给出。特别适用于任意多洞的平面曲面，或亏格一致有界的曲面，因为对每个诱导子图可用上引分隔定理。对任意实际抬升三角形 $D$，三角均为原红顶点，内部在单层上直边实现。令 $\mathcal T(D)$ 为与它有正面积重叠的原红三角形。要求它们在所用图中连通。用整个单层的共边图时自动满足，在 $D^\circ$ 内走一般折线即可。以 $C(D)$ 记第一次被分隔时任取的一只命中原三角形。记
$$
       B(D,h)=\{(x,z):x\in D^\circ,\ a(x)<z<h(x)\}
$$
其中 $a\le h\le U$ 且 $h$ 在 $D$ 上仿射。

**定理 1。** 每只原三角形有一个价格 $V_T\ge1$，有
$$
 \boxed{\displaystyle
  \mathbb E\sum_T e^{c'V_T}=O_\lambda(N),\qquad
  w_\sigma\le C_\lambda(V_{C(D)}+|W\cap J_\sigma|) .}                \tag{2}
$$
这里 $J_\sigma$ 是命中四面体开部的原标签，$w_\sigma=\mu(J_\sigma)$。第二式同时用于所有 $\sigma^\circ\subset B(D,h)$。不要求四面体的角可恢复，也不要求 $D$ 位于原网中。以 $W$ 的真实开冲突代替原输入的冲突，不计 $W$ 在 $\mathcal T(D)$ 内的全部出现次数。

<a id="proof"></a>

## 2　避免枚举变形后的边

对一个分隔节点 $A$，取 $I_A=\bigcup_{T\in A} I(T)$，$m_A=\sum_{T\in A}(1+c_T)$。按 997，若 $D$ 归到该节点，则 $J_\sigma\subseteq I_A$。对此节点单独取开四面体在 $I_A$ 上的全部命中表及零行。固定维符号界同 1015 第 2 节。其平均迹数至多 $C(1+m_A)^{C}$，因为在独立副本中所见标签数是独立指示量之和，均值至多 $\lambda m_A$。用 1013，观察集为 $W$，固定权 $\mu_i=\lambda^{-1}q_i$，同一子族与自身比较，只取第二行是全零的情形。于是所有这些四面体有
$$
           w_\sigma\le C_\lambda\big(|W\cap J_\sigma|+
                                    X_A+\log(2+m_A)\big)
$$
且 $X_A$ 条件指数矩一致有界。由 1017 式 (3) 及 (1) 得 (2)。这里甚至不需要构造 1015 的公共末段。原图册顶点在整列中所需的费用已经包含在 (1) 里。$\square$

<a id="levels"></a>

## 3　允许轮数无上限

逐轮用 381 同时删互不相邻的内星心，每星度数至多固定 $b$，不删处仍可调整高度。每轮所得三角网面积域不变，所有角仍取自初始网。要求第 $j$ 轮新网三角形总数的期望至多 $C N\rho^j$，其中 $0<\rho<1$。允许某片提前结束，后续不再出现。把新旧正面积交叠多边形三角化，层间的每个仿射柱体用有界个四面体填满。所有这样得到的正体积四面体的开部均在一个 $B(D,h)$ 内，$D$ 用**新**三角形。

**推论 2。** 固定 $s\ge1$，任意多轮的总冲突矩满足
$$
        \boxed{\displaystyle
   \mathbb E\sum_\sigma (1+w_\sigma)^s
     \le C_{s,\lambda,b,\rho}\left[N+
             \mathbb E\sum_\sigma |W\cap J_\sigma|^s\right].}        \tag{3}
$$
确实，每只旧三角形在一步内只与 $O_b(1)$ 只新三角形有正面积交，反向也同样。沿交叠点避开所有中间剖分边，每只原三角形至多给 $C_b^{j+1}$ 只本轮四面体作 $C(D)$。价格总量受 1017 第 4 节的截断支付。由 (2) 逐项求和即得。若第 $j$ 轮没有做任何操作，不另算静止的图。

所以只须在额外测试面上控制**实际切入每个新体**的次数矩。特别是整个抬升避开测试面时，取 $s=3$，按 994 的局部切割即得目标阶。即便每轮都对所有剩余角重新选高，或者旧网与新网在星中有真横穿，结论不变。

**和 997 的区别。** 997 不用试验，但只给任意固定轮数的统一预算。这里对任意增长的轮数无损，另计 (3) 的测试项。无关测试的抬升若先选好，测试次数的期望可能与原负担同阶，不能把 (3) 单独当作无条件的收口。

<a id="english"></a>

## English proof

Keep the original red complex, heights and lists of Note 997 fixed. Independently test label $i$ with probability $\lambda\mu_i$, for fixed $0<\lambda\le1/4$. Use any predetermined recursive separators as in Note 1017 on the red dual. A triangle of a new mesh has its three corners among old vertices. Its positive-area overlaps are connected in the old dual. Charge it to one old triangle of the first separator met.

For a node $A$ use the union of the lists of its triangles. Every open tetrahedron between the original separator and an affine lift on an assigned triangle has all its actual hits in this union by Note 997. Restricted to this union, open tetrahedron hits and zero form a bounded-VC class. Its expected number of traces on an independent test is polynomial in one plus the node mass. Apply Note 1013 against zero and sum the node allowances by Note 1017. This proves (2), including tetrahedra with freely selected overlay corners.

In each bounded-degree independent star round a triangle overlaps only boundedly many triangles in the adjacent round in either direction. Following generic points gives an exponential upper bound in the level on the load of each original triangle. For geometrically decaying expected counts, the price truncation of Note 1017 proves (3) uniformly over the number of levels. The actual test-intersection term still has to be controlled.
