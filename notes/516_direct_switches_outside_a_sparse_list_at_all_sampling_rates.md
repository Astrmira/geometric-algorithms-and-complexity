# 516　原边的一份稀疏名单，在所有抽样率下集中直接换面

2026-12-18 · [English proof](#english) · [先前按穿越次数的费用](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#main) · [首末接触](515_endpoints_on_a_common_plane_curve_and_the_extreme_contact_interval.md#mark) · [直线测试的侧向版本](462_localizing_direct_and_lateral_switches_at_true_edges.md#main)

<a id="main"></a>

## 1　先给所有子样本同时成立的界

$n$ 张三维三角形取 [268](268_cuttings_from_the_channels_met_by_input_edges.md#result) 的一般位置。$S$ 是标签子集，大小 $s$。只在 $S$ 中的原边 $e$ 上计费。在其竖直切片中略去本标签，截段开部真横穿点 $v$ 的横坐标在 $e$ 的开投影内，且它与同列 $e$ 上点之间的开竖段不遇任何其他在场截段，就计一次直接换面。按 $e$ 和定义 $v$ 的无序对计重。记 $\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$。

**定理 1。** 对任意整数 $D\ge1$，可仅按全体原边和 $D$ 选一张标签对图 $B_D$，使
$$
 \Delta(B_D)=O(n/D),\qquad |B_D|=O(n^2/D).
$$
对任意 $S$，定义对不在图上的直接换面至多
$$
                  O\big(s^2\mathcal A(\min(D,s))\big).              \tag{1}
$$
同一张图可用于所有满足一般位置的观察方向。还有更强的位置结论。除去 (1) 所允许的次数后，每一次留下的换面都能从 $v$ 沿两条定义截段各走到一个真端点，沿途两条闭段全在同一个三维开室中。下文给出这些开室。

<a id="list"></a>

## 2　图与单张切片

据 [Guth 定理 0.3](https://arxiv.org/pdf/1410.8871#page=2)，对 $3n$ 条原边支撑直线，存在次数不超过 $D$ 的非零实多项式 $f$，使 $\mathbb R^3\setminus Z(f)$ 的每个连通分支至多遇 $O(n/D^2)$ 条支撑。这些分支称为开室。将各有一条**原边**遇同一开室的两个不同标签连边。一条原边或者全在零集上，或者至多遇 $D+1$ 个开室。每个标签沿三条边得到的邻居合计 $O(n/D)$ 个。

固定 $e$。先设 $g=f|_{P_e}$ 非恒零，$P_e$ 是其竖直平面。取横坐标沿 $e$ 的投影，高度为相对 $e$ 的有向差。分别处理上下两向。将其余标签的真实截段限制到 $e$ 的横区间和非负高度。各留至多一段。计费点避开三条裁剪边界，直接换面在相应的下包络上。

对一条定义段，若存在一个原端点使到 $v$ 的闭子段不遇 $Z(g)$，且这段包含在裁剪后留存的段中，就称这一侧可达。若两条定义段都可达，它们各自选出的路径共用 $v$，所以两个真端点及全部路径都在同一开室中。这两个标签必在 $B_D$ 中。

若至少一条定义段不可达，它在 $v$ 两侧的裁剪端点逐个满足以下之一。

* 端点在裁剪边界上。
* 端点是原端点，且从端点至 $v$ 的闭段遇 $Z(g)$。

用三条裁剪边界的积 $L$，取 [515 §3](515_endpoints_on_a_common_plane_curve_and_the_extreme_contact_interval.md#level) 的 $P=L g(g^2-\eta^2)$。故 $v$ 严格位于这一条段的首末接触点之间，即便 $g(v)=0$ 或 $g$ 在这条段上恒零。由 [515 推论 2](515_endpoints_on_a_common_plane_curve_and_the_extreme_contact_interval.md#mark)，本表全部这些换面仅
$$
                        O\big(s\mathcal A(\min(D,s))\big).
$$
不必控制有多少支撑直线全在零集上，也没有一条截段按 $D$ 个交点重复付费。

<a id="plane"></a>

## 3　整张切片落在零集上的情形

不同原边的竖直平面互异。凡 $f|_{P_e}$ 恒零，该平面的线性方程整除 $f$。至多 $\min(D,3s)$ 张样本切片如此，每张直接使用三阶包络界 $O(s\mathcal A(s))$。因为
$$
                    \min(D,s)\mathcal A(s)=
                              O\big(s\mathcal A(\min(D,s))\big),
$$
这些切片的总和也满足 (1)。例如 $D<\sqrt s$ 时用 $\mathcal A(s)=O(\sqrt s)$，其余用 $\mathcal A(D^2)=O(\mathcal A(D))$。普通切片至多 $3s$ 张，定理得证。$\square$

<a id="weight"></a>

## 4　无需给 $D$ 限定抽样率

在 [389 式 (1)](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#main) 中，$p=r/n,\ 1\le r\le n$，按每个原边和交点的遮挡个数 $h(v)$ 给定义对累加 $p^3(1-p)^{h(v)}$ 得 $z_{ij}$，约定 $0^0=1$。由定理 1，
$$
          \boxed{\displaystyle\sum_{\{i,j\}\notin B_D} z_{ij}
                     =O\big(r^2\mathcal A(\min(D,r))\big).}         \tag{2}
$$
确实，独立入样后要求原边标签及两定义标签都在，而所有遮挡都不在，概率正是该权重。对 (1) 取期望。$\mathbb E s^2\le r+r^2$，若 $D>r$ 则把 $s\le 4r$ 和上尾分开。上尾上用 $O(s^3)$，由二项分布的指数尾界其期望为 $O(r^2)$。

因而在给定任意固定 $\epsilon>0$ 时，可让每张三角形的名单长度不超过 $\epsilon n$，余下总费用 $O_\epsilon(r^2)$。随 $\epsilon$ 减小时，式 (2) 只付一个 $\mathcal A(1/\epsilon)$ 因子。这里对比 [389](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#main) 省去了按曲面次数线性增长的截断费，同时允许 $D$ 与 $r$ 独立。

**适用边界。** 加上 [269 式 (3)](269_pricing_slice_channels_and_lateral_switches.md#application) 可给切割数上界，其中仍有名单内直接换面和侧向项。上述开室只用于确定图和两段路径。要把这些路径用于实际的三维分割，还须控制开室在三角形上产生的曲边及其填充费用。

[有理数复算](../experiments/verify_extreme_contacts_on_clipped_traces.py)用直线和抛物线之并作零集，在 235 张非空切片中检查 1,338 个真交点和 27,396 次子样本可见换面。其中 239 个交点恰在零集，71 份段记录的支撑全在零集。复算用介值定理在每个真正的等值接触内侧找有理点，核对更短的保留区间仍能覆盖要计的位置。它不检验 Guth 分割定理。

<a id="english"></a>

## English proof

### One graph for all subsets and all sampling rates

For $n$ triangles in the general position of [268](268_cuttings_from_the_channels_met_by_input_edges.md#result), take a subset $S$ of $s$ labels. Count direct switches on original edges of triangles in $S$. In the vertical plane $P_e$ of such an edge remove its own label. A proper crossing $v$ of two other traces is counted if its abscissa is interior to the projection of $e$ and the open vertical segment joining it to $e$ misses every other present trace. Count by edge and unordered defining pair.

**Theorem.** For each integer $D\ge 1$ the original edges alone determine a choice of a graph $B_D$ of maximum degree $O(n/D)$ and size $O(n^2/D)$. Simultaneously for every subset $S$ and every generic viewing direction, the number of direct switches with defining pair outside the graph is
$$
                      O\big(s^2\mathcal A(\min(D,s))\big).
$$
Here $\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$. Apart from this many exceptions, each switch has a path along each of its two defining traces to a genuine endpoint, with both closed paths in a common open cell.

**Proof.** Apply [Guth's Theorem 0.3](https://arxiv.org/pdf/1410.8871#page=2) to the $3n$ edge lines. A nonzero polynomial $f$ of degree at most $D$ gives open complementary cells meeting $O(n/D^2)$ such lines each. Join labels when actual edges of the two labels meet a common open cell. Each original edge meets at most $D+1$ cells, including zero cells if contained in the zero set. This proves the degree and size bounds.

Suppose $g=f|_{P_e}$ is nonzero. In the two directions separately use signed vertical distance from the supporting line of $e$ and clip traces to nonnegative height and the horizontal domain of $e$. There is at most one remaining segment per label. Direct switches occur on the lower envelope away from the three clipping lines. If in both defining segments one can reach a genuine endpoint from $v$ along a closed portion of the clipped segment avoiding $Z(g)$, the two paths meet at $v$ and certify a common open cell.

Otherwise, for one segment and on each side of $v$, the clipped endpoint is on a clipping line or the closed portion to it meets $Z(g)$. With $L$ the product of the three clipping lines, use $P=L g(g^2-\eta^2)$ as in [515](515_endpoints_on_a_common_plane_curve_and_the_extreme_contact_interval.md#english). This puts $v$ strictly between the first and last contacts on that segment, even for $g(v)=0$ or a contained segment. The retained-interval bound of 515 gives $O(s\mathcal A(\min(D,s)))$ such switches in this slice. No segment is charged for its individual roots.

At most $\min(D,3s)$ slices have $g$ identically zero, since the planes are distinct and each contributes a linear factor of $f$. Each has the ordinary $O(s\mathcal A(s))$ bound. For $D<\sqrt s$ use $\mathcal A(s)=O(\sqrt s)$, and otherwise use $\mathcal A(D^2)=O(\mathcal A(D))$. Their total cost is within the claimed bound. There are at most $3s$ other slices. $\square$

**Sampling.** In the notation of [389](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#main), for $p=r/n,\ 1\le r\le n$ one has
$$
                  \sum_{\{i,j\}\notin B_D}z_{ij}
                      =O\big(r^2\mathcal A(\min(D,r))\big)
$$
without a relation between $D$ and $r$. Indeed $p^3(1-p)^{h(v)}$ is the probability of sampling the edge label and both defining labels and omitting all blockers. Take expectations in the subset bound. Use $\mathbb E s^2\le r+r^2$ and for $D>r$ separate $s\le 4r$ from the binomial tail, on which even $O(s^3)$ contributes $O(r^2)$ in expectation.

For $0<\epsilon<1$ one may keep at most $\epsilon n$ neighbors per triangle and spend $O(r^2\mathcal A(1/\epsilon))$ outside the graph. Direct switches within the graph and lateral switches remain in [269](269_pricing_slice_channels_and_lateral_switches.md#application). The open cells certify paths. Using them for a spatial subdivision would require controlling the cost of their curved boundaries on the triangles.

The [rational check](../experiments/verify_extreme_contacts_on_clipped_traces.py) tests 1,338 crossings and 27,396 visible occurrences in subsamples of 235 slices, with 239 crossings on the zero set and 71 contained supports. It brackets the level contacts from the inside and checks coverage using the shorter intervals. The partition theorem is an external input.
