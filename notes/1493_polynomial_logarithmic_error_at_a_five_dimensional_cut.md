# 1493　五维未定切口，读数在对数上允许多项式误差

2026-12-25 UTC · 手册第 2 问 · [五维原证明](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english) · [常数精度矩阵条件](1404_multiplicative_lists_for_low_rank_matrices_and_a_conditional_weak_net_bound.md#english) · [两端实参数](1492_multiplicative_lists_for_sums_of_local_real_readings.md#english) · [English proof](#english)

<a id="main"></a>
## 1　只看原点表上的一个余子式矩阵

五维点表有 $n$ 项，令 $v_p=(1,x_p)$ 为第 $p$ 项的齐次列，$R\ge2$。满秩时取至多 $C R^4$ 个标号组成样本 $D$，使样本张成全空间，并击中所有至少有 $n/R^{7/2}$ 项的严格异号集
$$
                 \{p:F(v_p)G(v_p)<0\},
$$
其中 $F,G$ 为任意实线性形式。此类集合的 VC 维有绝对上界，故这样的样本存在。对样本中的五元组 $I$ 和整张原表取
$$
                           A_{I,p}=[I,p].
$$
这里行数 $M=O(R^{20})$，列数不受限。

**定理。** 对给定的输入族，假设每个充分小的固定 $\zeta>0$ 都能对每张满秩表选出上述样本，并给每行 $K=O_\zeta(1)$ 个正数、每列 $O_\zeta(R^\zeta)$ 个正数。每个非零项在对应两端各取一个数 $u,w$ 后满足
$$
                  |\log_2 |A_{I,p}|-\log_2 u-\log_2 w|\le R^{B_\zeta}.
$$
其中 $B_\zeta$ 为任意固定常数。则对每个固定 $\xi>0$，这族输入关于全体凸集的弱 $1/R$ 网有大小上界 $O_\xi(R^{3+\xi})$。

结论也适用于任何固定全局射影换图及逐列缩放后满足表条件的原始输入。证明直接使用原始仿射点上的子式，缩放只进入两张数表。低秩表直接用四维结论。无需对子表重选满足假设的新样本。

特别地，若对**一般秩六实矩阵**能给出定长行表、任意小正幂列长，且误差因子最多为 $2^{M^{O(1)}}$，就足以得到任意五维输入的近三次上界。[此前的矩阵条件](1404_multiplicative_lists_for_low_rank_matrices_and_a_conditional_weak_net_bound.md#english)要求常数精度。[上一条定理](1492_multiplicative_lists_for_sums_of_local_real_readings.md#main)已经达到新精度，但它要求有理系数的两端相加表示，尚未证明任意余子式表都有这种表示。

<a id="proof"></a>
## 2　两种精度怎样配合

样本上的符号锥把任意线性形式拆成至多六个余子式，样本外异号只损失 $O(n/R^{7/2})$ 项。预选表从头到尾不变，递归到小参数时须注意这批损失。本证明在每个子表重用同一张**原表矩阵**，把每次门槛缩小的幅度控制为参数缩小倍数的 $9/4$ 次方以内。因此门槛始终至少为 $n/R^{13/4}$，全部异号损失只占其趋零的比例。

四个内侧行中至多一个未精确读出。允许端行也未读出，因为两处切口都不用端行。在未定切口处将顺序定为左行 $U$ 未读、右行 $V$ 已有常数精度。若 $t=\log_2(V/U)$ 只有多项式量级的增长，[对数的等比数表](1394_a_geometric_mesh_of_logarithms_at_a_cut_with_one_known_row.md#english)及 $V$ 的准确读数就够。否则选出间隔超过误差很多倍的三列。在中间列上用两份粗表求切口门槛。用它和左标记上的粗读数估计 $t$ 的增长，公共单位消去。由于门槛两侧余量足够，**实际使用的相邻系数比仍只有常数因子的误差**。这与直接把一个多项式大小的对数误差代入对角占优证明有区别。

<a id="english"></a>
# Polynomial logarithmic error at a five-dimensional cut

**Abstract.** For almost cubic weak nets in dimension five, one can allow exponentially large multiplicative error in an auxiliary matrix estimate. One side of the cut is already read within a constant factor. We use a coarse reading only to locate a threshold with ample room on both sides. A small sample of cofactor rows suffices.

## 1. Hypothesis and reduction to forms

Let $R\ge2$, let $v_p=(1,x_p)$ be the homogeneous columns of $n$ labels in $\mathbb R^5$ and take $k=\lceil n/R\rceil$. For a full-rank list choose a spanning sample $D$ of at most $C R^4$ labels hitting all sets
$$
                    \{p:F(v_p)G(v_p)<0\}
$$
of size at least $n/R^{7/2}$, where $F,G$ are linear. Such samples exist by the VC theorem since the ranges are Boolean combinations of four open halfspaces. Add a basis if necessary. Write $[I,p]$ for the determinant with five sample columns $I$ followed by $v_p$.

**Theorem 1.** Consider a family of inputs on which, for every sufficiently small fixed $\zeta>0$, a sample as above can be chosen with the following property. For some constants $K,B$ there are lists of positive numbers of length at most $K$ on the rows $I$ and $K R^\zeta$ on the columns $p$. For each nonzero $[I,p]$, some pair $u,w$ from these lists satisfies
$$
                  |\log_2 |[I,p]|-\log_2 u-\log_2 w|\le R^B .
                                                                    \tag{1}
$$
Then for every fixed $\xi>0$ there is a weak net for convex sets of size $O_\xi(R^{3+\xi})$. Constants can depend on the family and the parameters in the hypothesis.

If the sample columns and the original columns are transformed by a common invertible matrix and individual nonzero scalars, the absolute determinant changes by a row factor times a column factor. Thus the estimates on a given sample transfer in either direction. Sign disagreements of two forms are preserved by the corresponding change of coordinates.

For any nonzero form $F$ take its closed sign cone on the sample, imposing equality at its zeros. This cone is pointed since $D$ spans. Its section at value one of the sum of the sign-adjusted evaluations is compact and has vertices at intersections of at least five independent sample kernels. By convexity $F$ is a positive combination of at most six signed cofactor forms. For any two terms the strict disagreement set misses the sample. Off fewer than $15 n/R^{7/2}$ exceptional labels the sum has absolute value equal to the sum of absolute values. A largest term now gives, at every such label with nonzero value,
$$
      |\log_2|F(v_p)|-\log_2 c_F-\log_2 W_F(p)|\le E=R^B+3 .       \tag{2}
$$
Here $W_F(p)$ is in the list of $p$, and $c_F$ is among at most $6K$ possible units for $F$. The choice of unit can vary with the label at this point.

## 2. The five-dimensional input

We use Sections 2 to 5 of Note 1395, with the additional projection and its spread hypothesis omitted, as in Note 1490. We state the inputs to the modification. At a node of $N$ labels, threshold $k'$ and upper ratio $\rho\ge N/k'$, a concentration on a flat of dimension at most four on a fixed fraction of a target is handled by the four-dimensional bound in Note 1395, Theorem 2. This costs $O(\rho^3\exp(C\sqrt{\log(2\rho)}))$. Otherwise, on missing the four original families of recursive nets, a target has any prescribed constant number of ordered groups of at least $c k'$ labels. There are six invertible linear coordinates $F_0,\ldots,F_5$ positive on them. Each adjacent ratio grows by a factor greater than a fixed large $H$ between any two successive groups. Of the four internal coordinates, all but at most one have preselected positive readings within a fixed factor times an individual common unit. An endpoint may also be unread and is never a boundary coordinate at a cut. All accurate readings come from bounded menus when the partition parameters are fixed.

Pair the coordinates in order. A mark in a group between two fixed references serves each pair. At a cut between adjacent pairs, with boundary coordinates $U,V$ and neighboring marks $A,B'$, the required coefficient ratio is within a fixed factor of
$$
                      \frac{U(A)}{V(B')}\,s,                       \tag{3}
$$
where the ratio $V/U$ at the left references and marks is much smaller than $s$ and at the right references and marks much larger. In particular $s$ may range between ratios at two fixed spare labels between the blocks, each in its own group. The diagonal dominance proof in Note 1395, Section 4 places all successful combinations in one fixed simplex of the references. With both boundary rows accurately read the original construction supplies (3). At most one cut remains. Reverse both orders if necessary, taking the reciprocal on return, so that $U$ is missing and $V$ has a reading $W$ with
$$
         c_V V(p)/C_0\le W(p)\le C_0 c_V V(p)
$$
on the retained groups, for a fixed unit and an absolute comparison factor of the construction. We use different notation for this accurate unit and those in (2).

For each of the six forms discard the exclusions of (2). Section 4 below ensures this costs $o(k')$ in total. Retain a most frequent tuple of units within each group, then sufficiently many groups with the same tuple. The number of alternatives is fixed before the group count is chosen. We still have groups of at least $c' k'$ labels for a constant $c'>0$. Put
$$
              t(p)=\log_2(V(p)/U(p)),\qquad
              d(p)=\log_2(W_V(p)/W_U(p)).
$$
For some common real $b$ we have $|d(p)+b-t(p)|\le2E$. The numbers $d(p)$ are selected from the at most $T^2$ log ratios in the column list, $T=\lceil K R^\zeta\rceil$.

## 3. The two sizes of increments

Reserve a long constant sequence of single representatives, one per group, with unused groups between consecutive representatives and on both ends. These spare positions accommodate either adjoining block, the second cut and the other references. We can use a middle representative's entire group by leaving one extra representative on either side. Color ordered pairs according as their $t$ increment is at most $32E$ or greater. Finite Ramsey gives a homogeneous sequence of any required constant length. The colors are used only after the groups have been obtained.

**Small increments.** Take $m+2$ representatives and write $w_i$ for their $m+1$ consecutive increments. All lie between one and $32E$. For some consecutive two we have $w_{i+1}\ge(32E)^{-1/m} w_i$. Place the left block between the first two of these three representatives, the right block after the third, and let $Z$ be the middle one. Then $x=t(Z)-t(A)$ lies in $[1,w_i]$. The first element $z\ge x$ of the geometric mesh from one to at least $32E$ with ratio $1+(32E)^{-1/m}$ satisfies $x\le z\le x+w_{i+1}$. The formula
$$
                        \frac{W(A)}{W(B')}\,2^z                     \tag{4}
$$
gives (3) with $\log_2 s=t(A)+z$ and factor $C_0^2$. Choosing $m$ large in terms of $B,\zeta$, the mesh has size $O(R^\zeta)$.

**Large increments.** Use five consecutive representatives $P_1,\ldots,P_5$ of the homogeneous subsequence. Put the left block before $P_1$ and the right block after $P_5$. The entire group of $P_3$ is between $P_2$ and $P_4$. We need a number $z_*$ between the smallest and largest selected $d(p)$ in that group.

Sort the log ratios of all the column lists for the labels at the node, with multiplicities and any fixed tie rule. Split into $w=\lceil R^{6\zeta}\rceil$ parts as equally as possible, omitting empty parts. Record both extreme values of every nonempty part. Recurse on the distinct labels in each part at threshold $\lceil c' k'/2\rceil$. If these nets miss the target, the selected ratios in the indicated group cannot all belong to one part. A recorded value $z_*$ as required therefore exists, also for equal values.

Use (4) with $z=z_*-d(A)$, listing every choice of recorded value and of a log ratio at the left mark. The quantity $t(A)+z$ lies between $t(P_2)-4E$ and $t(P_4)+4E$. In particular it is bracketed by $t(P_1),t(P_5)$, so (3) holds with the same fixed factor $C_0^2$. The coarse error is absorbed by the placement of the threshold, without changing the comparison factor in the simplex argument. This uses $O(wT^2)=O(R^{8\zeta})$ choices per triple. The successful choice can change with the marks.

## 4. The initial sample works throughout the recursion

Take $0<\xi\le1$, $p=3+\xi/3$, $\alpha=\xi/6$ and $0<\zeta<\alpha/20$. Stop at $\rho\le R^\alpha$ using the general five-dimensional upper bound $O(\rho^4\exp(C\sqrt{\log(2\rho)}))$, using two as the ratio if needed. Also stop at $N\le\rho^3$ by taking every label. Initially $k'=k$ and $\rho=R$.

For each child take the ceiling of $\lambda k'$ as threshold and $\sigma\rho$ as upper ratio, skipping insufficient lists. The first four families of Note 1490, Section 3 have the following bounds, with fixed constants and $3/5<\beta<2/3$:
$$
\begin{array}{c|c|c}
 \text{number at most} & \sigma & \lambda\\ \hline
 (C b_*^5)^J & 2 b_*^{-5J(1-\beta)} & b_*^{-5J\beta}\\
 C r^e & C_1/r & c_1 r^{-(e-1)}\quad(1\le e\le3)\\
 C r^A v^3\log^A(2v)& C_2/v&c_2\\
 C(rv)^A w_0 & C_3/w_0&c_3
\end{array}
$$
Choose the base $b_*$ first, then separation and group counts including the finite selections in Sections 2 and 3. Choose $J,r,v,w_0$ successively as sufficiently large constants, as in Note 1490. Since $p>3$ and $\beta<2/3$, these families together have $\sum\sigma^p<1/4$ and $\lambda\ge\sigma^{9/4}$. All powers in their fixed menus have already been absorbed into constants.

For the additional sorted parts use $\lambda=c'/2$ and $\sigma=C_4 R^{-4\zeta}$ with a sufficiently large constant. Indeed each contains at most $NT^2/w+1$ distinct labels, and $N>\rho^3>R^{3\alpha}$ absorbs rounding. Their total contribution to $\sum\sigma^p$ is $O(R^{6\zeta-4p\zeta})=o(1)$ and $\lambda\ge\sigma^{9/4}$. All $\sigma<1$ for large $R$. Along every path the threshold is therefore at least
$$
                        k(\rho/R)^{9/4}\ge n/R^{13/4}
$$
at nonterminal nodes. The $O(n/R^{7/2})$ exceptions are negligible even there. Every child list consists of distinct original labels, so the comparison to original counts is valid.

For each fixed menu pool all choices of (4) on all triples of labels, with multiplicities. For a surviving target at least $(c' k')^3$ triples supply an image in the fixed reference simplex. A strong net for simplices on this list costs $O(\rho^3 R^{8\zeta}\log(2R))$ by the VC theorem. The ordinary cuts are no more expensive. Including flat reductions and terminal nodes the cost at each node is $O(\rho^p R^{\xi/2})$. Since $\sum\sigma^p<1/2$ over the children, summing gives $O(R^{p+\xi/2})$, proving the claim. All uses of the ordered groups, cofactor cone and final combinations concern the original labels. The auxiliary perturbations for the working partitions of Note 1395 leave these labels unchanged. $\square$

**Consequences.** An estimate for all real matrices of rank at most six with constant row length, column length $O_\gamma(M^\gamma)$ for each $\gamma>0$, and logarithmic error bounded by any fixed polynomial in $M$ would suffice by taking $M=O(R^{20})$. The same conclusion holds on any family where the displayed sample matrices have the representation of Note 1492 with fixed endpoint dimensions and coefficient bit bounds polynomial in $R$, allowing row and column factors. Neither representation is asserted here for general five-dimensional lists.
