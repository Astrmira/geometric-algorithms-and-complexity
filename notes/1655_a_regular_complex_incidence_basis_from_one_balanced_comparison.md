# 1655　只平衡参考画法即可选出正则复关联方基

2026-12-26 UTC · 手册第 2 问 · [复射影比较](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english) · [混合范数权](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md#english) · [实方基](1308_subpower_logarithmic_counts_of_real_projective_realizations_and_approximate_models.md#main) · [English proof](#english)

<a id="main"></a>
## 1　统一的局部结论

令 $t\to\infty$，简单二分图 $H$ 两侧各有 $t^{3+o(1)}$ 个顶点、$t^{4+o(1)}$ 条旗，最大度至多 $t^{1+o(1)}$。每个两侧大小为 $u,v$ 的矩形含旗至多 $t^{o(1)}((uv)^{2/3}+u+v)$，且两侧比例 $a,b$ 的矩形所含旗比例至多 $(ab)^{11/20}$。

复仿射点 $(x,y)$ 和行 $(s,b)$ 满足 $|y-sx-b|\le\tau$ 于指定旗，坐标的模至多 $B$。任一行的横坐标、任一束的斜率，在半径 $\omega\in(0,1]$ 的任一闭盘内至多有 $g=t^{o(1)}$ 个邻居。令 $n=|V(H)|$，$B\ge 2n/\omega$，$Q=B^{1+\log\log(4t)}$，$\tau\le Q^{-h_t}$，$h_t\to\infty$。

**定理 1。** 以四个实际点为射影标架，分别固定为三个坐标点与全一向量，其他点列向量和行的系数列向量各按一个最大绝对分量归一为一。可选这样的标架，其变换矩阵和逆的范数至多 $B^{O(1)}$，而对全部旗方程 $f_e=l_i^\top p_v$，在实际归一化画法 $z$ 上有
$$
                     \|w\|_\infty\le Q^{O(1)}\|Df(z)w\|_\infty .       \tag{1}
$$
导数取在剩余的 $2n-8$ 个复坐标上。可选 $2n-8$ 条真实旗，使其方程组成的方阵在离 $z$ 至多 $Q^{O(1)}\tau$ 处有一个正则复根。实输入可以取实根。

## 2　保持同一张标架

选一个点及两条过它的指定近似行，斜率相距至少 $\omega$。每行再选两点，它们与中心的三个横坐标两两相距至少 $\omega$。最小度至少是本侧平均度的 $11/20$，因此可以避开所需的常数个盘。把两行平移至通过中心，四点各沿纵向移动至相应行，移动量至多 $2\tau$。任一三点仿射行列式的模为一条横距、另一条到中心的横距和斜率差三者模的乘积，至少 $\omega^3$。还原后仍至少 $\omega^3/2$，特别是选出的标号不同。取前三个点为列，用第四点在该基下的三个系数分别缩放各列，再求逆即为所需变换。克拉默法则给出矩阵、逆及所有归一化因子与其倒数的 $B^{O(1)}$ 界。行用逆转置变换。

假设 (1) 失败。取子列及单位最大范数方向 $w$，使 $\tau,\|Df(z)w\|_\infty\le Q^{-h}$，$h\to\infty$。取 $r=Q^{-\sqrt h}$，仅改动自由分量为 $z+rw$。每个方程为至多二次、只用两个端点，故两画法的归一化关联残差均为 $O(r^2)$。两画法保留相同四点。

用第 1549 篇定理 1 的边概率，按第 1550 篇仅平衡原来的参考画法。将第二份坐标也从标架图经同一变换送入参考画法的平衡图。所有变换及逆的范数至多 $B^{O(1)}$。在单位代表下，两图的逐点射影距离至多 $B^{O(1)}r=o(1)$，关联误差至多 $B^{O(1)}r^2$。

这里用第 1550 篇第 3、5 节的单边比较步骤，明确所需范围。删去小质量点、检查条件二阶矩和剥去坏集合均只在参考图上进行。该篇第 3 节对第二份单位标号仅使用趋零的保留距离，以及当其大于误差的任意固定倍数时的一阶关联式。因此第 5 节的校正也适用。若当前保留距离 $d$ 大于当前误差的充分大固定倍数，可以用矩阵 $\exp(-dA)$ 将距离至少减半，其中 $\|A\|$ 一致有界。否则已经到达误差尺度。校正长度之和至多初始距离的两倍，故累计条件数有界。初始保留距离为零时无需校正。由此保留距离至多 $B^{O(1)}r^2$。保留顶点的个别权重至少 $t^{-6}$，两侧各至少有 $t^{3-o(1)}$ 个，故这些顶点逐点满足同阶的 $B$ 幂界。

换回原图并从保留顶点传播。每次在参考图用两个相距至少 $\omega$ 的已知邻居，读数误差至多放大 $B^{O(1)}$ 倍。第 1550 篇第 5 节给出 $O(1+\log\log(4t))$ 轮。再回到四点固定图，得到一个把第二份标号送到第一份的射影变换，每个标号的夹角正弦误差至多 $\epsilon=Q^{O(1)}r^2$。

将此矩阵按最大绝对元归一。由三个坐标点，其非对角元均为 $O(\epsilon)$。由全一向量，任两对角元之差为 $O(\epsilon)$。因此矩阵距非零标量矩阵至多 $O(\epsilon)$，该标量模趋于一。点、行在原归一分量下的逐坐标差均为 $O(\epsilon)=o(r)$，与 $\|w\|_\infty=1$ 矛盾。得到 (1)。

## 3　从微分到方基

在 $Df(z)$ 中取绝对行列式最大的满秩方阵 $J$。换行法表明每一行在所选行基下的系数模至多一，故由 (1) 得 $\|J^{-1}\|_\infty\le Q^{O(1)}$。令 $F$ 为所选方程。映射 $u\mapsto u-J^{-1}F(u)$ 在 $z$ 处位移至多 $Q^{O(1)}\tau$，导数为零，二阶导数有 $Q$ 幂界。取初始位移两倍为半径，非零时得到压缩自映射，且邻域内导数 $DF$ 可逆。初始位移为零则已有正则根。实输入时沿实坐标空间迭代。$\square$

<a id="english"></a>
# A regular complex incidence basis from one balanced comparison

**Abstract.** A comparison with a perturbation in fixed frame coordinates gives a quantitative left inverse for the complex incidence differential. Only the reference drawing needs balancing. The resulting square system uses actual flags and has a regular root near the given coordinates.

## 1. Statement

Along $t\to\infty$, a simple bipartite graph $H$ has both side sizes $t^{3+o(1)}$, edge count $t^{4+o(1)}$ and maximum degree at most $t^{1+o(1)}$. Each rectangle with side sizes $u,v$ contains at most $t^{o(1)}((uv)^{2/3}+u+v)$ edges. Each rectangle with side fractions $a,b$ carries edge fraction at most $(ab)^{11/20}$.

Complex affine points $(x,y)$ and lines $(s,b)$ satisfy $|y-sx-b|\le\tau$ on edges and all coordinates have modulus at most $B$. On any row or pencil there are at most $g=t^{o(1)}$ neighboring abscissae or slopes respectively in each closed disk of radius $\omega\in(0,1]$. Put $n=|V(H)|$, $B\ge2n/\omega$, $Q=B^{1+\log\log(4t)}$, $\tau\le Q^{-h_t}$ with $h_t\to\infty$.

**Theorem 1.** One can send four actual points to the standard projective frame of three coordinate points and the all-ones vector by a matrix with norms of it and its inverse bounded by $B^{O(1)}$. Normalize each other point column and line coefficient column by setting one largest entry in modulus to one. For all incidence equations $f_e=l_i^\top p_v$ at the normalized drawing $z$,
$$
                    \|w\|_\infty\le Q^{O(1)}\|Df(z)w\|_\infty .         \tag{1}
$$
Use the remaining $2n-8$ complex coordinates. One can choose $2n-8$ actual flags whose equations have a regular complex root within $Q^{O(1)}\tau$ of $z$. Real data allow a real root.

## 2. Keeping the same four points

At a point choose two neighboring lines with slopes separated by at least $\omega$. On each choose two more neighbors so that the three abscissae including the center are pairwise separated by at least $\omega$. Minimum degree is at least $11/20$ times the corresponding average, so a bounded number of disks can be avoided. Translate the lines to pass through the center and move the four points vertically onto their respective lines, changing ordinates by at most $2\tau$. Each affine determinant of three moved points has modulus equal to the product of one horizontal gap, one horizontal distance from the center and the slope gap, in absolute values. This is at least $\omega^3$. On restoring the points the bound is at least $\omega^3/2$, also proving distinctness. Use the first three columns as a basis, multiply each by its corresponding coefficient in the expansion of the fourth and invert the matrix. Cramer's rule gives the bounds on the matrix, its inverse and both directions of every normalization factor. Use inverse transpose on covectors.

If (1) fails, pass to a subsequence with unit maximum norm $w$ and $\tau,\|Df(z)w\|_\infty\le Q^{-h}$ for $h\to\infty$. Set $r=Q^{-\sqrt h}$ and change only the free coordinates to $z+rw$. Each equation has degree at most two with only two endpoints, so both residual lists are $O(r^2)$. The four frame points are unchanged.

Use the edge probability from [Theorem 1 of Note 1549](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md#english) and balance the reference drawing as in [Note 1550](1550_complex_stability_and_a_uniform_comparison_radius_in_the_projective_plane.md#english). Carry the second drawing from the frame chart to the balanced chart by the same transformation. All matrix and inverse norms are bounded by $B^{O(1)}$. With unit representatives the labelwise projective distances are at most $B^{O(1)}r=o(1)$ and edge errors are at most $B^{O(1)}r^2$.

We specify the one-sided comparison used here. In Sections 3 and 5 of Note 1550, trimming small masses, checking the conditional second moments and pruning bad sets use only the reference. For the second list of unit directions Section 3 uses vanishing retained distance and the linearized edge equation when the residual is of smaller order than that distance. Hence the correction in Section 5 applies. If the current retained distance $d$ exceeds a sufficiently large constant times the current error, a matrix $\exp(-dA)$ with bounded $\|A\|$ at least halves it. Otherwise the error scale is reached. The sum of the lengths is at most twice the original distance, giving bounded cumulative condition number. Initial zero retained distance requires no correction. The resulting retained distance is at most $B^{O(1)}r^2$. Retained vertices have individual mass at least $t^{-6}$ and number $t^{3-o(1)}$ or more per side. Their individual errors still have the stated form.

Return to the original chart for propagation. Each step uses two known neighbors separated by at least $\omega$ in the reference and amplifies errors by at most $B^{O(1)}$. Section 5 of Note 1550 gives $O(1+\log\log(4t))$ rounds. Return to the fixed frame, obtaining a projectivity carrying the second list to the first to within $\epsilon=Q^{O(1)}r^2$ in sine of projective angle at each label.

Normalize this matrix to have maximum entry modulus one. The three coordinate points force every off-diagonal entry to be $O(\epsilon)$. The all-ones vector forces every difference of diagonal entries to be $O(\epsilon)$. Thus the matrix is within $O(\epsilon)$ of a scalar matrix whose scalar has modulus tending to one. Both point and line coordinate changes in the original normalizations are $O(\epsilon)=o(r)$, contradicting the unit norm of $w$. This proves (1).

## 3. Selecting a square system

Choose a full-rank square submatrix $J$ of $Df(z)$ of maximal absolute determinant. Replacing one row shows that the coordinates of every row in this basis have modulus at most one. Hence (1) gives $\|J^{-1}\|_\infty\le Q^{O(1)}$. Let $F$ consist of the selected equations. The map $u\mapsto u-J^{-1}F(u)$ moves $z$ by at most $Q^{O(1)}\tau$, has zero derivative there and second derivative bounded by a power of $Q$. In a ball of radius twice the initial displacement this gives a contracting self-map if the displacement is positive, with $DF$ invertible throughout. At zero displacement we already have the regular root. For real data iterate in real coordinates. $\square$
