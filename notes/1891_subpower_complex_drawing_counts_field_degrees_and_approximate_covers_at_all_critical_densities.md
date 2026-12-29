# 1891　临界点线图的全部复画法数、实现域次数和近似覆盖数都是次幂

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [比较半径](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) · [平衡分类](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) · [同型计数](1890_counting_separated_drawings_by_transverse_line_classes_and_cell_collisions.md#main) · [原界](1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#main) · [弱网推论](1892_power_loss_for_exact_incidences_of_moved_early_points_and_arbitrary_complex_lines.md#main) · [有限核验](../experiments/handbook_20261223/transverse_line_matrices_and_real_frames.py) · [English proof](#english)

<a id="main"></a>

## 1　去掉额外的密度门槛

设 $G$ 为简单二部图，两侧各 $m^{3+o(1)}$ 个标号，有 $m^{4+o(1)}$ 面旗，最大度至多 $m^{1+o(1)}$。任意 $u,v$ 个两侧标号间的旗数至多
$$
                 m^{o(1)}\big((uv)^{2/3}+u+v\big).
$$
另要求两侧任意比例 $x,y$ 的标号所含旗比例至多 $(xy)^{11/20}$。称这种图为临界图。计数保留标号。精确画法要求点、线两侧分别单射，指定旗在复射影平面中关联，允许额外关联。按共同复射影变换识别。

**定理。** 在上述全部密度范围内，以下三项一致地至多为 $m^{o(1)}$。

1. 临界图全部精确画法的数目。
2. 任一精确画法在任意四点射影标架归一后的全部坐标所生成的数域次数。
3. 以下任意一族近似画法所需的代表数。每位代表来自原族。

近似参数与 [1550 第 1 节](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) 相同。仿射坐标 $(x,y),(s,b)$ 的模至多 $B$，旗上 $|y-sx-b|\le\tau$。同行横坐标和同点斜率在任意半径 $\omega\in(0,1]$ 的盘内各至多有 $g=m^{o(1)}$ 个。写 $\ell=1+\log\log(4m)$，要求
$$
          B\ge2(|P|+|Q|)/\omega,\qquad
                \tau\le B^{-\ell h_m},\qquad h_m\longrightarrow\infty ,
$$
其中 $P,Q$ 是两侧标号集。每份画法可在一个共同矩阵及对偶作用下与其代表比较，矩阵和逆的范数至多 $B^{C}$，全部标号上的射影正弦误差至多 $B^{C\ell}\tau$。这里 $C$ 绝对，允许 $\tau=0$。

[1870](1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#main) 给出显式的计数代价，在损失足够小时推出次幂。这里包括对数损失为任意 $o(\log m)$ 的图，不给出等价的显式收敛速度。

<a id="compact"></a>

## 2　平衡距离下分离就足够

用 [1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#main) 的同一 $E_*,\pi$ 作 [1550](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) 的点平衡。写 $D$ 为按 $\pi$ 的两边缘取均方正弦距离之和的平方根，再对共同酉作用取最小值。平衡变换和逆均有 $B^{O(1)}$ 范数界。平衡后的任何子列极限在酉变换下是实或复均匀旗标，见 [1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#main) 和 [1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 的起始标架论证。特别地，点边缘在任何真复射影子空间上都无质量。

有一个有用的反向判据。若两份画法在原图上可由某个变换以 $B^{C_1\ell}\tau$ 的逐标号误差对应，$C_1$ 为任意固定常数，则 $D=o(1)$。确实把变换移到平衡标架，误差仍为 $o(1)$。把矩阵按最大奇异值归一后取极限。若极限奇异，源的点极限在核上无质量，目标点极限将支撑在真子空间上。可先排除核的一个小邻域再取极限。这是矛盾。若极限可逆，因两端点边缘均值为 $I/3$，极限变换为射影酉变换。为见后一句，用极分解只看正定因子，在其最大特征空间上，单位列经变换归一后的投影长度平方只增不减。若该空间为真子空间，在它和它的正交补之外严格增加，违反两份均值相同。对偶变换也收敛，判据得证。

取 [1550 定理 1](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) 的一个固定比较半径 $\delta_0>0$，在平衡距离下选相距至少 $\delta_0$ 的极大表。固定有限图上紧性保证这样的表有限。该定理直接给出第 1 节的覆盖精度，以下只需证明分离表长为次幂。精确情形可对任何有限名单同时选一般仿射片及充分大的 $B$，取 $g=1,\tau=0$ 和充分小的 $\omega$。不等价的各份自动分离。

<a id="descent"></a>

## 3　共轭及近实型的处理

共轭画法使用共轭平衡矩阵，记为 $\bar X$。先看 $D(X,\bar X)\ge\delta_0/4$ 的表项。若不同的 $X,Y$ 满足 $D(X,\bar Y)<\delta_0/4$ 就连边。由于共轭等距及三角不等式，这是一个匹配。去掉每条边的一端后至少保留一半。补入所留各份的共轭，任意两份仍有固定分离。由第 2 节的反向判据，对每个固定常数它们最终均不相容。故 [1890](1890_counting_separated_drawings_by_transverse_line_classes_and_cell_collisions.md#main) 适用复型，给出这部分的次幂上界。

对其余每份 $X$，由 1550 有在平衡坐标中将 $X$ 送到 $\bar X$ 的复射影近似比较，全部误差至多
$$
                             \varepsilon=B^{O(\ell)}\tau .
$$
在 $X$ 中选四个点作标架，任三个单位列的行列式模都至少为一个固定正常数。这样的选择一致可行，否则在一个均匀型极限中取四个一般点的邻域即矛盾。以这四个点作标架归一，矩阵和逆范数均为 $O(1)$。在共轭份用共轭标架。新的比较矩阵把三个坐标点和 $[1:1:1]$ 各移动至多 $O(\varepsilon)$，因而乘标量后为 $I+O(\varepsilon)$。事实上先令最大列范数为一，各列的非对角分量为 $O(\varepsilon)$，再由列和方向得三个对角元相差 $O(\varepsilon)$。对偶矩阵同样接近单位阵。

此时每个点及线法向与自身共轭的距离至多 $O(\varepsilon)$，选最大分量为一，再取各分量实部即可改成实列，移动量为 $O(\varepsilon)$。选同一实正交变换，使所有点末分量与所有法向第二分量的绝对值在单位代表上均大于 $m^{-8}$。用均匀随机旋转，每个例外的概率为 $O(m^{-8})$，取并即可。所得实仿射坐标有 $B^{O(1)}$ 的模界和 $B^{O(\ell)}\tau$ 的关联误差。

原来同行横距超过 $\omega$ 的点在原单位列上的正弦距离至少 $\omega/(4B^2)$，同点两法向的斜率差给出同样估计。经过以上变换、取实部，它们仍有 $B^{-O(1)}$ 的分离。新图中同线两点纵距至多为横距乘 $B^{O(1)}$ 加两倍残差，故原间隔超过 $\omega$ 的两点现在仍有横距 $B^{-O(1)}$。对偶地，同点截距之差由斜率差和残差同样控制。取 $\omega'=B^{-C_2}$ 足够小，则任一新盘中的原参数两两在距离 $\omega$ 内，仍至多 $g$ 项。增大固定幂取 $B'=B^{C_3}$ 后，这批实画法满足全部近似条件，允许修改 $h_m$ 使其仍趋于无穷。

若两份所得实画法在任意固定常数精度下相容，复合正逆变换并吸收取实部的误差，就在原两份之间得到第 2 节的反向判据，违背分离。因而 [1890](1890_counting_separated_drawings_by_transverse_line_classes_and_cell_collisions.md#main) 对实型也适用。这证明了近似覆盖及精确计数。

<a id="field"></a>

## 4　从标号到共同坐标域

按 [1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english) 的标架归一论证，精确画法中的标架存在。取两条不同的线，各选两个异于交点的邻点即可，临界矩形条件由删单个顶点给最小度至少平均度的 $11/20$。标架送至三个坐标点及 $[1:1:1]$ 后，对每个列用一个非零分量归一。若坐标含超越元，取有限生成域的超越基，将它送到无穷多组不同的代数独立数，再延拓有限代数部分。所得归一化单射画法不同，违反有限计数。故全部坐标代数。它们共同生成的域的每个嵌入给出一个不同的归一化标号画法，保留非零子式及指定关联。由第一项，次数也为 $m^{o(1)}$。$\square$

这个计数结果只对已有的画法给出代表或域次数。近似覆盖的代表本身也可有非零误差。由此无法直接把所有窄带同时改成精确直线。

---

<a id="english"></a>
# Subpower bounds for all complex drawings, realization degrees and approximate covers of critical incidence graphs

## 1. The full density range

Let $G$ be a simple bipartite graph with $m^{3+o(1)}$ labels on each side, $m^{4+o(1)}$ flags and maximum degree at most $m^{1+o(1)}$. Assume any $u,v$ labels on the respective sides span at most
$$
                 m^{o(1)}\big((uv)^{2/3}+u+v\big)
$$
flags. Also require fractions $x,y$ of the sides to span at most fraction $(xy)^{11/20}$ of all flags. Call such a graph critical. Keep the labels in counting drawings. An exact drawing is injective on each side, realizes the prescribed incidences in the complex projective plane and may have extra incidences. Identify drawings by a common complex projectivity.

**Theorem.** Throughout this density range all three quantities below are uniformly at most $m^{o(1)}$.

1. The number of exact drawings of the critical graph.
2. The degree of the number field generated by all coordinates of any exact drawing after normalization in any four-point projective frame.
3. The number of representatives needed for any family of approximate drawings as specified below. The representatives come from the family.

Use the approximate parameters of [Note 1550, Section 1](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english). Affine coordinates $(x,y),(s,b)$ have moduli at most $B$, and $|y-sx-b|\le\tau$ on flags. Each radius $\omega\in(0,1]$ disk contains at most $g=m^{o(1)}$ designated abscissae in a row or slopes in a pencil. Write $\ell=1+\log\log(4m)$ and assume
$$
          B\ge2(|P|+|Q|)/\omega,\qquad
                \tau\le B^{-\ell h_m},\qquad h_m\longrightarrow\infty ,
$$
where $P,Q$ are the label sets. Each drawing agrees with its representative under a common matrix and its dual action with matrix and inverse norms at most $B^{C}$ and projective sine errors at all labels at most $B^{C\ell}\tau$. The constant $C$ is absolute and $\tau=0$ is allowed.

[Note 1870](1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#english) gives an explicit count yielding a subpower for sufficiently small losses. The new bound applies to arbitrary logarithmic loss $o(\log m)$, without a corresponding explicit rate.

## 2. Separation in balanced distance suffices

Use the same $E_*,\pi$ from [Note 1846](1846_uniform_flag_mass_exponents_and_a_sharp_limit_law.md#english) for point balancing as in [Note 1550](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english). Let $D$ be the square root of the sum of mean squared sine distances on the two marginals of $\pi$, minimized over a common unitary action. The balancing maps and inverses have norms $B^{O(1)}$. Every subsequential limit in balanced frames is unitarily equivalent to a real or complex uniform flag law by [Note 1837](1837_the_sharp_complex_flag_inequality_and_classification_of_diffuse_limits.md#english) and the initial frame argument in [Note 1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english). In particular the point marginal gives zero mass to every proper complex projective subspace.

Here is a converse comparison test. If a projectivity matches two drawings on the original graph with labelwise error $B^{C_1\ell}\tau$ for any fixed $C_1$, then $D=o(1)$. Indeed, transport the transformation to the balanced frames. Errors remain $o(1)$. Normalize the matrix by its largest singular value and pass to a limit. If singular, the limiting source point law gives no mass to the kernel, so the target point law would be supported on a proper subspace. One can omit a small neighborhood of the kernel before taking the limit. This is impossible. If invertible, the limit is projectively unitary since both point barycenters are $I/3$. Indeed by polar decomposition consider only the positive factor. After applying it and normalizing, squared projection length onto its top eigenspace never decreases. For a proper top space the increase is strict outside it and its orthogonal complement, contradicting equal barycenters. The dual maps converge as well, proving the test.

Use a fixed comparison radius $\delta_0>0$ from [Note 1550, Theorem 1](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) and choose a maximal list at balanced distances at least $\delta_0$. Compactness on each finite graph makes this list finite. That theorem gives the required covering precision, so it suffices to bound the separated list. For exact drawings, take any finite list in simultaneous generic affine charts with a sufficiently large $B$, $g=1,\tau=0$ and sufficiently small $\omega$. Inequivalent drawings are automatically separated.

## 3. Conjugation and descent to real coordinates

Use the conjugate balancing matrix for the conjugate drawing $\bar X$. First take entries with $D(X,\bar X)\ge\delta_0/4$. Join different entries $X,Y$ if $D(X,\bar Y)<\delta_0/4$. The triangle inequality and conjugation isometry make this a matching. Dropping one endpoint per edge leaves at least half. Include the conjugates of the survivors. All distinct entries still have fixed separation. The converse test in Section 2 gives eventual incompatibility for every fixed constant. Thus [Note 1890](1890_counting_separated_drawings_by_transverse_line_classes_and_cell_collisions.md#english) applies in the complex case and gives the required subpower bound for this part.

For each remaining $X$, Note 1550 gives a projectivity matching $X$ to $\bar X$ in balanced coordinates with all errors at most
$$
                             \varepsilon=B^{O(\ell)}\tau .
$$
Choose four point labels in $X$ with every triple determinant of unit columns bounded below in modulus by a fixed positive constant. This is uniformly possible by taking neighborhoods of four points in general position in a uniform limit if necessary. Normalize this frame by a matrix with bounded norm and inverse. Use the conjugate frame on the other side. The new comparison matrix moves each coordinate point and $[1:1:1]$ by at most $O(\varepsilon)$, so up to a scalar it is $I+O(\varepsilon)$. Indeed first set the maximum column norm to one. Every off-diagonal entry is $O(\varepsilon)$ and the direction of the column sum makes the three diagonal entries differ by $O(\varepsilon)$. Its dual is equally close to the identity.

Now each point and normal is within $O(\varepsilon)$ of its own conjugate. Set a maximal component to one and take real parts to obtain real columns within $O(\varepsilon)$. Use a common real orthogonal transformation making the absolute last component of every point and second component of every normal larger than $m^{-8}$ in unit representatives. A uniform random rotation has probability $O(m^{-8})$ of each exception, so a union bound suffices. The resulting real affine coordinates have moduli $B^{O(1)}$ and incidence errors $B^{O(\ell)}\tau$.

Two original neighbors of a line with horizontal gap exceeding $\omega$ have original sine distance at least $\omega/(4B^2)$, and similarly for slope gaps of lines at a point. After the transformations and real parts, such pairs are still separated by $B^{-O(1)}$. In the new drawing the vertical gap on a row is at most $B^{O(1)}$ times the horizontal gap plus twice the residual. Thus originally separated abscissae still have gap at least $B^{-O(1)}$. Dually the gap in intercepts at a point is controlled by the slope gap and residual. Choose $\omega'=B^{-C_2}$ sufficiently small. The original parameters of any labels in a new disk have pairwise gaps at most $\omega$, so there are at most $g$ such labels. Increasing a fixed power to $B'=B^{C_3}$ gives all approximate hypotheses for the real drawings, with a possibly modified $h_m$ still tending to infinity.

If two resulting real drawings were compatible for any fixed comparison constant, composition with the transformations and inverses and absorption of the errors from real parts would give the converse test of Section 2 on the originals. This would contradict separation. Thus [Note 1890](1890_counting_separated_drawings_by_transverse_line_classes_and_cell_collisions.md#english) applies in the real case too. This proves the approximate cover and exact count.

## 4. From labels to a common field

As in [Note 1635](1635_polynomially_many_complex_projective_drawings_at_an_explicit_density.md#english), a frame exists in every exact drawing. Take two different lines and two neighbors on each away from the intersection. The critical rectangle condition applied after deleting one vertex gives minimum degree at least $11/20$ of the average on that side. Send the frame to the coordinate points and $[1:1:1]$, then normalize each column by a nonzero component. If there is a transcendental coordinate, map a transcendence basis of the finitely generated field to infinitely many different algebraically independent tuples, extending over the finite algebraic part. The resulting normalized injective drawings are distinct, contrary to the finite count. Thus all coordinates are algebraic. Each embedding of their common field gives a distinct normalized labeled drawing, preserving nonzero minors and required incidences. The first bound therefore gives degree $m^{o(1)}$ as well. $\square$

The representatives of an approximate cover may themselves have nonzero errors. The count alone gives no simultaneous replacement of narrow strips by exact lines.
