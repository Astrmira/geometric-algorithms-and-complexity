# 1839　共用少量同行四点就能区分全部复画法并生成各自的坐标域

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [画法数](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main) · [逐行不集中](1838_rowwise_polynomial_tests_for_complex_drawings_including_conjugates.md#main) · [有限核验](../experiments/handbook_20261223/complex_flags_and_radial_constants.py) · [English proof](#english)

<a id="main"></a>

## 1　选一次，到处使用

采用 [1838 第 1 节](1838_rowwise_polynomial_tests_for_complex_drawings_including_conjugates.md#main) 的图与近似画法。将图的损失按 [1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#main) 记为 $F$。即 $L=\log m,\ 1+\log(2+L)\le F=o(L)$，两侧大小在 $m^3e^{\pm F}$ 之间，边数至少 $m^4e^{-F}$，最大度至多 $me^F$，矩形计数中的 $m^{o(1)}$ 可用 $e^F$。保留顶点比例的 $11/20$ 矩形条件。

一次检验 $t=(i,p_1,p_2,p_3,p_4)$ 由一行和四个有序的相异邻点组成。对画法 $D$，取这四个横坐标，记
$$
          u_D(t)=\frac{U}{V}
             =\frac{(x_4-x_2)(x_3-x_1)}{(x_4-x_1)(x_3-x_2)} .          \tag{1}
$$
精确关联时这是射影直线上的交比，无须选仿射图。近似时用同一横坐标把点移到支撑线上，再算交比。

**定理。** 固定正整数 $k,d$。有只依赖于 $k,d$ 的 $C$，可选一个长度为
$$
             1\le R\le C\exp\big(C(F/L)\log L\big)                  \tag{2}
$$
的检验表，不同检验的行互异，所用点也全部互异。它有以下性质。

* 对同一张图的全部精确单射复画法，按复线性射影变换识别。在任意 $1\le j\le k$ 份互异画法上取交比，所得 $R$ 个 $\mathbb C^j$ 中的向量，任取至少 $\lceil R/4\rceil$ 个，都足以唯一确定**每变量**次数至多 $d$ 的任一复多项式的系数，只需给出该多项式在这些向量上的值。
* 对给定共同 $B,\omega,g,\tau$ 的任意近似画法族，也有一张满足 (2) 的表。任取 $1\le j\le k$ 份画法，要求按 [1838 式 (1)](1838_rowwise_polynomial_tests_for_complex_drawings_including_conjugates.md#main) 中足够大的绝对常数 $C_1$ 两两不可对应。任给上项那样的多项式 $P$，最大系数模为一。在严格多于 $3R/4$ 个检验上，每一份的六个横坐标间距都至少 $B^{-C}$，且
$$
                   |P(u_{D_1}(t),\ldots,u_{D_j}(t))|\ge B^{-C}.       \tag{3}
$$

当 $F=O(L/\log L)$ 时，表长有常数界。一般情形只用 $L^{o(1)}$ 个交比。定理按图和参数存在性选表，不要求预先知道哪一份画法将被查询。

**数域推论。** 取 $k=2,d=1$ 的精确检验表。任意保留至少 $\lceil R/4\rceil$ 项，就能区分所有精确画法。并且对每份画法，保留的交比在 $\mathbb Q$ 上生成它经标架归一后的**整个**坐标域。还能对所保留的各项选同一组非负整数系数，使所得交比的线性组合同时区分全部画法，并在每份画法上给出本原元。

<a id="sample"></a>

## 2　一个给定多项式极少失效

先用 [1838](1838_rowwise_polynomial_tests_for_complex_drawings_including_conjugates.md#main) 中的对应常数 $C_0$，考虑有限张两两不可对应的画法。将检验 $t$ 在所有合格的有序行内四元组中均匀抽取。此类四元组计入行号共有 $m^{7+o(1)}$ 个。上界用最大度，下界用平均度与四次方凸性，再去掉有重复点的至多 $m^{6+o(1)}$ 项。

对任一给定的 $j$ 元组及 $P$，先清分母，得
$$
                  \prod_{a=1}^j V_a^d\,
                    P(U_1/V_1,\ldots,U_j/V_j).
$$
这是 $4j$ 个横坐标中每变量次数至多 $d$ 的多项式。作用于系数的固定线性映射为单射。确实每份交比在固定三个相异横坐标时是第四个变量的非常值分式线性函数，且各份可以独立变化。因此其最大系数模有只依赖于 $k,d$ 的正下界。各分母模至多 $4B^2$。用 1838 的 $h=4$，再对每个差 $x_a-x_b$ 分别使用同一结果，得到固定 $C',\sigma>0$，使单次检验违反间距要求或 (3) 的概率至多 $m^{-\sigma}$，此处用指数 $C'$。

## 3　同时对全部系数和全部画法成立

设给定的两两不可对应族大小为 $K$。独立抽取
$$
              R=\left\lceil C''\big(1+\log(K+2)/L\big)\right\rceil
$$
次。固定一个有序画法元组和抽样位置的一个大小为 $r=\lceil R/4\rceil$ 的子集。置 $D=(d+1)^j$，将单项式在一次检验上的值列为长度 $D$ 的行向量。按位置顺次保留构成基底所需的向量。只要还不足 $D$ 个，取一个最大系数模为一、在已保留行上为零的多项式。它可完全根据过去选择。若下一次满足间距和该多项式的下界，就把这一行也留下。到原行空间的欧氏距离至少 $B^{-C'}/\sqrt D$，各分量模至多 $B^{O_{k,d}(1)}$。保留 $D$ 行后，由正交化乘积和余子式公式，所得方阵的逆范数至多 $B^{O_{k,d}(1)}$。

若还没有选满，就至少有 $r-D+1$ 次失败。每一步给定过去的失败概率至多 $m^{-\sigma}$，故对所有位置子集、所有画法元组取并的失败概率至多
$$
              k(K+1)^k\, 2^{2R}\, m^{-\sigma(r-(d+1)^k+1)} .
$$
取足够大的 $C''$ 使之趋零。这样每个大小为 $r$ 的子集都有上述可逆方阵。任一归一多项式在方阵对应的某一行取值至少 $B^{-C}$，故间距或多项式下界失效的位置少于 $r$ 个。

在 [1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main) 的计数界下，$R$ 满足 (2)。每个检验含给定一行或给定一点的概率至多 $m^{-3+o(1)}$，由最大度直接计数即可。故有跨检验重叠的概率至多 $O(R^2)m^{-3+o(1)}=o(1)$。对精确画法，由 1635 只有有限多个类，逐类选一般仿射图，再取共同参数且 $g=1$。上面的结论立即给出精确版本。

<a id="transfer"></a>

## 4　近似画法只需为有限多个代表抽样

按 [1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#main) 把全族分配给有限多个代表，可按任一方向作射影比较，矩阵与逆的范数均为 $B^{O(1)}$，误差至多 $B^{O(\ell)}\tau$，其中 $\ell=1+\log\log(4m)$。逆向比较只需再乘固定次幂的 $B$，由楔积距离公式可知。共用代表的两份画法可以通过它复合对应。故将 $C_0$ 放大到也超过此复合的损失后，任何两两不可对应的族都有 1635 的大小界。取一个极大的这样的族，作为第 3 节的代表。若原族为空则任取足够多的不交检验即可。

由极大性，每份画法都可与新代表之一比较。取 $C_1$ 超过两次此种比较复合的损失，则定理中的 $j$ 份画法必对应互异的代表。只须证明代表通过的检验移到原画法后仍合格，容许增大 $C$。

先将原画法的四点放到支撑线上，费用至多 $\tau$。再经比较变换作用，其单位代表选好相位后，与已放在代表支撑线上的点相差至多 $B^{O(\ell)}\tau$。代表上六个单位向量楔积模都至少 $B^{-O(1)}$，因为第一、三坐标的二阶子式在归一前就是横坐标差。换回原图时楔积模下界只损失 $B$ 的固定次幂。支撑线上两点的仿射距离至多 $(1+B)|x-x'|$，故原横坐标也有要求的间距。

在 $\bigwedge^2\mathbb C^3$ 上取范数一的复线性泛函，其在代表支撑平面的单位二向量上模为一。将这个泛函作用于每个楔积，以所得标量代替 (1) 中各差，顺序取对应的两个向量。四个向量各在分母分子出现一次，平面二向量的公共因子也消去，仍为交比。泛函在比较后的平面上也非零，因为既有的楔积下界远大于误差。因此两交比相差至多 $B^{O(\ell)}\tau$。各交比至多 $B^{O(1)}$，代入固定次数、系数模不超过一的多项式时仍有同样误差界。由于 $\tau\le B^{-\ell h_m}$ 且 $h_m\to\infty$，足以保留下界。

## 5　数域

对任意两类，用多项式 $z_1-z_2$ 即得区分性。精确画法可选四点标架，因为两条各有至少三个点的不同直线足以提供这样的标架。固定一份画法的四个标号并归一到标准标架，各齐次坐标再按选定的一个非零分量归一。坐标域 $E$ 为数域，见 1635。选出的交比均在 $E$ 中。不同的 $E\hookrightarrow\mathbb C$ 嵌入给出不等价画法，因为四个标号仍为同一标准标架，逐标号的射影对应必须是恒等变换。由区分性，它们在保留的交比上已经两两不同。特征为零时嵌入数就是域次数，故这些交比生成 $E$。

若有 $K$ 类，每一对类对整数权向量排除一个真复超平面。在每个分量取 $0,\ldots,K^2$ 的整数盒中，一个超平面至多占 $1/(K^2+1)$。故有一个权向量能同时区分所有类，重复嵌入论证即得本原元。$\square$

检验表控制生成元个数。即使只需一个本原元，它的次数和高度仍可能很大。还要给出独立的次数或高度估计，才能把这一结论用于排除端点。

---
<a id="english"></a>

# One short list of row cross ratios distinguishes all complex drawings and generates each coordinate field

## 1　Statement

Use the graph and drawing hypotheses of [Note 1838, Section 1](1838_rowwise_polynomial_tests_for_complex_drawings_including_conjugates.md#english), with the losses of [Note 1633](1633_a_power_weight_with_explicit_tail_and_a_quantitative_spectral_cut.md#english). Thus $L=\log m$, $1+\log(2+L)\le F=o(L)$, both sizes are in $m^3e^{\pm F}$, there are at least $m^4e^{-F}$ edges and the maximum degree is at most $me^F$. The rectangular counting constant is at most $e^F$. Keep the $11/20$ condition on fractions of vertices.

A test $t=(i,p_1,p_2,p_3,p_4)$ consists of a row and four ordered distinct neighbors. For a drawing $D$ take their horizontal coordinates and form
$$
             u_D(t)=\frac{U}{V}
                  =\frac{(x_4-x_2)(x_3-x_1)}{(x_4-x_1)(x_3-x_2)} .  \tag{1}
$$
This is an intrinsic projective cross ratio on an exact row. For inexact incidences first move the points onto the supporting line while preserving their horizontal coordinates.

**Theorem.** Fix positive integers $k,d$. There is a list of length
$$
                 1\le R\le C\exp\big(C(F/L)\log L\big),              \tag{2}
$$
where $C$ depends only on $k,d$. The rows are distinct and all points used are distinct. The following conclusions hold.

* For the family of all exact injective complex drawings modulo complex projectivities, take any $1\le j\le k$ distinct classes. Read their cross ratios at each test as a vector in $\mathbb C^j$. The values of any polynomial of degree at most $d$ **in each variable** on any $\lceil R/4\rceil$ or more of these vectors determine the polynomial uniquely.
* For any family of approximate drawings with common $B,\omega,g,\tau$, there is a list satisfying (2). Take any $1\le j\le k$ drawings pairwise unrelated at a sufficiently large absolute constant $C_1$ in [Note 1838, (1)](1838_rowwise_polynomial_tests_for_complex_drawings_including_conjugates.md#english). For any polynomial $P$ as above with maximum coefficient modulus one, strictly more than $3R/4$ tests have all six horizontal gaps at least $B^{-C}$ in every drawing and satisfy
$$
                  |P(u_{D_1}(t),\ldots,u_{D_j}(t))|\ge B^{-C}.        \tag{3}
$$

In particular $R$ is bounded for $F=O(L/\log L)$ and is $L^{o(1)}$ in general. This is an existence assertion with a single list for all queries on the given family.

**Field corollary.** Take $k=2,d=1$ in the exact case. Keeping any $\lceil R/4\rceil$ or more tests distinguishes all classes and generates the entire frame-normalized coordinate field over $\mathbb Q$ in every drawing. A common nonnegative integer linear combination of the retained cross ratios distinguishes all classes and gives a primitive element in each.

## 2　One polynomial

Initially consider finitely many drawings pairwise unrelated at the constant $C_0$ of Note 1838. Sample uniformly among all ordered row tests. Their number is $m^{7+o(1)}$, by the maximum degree for the upper bound and the average degree with convexity for the lower bound. Tuples with repetitions cost at most $m^{6+o(1)}$.

Fix an ordered $j$-tuple of drawings and a polynomial $P$. Clearing denominators gives
$$
                \prod_{a=1}^j V_a^d\,
                    P(U_1/V_1,\ldots,U_j/V_j).
$$
Its degree in each of the $4j$ variables is at most $d$. This fixed linear map on coefficient vectors is injective. Each cross ratio varies by a nonconstant fractional linear map in its fourth coordinate for fixed distinct first three coordinates, independently in each set of formal variables. Thus the maximum coefficient modulus after clearing has a positive lower bound depending only on $k,d$. Each denominator has modulus at most $4B^2$. Apply Note 1838 with $h=4$ to the numerator and separately to each difference in one drawing. For fixed $C',\sigma>0$ the probability that a test fails the gap condition or (3) with exponent $C'$ is at most $m^{-\sigma}$.

## 3　All polynomials and all drawings

For a family of size $K$ take
$$
                R=\left\lceil C''\big(1+\log(K+2)/L\big)\right\rceil
$$
independent samples. Fix an ordered tuple of drawings and a set of $r=\lceil R/4\rceil$ of the positions. Put $D=(d+1)^j$. At each position evaluate the monomials to form a row of length $D$. Read the selected positions in order. Until $D$ rows have been retained, choose a normalized polynomial vanishing on the rows retained so far, using only the past. If the next test meets the gap and value bounds for this polynomial, retain its row. Its Euclidean distance to the previous span is at least $B^{-C'}/\sqrt D$. Its entries are bounded by $B^{O_{k,d}(1)}$. If $D$ rows are retained, Gram–Schmidt and the cofactor formula bound the inverse norm by $B^{O_{k,d}(1)}$.

Failure requires at least $r-D+1$ unsuccessful steps. Their conditional probabilities are at most $m^{-\sigma}$. Summing over subsets and tuples gives probability at most
$$
                k(K+1)^k\,2^{2R}\,m^{-\sigma(r-(d+1)^k+1)} .
$$
This tends to zero for $C''$ large enough. Every subset of size $r$ then contains a good invertible matrix. A normalized polynomial has modulus at least $B^{-C}$ on some row of this matrix. Hence fewer than $r$ positions can fail the required bounds.

Under the counting bound of [Note 1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english), $R$ satisfies (2). The maximum degree gives probability at most $m^{-3+o(1)}$ of using any specified point or row in a test. Thus the probability of overlap between tests is $O(R^2)m^{-3+o(1)}=o(1)$. For exact drawings there are only finitely many classes by Note 1635. Choose generic affine charts and common parameters with $g=1$. This proves the exact statement.

## 4　Transfer from finitely many representatives

Note 1635 supplies a finite cover by representatives with comparison in either direction at matrix and inverse norm costs $B^{O(1)}$ and errors at most $B^{O(\ell)}\tau$, where $\ell=1+\log\log(4m)$. Reversal costs at most a fixed power of $B$ by the wedge distance formula. Drawings sharing a representative admit a comparison by composition. Increase $C_0$ beyond these losses, so every pairwise unrelated family has the size bound of Note 1635. Take a maximal such family as the representatives in Section 3. An empty original family allows an arbitrary disjoint list.

Every drawing now admits comparison with some new representative. Take $C_1$ above the losses in composing two such comparisons. The $j$ drawings in the theorem have distinct representatives. It remains to transfer a successful test with a possible increase of $C$.

Move the original points onto their supporting line at cost at most $\tau$. After the comparison and phase choices, the resulting unit vectors differ from the corresponding unit vectors on the representative line by at most $B^{O(\ell)}\tau$. In the representative the six wedges have norm at least $B^{-O(1)}$ by the minor in coordinates one and three, which before normalization gives the horizontal difference. The same lower bounds hold up to powers of $B$ on returning to the original chart. The affine distance on that line is at most $(1+B)|x-x'|$, giving the claimed horizontal gaps.

Take a norm-one complex linear functional on $\bigwedge^2\mathbb C^3$ of modulus one on a unit bivector of the representative plane. In (1) replace each difference by the value of this functional on the corresponding ordered wedge. Each vector occurs once above and once below, and the common plane factor cancels as well. The functional is also nonzero on the transformed plane by the wedge lower bounds and the small error. The cross ratios thus differ by at most $B^{O(\ell)}\tau$. They are bounded by $B^{O(1)}$, so the polynomial error has the same form. Since $\tau\le B^{-\ell h_m}$ with $h_m\to\infty$, the lower bounds persist.

## 5　Fields

Use $z_1-z_2$ to distinguish any two classes. An exact drawing admits a frame since two distinct lines each carrying at least three points suffice. Normalize four point labels to the standard frame, then normalize each homogeneous coordinate vector at a chosen nonzero entry. The resulting field $E$ is a number field by Note 1635. The retained ratios belong to $E$. Distinct embeddings $E\hookrightarrow\mathbb C$ yield inequivalent drawings since comparison must fix the four labels and hence be the identity. Their restrictions to the field generated by the retained ratios are therefore distinct. In characteristic zero the embedding count equals the degree, proving generation.

With $K$ classes, each pair excludes one proper complex hyperplane of weights. In the box with entries $0,\ldots,K^2$ a hyperplane occupies at most the fraction $1/(K^2+1)$. A single integer vector distinguishes all classes. The embedding argument gives primitivity. $\square$

The number of generators does not yet control their degrees or heights. An independent estimate on these quantities is needed for exclusion of the endpoint.
