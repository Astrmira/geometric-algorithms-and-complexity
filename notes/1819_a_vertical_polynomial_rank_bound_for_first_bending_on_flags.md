# 1819　首次弯曲可以发生在关联上，代价由每点的多项式求值秩控制

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [秩分段](438_rank_thresholds_and_shared_histories_on_long_rows.md#main) · [局部曲率](439_simultaneous_slope_and_curvature_from_one_equation.md#main) · [双坐标运动](1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md#main) · [核验](../experiments/handbook_20261223/vertical_ranks_and_paired_motions.py) · [English proof](#english)

<a id="main"></a>

给一个简单二分图，左侧称点 $p$，右侧称行 $r$，关联 $(p,r)$ 称旗。共 $J$ 行，$I>0$ 面旗。每行给定一层 $\ell(r)$，空层略去，共 $L$ 层。舍去空层时也略去对应坐标。给每面旗一份实向量
$$
                         (X,Z_1,\ldots,Z_L).
$$
同一点在不同行的向量可以不同。在每条第 $\ell$ 层的行上，$X$ 互异，$Z_1,\ldots,Z_{\ell-1}$ 各为 $X$ 的仿射函数，而 $(X,Z_\ell)$ 中每条直线至多含 $B$ 项，$B\ge1$。后续坐标任意。

对固定点 $p$，记 $b_p$ 为它在单层中最多出现的次数，$r_p(D)$ 为总次数至多 $D$ 的实多项式在它的全部旗向量上的求值秩。记 $Z=\lceil\log_2(4I)\rceil$。

**定理。** 存在绝对常数 $C$ 使
$$
 \boxed{\quad I\le C J(Z^8+BZ^5)
                 +C Z^2\sum_p b_p\, r_p(\lceil C Z^5\rceil).\quad}          \tag{1}
$$
这里 $X$ 也可随旗改变。若向量在同一点固定，则用 [1511](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md#main) 有更好的对数次数。式 (1) 的用途是允许同点各旗不同，甚至能在低次多项式下区分一部分旗。

## 1　按旗施用秩分段

可删去长度小于 $t=64 Z^2$ 的行，代价小于 $Jt$。若有余旗，记其数为 $I'$，作均匀概率 $\mu$。以下对余旗做 [438](438_rank_thresholds_and_shared_histories_on_long_rows.md#main) 的标号论证。取 $h=Z,\ V=2$，层的二叉树高度 $H\le 2Z$，次数 $d_j=(j+1)t$，$d=d_h$，阈值 $\lambda_j=t2^{j-1}$。层号空缺或树的补位可留零坐标。记 $T_i^j$ 是对前缀 $(X,Z_1,\ldots,Z_i)$ 的次数 $d_j$ 求值秩减去 $\lambda_j\mu$ 的最大极小化集。逐项使用该文的引理如下。

* 每个 $X$ 值的质量至多 $1/t$，$\lambda_h\ge I'$。故 $T_i^0=\varnothing$，$T_i^h$ 为全体。固定 $j$ 后这些集合随 $i$ 缩小。每旗的 $j_i=\min\{j:\text{旗在 }T_i^j\}$ 非降，最多跳变 $h$ 次。
* 将非跳变步分成极大二叉树区间 $[a,b]$，每段 $j_{a-1}=\cdots=j_b=j$。每旗至多 $2hH$ 段。对一条第 $\ell$ 层的行，至多删去 $hd$ 面旗后，全行至 $\ell-1$ 的历史相同。所有起点 $a\le\ell$ 的可能段及对应 $j$ 合计至多 $2hH$ 种。这一步只要求前 $\ell-1$ 份坐标在本行仿射。
* 对区间和 $j$，写 $Y=(X,Z_1,\ldots,Z_{a-1})$，$W=\sum_{k=a}^b c_k Z_k$，$c_k$ 为独立变量。用在 $T_b^j$ 消失的次数至多 $d_j$ 的关系 $P(Y,W)=0$，系数在 $\mathbb R(c)$。在某旗固定 $Y$ 后至少有一条关系对自由变量 $W$ 不恒零，就称有效。按 438 式 (3) 在每一深度和每个 $j$ 上求和，自己所用段中有无效段的旗数至多 $I'hHV/t\le I'/8$。删掉这些旗。

这些集合和方程用最初的 $I'$ 面旗选定。删旗不需要重算。

## 2　沿行求导时的统一次数

每个区间和 $j$ 取一条一般关系，在所有有效旗上有效。按 [439 引理 1](439_simultaneous_slope_and_curvature_from_one_equation.md#main) 先对系数变量求导，再共同选实参数使所用重数保持。若旗处的根重数为 $e$，记 $Q=\partial_W^{e-1}P$，$D=Q_W$，有 $D\ne0$。沿隐式分支 $Q(Y,W(Y))=0$ 取
$$
        g_k(Y)=-Q_{c_k}(Y,W(Y))/D(Y,W(Y)),\qquad a\le k\le b .
$$
它们给出本旗各 $Z_k$。每行每个相关段至多去掉 $8d^2+Bd$ 面旗后，对每面余旗和它所用的起点 $a\le\ell$ 的每段，沿本行仿射前缀 $Y(X)$ 有：

1. 段内 $k<\ell$ 的 $g_k$ 局部等于该行仿射函数。
2. 若 $\ell$ 在本段，则 $g_\ell$ 沿此参数的二阶导数非零。

共去掉 $O(JhH(d^2+Bd))$ 面旗。固定段、$j,e$ 后，上述梯度和 Hessian 的全部分量在旗处均为原旗向量的有理函数，**共用分母** $D^5$，分子、分母次数至多 $5d$。事实上沿 $Y_\alpha$ 求导等于使用 $(D\partial_{Y_\alpha}-Q_{Y_\alpha}\partial_W)/D$。一次后分母为 $D^3$，两次后为 $D^5$，最后代入线性的 $W$。这只陈述各旗处的导数值，不要求各旗选同一局部分支。

## 3　固定点与一类旗

在一个点 $p$ 的余旗上，先按全部 $T_i^j$ 的进出记录分类，再按该记录所用各段的根重数细分。固定一类 $A$。所有旗有同一跳变表、分段和各段有理公式。令 $U$ 有一个初始分量及每个跳变步各一分量，至多 $h+1$ 个。每旗取初始分量一，跳变步早于本旗行层时取该步的行内仿射斜率，其余分量取零。

考虑 $A$ 中某旗的层 $\ell$ 是非跳变步。给出一个关于原旗向量 $F$ 及 $U$ 的多项式 $P_\ell(F,U)$，在 $U$ 上二次齐次，在 $F$ 上次数 $O(dhH)$。它在本旗处非零，在 $A$ 中属于更晚层的每面旗处为零。

构造时，按时间读至包含 $\ell$ 的段之前。$X$ 和跳变坐标的速度取相应 $U$ 分量。每个完整段将前缀速度向量乘以第 2 节中各梯度，得到段内各速度。这些都是关于 $U$ 的线性式。经过 $k$ 个完整段，所有已读速度可用前 $k$ 个公共分母之积，分子、分母对 $F$ 次数均至多 $5dk$，因为每段只代入一次，梯度在给定旗向量上直接计算。设当前段的前缀速度为 $v$。取
$$
                            v^\top \nabla^2 g_\ell\,v
$$
清去分母即得所需式。在自己的行上和任一更晚的行上，先前各速度都由第 2 节第 1 项正确读出。当前段的前缀沿行仿射，无二阶项。故第 2 项保证本行非零，更晚的行由第 1 项给零。即使两层在同一段也成立。

对 $A$ 的每个在用非跳变层取一面旗。按层序排，以上多项式的求值矩阵为非零对角的三角矩阵。记 $r_A(D')$ 为仅在 $A$ 上关于 $F$ 的求值秩，取 $D'=C_1dhH$。二次单项式数至多 $\binom{h+2}2$，每个单项式乘原求值空间维数至多 $r_A(D')$。加上至多 $h$ 个跳变层，得到
$$
                        |A|\le C_2 b_p h^2 r_A(D').                         \tag{2}
$$

## 4　各类的秩只付一次

每个 $T_i^j$ 都是次数 $d_j$ 求值向量的闭集，即任何表外旗的求值向量均不在表内向量张成空间。否则添入它不增加秩且严格增加权重，与极小性矛盾。对每个 $j$ 记一面旗首次离开 $T_i^j$ 的时刻，从未离开记为 $L+1$。按这些时刻的元组作字典升序，同一元组内按重数元组作字典升序。

对每类 $A$ 可选一个关于 $F$ 的多项式，在本类处处非零，在所有后续类上为零。具体地，每个有限离开时刻取一个在该时刻 $T_i^j$ 上消失、在 $A$ 处处非零的次数 $d_j$ 以内的多项式。闭集性质和避开有限个真子空间保证存在。取这些因子的积，杀掉离开元组更晚的所有类。再乘本类每段的 $\partial_W^e P$（代入本段 $W$）。本类此值非零，重数元组更晚的类在首个不同段给零。总次数至多 $(h+1+2hH)d$。

在每类取实现 $r_A(D')$ 的一份多项式基，逐类乘上述因子。按类顺序限制任何线性关系，依次看出各系数为零。因此
$$
                 \sum_A r_A(D')\le r_p(D'+(h+1+2hH)d).                    \tag{3}
$$
把 (2)、(3) 对点求和，加回删旗，在 $d=O(Z^3)$、$hH=O(Z^2)$ 下得到 (1)。$\square$

沿行的插值只负责让本层曲率与未来的零曲率可区别。沿同一点的多项式求值秩负责让这些区别不能无限次重复。第 4 节避免按历史种数或重数取值种数相乘。

---

<a id="english"></a>

# A vertical polynomial rank bound for first bending on flags

Consider a simple bipartite graph of sites and $J$ rows with $I>0$ flags. Rows have layers $1,\ldots,L$ after omitting empty layers. Give each flag its own real vector $F=(X,Z_1,\ldots,Z_L)$. On a layer $\ell$ row the $X$ values are distinct, each $Z_i$ for $i<\ell$ is affine in $X$, and no line contains more than $B\ge1$ of the pairs $(X,Z_\ell)$. At a site $p$, let $b_p$ be its maximum degree in any layer and $r_p(D)$ the evaluation rank of real polynomials of total degree at most $D$ on its flag vectors. Put $Z=\lceil\log_2(4I)\rceil$.

**Theorem.** For an absolute $C$,
$$
 I\le C J(Z^8+BZ^5)+C Z^2\sum_p b_p\,r_p(\lceil C Z^5\rceil).
$$

*Proof.* Discard rows shorter than $t=64Z^2$, at cost at most $Jt$. If there are $I'>0$ remaining flags, use the uniform probability on them and regard them as labels in [438](438_rank_thresholds_and_shared_histories_on_long_rows.md#main). Take $h=Z$, $V=2$, binary tree height $H\le2Z$, degrees $d_j=(j+1)t$, $d=d_h$ and thresholds $\lambda_j=t2^{j-1}$. Padding uses zero coordinates. Let $T_i^j$ be the largest minimizer of the degree $d_j$ evaluation rank on the prefix through $i$ minus $\lambda_j$ times mass. We detail the consequences of 438 used here.

* The mass of any $X$ value is at most $1/t$ and $\lambda_h\ge I'$. The sets at $j=0,h$ are empty and full respectively. For each $j$ they decrease with $i$, so the first containing index $j_i$ has at most $h$ increases.
* Partition the non-increase steps into maximal dyadic intervals $[a,b]$ with $j_{a-1}=\cdots=j_b=j$. Each flag uses at most $2hH$ intervals. On any row of layer $\ell$, after removing at most $hd$ flags, histories through $\ell-1$ agree. At most $2hH$ interval and index choices with $a\le\ell$ occur there. Only the earlier affine coordinates are needed.
* For one interval and index, write $Y=(X,Z_1,\ldots,Z_{a-1})$, $W=\sum_{k=a}^b c_k Z_k$ with independent indeterminates $c_k$. Use the relations $P(Y,W)=0$ over $\mathbb R(c)$ of degree at most $d_j$ from 438 on $T_b^j$. Call a flag effective if some relation remains a nonzero polynomial in the free variable $W$ at its $Y$. By summing (3) of 438 over levels of the tree and indices, at most $I'hHV/t\le I'/8$ flags are ineffective on a used interval. Remove these. The sets and relations always refer to the original $I'$ flags.

For each interval and index take a generic relation effective at every effective flag. As in [439, Lemma 1](439_simultaneous_slope_and_curvature_from_one_equation.md#main), differentiate in the parameters before choosing common real values preserving the multiplicities. For root multiplicity $e$ put $Q=\partial_W^{e-1}P$, $D=Q_W\ne0$ at the flag. Along the corresponding implicit branch of $Q=0$, take $g_k(Y)=-Q_{c_k}/D$. These functions give the coordinates $Z_k$ there. Removing at most $8d^2+Bd$ flags per row and relevant interval ensures that along its affine prefix, the functions for $k<\ell$ in the interval are locally the affine coordinates, and the second derivative for $k=\ell$ is nonzero if present. The total removal here is $O(JhH(d^2+Bd))$.

For a fixed interval, index and multiplicity, every gradient and Hessian entry at a flag is a rational function of $F$ with common denominator $D^5$, with degrees at most $5d$. Indeed differentiation uses $(D\partial_{Y_\alpha}-Q_{Y_\alpha}\partial_W)/D$, giving denominators $D^3$ and $D^5$, and the value substituted for $W$ is linear. The local branches need not agree.

At one site classify surviving flags first by all memberships in the $T_i^j$, then by root multiplicities on all used intervals. Fix a class $A$. Introduce a vector $U$ with an initial component and one component per increase step, at most $h+1$ in total. On each flag take initial value one and, for increases earlier than its row layer, take the corresponding affine slopes. Use zero for unused components.

For each occupied non-increase layer $\ell$ in the class we construct a polynomial in $F,U$, quadratic homogeneous in $U$ and of degree $O(dhH)$ in $F$, nonzero on its own flag and zero on all later flags in the class. Starting with the $X$ and increase velocities given by $U$, process the complete intervals before the one containing $\ell$. Multiply the prefix velocities by the gradients to get the new velocities. These are linear in $U$ with common denominator the product of the preceding interval denominators. After $k$ intervals the degrees are at most $5dk$, as every gradient is evaluated directly at the supplied flag. Write $v$ for the prefix velocity at the start of the current interval. Clear denominators in $v^\top\nabla^2g_\ell\,v$. The velocities used are correct on the given row and every later row. The prefix is affine there. The local second derivative is nonzero on the given row and zero on every later one, including those within the same interval.

Taking one flag per occupied non-increase layer gives a triangular evaluation matrix with nonzero diagonal. Write $r_A(D')$ for the evaluation rank on $A$ in $F$ alone, $D'=C_1dhH$. Counting quadratic monomials in $U$ and adding at most $h$ increase layers gives
$$
                             |A|\le C_2 b_p h^2 r_A(D').
$$

Finally the ranks of these classes can be added. Every $T_i^j$ is closed in the degree $d_j$ evaluation matroid, since adding an outside vector in the span would strictly improve the objective. Order classes lexicographically by the list of first exit times from the $T_i^j$ for each $j$, with no exit last, and then lexicographically by their multiplicity lists. For each finite exit of a class $A$ choose a degree at most $d_j$ polynomial vanishing on the set at the exit and nonzero everywhere on $A$. This follows from closedness and avoidance of finitely many proper subspaces. Multiply these polynomials and, for each used interval, the factor $\partial_W^e P$ evaluated at its linear $W$. This product is nonzero on $A$ and zero on every later class, by the first differing exit or multiplicity. Its degree is at most $(h+1+2hH)d$. Multiplying a realizing basis for each class by its product yields linearly independent evaluations on the whole site, by successive restriction. Hence
$$
                       \sum_A r_A(D')\le r_p(D'+(h+1+2hH)d).
$$
Sum over sites and restore the removal costs. Since $d=O(Z^3)$ and $hH=O(Z^2)$ the asserted bound follows. $\square$
