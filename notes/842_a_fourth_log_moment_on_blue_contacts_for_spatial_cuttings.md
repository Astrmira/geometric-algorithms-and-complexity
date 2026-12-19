# 842　只看每段蓝接触的长度，足够的条件是对数的四次方可加

2026-12-19 · [English proof](#english) · [原次序](575_inserting_red_intervals_and_charging_only_blue_prefix_records.md#main) · [前缀纪录](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#event) · [实际费用](841_paying_for_the_swept_layers_of_an_arbitrary_red_order.md#main) · [固定截短](835_sharp_cuttings_with_bounded_cycle_rank_after_short_blue_contacts_are_removed.md#main)

<a id="main"></a>

## 1　一个纪录处的旧块宽度

给定 838 的曲面。以 $P$ 记周长，$w_b$ 记每条蓝接触内部遇到的红接触数，故它的长度为 $w_b+1$。令每条红接触独立取 $(0,1)$ 上的均匀优先数，从小到大插入。期望 $\mathbb E_\pi$ 只对这一次序。

**引理 1。** 沿 $b$ 固定一个方向，从端点数到第 $j$ 个红交点，所在的红接触记作 $e$。记 $A_j$ 为 $e$ 在前 $j$ 个交点中最早插入的事件。固定紧贴 $b$ 的两行之一，令 $W$ 为插入 $e$ 前该行在交点处的块宽。则
$$
                \mathbb E_\pi[{\bf1}_{A_j}(1+\log W)^3]
                      \le C\,\frac{(1+\log j)^3}{j}.             \tag{1}
$$

**证明。** 该行中的红分隔来自互不相同的红接触。因为行是一只凸四边形，每条红分隔都从一侧直达另一侧，同一直线不会提供两个这样的开弦。所有穿过 $b$ 的红接触在此行也按对应次序横穿。给定 $e$ 的优先数为 $t$，事件 $A_j$ 的概率为 $(1-t)^{j-1}$。再给定 $A_j$，向前的 $j-1$ 道分隔肯定还没有插入，余下两侧逐一遇到的分隔仍独立以概率 $t$ 已插入。给定这两项条件的块宽期望至多 $j+1+2/t$，因为从两端继续直到第一次成功就停止，到行端可以提前停。

用凹函数 $u\mapsto(3+\log u)^3$，$u\ge1$。积分给出
$$
 \mathbb E_\pi[{\bf1}_{A_j}(1+\log W)^3]
    \le \int_0^1(1-t)^{j-1}\big(3+\log(j+1+2/t)\big)^3\,dt.
$$
在 $t\ge 1/j$ 上用 $\int_0^1(1-t)^{j-1}\,dt=1/j$。在余段令 $u=jt$，用 $\int_0^1\log^3(1/u)\,du=6$。得到 (1)，含 $j=1$。$\square$

<a id="moment"></a>

## 2　按原接触求和

**定理 2。** 对任何给定曲面，
$$
                  \mathbb E_\pi T_\pi\le
                      C\left(P+\sum_b\log^4(2+w_b)\right).        \tag{2}
$$
因此三维可取期望
$$
            \boxed{O\left(N+\mathbb E\sum_b\log^4(2+w_b)\right)} \tag{3}
$$
个四面体，条件和 841 相同。外层期望对原抽样，两端的蓝接触各自求和。若长接触数的期望满足某个 $a>4$ 的界
$$
                  \mathbb E\,\#\{b:w_b\ge 2^i\}
                         \le C N/(1+i)^a\qquad(i\ge0),            \tag{4}
$$
即达三维目标阶。分支独立环数无须有界。

**证明。** 每条红接触从固定一端起的第一块，用紧邻这一端的第一行算宽，按引理 1 中 $j=1$ 的无条件估计，期望费用为常数。红接触数为 $O(P)$。以后每开始一个旧块，838 引理 2 都在进入处给出一个纪录。取进入一侧的行，或两侧都记一次，按 (1) 付费。每道交点只需为这一条 $e$ 工作。故余项至多
$$
              C'\sum_b\sum_{j=1}^{w_b}
                       (1+\log j)^3/j
                       =O\left(\sum_b\log^4(2+w_b)\right).
$$
这给出 (2)。取原抽样期望并用 841 及 $\mathbb E P=O(N)$ 得 (3)。最后对 $i$ 分部求和，对数四次方的增量为 $O((1+i)^3)$，使 (4) 足够。$\square$

不需要任何输入在红接触间的分布假设。对任意抽样结果，(2) 都只是曲面上的随机次序估计。(4) 是额外的尾条件，尚未对一般空间输入证明。

<a id="english"></a>

## English proof

Fix the surface in 838, of perimeter $P$. Let $w_b$ count internal red crossings of the blue contact $b$. Insert the red contacts in increasing order of independent uniform priorities in $(0,1)$.

**Lemma.** Orient $b$ and consider its $j$th crossing, on red contact $e$. Let $A_j$ mean that $e$ is first among the initial $j$ crossings. In either incident row let $W$ be the old block width at the crossing just before inserting $e$. Then
$$
       \mathbb E_\pi[{\bf1}_{A_j}(1+\log W)^3]
                     \le C (1+\log j)^3/j .
$$

The red separators in this row come from distinct contacts. They cross a convex row from one side to the other, so a line cannot supply two such chords. Those on $b$ occur in corresponding order. Given priority $t$ at $e$, event $A_j$ has probability $(1-t)^{j-1}$. Conditional also on $A_j$, the preceding $j-1$ separators are absent. On either side beyond this prescribed part, the remaining separators are independently present with probability $t$. The mean width is at most $j+1+2/t$ by the two truncated waiting times.

Use concavity of $(3+\log u)^3$ on $u\ge1$. The required expectation is at most the integral of $(1-t)^{j-1}(3+\log(j+1+2/t))^3$ from zero to one. Above $1/j$ use the total mass $1/j$ of the first factor. Below it substitute $u=jt$ and use $\int_0^1\log^3(1/u)\,du=6$. This includes $j=1$. $\square$

**Theorem.** We have $\mathbb E_\pi T_\pi=O(P+\sum_b\log^4(2+w_b))$. Indeed charge the first block of each red insertion to the first incident row by the unconditional $j=1$ estimate. There are $O(P)$ red contacts. By 838 each subsequent block starts at a record. Charge its entering row, or both incident rows, using the lemma from both directions. Each crossing serves only its own insertion. Summing $(1+\log j)^3/j$ up to $w_b$ proves the claim.

Now average over the original sampling. By 841 and $\mathbb E P=O(N)$ the cutting costs $O(N+\mathbb E\sum_b\log^4(2+w_b))$ with the avoidance and conflicts of 841. It attains the target if $\mathbb E\,\#\{b:w_b\ge2^i\}\le CN/(1+i)^a$ for some $a>4$, by summation by parts with increments $O((1+i)^3)$. No cycle rank restriction is imposed. This last tail estimate is an extra condition, still unproved for general input. $\square$
