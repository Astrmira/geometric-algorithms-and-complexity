# 1417　多份不等价实坐标不能在太多同行元组上满足任何定次方程

2026-12-24 UTC · 手册第 2 问 · [随行变动的测试](1415_on_most_rows_the_directions_in_distinct_realizations_are_jointly_uniform.md#rows) · [母表相容性](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#separate) · [此前的射影匹配界](1322_sparse_local_agreement_and_field_generation_on_almost_every_line.md) · [English proof](#english)

<a id="main"></a>

## 1　任意实系数、任意给定度数、可近似成立

取 1416 第 1 节的图及参数 $m,B,\omega,g,L,\tau$。取固定 $k$ 份坐标，两两没有 1416 第 3 节给出的全图对应。即不存在范数和逆范数至多 $B^{C_0}$ 的同一变换，在全图点、线单位方向上把一份对到另一份、对应误差不超过 $B^{C_0 L}\tau$。第 $i$ 份实现的点横坐标和行斜率写成 $x_i(p),s_i(j)$。设
$$
         z(p)=(x_1(p),\ldots,x_k(p)),\qquad
         w(j)=(s_1(j),\ldots,s_k(j)).
$$

**定理 1。** 固定正整数 $k,h,d$。对每行 $j$ 自由选一个 $kh$ 元非零实多项式 $P_j$，每个变量次数至多 $d$，最大系数绝对值归一为一。则有仅依赖 $k,h,d$ 的 $C,\sigma>0$，充分迟时
$$
 \#\{(j,p_1,\ldots,p_h):j\sim p_a\ (1\le a\le h),\
               |P_j(z(p_1),\ldots,z(p_h))|\le B^{-C}\}
                           \le m^{3+h-\sigma}.                     \tag{1}
$$
允许有序元组内的重复。对偶成立，换成每一点及其上指定各行的 $w$。系数无高度、符号、数域或在不同行间一致的要求。结论也适用于每行至多 $m^{o(1)}$ 个已归一多项式的并，减小 $\sigma$ 即可。

这个结论只对**已有几份分离实现**时的联合坐标作限制。$k=1$ 时没有两两分离的要求。精确输入、$k=2$、$h=d=1$ 时包括 1322 的逐行实射影匹配情形。1322 还处理复数实现及规模极不平衡的表。

<a id="single"></a>

## 2　一次读取的证明

先证 $h=1$。若有 $m^{4-o(1)}$ 次满足 (1) 的关联，则只取这些边，使用 1416 所保证的分离和 1415 的逐行结论。要检查原多项式在新图里仍然是有效的非平凡测试。这里给出统一幂界。

对每份坐标，在给定行 $j$ 上将横坐标换为二元齐次变量，原支撑线由线性单射
$$
        T_i(a,b)=(a,s_i(j)a+q_i(j)b,b)
$$
参数化，其中 $q_i(j)$ 为截距。在换图后的支撑平面取任意正交标架。平衡变换乘 $T_i$ 在此标架内写成 $2$ 阶可逆矩阵 $M_i$。由 1412 引理 2 及 $T_i$ 的第一和第三坐标，
$$
               \|M_i\|,\|M_i^{-1}\|\le B^{C_1}
$$
可取绝对 $C_1$。把原 $P_j$ 按每变量次数 $d$ 补齐为 $k$ 对二元变量的多齐次式 $\widehat P_j$。作代换
$$
              Q_j(t_1,\ldots,t_k)
                 =\widehat P_j(M_1^{-1}t_1,\ldots,M_k^{-1}t_k).
$$
其系数最大绝对值在 $[B^{-C_2},B^{C_2}]$ 中，其中 $C_2$ 只依赖 $k,d$。上界由直接展开得，下界由代回 $M_i$ 得。

先把点精确放在其原支撑线上，横坐标保持不变。换图、归一后方向为 $t_i=M_i(x_i,1)/\|M_i(x_i,1)\|$。代入 $Q_j$ 只把原值乘以 $\prod_i\|M_i(x_i,1)\|^{-d}\le B^{kd C_1}$。真实邻点与这个点在原图差至多 $\tau$，平衡后再投影回支撑平面，所读出的单位方向与 $t_i$ 相差 $B^{O(1)}\tau$，取合适符号。再将 $Q_j$ 按最大系数归一。归一多项式在单位球上有统一导数上界，故每条保留边给出
$$
         |Q_j^{\rm norm}|\le B^{C_2+kd C_1-C}+O_{k,d}(B^{O(1)}\tau).
