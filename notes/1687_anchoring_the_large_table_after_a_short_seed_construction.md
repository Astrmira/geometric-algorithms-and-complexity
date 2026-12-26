# 1687　先用少量种子生成，再把整张表的刚性拉回种子坐标

2026-12-26 UTC · 手册第 2 问 · [种子成本](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main) · [种子深度门槛](1312_a_seed_depth_tradeoff_for_generating_critical_early_tables.md#main) · [整图微分](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#main) · [消元](1656_algebraic_height_and_an_exactness_threshold_for_approximate_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>

## 1　高度上界

用 1686 定理 2 的图，另设最大度 $m^{1+o(1)}$ 以内。给出实或复仿射点 $(x,y)$ 与行 $(s,b)$，各分量模至多 $B$，在指定旗上 $|y-sx-b|\le\tau$。同行横坐标之差与共点斜率之差的模均至少 $\xi\in(0,1]$。取 $B\ge10(N+J)/\xi$。图的双向实割线表示只用于选种子，可与实际画法不同。置
$$
       D_0=\log(2/\Delta),\qquad \ell=1+\log\log(4m),\qquad
                  H=D_0^3+\ell .
$$

**定理。** 若 $\tau\le B^{-H a_m}$，$a_m\to\infty$，则有四个实际点定出的射影标架，变换矩阵与逆的范数至多 $B^{O(1)}$。保持这四点，在原图逐点、逐行移动至多 $B^{O(H)}\tau$，可使标架内的全部坐标代数化。实输入可取实模型。标架内每列除以最大模分量后，任意三个点列的行列式、任意一条旗的点线内积，非零时模均至少为
$$
                        \exp(-W),\qquad
            W=\exp\big(C\Delta^{-3}D_0^C H\big).                    \tag{1}
$$
点线内积指双线性配对。若 $B^{C'H}\tau<\exp(-W)$，$C'$ 充分大，则全部指定旗在模型上都精确成立。近似模型的有用范围包括
$$
        \Delta\ \ge\ (\log m)^{-1/3}(\log\log m)^{C_1},             \tag{2}
$$
其中固定 $C_1$ 充分大。此时 $W=m^{o(1)}$。

关键在于允许最小块本身有许多自由度。只在整表上要求微分有左逆。这样可以把密度损失的三次方送入消元界。

## 2　微分先取在原画法

由 [1655 定理 1](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#main)，在四点归一为三个坐标点和全一向量的标架内，其他点列、行列各固定一个原最大模分量为一。写 $z^0$ 为实际自由坐标，$f$ 为全部旗方程。则
$$
 \|f(z^0)\|_\infty\le B^{O(1)}\tau,\qquad
 \|w\|_\infty\le B^{O(\ell)}\|Df(z^0)w\|_\infty .                  \tag{3}
$$
该篇取 $\omega=\xi/4$ 和 $g=1$，所需 $B$ 的下限成立。矩形界由割线条件给出，临界比例正是 1686 的假设。

实数情形也可直接由 [1684](1684_an_angular_test_and_a_weighted_square_mean_gap_for_projective_motions.md#main) 与 [1680 第 1 节](1680_a_regular_incidence_subsystem_at_an_explicit_power_density.md#main) 推出 (3)。取 $t=\max(N,J)^{1/3}=m^{1+o(1)}$，边数为 $t^{4-o(1)}$，最大度至多 $t^{1+o(1)}$。按 1685 第 1 节仅在保留子图上得到固定标架的微分界 $B^{O(1)}$ 及每侧至少 $ct^{2.72}$ 个顶点。由 1686 末段的增长论证，$O(\ell)$ 轮可遍及全部顶点。每步将两个已知邻居的变化量代入两条旗方程的微分，解出新对象的两个自由分量。两已知单位列的楔积模至少 $B^{-O(1)}$，叉积方向距实际目标至多 $B^{O(1)}\tau$。标架正逆均有固定幂界，且目标取的是最大分量图，故两个自由分量的二阶系数行列式模仍至少 $B^{-O(1)}$。每轮微分界至多乘 $B^{O(1)}$，给出 (3)。

## 3　用清单代入，再选方程

取 1686 的整图生成清单，加入标架点作为种子，略过它们此前的生成。每个其他非种子选上一轮结束时的两个已知邻居。在标架内用归一叉积逐步读出目标，分母始终选该目标在实际图中固定为一的分量。记自由种子坐标为 $x$，实有值为 $x^0$，所得全图映射为 $\Psi$，其种子分量是恒等映射。深度 $h=O(H)$，自由种子分量数
$$
                         r\le C\Delta^{-3}D_0^C .
$$
令 $M=B^{C_2 H}$，$C_2$ 充分大。在 $x^0$ 的 $M^{-C_3}$ 邻域内，每个分母非零，映射的一、二阶导数范数至多 $M^{O(1)}$，且
$$
                  \|\Psi(x^0)-z^0\|_\infty\le M^{O(1)}\tau .         \tag{4}
$$
确实在真实输入，叉积分母及其倒数有 $B^{O(1)}$ 界，单步误差为 $B^{O(1)}\tau$。取 $B^{-C_4}$ 邻域可给每步两阶导数固定幂界。第一阶逐层相乘，第二阶递推使用上一层二阶加一阶的平方，各乘固定幂，得到 $B^{O(1+h)}$。取足够大的 $C_3$ 即可一直留在这些邻域内。这里在最大范数下按层计算，重用不引入整图大小的逐项乘积。

令 $g=f\circ\Psi$。由 (3)、(4) 及 $Df$ 的线性变化，(3) 的左逆估计在 $\Psi(x^0)$ 仍成立，至多多付两倍，因为 $B^{O(H)}\tau=o(1)$。对种子变化 $v$ 用 $w=D\Psi(x^0)v$，其种子部分为 $v$，故
$$
      \|g(x^0)\|_\infty\le M^{O(1)}\tau,\qquad
      \|v\|_\infty\le M^{O(1)}\|Dg(x^0)v\|_\infty .                 \tag{5}
$$
当 $r>0$，取 $Dg(x^0)$ 中绝对行列式最大的 $r$ 行为 $J_0$，其余行由它们以模至多一的系数线性表出，故逆范数至多 $rM^{O(1)}=M^{O(1)}$。令 $g_0$ 为对应方程。映射 $x\mapsto x-J_0^{-1}g_0(x)$ 在 $x^0$ 处导数为零，初位移至多 $M^{O(1)}\tau$。由二阶界，在两倍初位移球中为压缩自映射，局部方阵仍可逆。零位移时直接取原点。所得正则根 $x^*$ 满足 $\|\Psi(x^*)-z^0\|_\infty\le M^{O(1)}\tau$。$r=0$ 时直接用清单。变回原图只再付 $B^{O(1)}$，得到移动量。

## 4　只对种子做消元

代数计算时逐步叉积而不归一，最后才除以记录的分量。各列为种子变量中次数至多 $q=2^h$、整系数绝对值和至多 $2^{O(q)}$ 的多项式列。所选旗方程清分母后次数至多 $2q$，系数和至多 $2^{O(q)}$。根处各分母非零，故正则性保持。待测值的分子、分母也只需次数 $3q$ 和同样量级的系数和。

按 [1312 第 3 节](1312_a_seed_depth_tradeoff_for_generating_critical_early_tables.md#degrees) 或 [1656 第 3 节](1656_algebraic_height_and_an_exactness_threshold_for_approximate_incidence_tables.md#main)，对分子分母分别以次数 $4q+2$ 作幂次形变。非零求值的绝对对数至多 $(Cq)^{r+C}$。这里可将形变后各变量的高次幂改写为次数更低的多项式，在每个指数低于 $4q+2$ 的单项式上作乘法矩阵。矩阵阶数至多 $(4q+2)^r$，每次降幂使总次数下降，初始总次数 $O((r+1)q)$，故每项对数系数和至多 $O((r+1)q^2)$。特征多项式去形变因子的公共最低次幂，取参数为零，正则根延拓给出非零整系数定义式。两向根界即得所用估计。分子分母之比仍满足 (1)。同样逐坐标求值给代数性。最后若改用模型处的最大分量，各列范数的变化因子在一与二之间，放大常数即可。

由 (4)、(5) 后的移动界，指定旗的模型读数均至多 $B^{O(H)}\tau$，故得到精确性条件。在 (2) 下 $D_0=O(\ell)$，取 $3C_1$ 大于 (1) 中 $D_0$ 的固定幂加四，得 $\log W=o(\log m)$。$\square$

<a id="english"></a>

# Pulling back the differential on the entire graph to a short seed list

Take the graph of [1686, Theorem 2](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main) with maximum degree at most $m^{1+o(1)}$. Let the affine real or complex point and line data have moduli at most $B$, incidence errors at most $\tau$ and separation at least $\xi\in(0,1]$ for abscissae within rows and slopes within pencils. Take $B\ge10(N+J)/\xi$. The two real secant representations are needed only to select the list. Put $D_0=\log(2/\Delta),\ell=1+\log\log(4m),H=D_0^3+\ell$.

**Theorem.** Suppose $\tau\le B^{-H a_m}$ with $a_m\to\infty$. There is a projective frame of four actual points with matrix and inverse bounded by $B^{O(1)}$. Keeping them fixed, move every point and line by at most $B^{O(H)}\tau$ in the original chart so all coordinates in the frame become algebraic, real for real inputs. After normalizing each column by a largest component, every nonzero three-point determinant and every nonzero point-line bilinear pairing has modulus at least $\exp(-W)$, where $W=\exp(C\Delta^{-3}D_0^C H)$. If $B^{C'H}\tau<\exp(-W)$ for sufficiently large $C'$, all prescribed incidences hold exactly in the model. In the range (2) with sufficiently large fixed $C_1$, one has $W=m^{o(1)}$.

Use [1655, Theorem 1](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#main) with radius $\xi/4$ and local multiplicity one. Its hypotheses follow from the rectangle assumptions and the secant bound. Send the frame to the coordinate points and the all-ones point. For every other column fix a largest component to one. For the full list $f$ of flag equations at the actual free coordinates $z^0$ this gives (3).

For real inputs there is also a direct proof. With $t=\max(N,J)^{1/3}$ the flag count is $t^{4-o(1)}$ and the maximum degree at most $t^{1+o(1)}$. By [1684](1684_an_angular_test_and_a_weighted_square_mean_gap_for_projective_motions.md#main) and the anchored argument of [1680](1680_a_regular_incidence_subsystem_at_an_explicit_power_density.md#main), as in 1685, the retained graph has an anchored inverse bound $B^{O(1)}$ and at least $ct^{2.72}$ vertices per side. The final expansion argument of 1686 reaches all vertices in $O(\ell)$ rounds. At each step use the differentiated equations with two known neighbors. The wedge norm of the two unit inputs is at least $B^{-O(1)}$ and the cross product direction is within $B^{O(1)}\tau$ of the target. After the frame change this gives a two by two coefficient determinant of modulus at least $B^{-O(1)}$, since the target uses a largest-component chart. This costs at most a fixed power of $B$ per round, proving (3).

Add the four anchors to the seed list from 1686 and skip their previous steps. Read each nonseed by a normalized cross product of two neighbors from previous rounds, using the component designated by its actual target. Denote the map from the $r\le C\Delta^{-3}D_0^C$ free seed coordinates to all free coordinates by $\Psi$. Its seed part is the identity. Its depth is $h=O(H)$. Put $M=B^{C_2H}$ with sufficiently large $C_2$. On a ball of radius $M^{-C_3}$ around the actual seeds $x^0$, all denominators remain nonzero, both derivative orders have bounds $M^{O(1)}$ and (4) holds. Indeed the actual denominators and their inverses have fixed power bounds in $B$. Actual inputs give one-step errors at most $B^{O(1)}\tau$, and the first two derivative orders have fixed power bounds on neighborhoods of radius $B^{-C_4}$. The first derivative multiplies along levels, and the second is bounded by a fixed power times the previous second derivative plus the square of the previous first derivative. This costs only $B^{O(1+h)}$ in maximum norm. Choose $C_3$ large enough to stay in all neighborhoods.

By (4) and the linear variation of $Df$, the differential estimate of (3) holds at $\Psi(x^0)$ at most doubling its constant. The seed part of $D\Psi(x^0)v$ is $v$. Thus $g=f\circ\Psi$ satisfies (5). For $r>0$ select $r$ rows of its Jacobian with maximum absolute determinant. Every row has expansion coefficients of modulus at most one in this basis. Hence the inverse norm of the square matrix $J_0$ is at most $rM^{O(1)}=M^{O(1)}$. For the corresponding equations $g_0$ the map $x\mapsto x-J_0^{-1}g_0(x)$ has zero derivative at $x^0$ and initial displacement at most $M^{O(1)}\tau$. It contracts the ball of twice this displacement into itself by the second derivative bound, retaining an invertible square Jacobian. At zero displacement take the original seeds. The resulting regular root $x^*$ satisfies $\|\Psi(x^*)-z^0\|_\infty\le M^{O(1)}\tau$. If $r=0$ use the list directly. Returning to the original chart costs another fixed power of $B$.

For elimination use unnormalized cross products, dividing only at the end. Each column has degree at most $q=2^h$ and coefficient sum at most $2^{O(q)}$. The selected equations have degree at most $2q$ after clearing denominators, which are nonzero at the root so regularity persists. The numerators and denominators to test have degree at most $3q$ and the same order of coefficient bound. As in [1312](1312_a_seed_depth_tradeoff_for_generating_critical_early_tables.md#degrees), perturb the selected equations by pure powers of degree $4q+2$. The multiplication matrices on monomials of individual exponents less than $4q+2$ have size at most $(4q+2)^r$. Each power reduction decreases total degree, initially $O((r+1)q)$, so the entry log coefficient sum is at most $O((r+1)q^2)$ in the reciprocal perturbation parameter. Remove the lowest common parameter power from the characteristic polynomial and specialize at zero. Continuation at the regular root gives a nonzero integer defining polynomial. Two-sided root bounds give absolute logarithm at most $(Cq)^{r+C}$ for each nonzero evaluation. Applying this to coordinates and both parts of each ratio proves algebraicity and (1). Switching to model largest components costs at most a factor two per column.

All prescribed model readings are at most $B^{O(H)}\tau$, giving the exactness criterion. Under (2) we have $D_0=O(\ell)$, so taking $3C_1$ larger than the exponent of $D_0$ in (1) plus four gives $\log W=o(\log m)$.
