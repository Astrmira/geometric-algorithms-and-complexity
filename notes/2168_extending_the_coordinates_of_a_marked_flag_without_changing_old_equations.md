# 2168　给一侧的标记续加坐标，原来的方程可以整行保留

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) · [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md) · [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md) · [2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md) · [2131](2131_a_pure_target_covector_among_hidden_jacobian_columns.md) · [2134](2134_halving_the_defect_of_terminal_marks_when_the_root_moves.md) · [有限核验](../experiments/handbook_20261223/marked_flags_minors_and_terminal_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　设置

以下假设平面弱网的上极限主幂为 $3/2$，使用 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早图和 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的短式、温和界、可忽略误差与避开短方程。两侧规模 $m^{3+o(1)}$，最大度 $m^{1+o(1)}$，点与行为 $P=(x_p,y_p)$ 和 $I=(s_i,b_i)$，旗上 $y_p\simeq s_ix_p+b_i$。所谓保留满幂，允许过子列及损失 $m^{o(1)}$ 倍。点、行都可以对偶交换。标记个数任意固定，标记本身有界。

下面的工作要在同一批旗中先后两次给点加标记。第二次可以看过第一次的选法才决定。关键是两次关于行参数的导数矩阵能够逐行比较。

<a id="s2"></a>

## 2　将分组用的任意参数换成有界坐标

给 $m^{3+o(1)}$ 个根 $r$，每根至多 $m^{b+o(1)}$ 份记录，在共 $m^{3+b-o(1)}$ 份记录上工作。根向量 $X_r$ 有界，按不同根计避开短方程。设有界向量 $Z$ 在固定根后避开短方程，按 [2127](2127_selecting_records_against_arbitrary_shared_real_parameters.md#s2) 理解，即每根可给任意固定维参数，检验代参后非零且按代参后的系数归一化。假定有界数 $u$ 可由 $Z$ 和每根自己的 $d$ 个任意实数短读，允许可忽略误差。

可保留满幂记录，把 $X_r$ 扩成按根避开短方程的有界向量 $X_r^+$，使
$$
                         u\simeq F(X_r^+,Z)
$$
而且有温和半径邻域及温和的前两阶导数界。$F$ 可以逐记录选。所加坐标只用同一根下的真实 $Z,u$ 分量。

**证明。** 按 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s1) 的参照法，先逐根剥到 $m^{b-o(1)}$ 份。在同一根下取有序前缀，长 $l$ 的记录按 $m^{3+bl}$ 计，允许重复。从 $X_r$ 开始，每步先接一份新的 $Z$，再试接它的 $u$。若已有串避开短方程，加入 $Z$ 后仍然成立。按 $Z$ 展开，系数全小的用旧串排除。否则逐根把最不利的旧串给作参数，按固定根的检验排除，再乘回至多 $m^{bl+o(1)}$ 份前缀。门槛的分开见 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2)。

至迟接第 $d+1$ 份 $u$ 会失败。否则全部分量只用 $X_r$、各份 $Z$ 和 $d$ 个私数读出，输入比输出少一，违反 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2)。首次失败时在满幂子族按系数下界及 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 读根，由旧串和新 $Z$ 短读新 $u$，再用 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md#main) 得到邻域与导数界。逐根选成功次数最多的旧串，仍有满幂记录。

此时不能认定固定下来的旧串还按根避开短方程。保留原来的 $X_r$，按不同根逐项试加旧串中的分量。若失败，留满幂根，由已选分量短读该项，仍用 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md#main) 给出温和邻域及导数。为保证保留根时仍有满幂记录，开始试加前先剥到每根 $m^{b-o(1)}$ 份。把所有未留分量的读法代入前段的光滑读法，误差仍可忽略，邻域可再缩一个温和因子。所得向量即 $X_r^+$。从未对可能无界的私数求导。$\square$

<a id="s3"></a>

## 3　两次选取

给满幂旗 $(p,i)$，每个点有
$$
                        Y_p=(x_p,y_p,U_p)
$$
按不同点避开短方程。可保留满幂旗，取每行固定的有界向量 $X_i$，含 $I$ 并按不同行避开短方程。把 $Y_p$ 的坐标分成两组 $Z_p,W_p$，其中 $x_p\in Z_p,\ y_p\in W_p$，满足

* $Z_p$ 在固定行后避开短方程。
* $W_p\simeq\Phi_{ip}(X_i,Z_p)$，其中 $y_p$ 用 $s_ix_p+b_i$，全部式子有第 2 节的邻域与导数界。

先从 $x_p$ 开始按固定行试加 $U_p$ 的各项，$x_p$ 可由 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 起步。失败时按 [2134](2134_halving_the_defect_of_terminal_marks_when_the_root_moves.md#s1) 留满幂并由已选项和行私数读根，得到 $Z_p$。对余项逐次用第 2 节，初始行向量为 $I$。此前各次式子的输入只要保留为前缀，便不必改变。

现在在任一满幂子族上给点续加新的有界坐标，要求新的 $Y_p^+$ 按点避开短方程。重复上面的选择，初始自由项直接取 $Z_p$，初始行向量直接取 $X_i$。于是得到 $Z_p^+,W_p^+,X_i^+$，各自保留旧向量作为前缀。特别地，
$$
 A_{ip}=-D_{X_i}\Phi_{ip},\qquad A^+_{ip}=-D_{X_i^+}\Phi^+_{ip}
 \quad\Longrightarrow\quad
                   A^+_{ip}=\begin{pmatrix}A_{ip}&0\\ *&*\end{pmatrix}. \tag{1}
$$
这里的上方各行只是原式忽略新增变量，因而 (1) 对导数精确成立。

<a id="s4"></a>

## 4　满秩读法保留排除性质

若有界向量 $V$ 避开短方程，$Y\simeq f(V)$ 有上述光滑界，$f$ 的雅可比矩阵在真值处有一个行数阶子式具温和下界，则 $Y$ 也避开短方程。逐记录换式仍成立。

反设满幂命中一个逐记录选的归一化多项式检验，先把可忽略误差及传入读数的误差都放宽到稍粗的合格门槛。用 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md#main) 于检验 $f$ 输出的短公式，允许加入这个共同门槛。除有固定幂节省的例外外，该不等式在一个温和半径球上保持。固定子式以外的输入，子式逆范数和二阶导数都温和，缩球后像含一个温和半径球。可直接把线性部分移到左侧，用收缩映射解球内各目标。固定维逐坐标插值给多项式的全部系数上界为检验门槛乘温和因子，违反归一化。另一个方向也有用。第 3 节中 $A_{ip}$ 有行满秩的温和子式，除有固定幂节省的例外外成立。事实上若沿满幂子列所有这类子式均可忽略，取温和秩的极大主块消元，在方程 $W_p-\Phi_{ip}(X_i,Z_p)\simeq0$ 中得到消去 $dX_i$ 而保留单位级 $dW_p$ 分量的组合，直接违反 [2131](2131_a_pure_target_covector_among_hidden_jacobian_columns.md#s1) 与 $Y_p$ 的排除。
