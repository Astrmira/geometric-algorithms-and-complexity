# 1981　不规则取点的实数项可以逐项消去，只需限制每个点差会用到哪些项

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [方向加噪](1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md#main) · [沿块重抽](1979_one_short_resampling_sequence_for_all_rich_directions.md#main) · [三个方向共用读数](1980_removing_a_shared_reading_with_two_fixed_reference_directions.md#main) · [平面弱网](1982_real_perturbations_of_time_sets_and_weak_nets_for_curve_images.md#main) · [有限核验](../experiments/handbook_20261223/block_resampling_and_subword_recovery.py) · [English proof](#english)

<a id="main"></a>

## 1　短表示中的实数项

固定 $a\ge1,\ 0<\delta\le1$ 和正整数 $l$。实向量空间 $V$ 中有 $N\le q^a$ 个互异点。每个方向 $v_i\ne0$ 有一族不交块，每块至少 $q$ 点，合计至少 $\delta N$ 点。方向只按射影方向取一次。块内点为 $p+t v_i$，起点 $p$ 逐块任选，时刻取自同方向的一张有限实数表 $C_i$。

定义 $G(D,M)=D([-M,M]^b\cap\mathbb Z^b)$，其中 $D:\mathbb R^b\to V$ 线性，$M\ge1$。允许零列。另给有限向量表 $\mathcal A$，一个字是从中取若干项、各带正负号形成的序列，允许重复。记 $[w]$ 为字的向量和。子字只删项，保留各项原来的符号。

令
$$
        \rho_h=\frac{1}{1000l(h+1)},\qquad
        \sum_{h=0}^{L-1}\delta\rho_h/8>a,\qquad \tau=\rho_L .       \tag{1}
$$
选定这样的 $L$，下文常数可依赖 $a,\delta,l,L$。

**定理。** 设 $|C_i|\le q^{1+\tau}$。对任取至多 $L$ 个参考方向，可以取两份矩阵 $D,D'$ 以及一张实向量表 $\mathcal A$，使下列两条成立，$b$ 为两份列数的统一上限，$M$ 为 (2) 的统一上限。

* 每个参考方向 $j$ 有自己的原点时刻 $o_j$。对所有 $t\in C_j$ 有
$$
             (t-o_j)v_j=[w]+g,\qquad |w|\le l,\quad g\in G(D,M).
                                                                         \tag{2}
$$
* 对每个方向 $i$ 和每对 $t,r\in C_i$，置 $z=(t-r)v_i$。可为 $z$ 指定至多 $q^\tau$ 个允许项 $\mathcal A_z\subseteq\mathcal A$，使
$$
  |w|\le4lL,\quad z-[w]\in G(D,4LM)
       \quad\Longrightarrow\quad
  \begin{cases}
    \text{有子字 }u\text{ 只用 }\mathcal A_z\text{ 中的项},\\
    z-[u]\in G(D',M_1).
  \end{cases}                                                         \tag{3}
$$
其中 $M_1\ge1$ 统一。可取 $D'=D$，也可把 (2) 的整数部分取零，到 (3) 才选用非空的列。允许项不随待检查的字而变。没有短表示时条件空真。

则对充分大的 $q$，存在同一个矩阵 $U$，列数 $O_{a,\delta,l,L}(b+1)$，使每个方向都有
$$
           \boxed{\quad 0\ne\lambda_i v_i\in G(U,2M_1).\quad}       \tag{4}
$$
若能在上述假设中取 $b=0$，方向数本身为 $O_{a,\delta,l,L}(1)$。

(3) 只限制消去多余项后可能用到的项。一个点差可以有大量不同的短表示。允许项甚至可以分别依赖两时刻及方向，以下按此较弱解释证明。

<a id="anchor"></a>

## 2　每个交块只选一个参照时刻

用 [1979](1979_one_short_resampling_sequence_for_all_rich_directions.md#main) 的顺序表，$\eta_h=\delta\rho_h/8$，停在 $h<L$，记 $\rho=\rho_h$。参考方向只取实际使用的方向。把 (2) 用在每一步两端。给每个起点 $x$ 和可达标号 $y$ 固定一条路径和一份表示
$$
              y-x=[W(x,y)]+g,\qquad
              |W(x,y)|\le s=2lh,\qquad g\in G(D,2hM).               \tag{5}
$$
这份表示同时用于所有待检查方向 $i$。给点与标号用相同字母。

固定 $i$。对每个 $x$ 和每个本方向的非单点块 $B$，考虑在 $B$ 中从 $x$ 可达的时刻集合 $T(x,B)$。可以取一份至多 $q^{3\rho}$ 项的 $R_i\subseteq C_i$，同时与所有大小至少 $q^{1-\rho}$ 的 $T(x,B)$ 相遇。确实，每次均匀抽一个时刻，命中率至少 $q^{-\rho-\tau}$，共至多 $N^2$ 个要求。抽 $\lfloor q^{3\rho}\rfloor$ 次后，遗漏概率之和小于一。为这些交块各固定一个 $r\in T(x,B)\cap R_i$，记相应位置为 $y_r$。

对每个 $r\in R_i$，把在至少 $q^{1-2\rho}$ 个不同 $t\in C_i$ 的允许项表 $\mathcal A_{(t-r)v_i}$ 中出现的项放入 $F_{ir}$。由双计数，
$$
                   |F_{ir}|\le q^{2\tau+2\rho}\le q^{4\rho}.        \tag{6}
$$
在一个已经选好 $r$ 的交块中，若某个 $t$ 的允许项表和 $W(x,y_r)$ 共有一项不在 $F_{ir}$，把 $t$ 列为例外。一共至多 $s q^{1-2\rho}$ 个例外时刻。这个计数用到了同一个 $r$ 和同一个 $W(x,y_r)$。

若 $|T(x,B)|<q^{1-\rho}$，把所有可达时刻列为例外。两种情形下例外在整个块中所占比例至多 $q^{-\rho}$，这里取 $q$ 充分大。在单点块内不列例外。[1979 式 (2)](1979_one_short_resampling_sequence_for_all_rich_directions.md#main) 保证对随机的 $(X,Y)$，以至少 $3\delta/4$ 的概率，$Y$ 在非单点块中且其时刻不是例外。可达时刻之间完全不必等概率。

<a id="mask"></a>

## 3　只保留终点字的一组位置

在上述事件中，令 $Y$ 的时刻为 $t$。由 (5)，把 $W(X,Y)$ 和逐项反号的 $W(X,y_r)$ 接起来，得到满足 (3) 前件的字。对子字 $u$，来自第一部分的项是 $W(X,Y)$ 的某个子字，其向量和记为 $S$。来自第二部分的项都在 $F_{ir}$，其带符号的和记为 $H$。故
$$
                      t v_i-S-(r v_i+H)\in G(D',M_1).              \tag{7}
$$
$S$ 只有 $2^s$ 个选法，作为 $(X,Y)$ 的函数，全部选择在所有方向之间共用。用空位补到 $s$ 项即可。另一方面，对每个 $i$ 预先列举所有 $r v_i+H$，清单长至多
$$
        q^{3\rho}(1+2q^{4\rho})^s
                   \le q^{(3+5s)\rho}\le q^{1/20},                 \tag{8}
$$
由 (1) 及 $s=2lh$ 得出。固定 $t$ 在每个块中只出现至多一次，而 $Y$ 均匀，所以事件中每个时刻的概率至多 $1/q$。用 [1980](1980_removing_a_shared_reading_with_two_fixed_reference_directions.md#main)，取 $\beta=\delta/2,m=2^s,Q=q^{1/20}$。当 $q$ 充分大，$Q^3/q$ 满足该篇的交叠条件，(4) 以及 $b=0$ 的断言都成立。$\square$

由同一证明，除有界个方向外，每个方向至少有 $c q^{17/20}$ 个时刻，任两个之差乘 $v_i$ 都在 $G(U,2M_1)$ 中。单靠可达性不能给出 (7)，还用到了 (3)。[1982](1982_real_perturbations_of_time_sets_and_weak_nets_for_curve_images.md#main) 给出满足 (3) 的充分条件和应用。

---

<a id="english"></a>

## Eliminating irregular real summands from rich directions

Fix $a\ge1,\ 0<\delta\le1$ and an integer $l\ge1$. There are $N\le q^a$ distinct points in a real vector space $V$. For each projective direction $v_i$ we have disjoint blocks of at least $q$ points covering at least $\delta N$ points. Each block consists of points $p+t v_i$ with its own origin $p$ and times in a common finite set $C_i$ for that direction.

Write $G(D,M)=D([-M,M]^b\cap\mathbb Z^b)$ for a linear map $D:\mathbb R^b\to V$ and $M\ge1$, allowing zero columns. A word in a finite list of vectors $\mathcal A$ is a signed sequence of its entries with repetition, of sum $[w]$. A subword deletes entries without changing signs. Fix
$$
        \rho_h=1/(1000l(h+1)),\qquad
        \sum_{h=0}^{L-1}\delta\rho_h/8>a,\qquad \tau=\rho_L .
$$

**Theorem.** Assume $|C_i|\le q^{1+\tau}$. For any choice of at most $L$ reference directions suppose we can find matrices $D,D'$ with at most $b$ columns each and a list $\mathcal A$ with the following properties, for uniform bounds $b\ge0$ and $M,M_1\ge1$. The matrices may coincide.

* For each reference direction $j$, there is an origin time $o_j$ such that for every $t\in C_j$,
$$
                  (t-o_j)v_j=[w]+g,\quad |w|\le l,\quad g\in G(D,M).
$$
* For every direction $i$ and $t,r\in C_i$, set $z=(t-r)v_i$. There is a list $\mathcal A_z$ of at most $q^\tau$ entries of $\mathcal A$ such that whenever $|w|\le4lL$ and $z-[w]\in G(D,4LM)$, some subword $u$ uses only entries of $\mathcal A_z$ and satisfies $z-[u]\in G(D',M_1)$. The list can depend on $i,t,r$ but is fixed before seeing $w$.

For sufficiently large $q$ a single matrix $U$ with $O_{a,\delta,l,L}(b+1)$ columns represents a nonzero multiple of every $v_i$ in $G(U,2M_1)$. When $b=0$ there are only $O_{a,\delta,l,L}(1)$ directions. The condition on subwords allows many representations of the same displacement.

**Proof.** Apply Note 1979 with $\eta_h=\delta\rho_h/8$. Stop at $h<L$, put $\rho=\rho_h$, and use the directions of the sequence as references. For each start $x$ and reachable $y$, fix a path and write
$$
            y-x=[W(x,y)]+g,\quad |W(x,y)|\le s=2lh,\quad
                     g\in G(D,2hM).
$$
The same choices serve every direction to be examined.

Fix $i$. For each start $x$ and nonsingleton block $B$ let $T(x,B)$ be the reachable times in $B$. A single $R_i\subseteq C_i$ of size at most $q^{3\rho}$ meets every $T(x,B)$ of size at least $q^{1-\rho}$. Indeed a uniform draw succeeds with probability at least $q^{-\rho-\tau}$ for each of at most $N^2$ requirements. After $\lfloor q^{3\rho}\rfloor$ draws the sum of miss probabilities is below one. For each such pair $x,B$ fix one $r\in R_i\cap T(x,B)$ and let $y_r$ be its position.

For each $r$ let $F_{ir}$ consist of the entries occurring on at least $q^{1-2\rho}$ of the lists $\mathcal A_{(t-r)v_i}$ indexed by times $t\in C_i$. Double counting gives $|F_{ir}|\le q^{2\tau+2\rho}\le q^{4\rho}$. For fixed $x,B,r$ exclude those $t$ whose list shares with $W(x,y_r)$ an entry outside $F_{ir}$. There are at most $s q^{1-2\rho}$ such times. When $|T(x,B)|<q^{1-\rho}$ exclude the whole reachable portion. Either way the excluded fraction of the full block is at most $q^{-\rho}$ for large $q$. Exclude nothing on the singletons. By Note 1979, with probability at least $3\delta/4$ the endpoint $Y$ is in a nonsingleton block at a time not excluded. This avoids assuming uniformity among reachable endpoints.

On this event write $t$ for the time of $Y$. Concatenate $W(X,Y)$ with the termwise negative of $W(X,y_r)$ to obtain a word for $(t-r)v_i$ up to $G(D,4LM)$. In the subword supplied by the hypothesis, let $S$ be the sum from the first part and $H$ the signed sum from the second. All entries of the latter lie in $F_{ir}$. Thus
$$
                      t v_i-S-(r v_i+H)\in G(D',M_1).
$$
Padding to $s$ positions, $S$ is one of $2^s$ functions of $(X,Y)$ shared by all directions. For each $i$ the list of offsets $r v_i+H$ has length at most
$$
            q^{3\rho}(1+2q^{4\rho})^s
                       \le q^{(3+5s)\rho}\le q^{1/20}.
$$
Each time has unconditional probability at most $1/q$ on the event since $Y$ is uniform and the time occurs at most once per block. Apply Note 1980 with $\beta=\delta/2,m=2^s,Q=q^{1/20}$. The required inequality holds for sufficiently large $q$. This proves the theorem. Outside boundedly many directions, each direction even has at least $c q^{17/20}$ times with all pairwise differences times $v_i$ in $G(U,2M_1)$. $\square$
