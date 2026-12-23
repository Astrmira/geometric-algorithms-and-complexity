# 971　有关联的绝对连续极限时，九维界降到八维

2026-12-23 · [双侧传播](754_a_field_of_incidence_values_with_at_most_four_independent_coordinates.md#main) · [至多九维](757_at_most_one_direction_beyond_infinitesimal_projectivities.md#main) · [正体积射影一致](970_projective_agreement_on_a_positive_measure_set_of_real_flags.md#main) · [English proof](#english)

<a id="main"></a>

## 1　临界密度与极限条件

给一列二部表，每端非空。子表两端的顶点数占比分别为 $a,b$，所含关联数占总关联数的比例为 $e$。设 $1/2<p_0<2/3$ 固定，全表一致满足
$$
              e\le(ab)^{p_0},\qquad e\le C(ab)^{2/3}+o(1) .         \tag{1}
$$
原表坐标为 $(x,y)$ 和 $(s,b_i)$，以 $b_i$ 表直线截距。取 754 的分散条件、尺度 $A$ 及误差约定，$|x|,|s|\le1$，其余坐标有 $A$ 的固定幂上界，且
$$
                   \max_{ui\in E}|y_u-s_i x_u-b_i|
                                    =A^{-\omega(1)} .
$$
此处和下文的可忽略误差都允许为零。记
$$
       (\mathcal J v)_{ui}=Y_u-s_i X_u-a_i x_u-c_i
$$
为点和线的联合微分，奇异值从小到大排，计入核的重数。

**极限条件。** 可留正比例的关联，使其两端原坐标都在固定有界盒内。让所留关联等权，其 $(x_u,y_u,s_i)$ 的分布弱收敛到一份有非零绝对连续部分的测度。仅在一条子序列上成立时，以下结论也只用在这条子序列。

**定理 1。** 在 (1) 和极限条件下，有固定 $C_1$ 使充分大时
$$
                           \sigma_9(\mathcal J)\ge A^{-C_1}.       \tag{2}
$$
前八个奇异值可忽略。若本来就是精确实点线关联，核维数恰为八。对精确关联只需任取适合的正分散尺度，可在旋转和缩放后使用，缩放不能破坏极限条件。

这里不假设点速度或线速度的分布存在有界密度。关键是先对位置限制，按中位误差归一化速度，再排除速度逃逸。单有 (1) 未给出极限条件。

<a id="restrict"></a>

## 2　留下绝对连续的一块再做一次极大化

可从极限条件的关联中再留正比例，使弱极限完全绝对连续。取极限的非零绝对连续部分。用直径趋零的有限盒分划，分界的极限测度为零。在固定分划的每盒中，按目标子测度要求的质量取相应数目的关联，不足则全取。舍入按原总数归一后消失。逐级取足够慢的对角序列即可。总关联数趋于无穷由极限条件保证。以下用原表总关联数归一化。

固定 $1/2<q<p_0$。在所留边中限制两侧顶点，最大化 $e'/(ab)^q$，其中 $e'$ 只数所留边。最大值有正常数下界，而 $e'\le(ab)^{p_0}$，故两端占比、边占比都有正常数下界。称所得表为 $D$。归一到 $D$ 自己后，其内部密度界为
$$
              e_D\le(a_D b_D)^q,\qquad
              e_D\le C'(a_D b_D)^{2/3}+o(1).                     \tag{3}
$$
第一项用极大性，第二项用正比例。删去一侧任意顶点集可知其边缘质量至少为该侧占比的 $q$ 倍，因为 $1-(1-t)^q\ge qt$。在任一弱收敛子列上，$D$ 的关联投影由先前的绝对连续极限乘常数支配。两侧顶点各自的等权位置极限也绝对连续。直线一侧用 $b_i=y_u-s_i x_u+o(1)$ 和 968 的等体积换元。

<a id="normalize"></a>

## 3　选一个不能由射影变化解释的归一化

若 (2) 失败，沿子列取一个单位变化 $v$，与全表八个射影变化正交且 $\|\mathcal Jv\|_2$ 可忽略。只须在前九个右奇异向量张成的空间内加八条正交条件。由第 2 节的位置绝对连续性，点侧任一非零射影向量多项式不能在固定正比例的 $D$ 点上趋于零。更精确地，系数归一为一时有一致的正分位数下界。否则把系数和位置测度同时取子列极限，非零多项式的零集有正面积，矛盾。

在 $D$ 的等权点上取
$$
       \rho=\min_{V\ {\rm 射影}}
             \operatorname{med}_{u\in D}|(X_u,Y_u)-V(x_u,y_u)| .  \tag{4}
$$
用使至少一半点不超过它的最小阈值。原速度有界一，零场可选，故 $\rho\le1$，上述分位数下界使最优系数有常数界。目标连续，极小值可达。减去该场及相应线场，不再环绕中心改变输入点线。对近似关联，射影场造成的微分残差是原关联误差乘有固定幂界的系数，故仍可忽略。

断言 $\rho\ge A^{-O(1)}$。否则沿子列有至少正比例的全表标号在减去射影场后速度可忽略。由 (1) 第一项和删集，所负担边也占正比例。把 $Y-sX$ 用作 [754 引理 1](754_a_field_of_incidence_values_with_at_most_four_independent_coordinates.md#main) 的两侧仿射值。沿束的系数为点速度，沿行的系数为线速度。传播得全表变化与射影场一致到可忽略误差，违反单位范数及正交性。因 $n\le A$，从逐项误差到欧氏范数仍可忽略。

减去 (4) 的最优场再除以 $\rho$。现在残差仍可忽略，$D$ 中至少一半点速度模长至多一，而任何射影场都不能使至少一半点的误差严格小于一。

<a id="escape"></a>

## 4　有界的一端不能接到无穷远

把两侧速度 $w$ 都换成 $w/(1+|w|)$ 以便取紧极限，单位球面表示逃逸的方向。对 $D$ 两侧等权顶点与等权关联同时取弱收敛子列，分别得到 $\mu,\nu,\Lambda$。由 (3) 两个矩形界都传到极限。具体先取边界零质量的集合，再用正则性作外逼近。也可用开集、闭包及弱收敛的两侧不等式。边缘下界也保持，另由矩形界有边缘对相应顶点律绝对连续。以下位置 $x,s$ 在顶点律下都无原子。

**引理 2。** 若两侧限制到可测集合后，边上一个点端给出的实数等于一个线端给出的实数，且至少一端的这个数在相应顶点律下无原子，则这些边质量为零。

**证明。** 取将无原子一侧分到每份质量至多 $\eta$ 的有限实轴分划。另一端用同一分划。两侧各份质量记 $a_j,b_j$，则所有相等边的质量至多
$$
       \sum_j(a_jb_j)^q
          \le\eta^{q-1/2}\sum_j\sqrt{a_jb_j}
          \le\eta^{q-1/2}.
$$
令 $\eta$ 趋零。$\square$

若点端速度有限而线端逃逸，归一化方程给线端逃逸方向 $(a',c')$ 满足 $a'x+c'=0$。因方向非零，$x$ 是线端决定的唯一值，违反引理 2。严格地说，将残差方程乘上两端 $1/(1+|w|)$ 的乘积就在紧球上得到连续方程，其极限给出所述关系。反向逃逸同理，此时 $s$ 被点端确定。

故除零质量外有限只接有限。设有限端在顶点律中所占质量为 $\alpha,\beta$，则
$$
      1\le(\alpha\beta)^q+((1-\alpha)(1-\beta))^q\le1 .
$$
第二步由 $q>1/2$ 和柯西不等式，且只能两侧全有限或两侧全逃逸。由第 3 节，极限中至少一半点端落在原速度的闭单位球，因此两侧全有限。

<a id="end"></a>

## 5　从精确的一块传到所有位置

恢复有限速度的实际坐标，极限满足 (1) 对应的精确关联及其精确微分。由 (3) 的临界项和第 2 节，970 推论 2 适用。减去所得射影场，正质量的边两端速度皆零。若点端速度为零而线端非零，则 $x$ 由线端唯一确定。反向则 $s$ 由点端确定。再用引理 2，零速度只接零速度。上一节的两块不等式说明几乎所有顶点都由同一射影场给出。

回到第 3 节的归一化。在分母有界离零的有限速度部分，速度及位置的评价连续。极限中误差小于 $1/2$ 的开集具有全质量，故原表中充分大时超过一半。这违反 (4)，证明 (2)。八个射影变化确实给出八个可忽略奇异方向。系数向量映到点速度的最小伸长由第 3 节分位数估计控制，残差由原表误差控制。$\square$

<a id="english"></a>

## English proof

Assume the two uniform density bounds (1), the spread and negligible error conventions of 754, and the stated absolutely continuous component for the flag limit of a positive fraction of the edges. Then the ninth singular value has a fixed inverse power lower bound and the first eight are negligible.

First thin within successively finer continuity boxes to realize a purely absolutely continuous edge limit of positive mass. Maximize the retained edge fraction divided by $(ab)^q$ for $1/2<q<p_0$. The first bound of (1) keeps both sides and the edges macroscopic. The resulting graph $D$ satisfies (3). Its edge marginals dominate $q$ times the uniform vertex measures by removing sets of vertices. All subsequential position limits on both sides are absolutely continuous by domination.

If the ninth singular value is negligible along a subsequence, take a unit approximate null vector perpendicular to all projectivities. Minimize the point median error from a projective field on $D$. The minimum is attained with bounded coefficients. Indeed norm-one coefficient vectors have a uniformly positive median evaluation on this compact point set by absolute continuity of every limiting position law. If the median were negligible, the remaining point velocities would be negligible on a positive fraction of the original vertices. Apply the propagation lemma of 754 to $Y-sX\simeq ax+c$. This contradicts orthogonality and unit norm. Thus subtraction of the minimizing field and division by its median preserve negligible residuals, with new optimal median one.

Compactify each velocity by $w/(1+|w|)$ and pass to limiting vertex and edge laws on $D$. Both bounds (3) pass to measurable rectangles by regularity. An equality of a point observable with a line observable has zero edge mass whenever one has a nonatomic vertex law. Partition its range into bins of mass at most $\eta$ and sum $(a_j b_j)^q$, obtaining at most $\eta^{q-1/2}$. On an edge with just one infinite velocity, the limiting normalized equation determines the other endpoint's $x$ or $s$, which is impossible by this observation. Hence finite endpoints only meet finite endpoints. The first bound of (3) and Cauchy force the finite masses to be both zero or both one. At least half the points have finite velocity, so both masses are one.

The critical bound of (3) now permits Corollary 970 on the actual finite velocities. After subtracting one projective field a positive mass of edges has zero velocities at both ends. An edge with exactly one nonzero endpoint would again determine $x$ or $s$. By the same two-class inequality the velocities agree almost surely with that field. Weak convergence gives median error below one on $D$ for sufficiently large indices, a contradiction. The eight projectivities themselves have negligible residual and independent evaluations by the median bound.
