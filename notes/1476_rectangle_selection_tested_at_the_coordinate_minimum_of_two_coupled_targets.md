# 1476　把矩形选择的刺点限制在两个耦合终点的坐标最小值

2026-12-25 UTC · 手册第 2 问 · [极值终点](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main) · [两端矩](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main) · [任选终点的反例](1475_sharp_moment_loss_for_a_certificate_at_an_unspecified_target.md#main) · [English proof](#english)

<a id="main"></a>

## 1　保留指定的终点

给定平面两份有限概率 $\mu,\nu$。只有 $p\le z$ 的点对可带正权，$0\le w_{pz}\le\mu_p\nu_z$，总权 $\alpha>0$。记 $S(u)$ 为闭矩形 $[p,z]_\Box$ 在 $u$ 的覆盖权。写 $z\wedge z'$ 为逐坐标最小值，$\Pi(\nu,\nu)$ 为两个边缘分布均为 $\nu$ 的联合分布。定义
$$
                   M(w)=\max_{\pi\in\Pi(\nu,\nu)}
                           \mathbb E_\pi S(z\wedge z').
$$

**命题 1。** 有精确等式
$$
               M(w)=2\min\left\{\sum_z\nu_z b_z:
                   b_z+b_{z'}\ge S(z\wedge z')\text{ 对一切 }z,z'\right\}.   \tag{1}
$$
只用正概率标号。有限运输问题的对偶有两组变量。把它与交换两组的解取平均，利用费用对称即得此式。取 $z=z'$ 还保证 $b_z\ge0$。

以下均取二进对数，$L=\log(4/\alpha)$。现有无条件估计和紧例给出
$$
                    M(w)\gtrsim\alpha^2/L^2,\qquad
                    M(w)\lesssim\alpha^2/L\quad\text{在一列例子上}.         \tag{2}
$$
前一式取 (1) 的最优解。相交子族中提供横、纵最小终点坐标的两条边给出一个公共点，故[矩估计](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main)可取起点标值一、终点标值 $2b_z$。取 $\theta=1/L$，由凹性得 $\alpha^2\le C L^2 M(w)^{1-1/L}$，整理即证。后一式取[位逆序构造](1475_sharp_moment_loss_for_a_certificate_at_an_unspecified_target.md#main)中仅有 $\ell=2$ 的一组，归一化后 $\alpha=(d-1)/(4N)$，最大覆盖权至多 $(d-1)/N^2$，$N=2^d$。

## 2　等价的单表问题

对所有输入有 $M(w)\gtrsim\alpha^2/L$ 等价于以下断言，绝对常数可以改变。

**耦合问题。** 对每一份有限平面概率 $\nu$ 和每个 $0<\delta\le1$，能否取 $\pi\in\Pi(\nu,\nu)$，使 $Z,Z'$ 按 $\pi$ 抽取时，对每个平面点 $p$ 均有
$$
          \nu\{z\ge p:\Pr_\pi[Z\wedge Z'\in[p,z]_\Box]
                      < c\delta/\log(4/\delta)\}<\delta ?             \tag{3}
$$

充分性取 $\delta=\alpha/2$ 对 $\mu$ 加权。必要性用有限极小极大。测试选一个 $p$，并给其右上闭象限内的终点分配不超过各自原质量、合计 $\delta$ 的子权。收益是测试子权乘以各自矩形被刺中的概率之和。只需有限种坐标比较和子权多面体的顶点。任一测试混合得到总权 $\delta$ 的合法 $w$，起点边缘上界用测试中 $p$ 的分布。若 $M(w)\gtrsim\delta^2/\log(4/\delta)$，同一个耦合就可对一切测试保证此收益。若 (3) 失败，在坏终点上取总量 $\delta$ 的子权即矛盾。

## 3　在逐层增量中的意义

[增量引理](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#main)有一个可直接使用的推论。在同一格取任意两个探测终点 $z,z'$，只要它们的 $F_i$ 值相差至多 $u$，则本层在 $z\wedge z'$ 的覆盖权至多
$$
                            u+d_i(z)+d_i(z').                       \tag{4}
$$
不要求所数的矩形以这两个点为终点。把提供较小横坐标的点记为 $z^x$，较小纵坐标的点记为 $z^y$。把探测点的纵坐标下移到实现 $A_{i-1}(z^y)$ 的位置。旧纵块首行的底边条件保留覆盖，而旧层在格内向左覆盖权不减。故所数权重至多 $A_i(z^x)-A_{i-1}(z^y)$，即得 (4)。

因此，在同一档的终点上，对任何耦合都能用平均增量控制期望覆盖权。若 (3) 成立，[按增量另行分组](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#main)的步骤便可略去。断言 (3) 是待证明的充分条件。

<a id="english"></a>

# Rectangle selection tested at the coordinate minimum of two coupled targets

**Abstract.** We express a strengthened rectangle selection problem as a condition on just one planar probability. A coupling must keep both marginals fixed. We give the transport dual, the equivalence by minimax, and upper and lower examples leaving a factor logarithmic in the inverse density. We also verify the precise pointwise bound supplied by the increments of a vertical maximum.

## 1. Two target probes

Let $\mu,\nu$ be finite planar probabilities, with positive masses on their lists. Use weights $0\le w_{pz}\le\mu_p\nu_z$ of total $\alpha>0$, positive only for $p\le z$ in both coordinates. Write $S(u)$ for the total weight of the closed rectangles $[p,z]_\Box$ containing $u$. Put
$$
               M(w)=\max_{\pi\in\Pi(\nu,\nu)}
                          \mathbb E_{(Z,Z')\sim\pi} S(Z\wedge Z').
$$
Here $z\wedge z'$ is the coordinatewise minimum, and $\Pi(\nu,\nu)$ consists of all joint laws with both marginals equal to $\nu$.

**Proposition 1.** We have
$$
              M(w)=2\min\left\{\sum_z\nu_z b_z:
                       b_z+b_{z'}\ge S(z\wedge z')\ \text{for all }z,z'\right\}.
                                                                       \tag{1}
$$
With binary logarithms put $L=\log(4/\alpha)$. Unconditionally $M(w)\gtrsim\alpha^2/L^2$. There are examples with $\alpha\to0$ and $M(w)\lesssim\alpha^2/L$.

*Proof.* The finite transportation dual has two lists of prices. Average a solution with its transpose, using symmetry of the cost. This gives (1), including nonnegativity of the common prices by the diagonal constraints.

For a subfamily with a common point, the minimum of its two extremal targets, attaining the least first and second target coordinates, still belongs to every rectangle. In the [moment inequality](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#english) take source values one and target values $2b_z$ for an optimal solution of (1), increasing zero values on unused labels if needed by a limiting argument. With $\theta=1/L$, concavity gives
$$
                        \alpha^2\le C L^2 M(w)^{1-1/L}.
$$
Raising to the power $L/(L-1)$ gives the claim, since $(\alpha^2/L^2)^{1/(L-1)}$ is bounded below by an absolute positive constant.

For the examples retain only the level $\ell=2$ of the [oriented bit-reversal construction](1475_sharp_moment_loss_for_a_certificate_at_an_unspecified_target.md#english), normalizing targets to mass one. With $N=2^d$ we have $\alpha=(d-1)/(4N)$ and the maximum depth is at most $(d-1)/N^2$. The bound on $M(w)$ follows. $\square$

## 2. A condition on one probability

**Proposition 2.** A bound $M(w)\ge c\alpha^2/L$ for all inputs is equivalent, up to absolute constants, to the following assertion.

For each finite planar probability $\nu$ and $0<\delta\le1$, there exists $\pi\in\Pi(\nu,\nu)$ such that simultaneously for every $p$ in the plane,
$$
          \nu\{z\ge p:\Pr_\pi[Z\wedge Z'\in[p,z]_\Box]
                         <c'\delta/\log(4/\delta)\}<\delta.           \tag{2}
$$

*Proof.* Given (2) take $\delta=\alpha/2$. Integrating the exceptional mass against $\mu$ discards less than $\alpha/2$ edge weight. Each remaining rectangle receives probability at least $c'\delta/\log(4/\delta)$.

Conversely fix $\nu,\delta$. A test chooses $p$ and subweights on targets $z\ge p$ bounded by $\nu_z$ of total $\delta$. Its payoff against a coupling is the sum of the subweights times the respective hitting probabilities. Only finitely many coordinate comparisons with the target sites matter. The subweight polytopes may be reduced to their vertices. A mixture of tests defines $\mu$ as its law of $p$ and $w$ as expected subweights with the indicator of the corresponding choice of $p$. Thus $w$ has total $\delta$ and satisfies the required capacities. A bound on $M(w)$ gives best response payoff at least $c\delta^2/\log(4/\delta)$. By finite minimax a single coupling guarantees that payoff against all tests. If (2) failed for $c'=c$, the bad sites would support a test of strictly smaller payoff. $\square$

## 3. Increment control at arbitrary probes

In a cell of the [vertical maximum lemma](1470_charging_intersecting_rectangle_layers_to_increments_of_a_vertical_maximum.md#english), take two arbitrary targets $z,z'$ with $|F_i(z)-F_i(z')|\le u$. The depth of the current layer at $z\wedge z'$ is at most
$$
                             u+d_i(z)+d_i(z').                     \tag{3}
$$
Indeed call the two probes supplying the two minima $z^x,z^y$. Lower the ordinate of the minimum point to an ordinate attaining $A_{i-1}(z^y)$. The bottom sides of the counted rectangles are first rows of old vertical blocks, so all of them still cover this point. The earlier layers have nondecreasing depth when moving to the left in this cell. The counted weight is at most $A_i(z^x)-A_{i-1}(z^y)$, proving (3). If a single probe provides both minima in this argument, use $A_i(z^x)-A_{i-1}(z^x)=d_i(z^x)$.

No incidence of the counted rectangles with either probe as a target is required. Thus (3) bounds the expected depth under every coupling in a band. A proof of (2) would allow one to dispense with the additional grouping by increments in the [one-sided entropy estimate](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#english). The assertion (2) remains open here.
