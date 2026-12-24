# 1320　早期插值只需行内交比和短回路乘积

2026-12-24 UTC · 手册第 2 问 · [真实尺度](951_a_common_horizontal_scale_for_many_late_determinants.md#main) · [齐次线性解](1319_infinitesimal_projective_agreement_and_the_linear_space_of_lifts.md#lift) · [English proof](#english)

<a id="main"></a>

## 1　将插值的两个系数分成两类射影数据

取 951 的早期表。写 $0\le x_v\le1,\ |Y_v|\le1,\ Q=8/w$，每行 $Y$ 与某个仿射函数相差至多 $\tau$。用 $h=m^{o(1)}\to\infty$ 表示 951 第 2–3 节取定的因子。以下先说明在每行跨度足够的任意子表上如何选坐标。

在行 $i$ 取三个指定标号 $a,b,c$，横坐标两两相隔至少 $w$。本节省略行标。写
$$
       A_v=\frac{x_v-x_b}{x_a-x_b},\qquad B_v=1-A_v,\qquad
       p_v=(x_v,1)^{\mathsf T}.
$$
有 $p_v=A_v p_a+B_v p_b$。在 $(A_v/A_c,B_v/B_c)$ 中取绝对值较大的分量作 $\lambda_{iv}$，平局取第一分量。将此向量除以 $\lambda_{iv}$ 记作 $t_{iv}$。于是
$$
       p_v=\lambda_{iv} M_i t_{iv},\qquad
       M_i=(A_c p_a,\ B_c p_b).                                   \tag{1}
$$
$t_{iv}$ 有一项为一，另一项模不超过一。除三个基点外，后者是有序交比或其倒数。三个基点分别对应 $(1,0),(0,1),(1,1)$。因为 $w\le |A_c|,|B_c|\le1/w$，每个位置都有
$$
            w/2\le|\lambda_{iv}|\le w^{-2}.
$$
若 $|x_v-x_z|\ge w$，(1) 的行列式给
$$
                    |\det(t_{iv},t_{iz})|\ge Q^{-7}.                \tag{2}
$$
实际 $|\det M_i|\le w^{-2}$ 即足够。

<a id="cycles"></a>

## 2　树上的公共因子与树外的乘积

在二部关联图每个连通分量取一棵树，根取点侧标号。给点和行分别赋非零实数 $g_v,h_i'$，根的 $g_v=1$，沿树令
$$
         \mu_{iv}=g_v\lambda_{iv}/h_i'=1.
$$
因此每条非树关联的 $\mu_{iv}$ 是该边和树路组成的简单偶圈上 $\lambda$ 的交替乘积，本边指数为 $+1$，其余依次为 $-1,+1,\ldots,-1$。若树的最大深度为 $D$，所有 $g_v,h_i',\mu_{iv}$ 及其倒数均至多 $Q^{O(1+D)}$（按绝对值），每个圈长至多 $2D+1$。

这些乘积对逐点、逐行改变齐次代表不变。更一般地，另取一列每点非零的代表 $p'_v=d_v A p_v$，其中 $A$ 为同一个可逆二阶矩阵。行内基点归一的参数 $t_{iv}$ 不变，新 $M_i'$ 在 (1) 中可取 $d_c A M_i$。于是新 $\lambda_{iv}'=(d_v/d_c)\lambda_{iv}$，圈乘积不变。这包括对所有 $x_v$ 同时作一个分式线性换元后重选有限代表。若精确共线而改用三维齐次点，同行内 $1,x,Y$ 的线性关系与 (1) 一致。此时用同样基点和参数得到的圈乘积对整个平面射影换元也不变，只须各行上的读数仍是射影坐标。未在近似共线时声称任意平面换图严格保留这些量。

<a id="tree"></a>

## 3　可预先取深度很小的森林

在 951 的早期表去掉坏行之后，继续删当前度小于 $m/(2h)$ 的任一侧顶点，直到不能再删。原两段共同修剪后两侧度至少 $m/h$，起初去掉的坏行数至多 $m^3/h^{1850}$。这次追加删除的顶点数少于 $m^3/h^{1700}$。事实上若首次达到这个量级，每个追加顶点向更早删除的异侧顶点至少有 $m/(2h)$ 条边，各边不重复。令 $s=\lceil m^3/h^{1700}\rceil$，所有已删顶点总数至多 $2s$，而
$$
             sm/(2h)> h((2s)^{4/3}+4s)
$$
对充分大的 $m$ 成立，违反关联界。称余图为 $G$。每行短于 $w$ 的跨度至多装 $m/h^{40}$ 项，故三个基点可取，分开左右邻域时长度 $2w$ 的区间至多用三个短区间覆盖。

$G$ 的每个分量取一棵广度优先树。按 948 式 (3)，任意非空同侧子集大小为 $b$，邻居至少有
$$
                     h^{-5}\min(m b,m^{3/2}\sqrt b)
$$
个。从任一点开始反复取邻域，两轮后至少 $m$ 项，继而 $O(1+\log\log m)$ 轮后至少 $m^3/h^{12}$ 项。充分长的最短路上，每隔两倍这个半径加一取点，所得球互不相交。全图至多 $2hm^3$ 个顶点，故最大树深度 $D=m^{o(1)}$ 以内。这些选择全在后面的算术检验之前完成。

<a id="read"></a>

## 4　用两项齐次读取替代仿射插值

令 $q_v=g_v(x_v,1,Y_v)^{\mathsf T}$。同一行选输入 $u,z$，满足 $|x_u-x_z|\ge w$。在 $\mathbb R^2$ 中解
$$
               \mu_{iv} t_{iv}=
                     C_u\mu_{iu} t_{iu}+C_z\mu_{iz}t_{iz}.          \tag{3}
$$
由 (1)，$q_v=C_uq_u+C_zq_z$ 的前两项完全成立。第三项误差至多 $Q^{O(1+D)}\tau$。确实先把 $Y$ 换成本行仿射值，关系精确。三处换回时由 (2) 和解二阶方阵得该误差界。

若每个 $t$ 分量和每个 $\mu$ 都有绝对误差至多 $\zeta$，其中 $\zeta\le Q^{-C(1+D)}$，$C$ 为充分大的绝对常数，则 (3) 的两个解变化至多 $Q^{O(1+D)}\zeta$。由 (2) 及 $|\mu|^{\pm1}\le Q^{O(1+D)}$，分母原有下界，直接用二阶行列式的商即可。已知真实种子的 $q_v$，按同一棵固定深度二输入树读取，终点三项误差至多
$$
                       Q^{O_{\rm depth}(1+D)}(\tau+\zeta).          \tag{4}
$$
若右端充分小于最小 $|g_v|$，再除以第二项即可恢复真实 $x,Y$，只多同类因子。整棵树及终点除法均为固定复杂度有理式。计算种子的 $g_v$ 不在其内，种子三项可直接用真实任意实数。

<a id="english"></a>

## English proof

Use the early graph of 951 with $Q=8/w$, bounded coordinates and vertical errors at most $\tau$. In a row choose three abscissas at mutual distance at least $w$. In the notation of Section 1, divide $(A_v/A_c,B_v/B_c)$ by its larger component in absolute value, breaking ties in favor of the first. Denote this signed component by $\lambda_{iv}$ and the resulting vector by $t_{iv}$. This gives (1), with nonconstant entries of $t$ equal to ordered cross-ratios. The larger component has magnitude between $w/2$ and $w^{-2}$. Taking determinants in (1) gives (2) for separated inputs.

Root a spanning tree of each component at a point, set $g_{\rm root}=1$, and choose point and row factors so that $\mu_{iv}=g_v\lambda_{iv}/h_i'=1$ on tree edges. Every off-tree value is the alternating product on its fundamental cycle, with exponent one on the edge itself. For maximum tree depth $D$ the cycle length is at most $2D+1$ and all factors and reciprocals are bounded by $Q^{O(1+D)}$. Under $p_v\mapsto d_v A p_v$ with one invertible matrix, the row parameters remain fixed and the row matrices transform as $M_i\mapsto d_c A M_i$. Thus $\lambda_{iv}$ changes by $d_v/d_c$, which cancels in cycles. The same holds for exact collinear vectors in dimension three. For approximate rows only the common fractional linear change of abscissas is asserted.

After dropping the bad early rows in 951, iteratively remove vertices of degree below $m/(2h)$. If $s=\lceil m^3/h^{1700}\rceil$ additional vertices were removed, each would have at least $m/(2h)$ edges to earlier deletions. This contradicts the incidence bound in Section 3 on at most $2s$ vertices. The remaining rows have enough spread for the three anchors. By 948 a same-side set of size $b$ has at least $h^{-5}\min(mb,m^{3/2}\sqrt b)$ neighbors. Iteration gives balls of radius $O(1+\log\log m)$ and size at least $m^3/h^{12}$. Packing disjoint balls along shortest paths gives breadth-first trees of maximum depth at most $m^{o(1)}$.

With $q_v=g_v(x_v,1,Y_v)^{\mathsf T}$, solve (3) using separated inputs. The first two coordinates of $q_v=C_u q_u+C_z q_z$ are exact. Replacing the last coordinate by its row affine value and back costs $Q^{O(1+D)}\tau$. By (2) and the bounds on $\mu$, perturbing the entries of $t,\mu$ by $\zeta\le Q^{-C(1+D)}$ costs $Q^{O(1+D)}\zeta$ in the two coefficients, for large enough absolute $C$. Iteration for bounded depth gives (4). Division by the second coordinate costs another such factor when the error is sufficiently small. The three seed entries are arbitrary real inputs. $\square$
