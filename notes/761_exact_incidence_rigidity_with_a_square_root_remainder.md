# 761　精确点线关联的九维界允许根号余项

2026-12-19 · [English proof](#english) · [沿两侧的多项式](754_a_field_of_incidence_values_with_at_most_four_independent_coordinates.md#main) · [射影运动](755_algebraic_first_variations_are_projective.md#main) · [四维提升](756_a_nonprojective_variation_cannot_concentrate_on_a_hypersurface.md#main) · [比较两个运动](757_at_most_one_direction_beyond_infinitesimal_projectivities.md#identity) · [点线应用](762_nine_dimensional_rigidity_for_real_point_line_arrangements.md#main)

<a id="main"></a>

## 1　只需控制两类顶点集之间的边数

给实平面上互异的点和互异的直线，取任意一部分真实关联作为边。两侧大小为 $N,J$，边数为 $I$。用旋转避开竖线。按 $y=sx+b$ 写关联方程，记联合微分为 $\mathcal J$。

**定理 1。** 固定 $5/8<p<1$ 和 $\kappa>0$。有常数 $d_0,\eta_0>0$，使得在下列条件下
$$
                              \dim\ker\mathcal J\le9 .
$$
两侧最小度数都至少为 $d_0$，且各自至少为本侧平均度数的 $\kappa$ 倍。任意点集和线集在两侧的占比分别为 $a,b$ 时，它们之间的边占比满足
$$
                         \mu\le (ab)^p+\eta_0\sqrt{ab}.              \tag{1}
$$
不要求横距比或斜率比有界。下面给出精确版本的证明，避免把 (1) 当成 754 的无余项密度界。

<a id="zeros"></a>

## 2　从正比例的零值传遍全表

反设有一列违反结论的表，最小度数趋于无穷且 (1) 的余项系数 $\eta\to0$。对任意固定次数 $D$，设关联上的同一个数在每条线上是 $x$ 的至多 $D$ 次多项式，在每个过点线束上是 $s$ 的至多 $D$ 次多项式。局部多项式可以不同。若一张表中有固定比例 $\gamma>0$ 的边取零，则充分大时全表取零。

在任一顶点，$D+1$ 个零就使其全部边取零，因为本侧参数在该顶点互异。设所有尚未整行或整束取零的点、线比例分别为 $a,b$。每个这样顶点至多有 $D$ 条边接到另一侧已全零的顶点。这些边为 $o(I)$。两块对角部分遂给
$$
                 1\le (ab)^p+((1-a)(1-b))^p+o(1).
$$
由柯西不等式 $\sqrt{ab}+\sqrt{(1-a)(1-b)}\le1$，且 $2p>1$，故沿子序列的极限只能是 $(0,0)$ 或 $(1,1)$。后一种不可能，未全零的点共只有 $DN=o(I)$ 条零边，全零点若占比趋零则由 (1) 也只占 $o(I)$ 条边。

若 $a+b>0$，按最小度数和每个顶点最多损失 $D$ 条边，
$$
    (\kappa/2)\max(a,b)\le (ab)^p+\eta\sqrt{ab}
                 \le\big((ab)^{p-1/2}+\eta\big)\max(a,b).
$$
与 $a,b\to0$ 矛盾。故确实全部取零。这里即使 $N,J$ 的比无界也成立。

<a id="exact"></a>

## 3　精确关系怎样替代小值

使用 754 的两层超滤，直接取实数域的超幂 $K\subseteq K'$。这里两个序列相等是指相等的位置属于相应超滤，不再模掉任何非零小量。$K$ 实闭，仍可逐项取平方根和奇次实根。一个两侧多项式值在 $K'$ 中为零，就在极限占比为正的一族关联上精确为零，由第 2 节等于在全表为零。这也保证沿每一行与每一束代入后所有系数为零。于是 754 末段的五维二分可原样使用。分割多项式的零值只占 $o(I)$，对其他位置不用估计符号误差，(1) 对固定个数的类给同样的 $o(1)$。故两侧仿射值的超越次数至多四。

755 只用插值和特征零的域运算，现在直接使用精确等式。下面单独检查 756 用到导数的地方。设 $x,y,s,f$ 代数独立，$f=Y-sX=ax+c$，这里暂以 $a,c$ 表示行速度。若某非零 $R(x,y,X,Y)$ 在固定正比例的点上为零，取对 $X,Y$ 的最低次数。取 $T=X+\lambda Y$ 如 756 第 2 节，则在这批点上任何非零 $P(x,y,T)$ 至多在 $o(N)$ 个点取零，否则选含这些点的关联的超滤，违反 $f$ 的超越性。

每行将 $(x,y,X,Y)$ 换成 $(z,sz+b,t,st+az+c)$。若所得二元多项式恒为零的行在这批点上占固定正比例的边，则有正比例的点各遇到两条这样的行。只有至多一条的点合计贡献至多 $N=o(I)$，再用 (1) 即得。对 $t$ 求导，两条不同行的斜率分开，迫使 $R_X,R_Y$ 同为零，违反次数极小。故只损失 $o(I)$ 条边就可令对应行的二元多项式非零。其余关联在各自的平面代数曲线上。按 756 第 4 节对 $(x,y,T)$ 作三维二分，直接在这些曲线上数符号，得到同样的 $C h^p 2^{h(1-5p/3)}+o(1)$ 上界，排除 $R$。

因此 $x,y,X,Y$ 在每个允许的 $K'$ 中代数独立。$s$ 在它们上仍超越，因为若有清分母后的关系，必在正比例点的束上各有超过其次数的不同根，各系数就在这些点上为零。换两侧得行速度的同一结论。由 757 第 2–3 节的两个二次恒等式，射影方向以外至多一维。十个实线性无关的运动可逐表取标准正交基，它们在 $K$ 上仍然独立，因全表关系及内积在超幂中精确成立。这就得到矛盾。$\square$

这里维数是联合微分的核维数。线上的点至少有两个时，点速度唯一确定行速度。下一篇再把它与只用三点共线方程的刚性定义对应起来。

<a id="english"></a>

## English proof

Take distinct real planar points and distinct lines and any subset of their exact incidences. Rotate to avoid vertical lines. Use the joint derivative $\mathcal J$ of the equations $y=sx+b$. For every fixed $5/8<p<1,\kappa>0$ there exist $d_0,\eta_0>0$ with the following property. If both minimum degrees are at least $d_0$ and at least $\kappa$ times the respective averages, and if the fraction of edges between any two vertex sets of fractions $a,b$ satisfies
$$
                         \mu\le (ab)^p+\eta_0\sqrt{ab},
$$
then $\dim\ker\mathcal J\le9$. No spacing assumptions are needed.

Suppose there is a counterexample sequence with both minimum degrees tending to infinity and remainder coefficient $\eta\to0$. An incidence value polynomial of bounded degree $D$ on rows in $x$ and pencils in $s$ must vanish everywhere if it vanishes on a fixed positive fraction of edges, for all sufficiently large tables. Indeed $D+1$ zeros at a vertex make every incident value zero by distinctness. Let $a,b$ be the fractions of points and lines where the values are not identically zero. Each such vertex has at most $D$ edges to fully zero vertices on the other side, costing $o(I)$ edges for $I$ total incidences. Thus
$$
              1\le (ab)^p+((1-a)(1-b))^p+o(1).
$$
By Cauchy–Schwarz and $2p>1$ the limiting pairs can only be $(0,0),(1,1)$. The latter is impossible since nonzero pencils account for at most $DN=o(I)$ zero edges and a vanishing fraction of fully zero pencils carries $o(I)$ edges by the density bound. If $a+b>0$ then the minimum degrees imply
$$
   (\kappa/2)\max(a,b)\le (ab)^p+\eta\sqrt{ab}
                \le ((ab)^{p-1/2}+\eta)\max(a,b),
$$
impossible as $a,b\to0$. This proves exact propagation, even for unbounded side ratios.

Use the two ultrafilters of 754, now taking ordinary real ultrapowers $K\subseteq K'$ with equality on an ultrafilter set. The base field is real closed by coordinatewise roots. A two-sided polynomial value vanishing in $K'$ vanishes on a positive limiting fraction and hence on every edge along the base ultrafilter. On rows and pencils every coefficient of the resulting restrictions then vanishes. The five-dimensional bisections of 754 apply with only $o(I)$ exact zeros removed. For a fixed number of classes the density remainder contributes $o(1)$, so the transcendence degree is at most four.

The algebraic case in 755 uses only interpolation and field operations. For the other case take independent $x,y,s,f$ with $f=Y-sX=ax+c$, now using $a,c$ for line velocities. If a nonzero $R(x,y,X,Y)$ vanishes on a positive fraction of points, minimize its degree in $X,Y$. For $T=X+\lambda Y$ as in 756 §2 any nonzero polynomial in $x,y,T$ vanishes on only $o(N)$ of these points, since otherwise an incidence ultrafilter through such points contradicts independence of $f$.

On a row substitute $(z,sz+b,t,st+az+c)$. If rows with identically zero restrictions account for a positive fraction of edges on the chosen points, a positive fraction of points each meet two such rows. Points meeting at most one account for at most $N=o(I)$ edges, so the assertion follows by the density bound. Differentiating in $t$ at two slopes forces both $R_X,R_Y$ to vanish there, contradicting minimality. Removing $o(I)$ edges thus leaves the relevant incidences on genuine plane curves. Apply the three-dimensional bisections in 756 §4 to $x,y,T$ and count signs directly on these curves. The resulting upper bound $C h^p 2^{h(1-5p/3)}+o(1)$ again rules out $R$.

Thus $x,y,X,Y$ are independent in every allowed $K'$. The slope $s$ is transcendental over them since a relation, after clearing denominators, would have more roots than its degree in a positive fraction of pencils and make every coefficient vanish on those points. Exchange the two sides for the line velocity conclusion. The two quadratic identities in 757 §§2–3 leave at most one motion beyond projectivities. Ten independent real motions could be chosen orthonormal on each table. They would stay independent over $K$ by exact propagation and the inner products in the ultrapower, a contradiction. $\square$

This is a bound on the joint tangent dimension. With at least two points on every line the line velocities are uniquely determined by the point velocities.
