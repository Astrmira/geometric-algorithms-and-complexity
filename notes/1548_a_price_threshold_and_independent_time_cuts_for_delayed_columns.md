# 1548　任取每行的价格门槛，并让每个纵坐标自选时间切口

2026-12-25 UTC · 手册第 2 问 · [延后问题](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md#main) · [矩形密度界](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main) · [此前的三点分离](1481_widely_separated_triples_in_any_obstruction_to_the_permutation_coupling.md#main) · [English proof](#english)

<a id="main"></a>
## 1　每个纵坐标的价格

在 [1547](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md#english) 的时间表示中，点 $i$ 在时刻 $i$ 到达，纵坐标 $y_i$，概率为 $\nu_i$。行 $p$ 有概率 $\mu_p$，截止时刻 $T_p$ 和纵门槛 $a_p$。行内只在 $i\le T_p,\ y_i\ge a_p$ 时使用 $r_{pi}\in[0,\nu_i]$，每行总量为 $\delta$。令 $S$ 为权重 $\mu_p r_{pi}$ 的闭矩形 $[i,T_p]\times[a_p,y_i]$ 的深度。定义
$$
 b_i=\sup_{t\ge i} S(t,y_i),\qquad
 B=\sum_i\nu_i b_i,\qquad L=\log_2(4/\delta),\qquad
 \xi=LB/\delta^2.
$$

对每行任取 $s_p>0$。对有权重的一项 $(p,i)$，若存在
$$
          j\le i,\quad a_p\le y_j\le y_i,\quad b_j\le s_p\le b_i,    \tag{1}
$$
就收下这一项。$j$ 在本行的权重可以为零。

**定理。** 收下的各项总权重为 $O(\sqrt{B L})$。因此若有固定比例的权重可用这种方式收下，则延后问题的目标下界成立。即使把 $j\le i$ 放宽为 $j\le u\le T_p$，其中 $u\ge i$ 来自第 $i$ 项自选的至多 $m$ 个预定时刻，总权重也只增加到 $O(\sqrt{m B L})$。

证明只需把 $s_p$ 分档。给每个终点独立地选出已经到达、纵坐标不超过它的廉价点中最高的一个。这样缩短后的矩形仍能使用原乘积容量。一个相交族中最低的顶边就能为全族支付。分档时不重复使用行，终点端按价格累加几何级数。

## 2　若下界失败

若 $\xi\to0$，从随机一行独立抽两个终点，按时间记为 $i<j$。对任意固定 $K>1$，以趋于一的概率同时有
$$
           y_i<y_j,\qquad b_i>K b_j,\qquad
             T_p-j+1 < (j-i)/K
$$
（最后一式在等概率排列上成立）。其中前两个结论还允许把 $b_i$ 换成 $i$ 到达时 $[a_p,y_i]$ 内**全部**已到达点的最低价格。

最后一式直接控制到截止时刻的距离，只要两次抽样。取任何给定的时间测度，都可以用该测度替代时间长度，具体见下文。这里的严格限制还不能排除这样的表。

<a id="english"></a>
# A price threshold and independent time cuts for delayed columns

**Abstract.** The delay formulation of rectangle selection has a useful truncation. Choose a price threshold separately for each row. Entries that are expensive but already have access to a cheap ordinate account for at most a constant times the conjectured bound on row mass. We also obtain separation from the actual deadline using only two draws, and a corresponding estimate for arbitrary distributions on time.

## 1. Model and price thresholds

Take a finite list of arrival times $1,\ldots,n$ with ordinates $y_i$ and positive probabilities $\nu_i$. A finite list of rows has probabilities $\mu_p$, deadlines $T_p\in[n]$ and lower ordinates $a_p$. Give each row weights $0\le r_{pi}\le\nu_i$ of sum $\delta>0$ supported on $i\le T_p$, $y_i\ge a_p$. Define
$$
 \begin{aligned}
 S(t,y)&=\sum_{p,i}\mu_p r_{pi}
                  {\bf1}_{i\le t\le T_p,\ a_p\le y\le y_i},\\
 b_i&=\max_{t\ge i} S(t,y_i),\quad B=\sum_i\nu_i b_i,\quad
 L=\log_2(4/\delta),\quad \xi=LB/\delta^2 .
 \end{aligned}                                                       \tag{2}
$$
The goal in [Note 1547](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md#english) is $\xi\gtrsim1$. Equal row sums suffice for its scheduling formulation by the same finite minimax as in [Note 1476](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#english). Indeed the tests choose a deadline, a lower ordinate and eligible subweights of total $\delta$. A mixture gives (2), and the maximizing distribution of releases has value $B$ since each column is independent. Conversely a distribution achieving the bound on all tests leaves less than $\delta$ bad mass at the corresponding threshold. Only the vertices of the subweight polytopes are needed.

Assign each row a positive number $s_p$. Prescribe for each $i$ at most $m\ge1$ times $u\ge i$ independently of the row. They may depend on the entire table. Call $(p,i)$ selected if $b_i\ge s_p$ and for one such time $u\le T_p$ there is an index $j$ with
$$
                     j\le u,\qquad a_p\le y_j\le y_i,\qquad b_j\le s_p.
                                                                        \tag{3}
$$
There is no requirement that $r_{pj}>0$.

**Theorem 1.** The total selected weight $e$ satisfies
$$
                         e\le C\sqrt{mBL} .                            \tag{4}
$$

Group rows by $2^{l-1}<s_p\le 2^l$. At a fixed level, make one copy of $i$ for each of its prescribed times, only when $b_i>2^{l-1}$. For that copy choose an index $j$ of greatest ordinate among
$$
                        j\le u,\quad y_j\le y_i,\quad b_j\le2^l .
$$
Omit the copy if this list is empty. For each selected entry assign its weight to just one witnessing copy. Move that copy to $(u,y_j)$. This works for all rows assigned to the copy because the chosen ordinate is at least every required lower ordinate. It only shrinks rectangles. The copy has capacity $\nu_i$ and the other endpoint has capacity $\mu_p$, so the same product bound holds.

For any subfamily with a common point at time $t$, take its lowest new upper ordinate $y_j$. The point $(t,y_j)$ lies in every original rectangle of the subfamily and $t\ge u\ge j$ for that extremal copy. Thus the new depth is at most $2^l$.

Write $a_l$ for the row mass, $n_l=\sum_{b_i>2^{l-1}}\nu_i$, and $e_l$ for the selected weight here. Use total target capacity $m n_l$, padding by unused labels. For $e_l>0$ the [rectangle density bound](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#english) gives
$$
                 e_l^2\le C 2^l a_l m n_l\log_2(8a_l m n_l/e_l).
$$
Set aside levels with $e_l\le e a_l/2$. On the others the logarithm is $O(\log_2(16m/e))$. Since $\sum_l a_l\le1$ and $\sum_l 2^l n_l\le4B$, Cauchy gives
$$
                  e^2\le C m B\log_2(16m/e).                          \tag{5}
$$
We can assume $e\ge \delta^2$ when using (5). In fact $B\gtrsim\delta^2/L^2$ by [the two-endpoint estimate](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#english) and $M\le2B$ of Note 1547. Thus $e<\delta^2$ already implies (4), and $m>1/\delta$ also makes (4) automatic. For the remaining range the logarithm in (5) is $O(L)$. This proves (4). $\square$

## 2. A compulsory order in one row

Sample $p$ with law $\mu$ and then take independent indices with probabilities $r_{pi}/\delta$. Define
$$
                 c_{pi}=\min\{b_v:v\le i,\ a_p\le y_v\le y_i\}.
$$
This is positive on used entries of positive row mass since each such probe sees the entry at time $i$.

**Corollary 2.** Along a sequence with $\xi\to0$, for any fixed $K>1$ two draws, put in time order $i<j$, satisfy with probability tending to one
$$
                       y_i<y_j,\qquad c_{pi}>K b_j .                 \tag{6}
$$
In particular ties have vanishing probability.

For two independent draws in their original order, the probability that the first index is at most the second and its ordinate is at least the second's is at most $B/\delta^2$. Charge the first entry at the second point and bound the second weight by its target probability. Exchange the draws as well.

Use (4) with $m=1$ and each index prescribing its own time. Take $s_p=b_i$ with one presampled $i$ per row. For a later $j$ with $y_j\ge y_i$ and $b_j\ge b_i$, the entry $j$ is selected at its own time. By (4) this costs $O(\sqrt{\xi})$ in probability. Now take $s_p=b_j$ with one presampled $j$, allowing the last inequality in (3) to read $b_v\le K s_p$. The proof of (4) changes only by a factor $\sqrt K$ since the moved depth is at most $K2^l$. On $b_i>b_j$ the earlier $i$ is selected whenever $c_{pi}\le K b_j$. This proves (6). $\square$

## 3. How close the later draw is to the deadline

At each index $i$ choose a probability $\sigma_i$ on times at or after $i$, before sampling the row. Define the interval mass to be zero when its endpoints are reversed.

**Lemma 3.** For two draws in their original order,
$$
     \mathbb E\big[{\bf1}_{y_i\le y_j}\,
              \sigma_i([\max(i,j),T_p])\big]\le B/\delta^2.          \tag{7}
$$
In fact replace $r_{pi}$ by $\nu_i$, retaining eligibility, and integrate the depth from the other draw at $(t,y_i)$ against $\sigma_i$. It is at most $b_i$.

For any fixed $K$ and an arbitrary positive measure $\eta_i$ of total at most one on the times from $i$ onwards, (7) implies
$$
  \Pr\{i<j,\ y_i\le y_j,\quad
          \eta_i([j,T_p])\ge \eta_i([i,j))/K,\quad
          \eta_i([j,T_p])\ge\delta^2\}=O_K(\xi).                     \tag{8}
$$
Use the first times the cumulative mass reaches each of the levels
$\delta^2/(2K+2)$ times successive powers of $1+1/(2K+2)$ up to one. Under the event one level lies strictly above the mass before $j$ and at most the mass through $T_p$. This gives $O_K(L)$ prescribed times. Use their uniform distribution in (7), ignoring unused levels. If no level is reached the event is empty.

In particular for the uniform target permutation take the uniform probability on all $n$ times restricted to $[i,n]$, without renormalizing. The event $T_p-j+1<n\delta^2$ together with $j-i\le K(T_p-j+1)$ costs at most $K\delta$ by the individual cap $1/(n\delta)$ on the first draw given the row and the second. As $\xi\to0$ we have $\delta\to0$ by the lower estimate for $B$ above. Thus the ordered draws satisfy
$$
                          T_p-j+1<(j-i)/K                            \tag{9}
$$
with probability tending to one. Unlike a comparison only among three sampled arrival times, (9) uses the actual row deadline. All fixed sample sizes obey the pair conclusions by a finite union bound. These are necessary conditions for failure and do not rule it out.
