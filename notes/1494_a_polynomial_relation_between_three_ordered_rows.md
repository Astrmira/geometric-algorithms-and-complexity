# 1494　三条相邻行的多项式关系能补上五维切口

2026-12-25 UTC · 手册第 2 问 · [五维证明](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english) · [粗读数](1493_polynomial_logarithmic_error_at_a_five_dimensional_cut.md#english) · [整数读数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english) · [English proof](#english)

<a id="main"></a>
## 1　只用一张重表上的三个线性函数

记 $\nu_e(x)$ 为 $x$ 的全部 $e$ 次齐次单项式组成的列。固定正整数 $e,q$，$H\ge1$。设一批向量 $v_p$ 满足
$$
   \nu_e(v_p)\in\operatorname{span}_{\mathbb R}\{D z_{p,1},\ldots,D z_{p,r_p}\},
   \qquad r_p< {e+2\choose2},\quad
   z_{p,k}\in[-2^H,2^H]^q\cap\mathbb Z^q .                          \tag{1}
$$
这里 $D$ 是对这批向量共同的一张实矩阵，系数没有精度限制。张成所用的实系数可以逐点任取。允许每个点更换整向量。记 $L,U,V$ 为三个线性函数，考虑它们都为正的标号。令
$$
                t=\log_2(V/U),\qquad d=\log_2(V/L).
$$

**定理 1。** 能将这些标号分为至多 $C_{e,q}$ 类。在每类上，$d$ 的变化量至多 $C_{e,q}H$，或者对某个 $r$ 有
$$
                    |t-b-rd|\le C_{e,q}H .                         \tag{2}
$$
截距 $b$ 不必预选。斜率 $r$ 属于分子绝对值和正分母都至多 $e$ 的有理数表。

若三行按 $L,U,V$ 相邻，两个相邻比值在有序组间都增长，则在不同组中 $t$ 的增量介于零与 $d$ 的增量之间。$d$ 变化小或者 (2) 的斜率非正时，组间的 $t$ 增量至多 $O_{e,q}(H)$。否则可以用两条外侧行的读数给中间行定位。

## 2　五维配对中的使用

在五维有序组中，若一个切口的左行 $U$ 未读，右行 $V$ 已读，则紧邻 $U$ 的左行 $L$ 也已读。这里用了[预选中关于缺行位置的结论](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english)。如果一开始缺了相邻两行，恢复过程至少读回其中一行。若分开且都在内部，也至少读回其中一行。其他双缺行中有一行在外端，两行不相邻。于是 $\{L,U,V\}$ 中只缺 $U$。右行未读时同时反转两序。

对每组取人数最多的一类，保留类型相同的组。组数、比例只损失常数。在增长小的区间用[对数等比数表](1394_a_geometric_mesh_of_logarithms_at_a_cut_with_one_known_row.md#english)。在增长大的区间，用 $\widehat t=r\log_2(W_V/W_L)$ 代替 $t$，精度为加减 $O_{e,q}(H)$ 和一个公共平移。选取相隔超过该误差多倍的参考列，从两条外侧读数比的全局排序中取门槛。**最终系数的误差因子与 $H$ 无关。** 细节见下文引理 2。

<a id="english"></a>
# A polynomial relation between three ordered rows

**Abstract.** Suppose each label has a degree-$e$ monomial vector in the span of fewer than $\binom{e+2}{2}$ short integer vectors passed through a common real map. The vectors spanning that space may be different at each label. For three positive linear readings, the logarithms of two ratios lie in a bounded number of strips with rational slopes or in vertical strips. We use this conclusion at a cut of the ordered groups in the five-dimensional weak-net argument.

## 1. The strip estimate

Write $\nu_e(v)$ for the column of degree-$e$ monomials, each used once. Suppose
$$
       \nu_e(v_p)\in\operatorname{span}\{D z_{p,k}:1\le k\le r_p\},
       \qquad r_p<s=\binom{e+2}2,                                  \tag{1}
$$
where $D$ is a common real matrix with $q$ columns, and $z_{p,k}$ are integer vectors of maximum norm at most $2^H$, $H\ge1$. Fix three linear forms $L,U,V$ and restrict to labels on which all three are positive. Put
$$
                       t=\log_2(V/U),\qquad d=\log_2(V/L).
$$

**Theorem 1.** There is a partition into $O_{e,q}(1)$ classes. On each class either $d$ has range of length $O_{e,q}(H)$, or
$$
                       |t-b-rd|\le C_{e,q}H                         \tag{2}
$$
for a constant $b$ and a rational $r$ with absolute numerator and positive denominator at most $e$. No conditioning assumption on the forms or $D$ is needed.

**Proof.** Apply to (1) the linear map taking the monomial vector to
$$
                (U^i L^j V^{e-i-j})_{i,j\ge0,\ i+j\le e}.
$$
Its composition with $D$ is a single real $s$ by $q$ matrix $B$. At each retained label the displayed column is nonzero and lies in the span of fewer than $s$ columns $Bz_{p,k}$. Take a basis of this span of length $l$, $1\le l<s$. Select $l$ rows yielding a nonsingular minor and one further row. Expansion by the last column in this $(l+1)$-row system gives a nontrivial relation
$$
                     \sum_{i+j\le e} c_{ij}(U/V)^i(L/V)^j=0.       \tag{3}
$$
Each nonzero coefficient up to sign is an $l$-minor of the selected columns. The choices and coefficients can depend on $p$.

For all labels together these minors are integer linear readings of the same bounded list of monomials in the entries of $B$ of degrees at most $s-1$. The integer coefficient vectors have norm at most $2^{O_{e,q}(H)}$ by determinant expansion. By the interval estimate of Note 1435, Lemma 1, the logarithms of their nonzero magnitudes lie in $O_{e,q}(1)$ intervals of lengths $O_{e,q}(H)$. In particular no bound on the magnitude of any entry of $B$ enters these lengths.

In (3) any largest absolute term has another within a factor $s-1$. Fix the indices $(i,j),(i',j')$ of these terms and the two coefficient intervals as the class. On the class,
$$
          |(i-i')t+(j-j')d-b'|\le C_{e,q}H
$$
for a common $b'$, by taking logarithms and using the interval endpoints. If $i=i'$ the coefficient of $d$ is nonzero. Otherwise division proves (2). $\square$

## 2. Using the two outside readings

Take the ordered positive coordinate system of Note 1395, Sections 2 to 4, on six rows, paired as $(0,1),(2,3),(4,5)$. We only need three facts from that construction.

* From each group to any later one each adjacent ratio increases by a factor greater than a fixed large number.
* At most one internal row lacks a reading. No two consecutive rows both lack readings. Indeed a consecutive missing pair is treated by Note 1379, Sections 6 to 9, and two separate interior gaps by Note 1386, Sections 2 to 7. If neither recovery is used for two gaps, they are separate and at least one is exterior.
* Each available reading $W_F$ satisfies $c_F F/C_0\le W_F\le C_0 c_F F$ on the retained labels for a fixed unit $c_F>0$ and a fixed $C_0$. A common positive rescaling of the forms at each label, if used for (1), does not alter their ratios.

Orient the only undetermined cut with its unread row $U$ on the left and its read row $V$ on the right, reversing both orders if necessary. Write $L$ for the row immediately before $U$. It exists and is read, even when it is an exterior row.

**Lemma 2.** Suppose (1) holds on the retained labels. For any $\delta>0$ a list of $O_{e,q,\delta,C_0}((1+H)^\delta)$ scalar choices suffices at the cut, in addition to the prescribed choices at an ordinary cut. The formula uses only the marks, the accurate readings and recorded thresholds of $W_V/W_L$. The prescribed number of groups is independent of $H$. As at an ordinary cut, assume that for any reserved intermediate group a recorded value lies between the extreme reading ratios on that group. All successful choices lie in one fixed reference simplex.

**Proof.** Keep the largest class of Theorem 1 in each group and sufficiently many groups with the same class. Group sizes lose only a constant factor. On different groups both $t$ and $d-t$ increase, so $0<\Delta t<\Delta d$. In the bounded-$d$ case or in (2) with $r\le0$, all such increments of $t$ are $O_{e,q}(H)$. In the remaining case put
$$
                       D(p)=\log_2(W_V(p)/W_L(p)).
$$
For a constant $b_*$ and $E=C'_{e,q,C_0}(1+H)\ge1$ one has
$$
                      |t(p)-b_*-rD(p)|\le E.                       \tag{4}
$$
Increase $E$ once to cover the bounds in the first cases as well.

Take a long sequence of fixed representatives with enough empty slots between them and at both ends for all blocks and other references. Color increasing pairs by whether the $t$ increment exceeds $32E$. Finite Ramsey gives any required constant length in one color. If all these increments are at most $32E$, apply the mesh of Note 1394. Explicitly, for $m>2/\delta$ some consecutive increments $w_i,w_{i+1}$ among $m+1$ satisfy $w_{i+1}\ge(32E)^{-1/m}w_i$, by multiplying the inequalities and using that each increment is greater than one. Put the left block between the first two of the three representatives and the right block after the third. For left mark $A$ and middle representative $Z$, the first mesh value $z$ at least $t(Z)-t(A)$ lies at most $w_{i+1}$ higher. Use a mesh from one through $32E$ with ratio $1+(32E)^{-1/m}$, of the claimed size.

In the large-increment color we have (4) with $r>0$. Take five representatives $P_1,\ldots,P_5$ in this subsequence between the two blocks. For $d_*$ the logarithm of a recorded reading ratio in the range of the group of $P_3$, use
$$
                           z=r(d_*-D(A)).
$$
All candidate $r$ are on a fixed finite list. The values of $t$ on that group lie between $t(P_2)$ and $t(P_4)$, hence
$$
             t(P_2)-2E\le t(A)+z\le t(P_4)+2E .
$$
This lies between $t(P_1)$ and $t(P_5)$. In both cases the coefficient ratio for marks $A,B'$ is
$$
                        \frac{W_V(A)}{W_V(B')}\,2^z .
$$
It is within factor $C_0^2$ of $U(A)s/V(B')$ with $\log_2 s=t(A)+z$ bracketed by the two fixed spare ratios. Thus Note 1395, Section 4 applies to every tuple with the same reference simplex. The constant in that comparison does not depend on $H$. $\square$

The estimate in this note is local. The hypotheses are used only for the original six rows, with ratios computed prior to any auxiliary change of the working projections.
