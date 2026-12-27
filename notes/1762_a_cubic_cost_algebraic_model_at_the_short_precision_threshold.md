# 1762　近似点线表的代数模型，同时达到密度倒数三次方成本和短精度门槛

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [不平衡传播](1657_generating_an_unbalanced_incidence_table_from_one_balanced_block.md#main) · [原来的精度门槛](1658_precision_for_unbalanced_incidence_tables_and_an_invariant_of_seven_points.md#main) · [短方程](1761_a_short_initial_subsystem_at_the_optimal_activation_depth.md#main) · [弱网中的消元](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) · [七点应用](1763_a_one_third_logarithmic_deficit_for_hereditary_seven_point_obstructions.md#main) · [English proof](#english)

<a id="main"></a>

给一个两向都有割线区间表示的简单关联图，两侧各 $N,J$ 个标号，至少 $\Delta I$ 条旗。记
$$
 I=(NJ)^{2/3},\quad a=\min(I/N,I/J),\quad m=\max(I/N,I/J),\qquad
 D=1+\log\log(4a)+\log m/\log a,\quad 0<\Delta\le1 .
$$
另给一份仿射近似画法，坐标为实数或复数，模至多 $B$，每条指定旗满足 $|y-sx-b|\le\tau$。同行横距、同束斜率差的模均至少 $\omega\in(0,1]$，$B\ge 8(N+J)/\omega$。不要求任意两侧内标号均相距 $\omega$。

**定理。** 有绝对 $C$，若
$$
            a\ge\max\{(C/\Delta)^C,(\log(4m))^{1000}\},
                  \qquad \tau\le B^{-2CD},                         \tag{1}
$$
则存在仅依赖图、割线表示与参数的诱导子图，两侧及边数分别至少为 $c\Delta^3 N,c\Delta^3 J,c\Delta^4 I$。可用实际四点或对偶四点为标架归一，变换与逆的范数至多 $B^C$，每列按原来最大模分量归一。在这个图内有一份代数模型，逐坐标误差至多 $B^{CD}\tau$。实输入可取实模型。写
$$
                  \boxed{W=\exp\big(C(\Delta^{-3}+D)\big)} .        \tag{2}
$$

* 归一模型的共同数域次数至多 $\exp(C\Delta^{-3})$。
* 对有定义的固定复杂度整系数有理式，每个非零模型值的模在 $[e^{-W},e^W]$ 中。$C$ 可随预定的复杂度增大。
* 模型的全部指定旗残差至多 $B^{CD}\tau$。若此量小于 $e^{-W}$，则全部指定关联精确成立。送回原仿射图的移动量也至多 $B^{CD}\tau$。

[1658](1658_precision_for_unbalanced_incidence_tables_and_an_invariant_of_seven_points.md#main) 在这个精度下使用密度倒数的未指定高次幂。[1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) 针对弱网中误差极小的图取得了三次方。这里将三次方用于一般分离表，且保留 (1) 的精度。模型在达到精确化条件以前可以只满足选中的方程。

## 1　同时切两段，在最小尺度保住相对密度

必要时对偶，使点数为 $a^2m$、行数为 $am^2$。取 $s=(A/\Delta)^A$，$A$ 为充分大的绝对常数，$s<a$。在原图同时作下列切分。

* 平衡段取 $s_i=s^{(5/4)^i}<a$。用 [1652](1652_simultaneous_secant_partitions_with_additive_cost_on_common_refinements.md#main) 的两参数均为 $s_i$ 的切分，截尾参数 $K_0+10i$。
* 不平衡段从 $u_j=a^{1+j/4}\le m$ 起，另添原图作根。完全用 [1657 第 2 节](1657_generating_an_unbalanced_incidence_table_from_one_balanced_block.md#main) 的单向切分，截尾参数 $K'_j=K_0+10\log(2+j)$。每一行的保留边在同一层只去一个块。

保留集取交，按当前和更高层全部名字一起分组。切分损失为 $O(I/s+I/a)+O(e^{-K_0/2}|E|)$。在不平衡段第 $j$ 层点副本数为 $O(K'_j I/u_j)$。在平衡段第 $i$ 层两侧副本总数为 $O((1+i)I/s_i)$。后者对点还须加上全部单向切分的段数 $O(I/a)$，已吸收。确实各层均可用 1652 第 2 节的同一参数顺序，单向切分只分割点的邻行序列，故这个增量只加一次。

同时剥低度。根和不平衡段各门槛同 1657，行只按 $c_0\Delta a$ 剥一次，点在根按 $c_0\Delta m$，第 $j$ 层按 $c_0\Delta u_j/(2+j)^3$。平衡段两侧按 $s_i^{99/100}$，最底层另按 $c_0\Delta s$。损失共至多
$$
                        C_1 c_0\Delta I+C_2 I s^{-1/100}.
$$
取 $K_0$ 大、$c_0$ 小、$A$ 大，保留至少半数旗。取任一余旗所在的嵌套链。最底块有 $n_0\le C s^3$ 个顶点，最小度至少 $c_0\Delta s$。这一步避开先截出一张旗数仅有 $\Delta^4 a^4$ 量级的表再重新估计密度。

在平衡段每层两侧至多为 $s_i^{3.01}$，最小度至少 $s_i^{.99}$。不平衡段的第一层尺度为 $a$，有相同上下界。按 [1686 第 2 节](1686_a_cubic_seed_bound_for_two_sided_secant_incidence_graphs.md#main)，从最底层任一侧 $s^{2.7}$ 个已知顶点出发，每层两轮可使下一层同侧已知数达到对应 $2.7$ 次幂。若要换侧，在尺度 $a$ 再走一轮，已知点数也可达 $a^{2.7}$。在尺度 $a$ 由已知比例 $\ge a^{-0.3}$ 再用 1657 式 (3) 两次，点侧已知比例超过 $a^{-0.2}$，可以进入其第 3 节的归纳。到根从根的实际最小度迭代 $y\ge c\Delta^{3/2}\sqrt x$，两侧各得到至少 $c'\Delta^3$ 比例，再一轮得到至少 $c''\Delta^4 I$ 条内部旗。总计 $O(D)$ 轮。取已知标号在原图的诱导子图。

## 2　在小表内取短清单

最底块内最大化 $e(U)/|U|^{11/10}$ 取 $H$，$n=|H|,\ d=|E(H)|/n$。由 [1703 第 1 节](1703_a_subpower_of_the_double_logarithm_in_the_planar_weak_net_upper_bound.md#main) 的计算
$$
     d\ge(c_0/2)\Delta s(n/n_0)^{1/10},\qquad
     M=1+n/d^3\le C_3\Delta^{-3},\qquad n\gtrsim d^3 .
$$
因而 $A$ 充分大时 $n\le d^4$，且有一侧至少 $s^{2.7}$ 个顶点。以 $Y=1+\log\log(4n)$，有 $Y=O_A(1+\log\log(4/\Delta))$ 及 $Y=O(D)$。

在 $H$ 上，按 1703 第 2 节可取实际四点标架，使归一旗方程 $f$ 在原坐标 $z^0$ 满足
$$
                  \|v\|\le B^{C_4Y}\|Df(z^0)v\| .                  \tag{3}
$$
此处说明 $A$ 可以固定。若不能同时固定 $A$ 和该局部结论所需的误差倍数、变换及 (3) 中的常数，就取它们都趋于无穷的反例列。沿此列 $\log(1/\Delta)=o(\log s)$，上式的规模计算给出 $n=s^{3+o(1)},d=s^{1+o(1)}$。按该节截高次、取双侧比例满足 $11/20$ 的子表，得到两侧 $s^{3+o(1)}$ 个顶点、$s^{4+o(1)}$ 条旗，最大度 $s^{1+o(1)}$。[1655](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#main) 以半径 $\omega/4$、盘重数一适用，因为局部要求的 $B$ 只需增大至 $B^{O(1)}$，且 $-\log\tau/(Y\log B)$ 可以要求趋于无穷。由此子表沿 $H$ 用 $O(Y)$ 轮传播微分界即有 (3)，矛盾。故以下固定一组绝对常数，再在 (1) 中取更大的 $C$。

取 [1761](1761_a_short_initial_subsystem_at_the_optimal_activation_depth.md#main) 的 $P,S,h_0,h$。把四个标架点当常数，余下自由种子坐标数 $r\le2S$。用按最大模分量归一的叉积依次读出 $H$，记映射为 $\Psi$，$g=f\circ\Psi$，$g_0$ 只取 $P$ 内的旗。在实际种子坐标处，[1687 第 3 节](1687_anchoring_the_large_table_after_a_short_seed_construction.md#main) 的链式法则及 (3) 给出
$$
       \|g\|\le B^{O(Y)}\tau,\qquad
       \sigma_{\min}(Dg)\ge B^{-O(Y)} .
$$
半径 $B^{-C_5Y}$ 内的一二阶导数至多 $B^{O(Y)}$。若 $P=H$ 取 $r_1=0$，否则 $Dg_0$ 低于 $B^{-C_6Y}$ 的右奇异值数满足
$$
                    r_1\le C_7(M^{19/20}+M/Y^2).                  \tag{4}
$$
事实上将这些方向用 $D\Psi$ 送到 $P$ 上保留了种子分量，范数不减。旗微分在每个端点的任意两行的行列式模至少 $B^{-O(1)}$，如 [1696 第 2 节](1696_selecting_short_equations_before_eliminating_the_remaining_seed_directions.md#main)，由邻居间距、近关联和最大分量图得到。读出位置的变化至多 $B^{O(Y)}\tau$，可略。标架点处补两个零变化量。以 $B^{O(1)}$ 代替 $B$ 用 1761 式 (2)，并用 $r\le2S$，即得 (4)。

## 3　分两次取最大子式，避免相乘所有主元

对 $Dg_0$ 先限制到前 $r-r_1$ 个大右奇异方向，取绝对行列式最大的 $r-r_1$ 行。所有限制后的行都由所选行以模至多一的系数表出。故所取方阵的最小奇异值至少为 $B^{-O(Y)}$，仅损失行数乘列数的平方根。恢复原列后，选中行矩阵的非零奇异值只会增大。

再在这些完整行的核上限制 $Dg$，同法补 $r_1$ 行。用核与其正交补作坐标，所得方阵呈两块下三角形，对角两块逆范数及另一块范数均至多 $B^{O(Y)}$。故全逆也只需 $B^{O(Y)}$。零维块略去。这样无需把 $r$ 个逐次距离相乘。

按 1687 的压缩映射有距离至多 $B^{O(Y)}\tau$ 的正则根。$r=0$ 时直接读数。继续第 1 节各轮，用相同标架和每列最初的归一分量，误差每轮至多乘 $B^{O(1)}$ 再加 $B^{O(1)}\tau$。故全部误差、归一旗残差及回到原图的移动量均至多 $B^{O(D)}\tau$。

## 4　高度

只用种子变量，清分母后前 $r-r_1$ 个方程取严格超过总次数的整数 $q_i\le 2^{O(1+h_0)}$，后 $r_1$ 个取 $q_i\le2^{O(1+h)}$。于是由 1761 式 (1) 和 (4)，
$$
 \log\prod_i q_i
   \lesssim S(1+h_0)+r_1(1+h)
   \lesssim M+M^{19/20}Y+1\lesssim_A\Delta^{-3}.
$$
再传播的轮数只进入待测分子分母的次数和对数系数和上界 $2^{O(D)}$。按 [1696 第 3 节](1696_selecting_short_equations_before_eliminating_the_remaining_seed_directions.md#main) 将各个方程变成 $s'X_i^{q_i}=F_i(X)$，在阶数 $\prod_i q_i$ 的乘法矩阵上消元。由正则分支取最低非零系数，坐标域次数至多 $\prod_i q_i$，可对分离各共轭的整系数线性组合使用同一矩阵。对分子分母分别用双向根界，所得 $\log W=O(\Delta^{-3}+D)$。这给出 (2)。每条归一旗可作一次这样的检验，因此满足精确化门槛时残差均为零。$\square$

<a id="english"></a>

## A cubic cost algebraic model at the short precision threshold

A simple two-sided secant graph has part sizes $N,J$ and at least $\Delta I$ edges, $I=(NJ)^{2/3}$, $0<\Delta\le1$. Let $a,m$ be the smaller and larger of $I/N,I/J$, and $D=1+\log\log(4a)+\log m/\log a$. A real or complex affine drawing has coordinates of modulus at most $B$, with $|y-sx-b|\le\tau$ on every specified edge. On each row the first coordinates and in each pencil the slopes have pairwise gaps at least $\omega\in(0,1]$, with $B\ge8(N+J)/\omega$.

**Theorem.** Under (1) there is an induced subgraph, chosen from the graph, secant representations and parameters alone, of part sizes and edge count at least $c\Delta^3 N,c\Delta^3 J,c\Delta^4 I$ respectively. Use four actual points or four dual points as a projective frame with both transformation norms at most $B^C$, fixing a largest component of each original transformed column to one. In these charts an algebraic model over a common field of degree at most $\exp(C\Delta^{-3})$ has coordinate errors and specified residuals at most $B^{CD}\tau$. It can be real for real data. For $W$ in (2) every defined nonzero value of an integer rational expression of fixed complexity on the model has modulus in $[e^{-W},e^W]$, adjusting $C$ for the complexity. If $B^{CD}\tau<e^{-W}$ the model satisfies all specified incidences. Back in the original affine plane the displacement is at most $B^{CD}\tau$.

**Proof.** Dualize if necessary to obtain $a^2m$ points and $am^2$ lines. Let $s=(A/\Delta)^A<a$ for a sufficiently large absolute constant $A$. Simultaneously cut the original graph at the following scales.

* Below $a$ use 1652 with both parameters $s_i=s^{(5/4)^i}<a$ and cutoff $K_0+10i$.
* Use the one-sided cuts of 1657 §2 at $u_j=a^{1+j/4}\le m$ with cutoffs $K'_j=K_0+10\log(2+j)$. Add the original graph as root. Each row stays in a single block at every one-sided scale.

Intersect retained edge sets and group by the tuple of names at the current and higher scales. Loss is $O(I/s+I/a)+O(e^{-K_0/2}|E|)$. At $u_j$ the point copy count is $O(K'_j I/u_j)$. At $s_i$ both parts together have $O((1+i)I/s_i)$ copies. Indeed the one-sided cuts use the common order of 1652 §2 and add only $O(I/a)$ intervals in total to the point counts. Simultaneously peel rows once at $c_0\Delta a$, points at the root at $c_0\Delta m$ and at $u_j$ at $c_0\Delta u_j/(2+j)^3$. At the balanced scales peel both parts at $s_i^{.99}$ and additionally at $c_0\Delta s$ at the bottom. The cost is at most $C_1c_0\Delta I+C_2 I s^{-.01}$. Keep at least half the edges by taking $K_0$ large, $c_0$ small and $A$ large. Follow any surviving edge. The bottom block has $n_0\le Cs^3$ vertices and minimum degree at least $c_0\Delta s$.

As in 1686 §2, at each balanced scale and at $a$ both part sizes are at most the scale to power $3.01$, and minimum degree at least the scale to power $.99$. Starting with $s^{2.7}$ known vertices of either part, two rounds per transition preserve exponent $2.7$. Switch sides once at $a$ if needed. From point fraction at least $a^{-.3}$, two steps of 1657 (3) give fraction above $a^{-.2}$. Apply 1657 §3 up to the root. Iteration of $y\ge c\Delta^{3/2}\sqrt x$ there gives fractions at least $c'\Delta^3$ and one more round gives at least $c''\Delta^4 I$ internal edges. The cost is $O(D)$ rounds. Take the subgraph induced by the known labels.

In the bottom block maximize $e(U)/|U|^{11/10}$ to obtain $H$ with $n$ vertices and $nd$ edges. As in 1703 §1,
$$
 d\ge(c_0/2)\Delta s(n/n_0)^{1/10},\quad
 M=1+n/d^3\le C_3\Delta^{-3},\quad n\gtrsim d^3.
$$
Thus $n\le d^4$ and one part has at least $s^{2.7}$ vertices for $A$ large. Put $Y=1+\log\log(4n)=O_A(1+\log\log(4/\Delta))=O(D)$.

The frame and the differential estimate (3) for the normalized edge equations $f$ on $H$ follow from 1703 §2 with 1655. Uniformity follows by contradiction. If no absolute choices of $A$, the local accuracy constant and the frame and inverse bounds work, take all of them tending to infinity along counterexamples. Then $\log(1/\Delta)=o(\log s)$, $n=s^{3+o(1)}$ and $d=s^{1+o(1)}$. Trimming high degrees and maximizing with two-sided exponent $11/20$ as there gives the subgraph required by 1655, of part sizes $s^{3+o(1)}$, edge count $s^{4+o(1)}$ and maximum degree $s^{1+o(1)}$. Use radius $\omega/4$ and multiplicity one. The local size parameter needs at most a constant power of $B$ and $-\log\tau/(Y\log B)$ can be required to diverge. Propagation through $H$ in $O(Y)$ rounds gives (3), a contradiction.

Take $P,S,h_0,h$ from 1761. Fix the frame points as constants. Read $H$ by normalized cross products from $r\le2S$ free seed coordinates by a map $\Psi$. Write $g=f\circ\Psi$, and restrict to edges of $P$ for $g_0$. By 1687 §3 and (3), at the true seeds $\|g\|\le B^{O(Y)}\tau$, $\sigma_{\min}(Dg)\ge B^{-O(Y)}$, and the first two derivatives are bounded by $B^{O(Y)}$ in a ball of radius $B^{-C_5Y}$. If $P=H$ take $r_1=0$. Otherwise the number $r_1$ of right singular values of $Dg_0$ below $B^{-C_6Y}$ satisfies (4). Indeed $D\Psi$ preserves the free seed coordinates on $P$. The determinants at each endpoint have modulus at least $B^{-O(1)}$ by the gaps and chosen chart as in 1696 §2, with changes of at most $B^{O(Y)}\tau$. Insert zero motions at fixed frame vertices. Apply 1761 (2) with a constant power of $B$, and $r\le2S$.

Restrict $Dg_0$ first to its top $r-r_1$ right singular directions. Select a maximum absolute minor of that size. Every restricted row is a linear combination of these rows with coefficients of modulus at most one, so the selected square matrix has least singular value at least $B^{-O(Y)}$. Restoring all columns can only increase the positive singular values. Restrict $Dg$ to the kernel of the selected full rows and repeat for $r_1$ more rows. In the corresponding orthogonal splitting the matrix is block lower triangular with both diagonal inverse norms and the off-diagonal norm at most $B^{O(Y)}$. The same bound applies to the full inverse. Empty blocks are omitted.

Contraction as in 1687 gives a regular root at distance $B^{O(Y)}\tau$. With no free seeds read directly. Each additional round costs a factor $B^{O(1)}$ on the accumulated error plus $\tau$, giving the claimed estimates.

After clearing denominators choose integer powers $q_i$ strictly above the respective degrees, at most $2^{O(1+h_0)}$ for the first $r-r_1$ equations and $2^{O(1+h)}$ for the others. Then
$$
 \log\prod_i q_i\lesssim S(1+h_0)+r_1(1+h)
              \lesssim M+M^{19/20}Y+1\lesssim_A \Delta^{-3}.
$$
The remaining rounds only affect the tested numerator and denominator, of degrees and logarithmic coefficient norms at most $2^{O(D)}$. Apply the deformation $s' X_i^{q_i}=F_i(X)$ of 1696 §3 with multiplication matrices of size $\prod_i q_i$. The lowest nonzero coefficient on the regular branch gives degree at most this size also for an integer linear combination separating conjugates. Applying root bounds to numerator and denominator gives $\log W=O(\Delta^{-3}+D)$. Apply the same test to each normalized edge to obtain exactness under the stated threshold. $\square$
