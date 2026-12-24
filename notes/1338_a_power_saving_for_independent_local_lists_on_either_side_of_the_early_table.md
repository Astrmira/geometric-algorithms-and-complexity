# 1338　每条行各有自己的实参数表，仍只能解释幂次小比例的早期关联

2026-12-24 UTC · 手册第 2 问 · [子集的弓高数](1336_separated_chord_errors_in_every_large_subset_of_early_labels.md#dictionary) · [从少量中心出发](1337_a_single_asymmetric_cut_reads_almost_the_full_exponent_from_a_few_complete_stars.md#sample) · [两次增长](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#growth) · [带回路的先前结论](1321_a_bounded_cycle_arithmetic_obstruction_to_the_planar_weak_net_exponent.md#main) · [English proof](#english)

<a id="main"></a>

## 1　两种方向的独立结论

沿用 1311、1336 的平面弱网反设和早期表，记标号为 $v$，行为 $i$。设
$$
       B=2n/\omega,\qquad \eta=H_- B^{-\log^2(2m)} .
$$
其中 $H_-$ 是中段的最小高度。由 1311 式 (3)，$\tau=o(\eta)$，甚至 $\tau$ 乘 $B$ 的任意固定次幂也如此。只在本篇约定下列两种选择，**每次固定其中一种**。

* 每条行 $i$ 为中心，它在关联 $(v,i)$ 上需要解释的数为 $x_v$。
* 每个点 $v$ 为中心，它在关联 $(v,i)$ 上需要解释的数为 $s_i$。

**定理 1。** 对任意固定 $0<\gamma<1$ 和整数 $r\ge1$，存在 $c>0$，使充分大时有以下结论。给每个中心**各自**至多 $m^c$ 个任意实数，彼此不须相同。若在某个关联上，可以从其所在中心的表中任取至多 $r$ 个数，另取至多 $r$ 个实代数数，使目标数在误差 $\eta$ 内等于这些数的一个有理式值，就称该关联可解释。这里要求：

1. 有理式分子与分母都是整系数多项式，总次数及系数绝对值之和均至多 $r$，实际分母非零。
2. 每个使用的代数数分别是某个次数至多 $m^c$、系数绝对值至多 $\exp(m^{1-\gamma})$ 的非零整系数多项式的根。

各关联可以独立选择全部下标、有理式和根，无需同一数域或共同分母。则可解释的关联总数至多
$$
                                 m^{4-c}.                          \tag{1}
$$
这个上界分别对两个方向成立，尚未允许同一次解释调用关联两端的任意参数。也允许在两种单向方案之间逐关联任选其一，通过相加只损失常数二。

<a id="proof"></a>

## 2　只收取被抽到的中心的全部参数

**证明。** 反设不存在这样的 $c$。对每个 $j$ 取 $c=1/j$，再选任意大且严格递增的反例，固定失败方向。于是每中心只有 $m^{o(1)}$ 个参数，各根次数至多 $m^{o(1)}$，却有 $m^{4-o(1)}$ 个可解释的标记关联。

先固定 $\lambda=\gamma/4$。用 1337，对任意固定 $0<\alpha<1$ 只抽 $m^{\alpha+o(1)}$ 个中心，获得至少 $m^{3-\lambda}$ 个早期点。抽样和各次求交或连线的选择按真实表进行。把所有出发时所需的标记参数用上述有理式的值替换，所选中心自身两个坐标仍用原值。$|Y_v|,|b_i|=O(n)$，可令 $\omega$ 预先缩小固定倍数使 $B$ 控制全部坐标。由 1337 式 (1)，所有这些点的两坐标误差至多
$$
               B^{C_\lambda}(\eta+\tau)\le H_- B^{-10}=\rho .
$$
该篇对初始误差的要求由 $H_+ B^C\le2^{-m^{1-o(1)}}$ 对每个固定 $C$ 成立而得到。允许有理式本身的分母极小，因为误差界直接给在其求值结果上。此后的几何计算在有间距的实际输入附近进行。

把抽到的所有中心的两坐标和局部表合成一张公共表，长度至多
$$
                             M=m^{\alpha+o(1)} .
$$
每个输出分量展开后的标记关联数和运算次数仅依赖 $\lambda$，每个标记的代入式复杂度仅依赖 $r$。因此用乘法清分母，有一个仅依赖 $\lambda,r$ 的固定整数 $r'$，使恢复的每个坐标都是 1336 推论 2 的 $r'$ 阶表示。这里一切几何读法都是有理运算。选哪两项作输入的标号本身无需编进实参数表。**$r'$ 与 $\alpha$ 无关。**

用 1336 式 (3)，取 $d=m^{o(1)}$，$\log H=m^{1-\gamma}$，得到
$$
                 m^{1-\lambda-o(1)}
                        \le m^{6r'\alpha+1-\gamma+o(1)} .
$$
在运行抽样前即可取 $\alpha<(\gamma-\lambda)/(12r')$。这样两边矛盾。逐列反证给出单个固定 $c>0$，两个方向取较小值。$\square$

<a id="stronger"></a>

## 3　多个关联共用自由参数的代价

可把同一中心的邻居随意分组，每组独立选择少量实参数，参数也可以来自表外。只要所有组用到的实数个数之和不超过局部预算，就落在定理范围内。每次计算实际调用的个数仍须有固定界。例如每条行用多个独立的一维射影标架，不必将其拼接为平面的共同标架。

若某一列中有 $m^{4-o(1)}$ 个标记关联可以同时这样解释，直接取 $c$ 比统一的正幂余量小就违反定理。因此在原问题中，只需在任一方向找出如此多的可解释关联便能排除没有固定幂次改进的反设。这将给出一般平面弱网的固定幂次改进，仍不会单独确定其紧阶。

<a id="english"></a>

## English proof

Use the early table of 1311, $B=2n/\omega$ and $\eta=H_- B^{-\log^2(2m)}$. Choose rows as centers and explain incident abscissae, or choose points as centers and explain incident slopes. Fix $0<\gamma<1$ and an integer $r\ge1$. For some $c>0$ each center may have a separate list of up to $m^c$ arbitrary real parameters. Call a flag explained when its target scalar is within $\eta$ of a quotient of integer polynomials of degree and coefficient one-norm at most $r$ in at most $r$ local parameters and at most $r$ real algebraic numbers. Each algebraic number separately satisfies a nonzero integer polynomial of degree at most $m^c$ and coefficient bound $\exp(m^{1-\gamma})$. All choices may vary with the flag, with nonzero denominators required. At most $m^{4-c}$ flags are explained. The bound holds separately in either orientation.

Failure for $c=1/j$, with arbitrarily large scales for each $j$, gives $m^{4-o(1)}$ marked flags, local list lengths and individual degrees at most $m^{o(1)}$. Fix $\lambda=\gamma/4$ and apply 1337. For any fixed $\alpha>0$ sufficiently small, use at most $m^{\alpha+o(1)}$ centers to recover at least $m^{3-\lambda}$ points. Replace each marked entry used by its expression and retain the exact coordinates of the sampled centers. By (1) of 1337 and (3) of 1311 the resulting error is at most $B^{C_\lambda}(\eta+\tau)\le\rho$. The approximation is given on the scalar value, so arbitrarily small denominators in its input expression cause no problem.

Combine the coordinates and local parameters of just these centers into a common list of length $M\le m^{\alpha+o(1)}$. Expanding one output and clearing denominators gives the representation of 1336 with complexity $r'$ depending only on $r,\lambda$, independent of $\alpha$. By (3) of 1336 we have $m^{1-\lambda-o(1)}\le m^{6r'\alpha+1-\gamma+o(1)}$. Choose $\alpha<(\gamma-\lambda)/(12r')$ to contradict this. The smaller of the two exponents works for both choices of centers. The proof does not allow a single read to use arbitrary parameters from both endpoints. $\square$
