# 1909　只切换两项也有代价，允许每一对自行选择方向

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [大线束的逐位切换](1348_binary_switches_produce_dense_pencils_at_many_lacunary_abscissae.md#switch) · [首次分开的配对](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#main) · [长行上的运动](1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md#main) · [有限核验](../experiments/handbook_20261223/first_differences_and_block_decoding.py) · [English proof](#english)

<a id="main"></a>

## 1　两项切换

给每个符号 $p$ 两个形式幂级数 $X_p,Y_p\in\mathbb F[[T]]$。在符号表上任选一些配对，允许在不同层使用同一批符号。每对 $e=pq$ 给一个方向参数 $s_e(T)$，并要求
$$
            n_e=\operatorname{ord}\big(Y_p-Y_q-s_e(X_p-X_q)\big)<\infty .
                                                                    \tag{1}
$$
只用**非负**幂。记 $I$ 为配对端点总数，$h=\lceil\log_2(2I)\rceil$，$b_p$ 为位置 $p$ 在同一阶最多使用的端点数。对每个端点，可独立补全 $s_e$ 在 $n_e$ 之后的系数。令 $H_p(D)$ 为这些补全后的系数向量到最大使用阶为止的次数至多 $D$ 的多项式求值秩。

**定理 1。** 有绝对常数 $C$，使
$$
                  I\le C h^4\sum_p b_p H_p(C h^4).                   \tag{2}
$$
如果每个 $s_e$ 是常数，$N$ 个符号上有 $K$ 个不同阶，每阶至少有 $\delta N$ 个不交的配对，则
$$
                     \boxed{\quad \delta K\ll(\log(2N))^8 .\quad}    \tag{3}
$$
这里 $s_e$ 可在看见两项之后各自选定。无须有第三点，也无须在同一阶上选相同的方向。更一般地，在每个符号处，所有用过的方向级数若都在各自的 $d$ 维仿射空间内，固定 $d$ 时右边可用 $C_d(\log(2N))^{4d+4}$。

**证明。** 在 $p$ 端给出 $Y_p-s_eX_p$ 的系数向量，只取实际出现过的阶，从低到高排列。两端首次分开的坐标正是 $n_e$ 对应的坐标，后续补法无影响。在一个符号处，它是该端斜率系数的仿射函数。用 [1907](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#main) 即得 (2)。每阶只取一份匹配，仿射空间情形 $H_p(D)\le\binom{D+d}d$。同时各阶各取一个向量差，因首非零位置互异而线性无关，故 $K\le(d+1)N$。这给出所述对数及 (3)。$\square$

常数方向的假设确实有用。例如在两种横坐标 $0,1$ 各放相同数目的符号，纵坐标均为零。任意一阶 $i$ 可用斜率 $T^i$ 和任意跨两侧的完美匹配。可加上更高阶项使符号的位置互异。若还要求任意两层不重边，用循环移位也能有 $N/2$ 层。这样做没有产生长凸链。

<a id="switch"></a>

## 2　对逐位切换的限制

[1348](1348_binary_switches_produce_dense_pencils_at_many_lacunary_abscissae.md#switch) 的每一位有 $2U$ 个符号，许多不同的方向各能配对其中固定比例的符号。考虑以下修改。给每个符号另配两串实系数。对每个方向 $k$，要求在该位有至少 $\delta U$ 个不交配对，每对给一个实常数 $s_e$，其 (1) 中的第一个非零项都在第 $n_k$ 阶。若想靠不同的 $n_k$ 为不同方向标出弯曲尺度，那么方向数至多
$$
                            O(\delta^{-1}\log^8(2U)).
$$
即使一开始就允许不同方向用完全不同的配对，该限制也成立。它在单个符号表上生效，不能通过增加同类表的直积次数来取消这个单表要求。若某一阶允许多组，仍可用 (2) 计入该阶的实际重数。

**实数版本。** 例如两串均为有限整系数，系数模至多 $M$，$s_e=a_e/b_e$，其中 $|a_e|,b_e\le M$，$b_e>0$，$M\ge1$。取整数 $B>16M^2+1$，代入 $T=B^{-1}$。若 (1) 的读数为 $D_e$，则
$$
               \tfrac34 B^{-n_e}\le |b_e D_e|\le5M^2 B^{-n_e}.      \tag{4}
$$
每个整数系数模至多 $4M^2$，首项至少一，后项之和小于首项单位的四分之一，故 (4) 成立。各阶区间互不相交。还可在各符号任意添加相同单位下系数模有界的更高阶尾项，只要保留这两个系数界。一般实数中若允许进位抵消，就不能反用这一估计把许多大小档直接当成许多首阶。

<a id="many"></a>

## 3　同一方向上的长行

在一条行上只需 $Y_p-s_rX_p$ 沿行到第 $n_r-1$ 阶相同，在第 $n_r$ 阶没有一个值占超过 $(1-\gamma)$ 的比例，$0<\gamma\le1/2$。则每条有 $m_r\ge2$ 个符号的行能配出至少 $\gamma m_r/2$ 对首次在本阶不同的符号。事实上取极大不交配对，剩余项至多只有一种读数。

对每个符号只在其实际出现处统计每阶至多所在行数 $b_p$，用同一行的斜率系数向量定义 $H_p$，$I_0=\sum_r m_r$。于是
$$
       \gamma I_0\ll \log^4(2I_0)
               \sum_p b_p H_p\big(\lceil C\log^4(2I_0)\rceil\big).
$$
若同行基准横坐标互异且本阶横纵读数在任一直线上至多有 $(1-\gamma)m_r$ 项，改变本阶斜率只会给纵读数添一个基准横坐标的倍数，故可在此前提下从本阶起自由补全同一行的斜率，再对更高阶作逐端点补全。这一论证没有对行长的对数下限，也容许正比例的项共线。在 [1820](1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md#main) 的长行设定中还可直接取本阶斜率为零，使系数秩只用到本阶之前的方向。

---

<a id="english"></a>

# 1909　The cost of two-symbol switches with a separate direction on each pair

## 1　Switches

Give every symbol $p$ two formal power series $X_p,Y_p\in\mathbb F[[T]]$. Use any pairs of symbols, allowing reuse across layers. Each pair $e=pq$ comes with a series $s_e(T)$ such that
$$
           n_e=\operatorname{ord}\big(Y_p-Y_q-s_e(X_p-X_q)\big)<\infty .
                                                                    \tag{1}
$$
All series have nonnegative exponents. Write $I$ for the number of ends, $h=\lceil\log_2(2I)\rceil$ and $b_p$ for the largest number of ends at $p$ in a single order. At each end independently we can complete the coefficients of $s_e$ beyond $n_e$. Let $H_p(D)$ be degree-at-most-$D$ evaluation rank on these completed coefficient vectors at $p$, through the largest order used.

**Theorem 1.** An absolute $C$ gives
$$
                     I\le C h^4\sum_p b_p H_p(C h^4).                \tag{2}
$$
If all $s_e$ are constants and there are $K$ distinct orders on $N$ symbols, each with at least $\delta N$ disjoint pairs, then
$$
                        \delta K\ll(\log(2N))^8.                     \tag{3}
$$
Each constant may be selected after seeing the two symbols. No third symbol or common direction within a layer is required. More generally, if the completed directions at each symbol lie in an affine space of dimension $d$, depending on the symbol, the bound for fixed $d$ is $C_d(\log(2N))^{4d+4}$.

**Proof.** At the $p$ end use the coefficients of $Y_p-s_e X_p$ at all orders occurring, in increasing order. The first difference is at $n_e$ regardless of later completions. At a given symbol the readout is affine in the completed slope coefficients. Apply [1907](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#english) for (2). Keep one matching per order. The affine space condition gives $H_p(D)\le\binom{D+d}d$. Taking one vector difference per order gives independent vectors by their distinct leading indices, so $K\le(d+1)N$. This gives the claimed logarithms and (3). $\square$

The restriction on the directions matters. Place equal numbers of symbols at abscissae $0,1$, all ordinates zero. For order $i$ use slope $T^i$ and any perfect matching across the two sides. Terms beyond the last order can separate the sites. Cyclic shifts even give $N/2$ orders without repeating any edge. This example provides no long convex chains.

## 2　Digitwise switching

Each digit of [1348](1348_binary_switches_produce_dense_pencils_at_many_lacunary_abscissae.md#english) has $2U$ symbols. Many directions each pair up a positive fraction of them. Consider assigning two real coefficient strings to each symbol. Require at least $\delta U$ disjoint pairs at the digit for each direction $k$, each pair with its own real constant $s_e$, and with (1) first nonzero at order $n_k$ throughout those pairs. If distinct orders distinguish the curvature scales of the directions, the number of directions is at most
$$
                            O(\delta^{-1}\log^8(2U)).
$$
This holds for arbitrary choices of the matchings. The restriction already applies to one symbol table, so taking more product copies cannot remove this single-table requirement. If multiple groups share an order, (2) charges the actual multiplicity there.

**Real specialization.** For instance take finite strings of integer coefficients of absolute value at most $M$ and $s_e=a_e/b_e$ with $|a_e|,b_e\le M$, $b_e>0$, $M\ge1$. Take an integer $B>16M^2+1$ and specialize to $T=B^{-1}$. For the resulting residual $D_e$ in (1),
$$
               \tfrac34 B^{-n_e}\le |b_e D_e|\le5M^2 B^{-n_e}.      \tag{4}
$$
After clearing the denominator all coefficients have absolute value at most $4M^2$, the first has absolute value at least one, and the tail is smaller than a quarter of the leading unit. The intervals in (4) are disjoint. Higher tails preserving these bounds are allowed. With unrestricted carries in a real expansion, many magnitude bins need not give many different leading orders.

## 3　Long rows with a common direction

On a row assume only that $Y_p-s_r X_p$ is constant across the row through order $n_r-1$, and no value at order $n_r$ accounts for more than a fraction $1-\gamma$, where $0<\gamma\le1/2$. Each row of $m_r\ge2$ symbols gives at least $\gamma m_r/2$ pairs first differing at this order. Take a maximal such matching. The remaining symbols have at most one value.

Let $b_p$ now be the maximum number of rows of any single order through $p$, and $H_p$ the rank on the slope vectors of the rows through $p$. For $I_0=\sum_r m_r$ this proves
$$
       \gamma I_0\ll \log^4(2I_0)
              \sum_p b_p H_p\big(\lceil C\log^4(2I_0)\rceil\big).
$$
If the base abscissae on each row are distinct and every line contains at most $(1-\gamma)m_r$ of the base abscissae paired with their current transverse readouts, changing the slope coefficient at the current order adds a multiple of the base abscissa to the readout. Thus this coefficient can first be chosen freely for the whole row, followed by independent higher completions at each end. The argument allows a positive proportion of collinear entries and has no logarithmic lower threshold for row length. In the setting of [1820](1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md#english) take zero for the current slope coefficient, using only directions through the preceding order.
