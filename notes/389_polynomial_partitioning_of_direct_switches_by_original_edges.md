# 389　按原边作多项式分割，集中直接换面的三角形对

2026-12-17 · [English proof](#english) · [直接和侧向](269_pricing_slice_channels_and_lateral_switches.md#application) · [平面引理](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#main) · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md#sources)

<a id="main"></a>

## 1　一份三角形对名单，适用于全部原边和样本

$n$ 张三角形取 [268](268_cuttings_from_the_channels_met_by_input_edges.md#result) 的一般位置，固定一般竖直方向。$1\le r\le n$，$p=r/n$。对每条原边 $e$，在其竖直平面 $P_e$ 中略去自己的三角形。在投影落入 $e$ 开部的截段横穿点 $v$ 处，数从 $e$ 同列点至 $v$ 之间开竖段上的**其他**三角形个数 $h(v)$。写
$$
 z_{ij}=p^3\sum_{e,v\ {\rm defined\ by}\ i,j}(1-p)^{h(v)},
 \qquad Z=\sum_{i<j}z_{ij}=p\sum_e\mathbb E D_e(R),              \tag{1}
$$
其中 $R$ 以概率 $p$ 独立抽标签，约定 $0^0=1$。最后的等号来自 [269](269_pricing_slice_channels_and_lateral_switches.md#application)。每一对 $i,j$ 使用无序计数。

对正整数 $D,u$，取一条严格凸的单值代数图，定义在一个区间上，满足某个次数至多 $D$ 的非零多项式方程。取它的至多 $u$ 条非竖直弦，支撑互异且无三线共点，以 $x(\mathcal C)$ 记这些弦的单独下包络上的真换线数。定义
$$
 \zeta_D(u)=1+\sup_{1\le|\mathcal C|\le u}x(\mathcal C)/|\mathcal C|,
$$
空上确界取零。由三阶序列上界 $\zeta_D(u)=O(1+\alpha(u))$，这里不假定有线性弦界。

**定理 1。** 对整数 $1\le D\le r^{1/3}$，存在只依赖原边和 $D$ 的三角形对集合 $B_D$，满足
$$
 \boxed{|B_D|=O(n^2/D),\qquad
             \sum_{\{i,j\}\notin B_D} z_{ij}
                         =O(r^2 D\,\zeta_D(\lceil4r\rceil)).}    \tag{2}
$$
常数绝对。可同时让名单适用于各个 $r\ge D^3$。这个结论只估计直接换面。即使所有弦界线性，也还要处理名单内的集中项和侧向延伸。

<a id="cells"></a>

## 2　全局名单与落在零集上的端点

由 [Guth 的代数簇分割定理](https://arxiv.org/pdf/1410.8871#page=1)，对全部 $3n$ 条原边支撑直线，有次数至多 $D$ 的非零实多项式 $f$，使 $\mathbb R^3\setminus Z(f)$ 的每个连通分支遇到 $O(n/D^2)$ 条直线。一条不全在零集的直线至多经过 $D+1$ 个分支。将**各有一条原边支撑线遇到同一个开分支**的所有异标签对收入 $B_D$。各分支的直线数之和是 $O(nD)$，乘最大数即得名单大小。这里无须用这些分支真的切开空间来造单形。

另加一条开稠密条件。任取 $(D+1)^2$ 个不同标签，各选一条原边，其支撑不同时落在任何次数至多 $D$ 的非零多项式的零集中。确实，限制多项式到这些直线是系数上的线性映射，满列秩只需一个子式非零。对所选各边可分别指定为平行第一坐标轴的直线，另两坐标取 $(D+1)\times(D+1)$ 格点。逐次插值给出单射，故坏集是真代数子集。只需交有限多个开稠密集。于是总共只有 $O(D^2)$ 条原边支撑可能整条包含在 $Z(f)$。若原来只满足 268 的严格一般位置条件，可先在保持所有有限截段、相交、遮挡次序不变的邻域内如此扰动，再把名单按原标签取回。名单的大小和 (1) 都不变。无需将分割多项式本身取极限。

若 $f|_{P_e}\equiv0$，就把这一整表单列。平面互异，至多 $D$ 份。每份的期望直接换线数至多 $O(r^2)$，在 (1) 中共付 $O(pDr^2)$。其余表中标记下列特殊标签。

* 真实截段支撑线在零集内。各表至多 $D$ 条，因二维限制的不同直线因子至多 $D$ 个。
* 真实截段有原端点在零集内。落在整条包含的原边支撑上至多 $O(nD^2)$ 次。其余原边各只有 $D$ 个可能零点。每个零点投影至多在两条原边支撑投影上，因为一般方向下无三线共点。

故各表的特殊标签数 $b_e$ 满足 $\sum_e b_e=O(nD^2)$。裁到 $e$ 的横区间或在与 $e$ 相遇处截断产生的端点在下文另作边界处理。

<a id="slices"></a>

## 3　每份切片的费用

对上下方向分别以相对 $e$ 的有向高度为 $z$。只用 $z>0$ 和 $e$ 的开横区间。每个标签至多留一条段，直接换面就是这些段下包络的真横穿。取样本中的其他标签数 $u$，特殊入样数 $b$。$u>4r$ 时按 $u^2$ 计，期望 $O(r)$。例如固定一对入样后用其余标签的二项上尾，得到 $O(r^2 e^{-c r})$，调整常数覆盖小 $r$。

以下 $u\le4r$。特殊段单独的包络有 $O(1+b\log(2+r))$ 个区间，可用三阶序列界或按端点分块。由 [388 的合并规则](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#main)，所有涉及特殊段的换线只需 $O(1+u+b\log(2+r))$。删去特殊段不会破坏其余原有的可见横穿。

**分列。** 在 $P_e$ 上将 $f$ 的限制加上因子 $z$，去重并拆出竖直因子。以 $O(D^2)$ 根竖线分列，使各开列内零集是一批两两不交的连续单值图，分别严格凸、严格凹或仿射。

为此取竖直因子的位置、其余乘积关于 $z$ 的首项系数和判别式的实根。去重后判别式不恒零，在相邻分点之间各实根解析且次序不变。对每个非竖直不可约因子 $g$ 再取它与
$$
      g_{xx}g_z^2-2g_{xz}g_xg_z+g_{zz}g_x^2
$$
关于 $z$ 的结式的实根，略去恒零的结式。若结式恒零，该因子整除曲率分子，有实解析图段时其二阶导数恒零，只可能是直线因子。按行列式次数，判别式和各结式的总次数是 $O(D^2)$。加入 $e$ 两端所在的竖线即可。

由 [388 定理 1](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#main)，所有涉及跨列段的换线合计 $O(u+D^2\log(2+D))$。删去跨列段。剩下的真换线在开列内，落在零集上的至多 $O(Du)$，由逐段代入可见。

**带内。** 余下各段裁到各开列中零集分出的正高度开带，总共 $O((D+1)u)$ 片。由 [388 推论 3](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#chords)，除去
$$
                      O(Du\,\zeta_D(\lceil4r\rceil))
$$
次换线，剩下每次的两段各有一个原端点在该开带内部。确实，严格凸下界上每条支撑至多有一条两端落在下界的弦。同一带内弦数至多 $u$。$z=0$ 和两列端均非开带内部，故所说端点必在真实三角形的原边上。整条开带连通且不遇 $Z(f)$，两条原边支撑从而遇到同一个三维开分支。这对标签已在 $B_D$ 中。

最后用 $\mathbb E u\le r$，$\mathbb E b=p b_e$。特殊入样的对数项对 (1) 的贡献为
$$
   O(p^2 nD^2\log(2+r))=O(r^2),
$$
因为 $D^2\log(2+r)=O(r)$ 且 $r\le n$。分列的固定费用也只贡献 $O(r^2)$，其余相加得到 (2)。$\square$

[有限核验](../experiments/verify_direct_switches_and_fold_cuts.py)在 96 份截段表上枚举 12,288 个子样本，重建包络并检查 1,521 项遮挡深度概率，另按列与抛物线开带确定可见横穿的来源。该程序不验证分割多项式的存在。

**与已有问题的关系。** [Nivasch 关于圆和抛物线内区的研究，§§1.3–1.6](https://arxiv.org/pdf/1503.03462#page=6)讨论了这类弦的下包络与内区序列的关系。这里允许次数有界的一般严格凸代数图，只数下包络上的真实横穿。定理不需要把这两个极值函数等同。

<a id="english"></a>

## English proof

Use the general position and vertical direction of [268](268_cuttings_from_the_channels_met_by_input_edges.md#result) for $n$ triangles. Set $p=r/n$, $1\le r\le n$. In the vertical plane $P_e$ of each original edge $e$ omit its own triangle. For each crossing $v$ of two true traces $i,j$ horizontally over the open edge, let $h(v)$ count other labels strictly between $v$ and $e$ in its vertical fibre. By [269](269_pricing_slice_channels_and_lateral_switches.md#application), summing the weights $z_{ij}$ of (1) over unordered pairs gives $Z=p\sum_e\mathbb E D_e(R)$, the direct term for independent Bernoulli sampling. Use $0^0=1$.

Let $\zeta_D(u)$ be one plus the supremum of the number of proper lower-envelope switches per chord, over sets of one to $u$ nonvertical chords of a single strictly convex algebraic graph on an interval. The graph satisfies a nonzero polynomial equation of degree at most $D$. Supports are distinct with no triple concurrence. An empty supremum contributes zero. The order-three bound gives $\zeta_D(u)=O(1+\alpha(u))$.

**Theorem 1.** For each integer $1\le D\le r^{1/3}$ there is a list $B_D$ of $O(n^2/D)$ triangle pairs such that
$$
           \sum_{\{i,j\}\notin B_D}z_{ij}
                         =O(r^2D\,\zeta_D(\lceil4r\rceil)).
$$
The constants are absolute. One list suffices for all reference edges, samples and rates with $r\ge D^3$.

**Spatial partition.** Apply [Guth's partition theorem](https://arxiv.org/pdf/1410.8871#page=1) to the $3n$ supporting lines of the original edges. Some nonzero polynomial $f$ of degree at most $D$ leaves at most $O(n/D^2)$ lines meeting any one connected component of $\mathbb R^3\setminus Z(f)$. A line meets at most $D+1$ such components. Put two distinct labels on the list as a pair if each has an edge support meeting the same open component. The sum of the line counts is $O(nD)$. Multiplication by the largest count proves the size bound.

Impose the additional open dense condition that no choice of one edge from each of $(D+1)^2$ distinct labels has all its supporting lines in a degree-at-most-$D$ zero set of a nonzero polynomial. For a fixed choice the linear restriction map on coefficients can be made injective by using parallel lines in the first coordinate direction above a $(D+1)\times(D+1)$ grid in the other two coordinates. Interpolate twice. Thus a maximal minor is not identically zero. Take the intersection of the finitely many open dense sets. At most $O(D^2)$ edge supports can now lie on the zero set. Under the original strict general position assumptions a sufficiently small perturbation preserves every trace incidence and obstruction order entering (1). Transfer the list back by labels, without taking any limit of partition polynomials.

At most $D$ distinct planes $P_e$ have identically zero restriction. Use the trivial expected $O(r^2)$ crossing bound for each, contributing $O(pDr^2)$. In every other table mark a label exceptional if its trace support is in $Z(f)$ or an original endpoint of the trace is on $Z(f)$. At most $D$ supports per table are line factors. Endpoints on wholly contained original lines contribute $O(nD^2)$ incidences over all tables. Each other edge has at most $D$ zeros. Each zero projects onto at most two projected edge supports by general position. Hence the counts $b_e$ of exceptional labels sum to $O(nD^2)$.

**Slicing.** For each sign use positive signed height $z$ relative to $e$ over its open horizontal domain. There is at most one segment per label. Direct switches are precisely the proper lower-envelope crossings. Write $u$ for the number of sampled other labels and $b$ for the number of sampled exceptional labels. When $u>4r$ the expected contribution is $O(r)$, by conditioning on a pair being sampled and using a binomial tail on the rest. Otherwise all switches involving exceptional labels cost $O(1+u+b\log(2+r))$ by the envelope bound on these labels and [388, merging](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#main). Delete them. Surviving visible crossings stay visible.

Include $z=0$ in the zero set of the restriction and remove repeated factors. Split into $O(D^2)$ vertical columns on which the branches are disjoint ordered graphs, each strictly convex, strictly concave or affine. Indeed, split at vertical factors, real zeros of the leading coefficient and discriminant in $z$ of the remaining product, and the horizontal ends of $e$. The discriminant is nonzero as a polynomial. The real roots between cuts are analytic in $x$. For each irreducible nonvertical factor $g$ split also at real zeros of its resultant in $z$ with
$$
              g_{xx}g_z^2-2g_{xz}g_xg_z+g_{zz}g_x^2 .
$$
An identically zero resultant means that $g$ divides this numerator. A real graph branch would then be affine, forcing a line factor. The degrees of all these univariate polynomials sum to $O(D^2)$ by their determinant formulas.

By [388, Theorem 1](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#main), switches involving segments crossing any column cut cost $O(u+D^2\log(2+D))$. Delete these segments. Remaining proper switches are in open columns. At most $O(Du)$ lie on the zero set by restriction to each line.

Clip to the open positive-height bands between successive graphs, including the top band. There are $O((D+1)u)$ fragments in total. By [388, Corollary 3](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#chords), with $O(Du\,\zeta_D(\lceil4r\rceil))$ exceptions both participating fragments have an original endpoint inside the same open band. Indeed each support gives at most one chord per strictly convex lower branch. An interior endpoint can come neither from $z=0$ nor from clipping to the horizontal domain of $e$. It lies on a true original edge. The band is connected and disjoint from $Z(f)$, so the pair is on the list.

Use $\mathbb E u\le r$ and $\mathbb E b=p b_e$. The total exceptional logarithmic contribution after multiplication by $p$ is $O(p^2 nD^2\log(2+r))=O(r^2)$ since $D^2\log(2+r)=O(r)$ and $r\le n$. The fixed column costs are also $O(r^2)$ in total. This proves the asserted bound. $\square$

[Nivasch, §§1.3–1.6](https://arxiv.org/pdf/1503.03462#page=6) discusses the relation between envelopes of chords and inner-zone sequences for a circle or parabola. The bound here allows general strictly convex algebraic graphs and needs no identification of the two extremal functions. Even linear chord bounds would leave the listed pairs and the lateral switches to be handled.
