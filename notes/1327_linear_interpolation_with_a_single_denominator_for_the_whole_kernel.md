# 1327　插值后的线性消元，所有核向量共用一个分母

2026-12-24 UTC · 手册第 2 问 · [三维线性解](1319_infinitesimal_projective_agreement_and_the_linear_space_of_lifts.md#lift) · [删边稳定](1325_stable_critical_subgraphs_expansion_and_arithmetic_edge_rescaling.md#main) · [整行抽样](1326_sublinear_many_anchor_rows_generate_almost_all_points_by_linear_interpolation.md#main) · [English proof](#english)

<a id="main"></a>

## 1　线性求解的高度代价

给在数域 $K$ 中的三维非零点向量 $p_v$，它们的射影像构成一份单射实现。在行 $i$ 上有
$$
                         p_v=B_i w_{iv},\qquad w_{iv}\in K^2,
$$
其中 $B_i$ 列秩二，同一行的任意两个 $w_{iv}$ 线性无关。对向量或矩阵 $z$，用全部分量共同的仿射高度
$$
                  h_{\rm aff}(z)=
       \sum_\nu w_\nu\log\max(1,\max_j |z_j|_\nu).
$$
这里 $w_\nu$ 是 1324 的位置权重，与两项参数 $w_{iv}$ 无关。设 $h_{\rm aff}(w_{iv})\le U$，可取 $U\ge1$。

在每行用任意两个不同标号 $x,y$ 表示第三个标号的向量。由 $w_{iv}=\alpha w_{ix}+\beta w_{iy}$ 得到 $p_v=\alpha p_x+\beta p_y$。给定一批从至多 $s$ 个种子出发的读取式，每个表达式完全展开后至多有 $L$ 个双输入节点。只要求覆盖一个点集 $V_0$。在 $V_0$ 及若干行的部分指定关联上有如下假设：

* 点向量张成三维空间。标量 $(z_v)_{v\in V_0}$ 若在每条所用行上都是相应 $w_{iv}$ 的线性式，则必有一个全体共用的三元线性式 $\Lambda$ 使 $z_v=\Lambda p_v$。

**定理。** 存在同一个 $A\in{\rm GL}_3(K)$，使
$$
                \max_{v\in V_0} h([Ap_v])
                       \le C s\big((1+L)U+\log(2s)\big).           \tag{1}
$$
种子、内部运算和它们用的关联可以在目标子表之外。不需要事先限制种子的高度。

<a id="linear"></a>

## 2　一次消元的全部输出

**证明。** 由二阶行列式，$h_{\rm aff}(\alpha,\beta)\le3U+\log 2$。具体地，三项二阶子式作为一个射影向量，每处最大范数至多三个局部输入范数上界的积乘无穷处的二。两个系数共用一个非零子式作分母，应用乘积公式即可。

每个读取式给出一份长度 $s$ 的行向量 $R_v$，作用于种子标量值。种子自身用单位行，反复代入得
$$
                     h_{\rm aff}(R_v)=O((1+L)U).
$$
因为两向量的线性组合的共同仿射高度，至多为两输入高度、系数对的高度及 $\log 2$ 之和。实际点向量的每个坐标列均由其真实种子列按 $R_v$ 读出。

在 $V_0$ 的每条所用行上取两个基位置。每个余位置规定 $R_v-\alpha R_x-\beta R_y$ 在种子列上为零。长度不足三的行无须加式。每个约束行的共同仿射高度至多 $C_0(1+L)U$。取线性无关的最大行组，记组成的矩阵为 $D$，秩为 $b\le s$。若 $b=0$，直接用标准基作核基。否则取同一个非零 $b$ 阶主列子式，依次把自由列设为标准基向量，用 Cramer 法则得到核基矩阵 $Z$。这里的主列指任选的主元列，没有行列对称的要求。

**全部** $Z$ 项是同一分母下的带符号子式、零或一。按位置估计全部 $b$ 阶子式的最大范数，有限处用各约束行范数上界的积，无穷处再乘 $b!$。除共同分母的影响在对数和中为零。因此
$$
        h_{\rm aff}(Z)\le \sum_{j=1}^b h_{\rm aff}(D_j)+\log(b!)
                       \le C_0 b(1+L)U+\log(b!).                  \tag{2}
$$
未按核基的项数累加。

令 $R$ 为所有 $R_v$ 组成的矩阵。$RZ$ 的列都满足子表标量条件，且包含三个真实坐标列在其张成中。由假设像空间恰为三维，尽管种子核可能更大。取像空间的三列基，组成矩阵 $P'$。其点行恰为同一可逆线性变换后的 $(Ap_v)^{\mathsf T}$，变换在 $K$ 上，因为从三个独立点解得。每个点行的仿射高度至多 $h_{\rm aff}(R_v)+h_{\rm aff}(Z)+\log s$。改用 1324 的射影高度至多再加 $\log\sqrt3$。这证明 (1)。$\square$

<a id="apply"></a>

## 3　回到指定行图

在 1325 的表中，点侧较小，若有 $\log(2m)\le a^{1/1000}$ 且全部 $w_{iv}$ 满足高度预算 $U$，则存在一次共同换图，使除 $o(1)$ 比例以外的所有点都有
$$
                   h([Ap_v])\le a^{19/32+o(1)}\log(2m)\,U .        \tag{3}
$$
确实 1326 给 $s\le2\lceil a^{19/32}\rceil+1$，$L\le a^{o(1)}\log(2m)$。去掉漏读点的全部关联，由最大度和 $a^{-1/20}$ 的顶点亏损，损失为 $o(1)$ 比例。用 1325 引理 1 继续修剪。所得子表满足 1319 定理 2 一次情形的标量条件。为明确适用性，1318 的证明只用 $k\ge ma^{-o(1)}$、$l\ge a^{1-o(1)}$、行数至多 $am^2$、两行至多共一点、与平均度相比的最小度及 1325 式 (1)。取 $r=\lfloor a^{2/3}\rfloor$ 时一次情形的秩严格足够，非空矩形有线性内部边比例就不能有任一侧趋零，由 (1) 的两条依次得到。故其传播步骤不要求修剪后仍为最初的最优矩形。每条行两个位置决定齐次参数的一次式，如 1319 取仿射图并除以齐次分量即可。三维张成由不同支撑线及行长成立。代入定理得到 (3)。

若 $\log(2m)=a^{o(1)}$，用 1326 末段可把 (3) 改为每个固定 $\theta>1/2$ 的 $a^{\theta+o(1)}U$。

<a id="english"></a>

## English proof

Suppose the point lifts on each row have the form $p_v=B_iw_{iv}$ over a number field $K$, with column rank two, pairwise independent parameters on the row and joint affine heights $h_{\rm aff}(w_{iv})\le U$, $U\ge1$. Suppose every point of $V_0$ can be read by two-input interpolation from $s$ seeds with at most $L$ internal nodes after unfolding. Assume that on a subtable with point set $V_0$ the space of scalars linear in each row parameter is exactly the span of the three independent point coordinate columns. Then one matrix in ${\rm GL}_3(K)$ gives (1). Seeds and intermediate operations may lie outside this subtable.

The interpolation coefficients are ratios of three two-by-two minors. Their joint affine height is at most $3U+\log 2$ by the product formula. Each point read has a coefficient row $R_v$ on the seeds with joint affine height $O((1+L)U)$ by linear combination along the unfolded expression. Impose the remaining scalar row constraints through these coefficient rows. Each constraint has the same height bound. Take a maximal independent set of $b$ constraint rows and one nonzero pivot minor. Setting the free variables to successive standard basis vectors gives a kernel basis matrix $Z$ with one common denominator and signed minors as numerators, including the pivot minor for entries equal to one. The maximum of all minors at each place costs the product of the local row bounds, times $b!$ at infinity. This gives (2) for the entire matrix. For rank zero take the identity.

The columns of $RZ$ span precisely the space of the three original coordinate columns, since the original seed values solve the constraints and the scalar condition gives the reverse inclusion. Three independent image columns give a common invertible change of coordinates over $K$. Their row heights are at most $h_{\rm aff}(R_v)+h_{\rm aff}(Z)+\log s$ before projectivizing, proving (1).

For a table as in 1325 under the size condition of 1326, use $s\le2\lceil a^{19/32}\rceil+1$ and $L\le a^{o(1)}\log(2m)$. Removing unreached points costs a vanishing edge fraction by their $a^{-1/20}$ bound and maximum degrees. Trim by Lemma 1 of 1325. The resulting table satisfies the degree-one extension statement of 1319: the rank calculation of 1318 uses $r=\lfloor a^{2/3}\rfloor$, and the two rectangle properties in (1) of 1325 suffice for its propagation. Apply (1) here to obtain (3) on all but a vanishing fraction. $\square$
