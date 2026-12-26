# 1663　同时控制方向重叠和全部内接四边形的一个分布

2026-12-26 UTC · 手册第 2 问 · [从方向记录落点](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) · [平移计数](353_counting_all_earlier_translations_in_planar_weak_nets.md#english) · [English proof](#english)

<a id="main"></a>
## 1　同一凸包可以自由选择其内接四边形

考虑有限个紧凸包 $Q$。每个凸包指定一组 $S_Q$，其中有至少 $2t$ 个点标号，$t$ 为正整数。对 $p\in S_Q$ 指定有界闭区间 $C_{Qp}$ 及平面点 $z_{Qp}$。一次测试 $i=(Q,T_i)$ 可任取 $S_Q$ 中恰好 $t$ 个标号。简写 $Q_i=Q,\ C_{ip}=C_{Qp},\ z_{ip}=z_{Qp}$。一条方向记录 $(p,a)$ 作用于测试 $i$ 的条件是 $p\in T_i$ 且 $a\in C_{ip}$。

**定理 1。** 给定 $W\ge1$，至少有下列两种情形之一。

1. 可用 $O(W\log(2W))$ 个点及总权至多 $tW$ 的非负方向记录，使每个未被点刺中的凸包有
   $$
      \sum_{p\in S_Q}\min\{1,\ \text{标号 }p\text{ 上方向在 } C_{Qp}
                             \text{ 内的记录权}\}\ \ge t/2.        \tag{1}
   $$
2. 存在非负测试权 $\lambda_i$，满足 $W/2\le\sum_i\lambda_i\le W$ 及
   $$
   \begin{aligned}
     &\sum_{i:\ p\in T_i,\ a\in C_{ip}}\lambda_i\le1
                                     &&\text{对每条方向记录},\\
     &\sum_j\lambda_j\,\#\{p\in T_j:z_{jp}\in A\}\le 2t
                                     &&(\lambda_i>0,\ A\subseteq Q_i).
   \end{aligned}                                                     \tag{2}
   $$
   其中 $A$ 可取任意闭凸四边形，允许退化为三角形、线段或点。

**证明。** 只需有限多个记录，按作用于测试的子集取代表。对支撑在全部 $z_{jp}$ 上的概率 $\mu$，记
$$
          g_i(\mu)=\max_{A\subseteq Q_i}\mu(A)
$$
为上述四边形所能达到的最大质量。只涉及有限多个迹，故最大值存在并连续依赖于 $\mu$。

用非负权 $a_e$ 购买记录 $e$，再用一个非负变量 $b$，考虑覆盖条件
$$
          \sum_{e\ {\rm 作用于}\ i} a_e+b\,g_i(\mu)\ge t
                                          \qquad(\text{所有 }i).   \tag{3}
$$
若对某个 $\mu$ 有 $\sum a_e+b\le tW$ 的解，用四边形的有界 VC 维强网刺中所有 $g_i(\mu)\ge1/(2W)$ 的凸包，费用 $O(W\log(2W))$。其余凸包的每次测试均获得至少 $t/2$ 的方向权。若一个凸包有至少 $t$ 个标号各收至少一单位，则 (1) 成立。否则从收不到一单位的标号中任取 $t$ 个即证 (1)。

现设每个 $\mu$ 都没有这样的解。只用方向记录即可有限代价覆盖，因为每次测试都有非空区间。对 (3) 取线性规划对偶，按比例缩小可知，对每个 $\mu$，都能在非空紧凸集
$$
 P=\left\{\nu\ge0:\sum_i\nu_i=W,\quad
           \sum_{i:e\ {\rm 作用于}\ i}\nu_i\le1\ \text{对每个 }e\right\}
$$
中取到 $\nu$ 使 $\sum_i\nu_i g_i(\mu)\le1$。确实，对偶目标是 $t\sum_i\nu_i$，额外的约束来自 $b$。

令 $\mu_\nu=(tW)^{-1}\sum_j\nu_j\sum_{p\in T_j}\delta_{z_{jp}}$。在 $P$ 上取连续映射
$$
             \nu\longmapsto \operatorname{proj}_P(\nu-g(\mu_\nu))
$$
的布劳威尔不动点 $\lambda$，投影用欧氏距离。由最近点条件
$(\nu-\lambda)\cdot g(\mu_\lambda)\ge0$ 对每个 $\nu\in P$ 成立。代入上段对 $\mu_\lambda$ 的选择，得 $\sum_i\lambda_i g_i(\mu_\lambda)\le1$。令 $g_i(\mu_\lambda)>2/W$ 的测试权归零，至多损失 $W/2$。其余每个测试对截断前的分布已满足第二条界，截断只会减小左端。$\square$

## 2　凸包中的竖直平移

取公共竖条 $0\le x\le1$。每个 $Q_i$ 全程包含直线 $b_i(x)$ 的图，$T_i$ 位于它上方。设
$$
 h_i(p)=y_p-b_i(x_p)>0,\qquad z_{ip}=(x_p,y_p-h_i(p)/2).
$$
对 $v\ge0$ 写
$$
 d_i(p,v)=\sum_{\substack{j:\ p\in T_j\\
                      8v\le h_j(p)\le 1.9h_i(p)}}\lambda_j.
$$
则 (2) 下，对每个正权测试 $i$、仿射函数 $g$、$v\ge0$ 和 $a>0$，
$$
   \#\{p\in T_i:|y_p-g(x_p)|\le v,\ d_i(p,v)\ge a\}\le 2t/a.        \tag{4}
$$

取这些点中最左和最右两点。它们到基线的两条竖段的凸包在 $Q_i$ 内。上弦在相应横区间内不低于 $g-v$。对每个所计平移，纵坐标至多为 $g+v-4v\le g-v$，又至少为 $b_i(x_p)$。故这一个四边形计入至少左端乘 $a$ 的平移权，(4) 得证。横坐标互异时单点用竖段即可；有平局则两端各取最高者。时间顺序尚未指定。

<a id="english"></a>
# One distribution controlling angular overlap and all inscribed quadrilaterals

**Statement.** For finitely many compact hulls $Q$, let $S_Q$ have at least $2t$ labels, each with a nonempty bounded closed interval $C_{Qp}$ and a point $z_{Qp}$. Use all tests $i=(Q,T_i)$ with $T_i\subset S_Q$ of size $t$. A record $(p,a)$ acts when $p\in T_i$ and $a\in C_{ip}$. Given $W\ge1$, either $O(W\log(2W))$ piercing points and record weights totaling at most $tW$ give capped weight at least $t/2$ as in (1) on each missed hull, or there are weights of sum between $W/2$ and $W$ satisfying the two load bounds in (2),
$$
   \sum_{i:\, p\in T_i,\ a\in C_{ip}}\lambda_i\le 1,\qquad
   \sum_j\lambda_j\,\#\{p\in T_j:z_{jp}\in A\}\le 2t
                      \quad(\lambda_i>0,\ A\subseteq Q_i).
$$
 In (1) we sum, over all labels of $S_Q$, the compatible record weight at each label capped at one. The second inequality of (2) applies to every closed convex quadrilateral inside every positive-weight test hull, including degenerate ones.

**Proof.** Keep one record per action pattern. For a probability $\mu$ on the finite list of shifts let $g_i(\mu)$ be the maximum mass of an allowed quadrilateral in $Q_i$. There are only finitely many traces, so $g_i$ is continuous. Minimize $\sum a_e+b$ over nonnegative record weights and one nonnegative scalar subject to $\sum_e a_e+b\,g_i(\mu)\ge t$ for every $i$ as in (3), with the sum over records acting on the test. If the cost is at most $tW$ for some $\mu$, a bounded-VC strong net for quadrilaterals at threshold $1/(2W)$ pierces all hulls reaching that mass. On any remaining hull every test receives at least $t/2$ in record weight. Either at least $t$ labels receive a unit each or we can take $t$ labels receiving less than one each. This proves (1).

Otherwise the finite program is feasible by records alone and has optimum above $tW$ for every $\mu$. Its dual maximizes $t\sum_i\nu_i$ under the record loads in (2), nonnegativity and $\nu\cdot g(\mu)\le1$. Scaling down gives, for every $\mu$, such a vector in the same compact convex set $P$ defined by the record loads, nonnegativity and $\sum_i\nu_i=W$. Put
$$
             \mu_\nu=(tW)^{-1}\sum_j\nu_j\sum_{p\in T_j}\delta_{z_{jp}}.
$$
By Brouwer the continuous map $\nu\mapsto\operatorname{proj}_P(\nu-g(\mu_\nu))$ has a fixed point $\lambda$. The Euclidean projection inequality gives $(\nu-\lambda)\cdot g(\mu_\lambda)\ge0$ for all $\nu\in P$. Use the preceding choice for $\mu_\lambda$ to get $\lambda\cdot g(\mu_\lambda)\le1$. Drop tests with $g_i(\mu_\lambda)>2/W$. At least half the mass remains and (2) holds even when the sum over $j$ uses the original weights. $\square$

**Vertical shifts.** Let each hull contain a baseline $b_i$ throughout the slab, with its test points strictly above it, of heights $h_i(p)$. Shift each such point down by half its height. For a band of half-width $v$ about an affine graph $g$, count at $p$ the total weight $d_i(p,v)$ of tests sharing $p$ with heights in $[8v,1.9h_i(p)]$. Then at most $2t/a$ labels in the band have $d_i(p,v)\ge a$ for $a>0$ in any positive-weight test, as in (4). Indeed, take the extreme abscissae of the qualifying points and use their highest representatives. The convex hull of their vertical segments to the baseline is in $Q_i$. The upper chord is at least $g-v$ there. Every counted shift is below that chord and above the baseline. Thus the load is at least $a$ per qualifying point. Use a segment for a single abscissa.
