# 1724　球质量的分位数递推将两张关联表的对数精度幂从 $4$ 降到 $17/10$

2026-12-26 UTC · 手册第 2 问 · [四次换边](1717_four_changes_of_side_and_a_fourth_root_bound_on_projective_ball_mass.md#main) · [平衡表](1718_logarithmic_fourth_power_precision_in_balanced_incidence_tables.md#main) · [两阶段共用坐标图](1720_one_chart_for_the_early_edges_and_many_separated_late_areas.md#main) · [有理核验](../experiments/handbook_20261223/projective_quantile_recursion.py) · [English proof](#english)

<a id="main"></a>

## 1　球心的质量也进入估计

取有限标号对上的概率 $\lambda$，边缘律为 $\mu,\nu$。两侧标号位于实射影平面，容许坐标重复。记单位代表为 $P,L$，支撑上 $|P^\top L|\le\tau$。用正弦距离，即对应秩一正交投影的算子范数距离。对任意标号矩形假定
$$
 \lambda(A,B)\le K(\mu(A)\nu(B))^p+e,\quad
 p=333333/500000,\quad K\ge1,\quad 0\le e\le1.                     \tag{1}
$$
$M(r)$ 为任一侧闭 $r$ 球的最大边缘质量，允许任意球心。对数取自然底。

**定理 1。** 存在 $x_*(K)>0$。若 $0<r_0<1$ 且 $M(r_0)\le x_*$，则存在 $c=c(K,r_0)>0$，使
$$
 M(r)\le\max\left\{e^{1/3},\exp\left(-c(\log(1/r))^{10/17}\right)\right\}
              \qquad(0<r\le r_0,\ r\ge\tau).                      \tag{2}
$$
这里 $e$ 为 (1) 中的加性误差。原来 [1717](1717_four_changes_of_side_and_a_fourth_root_bound_on_projective_ball_mass.md#main) 的指数为 $1/4$。

**分位数形式。** 令 $h>0,\ g\ge0,\ x=\exp(-h),\ z=\exp(-g)$。称一侧标号合格，若以它为心的闭 $r$ 球在该侧的质量至少为 $x$。设某侧合格标号的总质量至少为 $z$，且 $e\le\exp(-2h-g)$。则在 (2) 的半径范围内有
$$
 \log(1/r)\le C(K,r_0)\,\Psi(h,g),\qquad
 \Psi(h,g)=h^{a}\max(g,10^{-5}h)^b,\quad
 a=151/100,\quad b=19/100.                                         \tag{3}
$$
对任意达到 $M(r)$ 的球，其内标号在 $2r$ 都合格，且可取 $h=g=-\log M(r)$。若 $e>M(r)^3$，直接用 (2) 第一项。否则由 (3) 和 $a+b=17/10$ 得 (2)，调整 $c$ 包括 $2r>r_0$ 的情形。

## 2　归纳约定

写 $D=\log(1/r)$。证明 (3) 时对所有参数同时归纳，允许用半径至少 $r^{0.95}$ 且不超过 $r_0$ 的结论。按 $D$ 的等比区间归纳即可。总可以令 $h$ 超过只依赖 $K$ 的充分大常数，因 $x\le M(r_0)\le x_*$。又 $\Psi\ge10^{-5b}h^{a+b}$，故增大 $C$ 后只需考虑充分大的 $D$，下文用到的较大半径都至多 $r_0$。设 $D>C\Psi(h,g)$。

以下有限小数均为精确数，置
$$
 \rho=(1-p)/p,\quad \sigma=1-\rho,\quad s_0=0.0001,\qquad
 u=0.25002,\quad \delta=0.12331,\quad \beta=1.00001,\quad \eta=0.5001 .
$$
要用的余量为
$$
 \begin{gathered}
 \rho<0.500002<\eta,\quad u>\rho^2,\quad \sigma\beta>\rho,\quad
 u^a<0.12330<\delta,\quad \beta^a\eta^b<0.87666<1-\delta,\\
                          2(\beta-1)<(1-\eta)s_0 .
 \end{gathered}                                                      \tag{4}
$$
下文若去掉任何固定比例的 $z$，在 (3) 里把 $g$ 增加一个固定常数即可。由于分母的下限 $10^{-5}h$，这对 $\Psi$ 的相对影响一致为 $o(1)$。

## 3　合格球心总质量较小时换边

先设 $g>s_0h$，合格者在点侧，另一方向同理。合格者中其 $r^\delta$ 球质量至少 $x^u$ 的总质量小于 $z/2$。否则将归纳用于 $(uh,g+\log2,r^\delta)$，误差条件由 $2uh+g+\log2\le 2h+g$ 保持，且 $\Psi$ 至多变为原来的 $u^a(1+o(1))$ 倍，与 (4) 矛盾。

取剩下任一合格球心 $P_0$。以它为心的 $2r$ 球 $A$ 质量 $w\ge x$，邻居都在 $B=\{L:|P_0^\top L|\le5r\}$。把 $B$ 投影到 $P_0^\perp$ 后按模 $\pi$ 的角度分扇区，角宽在 $r^{1-\delta}$ 与 $2r^{1-\delta}$ 之间。每扇区直径至多 $r'=100r^{1-\delta}$。在 $P_0$ 的 $r^\delta$ 球外，每个点在该垂面上的投影长度大于 $r^\delta$。由近正交性，其在 $B$ 中的邻居只涉及 $O(1)$ 个扇区。

将质量低于 $x^\beta$ 的扇区并为若干组，每组质量在 $[x^\beta,2x^\beta)$，容许一个更小的末组。记总质量为 $y$。球内点向这些组的贡献整体用一次 (1)，至多 $K(x^u y)^p+e$。对每组取球外邻点集，所有这些点集质量之和为 $O(1)$。逐组用 (1) 和 Hölder 得
$$
 y\le K(x^u y)^p+C_K y^{1-p}x^{\beta(2p-1)}+O(e x^{-\beta}).
$$
故 $y\lesssim_K x^{u/\rho}+x^{\beta\sigma}+e x^{-\beta}=o(x^\rho)$。再用 (1)，从 $A$ 指向这些轻扇区的质量为 $o(w)$，因 $w\ge x$。其余扇区的每个标号在半径 $r'$、门槛 $x^\beta$ 下都合格。

取上述剩余球心的极大 $r$ 分离子集，所取 $2r$ 球覆盖剩余球心，且由投影矩阵空间中的定维装球界重叠有界。其并 $U$ 满足 $\mu(U)\ge z/2$。把 $o(w)$ 相加，知来自 $U$ 的质量中至少一半落在新合格集合上。由 (1) 其边缘质量至少 $c_K z^\rho\ge z^\eta$，末步用 $g>s_0h$。现在用 $(\beta h,\eta g,r')$ 归纳。由 (4) 误差条件仍成立，又 $\eta g>10^{-5}\beta h$，故 $\Psi$ 变为原来的 $\beta^a\eta^b$ 倍。由于 $\log(1/r')=(1-\delta)D-\log100$，得到矛盾。

## 4　合格球心总质量较大时控制局部冲突

余下 $0\le g\le s_0 h$。令
$$
 v=0.75010,\quad w=0.50016,\quad m_*=(v+w)/2,\quad
 \kappa(t)=t^a+0.0001,\qquad R=r^{0.4999},\qquad T=x^v.
$$
将 $[m_*,v]$ 等分成 $1024$ 段，端点为 $t_i$。要求两侧的好标号对每个 $t=t_i$ 或 $v+w-t_i$ 都满足
$$
                 \operatorname{mass} B(\text{该标号},r^{\kappa(t)})<x^t. \tag{5}
$$
每侧坏标号总质量至多 $\epsilon_0 z$，其中 $\epsilon_0>0$ 可任取充分小的固定常数。否则某个门槛的失败质量至少 $\epsilon_0 z/2050$。以 $th,\ g+\log(2050/\epsilon_0)$ 和半径 $r^{\kappa(t)}$ 归纳，误差条件因 $t\le v<1$ 成立。$\Psi$ 至多变为原来的 $t^a(1+o(1))$ 倍，矛盾。

以下先用独立边缘积测度。取合格好点组成的 $A$，记 $z'=\mu(A)\ge z/2$。在 $A$ 与好线之间取关系
$$
                          |P^\top L|\le 10 r .                       \tag{6}
$$
其积测度至少 $c_K z'x^\rho$。为见此，仍从 $A$ 中取极大 $r$ 分离子集，用 $2r$ 球覆盖 $A$。重叠至多某个绝对常数 $C_0$。那些向坏线送出超过自身一半质量的球，其质量和至多 $2C_0\epsilon_0z$。取 $\epsilon_0<1/(16C_0)$。每个其余球质量 $w_0\ge x$，由 (1) 好线邻域质量至少 $c_K w_0^\rho$。球内每点和该邻域的每条线满足 (6)，因为球直径至多 $4r$，且单位代表可换号使距离至多正弦距离的 $\sqrt2$ 倍。这就给出下界。

固定好点 $P$。对 (6) 中的线 $L$，看也与 $L$ 满足 (6) 且距 $P$ 至多 $R$ 的好点 $P'$ 的质量。距 $P$ 至多 $r^{\kappa(v)}$ 的部分由 (5) 小于 $T$。对更远的部分按
$$
                r^{\kappa(t_{i+1})}<\operatorname{dist}(P,P')
                                       \le r^{\kappa(t_i)}
$$
分段。因 $\kappa(m_*)<0.4999$，这些段已足够。第 $i$ 段的点质量至多 $x^{t_i}$。固定 $P'$ 后，满足两次 (6) 的线的直径至多
$$
             C r/\operatorname{dist}(P,P')\le C r^{1-\kappa(t_{i+1})}.
$$
确实沿单位向量 $P$ 及 $P'$ 在 $P^\perp$ 内的归一投影分解，前两分量都受此量控制。因此这些线在射影平面上都靠近同一条线。又
$$
              \kappa(t_{i+1})+\kappa(v+w-t_i)<1.                              \tag{7}
$$
由凸性，$t_i^a+(v+w-t_i)^a\le v^a+w^a<0.9991$，移动一小段的增量至多 $a(v-m_*)/1024<0.0002$。若有好线，任选其中一条作球心，(5)(7) 给出好线质量至多 $x^{v+w-t_i}$。

积分并求和，较远部分对好线的质量积分至多 $1024 x^{v+w}$。故固定 $P$，只有质量 $O(x^w)$ 的线使局部好点质量超过 $2T$。交换两侧也成立。删去这两种超限的关联对，损失 $O(x^w)=o(z'x^\rho)$，因为 $w>\rho+s_0$。这一步只限制同一线或同一点上的局部冲突。

## 5　抽样与精度

对 $A$ 中的点和好线独立抽样，每个标号的概率为其边缘质量除以 $16T$，由 (5) 均不超过一。保留未超限且抽中两端的对。若在同一行有另一抽中邻点距此点至多 $R$，或在同一线束有另一抽中邻线距此线至多 $R$，删去该对。给定两端抽中，条件删除概率至多 $4T/(16T)=1/4$。所以期望剩余对数至少 $c_K z'x^\rho/T^2$。

每次抽样若两侧有 $N,J$ 个标号，剩余对数为 $O((NJ)^{2/3}+N+J)$。与 [1717 末段](1717_four_changes_of_side_and_a_fourth_root_bound_on_projective_ball_mass.md#main) 相同，用有限个正交标架覆盖近正交对，令点的第三分量、线的第二分量绝对值有固定正下界。每图中参数有界，残差为 $O(r)$。同一行的点间距离大于 $R$，故横坐标间距 $\gtrsim R$，线束斜率也如此。由于 $r=o(R^2)$，[割线判据](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) 和 [关联上界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) 适用。未共行的重合点无需分离，线侧同理。

两侧样本数独立，期望分别为 $z'/(16T)$ 和至多 $1/(16T)$。取期望后
$$
            x^\rho\lesssim_K (T^2/z')^{1/3}+T+T/z'=o(x^\rho),
$$
因 $2v>3\rho+s_0,\ v>\rho+s_0$。矛盾，(3) 与定理 1 得证。$\square$

**推论 2。** [1718](1718_logarithmic_fourth_power_precision_in_balanced_incidence_tables.md#main)、[1719](1719_strip_propagation_and_gap_transfer_to_all_other_concave_rows.md#main)、[1720](1720_one_chart_for_the_early_edges_and_many_separated_late_areas.md#main) 中可以一致改用
$$
                        v_m=\exp(-(\log m)^{17/10})
$$
替代 $\exp(-(\log m)^4)$，相应的间距是 $v_m$ 的固定次幂。特别是在 1720 的早、晚两阶段，仍保留共同的 $m^{3-o(1)}$ 个实际标号，每阶段 $m^{4-o(1)}$ 条关联，行内横距和包括跨阶段在内的线束斜率差都大于 $v_m^C$。

在 1718 的平衡之后给完整律应用 (2)，误差 $e=m^{-\theta}$，残差低于 $v_m$，故 $M(v_m)\le m^{-\delta_0}$，其中 $\delta_0>0$ 为绝对常数。该篇剩余的扇区估计、坐标变换和局部聚类只用这个幂节省、$v_m=m^{-\omega(1)}$ 及 $B\ge1/v_m$ 下的残差 $B^{-\omega(1)}$。1719 的传播只取固定次幂。1720 中初始 $B=m^{10}/(v_m\xi)$ 仍满足精度条件，后续高度间隔 $\exp(m^{1-o(1)})$ 胜过 $v_m$ 的任意固定负幂。按单位对数窗删重后，长度 $C|\log v_m|$ 的窗口只含 $m^{o(1)}$ 个单位窗。故该篇的两个行列式区间结论也保留。精度相对于所选坐标图，未给出原始坐标绝对间距，也未改变 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) 的一般弱网上界。

<a id="english"></a>

# A ball-mass quantile recursion and a logarithmic precision exponent of $17/10$

Let $\lambda$ be a probability on finite pairs of labels with marginals $\mu,\nu$. Place both sides in the real projective plane, allowing coincident labels, with unit representatives $P,L$. Assume $|P^\top L|\le\tau$ on the support, and on all rectangles
$$
 \lambda(A,B)\le K(\mu(A)\nu(B))^p+e,\quad
 p=333333/500000,\quad K\ge1,\quad 0\le e\le1.                     \tag{1}
$$
Use the sine metric, the operator-norm distance of rank-one orthogonal projections. Let $M(r)$ be the largest mass of a closed $r$-ball with arbitrary center on either side. Logs are natural.

**Theorem 1.** There is $x_*(K)>0$ such that if $0<r_0<1$ and $M(r_0)\le x_*$, then with $c=c(K,r_0)>0$,
$$
 M(r)\le\max\{e^{1/3},\exp(-c(\log(1/r))^{10/17})\}
                    \qquad (0<r\le r_0,\ r\ge\tau).                  \tag{2}
$$
The first term uses the additive error in (1). The previous exponent in [1717](1717_four_changes_of_side_and_a_fourth_root_bound_on_projective_ball_mass.md#english) was $1/4$.

**Quantiles.** Set $x=\exp(-h)$, $z=\exp(-g)$ with $h>0,g\ge0$. Call a label eligible if its $r$-ball has mass at least $x$ on its own side. Suppose on some side the eligible mass is at least $z$ and $e\le\exp(-2h-g)$. In the range of (2) we prove
$$
 D=\log(1/r)\le C(K,r_0)\Psi(h,g),\qquad
 \Psi(h,g)=h^a\max(g,10^{-5}h)^b,\quad a=151/100,\quad b=19/100.    \tag{3}
$$
Every label in a ball attaining $M(r)$ is eligible at radius $2r$ for $h=g=-\log M(r)$. If $e>M(r)^3$ the first term suffices. Otherwise (3) implies (2) since $a+b=17/10$, decreasing $c$ for $2r>r_0$.

**Induction.** Work simultaneously for all $h,g$ and use (3) at radii at least $r^{0.95}$ and at most $r_0$. This is induction over geometric intervals of $D$. Take $x_*$ small enough to make $h$ sufficiently large in terms of $K$, as $x\le M(r_0)$. Since $\Psi\ge 10^{-5b}h^{a+b}$, by enlarging $C$ assume $D$ sufficiently large for all coarser radii below to be at most $r_0$. Suppose $D>C\Psi(h,g)$.

Use the exact decimals
$$
 \rho=(1-p)/p,\quad \sigma=1-\rho,\quad s_0=0.0001,\qquad
 u=0.25002,\quad \delta=0.12331,\quad \beta=1.00001,\quad \eta=0.5001 .
$$
We will use
$$
 \begin{gathered}
 \rho<0.500002<\eta,\quad u>\rho^2,\quad \sigma\beta>\rho,\quad
 u^a<0.12330<\delta,\quad \beta^a\eta^b<0.87666<1-\delta,\\
                        2(\beta-1)<(1-\eta)s_0 .
 \end{gathered}                                                      \tag{4}
$$
A fixed increase of $g$ changes $\Psi$ by a factor $1+o(1)$ uniformly, by its floor $10^{-5}h$ in the second factor.

**Changing sides when $g>s_0h$.** Take eligibility on the point side, the dual proof being identical. Eligible centers whose $r^\delta$-ball has mass at least $x^u$ carry less than $z/2$. Otherwise use induction at $(uh,g+\log2,r^\delta)$. The error requirement holds since $2uh+g+\log2\le2h+g$ and the ratio of the new $\Psi$ to the old is at most $u^a(1+o(1))$, contradicting (4).

For any remaining eligible center $P_0$ let $A$ be its $2r$-ball, of mass $w\ge x$. Its neighbors lie in $B=\{L:|P_0^\top L|\le5r\}$. Project to $P_0^\perp$ and divide $B$ by angles modulo $\pi$ into sectors of width between $r^{1-\delta}$ and $2r^{1-\delta}$. Each has diameter at most $r'=100r^{1-\delta}$. Each point outside the $r^\delta$-ball about $P_0$ projects to length greater than $r^\delta$. By near orthogonality it meets only $O(1)$ sectors.

Merge sectors of mass less than $x^\beta$ into groups of mass in $[x^\beta,2x^\beta)$ with at most one smaller group. Write $y$ for their total mass. For points inside the $r^\delta$-ball and all these groups together use (1) once to bound the contribution by $K(x^u y)^p+e$. For each group take its outside neighbors, whose masses sum to $O(1)$. Apply (1) per group and Hölder to get
$$
 y\le K(x^u y)^p+C_K y^{1-p}x^{\beta(2p-1)}+O(e x^{-\beta}).
$$
Thus $y\lesssim_K x^{u/\rho}+x^{\beta\sigma}+e x^{-\beta}=o(x^\rho)$. By (1) the mass sent from $A$ to these light sectors is $o(w)$. Every label in the remaining sectors is eligible at radius $r'$ and threshold $x^\beta$.

Take a maximal $r$-separated subset of the remaining eligible centers on the original side. The corresponding $2r$-balls cover those centers with bounded overlap by packing in the space of projection matrices. The union $U$ has mass at least $z/2$. Summing the losses $o(w)$, at least half the mass leaving $U$ reaches the new eligible set. By (1) its marginal mass is at least $c_K z^\rho\ge z^\eta$ since $g>s_0h$. Apply induction at $(\beta h,\eta g,r')$. The error requirement holds by (4), and $\eta g>10^{-5}\beta h$. Thus $\Psi$ changes by a factor $\beta^a\eta^b$ whereas $\log(1/r')=(1-\delta)D-\log100$, a contradiction.

**Local conflicts when $0\le g\le s_0h$.** Set
$$
 v=0.75010,\quad w=0.50016,\quad m_*=(v+w)/2,\quad
 \kappa(t)=t^a+0.0001,\qquad R=r^{0.4999},\quad T=x^v .
$$
The function $\kappa(t)$ specifies exponents of radii. Subdivide $[m_*,v]$ into $1024$ equal intervals with endpoints $t_i$. On each side call a label good if its ball of radius $r^{\kappa(t)}$ has mass below $x^t$ for all $t=t_i,v+w-t_i$. For any sufficiently small fixed $\epsilon_0>0$, bad labels have mass at most $\epsilon_0 z$ per side. Otherwise some threshold fails on mass at least $\epsilon_0z/2050$. Apply induction with $th,g+\log(2050/\epsilon_0)$ at radius $r^{\kappa(t)}$. The error requirement holds since $t\le v<1$ and $\Psi$ changes by a factor at most $t^a(1+o(1))$, impossible.

Let $A$ be the set of eligible good points, with $z'=\mu(A)\ge z/2$. With respect to the independent product of the marginals, pairs in $A$ times the good lines satisfying
$$
                           |P^\top L|\le10r                         \tag{6}
$$
have mass at least $c_K z'x^\rho$. Indeed cover $A$ by $2r$-balls about a maximal $r$-separated subset of $A$, with overlap at most $C_0$. The sum of masses of those sending more than half their mass to bad lines is at most $2C_0\epsilon_0z$. Take $\epsilon_0<1/(16C_0)$. Each other ball has mass $w_0\ge x$, giving a good line neighborhood of mass at least $c_K w_0^\rho$ by (1). Every point in the ball satisfies (6) with every such line, by the diameter bound $4r$ and the choice of signs giving Euclidean distance at most $\sqrt2$ times sine distance.

Fix a good point $P$. For each good line $L$ satisfying (6) consider the mass of good points $P'$ within distance $R$ of $P$ also meeting (6) with $L$. The part within $r^{\kappa(v)}$ is less than $T$. Divide the farther part by
$$
                    r^{\kappa(t_{i+1})}<\operatorname{dist}(P,P')
                                               \le r^{\kappa(t_i)} .
$$
These annuli suffice since $\kappa(m_*)<0.4999$. Each carries at most $x^{t_i}$ point mass. Given $P'$ the lines satisfying both tests lie in a set of diameter at most $Cr/\operatorname{dist}(P,P')\le Cr^{1-\kappa(t_{i+1})}$. Resolve their unit vectors along $P$ and the normalized projection of $P'$ to $P^\perp$ to bound these two components. Also
$$
                          \kappa(t_{i+1})+\kappa(v+w-t_i)<1.                 \tag{7}
$$
Indeed by convexity $t_i^a+(v+w-t_i)^a\le v^a+w^a<0.9991$, and the increment over a single subdivision is at most $a(v-m_*)/1024<0.0002$. Centering a ball at any good line present, their mass is at most $x^{v+w-t_i}$.

Integrating the farther part over good lines thus costs at most $1024x^{v+w}$. For fixed $P$ only $O(x^w)$ mass of lines has local good point mass above $2T$. Interchange sides as well. Delete both kinds of offending pairs. The loss is $O(x^w)=o(z'x^\rho)$ since $w>\rho+s_0$. Only local conflicts on a common row or in a common pencil have been restricted.

**Sampling.** Sample labels of $A$ and good lines independently at their marginal masses divided by $16T$, valid by goodness. Take the remaining pairs with both ends sampled. Delete a pair if on its row another sampled neighbor is within $R$ of its point or in its pencil another sampled neighbor is within $R$ of its line. Conditional on both endpoints being sampled the deletion probability is at most $4T/(16T)=1/4$. Thus the expected surviving count is at least $c_K z'x^\rho/T^2$.

With $N,J$ sampled labels the count is $O((NJ)^{2/3}+N+J)$. As in 1717 cover near-orthogonal pairs by finitely many orthogonal frames with the third point component and second line component bounded away from zero in modulus. In each affine patch parameters are bounded and the residual is $O(r)$. Point separation above $R$ on a row gives an abscissa gap $\gtrsim R$, and dually for slopes in a pencil. Since $r=o(R^2)$ apply the [secant criterion](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) and [incidence bound](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main). Coinciding points with no common row require no separation, and likewise for lines.

The sample sizes are independent with means $z'/(16T)$ and at most $1/(16T)$. Taking expectations gives
$$
                 x^\rho\lesssim_K (T^2/z')^{1/3}+T+T/z'=o(x^\rho)
$$
since $2v>3\rho+s_0$ and $v>\rho+s_0$. This contradiction proves (3) and Theorem 1. $\square$

**Corollary 2.** In [1718](1718_logarithmic_fourth_power_precision_in_balanced_incidence_tables.md#english), [1719](1719_strip_propagation_and_gap_transfer_to_all_other_concave_rows.md#english) and [1720](1720_one_chart_for_the_early_edges_and_many_separated_late_areas.md#english) one may use $v_m=\exp(-(\log m)^{17/10})$ throughout in place of $\exp(-(\log m)^4)$. In particular the two stages of 1720 retain the same $m^{3-o(1)}$ actual labels and $m^{4-o(1)}$ flags per stage. The abscissa gaps in every row and slope gaps in each pencil, including between stages, exceed $v_m^C$.

After balancing in 1718 apply (2) to the full law with $e=m^{-\theta}$ and residual below $v_m$. This gives $M(v_m)\le m^{-\delta_0}$ for an absolute $\delta_0>0$. The remaining sectors, chart changes and clustering in that proof need only this power saving, $v_m=m^{-\omega(1)}$ and residual $B^{-\omega(1)}$ with $B\ge1/v_m$. Propagation in 1719 takes fixed powers. In 1720 the initial $B=m^{10}/(v_m\xi)$ still satisfies the precision condition and the height ratios $\exp(m^{1-o(1)})$ dominate all fixed negative powers of $v_m$. Windows of length $C|\log v_m|$ contain $m^{o(1)}$ unit windows for the final pruning. Thus both determinant interval conclusions persist. The precision is relative to the chosen chart. This gives no absolute gap in the original coordinates or improvement of the general upper bound in [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english).
