# 2124　只在行上存实数，能读出的点标记也能从点的两坐标读出

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) · [1950](1950_short_polynomial_tests_with_private_parameters_in_each_box.md) · [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md) · [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md) · [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md) · [2123](2123_affine_tangential_rates_with_many_private_parameters.md) · [有限核验](../experiments/handbook_20261223/thin_direction_blocks_and_stationary_elimination.py)

<a id="main"></a>

假设平面一般凸集弱网上极限主幂为 $3/2$，取 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md) 的早段及 [2109](2109_eliminating_a_reference_abscissa_with_many_witnesses.md#s1) 的预算。

**定理。** 每个点给定一个有界数 $u_p$。每行给任意固定个实数 $A_i$，可以无界。在 $m^{4-o(1)}$ 面旗上，能用
$$
                           x_p,\quad s_i,b_i,\quad A_i
$$
及固定维公共参数，逐旗用短式读到 $u_p$ 至可忽略误差。则过子列，仍有 $m^{4-o(1)}$ 面旗上的 $u_p$ 可只用 $x_p,y_p$ 和固定维公共参数短读至可忽略误差。参数可重新选，公式仍可分别选。对偶结论相同。

以下用 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s1) 的有界标记 $C_i$ 及函数 $F_{pi}$，用 [2123](2123_affine_tangential_rates_with_many_private_parameters.md#s4) 选好的斜率段数据 $a,c$。$L_i=(s_i,b_i)$。在一条行上，$g_{ip}=D_CF_{pi}$ 的秩记为 $r$。再在
$$
             w_{ip}=(D_LF_{pi}-c(x_p,1),\ g_{ip})
$$
上用 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s2)。秩记为 $h$，两次的 $\eta$ 取较小值。舍去过短的行后两个秩都保持。投影到最后的标记列得 $h\ge r$，而 $h\le r+2$。

<a id="s1"></a>

## 1　沿一个有限计算树保留哪些信息

在同一斜率段里，$i,j$ 过 $p$ 时有 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s3) 的约束
$$
 \begin{split}
       E_{ji}&=F_{pj}(z,L_j,C_j)-F_{pi}(z,L_i,C_i)\simeq0,\qquad
                 z=(b_i-b_j)/(s_j-s_i),\\
       d E_{ji}&\simeq w_{jp}\,d(L_j,C_j)-w_{ip}\,d(L_i,C_i).     \tag{1}
 \end{split}
$$
下文在放大以后也只要求 (1) 成立。

选定起始行，输入其真实 $L,C$，在微分中固定。称一条行已得到，指由这些起始数据和短式方程组表示它的 $(L,C)$。给定起点后允许有一批未知变量，与所有需要求出的变量一起留在固定有界盒内。要求

* 在实际数据处残差可忽略。关于求出变量的方阵逆及局部二阶界温和。
* 对每个未知变量作隐微分，在该行所有保留旗上有
$$
                               w_{ip}\,d(L_i,C_i)\simeq0 .           \tag{2}
$$

起始行也符合要求。单次表示只用固定大小的计算树。这里“已得到”仍可含未知数。

若待处理的 $j$ 已在一批邻点上分别遇到已得到的行，取其中 $h$ 点，使 $w_{jp}$ 组成 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s2) 的基。逐点接入那条已得到行的计算树，再加 (1) 的 $h$ 个方程。不同输入树可各用自己的未知变量，起始行数据仍然共用。在 $j$ 的 $L_j,C_j$ 中选一个温和可逆的 $h$ 列子式，余下列作新的未知变量。整个系统块下三角，逆仍温和。用 (1) 及输入树的 (2)，所选 $h$ 项都满足 (2)。所有其余项由温和系数表示到可忽略误差，故也满足 (2)。同一标号在两个输入树中若被重复使用，除了起始数据外可按两个位置分别留变量。只在实际值处使用相同的标号数据，不加额外等式。$h=0$ 时无方程，全部分量暂作未知变量。

