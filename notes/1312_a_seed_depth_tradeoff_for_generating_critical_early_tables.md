# 1312　早期表的种子数与连线求交深度不能同时过小

2026-12-24 UTC · 手册第 2 问 · [生成上界](962_joint_recovery_of_every_site_from_an_arbitrarily_small_power.md#main) · [四点固定](981_no_ninth_negligible_motion_and_an_integer_system_without_parameters.md#main) · [中段行列式](1311_the_global_height_window_in_the_planar_weak_net_obstruction.md#growth) · [代数估计](1306_an_elementary_height_bound_at_regular_roots_of_sparse_chart_equations.md#proof) · [English proof](#english)

<a id="main"></a>

## 1　一个足以改进平面指数的生成门槛

在平面弱网没有固定幂次改进的假设下，取 1311 的早期临界表。给定任意 $s$ 个种子对象，点、行均可。每一步用两个已知邻居生成一个新对象，须使用真实指定关联，且输入的横距或斜率差至少为该表的 $\omega$。已生成对象可不限次数复用。设深度为 $h$，把每个结果沿依赖关系展开成二叉树，最大叶数为 $q$，重复叶按出现次数计。若生成全图且 $h\le\log^2(2m)$，则存在绝对常数 $C$ 使
$$
       (2s+C)\log_2(Cq)\ \ge\ (1-o(1))\log_2 m .                   \tag{1}
$$
特别地，$q\le2^h$，而 $h$ 更大时下式自动成立，故对任意深度有
$$
                         s(1+h)=\Omega(\log m).                    \tag{2}
$$
这个下界对**近似表上的组合清单**成立。没有要求所有连线与求交按真实坐标执行后完全重合。

例如，如果能对所有这类弱网早期临界表给出深度 $O(\log\log m)$、种子数 $o(\log m/\log\log m)$ 的全图生成，就能推出一般平面弱网的固定幂次改进。同样，若深度至多 $\log^2(2m)$ 且每个输出的展开树只有 $\log^{O(1)}m$ 个叶子，上述种子预算也足够。现有 962 给每个固定 $\epsilon>0$ 至多 $m^\epsilon$ 个种子及依赖 $\epsilon$ 的固定深度，未达到这个预算。

<a id="root"></a>

## 2　先在归一化的图中解方程

若 $s\ge\log_2 m$ 或 $q\ge m$，(1) 对充分大的 $C$ 立即成立。以下取 $h\le\log^2(2m)$。固定的二次对数在证明中可换成任意固定的对数幂。

把 981 的四点标架补作种子，省去这些点原来的步骤。其余每个对象取第一次生成的两条关联，仍有至多 $q$ 个展开叶。剩余种子自由坐标数 $r\le 2s$，每个对象均以 759 的指定分量为一。记 $M=A^{C_0(1+h)}$，$A$ 如 1311，$C_0$ 为充分大的绝对常数，亦可吸收 981 所给的固定幂。所有需要的固定次 $M$ 幂乘 $\tau$ 仍远小于 1311 的中段行列式。

在实际种子附近，每步做叉积并立即归一。输入真实邻居时，归一除数至少为 $A^{-O(1)}$，由原图中的 $\omega$ 间距和标架变换公式得到。输出与指定目标误差至多 $A^{O(1)}\tau$。在各真实输入的 $A^{-O(1)}$ 邻域内，操作及一、二阶导数至多 $A^{O(1)}$。因此在种子点的 $M^{-O(1)}$ 邻域，全清单给出的归一映射 $\Psi$ 误差至多 $M^{O(1)}\tau$，一、二阶导数至多 $M^{O(1)}$。具体地，一阶范数每层至多乘 $A^{O(1)}$，二阶每层由前层二阶加前层一阶的平方再乘 $A^{O(1)}$ 控制。使用最大范数，每次操作输入维数有绝对界，与总复用次数无关。

对全部归一关联 $f$ 取 $g=f\circ\Psi$。因种子坐标原样出现，按 981 的左逆及 967 式 (5)，有
$$
 \|g(z^0)\|\le M^{O(1)}\tau,\qquad
 \|v\|\le M^{O(1)}\|Dg(z^0)v\|.
$$
选绝对行列式最大的 $r$ 行。换行给出所选雅可比逆的 $M^{O(1)}$ 界，用初始逆作压缩映射即得附近的正则实根。这里直接对 $g$ 迭代，未在求根前清分母。若 $r=0$，直接取无变量输出。此根给出的中段三点行列式绝对值 $D'$ 与真值之比趋于一，故
$$
                         \log(1/D')\ge m^{1-o(1)} .                 \tag{3}
$$

<a id="degrees"></a>

## 3　展开叶数只在代数界中出现

求根后把每个向量改写为未归一的整系数多项式叉积。各分量次数至多 $q$，系数绝对值之和至多 $2^{q-1}$，因为每个内部节点至多引入因子二。所选 $r$ 条关联清分母后次数至多 $2q$，系数和至多 $\exp(O(q))$。根处所有分母非零，故清分母保持正则，不需要这些分母在原点附近有较好下界。行列式写成商，两项次数至多 $3q$，系数和至多 $\exp(O(q))$。

用 1306 的形变计算，允许次数上界 $d=4q+2$ 与系数和上界 $\exp(O(q))$ 分开。添加一个倒数变量后，取
$$
           B_0=(d+1)^{r+1},\qquad L_0=(r+2)d .
$$
每行清分母矩阵的系数和至多 $\exp(O(q(1+L_0)))$。取行列式再用倒数根界，
$$
     \log(1/D')\le O(B_0(\log(2B_0)+q(1+L_0)))
                          \le (Cq)^{r+C}.
$$
与 (3) 合并即得 (1) 在上述深度范围内的结论。深度更大时 (2) 自动成立。

<a id="english"></a>

## English proof

Assume the planar obstruction of 1311. Generate its early critical graph by a program starting at $s$ point or row seeds, using two previously known neighbors at prescribed incidences with abscissa or slope gaps at least $\omega$. Reuse is unrestricted. Let $h$ be depth and $q$ the largest number of leaves, counting repetitions after unfolding the dependencies of one output. For $h\le\log^2(2m)$, inequality (1) holds with an absolute constant $C$. For arbitrary depth, (2) holds. The program is combinatorial and need not compute the actual perturbed coordinates exactly.

Add the four frame points as seeds, skipping their original generation steps. In the normalized charts of 759 at most $r\le2s$ seed coordinates are free. At each gate use a cross product and normalize immediately. On the true neighbors the chosen denominator is bounded below by an inverse power of $A$ by the original gap and the frame change, and the output is within $A^{O(1)}\tau$ of the target. On neighborhoods of inverse power radius the first two derivatives have power bounds. With $M=A^{C_0(1+h)}$ for sufficiently large fixed $C_0$, the full map $\Psi$ on a seed neighborhood of inverse power radius in $M$ has first and second derivatives bounded by powers of $M$ and error $M^{O(1)}\tau$ at the true seeds. Indeed first derivatives multiply by a fixed power of $A$ per layer. Second derivatives obey the same bound applied to the previous second derivative plus the square of the previous first derivative. Each gate has bounded arity in the maximum norm. By 1311 the required powers of $M$ times $\tau$ are negligible against the chosen middle determinant.

Apply 981 and (5) of 967 to the normalized incidence equations $g=f\circ\Psi$. The seed coordinates occur unchanged. The differential has a power-bounded left inverse in $M$. Maximize the absolute determinant of $r$ rows, then contract using the initial inverse as in 967. This works directly on the normalized rational equations before clearing any denominators. For $r=0$ simply use the generated vectors. The nearby regular root gives a nonzero middle determinant of magnitude $D'$ satisfying (3).

Now use raw integral cross products. Each component has degree at most $q$ and coefficient one-norm at most $2^{q-1}$. Cleared equations have degree at most $2q$ and coefficient norm $\exp(O(q))$. Clearing preserves regularity since the denominators do not vanish at the root. The evaluated determinant is a quotient of polynomials of degrees at most $3q$ with the same norm bound up to constants in the exponent. Apply the deformation in 1306, using $d=4q+2$ and the separate coefficient norm bound. With the reciprocal variable the matrix has size $B_0=(d+1)^{r+1}$ and $L_0=(r+2)d$ reduction steps suffice. The logarithmic height is $O(B_0(\log(2B_0)+q(1+L_0)))\le(Cq)^{r+C}$. The reciprocal root bound and (3) give (1). Since $q\le2^h$, (2) follows for these depths and is immediate at greater depths. $\square$