$$
取 $C>C_2+kd C_1+1$，右端趋零。这与 1415 式 (3) 矛盾，因为现在整张取出的图上都是小值。于是有固定正幂亏损。如果对所有固定亏损都失败，取依次小于 $1/r$ 的规模、度和窗口重数指数损失，$\tau\le B^{-r L}$、计数大于 $m^{4-1/r}$ 的失败例，合并成一列便是上述矛盾。这里的幂次及常数对图和所取多项式一致。

<a id="many"></a>

## 3　多次读取保持固定幂亏损

设结论对 $h-1$ 成立。将 $P_j$ 按最后 $k$ 个变量展开。任取一个含有绝对值一系数的系数多项式 $R_j$。若 $|R_j|\le B^{-C_{h-1}}$，由归纳假设，这样的前缀数乘最大度仍至多 $m^{3+h-\sigma_{h-1}+o(1)}$。否则特化前缀后按系数归一，最后一项须通过单次检验，取 $C_h=C_{h-1}+C_1'$，其中 $C_1'$ 是单次检验的阈值指数。

对每行给其邻居任意编号。固定前 $h-1$ 个编号后，特化多项式每行一个，故可在全图上使用第 2 节。不存在该前缀或已算在第一项中的行可填常数一。编号组合数至多 $m^{h-1+o(1)}$，总数界随即成立。对偶时将行作点，每个原点给出直线 $q=y-x s$，交换横坐标与斜率角色无额外损失。$\square$

## 4　定度代数关系的例子

给第 $i$ 份实现的一行四个标号，记交比的多项式分子、分母为
$$
        U_i=(d_i-b_i)(c_i-a_i),\qquad V_i=(d_i-a_i)(c_i-b_i)
$$
用各自的四个横坐标。每行任选一个 $k$ 元定次归一多项式 $R_j$。不计分母为零的元组时，使
$$
                      |R_j(U_1/V_1,\ldots,U_k/V_k)|\le B^{-C}
$$
成立的有序同行四元组总数至多 $m^{7-\sigma}$。清去分母后的系数范数有与原系数无关的正下界，因为各份的交比变量可独立取开区间的值，代入并清分母是固定维数中的单射线性映射。分母绝对值上界为 $4B^2$，只须固定增大 $C$。分母为零自身也能单列用 (1)。

这个推论限制多份**真实坐标实现之间**的代数关系。它没有把单个实现中所有交比的代数次数推到任意固定正幂，亦未取得后期条带的矛盾。[适用于后期重用的单份算术门槛](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english) 仍另有作用。

<a id="english"></a>

## English proof

Fix $k$ approximate real charts on the graph of Note 1416, with no pair agreeing globally at the tolerance there. On each row take an arbitrary real polynomial of individual degree at most $d$ in the $kh$ abscissae of an ordered tuple of $h$ designated points in the $k$ charts. Normalize the largest absolute coefficient to one. The count of tuples with value at most $B^{-C}$ in absolute value is at most $m^{3+h-\sigma}$ for some positive constants depending only on $k,h,d$. Repetitions and the dual test on slopes are allowed.

For one point retain all passing incidences. If their count is $m^{4-o(1)}$, reweight and balance on this subgraph. The charts remain in distinct classes by Note 1416. Parametrize each original row by the binary coordinates in Section 2. The matrix $M_i$ from these to orthonormal axes on the balanced supporting line and its inverse have norms bounded by an absolute power of $B$. Homogenize the test to degree $d$ in each pair and substitute the inverse matrices. Its new coefficient norm is between fixed powers of $B$ and their reciprocals by applying the substitution and its inverse. Exact placement at the designated abscissa changes evaluation after normalization only by factors bounded by fixed powers of $B$. The actual projected direction differs from the exact one by $B^{O(1)}\tau$. The normalized forms have bounded derivatives on unit balls. Thus a sufficiently large fixed $C$ gives vanishing values on every surviving incidence, contradicting (3) of Note 1415. Choosing a diagonal sequence of failures with all exponent losses tending to zero gives a uniform positive saving.

For longer tuples choose a coefficient polynomial in the first $h-1$ inputs having a coefficient of magnitude one. The induction hypothesis treats all prefixes where it is too small, at the cost of one maximum degree. For other prefixes specialize and normalize in the final input. Fixing the neighbor indices of the prefix on each row leaves a single test per row, treated by the first step. There are at most $m^{h-1+o(1)}$ index choices. The threshold exponents add and the power saving remains positive.

For example, the corresponding cross-ratios of four points in the charts avoid any one bounded-degree polynomial relation chosen on each row up to the stated tolerance, except for at most $m^{7-\sigma}$ tuples. Substitution and clearing denominators is an injective linear map of fixed finite-dimensional coefficient spaces since the cross-ratios have independent variables and ranges containing intervals. The coefficient lower bound follows by compactness, and polynomial bounds on the denominators suffice.
