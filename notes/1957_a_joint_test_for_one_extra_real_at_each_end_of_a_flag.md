# 1957　点与行各附一个实数，两个端点分别避开短方程就可以合起来检验

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [近似逆](1956_stable_inverse_branches_from_two_approximate_readings.md#root) · [端点读数](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md#main) · [七步路](1958_five_free_coordinates_of_a_seven_step_walk_with_fixed_ends.md#main) · [有限核验](../experiments/handbook_20261223/inverse_branches_seven_steps_and_polygon_coordinates.py) · [English proof](#english)

<a id="main"></a>

## 1　两个三元组给一个五元组

假设一般平面弱网主幂为 $3/2$，取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 的固定早图。每个点附一个有界实数 $u_p$，每条行附一个有界实数 $v_i$。保留任意 $m^{4-o(1)}$ 面旗，以下都以这些旗为记录，允许同一端点在多面旗上重复。按 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md#main) 的序列约定取 $h=4$。

**定理。** 若两组
$$
                      (x_p,y_p,u_p),\qquad(s_i,b_i,v_i)             \tag{1}
$$
各自避开短方程，则
$$
                         (x_p,s_i,b_i,u_p,v_i)                     \tag{2}
$$
也避开短方程。反过来也成立。

没有假定两个附加实数独立，也不要求为每个端点选同一套读法。假设 (1) 约束的是所有固定个新增公共参数下、逐记录换式的检验。

<a id="pencil"></a>

## 2　先给一端增加邻居坐标

**证明。** 记 $Z=(x_p,s_i,b_i)$。先证 $(Z,u_p)$ 避开短方程。把 $b_i$ 换成 $y_p-s_i x_p$，在非零整式中作这一可逆代换，正逆方向的系数放大至多 $\exp(D^{O(1)})$。真值扰动为归一化后 $O(\tau)\exp(D^{O(1)})$，故只需降低一次合格门槛。

若有完整主幂的违例，按 $s_i$ 展开。所有系数代入 $(x_p,y_p,u_p)$ 后都小于 $e^{-S}$ 倍原系数范数的旗，由 (1) 检验含最大系数的那一项即可排除，这里 $R\gg_*S$ 合格，$R$ 是代换后门槛。其余旗给关于 $s_i$ 的非零一元式，归一化残差至多 $e^{-R+S}$。把 $(x_p,y_p,u_p)$ 及原公共参数放在点 $p$ 的私表，违反 [1901 第 3 项](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main)，元数取一。短预算放宽后仍有足够的精度，因为任何合格门槛都超过所需的 $MD^c$，$c$ 固定。对 $(Z,v_i)$ 直接按 $x_p$ 展开，以行为中心即可。

<a id="joint"></a>

## 3　联合关系会迫使标记可读

若 (2) 失败，取子列及仍有 $m^{4-o(1)}$ 面旗的成功族。刚证明的两种投影排除在这个子族上仍成立。按 [1956 推论](1956_stable_inverse_branches_from_two_approximate_readings.md#root)，从实际几何三坐标和一端标记可用局部稳定、互逆的短公式读出另一端，误差可忽略，允许逐旗改变公式。由 [1954](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md#main) 仍可保留完整主幂，给定固定个新增公共实参数，每个点的标记成为其自身坐标的一份短读数，设
$$
                          |u_p-h_p(x_p,y_p)|\le e^{-T}
$$
且 $T$ 合格。把右端也作为公共实数。由第一个三元组避开短方程和 [1956 引理 1](1956_stable_inverse_branches_from_two_approximate_readings.md#main)，取合格 $T\gg_*T'$，此不等式在三元组半径 $e^{-T'}$ 球上保持真值，只有固定幂的例外。只改变最后的坐标使其增加 $e^{-T'}/2$，即得矛盾。函数 $h_p$ 的选择已固定，无须控制它的系数大小或它对输入误差的敏感性。

反向由忽略变量及第 2 节的可逆代换立即得到。$\square$

这里两个附加量各为一维。一个多项式关系足以从另一端读出一个实数。若每端均为向量，一个方程不足以直接作同样推断。

---

<a id="english"></a>

# One extra real at each end of a flag, from separate tests to a joint test

Assume exponent $3/2$ for general planar weak nets and use the fixed early graph of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english). Assign bounded real marks $u_p,v_i$ to points and rows. Use any $m^{4-o(1)}$ flags as records, counting repeated endpoints on different flags. Take $h=4$ in the sequence convention of [1956](1956_stable_inverse_branches_from_two_approximate_readings.md#english).

**Theorem.** Both triples $(x_p,y_p,u_p)$ and $(s_i,b_i,v_i)$ avoid short equations if and only if the five coordinates
$$
                              (x_p,s_i,b_i,u_p,v_i)
$$
avoid short equations. No independence of the marks is assumed. The separate tests allow boundedly many arbitrary extra common parameters and changes of polynomial per record.

**Proof.** Write $Z=(x_p,s_i,b_i)$. First $(Z,u_p)$ avoids short equations. Substitute $b_i=y_p-s_i x_p$ in any proposed polynomial. The invertible substitution costs at most $\exp(D^{O(1)})$ in coefficient norm in both directions. The normalized evaluation changes by at most $O(\tau)\exp(D^{O(1)})$, so relax the admissible threshold once. Expand in $s_i$. If the resulting coefficients at $(x_p,y_p,u_p)$ all have modulus below $e^{-S}$ times the full coefficient norm, use the coefficient polynomial containing a maximal coefficient and the first triple test. Here $R\gg_*S$ are admissible with $R$ the relaxed threshold. Otherwise the univariate normalized residual is at most $e^{-R+S}$. Give point $p$ a private list containing $(x_p,y_p,u_p)$ and the common parameters. Apply [1901, part 3](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english) at arity one. Admissible thresholds dominate every fixed $MD^c$ needed for the enlarged short budget. For $(Z,v_i)$ expand directly in $x_p$ and use the row as center.

If the joint assertion fails, pass to a subsequence of $m^{4-o(1)}$ successful flags. The two projection bounds persist. By the corollary of [1956](1956_stable_inverse_branches_from_two_approximate_readings.md#english) the marks admit locally stable mutually inverse short transfers with negligible error, varying per flag. By [1954](1954_reading_reversible_marks_from_the_endpoint_coordinates_alone.md#english) retain full exponent and add boundedly many common real parameters so that $|u_p-h_p(x_p,y_p)|\le e^{-T}$ for an admissible $T$ and one short reading per point. Include the threshold as a common real. Applying Lemma 1 of 1956 to the first triple, this inequality has constant truth throughout a ball of radius $e^{-T'}$ for admissible $T\gg_*T'$, outside a power-saving exception. Increase just the last coordinate by $e^{-T'}/2$ to obtain a contradiction. The selected reading is held fixed.

The converse follows by omitting variables and using the inverse substitution. $\square$

The scalar mark hypothesis is used to obtain a univariate root reading from one relation. A single relation need not give a whole vector.
