# 1449　多枚标记合成一次平移时的前缀代价与紧例

2026-12-24 UTC · 手册第 2 问 · [原前缀界](1214_weighted_endpoint_tables_and_the_sharp_cubic_prefix_norm.md) · [条件熵分割](1448_decomposing_a_translation_table_by_conditional_entropy.md) · [English proof](#english)

<a id="main"></a>

## 1　与平面下界构造的关系

每层用两枚标记，似乎可以把每层允许的步号数从此前累计数的同阶增至平方，同时仍只付一次平移的损失。下面证明在任意正密度取法下，第二枚标记的损失仍然要付。允许跨层选择完全相关，也不限制一层内部的中间状态。

给定 $k$ 层。第 $i$ 层有 $N_i$ 个允许步号，每步平移是至多 $r$ 张表各选一项的和，$r$ 固定。把不同的元组当作不同步号。设 $A_0=1$，$A_i=\prod_{h\le i}N_h$，$A=A_k$。一条记录含起点 $z$ 和各层步号，写相应平移为 $x_1,\dots,x_k$。要求
$$
 z-\sum_{h\le i} x_h\in Z_i\quad(0\le i\le k),\qquad
                      z+\sum_{h=1}^k x_h\text{ 在所有记录中单射}.
$$
给 $|Z_i|\le K$，$|Z_k|\le B\le K$，并设各张表长度至多 $D_0 A_{i-1}$，$D_0\ge2$。若每层允许的元组至少占本层直积的一个固定正比例，则记录数满足
$$
 M\le C A K^{1/3} B^{2/3}
    \min\left\{1,\left(\frac{\log(2D_0)}{\log(2A)}\right)^\eta\right\},
 \qquad \eta=\log_2 3-2/3.                                          \tag{1}
$$
这和只用一张表的指数相同，而且仍可达到。允许密度随最短表长按下文条件下降。

**每层同时扩张时有更强的紧界。** 若每层恰有 $r$ 张表，最短表长对该层 $N_i$ 至少是固定正幂，则 (1) 中的指数可取
$$
                      \eta_r=\frac{r\eta}{\log_2(r+1)} .
$$
两张表时约为 $1.159$，高于一张表时的 $0.9183\ldots$。这给出一个具体的取舍。把时刻表中的一枚标记改成两枚同等规模的标记相加，即使不检查两枚之间的状态，也不能靠这一步改善三重对数损失。

<a id="scope"></a>

## 2　条件与边界

允许选择的密度 $\rho_i$ 满足 $\log(1/\rho_i)\le C_0(\log(2m_i))^{1-\gamma}$ 即可，其中 $m_i$ 为本层最短表长，$0<\gamma\le1$ 固定。条件逐层施加，最终使用的记录无需保留任何给定比例。只要求各张表有长度界，并不要求各个平移量彼此不同。

要将 (1) 用于[末层三轴平移的比较](1215_the_exact_cost_of_terminal_overlap_in_single_start_prefix_clocks.md)，还须单独验证私人位、普通位置容量和前缀增长等假设。例如私人位组合最多 $P^3$ 种，$K\le W$，$B\le W/L^3$，$AP\le W$，$X\le C AL$，$D_0$ 固定且 $A\ge X^c$ 时，乘上 $P^3$ 后至多为 $O(W^4/(X^2(\log X)^\eta))$。这是因为 $A P^3 K^{1/3}B^{2/3}\le W^4/(AL)^2$。固定私人位组合后，所需的正向输出必须确实单射。其他编码以及一般平面弱网的紧阶仍待确定。

<a id="english"></a>

# Sharp prefix bounds when a step is the sum of several markers

**Abstract.** In a sequence of translations only completed steps must reach prescribed sets. Each step can be the sum of a bounded number of choices from short lists. We determine the sharp logarithmic loss for arbitrary positive-density restrictions of the choices. For two lists growing together, the larger branching factor comes with a strictly larger loss than for one list. The result concerns a model for the construction of lower bounds for planar weak nets.

## 1. Statement

Use binary logarithms. Fix an integer $r\ge1$, $C_0>0$ and $0<\gamma\le1$. At stage $i$ there are between one and $r$ finite lists of shifts in an abelian group. A step label is an allowed tuple of indices, one per list, and its shift $x_i$ is the sum of the corresponding entries. Distinct tuples count separately. Let $m_i$ be the shortest list length at that stage, and let $N_i\ge1$ be the number of allowed tuples. Their density $\rho_i$ in the product satisfies
$$
              \log(1/\rho_i)\le C_0(\log(2m_i))^{1-\gamma}.         \tag{2}
$$
This includes any fixed positive lower bound on the densities. Set $A_0=1$, $A_i=\prod_{h\le i}N_h$, $A=A_k$. Every individual list length at stage $i$ is at most $D_0 A_{i-1}$ for a parameter $D_0\ge2$.

A record specifies a starting group element $z$ and one allowed tuple in every stage. For fixed sets $Z_i$ require
$$
 v_i=z-\sum_{h\le i}x_h\in Z_i\quad (0\le i\le k),\qquad
                    |Z_i|\le K,\quad |Z_k|\le B\le K .
$$
Take any family of $M$ records with distinct outputs $z+\sum_{i=1}^k x_i$. There are no tests inside a step. Correlations across stages in the retained records are unrestricted.

**Theorem 1.** Put $\eta=\log 3-2/3$ and $\sigma=2^{-\eta}$. Then
$$
  M\le C A K^{1/3}B^{2/3}
    \min\left\{1,\left(\frac{\log(2D_0)}{\log(2A)}\right)^\eta\right\}. \tag{3}
$$
If every stage has $r$ lists and $m_i\ge c N_i^\beta$ for fixed $c,\beta>0$, the exponent in (3) can be increased to
$$
                       \eta_r=\frac{r\eta}{\log(r+1)}.             \tag{4}
$$
The constants depend only on $r,C_0,\gamma$ and, for the second assertion, $c,\beta$. Both exponents are attained on infinite sequences of full products, the second with $\beta=1/r$. The endpoint ratio $B/K$ is allowed to vary.

For one list this is the [weighted prefix estimate](1214_weighted_endpoint_tables_and_the_sharp_cubic_prefix_norm.md#english). Using just the number of tuples per stage in that estimate would give only $\eta/\log(r+1)$ in place of (4).

## 2. Composing estimates at different stages

We first record the accounting for a sequence of $b$ blocks of steps. A block uses a tuple of step labels and its shift is their sum. Only the sets at block boundaries are imposed. Let its number of tuples be $n_j$ for block $j$. Suppose for any input and output sets of cardinalities at most $K'$ we can delete at most $n_j K' e_j^3$ distinct reverse outputs of this block and have norm at most $c_j(1+d_j)$ on $\ell^3$ for the remaining transfer with weights $1/n_j$. The bound is to hold at every capacity $K'$. Assume
$$
     0<c_*\le c_j\le1,\qquad d_j,e_j\ge0,\qquad
     \sum_j d_j+\sum_j (2/c_*)^j e_j=O(1).
$$
Then the record count is at most
$$
               C K^{1/3}B^{2/3}\prod_{j=1}^b n_j c_j.             \tag{5}
$$

Indeed, for the suffix starting at block $s$ divide by $K^{1/3}B^{2/3}\prod_{j\ge s}n_jc_j$. With starting set $Z$ the normalized bound is
$$
 \begin{aligned}
     P_s (|Z|/K)^{1/3}+E_s,\qquad
     &P_s=\prod_{j\ge s}(1+d_j),\\
     E_{b+1}=0,\qquad &E_s=c_s^{-1}(e_s P_{s+1}+2E_{s+1}).
 \end{aligned}
$$
The empty suffix follows by the two endpoint bounds. Records with no deleted outputs are controlled by applying the product operator to the starting indicator and pairing with the final indicator. At a first deletion in block $j$ fix all the earlier tuples in the suffix, whose shift sum is $q$. Replace the initial position $z$ by $z-q+x_j$, where $x_j$ here denotes the entire block shift. Retain only the later tuples. The new positive output is the old output minus $2q$, hence this recoding is injective. Every later state is shifted by $2x_j$. Taking unions over the block tuples permits $K'=n_jK$ and $B'=n_jB$. The new initial set has at most $e_j^3 K'$ positions. This is also valid at the last block. For an empty terminal set there are no records, so normalization is only needed for $B>0$.

After summing over fixed earlier tuples the normalized contribution of first deletions is bounded by
$$
       \sum_{j=s}^b\left(\prod_{i=s}^j c_i^{-1}\right)
                          (e_jP_{j+1}+E_{j+1})=E_s.
$$
Induction proves the bound. The summability assumptions give (5).

## 3. Blocking unequal lists

Fix a sufficiently large integer $p>3/\gamma$ and a sufficiently large constant $C_1$. Start block $j$ immediately after block $j-1$ and end it when the product of its tuple counts first reaches
$$
                            T_j=2^{\lceil C_1 j^p\rceil}.
$$
If a final part does not reach its threshold, fix all its labels. At its start intersect the state set with a translate of the terminal set, so the terminal capacity there is still $B$. Sum over these fixed choices at the end. Let $a_j=\prod_{i\le j}n_i$ count tuples through completed block $j$, with $a_0=1$.

Within a completed block the product before its last stage is less than $T_j$. Among the lists of that last stage keep those of length at least $T_j$. If none remain, treat the entire block as a single list of at least $T_j$ shifts. Otherwise attach all shorter lists and the preceding tuple choices in the block to the first retained list, taking tuple indices there and adding the shifts. If there are $l_j$ resulting lists, then $1\le l_j\le r$ and all lengths are at least $T_j$. No new intermediate test has been imposed.

In the case with a retained list the density is that of the last stage. Condition (2) still holds since its shortest list length has not decreased. It follows from [the entropy estimate for sums of shifts](1448_decomposing_a_translation_table_by_conditional_entropy.md#english) that in either case we can use
$$
     c_j=\sigma^{l_j},\qquad
     d_j=O_{r,C_0,\gamma}((\log T_j)^{-\gamma/3}),\qquad
     e_j=O_r(T_j^{-1/40})
$$
after increasing $C_1$. In fact the minimum average number of completions is at least the square root of the new shortest list length. The entropy term divided by its logarithm is $O((\log T_j)^{-\gamma})$, and taking the cube root of the deleted fraction gives the stated estimate for $e_j$. Thus (5) applies with $c_*=\sigma^r$.

The total count in this block satisfies
$$
        a_j\le T_j^{r+1}a_{j-1}(D_0 a_{j-1} T_j)^{l_j}.
$$
Here the shorter lists each cost less than $T_j$ and the cumulative count just before the last stage is below $a_{j-1}T_j$. Write $L_j=\sum_{i\le j}l_i$. Taking logarithms and using $1+l_j\le2^{l_j}$ gives
$$
       \log a_j\le2^{l_j}\log a_{j-1}
                               +O_r(\log D_0+\log T_j).
$$
After division by $2^{L_j}$ the errors sum to $O(\log(2D_0))$ since $L_j\ge j$. The last unfinished part costs less than $T_{b+1}$, so
$$
                   \log(2A)\le C\,2^{L_b}\log(2D_0).
$$
Together with (5) and $\sigma^{L_b}=2^{-\eta L_b}$ this proves (3), including the case of no completed block. Direct counting also gives $M\le AB$.

## 4. Simultaneous growth and sharpness

Under the extra hypothesis in (4), if **any** last-stage list has length below $T_j$, then $N_i<(T_j/c)^{1/\beta}$ at that last stage $i$. The logarithmic increment of $\log a_j$ is therefore $O_{c,\beta}(1+\log T_j)$. Otherwise all $r$ lists were retained. With $\Lambda=(r+1)^{1/r}$ the recurrence now reads
$$
        \log a_j\le\Lambda^{l_j}\log a_{j-1}
                            +O_{r,c,\beta}(\log(2D_0)+\log T_j).
$$
Indeed for $l_j=r$ the multiplier is $r+1$, and in the small-stage case a multiplier of one suffices. Repeating the summation gives $\log(2A)\le C\Lambda^{L_b}\log(2D_0)$, proving (4).

For sharpness take fixed $D_0=2$, use all $r$ lists of length $m_i=2A_{i-1}$ and allow the full product each time. Then $\log A_i=(r+1)\log A_{i-1}+r$, so $\log(2A_k)=(r+1)^k$. Use separate blocks of ternary digits for all lists at all stages. In each block the initial words have $w_i+1$ ones, $w_i=\lfloor(m_i-2)/3\rfloor$. A label selects one of the ones and subtracts the corresponding power of three, leaving $w_i$ ones. All choices can be made independently. At a stage boundary take the product of the already reduced and the remaining original word sets. Their sizes are nonincreasing. Use the initial size for $K$ and the terminal size for $B$. The positive output specifies the chosen digit in each block by a two, hence determines the entire record.

By the [single-block calculation](1447_products_of_translation_steps_with_unrestricted_intermediate_states.md#english) the ratio $M/(AK^{1/3}B^{2/3})$ is
$$
          \prod_{i=1}^k
          \left(\frac{((w_i+1)(m_i-w_i)^2)^{1/3}}{m_i}\right)^r
                    \asymp_r \sigma^{rk}
                    =(\log(2A_k))^{-\eta_r}.
$$
The comparison follows from $\sum_i1/m_i=O(1)$ and positive factors. Taking one list per stage gives sharpness for the unrestricted assertion. $\square$

In the [planar clock construction](1235_a_single_position_clock_with_summable_windows_and_no_short_initial_table.md#english) the analogue of (3) is multiplied by a separate bound on the number of private choices. The comparison requires those private counts and the list-length hypothesis as well as injectivity at fixed private choices. It is an upper bound for this encoding method only.
