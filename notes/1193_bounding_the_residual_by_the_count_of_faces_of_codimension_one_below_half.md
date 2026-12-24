# 1193　大室的剩余条件可只看比一半余维低一阶的原面

2026-12-24 UTC · [顶点极值计数](1183_counting_vertices_of_a_clipped_simple_polytope_by_old_faces_and_new_constraints.md#clip) · [同一放松次序](1184_peeling_an_inner_polytope_with_one_order_for_total_size_and_every_line.md#main) · [小规模终端](1192_the_power_range_in_which_all_local_tests_work_simultaneously_in_every_dimension.md#main) · [English proof](#english)

<a id="main"></a>

## 1　从顶点数换到较低余维

固定 $a=\lfloor d/2\rfloor\ge3$ 和 $0<\lambda<1/(a-1)$。对 1157 的一只简单室 $P$，记 $c_j$ 为余维 $j$ 的面数。

**定理 1。** 再设 $v\le s^u$，其中 $u$ 为固定正数，且
$$
             (1-1/a)u+(1+\lambda)/a+(a-2)\lambda<2.
$$
只要
$$
                      c_{a-1}(P)\le s^{1+\lambda},              \tag{1}
$$
即使顶点数远大于 $s^{1+\lambda}$，仍有 1192 的同时界。可先固定全部局部常数，再使第一批抽样的指数 $\beta>0$ 充分小。六维和七维可用相邻面无序对数来给出一个充分条件。若这个数不超过 $s^{9/7-\epsilon}$，就无须再限制顶点数，见第 5 节。

<a id="extra"></a>

## 2　把沿路径的外来面计入

对 $0\le j<a-1$ 有 $c_j(P)\le C_d c_{a-1}(P)$。确实每张余维 $j$ 面都含有所计的较小面，而每张较小面只由 $a-1$ 道紧约束定义，它所在的余维 $j$ 面数至多 $\binom{a-1}j$。故在一条路径上共加 $b$ 道一般的半空间后，任一所得满维块 $R$ 有
$$
                      c_j(R)\le C_d(1+b)^j c_{a-1}(P)
                                 \qquad (0\le j\le a-1).          \tag{2}
$$
每张面先选其中的新约束，再选原约束确定的一张原面。两者相交再裁剪仍是凸的。这是沿整条路径一次估计。

<a id="recursion"></a>

## 3　先降顶点数，再用终端划分

取 $\lambda<\lambda'<1/(a-1)$，使定理中的严格不等式在用它代替 $\lambda$ 后仍保持。在顶点数超过 $s^{1+\lambda'}$ 的块上用 1185 第 2 节的抽样和新增侧，取 $t=s^\gamma$。中心的直接单形数和额外约束数均至多 $t^{C_0}$。取 $\gamma>0$ 充分小，使
$$
          2d C_0\gamma<\lambda'-\lambda,\qquad C_0\gamma<1/4 .
$$
旧面数至多 $s^{O_d(\beta)}$，整室面数至多 $C_d s\log(s)s^{(d+3)\beta}$，根顶点数至多 $s^{2d}$。只须考虑 $J=\lceil 5d/\gamma\rceil$ 层。

