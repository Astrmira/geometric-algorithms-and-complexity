# 1481　排列耦合若失败，同一行中必须出现价格与横距同时分离的长列

2026-12-25 UTC · 手册第 2 问 · [矩形密度](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main) · [双终点对偶](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#main) · [排列条件](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只考虑行和相等的表

终点 $z$ 取自 $n$ 阶排列图形，两轴秩均除以 $n$，概率 $\nu_z=1/n$。每行有起点 $p$ 和数 $0\le r_{pz}\le\nu_z$，只在 $z\ge p$ 时可取正值，各行的和都等于 $\delta>0$。行有概率 $\mu_p$。允许起点相同的行，以下保留行标号。用
$$
          S(u)=\sum_{p\le u\le z}\mu_p r_{pz}
$$
表示深度。假定有终点价格 $b_z$ 满足
$$
    S(z\wedge w)\le b_z+b_w\quad\text{对所有 }z,w,\qquad
    B=\sum_z\nu_z b_z,\quad L=\log_2(4/\delta),\quad
    \xi=LB/\delta^2 .                                                \tag{1}
$$
包括 $z=w$。删去零概率行后，在被使用的点上 $b_z>0$。

若 [排列条件](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#main) 失败，就有 $\xi\to0$ 的这种表。确实，在排列上用 $\delta=h/n$ 取 [极小极大证明](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#main) 中的测试。对每个耦合可取一个测试使收益小于 $c\delta^2/L$，其中 $c$ 可以任意小。有限极小极大与对称运输对偶给出 (1) 且 $B\le c\delta^2/(2L)$。反过来这样的序列也会否定耦合条件。还可见 $\delta\to0$，由 [无条件估计](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#main) 知 $\xi\gtrsim 1/L$。

先按 $\mu$ 抽一行，给定该行后独立按 $r_{pz}/\delta$ 抽终点。以下所有同一次实验中的点都来自同一行。

## 2　三次抽取检验任意预置分界

为每个 $z$ 在每个坐标上各给一张至多 $M$ 项的实数表。这些表可以依赖整个输入和价格，在抽行之前选定。记 $x,y$ 为两轴，也允许交换它们。

**引理 1。** 三个依次抽出的点 $w,u,z$ 满足下列全部条件的概率至多 $2MB/\delta^2$，
$$
  b_w\le b_z,\quad y_w,y_u\ge y_z,\quad
  \text{在 }z\text{ 的横坐标表内有 }t\text{ 使 }x_w\le t\le x_u .   \tag{2}
$$

**证明。** 固定 $z,t$。在所有价格至多 $b_z$、纵坐标至少为 $y_z$ 且横坐标至多为 $t$ 的终点里取最靠右的 $v$。若不存在，则无贡献。若 $w$ 作证，且 $r_{pz}>0$，则 $p\le z\wedge v$。同时 $z\wedge v\le u$。所以所有能这样取到 $w,z$ 的行，其合格 $u$ 的原权重乘以行概率后求和至多 $S(z\wedge v)\le2b_z$。抽 $w$ 的条件概率至多一，抽 $z$ 的概率至多 $\nu_z/\delta$。乘上抽 $u$ 时的归一化因子 $1/\delta$，对 $z,t$ 求和即得。

这里 $v$ 无须属于被抽到的行。若只准在每行内选 $v$，上述跨行求和会失效。

## 3　价格不能集中

**引理 2。** 当 $\xi\to0$ 时，两次抽取所得的点可比的概率趋于零。对任意固定 $Q>1$，其价格之比落在 $[1/Q,Q]$ 内的概率也趋于零。

**证明。** 有序可比事件的概率至多
$$
       \delta^{-2}\sum_z\nu_z S(z)\le 2B/\delta^2 .
$$
交换两点即可，包括两点相同的情形。

按 $Q^j<b_z\le Q^{j+1}$ 分组，记 $t_j=Q^{j+1}$，组质量为 $n_j$，第 $p$ 行投在本组的总权为 $s_j(p)$。取 $0<\tau<1$，令 $m_j$ 为满足 $s_j(p)\ge\tau\delta$ 的行的总概率。在这些行与本组上，深度至多 $2t_j$，因为任一公共点可上移到相交子族内两个极值终点的逐坐标最小值。若 $m_j>0$，边权 $e_j\ge\tau\delta m_j$。归一化后用 [密度估计](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main) 得
$$
       \tau^2\delta^2 m_j^2 \le e_j^2
                    \le C t_j m_j n_j\log_2(4/(\tau\delta)).
$$
由 $\sum_j t_j n_j\le QB$ 可知，固定 $\tau,Q$ 时 $\sum m_j=o(1)$。除去这些行，任何连续三组在该行的总条件概率至多 $3\tau$。两点价格相差至多 $Q$ 倍时所在组相同或相邻。令 $\tau$ 趋于零即得。

## 4　任意固定长度的分离

**定理 3。** 沿 (1) 中 $\xi\to0$ 的序列，固定 $d\ge3$ 和任意常数 $Q>1$。同一行抽 $d$ 个点，以趋于一的概率，按横坐标递增排列后纵坐标严格下降，价格两两相差大于 $Q$ 倍。并且对其中每三个按此顺序排列的点 $i,j,l$，
$$
 \begin{aligned}
 b_i<b_l &\quad\Longrightarrow\quad x_l-x_j>Q(x_j-x_i),\\
 b_i>b_l &\quad\Longrightarrow\quad y_i-y_j>Q(y_j-y_l).
 \end{aligned}                                                       \tag{3}
$$

**证明。** 由引理 2 只须处理间距。固定任意小的 $\eta>0$。两次抽取在一轴上的距离不超过 $\eta\delta$ 的概率至多 $2\eta+1/(n\delta)$。这是由归一化秩和单点概率上限得到的。由 $2B\ge\sum_z\nu_z S(z)\ge\delta/n$，有 $1/(n\delta)=o(1)$。

在每个坐标 $v$ 预置分界
$$
             v-\eta\delta(1+1/(2Q))^j,\qquad j=0,1,\ldots
$$
直到所减的量首次至少为一。表长为 $O_{Q,\eta}(L)$。排除过小的距离后，若 (3) 第一行失效，则 $x_l-x_i\ge(1+1/Q)(x_l-x_j)$。在 $l$ 的表内必有 $t\in[x_i,x_j]$。对 $(w,u,z)=(i,j,l)$ 使用引理 1。第二行失效时交换两轴并倒序使用。对固定数目的有序三元组求并，概率为 $o(1)$。最后令 $\eta$ 趋于零。

取 $d=(m-1)^2+1$，$m\ge3$。由单调子列引理，可取 $m$ 点使价格递增，或交换两轴后递增。沿此子列价格和相邻横距均每步放大超过 $Q$ 倍。单调子列引理在这里仅用到，以每个位置结尾的最长增、减子列长度之对互异。

这是任意固定长度和倍率的必要条件。长度和倍率尚不能与输入规模无关地同时取到足以导出矛盾的数值。

<a id="english"></a>

# Widely separated triples in any obstruction to permutation coupling

**Abstract.** If the permutation coupling estimate fails, then within a random row of the dual tests, every fixed number of random targets forms an antichain with probability tending to one. Prices are pairwise separated by any fixed factor. In each triple the price comparison of the two ends forces a corresponding separation of the coordinate gaps. The proof uses a common probe for all rows passing a prescribed cut.

## 1. Tables with fixed row sums

Let the targets $z$ form a permutation plot of size $n$, using ranks divided by $n$ on each axis, with probabilities $\nu_z=1/n$. A row consists of a source $p$ and weights $0\le r_{pz}\le\nu_z$ supported on $z\ge p$, with sum $\delta>0$. The law of the rows is $\mu$. Distinct rows may share their source coordinates. Write
$$
            S(u)=\sum_{p\le u\le z}\mu_p r_{pz}.
$$
Assume target prices satisfy
$$
     S(z\wedge w)\le b_z+b_w\quad\text{for all }z,w,\qquad
     B=\sum_z\nu_z b_z,\quad L=\log_2(4/\delta),\quad
     \xi=LB/\delta^2 .                                               \tag{1}
$$
This includes the diagonal. After removal of zero-probability rows the price is positive on every used target.

Failure of [Hypothesis A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md#english) gives such tables with $\xi\to0$. Indeed use the [minimax tests](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#english) on permutations with $\delta=h/n$. For every coupling one of these tests has payoff below $c\delta^2/L$ with $c$ arbitrarily small. Finite minimax and the symmetric transport dual give (1) with $B\le c\delta^2/(2L)$. Conversely such a sequence contradicts the coupling estimate. The [unconditional estimate](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#english) gives $\xi\gtrsim1/L$, hence $\delta\to0$.

Sample a row with law $\mu$ and then draw targets independently from $r_{pz}/\delta$ in that same row.

## 2. Testing three draws against prescribed cuts

At each target $z$ prescribe at most $M$ real cuts on each axis. They may depend on the table and all prices and are fixed before the row is drawn. Write $x,y$ for the two coordinates in either order.

**Lemma 1.** The probability that successive draws $w,u,z$ satisfy all of
$$
   b_w\le b_z,\quad y_w,y_u\ge y_z,\quad
   x_w\le t\le x_u\text{ for some first-axis cut }t\text{ of }z       \tag{2}
$$
is at most $2MB/\delta^2$.

*Proof.* For fixed $z,t$ take the rightmost target $v$ of price at most $b_z$, ordinate at least $y_z$, and abscissa at most $t$. If none exists there is no contribution. When $w$ witnesses (2) and $r_{pz}>0$, we have $p\le z\wedge v$. Also $z\wedge v\le u$. Consequently the sum, weighted by row probabilities, of the original eligible $u$-weights over rows allowing such $w,z$ is at most $S(z\wedge v)\le2b_z$. The conditional probability for $w$ is at most one and that for $z$ at most $\nu_z/\delta$. Include the normalization $1/\delta$ for the draw of $u$ and sum over $z,t$. $\square$

The witness $v$ need not belong to the row drawn. This permits summation over all rows with one probe.

## 3. Price separation

**Lemma 2.** As $\xi\to0$, two draws are comparable with probability tending to zero. For each fixed $Q>1$ the probability of a price ratio in $[1/Q,Q]$ also tends to zero.

*Proof.* For one direction of comparison the probability is at most
$$
                \delta^{-2}\sum_z\nu_z S(z)\le 2B/\delta^2 .
$$
Exchange the draws for the other direction, including equality.

Form groups $Q^j<b_z\le Q^{j+1}$ of mass $n_j$, and write $t_j=Q^{j+1}$. Let $s_j(p)$ denote the row mass in group $j$. For $0<\tau<1$ let $m_j$ be the probability of rows with $s_j(p)\ge\tau\delta$. Within those rows and group $j$ the depth is at most $2t_j$ by taking the coordinatewise minimum of two extremal targets in an intersecting family. When $m_j>0$, the edge weight satisfies $e_j\ge\tau\delta m_j$. Normalizing and applying the [density estimate](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#english) gives
$$
       \tau^2\delta^2m_j^2 \le e_j^2
                    \le C t_j m_j n_j\log_2(4/(\tau\delta)).
$$
Since $\sum_j t_j n_j\le QB$, for fixed $\tau,Q$ we have $\sum_j m_j=o(1)$. Outside these rows every three consecutive groups have conditional probability at most $3\tau$. Two prices within a factor $Q$ belong to the same or adjacent groups. Let $\tau$ tend to zero. $\square$

## 4. Separation at every fixed length

**Theorem 3.** Along any sequence in (1) with $\xi\to0$, fix $d\ge3$ and $Q>1$. With probability tending to one, $d$ draws from the same row are strictly decreasing in their second coordinate when put in increasing order of the first, and their prices are pairwise separated by factors greater than $Q$. Moreover, for every triple $i,j,l$ in that order,
$$
 \begin{aligned}
 b_i<b_l &\quad\Longrightarrow\quad x_l-x_j>Q(x_j-x_i),\\
 b_i>b_l &\quad\Longrightarrow\quad y_i-y_j>Q(y_j-y_l).
 \end{aligned}                                                       \tag{3}
$$

*Proof.* By Lemma 2 only the gaps remain. Fix a small $\eta>0$. The probability of a difference at most $\eta\delta$ on one axis for two draws is at most $2\eta+1/(n\delta)$ by normalized ranks and the single-point cap. We have $2B\ge\sum_z\nu_z S(z)\ge\delta/n$, so $1/(n\delta)=o(1)$.

At coordinate $v$ prescribe
$$
                  v-\eta\delta(1+1/(2Q))^j,\qquad j=0,1,\ldots
$$
stopping when the subtracted quantity first reaches one. There are $O_{Q,\eta}(L)$ cuts. Away from the small gaps, failure of the first line of (3) gives $x_l-x_i\ge(1+1/Q)(x_l-x_j)$. Thus the list at $l$ contains a cut in $[x_i,x_j]$. Apply Lemma 1 with $(w,u,z)=(i,j,l)$. For the second line exchange the axes and reverse the order. Take a union bound over the fixed number of ordered triples and let $\eta$ tend to zero. $\square$

In particular, for fixed $m\ge3$ take $d=(m-1)^2+1$. The longest increasing and decreasing price subsequences ending at the different positions give distinct pairs of lengths. Hence some subsequence of length $m$ has increasing prices, after exchanging the axes if necessary. Both prices and consecutive first-coordinate gaps grow by factors greater than $Q$ along it. This is a necessary condition with fixed length and factor. It does not contradict the existence of such tables.
