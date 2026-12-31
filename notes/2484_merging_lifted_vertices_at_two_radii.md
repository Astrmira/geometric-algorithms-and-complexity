# 2484　用两层半径合并提升坐标，保住双向分离和关联精度

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2458](2458_rank_dependent_star_multiplicities_at_any_superlinear_critical_power.md) · [2480](2480_simultaneous_cycle_tests_at_all_critical_exponents.md) · [2481](2481_brackets_span_both_polynomial_lifts_at_every_position.md) · [2483](2483_successive_partitions_of_both_lifts_give_a_symmetric_exponent.md) · [有限核验](../experiments/handbook_20261223/brackets_partitions_and_merging_of_flag_potentials.py)

<a id="main"></a>

<a id="s1"></a>

## 1　输入与精度

反设 [2480](2480_simultaneous_cycle_tests_at_all_critical_exponents.md#s1) 式 (2) 在 $m^{a+1-o(1)}$ 面旗上成立。只留这些旗及其端点，记 $\theta=\min(\rho,\sigma)>0$。在每个连通分量上将 $u,v$ 同减一个根顶点的向量。每步的差至多为 $\exp(Wm^{o(1)})$，步数至多 $m^{a+o(1)}$ 乘常数，故全部提升坐标的模也至多为 $\exp(Wm^{o(1)})$。

固定任意小的 $\delta>0$。以下先令 $m\to\infty$，最后才令 $\delta$ 趋零。取整数 $T>4(a+1)/\delta$，在 $[\theta/4,\theta/2]$ 等分出
$$
          t_0<t_1<\cdots<t_T,\qquad R_j=\exp(-Wm^{t_j}).
$$
在每侧提升空间用最大模距离，球内按原标号计数。对任一顶点，至多 $(a+1)/\delta$ 个下标 $j<T$ 会满足
$$
               |B(z,R_j)|>m^\delta |B(z,R_{j+1})| .
$$
这是相邻比相乘所得。对每面旗都有至少一半下标在两端都未超标。择一公共下标留至少一半旗，记大、小半径为 $R,r_0$。

<a id="s2"></a>

## 2　分组与选色

两端小球人数各按二次幂分档，留人数分别在 $[M,2M),[K,2K)$ 的一对档，仍有 $m^{a+1-o(1)}$ 面旗。沿子列记
$$
                     M=m^{\mu+o(1)},\qquad K=m^{\nu+o(1)}.
$$
在参与的提升点中取极大的一组中心，使其闭小球两两不交（以中心距大于 $2r_0$ 选取）。把每个参与点分给距它至多 $2r_0$ 的一个中心。于是有至多 $m^{a-\mu+o(1)}$ 个点组，每组至多 $2m^\delta M$ 人。同行侧也有至多 $m^{a-\nu+o(1)}$ 个行组，每组至多 $2m^\delta K$ 人。

将中心距至多 $R/2$ 的同侧组连边。一个点中心的这些邻居的小球都在它的大球内，各自至少含 $M$ 人且两两不交，故贪心着色只需 $O(m^\delta)$ 色。行侧同理。取保旗最多的一对颜色，剩余组的同侧中心距均大于 $R/2$。

将每对有旗的点组和行组合成一面旗，原旗数作为重数。再按重数的二次幂分档，取原旗总数最多的一档，删掉空组。令该档重数为 $m^{\omega+o(1)}$，合并后点、行、旗数分别为 $m^{A+o(1)},m^{B+o(1)},m^{C+o(1)}$。按照需要取子列固定这些指数。有
$$
 \begin{split}
        a+1-2\delta\le C+\omega\le a+1,\quad
        A\le a-\mu,\qquad B\le a-\nu,\\
        \omega\le \nu+\delta+1-\lambda,\qquad
        \omega\le \mu+\delta+1-\lambda.                            \tag{1}
 \end{split}
$$
最后两项分别用同一原行在一个点组中只能遇 $m^{1-\lambda}$ 个邻点、同一原点在一个行组中的对偶事实。故 $C-\max(A,B)\ge\lambda-3\delta$。

<a id="s3"></a>

## 3　中心继承的图

以组中心为坐标。每次合并把一面对两端均符合条件的原旗移至中心，误差至多
$$
            e^{-Wm^\theta}+r_0\exp(Wm^{o(1)}).
$$
这同时控制两条关联式，对偶式也一样。取 $W'=2Wm^{t_j}$，$\rho'=(t_{j+1}-t_j)/2>0$，上界小于 $e^{-W'm^{\rho'}}$。坐标模至多 $e^{W'}$。

同行两个中心若横距小于 $e^{-W'}$，用 [2481](2481_brackets_span_both_polynomial_lifts_at_every_position.md#s1) 式 (1) 沿行移动，两个提升点距离至多
$$
                2e^{-W'm^{\rho'}}+ e^{-W'}\exp(Wm^{o(1)})<R/2 ,
$$
与选色矛盾。这里导数在**原**坐标界的盒内估计。用对偶曲线也有共点斜率差至少 $e^{-W'}$。因此固定 $\delta<\lambda/4$ 后可直接用 [2483](2483_successive_partitions_of_both_lifts_give_a_symmetric_exponent.md#s1)，得
$$
                         (2D-1)C\le D(A+B).                       \tag{2}
$$
这个过程没有假定提升坐标的全局间距，也不要求组内每面可能的旗都存在。
