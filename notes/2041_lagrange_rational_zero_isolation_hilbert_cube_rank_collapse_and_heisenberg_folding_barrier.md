# 2041　有理函数的分离读数与重复粘合的精确计数

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [投影颜色](2036_nonconsecutive_secant_injectivity_mds_hypergraph_barriers_and_sector_forests.md#main) · [四圈](2040_global_multibin_whitening_four_cycle_slope_residual_identity_and_sparse_four_web_rigidity.md#main) · [容量计数](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) · [有限核验](../experiments/handbook_20261223/cramer_seeds_lagrange_isolation_and_tail_manifold.py) · [English proof](#english)

<a id="main"></a>

## 1　拉格朗日插值须按实际分子次数计算

在 $[-2,2]$ 中取两两相距至少 $\rho>0$ 的节点 $s_j$。设 $R=P/Q$ 在各节点有定义，$\deg P\le d$，各 $|Q(s_j)|$ 的最大最小比至多 $B$。允许任意实系数。若非零读数 $r_j$ 满足
$$
 |r_j-R(s_j)|\le\theta|r_j|,\quad 0\le\theta<1,\qquad
 2^g>\frac{1+\theta}{1-\theta}B(d+1)(4/\rho)^d,
$$
则 $\log_2|r_j|$ 两两相距至少 $g$ 的子列长度至多 $d+1$。否则取 $d+2$ 个节点。最大读数处的分子模大于其余最大分子模的 $(d+1)(4/\rho)^d$ 倍，但在其余 $d+1$ 点插值得到相反的不等式。

若用 $y_*-x_*s-P_D(s)/Q_D(s)$ 且分子分母原次数至多 $D$，应取 $d=D+1$，上界为 $D+2$。例如 $D=0$ 时，函数 $s$ 可在 $s=1,2^{-g}$ 两个良好分离的节点取得相隔 $g$ 的对数。

## 2　两位置单射与交换性

在奇素数 $p>K$ 上取三元组群，乘法为
$$
 (a,b,c)(a',b',c')=(a+a',b+b',c+c'+ab').
$$
其 $r$ 次幂是 $(ra,rb,rc+\binom r2 ab)$，$1\le r<p$ 时为双射。行 $(u,uv,\ldots,uv^{K-1})$ 有 $p^6$ 条，任取两位置先作左商再开唯一的幂根，便恢复 $v,u$。这个例子本身有交换的子群，例如所有 $b=0$ 的三元组。故群整体不交换并不能排除行表内的交换子结构。

<a id="glue"></a>

## 3　粘合计数和必要的非负条件

从一条边开始，每次复制全表并将两个副本中指定的同名点逐一识别，边按副本计。写边数 $e$，度至少二的点数 $u$，以及
$$
 \Psi=\sum_{d_x\ge2}(d_x-2)-2e,\qquad
 \alpha_0=2-\delta,\qquad \alpha'=2\alpha-|C|,
$$
$C$ 为本步识别的点集，$c$ 为其中度一的点数。逐点计算给出
$$
 e'=2e,\quad u'=2u-|C|+2c,\quad
 \Psi'=2\Psi+2(|C|-c),\qquad
 \boxed{\ \Psi+\alpha+u=-\delta e\ }.
$$
最后一个等式从初值归纳。亦有 $(\Psi+2\alpha)/e=2-2\delta-\sum_i c_i/e_i$，求和用历次识别前的边数。两式不需要独立集假设，$\alpha$ 只是形式指数。

若 $\delta\ge0,\alpha\ge0$，则 $\Psi\le-2$。$u\ge2$ 时用方框式，$u\le1$ 时由 $d_x\le e$ 直接得出。去掉指数条件则不成立。初边有四个以上位置时，依次在前四个位置各连续两步识别该位置的全部标号。每步的识别集与每边仅交一次。八步后四个位置的点度均为四，其余点度为一，故 $\Psi=4(e/4)(4-2)-2e=0$。$\square$

---

<a id="english"></a>

# Separated readings of rational functions and exact counts for repeated gluing

For separated nodes and a denominator range ratio $B$ use the hypotheses of §1. Among $d+2$ readings the numerator at the largest reading exceeds the other numerators by a factor greater than $(d+1)(4/\rho)^d$. Interpolation from those $d+1$ other nodes is impossible. Subtracting a degree $D$ rational function from an affine function gives numerator degree at most $D+1$, so the corresponding bound is $D+2$. Already the function $s$ on the displayed pair of nodes rules out the smaller bound at $D=0$.

The group in §2 has the displayed triangular power map. Each pair of slots recovers the step by a unique root of a left quotient. There are $p^6$ rows. The subgroup $b=0$ is abelian.

For each gluing, a vertex of degree one in the identified set creates one new multiple vertex, whereas one of larger degree merges two such vertices. Only the latter adds two to the doubled excess sum. This gives the recurrences of §3 and both identities by induction. When $\alpha,\delta\ge0$, the boxed identity proves $\Psi\le-2$ for $u\ge2$, and $d_x\le e$ gives it for $u\le1$. Without the sign constraint on $\alpha$ glue each of four slots twice in succession. Every gluing set meets each edge just once. The vertices of those slots have degree four after eight steps, and the excess is zero.
