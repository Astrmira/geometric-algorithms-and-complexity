# 1830　两坐标可同时运动，首次弯曲前的横坐标求值秩必须达到行长的主幂

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [局部弧](1829_detecting_bending_by_local_arcs_at_low_polynomial_evaluation_rank.md#main) · [按点追踪斜率](1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md#main) · [秩的阈值](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md#main) · [幂次判据](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) · [核验](../experiments/handbook_20261223/local_arcs_and_moving_horizontal_coordinates.py) · [English proof](#english)

<a id="main"></a>

## 1　只检查每条行自己的横坐标

给 $N$ 个标号，每个 $p$ 有实形式幂级数 $X_p(T),Y_p(T)$，系数记作 $X_j(p),Y_j(p)$，$x_p=X_0(p)$。给出有限多行，行内 $x_p$ 互异。行 $r$ 有整数层 $\ell=\ell_r\ge1$，斜率、截距级数 $s_r(T),a_r(T)$ 任意。要求在本行
$$
       Y_p(T)-s_r(T)X_p(T)-a_r(T)=O(T^\ell).
$$
令 $f_r(p)$ 为左侧的 $T^\ell$ 系数。每条直线含至多 $B_r$ 个 $(x_p,f_r(p))$。令 $I$ 为关联总数，$b_p$ 为同一层中包含 $p$ 的最多行数，$Z=\lceil\log_2(16N)\rceil$。定义
$$
  H_r(d)=\operatorname{rank}\{\text{总次数至多 }d\text{ 的多项式在 }
       (X_0(p),\ldots,X_{\ell-1}(p)),\ p\in r\text{ 上的求值}\}.
$$
只看首次弯曲前的横向系数，**不含本层的 $X_\ell$**。不限制斜率系数的秩、层数或空层间距。

**定理。** 取充分大的绝对常数 $C$，令
$$
      E=\left\lceil \exp(C\sqrt{\log(2N)\log\log(4N)})\right\rceil .
$$
则
$$
        \boxed{\quad I\ll Z^3\sum_p b_p+ E\sum_r B_r H_r(E).\quad}      \tag{1}
$$
每行可以先任取子集，然后按子集重新计算所有量。

例如 [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#main) 中的幂次规模 $N,J=m^{h+o(1)},\ I=m^{h+1+o(1)}$，$h$ 固定，行长至多 $m^{1+o(1)}$。若用这样的精确级数生成，$\max b_p,\max B_r\le m^{o(1)}$，则对任意固定 $\eta>0$，满足 $H_r(E)\le m^{1-\eta}$ 的行合计只有 $m^{h+1-\eta+o(1)}$ 或更少次关联（$0<\eta<1$）。只须把 (1) 用于这些行。因而几乎所有关联所在行的秩都要达到 $m^{1-o(1)}$。

特别地，若一行之前的全部横向系数是同一个实参数的有理函数，共用分母，分子分母次数至多 $D$，则 $H_r(E)\le DE+1$，因为每个求值行可乘该处分母的 $E$ 次幂。这排除了 $D\le m^{1-\eta}$ 的统一方案。还允许没有参数式而直接检验秩。相较 [1820](1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md#main)，本条件在行内检验横坐标，另一条件在点上检验斜率，二者独立使用。

## 2　让两个新坐标都只依赖严格较早的坐标

设 $I>0$。从 $X_0$ 开始，第零步加入 $Y_0$，以后第 $i$ 步同时加入 $X_i,Y_i$，直到最大层。记 $U_i$ 为该步后的整个前缀，$U_{-1}=X_0$，$\mu(p)=\deg(p)/I$，只考虑正质量点。取 $d_j=j+1,\ \lambda_j=2^{j-1}$，$0\le j\le Z$。对 $U_i$ 的次数 $d$ 求值秩记作 $r_i^d(S)$，取
$$
             p_i^j=\min_S\big(r_i^{d_j}(S)-\lambda_j\mu(S)\big)
$$
及按包含最大的极小化集 $T_i^j$。由 [1511 第 2 节](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md#main)，秩次模及增加列不降低商秩，故 $T_i^j$ 随 $i$ 缩小，$p_i^j$ 不减且介于 $-\lambda_j,0$ 之间。这些性质不要求每步只加一列。$T_i^0$ 为空。删去质量小于 $1/(8N)$ 的标号的关联，损失至多 $I/8$，余点总在 $T_i^Z$ 内。对余点 $j_i(p)=\min\{j:p\in T_i^j\}$ 非降。

对某一新坐标 $z$，单独在 $T=T_i^j$ 上取所有关系
$$
               P(U_{i-1})+z Q(U_{i-1})=0,\qquad
                   \deg P\le d_j,\quad\deg Q\le d_{j-1}.              \tag{2}
$$
这里另一新坐标也不进入 $P,Q$。记 $F$ 为 $T\setminus T_{i-1}^{j-1}$ 中所有这些 $Q$ 都为零的点。由左端在 $T$ 上的求值可线性读出 $Q|_F$，且不含 $z$ 的旧求值空间在核中，故
$$
   p_i^j-p_{i-1}^j
       \ge r_i^{d_j}(T)-r_{i-1}^{d_j}(T)
       \ge r_{i-1}^{d_{j-1}}(F)\ge\lambda_{j-1}\mu(F).
$$
末步将 $F$ 添到 $T_{i-1}^{j-1}$。按两个新坐标分别求和，所有 $F$ 的质量和至多 $4Z$。删去被计入超过 $32Z$ 次的点，损失至多 $I/8$。对每个 $(i,j,z)$，一条一般关系可在所有能取非零分母的点同时做到这一点。

在各余点把 $j_i$ 跳变的步，以及未跳变但落在相应 $F$ 的步称作例外，至多 $33Z$ 步。在其他步，两坐标均有 (2) 给出的有理式 $g=-P/Q$，本点分母非零。同一点同一步的选择对所有行相同。若行层本身在本点例外，直接按 $33Z\sum_p b_p$ 计数。

## 3　先按退出时刻分组，再给每次关联一条局部弧

固定行 $r$ 和 $\ell$。在这条行的保留点按每个 $j=1,\ldots,Z$ 首次退出 $T_i^j$ 的步分组，只看 $-1\le i\le\ell-1$，始终未退记为 $\ell$。元组按字典升序排。每组 $A$ 从第 $-1$ 步至第 $\ell-1$ 步共享所有归属关系。本层在所留点非例外，故 $j_\ell=j_{\ell-1}$ 在组内相同。

记 $W=U_{\ell-1}$。在行上 $W$ 的每个纵向坐标均是此前及同期横向坐标的仿射函数。对 $A$ 在 $W$ 上的求值秩记作 $r_A(d)$，则
$$
                  \sum_A r_A(d)\le H_r(d+Z(Z+1)).                    \tag{3}
$$
事实上每个 $T_i^j$ 在对应求值中是闭的，表外点不在表内求值行的线性张成中，否则添入它会严格减小目标。对每个实际退出时刻选一条次数至多 $d_j$ 的消失式，在该组处处非零，乘起来在本组不为零，在字典序更晚的组全为零。乘到各组求值基上，逐组限制即得 (3)。这里使用了 $W$ 内所有变量均可沿本行仿射代回横向系数。

本层用两份 (2) 代入
$$
            f_r=Y_\ell-\sum_{j=0}^{\ell}s_{r,j}X_{\ell-j}-a_{r,\ell},
$$
得到 $W$ 的有理式，分子分母次数至多 $t=3(Z+1)$，在 $A$ 上分母非零。对 $W(A)$ 上的 $X_0,f_r$ 用 [1829 定理 1](1829_detecting_bending_by_local_arcs_at_low_polynomial_evaluation_rank.md#main)。复直线的限额仍为 $B_r$，因为通过两个不同实点的复直线在实平面上给一条实直线。令 $E_0$ 为该定理在 $N$ 处的因子。在本组除去至多
$$
                       B_r E_0 r_A(tE_0)
$$
项，其他各项有一条局部弧，使 1829 式 (2) 的两阶导数行列式非零。由 (3) 及放大 $C$，全行损失至多 $B_r E H_r(E)$。

在每条所得弧上，组内成立的所有次数至多 $t$ 的消失式都恒成立。特别地，所有早于 $\ell$ 的仿射卷积关系恒成立。对该点每个更早的非例外步，(2) 的等式在全组成立，分母在该点非零，因此在弧上可直接求导。本层则用 (2) 的有理式把弧延长到新坐标，仍以本点的实际值为起点。

## 4　行内求导，逐点数非零首项

对一条这样的弧，撇号表示沿弧对独立变量 $\xi$ 求导，在 $\xi=0$ 取值。保留 $T$ 至本行的层，考察
$$
                \Delta(T)=X'(T)Y''(T)-X''(T)Y'(T).
$$
从 $Y$ 减去 $s_r(T)X(T)+a_r(T)$ 不改 $\Delta$，因为这些行系数沿弧固定。由第 3 节的恒等式，
$$
          [T^i]\Delta=0\ (i<\ell),\qquad
          [T^\ell]\Delta=X_0'f_r''-X_0''f_r'\ne0.                  \tag{4}
$$
这一步没有对斜率系数的个数付费。

现在固定原标号 $p$。把 $X_0$ 与该点全部例外步的坐标作为自由坐标，数目 $a\le1+66Z$。设它们的一、二阶导数分别为 $v,w$。所有非例外步按 (2) 的既定公式往下传，链式法则使每个一阶导数为 $L(v)$，每个二阶导数为 $L(w)+Q(v)$，$L$ 线性，$Q$ 齐次二次。这些表达式逐点固定。对一条较早停止的弧，后面未用的自由参数可全填零，形式上继续传递，不影响 (4)。

因此 $\Delta$ 的每个系数都是 $v_iw_j$ 与 $v_i v_j v_k$ 的线性组合。每个仍出现的层在该点各选一行及其弧，按层序将相应系数在这些参数上求值，由 (4) 得对角非零的三角阵。层数至多 $a^2+\binom{a+2}3=O(Z^3)$。乘以 $b_p$ 后对点求和，加上所有损失，吸收 $I/4$，即得 (1)。$\square$

**适用边界。** 这里用的是精确系数关系。只知道一批实点接近直线且误差相差很多个量级，尚不能据此得到共同的形式级数。因此 (1) 约束这类构造途径，未改变一般弱网的主幂。

---

<a id="english"></a>

# 1830　Horizontal coefficients must span almost all row functions before first bending

There are $N$ labels $p$ with real formal series $X_p(T),Y_p(T)$ whose coefficients are denoted by $X_j(p),Y_j(p)$. Each of finitely many rows $r$ has distinct $x_p=X_0(p)$, an integer layer $\ell=\ell_r\ge1$ and arbitrary slope and intercept series $s_r(T),a_r(T)$ such that
$$
             Y_p(T)-s_r(T)X_p(T)-a_r(T)=O(T^\ell)
$$
on that row. Denote the coefficient of order $\ell$ on the left by $f_r(p)$. Any line contains at most $B_r$ of the pairs $(x_p,f_r(p))$. Let $I$ count incidences, $b_p$ be the maximum number of rows through $p$ in one layer and $Z=\lceil\log_2(16N)\rceil$. Write $H_r(d)$ for the evaluation rank of polynomials of total degree at most $d$ on
$$
                       (X_0(p),\ldots,X_{\ell-1}(p)),\quad p\in r .
$$
This omits the current layer's $X_\ell$. There is no restriction on the rank of slope coefficients, the number of layers or the gaps between them.

**Theorem.** For sufficiently large absolute $C$, put $E=\lceil\exp(C\sqrt{\log(2N)\log\log(4N)})\rceil$. Then
$$
                 I\ll Z^3\sum_p b_p+E\sum_r B_r H_r(E).              \tag{1}
$$
Arbitrary subsets may be taken in the rows before calculating these quantities.

For example at the power scales of [1818](1818_every_power_threshold_is_equivalent_to_a_sparse_table_of_concave_chains.md#english), $N,J=m^{h+o(1)},\ I=m^{h+1+o(1)}$ with fixed $h$, row sizes at most $m^{1+o(1)}$ and $\max b_p,\max B_r\le m^{o(1)}$, rows with $H_r(E)\le m^{1-\eta}$ contribute at most $m^{h+1-\eta+o(1)}$ incidences for any fixed $0<\eta<1$. Apply (1) just to those rows. Thus almost all incidences require rank $m^{1-o(1)}$ on their rows. A common-denominator rational parametrization of all earlier horizontal coefficients on a row by a single scalar, of degrees at most $D$, gives $H_r(E)\le DE+1$ by clearing denominators. Uniform $D\le m^{1-\eta}$ is excluded. This tests horizontal data within each row, complementing the slope test at each site in [1820](1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md#english).

**1. Two new coordinates from the strict past.** Assume $I>0$. Start at $U_{-1}=X_0$, append $Y_0$ at step zero, then append $X_i,Y_i$ together through the last layer, writing $U_i$ for the resulting prefixes. Give the positive degree labels masses $\mu(p)=\deg(p)/I$. Put $d_j=j+1,\ \lambda_j=2^{j-1}$ for $0\le j\le Z$. With $r_i^d(S)$ denoting polynomial evaluation rank on $U_i(S)$, use
$$
           p_i^j=\min_S(r_i^{d_j}(S)-\lambda_j\mu(S))
$$
and the largest minimizer $T_i^j$. By [1511, Section 2](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md#english), submodularity and monotonicity of quotient rank under appending columns give shrinking $T_i^j$ in $i$ and nondecreasing minima between $-\lambda_j$ and zero. The argument allows multiple columns. $T_i^0$ is empty. Ignore labels of mass below $1/(8N)$ at cost at most $I/8$. All retained labels are always in $T_i^Z$, and $j_i(p)=\min\{j:p\in T_i^j\}$ is nondecreasing.

For each new coordinate $z$ separately consider on $T=T_i^j$ all relations
$$
             P(U_{i-1})+z Q(U_{i-1})=0,\qquad
                  \deg P\le d_j,\quad \deg Q\le d_{j-1}.           \tag{2}
$$
Neither new coordinate occurs in $P,Q$. Let $F$ consist of labels in $T\setminus T_{i-1}^{j-1}$ where every such $Q$ vanishes. The evaluation of the left side on $T$ determines $Q|_F$ linearly, with the old evaluation space in the kernel. Hence
$$
 p_i^j-p_{i-1}^j\ge r_i^{d_j}(T)-r_{i-1}^{d_j}(T)
          \ge r_{i-1}^{d_{j-1}}(F)\ge\lambda_{j-1}\mu(F),
$$
the last inequality by adding $F$ to $T_{i-1}^{j-1}$. Summing separately for the two coordinates costs at most $4Z$ in total mass of these $F$. Ignore labels counted more than $32Z$ times at cost at most $I/8$. For each $(i,j,z)$ take a general relation, attaining a nonzero denominator wherever possible.

Call a step exceptional at a remaining label if $j_i$ jumps or, without a jump, the label belongs to a corresponding $F$. There are at most $33Z$ such steps. Otherwise both coordinates are given there by fixed functions $g=-P/Q$ of strictly earlier coordinates, regular there and common to all rows through the label. Pay $33Z\sum_p b_p$ for incidences exceptional at the row's own step.

**2. Exit times and arcs.** On a row $r$ group retained labels by the tuple of first exits from $T_i^j$ for $j=1,\ldots,Z$, considering only $-1\le i\le\ell-1$ and using $\ell$ for no exit. Order tuples lexicographically. Each group $A$ has identical memberships through $\ell-1$, and the same $j_\ell=j_{\ell-1}$ by retention. Put $W=U_{\ell-1}$. On this row every vertical coordinate in $W$ is affine in the horizontal ones by the lower order equations. For evaluation ranks on $W(A)$,
$$
                      \sum_A r_A(d)\le H_r(d+Z(Z+1)).               \tag{3}
$$
Each $T_i^j$ is closed in its evaluation representation, since adding a label in the span would strictly improve the objective. For each actual exit take a polynomial of degree at most $d_j$ vanishing on the corresponding set and nonzero throughout the group. Their product is nonzero there and zero on every later group. Multiply bases in the groups by these products and restrict successive groups to prove (3), substituting affine expressions for the vertical coordinates.

Substituting the two current relations into
$$
                 f_r=Y_\ell-\sum_{j=0}^\ell s_{r,j}X_{\ell-j}-a_{r,\ell}
$$
gives a rational function of $W$ of degrees at most $t=3(Z+1)$ with denominator nonzero on $A$. Apply [1829, Theorem 1](1829_detecting_bending_by_local_arcs_at_low_polynomial_evaluation_rank.md#english) to $X_0,f_r$ on $W(A)$. The same line cap holds over the complex numbers since two distinct real images determine a real line. With $E_0$ the factor in that theorem at $N$, except at most $B_r E_0r_A(tE_0)$ labels, there is a local arc with nonzero determinant of first and second derivatives for $X_0,f_r$. By (3) and increasing the absolute constant in $E$, the whole row costs at most $B_r E H_r(E)$ exceptions.

Every identity on the group of degree at most $t$ holds on the arc. This includes all earlier affine convolution equations. At each earlier step nonexceptional for the current label, its equations (2) hold on the entire group and the denominators are nonzero at the label. Thus these functions can be differentiated along the arc. At the current step extend the arc by the two rational functions in (2), starting at the actual label coordinates.

**3. Counting leading terms at a site.** Use primes for derivatives along such an arc, evaluated at its origin. Keep the separate variable $T$ through the row's layer and put
$$
                     \Delta(T)=X'(T)Y''(T)-X''(T)Y'(T).
$$
Subtracting $s_r(T)X(T)+a_r(T)$ from $Y$ leaves the determinant unchanged because the row coefficients are fixed on the arc. Thus
$$
        [T^i]\Delta=0\quad(i<\ell),\qquad
        [T^\ell]\Delta=X_0'f_r''-X_0''f_r'\ne0.                       \tag{4}
$$

Now fix $p$. Use $X_0$ and all coordinates added at exceptional steps there as free coordinates, at most $a=1+66Z$ of them. Let their velocities and accelerations be $v,w$. The fixed relations at other steps and the chain rule express each velocity as $L(v)$ and acceleration as $L(w)+Q(v)$ with $L$ linear and $Q$ homogeneous quadratic, fixed at that label. For an arc stopping earlier one may pad unused free parameters by zero and continue these expressions formally without changing (4).

Every coefficient of $\Delta$ is therefore a linear combination of $v_iw_j$ and $v_iv_jv_k$. Choose one row and arc for each retained layer at $p$. Evaluate the corresponding coefficients on these parameters in layer order. By (4) the matrix is triangular with nonzero diagonal. The number of layers is at most $a^2+\binom{a+2}3=O(Z^3)$. Multiply by $b_p$, sum over labels, add all losses and absorb $I/4$ to get (1). $\square$

These are exact coefficient identities. A real table of approximate lines with widely separated errors need not provide such common series. The result restricts this construction method and leaves the general weak-net exponent open.
