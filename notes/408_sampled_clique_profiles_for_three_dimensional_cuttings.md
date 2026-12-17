# 408　三维任意门槛下按切片相交团计费

2026-12-17 · [English proof](#english) · [单张面](407_single_faces_charged_by_actual_intersecting_cliques.md#main) · [三维通道](268_cuttings_from_the_channels_met_by_input_edges.md#result) · [手册口径](151_handbook47_cuttings_and_exact_subdivisions.md)

<a id="main"></a>

## 1　开缝后的图

三维中有 $n$ 张闭三角形，$m$ 个无序三元组有公共点。$1\le r\le n$，$p=r/n$，$\tau(S,r)$ 用 [185](185_sharp_average_cuttings_and_intermediate_degrees.md#main) 的口径。一般位置固定一个公共竖直方向。对每条原边 $e$，在它的竖直平面中取其余三角形的真截段，不画原边及外框。在穿过 $e$ 的每段上于交点开一个小缺口，删去部分远离所有真段交点及其他端点。以余下的实际段为顶点，两段相交才连边，得 $G_e$，顶点集记为 $V_e$。同一标签的两段没有边。$R$ 独立以概率 $p$ 取每个三角形，同一标签的所有部分一并保留。

对任意事先指定的 $B_e\subseteq V_e$，$u\in B_e$，定义
$$
 \begin{aligned}
 q_h(u;B_e)&=\#\{K\subseteq B_e:u\in K,\ |K|=h,\ K\text{ 为团}\},\\
 t_u(B_e)&=\min\left\{\omega_u(B_e),
        \inf_{h\ge2} h\left(1+p\,q_h(u;B_e)^{1/(h-1)}\right)\right\}.
 \end{aligned}                                                          \tag{1}
$$
$h$ 取整数。$\omega_u(B_e)$ 为含 $u$ 的最大团大小。$h=2$ 已包含相交次数。所有团均用两两真实相交，团中各边的交点可以不同。$t_u$ 可以在不同位置取不同的 $h$。

**定理 1。** 若只看 $B_e$ 的样本子族，最复杂单张面的有向边数 $C(B_e,R)$ 满足
$$
      \mathbb E C(B_e,R)=O\left(p\sum_{u\in B_e}\mathcal A(t_u(B_e))\right).
                                                                         \tag{2}
$$
在全三维问题上，有
$$
 \boxed{\displaystyle
 \tau(S,r)=O\left(r^2+mp^3+
           p^2\sum_e\sum_{u\in V_e}\mathcal A(t_u(V_e))\right).}           \tag{3}
$$
$p=1$ 时左边可以直接取零冲突分割数。若退化输入具有满足相应统一界的一般逼近列，结论照常取极限。

**证明。** 条件于 $u$ 入样。令 $Y$ 为它在所取 $B_e$ 部分中的局部团数。由最大团内部的选择，有
$$
             \mathbb E\binom{Y-1}{h-1}\le p^{h-1}q_h(u;B_e).
$$
因为每个团使用 $h$ 个不同标签。对整数 $y\ge h$，$\binom{y-1}{h-1}^{1/(h-1)}\ge(y-1)/(h-1)$。对小于 $h$ 的部分直接用 $h$，其余用凹性，得 $\mathbb EY\le h(1+p q_h^{1/(h-1)})$。又 $Y\le\omega_u(B_e)$。由 $\mathcal A(2x)\le \mathcal A(x)+O(1)$ 和一阶矩在 $2^j t_u$ 上分段，
$\mathbb E\mathcal A(Y)=O(\mathcal A(t_u))$。代入 [407 式 (1)](407_single_faces_charged_by_actual_intersecting_cliques.md#main) 即为 (2)。

[268](268_cuttings_from_the_channels_met_by_input_edges.md#result) 收取所有开内部遇到 $e$ 的通道上的同侧换线，含不直接对着 $e$ 的部分。每个被计的真交点都在开缝后的同一张面边界上。确实，从通道内一点可走到靠近该交点的指定角，开内部还接到 $e$ 上一点。删去端点竖墙、外框、各缺口均不会截断这条路径。整条 $e$ 可走通，交点附近仍有原来的两条段。一个交点只有常数个角，故 $X_e(R)=O(C(V_e,R))$。代入 268 式 (1) 得 (3)。所用开缝在全表上一次选好，允许同线分离的两段作 [184 §1](184_harmonic_single_faces_and_all_visible_edges.md#single) 的组合保持扰动。退化情形按 [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general) 处理。$\square$

<a id="criteria"></a>

## 2　从切片团回到空间三角形

若存在一份方向使 $\sum_{e,u}\mathcal A(\omega_u(V_e))=O(n^2)$，则全部门槛同时达到目标阶，各门槛可用不同分割。特别地适用于切片团数一致有界的情形。再放宽方向要求，令 $\Omega_j$ 为三维输入中含第 $j$ 张三角形的最大两两相交族大小。每个切片团投回一组三维两两相交的不同三角形，每标签至多出现 $6n$ 次。因此
$$
                  \tau(S,r)=O\left(mp^3+np^2\sum_j\mathcal A(\Omega_j)\right).
                                                                         \tag{4}
$$
原来不交的闭三角形对在足够小扰动下仍不交，所以 (4) 对退化输入同样成立。这里不依赖交图可用多少种颜色染色。只限制 $m$ 并不限制 $\Omega_j$，见 [390 §3](390_slits_and_the_graph_of_true_folds_without_triple_points.md#slab)。

对固定整数 $h\ge2$，若全部 $G_e$ 的 $h$ 团总数为 $O_h(n^2 p^{1-h})$，也有目标阶。只需用 $\mathcal A(t_u)\le O_h(1+p^{h-1}q_h(u;V_e))$ 及每团计 $h$ 次。所有 $V_e$ 合计至多 $6n^2$ 个位置。各个 $p$ 上许可的团数随 $p$ 变化。这项条件还可以只在删去若干部分的剩余图上检查。

<a id="english"></a>

## English proof

Take $n$ closed triangles in three dimensions with $m$ unordered triples having a common point. Let $p=r/n$, $1\le r\le n$. In general position fix a common vertical direction. In the vertical plane of each original edge $e$, omit the owner, the edge and the frame. Cut a small gap in every other triangle section crossing $e$ at that crossing, away from all actual section vertices. Let $G_e$ be the intersection graph of the remaining segments $V_e$. Retain each triangle label independently with probability $p$, including both of its pieces together.

For a predetermined $B_e\subseteq V_e$, let $q_h(u;B_e)$ count the cliques of size $h$ through $u$ in the induced graph and let $\omega_u(B_e)$ be their maximum size, including singletons. Use
$$
 t_u(B_e)=\min\left\{\omega_u(B_e),\inf_{h\ge2}
                  h(1+p q_h(u;B_e)^{1/(h-1)})\right\}
$$
over integers $h$. Given the retention of $u$, its sampled local clique size $Y$ satisfies $\mathbb E\binom{Y-1}{h-1}\le p^{h-1}q_h(u;B_e)$, since a clique uses distinct labels. For $Y\ge h$ the root of order $h-1$ of this binomial coefficient is at least $(Y-1)/(h-1)$. The smaller values cost at most $h$. Concavity now gives $\mathbb E Y\le t_u(B_e)$. Using the bounded increase of $\mathcal A$ on doubling arguments and Markov's inequality at $2^j t_u$, we get $\mathbb E\mathcal A(Y)=O(\mathcal A(t_u))$. Thus [407, (1)](407_single_faces_charged_by_actual_intersecting_cliques.md#main) bounds the expected maximum single-face complexity by $O(p\sum_{u\in B_e}\mathcal A(t_u(B_e)))$.

Every true switch of a channel counted in [268](268_cuttings_from_the_channels_met_by_input_edges.md#result) lies on the boundary of the face containing the whole slit-free reference edge. A path from a point of $e$ inside the open channel reaches the relevant sector arbitrarily close to the switch, even for a lateral extension. Deleting endpoint walls, the frame and the gaps preserves the path while both crossing segments persist locally. Each vertex has bounded multiplicity. The gaps can be fixed before sampling, with disjoint collinear pieces handled as in [184](184_harmonic_single_faces_and_all_visible_edges.md#single). Applying 268 gives
$$
     \tau(S,r)=O\left(r^2+mp^3+p^2\sum_e\sum_{u\in V_e}\mathcal A(t_u(V_e))\right).
$$
At $p=1$ the same bound holds for zero conflicts. Uniform bounds along a generic approximating sequence pass to the limit by [151](151_handbook47_cuttings_and_exact_subdivisions.md#general).

Consequently a single direction with $\sum_{e,u}\mathcal A(\omega_u(V_e))=O(n^2)$ suffices at all thresholds. In particular, if $\Omega_j$ is the maximum size of a pairwise intersecting family of input triangles containing label $j$, the upper bound is $O(mp^3+np^2\sum_j\mathcal A(\Omega_j))$. Each section clique gives such a family, and each label occurs at most $6n$ times. Disjoint pairs stay disjoint under small perturbations. This criterion does not require a coloring. A bound on $m$ alone allows large cliques by [390, §3](390_slits_and_the_graph_of_true_folds_without_triple_points.md#slab).

For any fixed $h\ge2$, a total of $O_h(n^2p^{1-h})$ cliques of size $h$ over all sectional graphs also suffices, by $\mathcal A(t_u)=O_h(1+p^{h-1}q_h(u;V_e))$ and counting each clique $h$ times.
