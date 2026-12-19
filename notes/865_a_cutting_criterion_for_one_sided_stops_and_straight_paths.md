# 865　单侧蓝开缝与红接触的路径判据

2026-12-19 · [English proof](#english) · [过墙](827_the_sharp_three_dimensional_bound_with_bounded_cycle_rank_per_component.md#path) · [整组情形](857_cuttings_after_opening_contacts_supported_by_one_group_of_columns.md#main) · [两个条件](860_cutting_part_of_a_blue_contact_from_a_single_original_end.md#main) · [分片](864_transfers_and_scans_after_one_sided_horizontal_cuts.md#main)

<a id="main"></a>

## 1　三维附加费用

用一般位置下 782 的三维抽样。$N=r^2+m(r/n)^3$。在两端的长列曲面上取满足 860 外侧条件和读回条件的组内选线 $T$。在删单行段后的长段红接触图上取任意反馈集 $F$，沿用 864 的实际费用 $L'(c)$。

**定理 1。** 对任意固定 $0<\eta\le1$，可达到第 7 问要求的避让、覆盖与冲突条件，四面体数至多
$$
 \boxed{O_\eta\left(N+\mathbb E\left[
       \sum_{(G,t)\in T}(1+d_G+r_t)^\eta+
                          \sum_{c\in F}L'(c)\right]\right).}      \tag{1}
$$
选择可依赖样本。可在若干整分支上使用上述估计，其余另选方法，中间部分只计一次。

**证明。** 按 864，在开缝后用 855、856 处理每个长段图以上的部分，853 归还各段下方至原列图，631 切原中间部分。单行段图就是真高度。对任何新共墙，沿各自的原闭层取体。所有满维父体按 635 第 4 节和 814 的对应规则切完，开部避开 $L$，至多遇 $n/r$ 个实际标签。普通竖线上的逐次下降给出无交叠和闭覆盖。合计取期望，取一次不超过期望的实现。外部和极限按 151，若对退化输入使用条件性结论，要在趋近的一般位置输入上能一致地满足相应界。$\square$

<a id="paths"></a>

## 2　何时只要控制水平方向的前进

在取 $F$ 以前，列出下列路径。每条路径进入中间的每只段时从一面红侧进入，从另一面红侧离开。路径的两个端点处不用此限制。

* 每条极大行，沿其完整宽度依次列出经过的组间红接触，权 $1+\omega(\rho)^2$。
* 对 $\Omega'_R$ 中每一对实际非真面交线的每一连通段，列出它依次横过的 $\Sigma'_c$，权 $\mu_i\mu_j$。

**推论 2。** 若每条这样的路径至多用 $k$ 道 $F$ 中的接触，式 (1) 可写为
$$
                            O_\eta((1+k)M_\eta).                 \tag{2}
$$
也允许在给定原表与 $T$ 后，每条路径穿过红切口的条件期望至多 $k$。特别地，可以只在抽象长段图上对所有从相反侧进出的简单路径检验。

**证明。** 由 853、864，两类路径的总权期望为 $O_\eta(M_\eta)$。每条极大行直通。对第二类，从一次严格穿越向两端走。段的整个投影凸，在其内只要没有离开余域，交线保持严格位于段图和真屋面之间。原组内部的红分隔不再是出口。蓝侧和角上厚度零，故下一次离开只能从相反侧出去。按 856、864 的严格过墙判据，这次必横过另一道子接触，除非连通段已经结束。普通行界两岸继续时仍在同一接触内部。若严格穿越恰是交段端点，在余域中局部延长支撑线确定两岸。直线不能重复进入同一凸段投影。故接触序列为所述简单路径。

每条接触的 $L'$ 不超过经过它的路径总权，因为逐红单位的真屋面权不超过所在行权，交对计入路径。照 827 在给定表上先对 $F$ 取期望，再按路径求和，即得 (2)。$\square$

这里 $k$ 控制的是路径所遇切口数，即使有许多环共处一只分支，也无需逐分支限制总环数。

<a id="english"></a>

## English proof

In the three-dimensional sampling of 782 put $N=r^2+m(r/n)^3$. Select group cuts $T$ on both surfaces satisfying the exterior and reading conditions of 860. On the red contact graph of the remaining long pieces choose any feedback set $F$, using the actual charges of 864.

**Theorem.** For fixed $0<\eta\le1$ there is a cutting with the required coverage, avoidance and conflicts and size
$$
      O_\eta\left(N+\mathbb E\left[
        \sum_{(G,t)\in T}(1+d_G+r_t)^\eta+
                                  \sum_{c\in F}L'(c)\right]\right).
$$
Selections can depend on the sample and can be restricted to whole components.

Indeed apply 864, using 855 and 856 above the piece graphs, 853 down to original column graphs and 631 for the original middle. Height-one graphs are already at the true roof. Work in the original closed layers on each bank. Section 4 of 635 and the corresponding interpolation in 814 give disjoint open interiors avoiding $L$ and meeting at most $n/r$ actual labels each. Descent on generic verticals gives closed coverage. Sum and choose a realization no larger than the expectation. Use 151 for exterior and limits, requiring uniform conditional bounds along any perturbations used. $\square$

**Path criterion.** Before choosing $F$, use the maximal rows of weight $1+\omega(\rho)^2$ and each connected portion in $\Omega'_R$ of an actual nontrue pair intersection, with product weight. List the strict intergroup crossings in order. If each such path meets at most $k$ selected contacts, or at most $k$ in conditional expectation given the original table and $T$, the bound becomes $O_\eta((1+k)M_\eta)$.

The expected total path weight is $O_\eta(M_\eta)$ by 853 and 864. Each row goes straight through. Starting from a strict pair crossing, the line stays strictly between the piece graph and true roof as long as it is in the convex piece projection and the same residual segment. Internal original separators are no longer exits. Blue sides and corners have zero thickness, so the next exit is on the opposite red side. The strict crossing argument of 856 and 864 supplies the next subcontact unless the segment ends. At an internal row boundary with both pieces continuing the contact continues. At an endpoint in the open residual domain extend the supporting line locally to identify the two banks. A convex projected piece cannot be entered twice. Thus it suffices to check all simple paths entering and leaving intermediate vertices on opposite sides. As in 827, $L'(c)$ is at most the total weight through $c$. Sum over paths after the conditional expectation. $\square$
