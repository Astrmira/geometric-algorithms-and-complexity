# 1298　沿一条正常方向取限制，例外集仍维持维数时必须再付一组坐标

2026-12-24 UTC · 手册第 2 问 · [例外线性因子](1297_exceptional_linear_factors_in_an_arbitrary_linear_system_of_forms.md#main) · [跨尺度求和](1295_packing_moving_semialgebraic_graphs_by_excluding_a_smaller_scale_projected_ball.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一次限制的维数代价

沿用 1297 的 $V\subseteq\mathcal P_h(U)$，$h\ge1$，$t\ge1$。$V_\ell$ 指可被 $\ell$ 整除的子空间，$E_t(V)$ 是有非零成员可被 $\ell^2$ 整除或 $\dim V_\ell\ge t+1$ 的射影方向。

**定理 1。** 若 $\dim E_t(V)\ge t$ 且存在 $[\ell_0]\notin E_t(V)$ 满足 $\dim V_{\ell_0}=t$，则
$$
                          \dim V\ge d_{t+1}.                      \tag{1}
$$
因此 $\dim V\le d_{t+1}-1$ 时，一旦例外集达到 $t$ 维，每一条例外集之外的方向都满足 $\dim V_{\ell_0}\le t-1$。

**证明。** 取 $W$ 使 $V_{\ell_0}=\ell_0 W$，$\dim W=t$。令 $V'$ 为将 $V$ 中的多项式限制到 $\ell_0=0$ 后所得的空间，即在 $U'=U/\mathbb R\ell_0$ 上取像。则
$$
                      \dim V'=\dim V-t .                          \tag{2}
$$
排除能整除某个非零 $W$ 成员的线性形式 $[\ell]$。它们的维数至多 $t-1$。事实上，对每个 $[F]\in\mathbb P(W)$，多项式分解唯一性给出至多 $h-1$ 个不同的实射影线性因子。这个关联集是半代数的，投影到 $\mathbb P(W)$ 的每个纤维有限，故维数至多 $t-1$。$h=1$ 时直接为空集。

在 $E_t(V)$ 剩下的方向上，限制映射在 $V_\ell$ 内单射。若非零 $F\in V_\ell$ 同时可被 $\ell_0$ 整除，则 $F=\ell_0 H$，$H\in W$，两条方向不同，故 $\ell$ 必整除 $H$，与剔除条件矛盾。因此无论是哪一种例外，限制后仍为例外，投影方向 $[\bar\ell]$ 属于 $E_t(V')$。特别是原本可被 $\ell^2$ 整除的式不会被限制成零式。

从 $[\ell_0]$ 作射影投影在 $E_t(V)$ 上的纤维有限。每个纤维坐落在一条过 $[\ell_0]$ 的射影直线上，而 $E_t(V)$ 为代数集且不含 $[\ell_0]$。因此 $\dim E_t(V')\ge t$。用 [1297 定理 1](1297_exceptional_linear_factors_in_an_arbitrary_linear_system_of_forms.md#main) 得 $\dim V'\ge\binom{t+2}2$。代入 (2) 得
$$
                         \dim V\ge t+\binom{t+2}2=d_{t+1}.
$$
有限纤维和删低维集的两处维数计算也可直接用[半代数胞腔分解](https://www.fields.utoronto.ca/programs/scientific/08-09/o-minimal/geometry/Starchenko2.pdf)。$\square$

<a id="threshold"></a>

## 2　跨尺度引理的量词

高次形式取极限时，实零点集可能缩小。下面直接使用 [1295](1295_packing_moving_semialgebraic_graphs_by_excluding_a_smaller_scale_projected_ball.md#main) 的证明而不假设极限保持维数。

**引理 2。** 在 1295 中，若存在一列参数 $\theta_i$ 使
$$
              \sum_{L=1,1/2,\ldots} L^t N_L(A_{\theta_i}(L))
                                       \longrightarrow\infty ,
$$
则可**只沿这列参数的子列**取得 1295 式 (3) 的序列。若有无穷和为无穷，亦允许用趋于无穷的有限截断和。

**证明。** 1295 的小尺度边缘代价、低维代价、分片数和粗尺度代价都一致有界。故经过子列，某个固定坐标图族有 $\sum_L |D_{\theta_i,L}^-|\to\infty$。在固定盒上积分，必有 $x_i$ 属于趋于无穷多档内部底域。对固定的 $\theta_i,x_i$，尺度集合分支数一致有界，故可在一个区间内取任意多档。其余步骤即 1295 第 3、4 节，所有常数只依赖同一半代数族与覆盖常数。整个过程不需要改变 $\theta_i$。$\square$

**用法。** 若 $A_{\theta,b}$ 还含一个阈值 $b>0$，并且把 $b$ 当作参数后仍是同一半代数族，则要证明存在某个固定 $b>0$ 使求和对 $\theta$ 一致有界，可以反设每个 $b_i=1/i$ 的上确界都无穷。选取使和大于 $i$ 的 $\theta_i$，由引理 2 得到一列真正缩放后的投影球，且沿子列仍有 $b_i\to0$。在这个极限里才使用定理 1。

<a id="english"></a>

## English proof

Use 1297. Suppose $\dim E_t(V)\ge t$ and $[\ell_0]\notin E_t(V)$ with $\dim V_{\ell_0}=t$. Then $\dim V\ge d_{t+1}$. Indeed, write $V_{\ell_0}=\ell_0 W$ and restrict $V$ to $\ell_0=0$, obtaining $V'$ of dimension $\dim V-t$. The directions dividing some nonzero member of $W$ have dimension at most $t-1$, since the corresponding incidence set over $\mathbb P(W)$ has finite fibers by unique factorization. Remove these directions from $E_t(V)$.

For any remaining $[\ell]$ restriction is injective on $V_\ell$. Otherwise a nonzero $\ell_0 H$ with $H\in W$ is divisible by $\ell$, forcing $\ell$ to divide $H$. Thus both types of exceptions persist in the restricted system, including the nonzero member divisible by a square when present. Projecting from $[\ell_0]$ has finite fibers on $E_t(V)$ because this algebraic set omits the center and every fiber lies on a projective line through it. The projected exceptional set still has dimension at least $t$. By 1297, $\dim V'\ge\binom{t+2}2$, proving (1).

We will also use the sequential form of 1295. If the dyadic sums there diverge along parameters $\theta_i$, the two-scale sequence showing a projected ball can be chosen on a subsequence of these very parameters. Indeed, all discarded parts cost uniformly bounded amounts. One fixed graph family therefore has unbounded sums of interior base volumes along a subsequence. Integrating on a fixed box gives base points belonging to unboundedly many scales, and the uniformly bounded number of scale intervals gives a long single interval. Sections 3 and 4 of 1295 apply without changing the parameters. A further threshold $b$ may be included among the semialgebraic parameters. If there were no fixed positive $b$ giving uniform summability, taking $b_i=1/i$ and sums greater than $i$ would retain $b_i\to0$ in the projected-ball conclusion.