在这 $J$ 层的每一步，按 (1)、(2) 和路径上约束数 $b\le J t^{C_0}$，1184 中额外的费用项满足
$$
 \sum_{i=1}^a{T\choose i} c_{a-i}(R)
        \le C_{d,J}(1+t^{C_0})^a s^{1+\lambda}
                                     =o(s^{1+\lambda'-\gamma}).
$$
所以对任何未终止块，新增侧顶点数最多为原来的 $s^{-\gamma/2}$ 倍，全部新增侧顶点总数至多增加对数因子。直线穿越同样只多对数因子。以上断言恰为 1185 式 (1) 的证明。由此在所给深度内终止，末端块上使用 1192。若根属于小室范围 $v\le s^{1/2}$，仍直接按旗标处理。

<a id="mass"></a>

## 4　按深度对两种计数取小

对任意有限份所需截面给总量一的权重。按 [第 3 节](1191_a_dimension_dependent_tradeoff_for_simultaneous_expected_flat_visits_and_size.md#mass)，在每个未终止块上另加一份权重样本。当前块至多有 $g+J t^{C_0}$ 张额外面，但在未遇原新面的截面上需要的代表数不能直接按这个上界作 $J$ 次乘法。为此，对每个所需截面**只在根上选一次代表点**。它在根中的全部限制有 $O_d((2+g)^d)$ 个原顶点作代表。
在每个结点只取进入实际开块 $R$ 的截面并归一化权重，仍用这些截面在根上的代表。为原顶点概率选 $O_d(t\log(2+t))$ 点的半空间网，和当前块自己的顶点网**合并**取凸包 $K$。它可能伸出 $R$，但一直包含在根 $P$ 中。这样做有三个效果。

* 1184 的放松只须把 $R$ 当作固定外体。当前块自己的顶点样本保证了第 3 节的每项上界，并保证 $R^\circ\cap K^\circ\ne\varnothing$。中心实际为 $K\cap R$，因 $K\subseteq P$ 只需再加路径的额外半空间，面数及单形数仍为 $C_{d,J}t^{C_d}$。前文的 $C_0$ 可预先取大以包含这些次数。
* 进入一个孩子必须穿过其所对应的开正侧，因而该截面在根上的某个代表落入同一开正侧。所到孩子占母块权重的比例至多 $C_d(2+g)^d/t$。这里的 $g$ 始终是根的旧面数。
* 全部分支数仍由 1190 式 (1) 控制，因为两份样本点数之和不变阶。

在终端块上按 1192 的证明取 $x=s^\zeta\max(1,v_R/s)$，对 $v_R\le s^{1/2}$ 直接按旗标。可使任一直线的穿越数至多 $C s^{1-\xi_0}$。对每个 $k\ge2$，由 1191 的第三项，可使每只终端块的归一化加权费用至多
$$
                 v_R\,s^{(a-2)\lambda'+\omega},                 \tag{3}
$$
其中 $\omega>0$ 可任取充分小的固定常数。具体地，先取 $\zeta,\eta$ 小以吸收 $(a-2+\eta)(\lambda'+\zeta)-(a-2)\lambda'$，然后取 $\gamma$ 足够小使终端新增的 $J t^{C_0}$ 道旧面所引起的固定多项式损失可由 $s^{\omega/3}$ 吸收，最后取 $\beta$ 足够小。终端用权重均值以下的一列即可。原截面进入终端块后只可能碰根的旧面或附加墙，故这些都是所需截面。实际有旧面相交的大室无需在任何子代改列根上的新面为旧面。

写 $y=t^j$。深度 $j$ 处有至多 $y^a$ 乘一个固定多对数的结点，每个结点所占权重至多 $C_{d,J}(2+g)^{dJ}/y$。这一深度的终端顶点数至多 $v$ 乘一个固定多对数，也至多 $y^a s^{1+\lambda'}$ 乘一个固定多对数。较早的中心按自身单形数计，同样符合这两条界。因此本层连同 (3) 的费用至多
$$
       C_{d,J}(2+g)^{dJ}\log^{C_{d,J}}(2+s)
                 s^{(a-2)\lambda'+\omega}
           \min\{v/y,\ y^{a-1}s^{1+\lambda'}\}.
$$
取两项以 $1-1/a,1/a$ 为权的几何平均，最后的最小值至多
$v^{1-1/a}s^{(1+\lambda')/a}$。由定理假设，先使 $\omega$ 小，再按上面的顺序取参数，全部层的期望严格低于 $s^2$ 一个正幂。直线逐份只多固定对数次幂。规模按终端的 $v_R^{2-\tau_0}$ 及沿树的顶点总数界求和，对 $v>s^{1/2}$ 用 $v$ 的任意小幂吸收对数。故三项同时满足。全部抽样只用有限顶点表，取极限及极小极大同 1191 第 4 节。$\square$

<a id="six"></a>

## 5　六维和七维

此时 $a=3$。以各张面为点，相邻为边，得到 $e=c_2(P)$ 条边的图。每张余维三面给出唯一三角形，因此 $v\le 2c_3(P)\le C e^{3/2}$。最后一步可将边从低度端指向高度端，同度打破平局，每点出度至多 $\sqrt{2e}$，将三角形计给其排序最前面的端点。

若 $e\le s^{1+\lambda}$，可取 $u$ 略高于 $3(1+\lambda)/2$。严格不等式化为
$$
                 \frac43(1+\lambda)+\lambda<2,
                     \quad\text{即}\quad \lambda<2/7.
$$
故 $e\le s^{9/7-\epsilon}$ 时，顶点数的条件自动满足。这里并没有覆盖所有六维简单室。

<a id="english"></a>

## English proof

Suppose $c_{a-1}\le s^{1+\lambda}$ and $v\le s^u$ under the strict inequalities of Theorem 1. Clip the actual blocks down to $s^{1+\lambda'}$ vertices, taking $\lambda'$ slightly larger than $\lambda$. Count lower-codimension faces relative to the root and all added walls at once. This gives (2), so Note 1184 keeps the total vertex count nearly linear. Use a second net for test weights on representatives chosen only in the root. Although the resulting core can extend beyond a descendant, it stays in the root and only the added walls are needed to clip it back. Each child receives at most $O_d((2+g)^d/t)$ of the parent mass.

At depth $j$ put $y=t^j$. Total terminal vertex count is bounded both by $v$ and by $y^a s^{1+\lambda'}$, up to logarithms. The mass per node supplies $1/y$. The weighted geometric mean cancels $y$, giving the exponent of Theorem 1 after the terminal cost from Note 1191. In dimensions six and seven the triangle bound in the facet adjacency graph gives the stated special case.
