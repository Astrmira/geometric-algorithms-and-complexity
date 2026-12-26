# 1717　四次交替后用抽样控制射影小球质量

2026-12-26 UTC · 手册第 2 问 · [割线关联界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) · [近似割线判据](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) · [原子分割](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#atoms) · [核验](../experiments/handbook_20261223/projective_mass_iteration.py) · [English proof](#english)

<a id="main"></a>

## 1　结论

在两侧有限标号上的联合概率 $\lambda$ 有边缘 $\mu,\nu$。每个标号带一个实射影平面坐标，允许重合。单位代表分别记为 $P,L$，支撑上 $|P^\top L|\le\tau$。用夹角正弦距离 $d$，即秩一正交投影之差的算子范数。令 $M(t)$ 为两侧任意半径 $t$ 闭球的最大边缘质量。设对任意两侧集合都有
$$
         \lambda(A,B)\le K(\mu(A)\nu(B))^p+e,\qquad
                    p=333333/500000,\quad K\ge1,\quad 0\le e\le1.   \tag{1}
$$

**定理 1。** 有只依赖 $K$ 的 $x_*>0$。若某个固定 $0<r_0<1$ 满足 $M(r_0)\le x_*$，则有只依赖 $K,r_0$ 的 $c>0$，使
$$
        M(r)\le\max\{e^{1/3},\exp(-c(\log(1/r))^{1/4})\}
                             \qquad(\tau\le r\le r_0,\ r>0).       \tag{2}
$$
这里 $e$ 是加法误差，$\log$ 为自然对数。特别地，加法误差有固定幂节省时，只需对数四次方位精度就能使两侧小球质量都有固定幂节省。

## 2　两个粗尺度

置
$$
 \rho=(1-p)/p,\quad \sigma=1-\rho,\quad \beta_i=1+i/10000,\quad
 u=5003/10000,\quad v=7817/10000,\quad a=u^4,\quad b=v^4.
$$
后面只用下列严格不等式：
$$
 \begin{gathered}
 4a+2b<1,\quad u>\rho\beta_4,\quad
 \sigma\beta_{i+1}>\rho\beta_i\ (0\le i<4),\\
            (2v-\rho^4)/3>\rho\beta_4,\qquad v-\rho^4>\rho\beta_4.
 \end{gathered}                                                     \tag{3}
$$
以下证明对充分小的 $r$ 和 $0<x=M(r)\le x_*$，$\tau\le r$ 时，不能同时有
$$
                  e\le x^3,\quad M(r^a)\le x^u,\quad M(r^b)\le x^v.  \tag{4}
$$
取 $D=r^a$，$R=r^b$，$t_0=2r$，$t_{i+1}=100t_i/D$。由 (3)，$t_4=o(R^2)$ 且 $R<D$。首侧取达到 $M(r)$ 的一侧。$A_i$ 在首侧和另一侧交替，收集自身半径 $t_i$ 球质量至少 $x^{\beta_i}$ 的标号。记其质量为 $z_i$。有 $z_0\ge x$，因为最重球的全部标号合格。

## 3　沿一束线估计轻组

在第 $i<4$ 步以点侧为例。取中心 $P_0$ 和半径 $2t_i$ 的球 $A$，设 $w=\mu(A)\ge x^{\beta_i}$。全部邻线落在
$$
                      B=\{L:|P_0^\top L|\le4t_i\} .
$$
令 $P_0$ 为第三坐标轴，按 $L$ 在前两维投影的方向模 $\pi$ 将 $B$ 等分为角长介于 $t_i/D$ 与 $2t_i/D$ 的扇区。每个扇区射影直径至多 $t_{i+1}$。对 $d(P,P_0)>D$，$P$ 在前两维上的投影长度大于 $D$。若 $L\in B$ 与 $P$ 相邻，则两投影方向离垂直至多 $O(t_i/D)$，故任何这样的 $P$ 只可能接触绝对常数个扇区。

令 $h=x^{\beta_{i+1}}$。将质量小于 $h$ 的扇区任意合并至每组质量在 $[h,2h)$ 中，最后至多一组更小。记这些组为 $B_j$，总质量 $y$。取球 $B(P_0,D)$ 外接触第 $j$ 组的点为 $C_j$，则 $\sum\mu(C_j)=O(1)$。由 (1) 和 Hölder 不等式，
$$
 \begin{aligned}
 y&\le x^u+K\sum_j \mu(C_j)^p\nu(B_j)^p+2e/h\\
  &\le x^u+C_K y^{1-p}h^{2p-1}+2e/h,\\
 y&\le 2x^u+C'_K h^\sigma+4e/h=o(x^{\rho\beta_i}).
 \end{aligned}                                                     \tag{5}
$$
最后一行用 (3)、(4)，小量对 $w$ 一致。合并保证加法误差的累计次数与 $1/r$ 无关。其余扇区的全部线均在 $A_{i+1}$。再对 $A$ 与轻组并集用一次 (1)，得
$$
                 \lambda(A,A_{i+1}^{\,c})\le K(wy)^p+e=o(w).       \tag{6}
$$
交换两侧证明完全相同。

## 4　使人群扩大四次

从 $A_i$ 中取极大的 $t_i$ 分离中心集，以半径 $2t_i$ 球覆盖 $A_i$，并集记为 $U$。每球有第 3 节所需质量，重叠有绝对常数界，可直接用投影矩阵在固定维数空间中的装球界。对 (6) 求和，右端为 $o(\operatorname{mass}(U))$。因此 (1) 给
$$
       z_{i+1}\ge c_K\operatorname{mass}(U)^\rho
                       \ge c_K z_i^\rho,\qquad z_4\ge c'_K x^{\rho^4}.
                                                                    \tag{7}
$$
这里以覆盖并集作试验集合，避免要求每个覆盖球内的合格中心占固定比例。

交换命名使 $A_4$ 在点侧。对每个 $P\in A_4$，其半径 $t_4$ 球的全部邻线与 $P$ 的绝对内积至多 $4t_4$。用 (1) 于这个球及其邻线，得
$$
  (\mu\times\nu)\{P\in A_4,\ |P^\top L|\le4t_4\}
                            \ge c_K z_4 x^{\rho\beta_4}.             \tag{8}
$$
左侧是独立乘积测度。

## 5　按边缘质量抽样

置 $X=x^v$。两侧独立，各标号以自身质量除以 $2X$ 为概率独立入选，点侧只选 $A_4$。删除所有与另一个同侧入选标号距离至多 $R$ 的标号。由 (4)，每个标号在入选后存活的条件概率至少一半。两侧存活数 $N,J$ 仍然独立，期望至多 $z_4/(2X),1/(2X)$。由 (8)，存活标号间绝对内积至多 $4t_4$ 的对数期望至少 $c_K z_4 x^{\rho\beta_4}/(16X^2)$。

每次抽样的这类对数至多 $C((NJ)^{2/3}+N+J)$。事实上，用有限多个正交标架覆盖所有接近正交的单位向量对，每片上的点第三分量和线第二分量模均有绝对正下界。这样的标架先对正交对用紧性取出。进入仿射图后各坐标及斜率、截距均有界，残差 $O(t_4)$。同一行上的点有射影间距大于 $R$，故横距至少 $cR$，因为纵距至多常数倍横距加 $O(t_4)$。同一束的斜率差同理。由 $t_4=o(R^2)$，[1305 第 2 节](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) 及 [1303](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) 给出所称估计。

用独立性与凹性取期望，得到
$$
      x^{\rho\beta_4}\le C_K\big((X^2/z_4)^{1/3}+X+X/z_4\big)
                         =o(x^{\rho\beta_4})
$$
其中最后一步用 (7) 与 (3)。取 $x_*$ 足够小即得矛盾。

## 6　迭代

可先缩小 $r_0$。在 $r\le r_0^{1/a}$ 时，(4) 不可能同时成立，故
$$
         M(r)\le\max\{e^{1/3}, M(r^a)^{1/u}, M(r^b)^{1/v}\}.
$$
在 $r_0^{1/a}<r\le r_0$ 用 $M(r)\le x_*$ 开始归纳。因 $a^{1/4}=u$、$b^{1/4}=v$，每一步保持 (2)，误差项只会减小。若缩小过 $r_0$，再减小 $c$ 覆盖原有区间。$\square$

<a id="english"></a>

# Four changes of side and a fourth-root bound on projective ball mass

Let a probability $\lambda$ on pairs of finite labels have marginals $\mu,\nu$. Place each side in the real projective plane, allowing repetitions. Write $P,L$ for unit representatives and suppose $|P^\top L|\le\tau$ on the support. In the sine metric, the operator norm distance between rank-one projections, write $M(r)$ for the largest marginal mass of a closed ball of radius $r$ on either side. Assume that for all rectangles
$$
       \lambda(A,B)\le K(\mu(A)\nu(B))^p+e,\qquad
       p=333333/500000,\quad K\ge1,\quad 0\le e\le1.                 \tag{1}
$$

**Theorem.** There exists $x_*(K)>0$ such that if $M(r_0)\le x_*$ for $0<r_0<1$, then for some $c=c(K,r_0)>0$,
$$
      M(r)\le\max\{e^{1/3},\exp(-c(\log(1/r))^{1/4})\}
                         \quad (0<r\le r_0,\ r\ge\tau).             \tag{2}
$$
The first term uses the additive error in (1).

**Proof.** Put $\rho=(1-p)/p$, $\sigma=1-\rho$, $\beta_i=1+i/10000$, $u=0.5003$, $v=0.7817$, $a=u^4$, $b=v^4$. Direct rational arithmetic gives
$$
 \begin{gathered}
  4a+2b<1,\quad u>\rho\beta_4,\quad
  \sigma\beta_{i+1}>\rho\beta_i\quad(0\le i<4),\\
               \min((2v-\rho^4)/3,v-\rho^4)>\rho\beta_4.           \tag{3}
 \end{gathered}
$$
Take $r\ge\tau$ sufficiently small and $x=M(r)\le x_*$. Suppose simultaneously that
$$
                    e\le x^3,\quad M(D)\le x^u,\quad M(R)\le x^v,
                 \qquad D=r^a,\quad R=r^b .                       \tag{4}
$$
Set $t_0=2r$, $t_{i+1}=100t_i/D$, so $t_4=o(R^2)$. Starting on the side attaining $M(r)$, let $A_i$ alternate between sides and consist of the labels whose own $t_i$-ball has mass at least $x^{\beta_i}$. Write $z_i$ for its mass. All labels in a maximizing ball qualify for $A_0$, so $z_0\ge x$.

At step $i<4$, call the current side points. For a ball $A$ centered at $P_0$ of radius $2t_i$ and mass $w\ge x^{\beta_i}$, every neighbor belongs to $B=\{L:|P_0^\top L|\le4t_i\}$. Project $L$ onto the perpendicular plane of $P_0$ and partition $B$ by angles modulo $\pi$ into equal sectors of angular length between $t_i/D$ and $2t_i/D$. Their projective diameters are at most $t_{i+1}$. A point outside the $D$-ball around $P_0$ projects to length greater than $D$. For each of its neighbors in $B$ the projected directions are perpendicular up to $O(t_i/D)$, so it meets only $O(1)$ sectors.

Put $h=x^{\beta_{i+1}}$. Merge sectors of mass less than $h$ into groups $B_j$ of mass in $[h,2h)$ with at most one smaller group. Write $y$ for their total mass and $C_j$ for the points outside the $D$-ball meeting group $j$. Then $\sum_j\mu(C_j)=O(1)$. Accounting for the points inside the ball just once and applying (1) and Hölder gives
$$
 y\le x^u+ K\sum_j\mu(C_j)^p\nu(B_j)^p+2e/h
   \le x^u+C_K y^{1-p}h^{2p-1}+2e/h.
$$
Thus $y\le2x^u+C'_K h^\sigma+4e/h=o(x^{\rho\beta_i})$ by (3) and (4), uniformly as $x$ decreases. Every remaining sector lies in $A_{i+1}$. Another use of (1) gives $\lambda(A,A_{i+1}^c)\le K(wy)^p+e=o(w)$. This applies in both orientations.

Cover $A_i$ by $2t_i$-balls around a maximal $t_i$-separated subset of it. The overlap is bounded by fixed-dimensional packing of projection matrices. For the union $U$ the last exceptional mass is $o(\operatorname{mass}(U))$ by summation. Applying (1) to $U$ and $A_{i+1}$ gives $z_{i+1}\ge c_K z_i^\rho$, whence $z_4\ge c'_K x^{\rho^4}$. For each $P\in A_4$, (1) on its $t_4$-ball and all neighbors gives
$$
       (\mu\times\nu)\{P\in A_4,\ |P^\top L|\le4t_4\}
                         \ge c_K z_4 x^{\rho\beta_4}.               \tag{5}
$$
This is a statement about independent labels.

Let $X=x^v$. Independently sample each label with probability its mass divided by $2X$, using only $A_4$ on the point side. Delete all labels with another sampled label on the same side within $R$. Each conditional survival probability is at least $1/2$ by (4). The surviving counts $N,J$ are independent with expectations at most $z_4/(2X),1/(2X)$. The expected number of pairs in (5) is at least $c_K z_4 x^{\rho\beta_4}/(16X^2)$.

In each sample this number is at most $C((NJ)^{2/3}+N+J)$. Indeed, by compactness cover the near-orthogonal pairs using finitely many orthogonal frames in which the point's third component and the line's second component are bounded away from zero in modulus. In each affine patch all parameters are bounded and the residual is $O(t_4)$. Two points on one row have projective distance greater than $R$ and their ordinate difference is at most a constant times their abscissa difference plus $O(t_4)$. This forces an abscissa gap at least $cR$. The same argument gives the slope gap in a pencil. Since $t_4=o(R^2)$, use the [secant criterion](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) and the [incidence bound](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main).

Taking expectations by independence and concavity now gives
$$
        x^{\rho\beta_4}\le C_K((X^2/z_4)^{1/3}+X+X/z_4)
                         =o(x^{\rho\beta_4})
$$
by (3). For sufficiently small $x_*$ this excludes (4). Shrinking $r_0$ if necessary gives
$$
         M(r)\le\max\{e^{1/3},M(r^a)^{1/u},M(r^b)^{1/v}\}
                             \qquad(\tau\le r\le r_0^{1/a}).
$$
Start on $r_0^{1/a}<r\le r_0$ with $M(r)\le x_*$. Each step preserves (2) because $a^{1/4}=u$, $b^{1/4}=v$. Decrease $c$ to cover the original interval if needed. $\square$
