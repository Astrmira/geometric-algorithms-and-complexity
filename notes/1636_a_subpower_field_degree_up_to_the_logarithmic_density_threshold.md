# 1636　密度的对数损失为 $o(\log m/\log\log m)$ 时，复画法数与共同域次数均为子幂

2026-12-25 UTC · 手册第 2 问的关联计数 · [逐层切分](1559_a_drawing_count_in_terms_of_the_density_loss_by_nested_secant_cuts.md) · [显式谱估计与画法](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main) · [一般弱网的临界表](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md) · [English proof](#english)

<a id="main"></a>
## 1　结论

两侧至多各 $m^3$ 个标号，至少 $e^{-D}m^4$ 条关联，$0\le D=o(\log m)$。原表和转置各有一份 [割线区间表示](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md)。实点线表符合要求。按共同射影变换识别两侧各自单射的复画法，允许额外关联。近似画法的容差、盘半径和图上重数条件见 [第 1635 篇](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main)。精确计数取 $g=1$。

令
$$
       L=\log m,\qquad S=1+D+\log g+\log\log(4m),\qquad
       U=\min\{L,S\log(2+S)\}.
$$
可以只依赖图和参数选一张诱导子图，保留两侧规模和边数的幂次。精确画法数、每份精确画法归一后的共同坐标域次数，以及带误差时的比较代表数，分别至多
$$
            \exp\!\left(C U\exp\!\left(C\frac{S}{U}\log(2+U)\right)\right).
$$
因此 $S\log(2+S)\le L$ 时为 $\exp(O(S\log(2+S)))$。当 $D+\log g=o(\log m/\log\log m)$ 时为 $m^{o(1)}$。例如 $D=\log m/(\log\log m)^2$ 已在子幂范围内，超过先前直接保证的每个固定 $(\log m)^{1-\epsilon}$。

## 2　一般弱网还缺什么

[平面弱网临界表](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md) 的幂次信息允许 $D=o(\log m)$ 以任意慢的比率成立。这里尚有一段密度范围没有子幂结论。另有两项区别。近似表的覆盖中心没有自动变成精确代数实现，精确实现的共同域次数也没有控制坐标高度。下文只改关联计数，未更改一般弱网的上下界。

<a id="english"></a>
# Subpower field degree and complex drawing counts at an explicit density threshold

**Abstract.** For graphs with real secant representations in both orientations, a logarithmic density loss $o(\log m/\log\log m)$ suffices for subpolynomially many complex projective drawings on a large induced subgraph. The same estimate holds for the joint degree of the normalized coordinates of each drawing. With a multiplicity term in the loss we also bound the covering number of approximate drawings.

## 1. Statement

Suppose the two vertex classes have size at most $m^3$ each, with at least $e^{-D}m^4$ prescribed incidences, $0\le D=o(\log m)$. Assume both orientations of the graph have [secant interval representations](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md). In each orientation the labels on one side are planar points. Each opposite row has distinct neighbor abscissae with all secant slopes in a bounded closed interval. Rows sharing a label have disjoint intervals. The representations can be different. Distinct real points and lines realizing the prescribed incidences give these representations after generic coordinate changes on the two sides of duality.

Use natural logarithms. Put
$$
     L=\log m,\quad S=1+D+\log g+\log\log(4m),\quad
                       U=\min\{L,S\log(2+S)\}.
$$
Take $g=1$ for exact drawings. For families of approximate drawings use the parameters $B,\omega,\tau,g$ and comparison convention of [Note 1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md) on the original graph. In particular $1\le g=m^{o(1)}$.

**Theorem 1.** An induced subgraph chosen from the graph and parameters alone has both side sizes $m^{3+o(1)}$ and $m^{4+o(1)}$ edges. On this subgraph the number of labelled injective complex projective drawings up to projectivity and the degree over $\mathbb Q$ of each joint normalized coordinate field are at most
$$
                  \exp\!\left(C U\exp\!\left(
                              C\frac{S}{U}\log(2+U)\right)\right).   \tag{1}
$$
The number of representatives required for approximate drawings on the selected subgraph obeys (1) with the indicated multiplicity term, at error $B^{C(1+\log\log(4m))}\tau$ and with matrix and inverse norms at most $B^C$. Extra incidences are allowed.

Thus when $S\log(2+S)\le L$ the bound is $\exp(O(S\log(2+S)))$. It is $m^{o(1)}$ if $D+\log g=o(\log m/\log\log m)$, and polynomial for $D+\log g=O(\log m/\log\log m)$.

## 2. Keeping explicit losses at the last scale

Follow the [nested selection and propagation proof](1559_a_drawing_count_in_terms_of_the_density_loss_by_nested_secant_cuts.md), stopping at the first scale $t=t_i$ with $\log t\le U$. Here $t_0=m$ and $t_{i+1}=t_i^{4/5}$. We have $S=o(U)$, $4U/5\le\log t\le U$, and there are $O(\log\log(4m))$ transitions. We check the losses needed by [the quantitative theorem](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md).

At each scale $v$ the input sides have sizes at most $C v^3$ and the input has at least $e^{-C' S}v^4$ edges, for absolute constants. Indeed the relative density, defined by dividing edge count by the two side sizes to power $2/3$ each, loses at most a constant factor in a transition and at most two in the selection. The two cuts in [Section 3 of Note 1559](1559_a_drawing_count_in_terms_of_the_density_loss_by_nested_secant_cuts.md) give the claimed input bounds in terms of the preceding relative density, since the accumulated logarithmic loss is $O(S)=o(\log v)$. This also justifies the estimates by induction up to a possible first failure.

Here are more details on the selection so that no unknown subpower loss enters the last step. The [secant estimate](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md) bounds all submatrix counts by $C((ab)^{2/3}+a+b)$ for side sizes $a,b$. Trim degrees above $v e^{C_2 S}$ with $C_2$ sufficiently large. There are $O(v^3e^{-C_2 S})$ offending vertices per side by the full edge upper bound. Their incident edges number $O(v^4e^{-2C_2 S/3}+v^3)$ by the same estimate. This is a vanishing fraction for a fixed large enough $C_2$. The remaining side sizes are at least $v^3e^{-O(S)}$ by the edge count and degree cap.

For trimmed side fractions $x,y$ maximize the edge fraction divided by $(xy)^{3/5}$ subject to $xy\ge v^{-1/8}$. The whole graph gives one. The objective is bounded by $e^{O(S)}(xy)^{1/15}$ there, so the chosen fractions and edge fraction are all at least $e^{-O(S)}$. Relative density does not decrease in this maximization. As in [the selection proof](1559_a_drawing_count_in_terms_of_the_density_loss_by_nested_secant_cuts.md), the selected graph has the fraction bound with exponent $11/20$. Indeed above the original cutoff use maximality. Below it the degree and secant estimates give an edge fraction at most $v^{o(1)}(xy)^{3/5}$ in the trimmed graph, and the extra power absorbs the loss when converted to the selected fractions.

At the last scale, $F=C_3 S$ for a sufficiently large absolute $C_3$ now satisfies all the hypotheses of [Note 1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md) with $m$ replaced by $t$. In particular $1+\log(2+\log t)\le F=o(\log t)$. Apply [Note 1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md) directly to the last selected graph. This gives (1) there. The original comparison parameters are admissible since $g=t^{o(1)}$ and the required number of rounds at the smaller scale is no larger than at the original scale.

## 3. Returning to the initial selection

Keep the first selected graph in the statement. The [propagation argument](1559_a_drawing_count_in_terms_of_the_density_loss_by_nested_secant_cuts.md) uses a constant number of rounds per transition to return at least $v^{2.7}$ known vertices on one side. In the parent, the child contribution is at least $(v^{4/5})^{2.7}=v^{2.16}$. Expansion and minimum degree suffice to start at fraction $v^{-0.86}$, since more than $g$ known neighbors allow one join or meet. At the top $O(1+\log\log(4m))$ additional rounds suffice for full agreement. This gives the same count on the initial selection. A fixed projectivity works through the entire comparison. Two separated neighbors at each new label amplify the error by at most $B^{O(1)}$ per round as in that proof. Conjugation of normalized coordinates gives the field bound. Every graph choice may be made by a fixed order among qualifying vertex subsets. $\square$

The density assumption for a subpower conclusion here is stronger than $D=o(\log m)$. Also, an approximate representative can have nonzero incidence errors. Even an exact degree bound does not itself control the heights. These distinctions remain relevant to [the planar weak-net obstruction](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md).
