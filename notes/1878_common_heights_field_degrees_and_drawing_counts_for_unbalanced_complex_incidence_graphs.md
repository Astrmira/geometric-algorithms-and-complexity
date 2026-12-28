# 1878　不平衡复点线图的共同高度、域次数与画法数

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [生成](1877_simultaneous_cuts_of_complex_incidence_graphs_and_generation_from_one_balanced_block.md#main) · [平衡高度](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#main) · [画法数](1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#main) · [实表版本](1871_passing_a_common_field_from_a_balanced_block_to_an_unbalanced_table.md#main) · [有限核验](../experiments/handbook_20261223/complex_curves_jets_and_nested_cuts.py) · [English proof](#english)

<a id="main"></a>

## 1　对选定子图的每一份画法同时成立

给有单射复射影点线画法的标号图，允许额外关联。令
$$
 I=(NJ)^{2/3},\quad a=\min(I/N,I/J),\quad M=\max(I/N,I/J),
                      \quad L=\log a,\quad R(a)=L\log\log L/\log L .
$$
其中 $N,J$ 是两侧大小。设 $a\to\infty,\ a\ge(\log(4M))^{1000}$，指定关联至少 $\Delta I$，$0<\Delta\le1,\ \Delta=a^{-o(1)}$。

**定理。** 可以由图固定一个诱导子图，两侧标号与旗数分别至少为 $(\Delta/C)^C$ 倍的 $N,J,I$，使该子图自身的全部单射复画法均在任意四点标架归一后为代数坐标，且
$$
                 \boxed{\quad \max_z h_0(z)\le M^{o(1)} .\quad}     \tag{1}
$$
高度为绝对对数射影高度。再令 $F=C_1(1+\log(1/\Delta)+\log(2+L))$。按共同射影变换识别的画法总数、每一份归一后的共同坐标域次数都至多为
$$
                   \exp\!\big(C L(F/L)^{1/4}
                                      \exp(C(F/L)\log L)\big).      \tag{2}
$$
特别地，$\log(1/\Delta)\le c R(a)$ 时两者都至多为 $a^{o(1)}$。常数绝对。无需任何实点线表示。

**证明。** 对偶后按 [1877](1877_simultaneous_cuts_of_complex_incidence_graphs_and_generation_from_one_balanced_block.md#main) 取 $H$，再用 [1873](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#main) 在其中取平衡临界图 $G$。两侧均至少 $(\Delta/C)^C a^3$，故线侧超过 $a^{2.8}$ 个标号。$G$ 的每份画法满足高度 $a^{o(1)}$ 与 (2)，常数取足够大。由 $G$ 出发生成 1877 式 (1) 指定的轮数，取所得顶点的诱导图。它具有所需规模。

任一画法都限制为 $G$ 的画法。限制在射影类上是单射，因为每次用两个不同的已知邻居已唯一决定新列。每次叉积在同一域内，最大高度加一至多扩大固定倍，合计放大因子为
$$
                  \exp O(1+\log\log(4a)+\log M/\log a)=M^{o(1)} .
$$
最后换标架或取对偶只需有界次域运算，见 [1853 第 2 节](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#main)。这证明 (1) 和 (2)。$\square$

<a id="seven"></a>

## 2　七点条件下的直接后果

取 [1871 第 2 节](1871_passing_a_common_field_from_a_balanced_block_to_an_unbalanced_table.md#deficit) 的遗传七点条件，允许每点在给定复邻域中任选位置。即对 $m^{3+o(1)}$ 个标号中的任意至少 $m^{2+\eta}$ 个，$\eta>0$ 固定，扰动后仍能选出一个四点标架和三点，使按该标架归一且各列以最大模分量归一的三点行列式满足
$$
                         0<|\det|\le\exp(-m^{1-o(1)}) .
$$
任取 $N\ge m^{2+\epsilon}$ 个这样的标号，扰动后相异，任取 $J$ 条互异复直线。若第 1 节的规模条件成立，则精确关联总数小于
$$
                             I\exp(-cR(a)).
$$
否则以上述右侧取密度应用定理。由 $M\le N\le M^3$ 有 $\log m\asymp\log M$。所留点至少 $m^{2+\epsilon/2}$ 个。在所得数域内该非零读数及倒数均有绝对对数高度 $M^{o(1)}$。指定嵌入的权至少为域次数的倒数，故读数的模至少 $\exp(-a^{o(1)} M^{o(1)})$，矛盾。

此处不要求原位置有实坐标，也无需复点接近实点。[1872 第 1 节](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#main) 已为第二问的实际早段微扰验证七点条件，可直接代入。本结论仍对**精确关联**计数。把窄带异常多的旗转成精确关联，以及把域次数的次幂范围从 $cR(a)$ 扩到任意 $o(\log a)$，仍是两个不同的问题。

---

<a id="english"></a>

# Common heights, field degrees and drawing counts for unbalanced complex incidence graphs

## 1. Simultaneous bounds for every drawing of a fixed subgraph

Take a labeled graph admitting an injective complex projective point-line drawing, allowing extra incidences. For side sizes $N,J$ put
$$
 I=(NJ)^{2/3},\quad a=\min(I/N,I/J),\quad M=\max(I/N,I/J),
                     \quad L=\log a,\quad R(a)=L\log\log L/\log L .
$$
Suppose $a\to\infty,\ a\ge(\log(4M))^{1000}$ and there are at least $\Delta I$ prescribed incidences with $0<\Delta\le1,\ \Delta=a^{-o(1)}$.

**Theorem.** The graph determines an induced subgraph with at least $(\Delta/C)^C$ times $N,J,I$ vertices on the two sides and flags respectively. All injective complex drawings of this subgraph itself are algebraic after normalization in any four-point frame and satisfy
$$
                     \boxed{\quad\max_z h_0(z)\le M^{o(1)} .\quad}   \tag{1}
$$
Height is absolute logarithmic projective height. With $F=C_1(1+\log(1/\Delta)+\log(2+L))$, the total number of drawings up to a common projectivity and the degree of each normalized common coordinate field are both at most
$$
                 \exp\!\big(C L(F/L)^{1/4}
                                      \exp(C(F/L)\log L)\big).      \tag{2}
$$
In particular both are at most $a^{o(1)}$ when $\log(1/\Delta)\le c R(a)$. Constants are absolute. No real representation is required.

**Proof.** After dualizing as needed choose $H$ by [Note 1877](1877_simultaneous_cuts_of_complex_incidence_graphs_and_generation_from_one_balanced_block.md#english), then a balanced critical graph $G$ in it by [Note 1873](1873_absolute_heights_for_balanced_complex_incidence_graphs_without_secant_orders.md#english). Each side has size at least $(\Delta/C)^C a^3$, giving over $a^{2.8}$ line labels. Each drawing of $G$ has heights at most $a^{o(1)}$ and satisfies (2) with sufficiently large constants. Start from $G$ and generate for the number of rounds in Note 1877, (1). The induced graph on the resulting vertices has the required sizes.

Each drawing restricts to a drawing of $G$. Restriction is injective on projective classes because two distinct known neighbors determine each new column uniquely. Cross products stay in the same field and multiply the maximum height plus one by at most a constant in one round. The combined factor is
$$
                  \exp O(1+\log\log(4a)+\log M/\log a)=M^{o(1)}.
$$
Changing frames or dualizing at the end takes a bounded number of field operations as in [Note 1853, Section 2](1853_subpower_absolute_heights_for_all_complex_drawings_of_a_large_incidence_subgraph.md#english). This proves (1) and (2). $\square$

## 2. Direct consequence under the seven-point condition

Use the hereditary seven-point condition of [Note 1871, Section 2](1871_passing_a_common_field_from_a_balanced_block_to_an_unbalanced_table.md#english), allowing each point to move in its given complex neighborhood. Among any $m^{2+\eta}$ or more of $m^{3+o(1)}$ labels, for fixed $\eta>0$, every allowed perturbation still gives a four-point frame and three points with
$$
                           0<|\det|\le\exp(-m^{1-o(1)})
$$
after normalization in that frame and division of each column by its largest-modulus entry.

Take $N\ge m^{2+\epsilon}$ such labels distinct after perturbation, and any $J$ distinct complex lines. Under the size hypotheses of Section 1 the exact incidence count is less than
$$
                             I\exp(-cR(a)).
$$
Otherwise apply the theorem at this density. Since $M\le N\le M^3$ we have $\log m\asymp\log M$. At least $m^{2+\epsilon/2}$ points remain. In the common field the nonzero reading and its reciprocal both have absolute logarithmic height $M^{o(1)}$. The chosen embedding has weight at least the reciprocal of the degree. Thus the modulus is at least $\exp(-a^{o(1)} M^{o(1)})$, a contradiction.

The original positions may be complex, with no proximity to real points. [Note 1872, Section 1](1872_exact_incidences_of_complex_perturbations_of_the_early_points_with_arbitrary_complex_lines.md#english) verifies the seven-point condition for perturbations of the actual early points of Question 2. This argument counts **exact incidences**. Converting unusually many narrow-strip flags to exact incidences and extending the subpower degree range from $cR(a)$ to arbitrary $o(\log a)$ remain separate problems.
