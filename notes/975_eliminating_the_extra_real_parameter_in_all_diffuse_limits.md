# 975　只要极限两端都不聚成原子，早期方程组就能免去唯一的实参数

2026-12-23 · [同时分散](954_simultaneous_power_spread_in_rows_and_pencils.md#main) · [消元](967_a_regular_incidence_basis_with_subpower_many_free_seed_coordinates.md#main) · [八维界](971_eight_tangent_directions_under_an_absolutely_continuous_flag_limit.md#main) · [临界实关联](974_diffuse_real_flags_at_the_critical_rectangle_exponent_have_density.md#main) · [English proof](#english)

<a id="critical"></a>

## 1　可以取到临界矩形界

取平面弱网没有固定幂次改进的反设。沿用 954 的早期表 $G$、分散尺度 $\omega$、误差 $\tau$，及两段 $W,F$。以 $m$ 为原行长参数，$n$ 为当前点数与行数之和。可再限制两侧，使两端仍有 $m^{3+o(1)}$ 项，各度 $m^{1+o(1)}$，并且归一化后任意两侧占比 $a,b$ 及其间边占比 $e$ 都满足
$$
                e\le(ab)^{11/20},\qquad e\le(ab)^{2/3}+o(1).       \tag{1}
$$
余项一致，临界项的系数为一。继续使用原早期行的方向及截距，有限深度恢复只要求原行误差和方向分散。

**证明。** 相对于 $G$ 两侧实际大小归一化。由 954 的子表界和最大度界，可用 $H=m^{o(1)}\to\infty$ 使
$$
            e\le H\min\{(ab)^{3/5},(ab)^{2/3}+(a+b)/m\}.
$$
取 $\sigma\downarrow0$ 充分慢使 $(2H)^{1/\sigma}=m^{o(1)}$。在 $ab\ge m^{-1/8}$ 内最大化 $e/(ab)^{2/3-\sigma}$，最大值至少一，故最优处 $ab\ge(2H)^{-1/\sigma}=m^{-o(1)}$。两端与边数均未损失固定幂次。删单点仍合格，故最小度至少为各侧新平均度的 $2/3-\sigma$ 倍。对新表的占比 $u,v$，若 $abuv\ge m^{-1/8}$，用极大性得 $(uv)^{2/3-\sigma}$，它在 $[0,1]$ 上一致趋于 $(uv)^{2/3}$。否则用 $m^{o(1)}(uv)^{3/5}\le(uv)^{11/20}$，这一支也是 $o(1)$。证毕。

原有的每行、每束短区间上界不因限制增大。每个保留点在 $W,F$ 中各有 $m^{1-o(1)}$ 次指定出现。故按 954 第 2 节重新选晚期长行，沿用原高度增长。把 $n$ 调为新和只会减小 $A=(2n/\omega)^{1+\log\log(4n)}$。960–962 的抽样与剪枝在这个规模上重做，所用的 417 及 454 的子集条件保持，因为均在这些点行间的原关联上使用，未改点的位置。

<a id="limit"></a>

## 2　一个足够的条件及其逆否形式

**定理 1。** 设在第 1 节早期表的一条子序列中，可以选至少固定正比例的边，端点原坐标在固定有界盒内，联合位置分布有一个弱极限，且其中有一份正质量子测度，两侧的点位置 $(x,y)$ 与直线位置 $(s,b)$ 分布都没有原子。沿这条收敛子列可在 967 定理 1 及证明中只固定四点标架，完全删去 $\theta$。结果为
$$
 \boxed{\quad r=2s_0-8,\qquad P_j(z_1,\ldots,z_r)=0,\quad
          j=1,\ldots,r.\quad}                                    \tag{2}
$$
这里 $s_0\le m^\epsilon$ 为种子数，$\epsilon>0$ 可任意预定。每式次数、系数绝对值与所用变量个数只有依赖 $\epsilon$ 的界，系数均为整数。所得精确实解正则，雅可比逆至多 $A^{O_\epsilon(1)}$，所还原的 $2n-8$ 条早期关联精确成立。晚期分档结论不变。

允许先把表变换到这样的坐标图。所用射影变换要在参与的点线处有定义，两侧换图和逆换图的坐标、一阶导数、齐次归一因子和倒数均有 $A$ 的固定幂界。只要求所选边端点换图后有固定常数界，未选点线仍在原图中处理。

**证明。** 由 (1)，将正比例的边归一化，其极限满足 974 的临界矩形界，参考测度用所选两侧顶点等权计数的极限，或用原等权顶点在所选端点上的限制的极限。后一种选择直接给出常数界。由可忽略的关联残差，极限为真实关联。条件中的子测度同样满足临界界。故由 974 推论 2，它有三维密度。971 定理 1 给出八维界。

若预先换图，则只在 971 的正比例子表 $D$ 上使用新图。归一化以前的速度可能有 $A^{O(1)}$ 界，(4) 的最小误差及最优系数上界也改为 $A^{O(1)}$。换图微分的残差是原残差微分乘两端归一因子，再加原残差乘因子的微分，仍可忽略。若中位误差可忽略，把减去的射影场通过同一矩阵共轭回原坐标后，再在原表用 754 传播。共轭矩阵及逆的范数在此还要求至多 $A$ 的固定幂。其余有限速度的论证全在 $D$ 中照用。

在 759 第 3 节的四点固定空间中，若有一个单位向量残差可忽略，则它到射影变化空间的距离也可忽略。这里可直接用 971 第 3 节的正交反证，先去掉射影分量，若余项不小则归一化，违反 971。四点选法及坐标变换有固定幂界，故使四点速度可忽略的这个射影场的系数可忽略，矛盾。于是无需固定第五点分量。按 967 取首次生成用的 $2(n-s_0)$ 条关联，剩下的自由度为 $2s_0-8$。该篇限制雅可比、选最大子式、清分母及压缩映射的证明逐字适用。$s_0$ 可取至少五以免空矩阵约定。$\square$

**推论 2。** 若存在第九个可忽略奇异值，则在上述任一允许的有界观察图中，任何正比例边的极限都集中在至多可数个点的星与至多可数条直线的星之并上。确实，去掉两侧全部位置原子上的边，余下若有正质量便满足定理 1 的条件。这里是关于极限的结论，原有的有限点和线仍然可以全部互异。

<a id="gap"></a>

## 3　与原题的距离

由 (2) 可知解的各坐标都是实代数数。一个直接证明是若有超越坐标，取这些坐标生成的域的一组超越基，对其中一项取形式偏导并唯一延拓至该域。对 (2) 求导，雅可比可逆使全部坐标的导数都为零，矛盾。

还有两处不能省略。第一，954 的短区间长度可以随规模任意小，尚未在一般表中找到这里要求的无原子极限。第二，就算已得 (2)，方程数仍能增长。固定次数的正则方阵没有自动给出 952 要求的逐项低次数、短系数逼近。尚未由此推出平面上界的固定幂次改进。

<a id="english"></a>

## English proof

Starting from 954, maximize the normalized edge share divided by $(ab)^{2/3-\sigma}$ over $ab\ge m^{-1/8}$. Take $\sigma$ tending to zero slowly enough that $(2H)^{1/\sigma}=m^{o(1)}$ for the subpower factor in the inherited incidence bound. The maximizing product is at least $(2H)^{-1/\sigma}$. Deleting one vertex is still admissible. Large subsets obey the new extremal bound, small ones the inherited $3/5$ bound with a subpower factor. This proves (1) uniformly and keeps both degrees and sizes at their previous powers. Reapply the recovery argument on this table, retaining the original positions and early row approximations.

Suppose some positive fraction of edges has a bounded position limit containing a positive submeasure diffuse on both sides. Its critical rectangle estimate follows from (1) with the restricted uniform vertex limits as reference measures. By 974 this submeasure has a density. Theorem 971 rules out a ninth negligible singular value. An initial projective rechart is allowed with the fixed power bounds stated above, including both matrix norms. Use the new chart only on the limiting subtable and pull the median field back to propagate on the original graph.

After fixing the four projective frame points no negligible direction remains, since evaluation there controls the eight projective coefficients with a fixed power loss by 759. The elimination of 967 now leaves $2s_0-8$ variables, without any extra real coefficient. The actual inverse and residual estimates are unaffected. A regular root of a square integer system has algebraic coordinates by differentiating with respect to a transcendence basis. No adequate bound on individual algebraic degrees follows here. Conversely a ninth negligible direction would force all such limits to be supported on a countable union of stars at point or line atoms.
