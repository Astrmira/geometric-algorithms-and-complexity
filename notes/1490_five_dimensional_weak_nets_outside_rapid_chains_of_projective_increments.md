# 1490　五维弱网的 $27/7$ 次幂与射影对数急降链

2026-12-25 UTC · 手册第 2 问 · [带标记的切口选择](1489_the_five_dimensional_cut_either_has_cheap_marked_choices_or_rapidly_decreasing_increments.md) · [五维递归](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md) · [English proof](#english)

<a id="main"></a>
## 1　任意输入上的余项

取 $\mathbb R^5$ 中的 $n$ 个标号，允许重复，$R\ge2$，$k=\lceil n/R\rceil$。用 $[I,x]$ 表示有序五列 $I$ 和第 $x$ 列的原始齐次行列式。对两个共用四列的五元组 $I,J$，在分子分母都非零处写
$$
                      t(x)=\log_2|[I,x]/[J,x]| .
$$

**定理 1。** 任取固定的 $0<\tau\le1,\ \xi>0,\ A>0$ 和整数 $m\ge3$。存在大小至多
$$
                       C R^{\,4-\tau/7+\xi}                         \tag{1}
$$
的点集。若某个 $k$ 项表 $S$ 的凸包未被刺中，则在 $S$ 中有 $I,J$ 以及 $m$ 个两两不交的标号组 $G_1,\ldots,G_m$，每组至少有
$$
                          c k R^{-(2+\xi)\tau}                     \tag{2}
$$
项。$t$ 从每组到后一组至少增加一。任意三个先后组中任取 $a,b,c'$ 均有
$$
                t(b)-t(a)>R^A\big(t(c')-t(b)\big).                 \tag{3}
$$
这些组还保持同一个可逆正行系下全部相邻比值的分离，$t$ 就是其中一个相邻比值的对数。常数只依赖固定数据。

**推论 2。** 取 $\tau=1$。若每个重表中均没有这样的 $m$ 个单标号构成的急降链，则凸集弱网大小为 $O(R^{27/7+\xi})$。允许逐表不同的实尺度，无须预给全局区间。取任意固定正比例的子表满足排除条件也够，把门槛相应下调即可。后一种用法若把急降因子写为原参数的 $R^A$，可以把定理中的 $A$ 增大一。

**推论 3。** 若一般五维点表在某个序列上确需 $R^{4-o(1)}$ 个点，则对每个固定 $A,m$ 都存在未刺中表，其每个组达到 $k R^{-o(1)}$ 的量级。这里可先用 (1) 中的点集，同时额外放置任意不超过最小网大小一半的点。对趋向零的 $\tau$ 取 $\xi<\tau/14$，逐个固定参数应用定理再作对角选取即可。

式 (1) 保证刺中所有不含所述结构的目标。它没有对含结构的全部目标给出同样上界。

<a id="proof"></a>
## 2　局部成本

以下 $R$ 始终表示根参数。节点有 $N$ 个标号、实际门槛 $K$、参数上界 $\rho\ge N/K$，根为 $(n,k,R)$。记 $p=27/7$。取固定小量 $\delta>0$ 和固定正整数 $D$ 使 $\delta+1/(7D)<\xi/3$，并令 $L=R^\delta$。

沿用 [1395 第 2 至 5 节](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english) 的五维递归，删去额外投影及其体积条件。工作投影到五维和三维、原始六行及预选恢复均不变。正比例降秩由 1395 定理 2 的四维情形处理。满秩时，若目标在所有子表上都达不到各自门槛，原证明给出任意固定数目的有序组，每组至少 $c_0 K$ 项，两处切口至多一处未定，且有一侧已读。对每个候选读数分开应用 [1489](1489_the_five_dimensional_cut_either_has_cheap_marked_choices_or_rapidly_decreasing_increments.md#main)，$s=\lfloor c_0K/2\rfloor$。预选参数取固定常数，因而候选公式只有常数个。

若出现 1489 的廉价选择，三标记记录数与共同参考单形内成功数之比至多
$$
                 C_1 (N/s)^{3+6/7+1/(7D)} L
                        \le C_2\rho^p R^{\delta+1/(7D)} .
$$
给每份记录表取单形强网，保留重数。加上两个切口均已读的三标记情形和降秩情形，节点局部费用为 $O(\rho^p R^{\xi/2})$，对数费用已吸收。

否则得到在整数个整组上成立的急降因子 $L$。取整数 $h$ 使 $h\delta>A+1$，一开始就让 1489 输出至少 $1+h(m-1)$ 组，每隔 $h$ 步保留一组。任意取每组一列，相邻的 $h$ 项增量和逐项比较得比值大于 $L^h$。后面全部和小于前一项的 $1/(L^h-1)$ 倍，故 (3) 对整组成立。[1379 引理 4](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 的原始相邻行由共用四列的锚点给出，反转时交换两行即可。始终在原表上读出该链。

## 3　保持门槛并求和

沿用原证明选择常数的先后次序。令 $3/5<\beta<2/3$，取固定充分大的全空间划分基数 $b$。固定各多项式次数、分离倍率、所需组数与样本常数，随后再选全树深度 $J$，再选投影参数 $r$、锥分辨率 $v$ 与排序分块数 $w$。各子表使用门槛 $\lceil\lambda K\rceil$ 和参数上界 $\sigma\rho$。略去空表和小于门槛的表。四种选择为
$$
\begin{array}{c|c|c|c}
 &\text{数目上界}&\sigma&\lambda\\ \hline
 \text{全树}&(C b^5)^J& 2b^{-5J(1-\beta)}& b^{-5J\beta}\\
 \text{投影}&C r^e&C_1/r&c_1 r^{-(e-1)}\quad(1\le e\le3)\\
 \text{锥例外}&C r^B v^3\log^B(2v)&C_2/v&c_2\\
 \text{排序}&C(rv)^B w&C_3/w&c_3
\end{array}
$$
缩小固定正数 $c_i$ 或增大 $C_i$ 时按原证明次序进行。前面已固定的树可以影响后续常数。由 $p>3$ 和 $5-5p(1-\beta)<0$ 可依次使
$$
                  \sum_{\rm children}\sigma^p<1/2,\qquad
                0<\sigma<1,\qquad \lambda\ge\sigma^{2+\xi}.
$$
最后一条对首行用 $\beta<2(1-\beta)$，对第二行用 $e-1\le2$。所有参数独立于 $R$。当 $\rho$ 有界或 $N\le\rho^3$ 时直接用经典网或全表；这也允许所有需要的大样本条件和取整估计。

一旦 $\rho\le R^{1-\tau}$，用 1395 定理 2 的五维无条件网，费用为
$$
       O(\rho^4\exp(C\sqrt{\log(2\rho)}))
             =O(\rho^p R^{(1-\tau)(4-p)+\xi/2}) .
$$
小于二的参数可按二处理，非空任务总可保持参数至少一。按树求和，全部节点的 $\rho^p$ 之和至多 $2R^p$，得到 (1)。漏掉的目标若在某个子表达到门槛，就取其中达到该门槛的子表继续下降。必在尚未停止的节点得到急降链，此时 $\rho>R^{1-\tau}$，沿途实际门槛至少 $k(\rho/R)^{2+\xi}$，得到 (2)。证毕。

<a id="english"></a>
# Five-dimensional weak nets outside rapid chains of projective increments

**Abstract.** For arbitrary real point lists in dimension five we construct a partial net of size at most the reciprocal threshold to the power four minus one seventh, up to arbitrarily small power losses. Every missed target contains an arbitrarily long fixed chain of rapidly decreasing increments of the logarithm of a ratio of two determinants. A continuous tradeoff keeps the groups in a missed target large. The bound for all convex sets on unrestricted lists is still open at this exponent.

## 1. A structural alternative for arbitrary inputs

Consider $n$ labeled points in $\mathbb R^5$ with repetitions allowed. Put $R\ge2$ and $k=\lceil n/R\rceil$. Use $[I,x]$ for the determinant of five ordered homogeneous columns $I$ followed by column $x$. For two such tuples $I,J$ with four common columns put
$$
                      t(x)=\log_2|[I,x]/[J,x]|
$$
where both determinants are nonzero.

**Theorem 1.** Fix $0<\tau\le1,\ \xi>0,\ A>0$ and an integer $m\ge3$. There is a set of at most
$$
                          C R^{\,4-\tau/7+\xi}                      \tag{1}
$$
points with the following property. If it misses the hull of a $k$-list $S$, there are $I,J$ in $S$ and $m$ disjoint groups $G_1,\ldots,G_m$ in $S$ of at least
$$
                           c k R^{-(2+\xi)\tau}                    \tag{2}
$$
labels each. The value $t$ increases by at least one from each group to the next. For every three groups in order and every choice $a,b,c'$ from them,
$$
                  t(b)-t(a)>R^A\big(t(c')-t(b)\big).                \tag{3}
$$
The groups retain separation of all adjacent ratios in a common invertible positive coordinate system, with $t$ the logarithm of one of these ratios. Constants depend only on the fixed data.

**Corollary 2.** Taking $\tau=1$ gives weak nets of size $O(R^{27/7+\xi})$ when no heavy list contains even a chain of $m$ single labels as above. There is no need to prescribe common scales. It suffices to have a fixed positive fraction of each heavy list avoiding such chains. Apply the theorem at the correspondingly lower threshold, increasing $A$ by one if the forbidden factor is specified using the original parameter.

**Corollary 3.** If a sequence of general five-dimensional inputs requires $R^{4-o(1)}$ net points, then for every fixed $A,m$ there are missed lists with groups of size at least $k R^{-o(1)}$. One may add arbitrary points numbering up to half the minimum net size to the constructed partial net before choosing a missed list. Indeed take $\tau$ tending to zero and $\xi<\tau/14$ by a diagonal choice of fixed parameters.

Estimate (1) covers all targets without the stated structure. Its proof does not cover all targets containing that structure.

## 2. Local cost

Throughout let $R$ be the root parameter. A node has $N$ labels, actual count threshold $K$ and upper parameter $\rho\ge N/K$, starting at $(n,k,R)$. Write $p=27/7$. Choose a small fixed $\delta>0$ and a fixed positive integer $D$ with $\delta+1/(7D)<\xi/3$, and put $L=R^\delta$.

Use the [five-dimensional recursion, Sections 2 to 5](1395_a_near_cubic_weak_net_bound_with_four_polynomial_bit_coordinates.md#english), denoted by I, omitting the extra image and its volume hypothesis. Keep the working projections to dimensions five and three, the six original rows, the preselection and the recovery argument. Reductions to rank at most five on a constant fraction use the four-dimensional case of I, Theorem 2. In full rank if no child reaches its threshold on the target, the proof supplies any prescribed constant number of groups, each of size at least $c_0 K$, with at most one undetermined cut and a reading on at least one side of it. Apply the [marked alternative](1489_the_five_dimensional_cut_either_has_cheap_marked_choices_or_rapidly_decreasing_increments.md#english) separately for each candidate reading, taking $s=\lfloor c_0K/2\rfloor$. The preselection parameters are fixed constants as specified below, so the number of candidate formulas is bounded.

In the first outcome the ratio of the number of three-mark records to the number successful in the common simplex is at most
$$
                 C_1(N/s)^{3+6/7+1/(7D)} L
                        \le C_2\rho^p R^{\delta+1/(7D)}.
$$
Take a strong net for simplices on each record list, keeping multiplicities. The ordinary case with both cuts read costs $O(\rho^3\log(2\rho))$. Including the rank reductions gives local cost $O(\rho^p R^{\xi/2})$, absorbing the extra logarithm.

In the second outcome we get entire groups with decrease factor $L$. Fix an integer $h$ with $h\delta>A+1$, asking for at least $1+h(m-1)$ groups in that outcome. Keep every $h$-th group starting with the first. Take arbitrary labels in all the groups. Consecutive sums of $h$ increments are in ratio greater than $L^h$ by termwise comparison. All sums after one given sum total less than $1/(L^h-1)$ times that sum, proving (3) on the retained groups. By the [original ordered group lemma, Section 4](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) consecutive original rows are determinants with four common anchor columns. Reversal simply exchanges the two rows in the ratio. We use the original labels, independently of the working perturbation.

## 3. Keeping the thresholds and summing costs

Use the order of constants in I. Take $3/5<\beta<2/3$ and fix a sufficiently large full partition base $b$. Fix the degrees of individual polynomials, separation, required group counts and sample constants. Then choose full tree depth $J$, projection parameter $r$, cone resolution $v$ and sorted partition count $w$ successively. Give each child threshold $\lceil\lambda K\rceil$ and parameter bound $\sigma\rho$. Skip lists smaller than the threshold. The four families have bounds
$$
\begin{array}{c|c|c|c}
 &\text{count}&\sigma&\lambda\\ \hline
 \text{full leaves}&(C b^5)^J& 2b^{-5J(1-\beta)}& b^{-5J\beta}\\
 \text{projection}&C r^e&C_1/r&c_1 r^{-(e-1)}\quad(1\le e\le3)\\
 \text{exceptions}&C r^B v^3\log^B(2v)&C_2/v&c_2\\
 \text{sorted parts}&C(rv)^B w&C_3/w&c_3 .
\end{array}
$$
Constants in a later family may depend on the earlier fixed choices, with the same order as in I. Since $p>3$ and $5-5p(1-\beta)<0$, the parameters can be chosen to ensure
$$
                 \sum_{\rm children}\sigma^p<1/2,\qquad
                0<\sigma<1,\qquad \lambda\ge\sigma^{2+\xi}.
$$
For the last condition use $\beta<2(1-\beta)$ in the first row and $e-1\le2$ in the second. All choices are independent of $R$. For bounded $\rho$ or $N\le\rho^3$ take a classical net or the entire list respectively. This allows all required sample sizes and rounding estimates at nonterminal nodes.

Stop also when $\rho\le R^{1-\tau}$ and use the unconditional five-dimensional bound of I, Theorem 2. Its cost is at most
$$
      O(\rho^4\exp(C\sqrt{\log(2\rho)}))
             =O(\rho^p R^{(1-\tau)(4-p)+\xi/2}).
$$
Parameters below two can be treated at two, and the parameter is at least one for nonempty tasks. The sum of $\rho^p$ over the entire tree is at most $2R^p$. This gives (1). Whenever a missed target reaches a child threshold, descend with that many of its labels in the child. The chain must be found at a nonterminal node with $\rho>R^{1-\tau}$. Along this path the actual threshold stays at least $k(\rho/R)^{2+\xi}$, proving (2). $\square$
