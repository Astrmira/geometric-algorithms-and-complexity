# 1420　把跨带基边的刺穿问题归约到树上的横序分割

2026-12-24 UTC · 手册第 2 问 · [平面上界](1408_joining_records_on_a_vertical_line_improves_the_planar_weak_net_bound.md#english) · [English proof](#english)

<a id="main"></a>

## 1　树上的问题

给定有限有根森林。每条带正权的记录放在一个叶子上，可以多条同叶。记录另有序号 $j\in[ s ]$，代表横坐标所在的细条。总权为 $U$。在结点 $E$ 放记号 $t\in\{1,\ldots,s-1\}$，表示分开序号至多 $t$ 和大于 $t$ 的记录。记号只分开 $E$ 子树内的记录。

固定 $q>0$。要求对**每个**结点 $A$ 和其中任意一份逐项不超过原权的非负选权，若总和至少 $q$、每个序号至多 $q/4$，则在 $A$ 或其后代有一个记号分开两条正选权记录。记能保证的费用为 $B(s)U/q$。二分序号并在树上合并可得 $B(s)=O(\log^2(2s))$，下文关心能否更小。

## 2　从树记号造刺点

在长 $w>0$ 的闭区间 $I$ 内取按横序排列的细条，分界都避开起点。每条记录有起点 $(x_i,y_i)$，$x_i\in I$，以及通过起点的斜率为 $\gamma_i$ 的直线 $L_i$。令 $I^+$ 为两端各延长 $100w$ 的区间。紧凸集 $K$ 在 $I^+$ 上包含仿射图 $b$。它以总选权至少 $W>0$ 选取起点在 $K$ 内且 $L_i\ge b$ 于整个 $I^+$ 的记录。

**命题。** 存在绝对常数 $D$，若每条细条选权不超过 $W/(4D)$，这样的所有 $K$ 都可用 $O((1+B(s))U/W)$ 个点刺穿。记录的所有坐标和方向都可事先固定。无需对 $K$ 的纵高跨度作任何限制。

令 $c$ 为 $I$ 的中点，$H$ 为 $K$ 在 $c$ 处顶端高出基线的量。连结基线两端，得 $I$ 上每处顶端至少高出基线 $0.99H$，每个入选起点高出基线的量 $h_i$ 至多 $H/0.99$。因 $w|\gamma_i-b'|\le h_i/100$，当 $H=0$ 时所有入选记录用同一条直线 $b$，只需给每条总权至少 $W$ 的相同直线在 $c$ 处放一点。

当 $H>0$ 时，在参数平面 $(L_i(c),w\gamma_i)$ 中用半开二进正方形，取边长 $H/2000< a\le H/1000$。入选记录落在边长 $3H$ 的方形内，至多碰到 $D=7000^2$ 个格子。某格 $A$ 内有选权至少 $q=W/D$。

取有记录的格子按包含组成森林。在后代 $E$（可等于 $A$）的分界横坐标 $z$，以格内任一条记录直线 $L$ 给出两个点，纵坐标为
$$
                           L(z)\pm 3a_E .
$$
这里 $a_E$ 为该格边长。同格直线在 $I$ 内逐点相差至多 $2a_E$。若分界分开两条入选记录，连起点的线段在 $z$ 处至少达到 $L(z)-2a_E$。若低点不低于基线，低点命中。否则高点在基线之上且至多高出 $6a_E<0.99H$，高点命中。

森林可有限化。取足够细的一层使每个非空格仅含同参数记录，任意更细一层的要求都用该叶代表，在叶上直接用 $L(z)$。粗端取足够大的二进尺度，使非空格的记录集合以后不再变化。保留其最细代表，点的误差只会变小。于是每个记号至多花两个点，命题得证。

## 3　对递推的作用

在 [1408 第 6 节](1408_joining_records_on_a_vertical_line_improves_the_planar_weak_net_bound.md#english) 取更大的固定细条截断常数 $C$ 即可达到 $W/(4D)$ 的限制。按横距小区间分别使用命题，每条记录只进入一个小区间。二分选截线产生的 $L^2$ 项可整体换成 $1+B(s)$，$L=\lceil\log_2s\rceil$。这给出了改善上界的充分条件。树上的最坏下界本身不能转作凸集弱网下界。

<a id="english"></a>

## English proof

Place records of total weight $U$ on leaves of a finite rooted forest, each with a label in $\{1,\ldots,s\}$. A mark $(E,t)$ separates two records if both descend from $E$ and their labels lie on opposite sides of the cut after $t$. For every subtree $A$ and every choice of subweights in $A$ of total at least $q$ with at most $q/4$ per label, require a mark **in** $A$ separating two positively selected records. Suppose $B(s)U/q$ marks suffice.

Consider records consisting of a start $(x_i,y_i)$ in an ordered strip of an interval $I$ of length $w>0$, and a line $L_i$ through it with slope $\gamma_i$. Boundaries avoid all starts. A compact convex set contains the graph of an affine function $b$ over the interval extended by $100w$ in both directions. It selects records of weight at least $W$ with starts in the set and lines above or on $b$ over the extension. Assume at most $W/(4D)$ per strip, where $D=7000^2$. Then $O((1+B(s))U/W)$ points pierce all such sets.

Indeed let $c$ be the midpoint and $H$ the vertical height of the upper boundary above $b$ there. Joining to base endpoints gives height at least $0.99H$ throughout $I$ and $h_i=y_i-b(x_i)\le H/0.99$ at selected starts. Also $w|\gamma_i-b'|\le h_i/100$. If $H=0$, the selected lines coincide with $b$. Use the point over $c$ on each line carrying weight at least $W$.

For $H>0$ use dyadic squares in the coordinates $(L_i(c),w\gamma_i)$ with side $H/2000<a\le H/1000$. All selected records lie in a square of side $3H$ and hence in at most $D$ grid squares. One square $A$ has selected weight at least $q=W/D$. Use the inclusion forest of occupied dyadic squares. For a mark at a descendant $E$ of $A$, possibly $A$ itself, take the two heights $L(z)\pm 3a_E$ at the strip boundary $z$, using any line in $E$ and its square side $a_E$. All lines there differ by at most $2a_E$ throughout $I$. If the mark separates two selected records, the segment joining their starts reaches at least $L(z)-2a_E$ at $z$. Thus the lower point works if it is at or above the base. Otherwise the higher point lies between the base and the top, since it is above the base by at most $6a_E<0.99H$.

Truncate at a fine level separating distinct parameter pairs, using the exact line for a mark in a terminal square. On the coarse end the occupied partition eventually stabilizes, so keep the finest representative of that final partition. This can only reduce the side needed for the estimate. The asserted bound follows. In Lemma 6 of Note 1408, increasing the fixed strip cap denominator now allows $1+B(s)$ to replace the squared logarithm of the strip count.
