# 2003　高维弱网上界的首个改进维数降至六十一

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [固定比例上界](2000_subtracting_a_fixed_fraction_of_the_dimension_in_a_general_weak_net_upper_exponent.md#main) · [一项偏导](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#main) · [斜率原点](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#main) · [有限核验](../experiments/handbook_20261223/slope_origins_and_physical_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　改进后的维数范围

对 $\mathbb R^d$ 的任意有限支撑概率，仍以 $f_d(R)$ 记命中全部质量至少 $1/R$ 的凸集所需的最坏弱网大小。

**定理。** 固定整数 $k\ge3$，$d\ge37k-50$。任意 $\alpha>0$ 都有
$$
                    f_d(R)=O_{d,\alpha}(R^{d-k+\alpha})
                                              \qquad(R\ge2).         \tag{1}
$$
故 $d\ge61$ 可取 $k=\lfloor(d+50)/37\rfloor$。维数 $61,98,135$ 分别可以从指数减去 $3,4,5$ 再加任意小正常数。与 [2000](2000_subtracting_a_fixed_fraction_of_the_dimension_in_a_general_weak_net_upper_exponent.md#main) 相比，所需维数减少 $45$。这里没有改善随 $k$ 增加的系数 $37$。

还有一个局部结论。在 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的有序组上，暂不使用最后的正组合，则对原来的未读行可按相同预算处理到只剩至多一行。每次只用 $2(k-2)$ 个公共实参数给出物理坐标的消元矩阵，再加 [1997](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#main) 的第一行锚值。两个未知方向均不计入参数，也不要求这两行相邻。

<a id="shear"></a>

## 2　方向接近平行时的物理坐标

固定 $t=d-k,\ m=t+1,\ e=k-2$。取任意一对仍未读出的原行。按 [1987 第 3 节](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#parameter) 选最后两个物理分量 $y$，投影 $a$ 保持不变。如 [2000](2000_subtracting_a_fixed_fraction_of_the_dimension_in_a_general_weak_net_upper_exponent.md#setup)，写
$$
            y-Bz=La+p g+q h,\qquad
                           p,q\in\mathbb R^2,\quad \det(p,q)\ne0 .
$$
这里 $L$ 用原物理坐标。比值 $h/g$ 在组间充分分离。交换 $g,h$ 及其方向，必要时取长子段，可使 $\|q\|_\infty h\le\eta\|p\|_\infty g$，其中 $\eta>0$ 是预定小常数。确实两项之比在 $[\eta,1/\eta]$ 内最多遇一组。交换后允许 $h/g$ 递减。

重排并翻转物理坐标，使 $p_1=\|p\|_\infty>0$ 且 $u=q_2-rq_1>0$，其中 $r=p_2/p_1$。有限种选择均可预列。写
$$
      G=p_1g,\qquad H=u h,\qquad \zeta=q_1/p_1,\qquad
                   |\zeta|h/g\le\eta .
$$
第一物理分量为 $(y-Bz)_1=L_1a+w$，$w=p_1g+q_1h\in[(1-\eta)G,(1+\eta)G]$。仅 $B$ 作为实参数。$u$ 可以任意小。因 $H$ 为一条原行的正倍数，$U_i/H$ 的强递减及强递增由该原行的位置分开，中间即使还有别的原行也不影响。

<a id="derivatives"></a>

## 3　只求一个物理偏导

用 [1975](1975_eliminating_free_variables_along_a_flat_with_degree_independent_of_depth.md#translate) 的 $Q(a,Y,B)$，在 $Y=La$ 处写
$$
              Q(a,La+p X+q Z,B)=\sum c_{ij}X^i Z^j .
$$
原物理轴的有限次变换相应代入 $Q$。由 [1977](1977_two_coordinate_lines_at_the_second_endpoint_save_three_parameters.md#corner) 的未读情形，对于某个 $n\ge1$ 和 $A>0$ 有
$$
          |c_{ij}|g^i h^j\le A,\qquad
                     |c_{ij}|g^i h^j\asymp A\quad(i+j=n).
$$
用预选的
$$
          F=\partial_{Y_2}^{n-1}Q/(n-1)!,\qquad b=A/H^{n-1}.
$$
在计算中，令 $\partial_\parallel=\partial_{Y_1}+r\partial_{Y_2}$。两个微分算子的恒等式为
$$
      \partial_{Y_2}=u^{-1}(\partial_Z-\zeta\partial_X),\qquad
                     \partial_\parallel=p_1^{-1}\partial_X .
$$
所以在 $Y=La$，
$$
 \begin{split}
    F_2&=n u^{-n}\left(c_{0n}+O(\eta A/h^n)\right),\\
    F_1+r F_2
       &=p_1^{-1}u^{1-n}\left(c_{1,n-1}
                                     +O(\eta A/(g h^{n-1}))\right).
 \end{split}                                                        \tag{2}
$$
例如第一行括号中的整式是 $\sum_{i+j=n}c_{ij}(-\zeta)^i$，第二行是 $\sum_{i+j=n}i c_{ij}(-\zeta)^{i-1}$，后一和限 $i\ge1$。乘常数 $n$ 已在第一行提出。取 $\eta$ 对固定次数和反对角线的比较常数充分小，即有
$$
                 |F_2|\asymp b/H,\qquad
            |{-F_1/F_2}-r|\asymp H/G,\qquad
                 |F_{22}|\lesssim b/H^2 .
$$
最后一项用总阶 $n+1$ 的系数上界同样展开。没有一步把 $1/u$ 吸入比较常数。

若 $|F|>\delta b$，把 $\sum_{i+j=n-1}c_{ij}(-\zeta)^i$ 乘 $h^{n-1}$，必有一个 $|c_{ij}|g^i h^j$ 至少为 $\delta A/n$。与反对角线上 $(i+1,j)$ 处的项比较，用 [1976](1976_reading_one_of_two_affine_forms_or_their_quotient.md#common) 零端表即可读 $g$。可在最初分支时同时检查全部这些项，余下自然满足 $|F|\le\delta b$。这一步不要求把 $\eta$ 取到比 $\delta$ 更小。

<a id="conclusion"></a>

## 4　参数及费用

余下情形已符合 [2001 式 (1)](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#main)。只有 $c=2e=2k-4$ 个实参数，故
$$
                   9(2c+3)-4=36k-49\le m .
$$
按 [2002](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#origin)，取一个辅助组的投影代表定斜率原点，读 $G$。其中正倍率 $p_1$ 吸入共同单位即读 $g$。这适用于任意一对原未读行。对所有行对依次做有限次，使用不同的预选方案时子表费用相加。取子组保留以前的读数，最后至多留一个未读行。按 [1972](1972_inserting_a_nonlinear_reading_between_consecutive_unread_rows.md#sum) 只需至多 $1+\lfloor(d+1)/2\rfloor$ 个标记，全部已读时也满足该上界。

在本维数范围内 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的费用指数仍为 $t$，标记数也至多 $t$。先固定全维分割基数及单项次数，再定 $\eta$、估值容差和初始分离倍率。辅助组的预留及其代表的转移与锚组同样进行。其余常数次序、子表归纳和一般位置的转移均按 [2000 第 4 节](2000_subtracting_a_fixed_fraction_of_the_dimension_in_a_general_weak_net_upper_exponent.md#cost)，即得 (1)。$\square$

---

<a id="english"></a>

## The improved high-dimensional bound starts in dimension sixty-one

**Theorem.** For fixed $k\ge3$ and $d\ge37k-50$, every $\alpha>0$ gives $f_d(R)=O_{d,\alpha}(R^{d-k+\alpha})$ for $R\ge2$, for all finitely supported probability measures. Thus from dimension $61$ on we can take $k=\lfloor(d+50)/37\rfloor$. This reduces the dimension requirement in Note 2000 by $45$. In the local procedure of Note 1978 before the positive combination, at most one original row needs to remain unread. The two directions of each pair require no real parameters.

**Proof.** Put $t=d-k,m=t+1,e=k-2$. For any pair of original unread rows, Note 1987 allows the same projection and two remaining physical coordinates with
$$
               y-Bz=La+p g+q h,\qquad \det(p,q)\ne0 .
$$
The ratio $h/g$ is strongly separated between groups. After a possible swap and restriction to a long interval assume $\|q\|_\infty h\le\eta\|p\|_\infty g$ for a prescribed small constant $\eta$. Their ratio meets $[\eta,1/\eta]$ in at most one group. The new $h/g$ may decrease. By permuting and reflecting physical axes take $p_1=\|p\|_\infty>0$ and $u=q_2-rq_1>0$ with $r=p_2/p_1$. All these discrete choices are prelisted. Define $G=p_1g,H=uh,\zeta=q_1/p_1$. Then $|\zeta|h/g\le\eta$, and $(y-Bz)_1=L_1a+w$ with $(1-\eta)G\le w\le(1+\eta)G$. Only $B$ is supplied. There is no lower bound on $u$. The original position of $h$ splits the projected $U_i/H$ into the required decreasing and increasing segments even for nonadjacent pairs.

For the elimination test of Note 1975 write $Q(a,La+pX+qZ,B)=\sum c_{ij} X^i Z^j$. Transform the test by the same discrete axis choices. In the unread case of Note 1977 every scaled coefficient has modulus at most $A$, and all those of order $n$ have modulus comparable to $A$ for some $n\ge1$. Use $F=\partial_{Y_2}^{n-1} Q/(n-1)!$ and $b=A/H^{n-1}$. In the calculation only,
$$
     \partial_{Y_2}=u^{-1}(\partial_Z-\zeta\partial_X),\qquad
     \partial_{Y_1}+r\partial_{Y_2}=p_1^{-1}\partial_X .
$$
The sums for the two first derivatives after removing the factors in (2) are $\sum_{i+j=n} c_{ij}(-\zeta)^i$ and $\sum_{i+j=n,\ i\ge1}i c_{ij}(-\zeta)^{i-1}$. Taking $\eta$ small relative to degree and the antidiagonal constants gives $|F_2|\asymp b/H$ and $|-F_1/F_2-r|\asymp H/G$. The order $n+1$ bound gives $|F_{22}|\lesssim b/H^2$. No factor $1/u$ enters the comparison constants.

If $|F|>\delta b$ then some scaled term of order $n-1$ has modulus at least $\delta A/n$, by multiplying $\sum_{i+j=n-1}c_{ij}(-\zeta)^i$ by $h^{n-1}$. Compare it to the antidiagonal term at $(i+1,j)$ to read $g$ by the first endpoint. Include these comparisons in the initial branches, leaving $|F|\le\delta b$. This requires no comparison of $\eta$ with $\delta$.

We now have Note 2001 with $c=2e=2k-4$, so $9(2c+3)-4=36k-49\le m$. A projected representative in an auxiliary group gives the origin for the slopes in Note 2002. Reading $G$ and absorbing $p_1$ into a common unit reads $g$. Apply this to all pairs in succession. Restrictions preserve prior readings, with separate sublist charges for the finitely many schemes. At most one unread row remains. Note 1972 needs at most $1+\lfloor(d+1)/2\rfloor$ marks. This and the cost exponent of Note 1978 are at most $t$. Choose the full partition base and degree first, then $\eta$, tolerances and separation. Reserve the auxiliary group just like an anchor group. The order of constants, induction and removal of general position in Note 2000, Section 4, give (1). $\square$
