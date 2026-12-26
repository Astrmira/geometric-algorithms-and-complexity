# 1654　复射影画法数与共同域次数的密度界

2026-12-26 UTC · 手册第 2 问 · [共同生成集](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#main) · [谱计数](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english) · [前一估计](1636_a_subpower_field_degree_up_to_the_logarithmic_density_threshold.md#main) · [English proof](#english)

<a id="main"></a>
## 1　去掉逐层累积的损失

两侧各至多 $m^3$ 个标号的简单二分图有两向割线区间表示，至少 $e^{-D}m^4$ 条旗，$0\le D=o(\log m)$。对精确复画法取 $g=1$，对近似复画法沿用第 1635 篇的盘重数上界 $g=m^{o(1)}$。记
$$
     L=\log m,\quad S=1+D+\log g,\qquad U=\min\{L,S\log(2+S)\}.
$$

**定理 1。** 可取一张由图和参数确定的诱导子图 $G$，两侧规模至少 $e^{-C(1+D)}m^3$，旗数至少 $e^{-C(1+D)}m^4$。模共同射影变换，带标号、两侧各自单射的精确复画法数，以及每份精确画法用四点标架归一后的共同坐标域次数，都至多
$$
                 \exp\left(C U\exp\left(C\,{S\over U}\log(2+U)\right)\right).       \tag{1}
$$
允许额外关联。近似画法有同一数量界的比较代表，允许从所给族中取。具体说，原图共 $n$ 个顶点，复仿射坐标 $(x,y),(s,b)$ 的模至多 $B$，指定误差 $|y-sx-b|\le\tau$，每行邻点的横坐标和每束邻行的斜率在任一半径 $\omega$ 的闭盘内至多各有 $g$ 项。要求 $0<\omega\le1$，$B\ge2n/\omega$，$\ell=1+\log\log(4m)$，$\tau\le B^{-\ell h_m}$，$h_m\to\infty$。在 $G$ 上比较时每个标号的射影夹角正弦误差至多 $B^{C\ell}\tau$，所用矩阵及逆的范数至多 $B^C$。

因而当 $S\log(2+S)\le L$ 时，上界为 $\exp(O(S\log(2+S)))$。固定密度、固定重数时是常数。第 1636 篇在 $S$ 内另有 $\log\log(4m)$。

## 2　证明

取第 1653 篇选定的 $G$。先沿 $S\to\infty$ 的序列，令 $T=e^U$。因 $S=o(U)$，可在 $G$ 中使用该篇的链。底层两侧规模至多 $C_1 T^3$，最小度至少 $e^{-C_2 S}T$。用割线关联界吸收线性项，两侧规模至少 $e^{-C_3 S}T^3$，旗数至少 $e^{-C_4 S}T^4$。对底层再用第 1653 篇第 2 节的删高度与最大矩形选择，得到 $H$。同样数量级的下界仍成立，最大度至多 $e^{O(S)}T$，矩形的相对指数为 $11/20$。

于是第 1633 篇所需的 $F=C_5 S$ 足够大，也有 $1+\log(2+U)\le F=o(U)$。在 $H$ 上直接应用第 1635 篇定理 1，得到 (1)。$g=T^{o(1)}$，原参数满足局部精度要求。$H$ 每侧至少 $T^{2.7}$ 个顶点，它们的相同画法经过第 1653 篇的更新唯一确定 $G$。精确画法的域次数也可通过逐次叉积归一得到，在 $H$ 选标架，换到 $G$ 的任意实际四点标架均为域内有理运算。

比较代表先取限制族中的代表，再各自选原族的一份扩展。比较时保持同一射影变换。每次在参考画法中取两个已知邻居使参数相距至少 $\omega$，则其方向夹角正弦至少 $\omega/(4B^2)$。对两方向的读数误差，加上原关联误差，经解两条线性约束至多放大 $B^{O(1)}$ 倍，见第 1559 篇第 4 节。$O(\ell)$ 轮给出所述界。精确情形使用任意两位邻居。

最后说明常数统一。假如没有绝对 $C$，可沿违反结论且所试 $C_j\to\infty$ 的序列论证。若 $S$ 无界取趋于无穷的子列即与上段矛盾。若 $S$ 有界，可令 $b\to\infty$ 足够慢，使 $b\log(2+b)=o(\min(L,C_j))$，在上段的切分及谱估计中把 $S$ 扩为 $b$。这样在同一 $G$ 上代表数的对数、精确计数的对数与域次数的对数均至多 $O(b\log(2+b))=o(C_j)$，误差幂仍绝对有界，亦矛盾。$\square$

比较代表允许保留误差。精确画法的次数界不能单独控制近似表中很小的非零行列式。

<a id="english"></a>
# A density bound for complex drawings and their coordinate fields

**Abstract.** For a common induced subgraph the number of complex projective drawings and the degree of every normalized coordinate field are bounded in terms of the density alone throughout the range $(1+D)\log(3+D)\le\log m$, where the density is at least $e^{-D}$. The same is true for approximate comparison after including the logarithm of local multiplicity in the loss. We remove the additive double logarithm due to repeated density selection.

## 1. Statement

A simple bipartite graph has at most $m^3$ vertices on each side, at least $e^{-D}m^4$ flags, $0\le D=o(\log m)$, and [secant interval representations in both orientations](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#english). For exact drawings take $g=1$. For approximate drawings take $1\le g=m^{o(1)}$. Write
$$
     L=\log m,\quad S=1+D+\log g,\qquad U=\min\{L,S\log(2+S)\}.
$$

**Theorem 1.** An induced graph $G$ determined by the graph and parameters has side sizes at least $e^{-C(1+D)}m^3$ and at least $e^{-C(1+D)}m^4$ edges. Its number of labelled sidewise injective complex projective drawings up to projectivity and the degree of every joint normalized coordinate field are bounded by
$$
                 \exp\left(C U\exp\left(C\,{S\over U}\log(2+U)\right)\right).       \tag{1}
$$
Extra incidences are allowed. Normalize by any four actual frame points and use one nonzero entry per label as the affine unit.

For approximate comparison suppose complex affine coordinates $(x,y),(s,b)$ have moduli at most $B$ and satisfy $|y-sx-b|\le\tau$ on edges. At every row or pencil any closed disk of radius $\omega$ contains at most $g$ neighboring abscissae or slopes respectively. For the original total vertex count $n$ require $0<\omega\le1$, $B\ge2n/\omega$, $\ell=1+\log\log(4m)$ and $\tau\le B^{-\ell h_m}$ with $h_m\to\infty$. On $G$ any family has at most (1) representatives from the family up to projectivities with comparison error at most $B^{C\ell}\tau$ at every label in sine of projective angle. The matrix and inverse have norm at most $B^C$.

Thus $S\log(2+S)\le L$ gives $\exp(O(S\log(2+S)))$, a constant at fixed density and multiplicity. The [earlier estimate](1636_a_subpower_field_degree_up_to_the_logarithmic_density_threshold.md#english) had an additional $\log\log(4m)$ in $S$.

## 2. Proof

Use $G$ selected in [Theorem 1 of Note 1653](1653_a_generating_set_of_size_polynomial_in_the_reciprocal_incidence_density.md#english). First suppose $S\to\infty$. Take $T=e^U$. Since $S=o(U)$ the chain of that theorem is available. Its bottom has side sizes at most $C_1T^3$ and minimum degree at least $e^{-C_2 S}T$. Absorb the linear terms in the secant bound as in that theorem to get both side sizes at least $e^{-C_3 S}T^3$ and edge count at least $e^{-C_4 S}T^4$. Apply the trimming and maximizing rectangle of Section 2 there to the bottom, rescaling its ambient parameter by a fixed factor if needed. The resulting graph $H$ still has these lower bounds up to absolute changes in constants, has maximum degree $e^{O(S)}T$ or less and has the relative rectangle exponent $11/20$.

Now $F=C_5 S$ suffices for [the spectral hypotheses](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#english), including $1+\log(2+U)\le F=o(U)$. Apply [Theorem 1 of Note 1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english) on $H$, giving (1) there. We have $g=T^{o(1)}$ and the original precision parameters meet the local requirements. Each side of $H$ has at least $T^{2.7}$ vertices. Exact agreement there determines $G$ by the updates of Note 1653. Starting from a frame in $H$, normalized cross products use only field operations, as does the change to any frame of $G$. This proves the two exact assertions.

Lift each representative of the restricted approximate family to a member of the original family and keep the same projectivity throughout a comparison. On an update use two neighbors in the reference drawing separated by at least $\omega$ in their parameter. Their angle has sine at least $\omega/(4B^2)$. Solving the two incidence readings multiplies the previous error plus the original residual by at most $B^{O(1)}$, as in [Section 4 of Note 1559](1559_a_drawing_count_in_terms_of_the_density_loss_by_nested_secant_cuts.md#english). There are only $O(\ell)$ rounds.

For uniformity, if no absolute constant worked, take a failing sequence with proposed constants $C_j\to\infty$. An unbounded subsequence of $S$ would allow the preceding proof. If $S$ stays bounded, replace it in the chain and spectral estimates by $b\to\infty$ so slowly that $b\log(2+b)=o(\min(L,C_j))$. On the same $G$ this bounds the logarithms of the two counts and field degree by $O(b\log(2+b))=o(C_j)$ with absolute comparison exponents, again impossible. $\square$

Approximate representatives may retain nonzero residuals. The field degree for exact drawings alone gives no bound on tiny nonzero determinants in an approximate table.
