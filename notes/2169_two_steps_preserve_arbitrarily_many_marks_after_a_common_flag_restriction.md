# 2169　在同一批旗上走两步，任意固定多个标记都能保留

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [2133](2133_a_two_scale_sampling_argument_for_overlapping_flag_constraints.md) · [2134](2134_halving_the_defect_of_terminal_marks_when_the_root_moves.md) · [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md) · [有限核验](../experiments/handbook_20261223/marked_flags_minors_and_terminal_prefixes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　先选旗，再给终点任意参数

沿用 [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s1) 的上端点假设。每个点有有界向量
$$
                         Y_p=(P,U_p),\qquad P=(x_p,y_p)
$$
按不同点避开短方程，标记个数 $a$ 任意固定。给任意 $m^{4-o(1)}$ 面可用旗。

**定理。** 可过子列并保留 $m^{4-o(1)}$ 面旗为 $H$，使在
$$
             p,i,q,\qquad (p,i),(q,i)\in H
$$
上，固定 $q$ 后 $Y_p$ 仍避开短方程，按 $m^5$ 计。参数维数可在选完 $H$ 后再定，只要是固定数。可对偶。

因同行两点决定行，这也给出固定 $q$ 后对 $(x_p,s_i,U_p)$ 的结论。换元用 $y_p\simeq y_q+s_i(x_p-x_q)$ 及 $|x_p-x_q|\ge1/m$，立即折返至多 $m^{4+o(1)}$ 条。系数归一化可用 [2129](2129_three_private_entries_against_any_fixed_number_on_a_three_step_path.md#s1) 的盒上逆代入。与 [2134](2134_halving_the_defect_of_terminal_marks_when_the_root_moves.md) 相比，两步时原来无须选子图就能保留三个标记。这里须先收窄到同一批旗。

<a id="s2"></a>

## 2　只按出发端选一次

用 [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s3) 的第一套读法
$$
                  W_p\simeq\Phi_{ip}(X_i,Z_p),\qquad
                  A_{ip}=-D_{X_i}\Phi_{ip}.
$$
设 $c=\dim W_p\ge1$。把 $A_{ip}$ 的所有 $c$ 阶子式排成一个行向量 $z_{ip}$。由 [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s4) 删去小量后，其范数有温和下界。用 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s2) 在行 $i$ 上选空间。于是保留的 $H$ 有以下性质。

* 每行有 $m^{1-o(1)}$ 面旗，存在固定维数 $r\ge1$ 和逐行 $r$ 维空间 $L_i$。每个 $z_{ip}$ 离 $L_i$ 可忽略。
* 每行任取 $m^{1-o(1)}$ 个余点，其中可选 $r$ 个 $z_{ip}$ 作温和的基。即把所选向量正交投到 $L_i$ 后，逆范数温和。故其余向量均可用温和系数由此基表示至可忽略误差。

这里只使用初始标记。不同的终点参数、不同的失败子族都用这份 $H$。

<a id="s3"></a>

## 3　失败时只给终点续加标记

若结论失败，留 $m^{5-o(1)}$ 条坏路。在固定 $q$ 后从空串依次试加 $Y_p$ 的分量。首次失败时，此前各项 $Z$ 在固定 $q$ 后避开短方程，下一项 $u$ 可在满幂子族上用 $Z$ 和 $q$ 的私数短读。这里按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 排除系数全小，再用 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 读根。

对这些路用 [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s2)，根为 $q$，每根至多 $m^{2+o(1)}$ 条路，初始根向量直接取 $Y_q$。因此可取
$$
                      Y_q^+=(Y_q,V_q)
$$
按不同的 $q$ 避开短方程，且 $u$ 能从 $Z,Y_q^+$ 短读。于是 $(Y_p,Y_q^+)$ 在这些路上命中非零短方程至可忽略误差。可把 $Y_p$ 除 $u$ 外的各项及 $Y_q^+$ 当自由输入，再用单值图投影。至此不再用原先给 $q$ 的无界参数。

取有 $m^{1-o(1)}$ 个坏起点 $p$ 的终旗 $(q,i)$。可用足够慢的次幂因子统一门槛，终旗仍有 $m^{4-o(1)}$ 面。只在终旗上用 [2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s3) 的第二套读法，写
$$
 W_q^+\simeq\Phi^+_{iq}(X_i^+,Z_q^+),\qquad
 A^+_{iq}=-D_{X_i^+}\Phi^+_{iq},\qquad c'=\dim W_q^+ .
$$
初始的 $X_i$ 是 $X_i^+$ 的前缀。$A_{iq}^+$ 的前 $c$ 行恰为 $(A_{iq},0)$。以后在终旗上每次留满幂，都给每面终旗保留原来全部坏起点。

<a id="s4"></a>

## 4　一侧的坏起点可以换成同一行的任意点

按这些路计，
$$
                            (X_i^+,Z_p,Z_q^+)                        \tag{1}
$$
避开短方程。先按不同的 $i$ 检验 $X_i^+$。加入 $Z_q^+$ 时用新读法在固定行后的排除，再加入 $Z_p$ 用原读法的排除。最后一步逐行给出最不利的 $(X_i^+,Z_q^+)$ 作私数，再乘回至多 $m^{1+o(1)}$ 份 $q$。前缀命中数从旗转为路也只乘 $m^{1+o(1)}$。不要求两端独立抽样。

从 (1) 读 $(Y_p,Y_q^+)$ 时，自由项的列已给出单位阵。全部输出具有行满秩的温和子式，只须
$$
                   \begin{pmatrix} (A_{ip},0)\\ A_{iq}^+\end{pmatrix}                \tag{2}
$$
有一个 $c+c'$ 阶子式具温和下界。此处 (2) 指把 $(A_{ip},0)$ 叠在 $A_{iq}^+$ 上方。若在满幂坏路上有此下界，[2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s4) 将排除第 3 节所得非零短方程。故对每个固定温和门槛，达到门槛的例外都有固定幂节省。慢增门槛，重剥终旗的坏起点数，可令所有这些子式在余下的坏路上一致可忽略。列数不够时直接如此。

固定终旗 $(q,i)$，按上方 $c$ 行展开 (2) 的任一满阶子式。它是 $z_{ip}$ 的线性式，系数只用 $A_{iq}^+$ 的子式，有温和上界。用第 2 节从坏起点中取基，故这个子式对 $H$ 中本行的**每个** $p$ 都可忽略。传递只用了一次线性展开，式子可以随路改变。

特别地把 $p$ 换成本行的另一面余终旗。此时再给上方添入 $A_{ip}^+$ 的后 $c'-c$ 行。按这些新行展开可知
$$
                          \binom{A^+_{ip}}{A^+_{iq}}
$$
的所有 $2c'$ 阶子式都可忽略。另一方面，[2168](2168_extending_the_coordinates_of_a_marked_flag_without_changing_old_equations.md#s4) 允许先删去小量终旗，使单个 $A^+_{iq}$ 有 $c'$ 阶子式具温和下界。此时 $X_i^+$ 按行避开短方程，另一侧只给每个点的固定向量 $Y_q^+$。用 [2133](2133_a_two_scale_sampling_argument_for_overlapping_flag_constraints.md) 的对偶形式于方程 $W_q^+-\Phi^+_{iq}=0$ 的近似关系，恰好排除所有这些叠阵同时降秩。矛盾。$\square$

这一步需要起点和终点都用第 2 节的旗。若终旗来自另一批关联，便不能把它当成可供替换的起点。

<a id="s5"></a>

## 5　为什么两种来源不能直接套用

看六维行空间，前两列放普通关联的系数。给两族三行矩阵
$$
 A(x)=\begin{pmatrix}
 x&1&0&0&0&0\\0&0&1&x&0&0\\0&0&0&0&1&x
 \end{pmatrix},\qquad
 B(y)=\begin{pmatrix}
 y&1&0&0&0&0\\0&0&1&0&y&0\\0&0&0&1&0&y
 \end{pmatrix}.
$$
在同一族内取两个不同参数，叠阵秩为六。跨族取 $x\ne y$，末四列对应的两个二维空间都含 $(1,x,y,xy)$，交恰为一维，故叠阵秩为五。这只是说明同族横截这个线性代数条件本身不能推出跨族横截。没有为真实早图构造这样的标记。
