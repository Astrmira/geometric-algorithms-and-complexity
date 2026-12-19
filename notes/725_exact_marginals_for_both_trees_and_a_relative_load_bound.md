# 725　两棵树只需给边缘分布，费用按负载和斜率质量的比值计算

2026-12-19 · [English proof](#english) · [极值指派](719_an_arbitrary_path_bound_charging_only_reused_extremal_columns.md#model) · [斜率质量](723_exponential_prices_at_internal_folds_chosen_by_a_linear_objective.md#main) · [移动反端](724_moving_the_opposite_fold_independently_in_two_clipped_trees.md#main)

<a id="main"></a>

## 1　每份质量供应什么

在 724 的每个组 $J$，给上树节点 $X$ 整数范围 $[s_X,t_J-1]$，给下树节点范围 $[s_J+1,t_X]$，另设一个节点表示共同线 $f$，范围 $[s_J+1,t_J-1]$。所有位置都只计实际行坐标。规定
$$
                 u_{\rm child}\le u_{\rm par},\qquad
                 u_J\le f\le v_J,\qquad
                 v_{\rm par}\le v_{\rm child}.                 \tag{1}
$$
每个节点给一个概率分布。对每条 $a\le b$ 只要求
$$
                       \Pr(a\le q)\ge\Pr(b\le q)
                               \quad\text{对所有整数 }q.         \tag{2}
$$

除 $f$ 外，节点在位置 $q$ 的质量可任意分给它在 724 中能用的见证记录 $r$。每份记录给一个固定权 $w_r>0$ 和价格 $F_r$。

* 已选列端用权一和 710 的价格，按原列记，包括有界截短的端。初始截短如有多个候选，可将固定半径内所有选择都列出。
* 内部位置用 723 的正权 $\sigma_D(q)$ 和 $F_D(q)$。可以列常数种该篇允许的测度和起步，权为零的项目不用。

在同一份记录多次作证时，令 $\rho_r$ 为所有分到它的质量之和。对整批记录有
$$
           \mathbb E\sum_r w_r e^{cF_r}=O(N),\qquad
                          N=r^2+mp^3 .                          \tag{3}
$$
这是 710、723 的加法。整组的记录可按该组内确实使用的列列出，不能给每个可用节点另复制一份同权记录。

<a id="theorem"></a>

## 2　没有整性损失

对给定真实资料、分组和所用记录，令
$$
 \Psi=\min\sum_r\rho_r\log^3(2+\rho_r/w_r),                       \tag{4}
$$
最小化取遍上述有限个边缘分布和分配。$x\log^3(2+x)$ 在 $x\ge0$ 凸，故这是线性等式与不等式下的凸最小化。用极值列即有可行解。

**定理 1。** 724 的切割界可取
$$
                    \boxed{O(N+\mathbb E\Psi).}                 \tag{5}
$$
任一可行边缘分布和分配，都由实际同时满足 (1) 的整套选择的概率混合实现。这里的 $\rho_r$ 是期望次数，不要求每次选择都满足同一个次数上界。

**证明。** 每组只取一个 $U$，在 $(0,1)$ 均匀。每个节点取其累积分布首次不小于 $U$ 的位置。(2) 保证 (1) 的每个顺序，且每个位置的边缘概率正确。给定位置后按各记录分得的比例选择一份。反过来任何整套选择的分布都满足 (2)。因此没有额外的相容性条件。

对每个 $r$ 有
$$
 \rho_r F_r^3\le C_c\left(
       \rho_r\log^3(2+\rho_r/w_r)+w_r e^{cF_r}\right).
$$
当 $F_r$ 超过 $2c^{-1}\log(2+\rho_r/w_r)$ 时，用 $\rho_r\le w_r e^{cF_r/2}$ 即可。条件于全部几何，724 的实际最小费用至多整套选择的平均费用。代入 (3) 得 (5)。这里在各记录上先作线性求和，故量化到整数位置后无须再对随机负载取三次对数。$\square$

<a id="common"></a>

## 3　公共斜率区间可以任意细分

每块选一条起步可读的原列 $D_i$，在公共严格内部折线上给所有块同一份概率 $\pi_J$。各树各节点用自己的止块作证。两棵树所有位置取同一条随机分界，于是 (2) 自动成立。下列量的期望若为 $O(N)$，就得到目标阶。

$$
       \sum_J\sum_{i\in J}\sum_{q:\pi_J(q)>0}
              \pi_J(q)\log^3\left(2+\frac{\pi_J(q)}
                                         {\sigma_{D_i}(q)}\right).
                                                                    \tag{6}
$$
分母为零而分子非零时该项为正无穷。每块只作证两次，常数二可吸收。

特别地，若 $\tau_J=\sum_q\min_{i\in J}\sigma_{D_i}(q)>0$，取最小质量按 $\tau_J$ 归一化即可把 (6) 压至
$$
                     \sum_J |J|\log^3(2+1/\tau_J).              \tag{7}
$$
例如同一组的扫描方向一致，行序也同向，各列用同一预定的无原子斜率分布。公共行上仿射支撑相同，所有列在每道公共内线的质量相同。于是 $\tau_J$ 正好是首末公共行的方向斜率之间的概率。该概率有固定正下界时，任意多条极小质量的内部折线都可使用。这里没有对两棵树的极值复用次数作假设，也不要求存在一条质量有固定下界的折线。

另一例是不同方向的 $\sigma_{D_i}(q)$ 在全部公共内部位置都不小于 $\delta/H_J$，$H_J$ 为组内最小高度。673 保证至少 $H_J/4$ 个这样的位置，故仍达到目标。真实输入可能将全部公共折线挤在任意窄的斜率区间，(7) 只是一个充分条件。

<a id="english"></a>

## English proof

In each group of 724 give an upper node $X$ the integer range $[s_X,t_J-1]$, a lower node the range $[s_J+1,t_X]$ and the common fold variable $f$ the range $[s_J+1,t_J-1]$. Impose
$$
        u_{\rm child}\le u_{\rm par},\quad u_J\le f\le v_J,
                    \quad v_{\rm par}\le v_{\rm child}.
$$
Specify a marginal distribution for each variable. For each constraint $a\le b$ impose just $\Pr(a\le q)\ge\Pr(b\le q)$ at all integer $q$. At every tree node split its mass at a position among the witnesses available there. A selected end has weight $w_r=1$ and its price $F_r$ from 710, including bounded trim choices. An interior record has positive weight $\sigma_D(q)$ and price $F_D(q)$ from 723. Include a bounded number of eligible starts or laws if desired. Use a single record across all nodes citing it. By 710 and 723, $\mathbb E\sum_r w_r e^{cF_r}=O(N)$.

**Theorem.** Let $\rho_r$ be the total mass assigned to record $r$ and put
$$
        \Psi=\min\sum_r \rho_r\log^3(2+\rho_r/w_r).
$$
The minimum is a convex program with linear constraints, feasible by the extremal assignments of 719. The expected cutting size is $O(N+\mathbb E\Psi)$ with all guarantees of 724.

For each group draw one uniform number in $(0,1)$. At each variable take the first index where the cumulative probability reaches this number. All inequalities hold simultaneously and all marginals are correct. Choose the local witness conditional on the index according to the prescribed split. Conversely any joint law satisfies the cumulative inequalities. Thus every feasible solution is realized by a mixture of complete integral assignments. The minimum actual cost in 724 is at most the expected cost $\sum_r\rho_r F_r^3$ of this mixture. Apply
$$
 \rho_r F_r^3\le C_c\left(\rho_r\log^3(2+\rho_r/w_r)+w_r e^{cF_r}\right)
$$
by splitting at $2c^{-1}\log(2+\rho_r/w_r)$, then sum and take expectations. Only the expected loads enter the logarithms. $\square$

**A common objective distribution.** Choose a column $D_i$ for each block and use a single common random fold of law $\pi_J$ for all variables in the group. Charge each node to its own stopping block. Each block stops twice, so the following suffices in expectation at scale $O(N)$.
$$
 \sum_J\sum_{i\in J}\sum_{q:\pi_J(q)>0}
       \pi_J(q)\log^3(2+\pi_J(q)/\sigma_{D_i}(q)).
$$
A positive numerator over zero costs infinity. Taking $\pi_J$ proportional to the pointwise minimum of the masses bounds this by $\sum_J |J|\log^3(2+1/\tau_J)$ for $\tau_J=\sum_q\min_i\sigma_{D_i}(q)>0$, summing over common strict internal folds. When all scans are parallel with the same orientation and a common prescribed atomless law, each common row has identical affine support in every column. The minimum masses sum to exactly the probability between the first and last common directional slopes. A positive constant lower bound gives the sharp estimate even if every individual slope interval has tiny mass and the opposite extrema have unbounded reuse. With different directions, mass at least $\delta/H_J$ on all common internal folds also suffices by 673. Arbitrary inputs need not satisfy either condition.