每一步只用了固定次运算，真值处的微分可以按方阵作形式隐微分。实际要短读时才用 [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md#s1)，固定未知量移到附近的正规根，全部消元条件仍成立。

<a id="s2"></a>

## 2　不能多出一个几何方向

取 $0<a_0<\alpha$，其中 $\alpha$ 是 [2123](2123_affine_tangential_rates_with_many_private_parameters.md) 斜率段的指数，并取 $a_0(h+1)<\eta/4$。用 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s1) 的行格从 $B=m^{a_0}$ 起。每个初格里的行都在同一个原斜率段内。用该篇第 4 节，更新采用第 1 节的基，见证点所需的贪心选择正由 [2122](2122_replacing_private_line_inputs_by_bounded_point_samples.md#s2) 保证。以每格 $h$ 个起始行得到 $(m B^2)m^{-o(1)}$ 条行。去掉起始行本身，跨所有格仍有满幂旗。树的大小有固定界，因为 $a_0,h$ 都固定。

假如 $h>r$。每条新得到的行 $j$，把最后这一步的 $h$ 条方程分开看。它们在 $C_j$ 列上可以选 $r$ 个温和可逆的主列和相应 $r$ 行。确实，$j$ 全部标记梯度中有 $r$ 个组成温和的基，这些梯度又都能由所选 $h$ 个 $w$ 投影后以温和系数表示至可忽略误差。展开子式即得。用这 $r$ 行消掉其余行的标记主列，全部剩余标记系数都可忽略。剩余的几何两列必有一个 $h-r$ 阶子式温和可逆，否则与 $h$ 个所选梯度的体积下界矛盾。

据此重选末步求出变量，取 $r$ 个标记主列及 $h-r$ 个几何主列。**把未选的几何列留作已知输入**。其余末步标记变量及内部树的全部未知量做隐微分时，所选几何分量导数可忽略。末步标记列已经消去，内部项由 (2) 消去。由 [2119](2119_implicit_recovery_with_unobserved_reference_coordinates.md#s1)，这些几何分量只用至多一个其余几何分量和本格的起始行数据就能短读。按 [2113](2113_dimension_inequality_for_marked_incidences_with_rooted_trees.md#s2) 的单值图维数界，在本格固定参数下 $L_j$ 满足一个非零归一化短关系到可忽略误差。这与 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s1) 第二项矛盾。故
$$
                              h=r .                                \tag{3}
$$
后面可在所有得到的非起始行的末步只选标记列为主列。

<a id="s3"></a>

## 3　给定点坐标，消去经过它的行

给出点 $P=(x,y)$ 的实际坐标。取一条经过它、已经得到的非起始行 $j$。在第 1 节的树中，末步 $L_j$ 两个分量均可独立留出。在末步直接代入
$$
                             L_j=(s,y-sx)
$$
并把 $s$ 也列为未知。实际截距仅改动 $O(\tau)$，方阵和 (2) 仍合格。以 $F_{pj}(x,L_j,C_j)$ 作输出。固定 $P$ 时，任何未知变量的微分给出
$$
       dF_{pj}\simeq w_{jp}\,d(L_j,C_j)+c(x,1)dL_j\simeq0 .
$$
所以 $u_p$ 只用 $P$ 和本格起点参数就可短读。各点在每格取一份这样的式子 $H(P)$。它只给一个值，没有把任何真实中间坐标保留为新参数。特别是所有内部交点和未知斜率都已去掉。

<a id="s4"></a>

## 4　换大格时，导数为何仍一致

保持以下条件。每个当前行格用固定个起点得到满幂量级的行及旗，树满足 (2)。对每个出现的点在该格有第 3 节的 $H$。在每个格内、每个点上，余旗共用原来的一对 $a,c$ 至可忽略误差，$R_{pi}\simeq a+c s_i$。初层满足这些条件。可以只留已得到的非起始行，再按 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s1) 剥度，保证每点每个余格有至少两条行。

先证在每个旧格，去少量旗后
$$
                          D H(x_p,y_p)\simeq(a,c).                  \tag{4}
$$
由 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s1) 的局部检验和 [1956](1956_stable_inverse_branches_from_two_approximate_readings.md) 引理 1，除有固定幂节省的旗，旧读数作为 $P$ 的函数在实际位置有温和邻域和前两阶界。对固定行 $i$，取 $L_i,C_i$ 和所在格的起点参数作行私数。看一元式
$$
                   H(t,s_i t+b_i)-F_{pi}(t,L_i,C_i).               \tag{5}
$$
在 $x_p$ 处值可忽略。若导数有温和下界，便可短读附近单根，违反 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 第二项。这里同一行只在一个格内，私数的个数固定，允许各旗重选公式。对各固定温和下界排除后，按慢增门槛使导数可忽略而只删小量旗。于是
$$
               D H(P)(1,s_i)^\top\simeq R_{pi}\simeq a+c s_i .
$$
每点在同格留至少两条行，用 $1/m$ 间距得 (4)。删去格中只剩单条行的点只损失 $O(m^{4+o(1)}/B)$ 面旗。

由 $a_1$ 层进入 $a_2$ 层，$a_2-a_1>0$ 固定且足够小。每个新格内任选一份旧读数给每个点，称 $H_*$。该点的每份旧读数与 $H_*$ 近似相等；两式使用的旧格参数组对至多
$$
                       O(m^{4(a_2-a_1)}).
$$
取 $4(a_2-a_1)<\zeta(a_0)$，按 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s1) 在新格用点的两坐标检验。以两值之差至多 $e^{-R}$ 作短真值，$R$ 合格。去固定幂节省的例外，它在半径 $e^{-S}$ 的球内保持，$R\gg_*S$，局部二阶界温和。差分即得导数之差可忽略。由 (4)，原来的 $a,c$ 可在每点每个新格共用。因此 (1) 在新格成立，所用 $w$ 仍是最初固定的 $w$，只差可忽略量。没有把旧格的参数输入 (1)。

<a id="s5"></a>

## 5　每层只保留一份起点

再要求 $a_2-a_1<\eta/4$。去例外后在当前层、下一层按 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s1) 至第 2 节同时重做剥度及平方和限制。每个非空新格取任一非空旧子格。该子格有 $(m\,m^{2a_1})m^{-o(1)}$ 条行，全部共用旧子格的一份起点数据，已有的计算树在各自的所有余旗上满足 (2)。以这些行开始，按照 [2121](2121_many_steps_in_a_narrow_square_of_line_coordinates.md#s3) 作固定轮更新。由第 1 节，每个新目标只需用 $r$ 个先前得到的相交行，仍是同一份起点的数据。被用作输入的旧子格行保留原来的计算树，那里并未直接给出新的常数。每个仍非空的新格就又得到 $(m\,m^{2a_2})m^{-o(1)}$ 条行。只留这些行及其旗，全图所余仍有满幂。用第 3 节重取 $H$。先前用于比较导数的其他旧格参数在本步不需要。

如此固定次到根。所有短公式的量词、变量个数都只有固定界，实际合格门槛之间可预留固定多层。根只有一份起点数据，故第 3 节给出结论。若同一点有数个可行读数，取一份即可。$\square$
