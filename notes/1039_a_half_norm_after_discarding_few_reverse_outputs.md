# 1039　只删少量反向输出，就能把平移算子的范数压到一半

2026-12-23 UTC · [二进制翻位](1037_binary_decrement_operators_limit_even_correlated_clock_words.md#main) · [正负平移](1038_an_exponential_translation_loss_without_independent_marker_coordinates.md#norm) · [English proof](#english)

<a id="main"></a>

## 1　两张位置表之间的有标号二部图

在交换群里给两张有限表 $U,V$，给 $n\ge1$ 个步号，平移量为 $x_1,\ldots,x_n$。从 $U$ 到 $V$ 选取任意一批边
$$
       (u,i,v),\qquad v=u-x_i .
$$
同一 $(u,i)$ 只有一条边，不同步号的平移量可以相同。每边赋予一个反向输出
$$
                        y=u+x_i .
$$
端点、度数和矩阵项始终按两份点表和实际步号计，$U,V$ 在群中可以相交。

**定理 1。** 对 $0<\delta\le1$，有一张反向输出表 $Y$，满足
$$
                |Y|\le \frac{2n|U|}{\sqrt{n\delta}} .               \tag{1}
$$
删去所有反向输出在 $Y$ 中的边，余图的邻接算子从 $\ell^2(U)$ 到 $\ell^2(V)$，每条边带权 $1/n$，其范数满足
$$
                    \boxed{\displaystyle
                       \|D\|_{2\to2}\le(1+\delta)/2.}                \tag{2}
$$
只控制输出的不同取值数。被删边的条数可能很大。把 $Y$ 移交给后续编码正需要这种口径。

<a id="shared"></a>

## 2　两头共有的步号

令 $h=\sqrt{n\delta}$。先把收到多于 $h$ 条边的反向输出列进 $Y$，删去这些边。第一批至多有 $n|U|/h$ 个值。以下的度数和步号都在第一次删除后计算。记左、右点的入射步号集为 $B(u),C(v)$。同一点每个步号至多出现一次。

对每条中间边 $(u,i,v)$，考察同时在两头出现的每个 $j\in B(u)\cap C(v)$。有三条边
$$
                u-x_j \ \longleftarrow\ u\
                   \longrightarrow\ v\
                   \longleftarrow\ u'=v+x_j,
$$
箭头按二部图从左表指向右表，中间步号为 $i$，外侧步号为 $j$。允许 $i=j$。关键等式是
$$
                        u+x_j=u'+x_i.                              \tag{3}
$$
固定 $u'\in U$ 和 $i$，左端是第一条边的反向输出，给定后至多有 $h$ 种第一条边。知道该边就知道 $u,j$，从而知道 $v$。不要求存在一条从 $u'$ 出发的 $i$ 边。由此
$$
               \sum_{(u,i,v)} |B(u)\cap C(v)|\le n|U|h.             \tag{4}
$$

若 $|B(u)|+|C(v)|>(1+\delta)n$，则中间边两头共有的步号超过 $\delta n$ 个。把所有这样的中间边的反向输出也放入 $Y$，第二批至多 $|U|h/\delta$ 个值。加上第一批即得 (1)。删去这些输出上的**所有**边只会降低度数。

<a id="estimate"></a>

## 3　把端点度数和换成算子范数

余图每条边均有 $d(u)+d(v)\le (1+\delta)n$，从而 $d(u)d(v)\le (1+\delta)^2n^2/4$。对任意向量 $f$，
$$
\begin{aligned}
    n^2\|Df\|_2^2
       &\le\sum_{v\in V}d(v)\sum_{(u,i,v)}|f(u)|^2\\
       &=\sum_{u\in U}|f(u)|^2\sum_{(u,i,v)} d(v)
         \le \frac{(1+\delta)^2 n^2}{4}\|f\|_2^2 .
\end{aligned}
$$
孤立点的贡献是零。故 (2) 成立。$\square$

该常数不能统一改为比 $1/2$ 小的常数。取 $U=V=\{0,1\}^n$，$x_i$ 为第 $i$ 个单位向量，保留所有合法下降边。每个反向输出恰有一个二，该位置恢复步号和出发点。全部 $n|U|/2$ 条边输出互异。若只允许删 $o(n|U|)$ 个输出，余下的归一化邻接矩阵在两个归一化常向量之间的配对仍至少是 $1/2-o(1)$。

<a id="english"></a>

## English proof

For edges $u\to v=u-x_i$ record the reverse output $u+x_i$. Remove outputs of multiplicity greater than $h=\sqrt{n\delta}$. There are at most $n|U|/h$ of them. If an index $j$ occurs at both ends of a surviving edge, the two outer edges have the same index $j$. The other left endpoint $u'=v+x_j$ satisfies $u+x_j=u'+x_i$. Given $u',i$, this specifies the reverse output of the first outer edge. At most $h$ such edges remain, and each recovers the original incidence. Summing common indices over all middle edges thus costs at most $n|U|h$.

If the degree sum at the ends exceeds $(1+\delta)n$, there are more than $\delta n$ common indices. Add the reverse outputs of these edges to the deletion table. This costs at most $|U|h/\delta$ further entries. In the remaining graph each edge has endpoint degree product at most $(1+\delta)^2n^2/4$. Cauchy–Schwarz on the incoming edges of each vertex gives (2), including parallel edges with distinct indices. The full Boolean downward graph has distinct reverse outputs and average degree $n/2$ on each side. Removing a vanishing fraction of $n|U|$ outputs cannot improve the limiting constant.
