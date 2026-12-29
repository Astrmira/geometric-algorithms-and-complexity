# 2000　一般凸集弱网在充分高维中可从指数减去维数的固定比例

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [手册](https://arxiv.org/pdf/1702.03676#page=21) · [原二分](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) · [曲率计数](1996_a_dimension_bound_for_products_from_the_curvature.md#main) · [相邻两行](1999_removing_code_coordinates_paid_for_by_anchor_values.md#main) · [有限核验](../experiments/handbook_20261223/curvature_products_and_anchor_budgets.py) · [English proof](#english)

<a id="main"></a>

## 1　结果

对 $\mathbb R^d$ 中任意有限支撑概率，要求一张网命中质量至少 $1/R$ 的全部凸集。网点可在任意位置。最小网大小的最坏值记为 $f_d(R)$。

**定理。** 设 $k\ge3$ 为整数，$d\ge37k-5$，维数固定。对每个 $\alpha>0$ 有
$$
                 \boxed{\qquad f_d(R)=O_{d,\alpha}(R^{d-k+\alpha})
                                       \qquad(R\ge2).\qquad}        \tag{1}
$$
特别地，$d\ge106$ 可取 $k=\lfloor(d+5)/37\rfloor$。例如维数 $106,143,180$ 分别可从维数中减去 $3,4,5$ 后再加任意小正常数。这里的 $37$ 来自两个插值安排中取较好的一种，未给出其最优性。

先前的[一般上界](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english)在 $d\ge7$ 给出指数 $d-2+o(1)$。本篇与[取整超平面下界](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main)仍有主幂差距，也不改变平面问题。手册所问紧阶尚未由 (1) 决定。

<a id="setup"></a>

## 2　只需读出相邻缺口的第一行

置
$$
                 t=d-k,\quad m=t+1,\quad e=k-2,\quad p=t+\alpha.
$$
由 $m\ge36k-4$，
$$
                \max\{d/2,t,2k-3,k+\lfloor(t+2)/2\rfloor\}=t .
$$
在 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的局部构造中考虑有 $n$ 个标号、门槛 $K$、$R=n/K$ 的一般位置工作表。若递归子表均未达门槛，可取任意预定固定多个有序组，每组有目标的至少固定正比例。可逆齐次坐标的 $d+1$ 行均为正，相邻比在组间强递增。$t$ 维投影的齐次列 $a$ 有预选的 $m$ 个线性坐标 $U_i$，也是如此，且按次序对准其中 $m$ 个不同的原行，精确到各行共同单位及固定倍数。对准的行已有读数。

对任意一对尚未读出的**原来相邻**的行，依次记作 $g,h$。由 [1987 第 3 节](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#parameter) 的可逆子矩阵论证，可固定上述同一个投影，在其余 $k$ 个物理坐标中选两维 $y$，使
$$
                y=Bz+L^0 a+p_1g+p_2h,\qquad z\in\mathbb R^e,
$$
其中 $P=(p_1,p_2)$ 可逆。各方向用一个非零分量的绝对值归一，倍率吸入各自行值 $g,h$，仍用原记号。故
$$
      \theta=(B,\text{两个归一化方向}),\quad c=2e+2=2k-2,\qquad
      y'=P^{-1}(y-Bz)=La+(g,h)^\top,\qquad L=P^{-1}L^0 .            \tag{2}
$$
归一化位置及符号是有限选择。$U_i/h$ 在 $g$ 以前的投影行强递减，在 $h$ 以后的投影行强递增。两行相邻，故覆盖全部投影行。

<a id="tests"></a>

## 3　由两端比较给出任意小的函数值界

在 [1976 第 2 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#avoid) 的全维叶例外以外，用 [1975](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) 的消元测试 $Q(a,Y^0,B)$。关于 $Y$ 写 $\widetilde Q(a,Y;\theta)=Q(a,PY,B)$，令
$$
               \widetilde Q(a,La+(X,Z)^\top;\theta)=
                                         \sum c_{ij} X^i Z^j .
$$
左右两端符号不同。$Q$ 的次数上限与全维树深度无关。按 [1977](1977_two_coordinate_lines_at_the_second_endpoint_save_three_parameters.md#corner) 及 [1986 式 (1)](1986_derivatives_at_the_first_endpoint_as_anchor_equations.md#main)，若还未读到任何一行，则每个保留标号可以选一份测试和一个 $n_0\ge1$，使
$$
          A=\max_{i,j}|c_{ij}|g^i h^j>0,\qquad
                  |c_{ij}|g^i h^j\asymp A\quad(i+j=n_0).
$$
归一化方向不改变各个缩放项。取
$$
        F(a,Y;\theta)=\frac{\partial_{Y_1}^{n_0-1}
                              \widetilde Q(a,Y;\theta)}{(n_0-1)!},
                           \qquad b=A/g^{n_0-1}.
$$
在 $La$ 处，$F_1=n_0 c_{n_0,0}$，$F_2=c_{n_0-1,1}$。二阶偏导只涉及总阶 $n_0+1$ 的项，故有 [1995 式 (1)](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) 的全部导数界。若 $|F|>\delta b$，则
$$
                       |c_{n_0-1,0}/c_{n_0,0}|\asymp_\delta g .
$$
两项都在 [1976 第 3 节](1976_reading_one_of_two_affine_forms_or_their_quotient.md#common) 的零端表内。因此从一开始就可把这份比较并入读出长度的分支，剩下的满足 $|F|\le\delta b$。固定的 $\delta$ 可按 1995 至 1999 的需要取任意小，导数比较常数不变。

现在 $m\ge36k-4=9(2c+4)-4$。应用 [1999](1999_removing_code_coordinates_paid_for_by_anchor_values.md#main) 于 (2) 中 $y'$。这给出 $g$ 的读数，至固定倍数及有界个单位，所需新增递归指数只须 $p>t$。证明中先用 [1995](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#twice) 两次选择微分的基，再用 [1996](1996_a_dimension_bound_for_products_from_the_curvature.md#product) 控制曲率乘积的秩。[1997](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#choice) 安排锚点并控制可用坐标数，[1998](1998_estimating_slope_and_intercept_with_the_same_variation_body.md#slope) 产生仿射测试，最后 [1999](1999_removing_code_coordinates_paid_for_by_anchor_values.md#code) 用 [1989](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) 选随参数移动的编码。不存在对多项式最高次、曲率符号、投影跨度或条件数的附加假设。

<a id="cost"></a>

## 4　同时选择及归纳

对尚未读出的原相邻行对逐一办理。一次成功以后固定单位编号，可按每组最多类及长的同色组序列选择。已得估计在子组上仍成立，锚点也不用重选。读出某行不会使原来不相邻的两行变成原序列中相邻的行。余下的至多 $k$ 个未读行因而两两不相邻。按 [1978 第 3 节](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#isolated)，至多
$$
                            k+\lfloor(t+2)/2\rfloor\le t
$$
个标记就够。逐组取表内位置的最大类，对已读比值预选标量门槛，由正组合和有界 VC 维强网，局部费用 $O(R^t\log(2R))$。

这里详列常数依赖次序，特别是长表和单位数的区别。

1. 先取 $p$ 及 [1976](1976_reading_one_of_two_affine_forms_or_their_quotient.md#main) 的全维基数，固定单项次数。取 1999 所需的小 $\epsilon$，再取 $\delta$。插值中 $JU_i$ 与一的排序门槛固定，初始组分离倍率可随后任意加大。各次对数微分的式数有维数界。每份移动编码只用两次选基、锚点和最后仿射基所选的固定个代表和方程。逐标号的 $F$ 不同只改变投影测试的下标。直接读数所用的参数锥在同一单项式表内覆盖全部这些下标。故估计倍数和单位种数都有与树深度无关的界。
2. 为全部行对、固定次数的选组、去掉例外区间、锚组和最后正组合的槽位倒推组数和组质量下界。先按此取全维树深度。每一锚组使用一个具体测试时的最多类比例可依赖树深度，这只影响后来转移检验的投影门槛。工作组此时无须共同使用一份测试。
3. 各级投影分割按此前有限选择的数量，先定充分小的门槛因子，再取充分大分辨率。每次只需对实际选中的固定个方向和相应测试转移。参数锥及 [1989](1989_sample_representatives_for_codes_moving_with_common_parameters.md#main) 的子表也逐批选分辨率。对每个预选方案单独计入子表，实际只删所用方案的例外。因每步都在严格大于相应指数的 $p$ 下进行，每批可预定任意小的费用份额。最后才逐组固定表内位置并选排序分辨率。各级数据及损失的比例现在都已固定，不依赖 $R,n,K$。
4. 将原有及新增各批的费用总和安排到 $\sum_j R_j^p\le R^p/2$ 且 $R_j\le R/2$。对任意未命中的 $K$ 项凸包，若在一份子表达到相应门槛，则其中已有一份较小目标的凸包，递归网将命中它。否则上面的局部网命中。故按比值归纳，用 $R^t\log(2R)=O_{d,\alpha}(R^p)$ 即得 (1)。有界比值用经典弱网，小标号数或小门槛用全部输入。任一所需一般位置条件都只涉及有限多次有界次数的提升。最后按 [1379 第 12 节](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 用小扰动保持有限族凸包的空交，将网点移回原表。重复标号给有理权，有限支撑概率以总变差小于 $1/(2R)$ 的有理权逼近，应用 $2R$ 的界即可。$\square$

---

<a id="english"></a>

## Subtracting a fixed fraction of the dimension in an upper exponent for general weak nets

For any finitely supported probability in $\mathbb R^d$, a weak net must meet all convex sets of mass at least $1/R$ and may use arbitrary points. Denote the worst minimum size by $f_d(R)$.

**Theorem.** For fixed $k\ge3$, $d\ge37k-5$ and every $\alpha>0$,
$$
                       f_d(R)=O_{d,\alpha}(R^{d-k+\alpha})
                                              \qquad(R\ge2).
$$
In particular one may take $k=\lfloor(d+5)/37\rfloor$ from dimension $106$ on. This improves the exponent $d-2+o(1)$ of Note 1379 in that range. There remains a power gap to the lower bound of Note 1274. The planar question is unchanged.

**Proof.** Put $t=d-k,m=t+1,e=k-2,p=t+\alpha$. Since $m\ge36k-4$, the maximum of $d/2,t,2k-3,k+\lfloor(t+2)/2\rfloor$ is $t$. Work in the local construction of Note 1978 for $n$ labels in general position, threshold $K$ and $R=n/K$. Unless a recursive threshold is met we have as many ordered groups of positive relative size as prescribed. The $d+1$ invertible homogeneous rows are positive with strongly growing successive ratios. Preselected linear coordinates $U_i$ on the homogeneous column $a$ of a $t$-dimensional projection are also separated and aligned in order with $m$ distinct full rows up to common units and bounded factors. These rows are already readable.

For an originally adjacent pair $g,h$ still unread, the invertible minor argument in Note 1987 allows the same projection and a choice of two coordinates $y$ among the remaining $k$, with $y=Bz+L^0a+p_1g+p_2h$, $z\in\mathbb R^e$, $P=(p_1,p_2)$ invertible. Normalize each column by the modulus of one nonzero entry, absorbing its scale into the corresponding row. With the choices of entry and sign discrete, $\theta$ consists of $B$ and the two normalized directions, using $c=2e+2=2k-2$ parameters. Hence
$$
          y'=P^{-1}(y-Bz)=La+(g,h)^\top,\qquad L=P^{-1}L^0 .
$$
The ratios $U_i/h$ decrease strongly before the pair and increase strongly after it. Adjacency covers every projected index.

Outside the full-tree exceptions of Note 1976, take an elimination test $Q(a,Y^0,B)$ of Note 1975 with differing endpoint signs. Set $\widetilde Q(a,Y;\theta)=Q(a,PY,B)$ and write $\widetilde Q(a,La+(X,Z)^\top;\theta)=\sum c_{ij}X^i Z^j$. The degree bound is independent of tree depth. By Notes 1977 and 1986, unless a length has been read, at each retained label we can use a test and an order $n_0\ge1$ for which
$$
             A=\max_{i,j}|c_{ij}|g^i h^j>0,\qquad
             |c_{ij}|g^ih^j\asymp A\quad(i+j=n_0).
$$
Column normalization preserves all scaled terms. With $F=\partial_{Y_1}^{n_0-1}\widetilde Q/(n_0-1)!$ and $b=A/g^{n_0-1}$, the first derivatives at $La$ are $n_0 c_{n_0,0}$ and $c_{n_0-1,1}$. The second derivatives use only order $n_0+1$. This gives all derivative bounds of Note 1995. If $|F|>\delta b$, the first-endpoint ratio $|c_{n_0-1,0}/c_{n_0,0}|$ reads $g$ within factors depending on $\delta$. Include this test in the initial length branch of Note 1976. Thus we can require $|F|\le\delta b$ with any sufficiently small fixed $\delta$ and unchanged derivative bounds.

Now $m\ge36k-4=9(2c+4)-4$. Note 1999 applied to $y'$ reads $g$ up to bounded factors and boundedly many common units at any additional exponent $p>t$. Note 1995 selects two differential bases. Note 1996 bounds the rank needed by curvature products and Note 1997 places the anchors. Note 1998 gives the affine tests and Note 1999 uses moving codes from Note 1989. No restriction on top degree, curvature sign, spread or conditioning is needed.

Handle all remaining originally adjacent pairs successively. A majority class in each group and a long common subsequence fix the unit indices. Earlier readings persist under restriction. Once each such pair has at least one read row, the at most $k$ unread rows are isolated in the original order. Note 1978, Section 3, uses at most $k+\lfloor(t+2)/2\rfloor\le t$ marks. Fix table positions within each group and preselect scalar thresholds for the read ratios. Positive combinations and strong nets for bounded VC dimension cost $O(R^t\log(2R))$ locally.

We spell out the order of constants. First fix $p$ and the full partition base of Note 1976, hence the individual degree bound. Choose the tolerance of Note 1999 and then $\delta$. The comparison threshold against one for $JU_i$ is fixed before increasing the initial separation. Each differential estimate uses boundedly many functions. Each moving code uses only boundedly many representatives and equations from the two bases, anchors and final affine basis. A different $F$ per label changes only the projection test index. Direct readings use one parameter monomial table for all such tests. Thus unit counts and approximation factors are independent of tree depth.

Reserve enough groups for all pairs, interval exclusions, anchors and final positive combinations. Obtain the initial mass guarantees and then choose the tree depth. The proportion within an anchor group using a common test may depend on depth and only affects later projection thresholds. Working labels need no common test. For each subsequent projection partition fix a small threshold factor and then a large resolution, accounting for all preceding finite choices. At each transfer use the actual bounded set of directions and the corresponding tests. Choose cone and moving-code resolutions in turn. Charge sublists for every preselected scheme and remove exceptions only for the actual scheme. The strict exponent slack lets each batch use an arbitrarily small prescribed share. Fix positions within groups and sorting resolutions last. All constants are now independent of $R,n,K$.

Arrange $\sum_j R_j^p\le R^p/2$ and $R_j\le R/2$ for all original and new sublists together. A $K$-label hull reaching a subthreshold contains a corresponding smaller hull hit by the recursion. Otherwise it is hit locally. Induction on the ratio gives the theorem since $R^t\log(2R)=O_{d,\alpha}(R^p)$. For bounded ratios use classical weak nets, for small size or threshold all labels. Impose the finitely many generic lift conditions by small perturbation preserving empty intersections of all subfamilies of label hulls as in Note 1379, Section 12. Transfer the points back to the original list. Repetitions give rational weights and approximation in total variation below $1/(2R)$ gives arbitrary finite support by using the bound with $2R$. $\square$
