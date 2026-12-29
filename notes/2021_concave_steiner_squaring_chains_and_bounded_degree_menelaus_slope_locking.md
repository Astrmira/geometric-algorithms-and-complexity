# 2021　分离的投影平方链与单锚点行的短回路

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [平面上界](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) · [短横坐标](2019_pigeonhole_spectral_gaps_jacobi_torsion_cancellation_and_bohr_rational_locking.md#main) · [有限核验](../experiments/handbook_20261223/bent_stiffness_banana_depth_and_schedule_uniqueness.py) · [English proof](#english)

<a id="main"></a>

## 1　每一步均由实际求交给出

**命题。** 存在绝对常数 $c,C>0$。对每个 $M\ge1$，用 $O(M)$ 个预置有理点和 $O(M)$ 次直线求交，在一个固定有界实平面盒中构造点和指定三点行。预置点位长 $O(\log(2M))$。指定行内横距至少 $c$，具有共同**标号**的指定行间斜率差至少 $c$，所有标号不同的点互异。所指定共线式按构造次序给出非奇异方阵。另有一个目标三元组，凹高为 $\Theta(u_M)$，其中
$$
 u_0=2^{-k_0},\qquad u_{i+1}=\frac{u_i^2}{2-u_i},
 \qquad u_M=\exp(-\Theta(2^M)) .                                \tag{1}
$$
$k_0$ 为充分大的绝对常数。全体点同时换成 $(x,y-\tau x^2)$ 后，所有指定共线三元组变成同向严格凹，凹高在 $[c^2\tau,C\tau]$ 内。目标凹高仍是 $\Theta(u_M)$，只要 $0<\tau\le u_M$。此例只检验以预置锚点和生成方阵为依据的根分离方法，行长为三，不具有临界表的度数和密度。

**证明。** 先在射影平面计算，下文的平行投影中心取为相应无穷远点。一个模块输入 $P=(-1+u,-2)$。沿竖直方向投到 $y=x+1$ 得 $A=(-1+u,u)$，沿斜率一投到 $x=1$ 得 $B=(1,-u)$。连 $A,B$ 交 $x=0$ 于 $Q=(0,v)$，直接插值得
$$
 v=\frac{u-(1-u)u}{2-u}=\frac{u^2}{2-u}.
$$
由 $u^2/2\le v\le u^2$ 得 (1)。把 $Q$ 接到下一模块的输入 $P'=(-1+v,-2)$，中途取
$$
 C(v)=((-1+4v)/5,(2-3v)/5).
$$
它是从 $Q$ 沿斜率 $-2$ 投到固定直线 $3x+4y=1$ 的像，再沿斜率三投到 $y=-2$ 得 $P'$。每条固定承载线由另两个预置点指定，且仅对该次求交使用。每个新点由两条已知直线求得，产生两条指定行。首个 $P$ 预置，最后 $Q$ 不再接下一步，目标的两端取在过 $(0,0)$ 的斜率二直线上、分处原点两侧。

下面说明如何做到分离，从而不会反复使用同一个高次数投影中心。在 $u=v=0$ 的单步图中，每条指定行上三个点互异（承载线锚点另选），同一活动标号处的指定行方向互异。在 $P$ 处可能有水平、斜率三、竖直及斜率一，在 $A,B$ 处分别有竖直、斜率一及水平，在 $Q$ 处有水平、竖直及斜率 $-2$ 或二，在 $C$ 处有斜率 $-2,-3/4,3$。这些均为局部条件，同一标号的所有用途已列入。

对第 $i$ 个模块单独施加接近恒等的可逆仿射变换 $T_i$。承载线及两条模块内投影随之变换。跨模块分别选接近 $-2,3$ 的方向，从 $T_i Q(v)$ 与 $T_{i+1}P(v)$ 沿这两个方向作线取交。交点仍随 $v$ 仿射变化，因为方向固定，导向量接近 $(4,-3)/5$。将 $v=0,1$ 的交点连成预置承载线，就恢复两次顺次投影，构造时无需知道 $v$。末端两点也随末模块变换。每次可为承载线单独选取两个近于模板的有理锚点。

用一个固定有理射影变换，把有限个极限模板中的所有点送入有限图，把所有指定行和目标送到非竖直方向。可先取第一分量 $x+\lambda y$、第二分量 $y$，再同除以 $1+\epsilon(x+\lambda y)$，其中 $\lambda$ 足够小且避免有限个方向，$\epsilon>0$ 足够小。这样无穷远中心都有有限像，目标中点高于连线，凹高与 $v$ 之比有正的极限。连续性给出固定小邻域和 $k_0$，其中盒、横距和斜率分离同时一致成立。两条定义线横截，故以所有新点的坐标为变量，方程 Jacobian 为分块下三角，对角块均可逆。

最后在上述邻域内选取参数，避免不同标号重合。各模块的两个中心方向可通过仿射线性部分独立微调，桥接方向也各自独立。不同模块的有限活动点用独立平移区分，桥接交点可通过单独改变桥接方向移动，锚点可在承载线上自由选取。模块内活动点在模板上已分开。因此每对重合都受一个非恒零有界次多项式约束。固定实际输入序列后亦然。取每个参数在小区间内有 $C_1(M+1)^2$ 个等距有理备选，$C_1$ 充分大。全部这些多项式乘积的总次数小于备选数，逐变量插值给出避开全部零点的选择。每个预置点只需有界次有理运算，满足位长要求。最后抛物变换增加的三点凹高恰为 $\tau(x_b-x_a)(x_c-x_b)$。$\square$

<a id="cycles"></a>

## 2　小坐标与有理回路

设一个表的点侧度数与平均度可比，行长为 $m$。若点、行比例为 $a,b$ 的任一矩形占旗比例至多 $C(ab)^\theta$，$\theta=1/2+1/(4h)$，给定比例 $a$ 的点集，考察其中有至少 $\gamma m$ 点的行。其比例 $b\lesssim a/\gamma$，故这些行收到该集总关联的比例至多
$$
                  O(a^{2\theta-1}\gamma^{-\theta}).
$$
对 $a=O(1/m)$ 及 $\gamma=m^{-\nu}$，任取 $0<\nu<2/(2h+1)$，这个比例都是 $o(1)$。结论关于关联加权的例外比例。

另设若干行有整横坐标，同行互异，跨度 $\le B=e^{m^{o(1)}}$。每行有锚点 $a_i$，且对其余点
$$
 v_p=\alpha_i(x_p-x_{a_i})+O(\eta),\quad
 c/B\le|\alpha_i|\le2,\qquad \eta\le e^{-m^\delta},\quad\delta>0 .
$$
若两行共享一个非锚点 $p$，则
$$
 \frac{\alpha_j}{\alpha_i}
 =\frac{x_p-x_{a_i}}{x_p-x_{a_j}}+O(B\eta).
$$
沿长 $m^{o(1)}$ 的闭路，右端有理主项乘积等于一。事实上左端乘积望远镜消去，主项乘积的误差至多 $\eta e^{m^{o(1)}}$，分母至多 $e^{m^{o(1)}}$。若交图直径为 $m^{o(1)}$，沿最短路树可取与所有边一致的有理相对斜率，位长 $m^{o(1)}$，以一个真实斜率为基准后误差至多 $\eta e^{m^{o(1)}}$。这里得到的是近似，原始实斜率比未必为有理数。

---

<a id="english"></a>

# A separated projective squaring chain and short cycles with one anchor per row

For each $M$ one can use $O(M)$ prescribed rational points of $O(\log(2M))$ bits and $O(M)$ line intersections in a fixed bounded real chart. Each designated collinearity triple has abscissa gaps bounded below, and the slopes of designated lines sharing a label have fixed positive separation. The square generating system is nonsingular. A target triple has positive height comparable to $u_M$ in (1). The common lift $y\mapsto y-\tau x^2$ produces positive heights comparable to $\tau$ on the designated triples while preserving target height up to constants for $0<\tau\le u_M$. This is a construction with short rows and prescribed anchors. It addresses only separation arguments using a square generating system.

Work first projectively with centers at infinity. From $P=(-1+u,-2)$ project vertically onto $y=x+1$ to obtain $A=(-1+u,u)$ and with slope one onto $x=1$ to obtain $B=(1,-u)$. The intersection of $AB$ with $x=0$ is $Q=(0,v)$ with $v=u^2/(2-u)$ by interpolation. Starting at $2^{-k_0}$ for a sufficiently large absolute $k_0$, the bounds $u^2/2\le v\le u^2$ give double exponential decay. Projection with slope $-2$ from $Q$ onto $3x+4y=1$ gives $C(v)=((-1+4v)/5,(2-3v)/5)$. Projecting with slope three onto $y=-2$ gives the next input $(-1+v,-2)$. Each carrier uses two separate prescribed anchors. Each new point gives two equations for its intersection. Prescribe the first input. Use two points straddling the origin on the line of slope two through it for the final target endpoints.

At the zero template the directions at an input are among horizontal, slope three, vertical and slope one. At either $A$ or $B$ they are vertical, slope one and horizontal. At $Q$ they are horizontal, vertical and slope $-2$ or two. At $C$ they are slopes $-2,-3/4,3$. Within each triple the labels have distinct positions, choosing separate carrier anchors. Apply independent near-identity affine changes $T_i$ to each module and perturb the two bridge directions independently near $-2,3$. Intersect the lines of those directions through $T_i Q(v)$ and $T_{i+1}P(v)$. This intersection depends affinely on $v$ with derivative close to $(4,-3)/5$, so the line through its values at zero and one is a fixed carrier. Two successive projections thus still implement the bridge without knowing $v$. Transform the target endpoints with the last module.

A fixed rational chart change $(x,y)\mapsto(x+\lambda y,y)/(1+\epsilon(x+\lambda y))$ with small generic $\lambda$ and small positive $\epsilon$ sends every template center to a finite point and makes all designated lines nonvertical. The target height divided by $v$ has positive limit. By continuity, sufficiently small fixed neighborhoods and a fixed large $k_0$ ensure all required local bounds. Transversality makes the Jacobian block triangular with invertible diagonal blocks.

Avoid coincidences of distinct labels within these neighborhoods. The two center directions in a module can be varied independently by its affine linear part. The bridge directions have their own parameters, finite points in separate modules admit independent translations, each bridge point moves under a change of its direction and carrier anchors can slide along their lines. Hence each collision requires a nonzero bounded-degree polynomial to vanish, even for the fixed actual input values. The product over all pairs has degree $O(M^2)$. On a rational grid with more choices per parameter than that degree, successive univariate interpolation ensures a nonvanishing choice. Each prescribed point uses only boundedly many rational operations. The parabolic lift adds exactly $\tau(x_b-x_a)(x_c-x_b)$ to each sorted height.

For the separate small-set observation assume comparable point degrees, row length $m$ and rectangle bound $C(ab)^\theta$ for flag fractions, $\theta=1/2+1/(4h)$. Rows containing $\gamma m$ or more entries from a set of density $a$ have fraction $b\lesssim a/\gamma$. They receive at most $O(a^{2\theta-1}\gamma^{-\theta})$ of that set's flags. This tends to zero for $a=O(1/m)$ and $\gamma=m^{-\nu}$ with $0<\nu<2/(2h+1)$.

For the anchored-row statement take distinct integer abscissae on each row with span $\le B=e^{m^{o(1)}}$, and the displayed approximation with $\eta\le e^{-m^\delta}$. Equate the two predictions at a common nonanchor and divide by $\alpha_i(x_p-x_{a_j})$ to get the ratio formula. Along any cycle of length $m^{o(1)}$ the true ratios telescope. The rational product differs from one by at most $\eta e^{m^{o(1)}}$ with denominator at most $e^{m^{o(1)}}$, hence equals one. If the diameter is $m^{o(1)}$, a shortest-path tree gives consistent rational relative slopes of subpower bit length by the fundamental cycles. Relative to one actual slope they approximate all actual slopes to $\eta e^{m^{o(1)}}$. Exact rationality of the observed ratios need not hold.
