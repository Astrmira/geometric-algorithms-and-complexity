# 2007　同一批锚点可以换一批坐标作第二次插值

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [两项插值](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#main) · [消去坐标](1999_removing_code_coordinates_paid_for_by_anchor_values.md#subtract) · [错位计数](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#count) · [有限核验](../experiments/handbook_20261223/reassigned_anchor_columns.py) · [English proof](#english)

<a id="main"></a>

## 1　分别分配两次插值的列

在 [1997](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#main) 中，第一项估计要控制第一行的变化，第二项估计要控制第二行锚值的误差。第一项已指定每个锚点所对应的主元列。第二项只需要向锚点分配合适的可见列，可以换下标。

设原分界两侧分别有 $L_0,R_0$ 列，$L_0+R_0=m$。$U_i/H$ 在左强递减，在右强递增。给出 $q$ 个相异锚组的代表 $a_j$，其中 $q_-$ 个在工作组之前，$q_+$ 个在工作组之后。每个锚点已有正尺度 $H_j$，与工作标号之间维持相应的比较。每个锚点给出 $v_j=L_1a_j$ 及 $|v'_j-L_2a_j|\le C\delta H_j$。

**引理。** 在 [1999 第 2 节](1999_removing_code_coordinates_paid_for_by_anchor_values.md#subtract) 的第二次插值中可以取
$$
                  q_0=\min(q_-,L_0)+\min(q_+,R_0).                  \tag{1}
$$
这不改变原来给出的 $v_j$、斜率估计或工作组，也不需再引入任何实参数。

**证明。** 分别从两侧取 (1) 所示数量的锚点，组成 $E$，并在对应侧选相同数量的可见行组成 $I$。两边均按顺序对应。只使用方阵 $(U_i(a_j))_{j\in E,i\in I}$，定义
$$
                  U_i(a)=\sum_{j\in E}\lambda_j(a) U_i(a_j)
                                                   \qquad(i\in I).
$$
按 [1997 第 2 节](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#weight) 的行替换法，权为 $1/H$ 时，方阵可逆且 $\sum_{j\in E}|\lambda_j(a)|H_j\lesssim H$。在那个证明中，行用锚点的先后顺序，列用 $U_i$ 的增长顺序，工作行与常数列只须插在同一位置。即使 $E,I$ 的下标原来无关，此条件仍由两侧数量相等保证。

因此
$$
        \bar a=a-\sum_{j\in E}\lambda_j(a)a_j,\qquad
                     d(a)=\sum_{j\in E}\lambda_j(a)(v_j,v'_j)^\top
$$
给出 $\bar a\in\bigcap_{i\in I}\ker U_i$ 及
$$
             La-L\bar a-d(a)=(0,O(\delta H))^\top .
$$
这个核的维数为 $m-q_0$。第一行准确，第二行只在仿射检验中以系数一出现。故 [1999 第 3、4 节](1999_removing_code_coordinates_paid_for_by_anchor_values.md#basis) 和 [2002](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#main) 的其余步骤均保持原来的参数数目与误差。$\square$

<a id="surplus"></a>

## 2　有错位时的余量

取 [2006](2006_one_more_unit_off_the_upper_exponent_for_every_twenty_five_dimensions.md#budget) 中没有直接读出或插入的相邻缺口。使用 [1997 第 3 节](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#choice) 的**第一种**放法。每个超过曲率门槛的指标都取一个锚点，工作组放在新分界。这里无论 $m-s-l$ 大小如何都可以如此做，因为这一放法对 $J|X_1a|$ 的估计不使用维数条件。$q=s$，$J=0$ 时取 $q=0$。

**定理。** 给任意正整数 $D$，在 [2005](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#count) 的条件下，若 $m\ge4D$，则按 (1) 可以同时满足
$$
                            m-2q+q_0\ge D.                          \tag{2}
$$

**证明。** 若没有错位，$q_0=s$，用 $3s\le2m+1$ 得 $m-s\ge(m-1)/3\ge D$。若有错位，反转次序后设错位的 $l>0$ 个高指标都在原左段，原右段有 $r$ 个高指标。这时 $q_-=s-l-r\le L_0$，$q_+=l+r$。按 (1)，
$$
                 q-q_0=\max(0,l+r-R_0).
$$
若右边为零，仍得 $m-s$。若右边为正，由 [1996 式 (2)](1996_a_dimension_bound_for_products_from_the_curvature.md#main) 用于新分界以后的 $l+r$ 项，有
$$
             L_0+2(l+r)-1\le2m-s,\qquad
                    2(q-q_0)\le m-s-R_0+1 .
$$
所以
$$
       2(m-2q+q_0)\ge m-s+R_0-1
                            \ge\lfloor m/2\rfloor-1\ge2D-1 ,
$$
其中用了 [2005 式 (4)](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#count) 的 $s\le\lceil m/2\rceil$。左边为偶整数，得 (2)。$\square$

新的安排只需保留第一种放法。在 $R_0$ 个原右段位置中，除 $r$ 个原来已用的位置，另有 $R_0-r$ 个可分给原左段却在工作组之后取的锚点。若本来完全没有右段，(2) 仍由最后的整数界成立。

---

<a id="english"></a>

## The same anchors can use different columns in the second interpolation

In Note 1997 the first interpolation controls variation in the first row, and the second transports errors in second anchor values. Only the first one needs the original pivot assignment.

Suppose the original left and right have $L_0,R_0$ columns, with $U_i/H$ strongly decreasing and increasing respectively. Of $q$ ordered anchors let $q_-$ precede and $q_+$ follow the working groups. Their scales $H_j$ obey the corresponding comparisons and we have $v_j=L_1a_j$, $|v'_j-L_2a_j|\le C\delta H_j$.

**Lemma.** In the subtraction of Note 1999 one may use $q_0=\min(q_-,L_0)+\min(q_+,R_0)$ without changing the supplied anchor values, slope estimates or working groups, and with no new real parameters.

**Proof.** Choose this many anchors on the two sides to form $E$ and the same numbers of visible columns on the respective sides to form $I$. Keep both orders. Solve $U_i(a)=\sum_{j\in E}\lambda_j(a)U_i(a_j)$ for $i\in I$. The row replacement argument of Note 1997 with weights $1/H$ gives invertibility and $\sum_{j\in E}|\lambda_j(a)|H_j\lesssim H$. It uses the temporal order for the rows and the growth order for the columns. Equal counts on each side put the working row and the constant column at the same position. There is no other connection between the two index sets in the argument.

Thus $\bar a=a-\sum_{j\in E}\lambda_j(a)a_j$ lies in the common kernel of the $U_i$ for $i\in I$, of dimension $m-q_0$. With $d(a)=\sum_{j\in E}\lambda_j(a)(v_j,v'_j)^\top$, we have $La-L\bar a-d(a)=(0,O(\delta H))^\top$. The second error enters the affine test with coefficient one. The rest of Notes 1999 and 2002 applies unchanged. $\square$

**Theorem.** For an originally adjacent unread gap outside the direct reading and insertion alternatives of Note 2005, $m\ge4D$ for a positive integer $D$ suffices to get $m-2q+q_0\ge D$.

**Proof.** Use the first placement in Note 1997, with $q=s$ anchors indexed by all high directions, work at the new cut. Its bound on $J|X_1a|$ is independent of the dimension condition. Take no anchors when $J=0$. Without mismatches $q_0=s$, and $3s\le2m+1$ gives $m-s\ge D$. Otherwise reverse both orders if necessary so the $l$ mismatches lie on the original left. With $r$ high indices on the original right, $q_-=s-l-r\le L_0$ and $q_+=l+r$. Thus $q-q_0=\max(0,l+r-R_0)$. Zero again gives the desired bound. Otherwise the count of Note 1996 after the new cut gives $L_0+2(l+r)-1\le2m-s$, so $2(q-q_0)\le m-s-R_0+1$. Hence
$$
         2(m-2q+q_0)\ge m-s+R_0-1\ge\lfloor m/2\rfloor-1\ge2D-1
$$
by Note 2005. The left hand side is even, proving the theorem. $\square$
