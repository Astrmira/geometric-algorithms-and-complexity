# 1528　用另两枚标记减少见证组，五维急降链外的上界指数降到 $19/5$

2026-12-25 UTC · 手册第 2 问 · [原来的 $27/7$](1490_five_dimensional_weak_nets_outside_rapid_chains_of_projective_increments.md#main) · [固定另两枚标记](1527_the_five_dimensional_weak_net_cut_needs_only_matrices_of_rank_four.md#main) · [嵌套区间](1488_nested_intervals_charge_a_selected_value_only_to_available_marks.md#main) · [急降二分](1489_the_five_dimensional_cut_either_has_cheap_marked_choices_or_rapidly_decreasing_increments.md#main) · [English proof](#english)

<a id="main"></a>
## 1　漏掉的目标中一定有什么

给五维 $n$ 个标号，允许重复，记 $R\ge2,\ k=\lceil n/R\rceil$。给定 $0<\tau\le1,\ \xi>0,\ A>0$ 和整数 $m\ge3$。存在大小至多
$$
                             C R^{4-\tau/5+\xi}
$$
的点集。每个未命中的 $k$ 项凸包在其标号中都含有共用四列的两个五元组 $I,J$，还有依次排列的 $m$ 个不交组，每组至少 $c k R^{-(2+\xi)\tau}$ 项。写
$$
             t(x)=\log_2\left|\frac{[I,x]}{[J,x]}\right|
$$
为六列原齐次行列式之比的绝对值的对数。此量从每组到后一组至少增加一。在任意三个先后组中各取一项 $a,b,c'$，必有
$$
                    t(b)-t(a)> R^A(t(c')-t(b)).
$$
全部行仍可取为同一可逆坐标系中正且相邻比值分离的行。

取 $\tau=1$，排除这种单标号链时，五维弱网的指数由 $27/7+\xi$ 降到 $19/5+\xi$。这里保留了漏网目标的条件。一般五维点表的无条件上界主幂仍为四。

## 2　五组怎样代替七组

算行列式比值时，两个已有标记能占住两列。各自固定两枚标记后，仅用五个组，一段区间内的有效档仍然足够。各对标记选取的见证组可以不同，最后只需锁定有限多个组号。证明只用行列式和有序组，不需要秩四矩阵的短表假设。

<a id="english"></a>
# Five witness groups for weak nets outside rapid chains in dimension five

**Abstract.** For arbitrary five-dimensional point lists we give a partial net with exponent $19/5$ up to any fixed positive loss. Each missed target contains a long fixed chain of rapidly decreasing logarithmic increments of a ratio of determinants. Two marks already used in the piercing formula replace two of the seven witness groups in the scale selection. The exponent for lists excluding these chains improves from $27/7$ to $19/5$. The conclusion for unrestricted lists is a structural alternative.

## 1. Statement

Let $R\ge2$, let $n$ be the number of labels in $\mathbb R^5$, with repetitions allowed, and put $k=\lceil n/R\rceil$. Write $[I,x]$ for a determinant of six homogeneous columns, the ordered five columns of $I$ followed by $x$.

**Theorem 1.** Fix $0<\tau\le1$, $\xi,A>0$ and an integer $m\ge3$. There is a set of at most $C R^{4-\tau/5+\xi}$ points with the following property. Whenever it misses the hull of a $k$-label sublist, this sublist contains two five-tuples $I,J$ with four common columns and $m$ disjoint groups of at least $c k R^{-(2+\xi)\tau}$ labels each. On these groups both determinants are nonzero. The function
$$
                     t(x)=\log_2|[I,x]/[J,x]|
$$
increases by at least one from each group to the next. From any three groups in increasing order, every choice $a,b,c'$ satisfies
$$
                   t(b)-t(a)>R^A(t(c')-t(b)).                     \tag{1}
$$
The ratio is that of two adjacent rows in a positive separated system as in Note 1379, Lemma 4, allowing reversal. All constants may depend on the fixed parameters.

## 2. Fixing the marks

Use the recursion and extraction of Notes 1395 and 1490. At a nonterminal node let $N,K,\rho$ be the number of labels, integer target size and ratio bound, so $N/K\le\rho$. Outside recursive hits and lower-rank cases we have as many fixed groups of size at least $c_0 K$ as needed. In the original six rows $F_0,\ldots,F_5$ all entries are positive and each adjacent ratio increases between successive groups by at least $H$. There are three blocks of two rows. At most one cut is undetermined. By reversing the orders if needed it has unread left row $U=F_u$, $u=1$ or $3$, and read right row $V=F_{u+1}$. A preselected function $W$ on the groups is within a factor $C_0$ of a common positive multiple of $V$. Write $t=\log_2(V/U)$.

Use $A_0$ for the mark in the block ending at $u$, $B$ for the next mark and $C$ for the third mark. Fix the groups of $B,C$ and their references. Reserve a run of working groups for $A_0$, the two references of its block and the cut. If $u=1$ the run precedes both marks, with $B<C$. If $u=3$ it lies between $C$ and $B$. The already determined cut can be kept outside this run with all required spare groups.

For each fixed pair $B,C$ define a partial function of five labels. The labels are three auxiliary columns and $p,q$. Let $I'$ comprise the three auxiliary columns and $B,C$ in a fixed order. Put
$$
     \lambda=\log_2\left|\frac{[I',p]W(q)}{[I',q]W(p)}\right|,
                 \qquad b=\lfloor\log_2\lambda\rfloor              \tag{2}
$$
when both determinants and both readings are nonzero and $\lambda\ge1$. On any set of $l\ge1$ labels at most $O(l)$ different bins $b$ occur, since the two marks add only a bounded number of real parameters to the polynomial quotient in Note 1486, Section 3.

Use separate working groups in the order
$$
 \begin{array}{c|cc}
    &\text{before }p<q&\text{after }p<q\\ \hline
 u=1 & 1\ \text{auxiliary}&2\ \text{auxiliaries}\\
 u=3 & 2\ \text{auxiliaries}&1\ \text{auxiliary}.
 \end{array}
$$
With either choice, precisely $u$ columns of $I'$ precede $p,q$ and $5-u$ follow. In the sorted determinant, the inserted label occupies row $u$. Every nondiagonal term is at most $1/H$ times the diagonal term in magnitude, by removal of inversions. The determinant of the change of coordinates cancels. Hence
$$
              |\lambda-(t(q)-t(p))|\le 1+2\log_2 C_0 .            \tag{3}
$$
Taking $H$ sufficiently large makes $\lambda$ lie between half and twice the increment, always at least one. Equation (3) holds for all choices from the five groups and the fixed mark groups.

## 3. Selecting bins separately, counting together

Take $s=\lfloor c_0 K/2\rfloor$, with bounded small thresholds handled by taking all labels. Fix an integer $D\ge1$ and a real $L\ge1$. For each pair $B,C$ apply the nested interval lemma of Note 1488 with $h=5$ to (2). There are
$$
                      O_D\big(N(N/s)^{4/5+1/(5D)}\big)
$$
selected pairs of a label and a bin. For each such pair $A_0,b$ form ratios
$$
                    \frac{W(A_0)}{W(B)}\,2^{j2^b/2},
                      \qquad 1\le j\le\lceil8L\rceil ,             \tag{4}
$$
where the readings are positive. Include the bounded choices for the other cut, and invert ratios on returning from a reversed order.

For completeness, color ordered triples of fixed representatives of the working groups by whether the first increment of $t$ exceeds $L$ times the second. Finite Ramsey gives any prescribed fixed number of representatives of one color. For the decreasing color, taking groups with spare representatives on both sides gives the same strict inequality for every triple of labels in three ordered retained groups. Indeed use the representative after the first, before the second and after the third to decrease the first difference and increase the second. This branch does not depend on the mark labels.

In the other color use $Z_0<Z_1<\cdots<Z_{D+1}<Z_e$ among the representatives. Inside each stretch from $Z_i$ to $Z_{i+1}$ for $1\le i\le D+1$, with $Z_{D+2}=Z_e$, put the five groups of Section 2. Put two representatives of the same color between the groups of $p$ and $q$. Leave enough additional groups around **each** of the five groups for its use as the mark group with both block references in the stretch. Choose $2s$ labels in each group. Put
$$
 X_i=t(Z_i)-t(Z_0),\qquad Y_i=t(Z_e)-t(Z_i),\qquad
 I_i=\{b\in\mathbb Z:X_i/(4L)\le2^b\le2Y_i\}.
$$
By the color applied to $Z_0$ and the two representatives inside the stretch, $X_i/L\le t(q)-t(p)\le Y_i$. Thus (3) places every bin from the product in $I_i$. These intervals are nested.

For each fixed successful pair $B,C$ the nested interval lemma supplies $i\le D$ and $b\in I_{i+1}$ paired with at least $s$ labels $A_0$ in one group of stretch $i$. With $T=2^b$ we have
$$
              0<t(Z_{i+1})-t(A_0)\le 4LT,\qquad T/2\le Y_{i+1}.
$$
Some $jT/2$ from (4) therefore puts $t(A_0)+jT/2$ between $t(Z_{i+1})$ and $t(Z_e)$. This is the required cut, with spare groups for the errors in $W$. Of the $\Omega(K^2)$ choices of $B,C$, a fixed fraction have the same $i$ and the same mark group. All their $\Omega(K^3)$ successful triples can use one simplex of fixed references, by Note 1387. Neither $b$ nor $j$ needs to be common. The total record count at this node is
$$
                       O_D\big(N^3(N/s)^{4/5+1/(5D)}L\big).
$$
Only the three actual marks enter the output. The auxiliary labels in (2) certify bins and cost no additional marks.

## 4. The tradeoff

Take $p_*=19/5$. Choose $\delta>0$ and $D$ with $\delta+1/(5D)<\xi/3$, and use $L=R^\delta$ at all nodes. Sampling a strong net for simplices on the list of records, with multiplicities, costs $O(\rho^{p_*}R^{\xi/2})$ points including the logarithmic factor. This also covers the case of two determined cuts. For the decreasing color first require $1+h(m-1)$ groups, where $h$ is a fixed integer with $h\delta>A+1$. Retain every $h$-th group. Consecutive sums of $h$ increments decrease by factors exceeding $L^h$. Summing the resulting geometric series gives (1) for large $R$, also for nonconsecutive triples. Intermediate labels were arbitrary. The original rows of Note 1379, Lemma 4, are determinants with the required common columns.

Use the four recursive families of Note 1490, Section 3. With $p_*>3$ the parameters there give ratio factors $\sigma$ and threshold factors $\lambda_0$ with $\sum\sigma^{p_*}<1/2$ over the children and $\lambda_0\ge\sigma^{2+\xi}$. In particular the full-space choice uses $3/5<\beta<2/3$, so $5-5p_*(1-\beta)<0$. A drop in affine dimension to at most four costs $O(\rho^3\exp(C\sqrt{\log(2\rho)}))$ as in Note 1395. For bounded ratios or $N\le\rho^3$ use a classical weak net or the whole list. Stop also at $\rho\le R^{1-\tau}$ and use the unrestricted bound of Note 1395 there at cost
$$
       O\big(\rho^{p_*}R^{(1-\tau)(4-p_*)+\xi/2}\big).
$$
The sum of $\rho^{p_*}$ over all nodes is at most $2R^{p_*}$. The combined cost is $O(R^{4-\tau/5+\xi})$. Along the path to a missed target the current threshold is at least $k(\rho/R)^{2+\xi}$ at a node with $\rho>R^{1-\tau}$. All extracted groups have size at least $c_0$ times this threshold. Bounded root ratios are dealt with by increasing the constant. This proves the theorem. $\square$
