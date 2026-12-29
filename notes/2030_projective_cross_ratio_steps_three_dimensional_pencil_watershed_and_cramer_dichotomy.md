# 2030　从射影交比读步长和最大系数的余子式选择

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [秩四表](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) · [因子比较](2029_superlinear_flat_strip_lower_bounds_and_plucker_monotonicity_for_rapid_tables.md#main) · [对数倍率](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md#count) · [有限核验](../experiments/handbook_20261223/five_dimensional_rapid_chains_and_polar_reduction.py) · [English proof](#english)

<a id="main"></a>

用 $[a,b,c,d]$ 表示同一行第 $a,b,c,d$ 个原向量的行列式。下面两种表达式不依赖任何列向量的正缩放。

**命题。** 在各自所列范围中，步长 $T_r=\ell_{r+1}-\ell_r$ 与 $-\log_2|Q_r|$ 相差至多 $E/25$。下表给出两种枢轴各自使用的比值。
$$
\begin{array}{c|c|c}
 j_* & r & Q_r\\\hline
 2 &3\le r\le q-3&
 \dfrac{[1,2,r,q][1,r+1,q-1,q]}{[1,2,q-1,q][1,r,r+1,q]}\\[6pt]
 3 &4\le r\le q-2&
 \dfrac{[1,2,3,r][1,2,r+1,q]}{[1,2,3,q][1,2,r,r+1]} .
\end{array}
$$
**证明。** 在两组表达式中，分子、分母的各标号重数相同，归一化因子也分别逐位置约尽。代入 [1590 式 (2)](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) 后分别约去 $\ell_2$ 或 $\ell_3$，余下 $2^{\ell_r-\ell_{r+1}\pm E/25}$。$\square$

取任意非空标号集 $W$，只看上式所用标号均在 $W$ 的读数。在这些步长中，按 $\lfloor\log_2 T_r\rfloor$ 分档至多有 $O(|W|)$ 档。事实上每个 $Q_r$ 是 $4|W|$ 个实数上的两个八次整式之商，系数绝对值和各至多 $24^2$。用 [1483 第 3 节](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md#count) 于倒数的正对数，在隔一档取代表时用到的倍增长度为 $O(|W|)$。读数误差相对于 $T_r\ge100E$ 不超过 $1/2500$，每个读数档至多产生相邻常数个真档。这里统计步长的**倍率档**，并未得到等宽水平格的相同界。

<a id="cofactor"></a>

## 余子式的二择

固定四列的可逆矩阵 $V$，取 $a$ 使 $|g_a|=\|g\|_\infty$，$M_u$ 为把第 $u$ 列换成 $e_a$ 的行列式。以 $x_u$ 表示这里的第 $u$ 个标号。由 Cramer 法则
$$
        g_a=\sum_{u=1}^4 g(v_{x_u}) M_u/\det V.
$$
若最大项模 $B$ 不超过 $2|g_a|$，则它也至少为 $|g_a|/4$，某个 $u$ 满足
$$
  |\ell(x_u)+\log_2|g_a|-\log_2|M_u/\det V||\le E/100+2.
$$
否则其余项模之和大于 $B/2$，次大项至少为 $B/6$。对这两项 $u<w$ 有
$$
  |\ell(x_w)-\ell(x_u)-\log_2|M_w/M_u||\le E/50+\log_2 6.
$$
以上只用非零子式。原条件的最大系数平移不能来自任意改选的坐标系，因此这里始终在原坐标下取 $a$。另由 [1590 第 1 节](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) 的直接删除，保留这些平移后强相消 (5) 只损失至多 $4M$ 行。

---

<a id="english"></a>

# Step readings by projective ratios and cofactor tests for a largest coefficient

Write $[a,b,c,d]$ for the determinant of the four original columns in the indicated row positions. In either ratio above, the numerator and denominator use each label equally often, so column scalings cancel. The normalization factors of [1590, (2)](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english) cancel in their respective slots. The shared pivot level $\ell_2$ or $\ell_3$ cancels as well. The ratio in modulus is $2^{\ell_r-\ell_{r+1}\pm E/25}$.

Restrict all labels in a test to $W$. Each ratio is a quotient of integral polynomials in $4|W|$ variables of degree eight and coefficient sum at most $24^2$ in absolute norm. Apply [1483, Section 3](1483_logarithmic_scales_of_polynomial_quotients_in_shared_real_parameters.md#count) to positive logarithms of the reciprocals. Taking one representative from alternating dyadic bins gives a doubling sequence of length $O(|W|)$. The relative error is at most $1/2500$ since $T_r\ge100E$. This proves a linear bound for the number of dyadic step bins. It does not establish that bound for equal-width level bins.

For a four-column matrix $V$, choose a largest coefficient $g_a$ in the original coordinates. Cramer's rule gives the displayed identity by expanding $e_a$ in this basis. If the largest term in modulus is at most $2|g_a|$, it is between $|g_a|/4$ and $2|g_a|$, proving the first bound using the level errors. Otherwise the second largest has modulus at least a sixth of the largest, giving the second bound after division. Only nonzero cofactors enter the logarithms. With the original shifts retained, deleting at most $4M$ rows enforces strong cancellation by [1590, Section 1](1590_a_subquadratic_packing_criterion_for_the_rapid_case_in_dimension_five.md#english).
