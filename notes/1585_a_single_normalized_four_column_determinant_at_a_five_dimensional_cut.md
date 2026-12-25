# 1585　五维切口的单个归一化四列行列式

2026-12-25 UTC · 手册第 2 问 · [五元比较测试](1528_five_witness_groups_and_the_exponent_nineteen_fifths_outside_rapid_chains.md#main) · [另两个标记的商空间](1527_the_five_dimensional_weak_net_cut_needs_only_matrices_of_rank_four.md#main) · [可用读数](1494_a_polynomial_relation_between_three_ordered_rows.md#main) · [English proof](#english)

<a id="main"></a>
## 1　为何四列就能读到一个带平移的量

沿用第 1528 篇的五维构造。令 $U=F_u$ 为未读行，$V=F_{u+1}$，$t(x)=\log_2(V(x)/U(x))$。固定其余两枚标记 $B,C$，把原六维齐次列模去这两列，得到四维列 $w_x$。

在工作段中任选四个先后组，各取一列。把四列分别除以对应行的预选读数，未读行也用 $V$ 的读数。所得四阶行列式绝对值的负对数满足
$$
                         \psi=b+t(x_j)+O(1).
$$
当 $u=1$ 时 $j=2$，当 $u=3$ 时 $j=3$，这里四个位置从一开始编号。平移 $b$ 可依赖整份目标与 $B,C$，但不依赖四个工作组及组内选择。因而即使两次测量用完全不同的辅助列，作差仍能读出两个中间标号的增量。只要另外三列相同，就退化成第 1528 篇的五元比较。

本篇给出单次读数及不同辅助列之间的相容性。单次读数含未知平移，不能直接拿来作为切口步长。

<a id="english"></a>
# One normalized four-column determinant at a five-dimensional cut

**Abstract.** On an ordered run at the unresolved cut, one determinant of four rescaled columns gives the logarithm of the missing ratio at an interior label, up to a single common translation and bounded error. The auxiliary columns in two such tests need not agree. We also record a linear representation of the translated readings over the whole run.

## 1. Setup and normalization

Use the ordered groups of [Note 1528, Section 2](1528_five_witness_groups_and_the_exponent_nineteen_fifths_outside_rapid_chains.md#english) with homogeneous columns $v_x=(1,x)$, six invertible linear coordinates $F_0,\ldots,F_5$, positive throughout, and every adjacent ratio increasing by a factor greater than $H$ from each group to any later group. Orient the unresolved cut so that its unread row on the left is $U=F_u$ with $u=1$ or $3$. Let $V=F_{u+1}$ and
$$
                         t(x)=\log_2(V(v_x)/U(v_x)).
$$
For each read row $i$, a known function $W_i(x)$ satisfies
$$
              C_0^{-1} c_i F_i(v_x)\le W_i(x)\le C_0 c_i F_i(v_x)
$$
on the groups, where the units $c_i>0$ are unknown. At most one internal row is unread and no two consecutive rows are both unread, as detailed in [Note 1494, Section 2](1494_a_polynomial_relation_between_three_ordered_rows.md#english).

Let $B,C$ be marks in the following and remaining blocks respectively. The working run precedes $B,C$ in that order when $u=1$, and lies between $C$ and $B$ when $u=3$. Write $w_x$ for the image of $v_x$ in any fixed coordinates on the quotient by $v_B,v_C$. These two vectors are independent by the determinant estimate below. Define the four functions $D_j$ by the table
$$
\begin{array}{c|c|c|c}
 u&\text{working row indices}&(D_1,D_2,D_3,D_4)&j_*\\ \hline
 1&(0,1,2,3)&(W_0,W_2,W_2,W_3)&2\\
 3&(1,2,3,4)&(W_1,W_2,W_4,W_4)&3 .
\end{array}
$$
All the displayed readings exist. In particular, if row one is missing then row zero is read. Neither exterior row is needed for the second line.

## 2. A single translation

**Lemma 1.** For ordered labels $x_1,\ldots,x_4$ from four distinct groups in the run put
$$
           \psi(x_1,x_2,x_3,x_4)=
            -\log_2\left|\det\left(\frac{w_{x_1}}{D_1(x_1)},\ldots,
                                   \frac{w_{x_4}}{D_4(x_4)}\right)\right|.
$$
There is a real number $b$, the same for every such quadruple, with
$$
                 |\psi-b-t(x_{j_*})|\le 1+4\log_2 C_0              \tag{1}
$$
for all sufficiently large $H$.

**Proof.** Insert the two fixed marks into the four columns in group order. In the six coordinates the diagonal product is strictly positive. Removing one adjacent inversion in any other assignment increases its product by at least $H$. Hence the determinant is within relative error $719/H$ of the diagonal product, in particular nonzero. This also proves independence of the fixed columns.

The absolute six-column determinant in those coordinates is a positive constant times the absolute four-column quotient determinant. The constant depends on $B,C$, the coordinate system and the quotient basis. In the diagonal product the two entries of the fixed marks are constant across the run. At each working position other than $j_*$, division by $D_j$ cancels its assigned coordinate up to the fixed unit and factor $C_0$. At position $j_*$ the same division leaves $U/V$ up to its unit and factor $C_0$. For $719/H\le1/2$, taking negative binary logarithms gives (1). $\square$

For two quadruples the translation cancels, even if the triples outside position $j_*$ are disjoint. If the same three auxiliary labels can be used, the difference of readings is the logarithm of the ratio of the two quotient determinants with just the two pivot readings retained. This is the five-label test of Note 1528, (2).

## 3. The scalar function and the order are both available in low dimension

Fix three auxiliary labels in spare groups so that all labels of a shorter run fit in the remaining slot $j_*$. Then there is a linear form $G$ on the four-dimensional quotient such that for all those labels
$$
             \left|-\log_2\left|G\big(w_x/W_{u+1}(x)\big)\right|
                            -b-t(x)\right|\le 1+4\log_2 C_0 .        \tag{2}
$$
Indeed freeze the three other scaled columns in the determinant. The sign can be chosen so the readings before taking the logarithm are positive, because the ordered determinants have constant sign. Thus for any family with the same two marks and same reading functions we may use a single rank-at-most-four matrix on the labels, one row for each choice of the three auxiliary columns. The approximations need only apply on the corresponding runs.

There is also an order on labels independent of the auxiliary columns. Both neighbors of row $u$ are read. Put
$$
                       D(x)=\log_2(W_{u+1}(x)/W_{u-1}(x)).
$$
For labels in successive or nonsuccessive groups in order, the increase in $D$ differs from that of $t$ by at least $\log_2 H-4\log_2 C_0$, since the missing contribution is the increase of $\log_2(U/F_{u-1})$. In particular $D$ is strictly increasing on the run and ties elsewhere may be broken arbitrarily.

Equations (1) and (2) concern the same unknown translation. A difference or another calibration is still required to locate a cut. No unrestricted five-dimensional exponent is inferred from this normalization alone.
