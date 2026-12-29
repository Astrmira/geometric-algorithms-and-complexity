# 2048　一行分成少于平方根那么多组，知道直线和一点后只读出所在组

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [常数组扩张](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) · [原来的整行规则](1893_constant_seeds_for_interpolation_of_arbitrary_fixed_arity_on_long_rows.md#main) · [临界例子](2049_integer_transversals_and_random_groups_at_the_square_root.md#main) · [有限核验](../experiments/handbook_20261223/local_groups_transversals_and_two_sided_growth.py) · [English proof](#english)

<a id="main"></a>

## 1　只额外知道一段同行信息

给定简单二部图，两侧叫点和行，各有 $m^{3+o(1)}$ 个标号，每个度都是 $m^{1+o(1)}$，误差一致。任意 $u$ 个点和 $v$ 条行间的边数满足
$$
                        e(u,v)\le m^{o(1)}((uv)^{2/3}+u+v).          \tag{1}
$$
在每行上将邻点任意划分为至多 $m^{1/2-\delta}$ 组，$0<\delta<1/2$ 固定。不要求组是连续段，不同行的分组也无须相容。允许以下并行操作。

* 知道两位不同邻居便知道其中心，点、行两侧都可用。
* 知道行和其中一点便知道该点所在组的全部点。

**定理。** 给定 $\eta>0$，可以只选有界个起始标号，在有界轮内知道至少 $m^{3-\eta}$ 个点。两个界只依赖 $\delta,\eta$。若只允许起始点，给每条起始行换取两个邻点并增加一轮即可。

只用第一条规则时，[1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) 要求覆盖点集的组数低于 $m^2$ 一个固定幂。这里同一行不同组即使从不相互激活，只要逐行组数低于平方根一个固定幂也够用。证明需要统计**两组已知点生成的行**。只数由一组生成的行会漏掉主要情形。

<a id="cover"></a>

## 2　把任意两组能生成的点数压到同一上界

下文将逐行给定的组称为行内组。取 $0<\epsilon<\min(\eta,\delta,1/4)/20$，整数 $L>5/\epsilon$。以单个点或空集为 $\mathcal S_0$。从两个 $\mathcal S_i$ 集合的并出发，更新两轮，所得点集及其子集构成 $\mathcal S_{i+1}$。$\mathcal S_i$ 的每集至多用 $2^i$ 个起点和 $2i$ 轮。令 $n$ 为实际点数，$q_i$ 为覆盖至少 $(3/4-i/(2L))n$ 个点所需的最少 $\mathcal S_i$ 集合数。因 $1\le q_L\le q_0\le n$，有相邻两级满足
$$
                 r=q_i\le m^\epsilon q,\qquad q=q_{i+1}.
$$

若 $q\le m^{2-\epsilon}$，取后一层的 $q$ 个集合所覆盖的点及其全部边。边数 $m^{4+o(1)}$，两侧剥至最小度 $m^{1-o(1)}$ 后仍保有同一主幂的边。具体可用初始边数除以初始总顶点数的两倍作门槛。最大度保证两侧规模仍为 $m^{3+o(1)}$。将这 $q$ 集合限制到所剩的点。以 $\beta=1$ 及目标损失 $\min(\eta,1)/2$ 用 [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main)，只用常数个集合和常数轮普通更新就够。各集合本身可并行得到。

故设 $q>m^{2-\epsilon}$。只要某个 $\mathcal S_{i+1}$ 集合含有超过 $2n/q$ 个未删点，就删去其中未删点。这样的集合用了少于 $q$ 个，因而删点数不到 $(3/4-(i+1)/(2L))n$。原来 $r$ 个最优覆盖集还覆盖一个至少有 $n/(2L)$ 个点的集合 $Y$。给每个 $Y$ 点指定一个覆盖它的编号，称为它的颜色。任意一或两种颜色的点，更新两轮后仍只能在 $Y$ 中得到至多
$$
                              w=2n/q                               \tag{2}
$$
个点。子集和空集都允许。

<a id="pairs"></a>

## 3　排除重复颜色，再用不同颜色配对

有 $m^{3+o(1)}$ 条行各含 $m^{1+o(1)}$ 个 $Y$ 点，由度数求和及最大度即得。在每条这样的行中，只看至少有 $t=m^{1/2+\delta/2}$ 个 $Y$ 点的行内组。舍去量每行至多 $m^{1-\delta/2}$，故余量仍有 $m^{1+o(1)}$。任何一个这样的组都可先用其中两个点生成行、再用其中一点读完整组。两点各有颜色，故由 (2)
$$
                              t\le w,\qquad q\le 2n/t.             \tag{3}
$$
由 (1)，固定至多 $w$ 个点，与它们各有至少 $t$ 条边的行至多有
$$
                   m^{o(1)}(w^2/t^3+w/t)                           \tag{4}
$$
条。确实，行数为 $v$ 时以 $tv$ 作左端，吸收右端的线性 $v$ 项即可。

若一行在所看部分有两个同色点，则单取这种颜色就能生成该行和它的至少 $t$ 个 $Y$ 点。因此有这种重复的行数除以 $m^3$ 至多
$$
 \frac{r\,m^{o(1)}}{m^3}(w^2/t^3+w/t)
       \le m^{\epsilon+o(1)}\left(\frac{m^3}{q t^3}+\frac1t\right)
       \le m^{-\Omega(1)}.
$$
余下的每一行各给 $m^{2+o(1)}$ 对不同颜色。固定一对时，两轮后它所给各行都有至少 $t$ 个点在同一份大小至多 $w$ 的输出中。因此
$$
 \begin{aligned}
     m^{5-o(1)}&\le r^2m^{o(1)}(w^2/t^3+w/t),\\
     1&\le m^{2\epsilon+o(1)}
               \left(\frac{m}{t^3}+\frac{q}{m^2t}\right)
       \le m^{2\epsilon+o(1)}
               \left(\frac{m}{t^3}+\frac{2m}{t^2}\right)=o(1).
 \end{aligned}
$$
最后一步用 (3)。这证明了定理。$\square$

第二条规则在证明中只用在刚由两个点确定的行。即使只能在这种时刻任选这两点之一、读出其所在组，结论仍成立。

---

<a id="english"></a>

# Recovering only the group of a known point on a known line

## 1. A local rule

Consider a simple bipartite graph with $m^{3+o(1)}$ vertices on either side, called points and lines. All degrees are $m^{1+o(1)}$ uniformly. Between any $u$ points and $v$ lines assume
$$
                         e(u,v)\le m^{o(1)}((uv)^{2/3}+u+v).         \tag{1}
$$
On each line partition the neighbors arbitrarily into at most $m^{1/2-\delta}$ groups, for fixed $0<\delta<1/2$. Use parallel updates.

* A vertex on either side becomes known from any two distinct known neighbors.
* A known point on a known line reveals its entire group on that line.

**Theorem.** For every $\eta>0$, boundedly many initial vertices suffice to reach at least $m^{3-\eta}$ points in boundedly many rounds. Both bounds depend only on $\delta,\eta$. Two neighbors and one extra round can replace each initial line.

## 2. A common bound for the output of two colors

Choose $0<\epsilon<\min(\eta,\delta,1/4)/20$ and an integer $L>5/\epsilon$. Let $\mathcal S_0$ consist of singletons on the point side and the empty set. To form $\mathcal S_{i+1}$ take the union of two members of $\mathcal S_i$, apply two rounds, and allow any subset of the resulting points. A member of $\mathcal S_i$ costs at most $2^i$ seeds and $2i$ rounds. Write $n$ for the actual number of points and let $q_i$ be the fewest members covering at least $(3/4-i/(2L))n$ points. Since $1\le q_L\le q_0\le n$, for some adjacent levels
$$
                   r=q_i\le m^\epsilon q,\qquad q=q_{i+1}.
$$
If $q\le m^{2-\epsilon}$, keep the points covered by an optimal family at the latter level and all their edges. There are $m^{4+o(1)}$ edges. Peel at the initial edge count divided by twice the initial vertex count. At least half the edges remain, so the maximum degree bound gives $m^{3+o(1)}$ vertices per side. Restrict the cover to these points and apply [1933](1933_two_neighbor_generation_from_groups_below_two_thirds.md#main) with $\beta=1$ and loss $\min(\eta,1)/2$. Boundedly many covering sets followed by boundedly many ordinary updates suffice. Form the covering sets in parallel.

Suppose $q>m^{2-\epsilon}$. While a member of $\mathcal S_{i+1}$ contains more than $2n/q$ undeleted points, delete these points. Fewer than $q$ sets have been used, so fewer than $(3/4-(i+1)/(2L))n$ points have been deleted. An optimal cover at level $i$ still covers a set $Y$ of at least $n/(2L)$ undeleted points. Color each such point by one of its covering sets. Two rounds from any one or two color classes of $Y$ reach at most
$$
                                  w=2n/q                           \tag{2}
$$
points of $Y$, by the stopping condition and closure under subsets.

## 3. Repeated colors and distinct pairs

By the degree bounds, $m^{3+o(1)}$ lines each have $m^{1+o(1)}$ points of $Y$. On each keep only groups with at least $t=m^{1/2+\delta/2}$ points of $Y$. This costs at most $m^{1-\delta/2}$ points per line. Any two points in such a group reveal the line and then the group. Using the colors of those two points in (2) gives
$$
                              t\le w,\qquad q\le2n/t.               \tag{3}
$$
By (1), a fixed set of at most $w$ points has at most
$$
                        m^{o(1)}(w^2/t^3+w/t)                      \tag{4}
$$
lines meeting it at least $t$ times. Indeed insert $tv$ on the left and absorb the linear term in $v$.

If a line has two retained points of the same color, that color reveals the line and at least $t$ of its points in $Y$. The number of such lines divided by $m^3$ is bounded by
$$
 \frac{r\,m^{o(1)}}{m^3}(w^2/t^3+w/t)
    \le m^{\epsilon+o(1)}\left(\frac{m^3}{q t^3}+\frac1t\right)
    \le m^{-\Omega(1)} .
$$
Each remaining line gives $m^{2+o(1)}$ distinct pairs of colors. For a fixed pair, each line it gives meets the same output set of at most $w$ points at least $t$ times. Hence
$$
 \begin{aligned}
      m^{5-o(1)}&\le r^2m^{o(1)}(w^2/t^3+w/t),\\
      1&\le m^{2\epsilon+o(1)}
           \left(\frac{m}{t^3}+\frac{q}{m^2t}\right)
       \le m^{2\epsilon+o(1)}
           \left(\frac{m}{t^3}+\frac{2m}{t^2}\right)=o(1),
 \end{aligned}
$$
using (3). This proves the theorem. The second rule was needed only when two points determine a line, and then only for the group of one of them. $\square$
