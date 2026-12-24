# 1308　近极值表的实射影实现数与近似实现的代数模型数

2026-12-24 UTC · 手册第 2 问 · [统一子图](1307_a_common_critical_subgraph_for_all_projective_realizations.md#main) · [换图](980_a_diffuse_affine_chart_for_critical_finite_incidence_tables.md#main) · [换回四点标架](975_eliminating_the_extra_real_parameter_in_all_diffuse_limits.md#limit) · [正则方基](967_a_regular_incidence_basis_with_subpower_many_free_seed_coordinates.md#jac) · [根数及高度](1306_an_elementary_height_bound_at_regular_roots_of_sparse_chart_equations.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个子图同时约束全部实现

取 1307 的 $G$，记其两侧顶点总数为 $n$。实现保留指定关联，允许增加关联。所有标号固定，不模去图的自同构。

**定理 1。** 在点侧、线侧各自单射的实射影实现中，模共同的实射影变换，$G$ 只有
$$
                           \le \exp(T^{o(1)})                     \tag{1}
$$
种实现。每一种的关联切空间都恰等于八维射影运动。可把每种实现的齐次坐标选在一个次数至多 $\exp(T^{o(1)})$ 的实数域中。不同实现可用不同数域。这里没有对整个母图的任意稀疏附件作计数。

**定理 2。** 给每个 $T$ 一份近似实现，写 $0<w\le1$，
$$
 B=(2n/w)^{1+\log\log(4n)},\qquad |x_v|,|s_i|\le1,\quad
 |y_v|,|b_i|\le B^{O(1)},\quad |y_v-s_i x_v-b_i|\le\tau
                   \ \ ((v,i)\in G).
$$
每行横距及每束斜率差均至少为 $w$，且 $\tau$ 比 $B$ 的任意固定负幂都小，允许为零。对每个固定 $\eta>0$，事先用图和一份固定生成清单列出至多 $\exp(T^\eta)$ 份带标号的实代数模型。充分大时，存在一个由**四个实际点**给出的共同标架，换图后全部顶点与其中一份模型相距至多 $B^{O_\eta(1)}\tau$。矩阵、逆及所用齐次归一因子和倒数有 $B$ 的幂界。每份所需模型有以下性质。

* 它精确满足 $2n-8$ 条指定关联，且在四点固定图中形成正则方阵。余下指定关联误差至多 $B^{O_\eta(1)}\tau$。
* 模型坐标在一个次数至多 $\exp(T^\eta)$ 的数域内。取任一固定复杂度的整系数有理式，若在模型坐标上的值有定义且非零，其绝对值的对数的绝对值至多 $\exp(T^\eta)$。亦可使该值的定义多项式次数及对数高度至多此界。

模型清单独立于实际取到的 $w,\tau$。后一条复杂度可事先给定任何常数，门槛允许依赖它。齐次坐标比较时在同一分量为一的图内进行。顶点可以各用不同分量。用到哪些图不必计入 (1)。

<a id="rank"></a>

## 2　对所有实现一致的刚性来源

按 1307 式 (1)，$G$ 满足 976 第 1 节的两个矩形界。最小度为 $T^{1+o(1)}$，每个长 $w/2$ 的区间在对应的邻居中至多留一个。以 $w/2$ 代替 $w$ 不影响幂界。故 980 定理 1 和 974 给出一个换图，其中正比例关联有两侧有界且三维绝对连续的极限。这里及以下若无相应一致幂界，先选违反所有固定幂界的子列，再取该极限。

由 971、975 第 2 节的换图与传播，联合微分的第九小奇异值至少为 $B^{-O(1)}$。说明此处用到的假设。证明在换图的一份正比例边上归一速度，使用两侧的临界矩形界；将射影场共轭回原图，在原表用 754 引理 1 传播。所需分散、坐标和近似误差正是本篇假设。原弱网中的晚期行在这一步不出现。也可从绝对连续极限中直接选出四个一般位置点，各取足够小的开邻域，使四个三阶子式均与零分开。换回原图，点向量和标架矩阵的归一因子及逆均有幂界。若曾经对偶，换回后用双侧位置密度中的点侧。换图在有限表上只需对这四点有定义，再用这四个原图上的点按 759 第 2 节定全表的射影标架。

八个射影运动在这四点上的求值有幂界逆，且在近似关联上的微分残差至多 $B^{O(1)}\tau$。所以固定四点后全部指定方程的微分有幂界左逆。否则将一条单位坏方向减去射影运动分量，它距射影空间不可能可忽略，因为四点速度为零。归一化所得余项和八个射影方向会给出第九个可忽略奇异值。对任一单射精确实现，取一般仿射图、缩放并取足够小的 $w$ 即可。若有无穷多 $T$ 各存在例外实现，逐项选取这些例外便违反上述证明，故结论适用于同一图的全部实单射实现。

<a id="count"></a>

## 3　避免为每个新顶点付一次图的选择

先取 $0<\epsilon<\eta/3$，固定 1307 的一份清单，加入选定的四点为种子。跳过它们原来的生成步骤，不改变其余步骤。可另加一个点使种子数 $s\ge5$。把四点变为三个坐标点和 $(1,1,1)$，其余种子各选一分量为一，余下
$$
                           r=2s-8
$$
个变量。换图后真实种子和各实际顶点可选最大绝对分量归一化。

每个生成顶点用**不作中间除法**的叉积表示为三项整系数多项式。深度有界，次数与系数绝对值之和只依赖 $\epsilon$。在实际种子处，这些向量与归一化实际对象乘某个有幂界且倒数也有幂界的标量相差 $B^{O_\epsilon(1)}\tau$。确实在原图中两点连线、两线求交的相应分量分别为横距、斜率差，模至少 $w$。直接代入真实邻居，误差至多 $B^{O(1)}\tau$。对变换用 $(G_0 v)\times(G_0 z)=(\det G_0)G_0^{-\top}(v\times z)$ 及其对偶式，再按深度归纳即可。附近可选各自的实际分量归一，所得映射 $\Psi$ 一二阶导数有幂界。

把全部关联写成相应两个**原始多项式向量**的点积，记其列表为 $P$。生成时用的关联恒等为零。对归一化后的列表 $g=f\circ\Psi$，由第 2 节的左逆界、种子变量原样出现以及基点移动误差，得
$$
          \|h\|\le B^{O_\epsilon(1)}\|Dg\,h\|.
$$
$P$ 的微分与 $Dg$ 逐行乘有幂界且倒数有幂界的因子之差至多 $B^{O_\epsilon(1)}\tau$。因此直接在 $DP$ 中选最大绝对行列式的 $r$ 行即可。按 967 第 3 节的换行和压缩映射论证，所选方阵有一个距离 $B^{O_\epsilon(1)}\tau$ 内的正则实根。每次生成又给两个对新对象独立的方程，故共 $r+2(n-s)=2n-8$ 条正则方程。未选方程的误差界由扰动即得。

四点及附加点的选择至多 $n^5$，种子图至多 $3^s$，方程行号至多 $(n^2)^r$ 种。每个方阵由 1306 至多有 $\exp(O_\epsilon(r))$ 个正则根。其余顶点已由原始叉积唯一确定，忽略生成零向量的根。**无需为非种子另乘 $3^{n-s}$**。总计清单长至多 $\exp(O_\epsilon((1+T^\epsilon)\log T))$，充分大时小于 $\exp(T^\eta)$。任一归一分量或固定复杂度的有理求值在种子上仍有固定复杂度，应用 1306 给出数域、单值次数和高度界。

在精确情形取 $\tau=0$，模型即整个 $G$ 的实际实现。因 $\eta$ 任意，得定理 1。实际上在所有非退化真实实现之外，相同计数还适用于有四点标架且固定标架后已经知道正则的复单射实现，但此处的刚性证明只对实实现使用。$\square$

<a id="english"></a>

## English proof

### Simultaneous statement

For the single graph $G$ of 1307 on $n$ vertices, the number of labelled sidewise injective real realizations up to a common projectivity is at most $\exp(T^{o(1)})$. Extra incidences are allowed. Every such realization has exactly the eight projective tangent directions. Its homogeneous coordinates can be chosen in a real number field of degree at most $\exp(T^{o(1)})$.

More generally, take real representations with the parameters of Section 1, absolute abscissae and slopes at most one, remaining coordinates bounded by powers of $B$, and all within-row abscissa gaps and within-pencil slope gaps at least $w$. Suppose the residual bound $\tau$ is smaller than every fixed inverse power of $B$, allowing zero. For each fixed $\eta>0$, a list of at most $\exp(T^\eta)$ algebraic models, independent of $w,\tau$, suffices for all sufficiently large indices of the sequence. After a common frame change from four actual points, the error to one model is at most $B^{O_\eta(1)}\tau$. The frame, inverse, normalization factors and reciprocals have power bounds. The model satisfies a regular square basis of $2n-8$ prescribed incidences exactly. All others have the stated error. The field degree, defining polynomial degrees and logarithmic heights for fixed-complexity integer rational evaluations are at most $\exp(T^\eta)$. This also bounds the absolute logarithm of the magnitude of each defined nonzero such value.

### Uniform rigidity

The two relative bounds of 1307 are precisely those of Section 1 of 976. The minimum degree is $T^{1+o(1)}$ and an interval of length $w/2$ contains at most one neighbor in the corresponding parameter. Thus 980 and 974 give a chart with bounded endpoints on a positive fraction of the flags and a three-dimensional absolutely continuous limiting flag measure. If a power bound fails, first select a subsequence failing every fixed power and then take this limit. By 971 and the chart argument of Section 2 of 975 the ninth singular value from the bottom is at least $B^{-O(1)}$. The argument normalizes velocities on a positive fraction in the new chart, conjugates the projective field back, and propagates in the original chart by Lemma 1 of 754. Only the stated rectangle, separation and size bounds are used, with no later rows.

Choose four points in general position from the absolutely continuous position limit, using small neighborhoods keeping all four minors away from zero. If duality was used, take the point marginal after returning from duality. Pull the four points back and use Section 2 of 759 to define a frame on the full table. All required normalization factors and inverses have power bounds. Evaluation of the eight projective motions at the frame has a power-bounded inverse. Their linearized residuals are at most $B^{O(1)}\tau$. Thus fixing the four points leaves a differential with a power-bounded left inverse. Otherwise a unit bad direction vanishing at the frame would have nonnegligible distance from the projective subspace and would yield a ninth negligible singular value. Any sequence of exceptional exact injective realizations could be put in generic affine charts with sufficiently small $w$ and zero residual, contradicting this argument.

### Counting without extra chart factors

Fix $0<\epsilon<\eta/3$ and one program of 1307. Add the four frame points to its seeds, skipping their former generating steps, and one more point if needed to have $s\ge5$. Normalize the frame to the coordinate points and $(1,1,1)$. Choose one unit coordinate at each other seed. This leaves $r=2s-8$ real variables.

Use raw homogeneous cross products throughout. All vector entries are integer polynomials of degree and coefficient one-norm bounded in terms of $\epsilon$ only. At the actual seeds they represent the actual vertices up to factors with power-bounded magnitudes and reciprocals, and additive errors at most $B^{O_\epsilon(1)}\tau$. In the original chart the relevant cross product coordinate has magnitude at least $w$ by the gap condition. Apply the transformation formula of Section 3 and its dual inductively. Normalizing near the actual vectors gives a local map $\Psi$ with power-bounded first and second derivatives.

Write $P$ for the list of dot products of the raw polynomial vectors at the specified incidences. For the normalized equations $g=f\circ\Psi$, the left inverse bound persists by the small base point displacement and because seed variables occur unchanged. The differential of $P$ differs from rowwise rescaling of $Dg$ by at most $B^{O_\epsilon(1)}\tau$, with both scales and reciprocals power bounded. Choose $r$ rows of $DP$ maximizing the absolute determinant. The row replacement and contraction argument of Section 3 of 967 gives a regular real root within $B^{O_\epsilon(1)}\tau$. Including two independent equations per generated object gives $r+2(n-s)=2n-8$ regular equations. The remaining errors follow by perturbation.

There are at most $n^5$ frame and extra seed choices, $3^s$ seed charts and $(n^2)^r$ ordered equation choices. By 1306 each has at most $\exp(O_\epsilon(r))$ regular roots. The other vertices are already specified by their raw vectors. Discard zero vectors. No further factor of $3^{n-s}$ is required. The list length is at most $\exp(O_\epsilon((1+T^\epsilon)\log T))$. Apply 1306 again for the degree and height estimates, since each fixed-complexity evaluation still has bounded complexity in the seeds. In the exact case set $\tau=0$ and take $\eta$ arbitrarily small. $\square$
