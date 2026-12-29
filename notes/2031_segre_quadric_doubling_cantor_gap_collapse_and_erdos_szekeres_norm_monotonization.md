# 2031　跳步子行的区间包含、双因子行列式与数字斜率

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [原条件](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) · [单点分离](2029_superlinear_flat_strip_lower_bounds_and_plucker_monotonicity_for_rapid_tables.md#normal) · [有限核验](../experiments/handbook_20261223/five_dimensional_rapid_chains_and_polar_reduction.py) · [English proof](#english)

<a id="main"></a>

## 1　删列保持全部条件

在每行独立选择长度固定且不小于五的子行，保留原向量、权、泛函、水平、全表顺序和容量 $M$。若当前位置原下标为 $j$，则在还有下一项时
$$
    T'\ge T_j,\qquad S'\le S_j,\qquad T'+S'\le T_j+S_j .
$$
故 $[T'-E(1+S'),T'+S'+E]$ 包含在原步区间内。末位没有步区间，新 $S'=0$。水平区间并也只会缩小。其余原条件直接继承。两行不可能共享四个标号，否则同一四列测试给出同一标号处相差至多 $E/50$ 的水平，违反零平移的不交性，所以子行仍然互异。这里允许两行共享二或三个标号。

特别地，长度至少 $(k-1)^2+1$ 时，每行可独立抽出长度 $k$ 的模长单调子行。若无长度 $k$ 的非降或非升子列，记每项结尾两种最长子列的长度，对应的数对两两不同，却只有 $(k-1)^2$ 种，矛盾。对行内任意一个实读数也可这样抽取。

## 2　乘积模型中的精确消去

对列 $(1,\xi,\eta,\xi\eta)^\top$，固定 $a,b$ 后，令 $\delta=\xi-a,\ e=\eta-b$。由行变换，行列式精确等于列 $(1,\delta,e,\delta e)^\top$ 的行列式。沿第二、四行展开，每项按一对位置 $i<j$ 有
$$
          \pm\delta_i\delta_j(e_j-e_i)(e_l-e_k),\quad
                \{k,l\}=[4]\setminus\{i,j\},\quad k<l.
$$
若所有 $|e_j-e_i|$ 都在 $[H,CH]$ 内，且 $|\delta_1|\ge|\delta_2|>0$、其余两项模均小于 $|\delta_2|/(10 C^2)$，则总模在 $|\delta_1\delta_2|H^2/2$ 与 $2C^2|\delta_1\delta_2|H^2$ 间。事实上另五项模之和小于主项下界的一半。没有这种控制时可能有抵消。即使有此估计，应用 1590 的测试仍要计入 $d_a$ 和各列缩放。

## 3　数字斜率只在指定残差公式下计数

取 $H\ge2,\ H^d\le M$，$\omega_1=1,\ 0<\omega_{r+1}\le\omega_r 2^{-3E}/H$。对任意 $z\in\mathbb R$，所有正距离
$$
               \left|z-\sum_{r=1}^d n_r\omega_r\right|,
                  \qquad 0\le n_r<H,\ n_r\in\mathbb Z
$$
中负对数相隔至少 $2E$ 的选择至多 $d+1$ 个。逐位取使当前残差最小的数字。首次偏离该选择时，若最近数字距离 $\le\omega_r$，其余数字的距离在 $\omega_r/2$ 与 $(H+1)\omega_r$ 之间。若最近距离更大，则其余距离的最大最小比至多 $H+1$。余位总长至多 $2^{1-3E}\omega_r$，同一首次偏离位上距离比至多 $8H<2^{2E}$（取 $M\ge4$）。最后只有一个全程最近的选择。此结论需要所测残差确实是这种距离，不能涵盖任意逐点扰动。

---

<a id="english"></a>

# Intervals on subrows, a two-factor determinant and digit slopes

Pass independently to a subrow of the same prescribed length at least five in every row, keeping the original capacity and data. At a retained position with successor, the new step increases, its remaining tail decreases and their sum does not increase. Thus the step interval is contained in the old one. The last position has no step and zero tail. All shifted level intervals shrink. The other conditions are inherited. Two original rows cannot share four labels because the same determinant test would violate disjointness at zero shift. Subrows therefore remain distinct, even though two or three labels can be shared. A sequence of $(k-1)^2+1$ values contains a monotone subsequence of length $k$: otherwise the two lengths of the longest nondecreasing and nonincreasing subsequences ending at each index give distinct pairs in a set of size $(k-1)^2$.

For columns $(1,\xi,\eta,\xi\eta)$ translate by $a,b$ to $(1,\delta,e,\delta e)$ using determinant-one row operations. Expansion by rows two and four gives the six displayed terms. Under the stated separation and dominance conditions the pair $1,2$ has magnitude at least $|\delta_1\delta_2|H^2$, and the other five terms together have magnitude less than half this lower bound. This proves the two-sided estimate. Cancellation and the original normalization weights must be addressed separately in other cases.

For the digit sums in Section 3, greedily choose a nearest digit at each stage, breaking ties consistently. At the first different digit $r$, if the nearest distance is at most $\omega_r$, all other distances are between $\omega_r/2$ and $(H+1)\omega_r$. Otherwise their ratio is at most $H+1$. The tail has length at most $2^{1-3E}\omega_r$. Hence distances with a given first departure have ratio at most $8H<2^{2E}$ for $M\ge4$. There is only one greedy sequence. At most $d+1$ positive distances can have logarithms separated by $2E$. This is a statement for the specified distance formula.
