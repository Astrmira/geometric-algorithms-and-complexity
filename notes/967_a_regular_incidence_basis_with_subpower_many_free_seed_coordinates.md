# 967　正则关联基中可预先指定几乎全部方程，消去后只剩任意小的幂次规模

2026-12-23 · [共同恢复](962_joint_recovery_of_every_site_from_an_arbitrarily_small_power.md#real) · [射影标架和一个坐标](759_a_projective_frame_and_one_coordinate_for_near_critical_tables.md#main) · [真实的晚期行列式](760_one_scalar_in_a_regular_projective_incidence_system_for_late_determinants.md#main) · [English proof](#english)

<a id="main"></a>

## 1　留下哪些未知数

在 962 推论 2 的弱网上界反设下，固定 $0<\epsilon<1$，写 $n=N+J$，$A=(2n/\omega)^{1+\log\log(4n)}$。沿用 954 的早期表、归一化、$\tau,\tau_1,W,F$。于是每个固定 $C$ 都有
$$
                 A^C\tau=o(\min_W H_i),\qquad
                 \min_F H_i\ge2^{m^{1-o(1)}}\tau_1 .              \tag{1}
$$
还可用 954 的第一段增长及归一化后的 $\tau$ 上界保证 $A^C\tau=o(1)$。下文幂界的常数可依赖 $\epsilon$。

**定理 1。** 可选一套种子，共 $s$ 个点，$5\le s\le m^\epsilon$，包括 759 的四个标架点和固定一个分量为 $\theta$ 的第五个点。以该篇的齐次坐标图表示全表。可以从原来的 $2n-9$ 个未固定坐标中消去 $2(n-s)$ 个，得到
$$
              r=2s-9,\qquad
              P_j(z_1,\ldots,z_r,\theta)=0\quad(1\le j\le r).      \tag{2}
$$
其中存在一个实际使用的精确实解，具有以下性质。

* 参数 $\theta$ 只有一个。每个 $P_j$ 是整系数多项式，次数、系数绝对值、每式实际用到的变量个数都有只依赖 $\epsilon$ 的界。解处关于 $z$ 的雅可比逆的无穷范数至多 $A^{O(1)}$。
* 全部坐标都是 $(z,\theta)$ 的整系数有理式，满足同样的复杂度界。各分母的绝对值及倒数至多 $A^{O(1)}$，每个恢复向量有指定分量等于一。
* 还原后精确满足 $2n-9$ 条不同的真实早期关联方程。其余真实早期关联的残差至多 $A^{O(1)}\tau$。解与实际变换表相距至多 $A^{O(1)}\tau$。晚期的三组行列式保留 760 的符号、分离和数量结论，见第 4 节。

尤其，消元前的方基可以强制包含每个非种子对象首次生成所用的两次关联。只需挑选最后 $r$ 条关联。这里的“精确”不包括未选的原关联。没有把参数 $\theta$ 判定为有理数或代数数。

<a id="chart"></a>

## 2　先固定标架，再消去生成步骤

954 保有 758 的双侧密度，短区间的次多项式容量强于 754 的跨度条件。用 757、759 的证明，取 759 式 (3) 的标架与坐标图，并固定该篇式 (4) 中的一个点分量 $\theta$。所依赖的尺度只需用本篇的 $A$。在剩余变量上，全部早期关联方程
$$
                       f_{ui}(y)=l_i^\top p_u=0
$$
于实际变换表 $y^0$ 满足
$$
          \|f(y^0)\|_\infty\le A^{O(1)}\tau,\qquad
          \|h\|_\infty\le A^{O(1)}\|Df(y^0)h\|_\infty .             \tag{3}
$$
这里 $y$ 包含点和行的全部未固定分量。此时尚未选方阵。

在 962 中用 $\epsilon/2$，把上述五个点补为种子。每个对象只取**首次**生成时的两个已知对象，放弃重复推导。若一个对象后来改成种子，不再给它指定生成步骤。所取的每次关联都连接一个新对象和一个更早对象，故不会有一条关联被两个生成步骤重复使用。

按次序以叉积求新对象，将叉积除以新对象指定为一的分量。所得映射写作 $y=\Psi(z,\theta)$。它原样保留种子上的自由坐标，且恒等满足所有生成关联。在实际种子 $z^0$ 代入时，
$$
              \|\Psi(z^0,\theta)-y^0\|_\infty\le A^{O(1)}\tau .      \tag{4}
$$
下面验证除数。从真实的未变换点连线时，叉积的直线纵系数绝对值为两点横距，至少 $\omega$。从两条真实早期弦求交时，叉积末分量绝对值为斜率差，至少 $\omega$。所得仿射结果与相应真实对象之差至多 $(n/\omega)^{O(1)}\tau$。在 759 的固定射影矩阵 $G$ 下，叉积由
$$
             (Gv)\times(Gw)=(\det G)G^{-\top}(v\times w)
$$
及对偶式给出。$G,G^{-1}$、实际坐标归一因子及其逆皆有 $A^{O(1)}$ 界。实际目标的指定分量为一，故实际输入做叉积时该分量绝对值至少 $A^{-O(1)}$。固定深度下依次代入，用 (1) 吸收小扰动，得 (4)。同理在 $z^0$ 某个 $A^{-O(1)}$ 邻域中，各除数和倒数、一二阶导数都有 $A^{O(1)}$ 界。每个单式的运算次数只依赖深度，逐步保留运算树、用乘法清分母即可得到所述整数复杂度和分母界。

<a id="jac"></a>

## 3　只对种子变量选一次最大子式

令 $g(z)=f(\Psi(z,\theta))$，暂视 $\theta$ 固定。由 (3)、(4) 及 $f$ 的二次性，
$$
 \|g(z^0)\|_\infty\le A^{O(1)}\tau,\qquad
 \|v\|_\infty\le \|D_z\Psi(z^0,\theta)v\|_\infty
                \le A^{O(1)}\|Dg(z^0)v\|_\infty .                 \tag{5}
$$
中间第一步是种子变量原样出现。第二步先把 (3) 的基点移到 $\Psi(z^0,\theta)$，导数差乘原逆界为 $o(1)$，再用链式法则。所有生成关联在 $Dg$ 中都是零行。

取 $Dg(z^0)$ 的 $r$ 行使所成方阵 $B$ 的行列式绝对值最大。由 (5) 其值非零，按换行法每个其他行按所选行展开的系数绝对值至多一。故
$$
                     \|B^{-1}\|_\infty\le r A^{O(1)}=A^{O(1)}.
$$
对所选 $r$ 个 $g_j$ 写出分子 $P_j$ 和分母 $Q_j$。在 $z^0$，$DP$ 等于 $\operatorname{diag}(Q_j) B$ 加上范数至多 $A^{O(1)}\tau$ 的矩阵。因此 $DP$ 的逆也有 $A^{O(1)}$ 界。令 $D_0=D_zP(z^0,\theta)$。用
$$
                         z\longmapsto z-D_0^{-1}P(z,\theta)
$$
在以 $z^0$ 为中心、半径 $2\|D_0^{-1}P(z^0,\theta)\|_\infty$ 的闭球上迭代。若半径为零已经完成。否则由二阶导数界和 (1)，该映射在球上的 Lipschitz 常数小于 $1/2$，并将球映回自身，故有实解。逆矩阵和全部除数界在球内保留。这证明 (2)。还原后，所选 $r$ 条关联与 $2(n-s)$ 条生成关联无重叠，合计 $2n-9$ 条。若要检查还原后方基的非奇异性，可看齐次线性化。生成步骤的两条线性方程对新对象的两个分量的行列式正是叉积中所选的非零分量。因此其速度由种子速度逐层唯一给定。再用 (2) 的非奇异性即为零。$\square$

<a id="late"></a>

## 4　能读出哪些晚期值

沿 760 第 2–3 节在 $F$ 选三组，原表上的横距至少 $\omega$，并把首尾组的横距统一到一个 $[d,2d]$。分量图和缩放因子的符号按组固定后，原始变换表上的各有向三点行列式同号，绝对值为弓高乘以一个在 $[c d,54 c d]$ 的因子，其中 $c^{\pm1}\le A^{O(1)}$。真实弓高由 751 式 (3) 至少为 $\min_F H_i/32$，故还原后这批行列式的相对误差至多
$$
                         A^{O(1)}\tau/\min_F H_i
                              \le 2^{-m^{1-o(1)}} .
$$
这里吸收 $d^{-1}\le 1/\omega$ 时使用 (1) 的第一项，最后才用第二项。将区间端点向外放大固定倍数，依次隔 $O_k(1+\log^k(2m))$ 个区间取一类，保留关联最多的一类。于是对任意预定的固定 $k$，仍有 $m^{3+o(1)}$ 行、每行三组各 $m^{1+o(1)}$ 标号、至少 $m^{1-o(1)}$ 个非空区间，相邻比至少 $\exp((\log m)^k)$。每区间可取标号不交三元组，总数 $m^{4+o(1)}$。每个行列式也是同一正则解上的有界复杂度有理式。

(2) 规模虽小，固定 $\epsilon$ 时仍可增长。即使每式为二次式，依次数相乘的消元界也可随 $r$ 指数增长。单凭 (2) 尚不能限制这些行列式最多只占 $m^{1-\gamma}$ 个尺度（某个固定 $\gamma>0$），亦不能由一个自由标量推断全体坐标都是它的有界次有理式。

<a id="english"></a>

## English proof

Fix the projective frame and the ninth coordinate as in Note 759. Work at scale $A=(2n/\omega)^{1+\log\log(4n)}$ on the table of Note 954. The pinned full derivative satisfies (3). Take the construction from Note 962 with exponent $\epsilon/2$ and add the five pinned sites to its seed set. Retain the first generation of each nonseed. Its two incident equations use earlier objects and cannot occur in another such step. Normalize every cross product in the chart of its intended output. Separation in the affine chart, the cross product transformation rule and the bounded frame change of Note 759 give inverse-polynomial lower bounds in $A$ for these divisors. The resulting fixed-depth map $\Psi$ satisfies (4) and has bounded first and second derivatives on a small ball.

The map preserves all unpinned seed variables. Thus the restricted system $f\circ\Psi$ satisfies (5), while all generation equations vanish identically. Choose a maximum absolute minor in the restricted derivative. By row replacement its inverse has norm $A^{O(1)}$. Clearing denominators adds only $A^{O(1)}\tau$ to the rescaled derivative. The fixed inverse iteration solves the $2s-9$ remaining equations within $A^{O(1)}\tau$ of the actual seeds. All degrees, coefficient sizes and arities are bounded in terms of $\epsilon$. The other $2(n-s)$ equations hold by construction. The ordered generation and the restricted nonsingularity give a regular full pinned basis.

Use the common chord lengths and charts from Note 760. The first height gap absorbs powers of $A$, including the inverse chord length, before using the second gap for exponential relative accuracy. Thinning the intervals by a polylogarithmic factor gives any prescribed separation $\exp((\log m)^k)$ while retaining the asserted counts. General elimination on the reduced system can still have exponential cost in $s$.
