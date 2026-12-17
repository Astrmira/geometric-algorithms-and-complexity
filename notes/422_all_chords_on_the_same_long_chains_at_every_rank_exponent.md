# 422　同一批长链的全部弦，同时控制各个秩尺度

2026-12-17 · [English proof](#english) · [共同恢复](419_simultaneous_third_power_recovery_with_exponential_accuracy.md#sets) · [秩差引理](421_strictly_concave_rows_and_rank_separated_chords.md#rank) · [平面弱网](420_the_sixth_power_matching_reduction_and_log_rank_below_cubic.md#main)

<a id="main"></a>

## 1　不再为每行留下一小批坏三点

用 419 的条件，另要求所有原行均为严格凹链。若平面弱网的 $3/2$ 指数没有固定幂次改进，由 405 第 2 节与 421 可得这种表。仍固定 $0<\sigma<1/3$。

**定理 1。** 可选出同一批 $m^{3+o(1)}$ 行，每行保留 $m^{1-o(1)}$ 个标号。它们有 419 中 $m^{2-o(1)}$ 套种子标号不交的恢复方案，每套至多用 $m^{1/3+\sigma}$ 个种子，每标号在每套中固定一个恢复点。以下各项同时成立。

1. 行内横序不变。**所有三点组**的中间点都严格在弦上方，竖直内插误差符合 419 式 (2) 的相对精度。每条割线的斜率距原行方向至多 $11H_i$。这些结论允许每个标号任意选一套。
2. 对每个固定 $0<\lambda<1$，有一份正闭区间表 $[A_b,B_b]$，满足 $A_{b+1}\ge2B_b$，给每行赋一个区间。两侧秩差都至少为 $m^{\lambda+o(1)}$ 的三点组，其真实及恢复误差都在本行的区间内。每区间内每标号至多用 $m^{1-\lambda+o(1)}$ 次，至少有 $m^{\lambda-o(1)}$ 个非空区间。这里的秩门槛为一个统一整数序列，指数趋于 $\lambda$。
3. 另有 $\lambda=0$ 的版本，区间可覆盖全部三点组，重数上界为 $m^{1+o(1)}$，此时不主张有固定正幂多个区间。

不同 $\lambda$ 的区间和行的归属可以改变，保留的标号及坐标无需改变。本定理另作抽样，不要求同时取 420 的固定窗口子表。

<a id="time"></a>

## 2　让每一项的历史同时对齐

沿用 419 的 $h,g,C$ 及成批候选，$I=Jm$，$L=\log(2m)$。取 $W=m^{o(1)}$ 趋于无穷，支配
$$
         \exp(L^{3/4}),\quad m/g,\quad T_0,\quad C_0,\quad Q,
$$
其中 $Q=m^{o(1)}$ 是每标号的候选批数上界。取 $K=\lceil\sqrt L\rceil$，对 $0\le j\le K$ 置
$$
            t_j=\left\lfloor
               (W^{100})^{1-j/K}(m/W^2)^{j/K}\right\rfloor .
$$
充分大时各 $t_j$ 递增且至多 $g/W$。419 第 3 节的失败比较仍只按 $\tau=\lceil T_0L^6\rceil$ 定义，与 $t_j$ 无关。去掉前 $g$ 次出现和长窗口失败过多的目标，所费 $o(I)$。对每个 $t_j$，如 403 第 2 节按向前 $t_j$ 次的行号差选二进档 $w_j$，用块号 $b_j$ 和相应的下、上高度 $h_{j,b_j},H^+_{j,b_j}$。对每档仍执行三块内超过 $g/2$ 次的删除。全部费用至多
$$
                O\left( L I\sum_{j=0}^K t_j/g\right)=o(I).
$$
所以每个余项在每个 $j$ 上都有至少 $t_j$ 次先前高度不小于 $h_{j,b_j}$，并且由 419 的窗口退步证明同时有
$$
       m^C H_{-g}(i,u)\le\epsilon_m h_{j,b_j},
                 \qquad \epsilon_m=m^C 2^{-g/(4\tau)}.              \tag{1}
$$
固定 $w_j,b_j$ 后该标号在相应块中这一档最多出现 $t_j$ 次。

每份档向量 $(w_0,\ldots,w_K)$ 有至多 $(O(L))^{K+1}=o(W)$ 种可能。选出现最多的一份，去掉其中长度少于 $m/W^2$ 的行，仍有至少 $I/(2W)$ 次出现。每行在每个 $j$ 上的块号现在唯一。照 419 第 4 节每标号只抽一次批号，每行期望至少保留 $m/W^3$ 项，独立尾界与并界使所有这些行各留至少 $m/W^4$ 项。

<a id="all"></a>

## 3　用最精细的秩保证每一条弦

设 $D_{t_j}$ 如 421 引理 3。上面的选择保证
$$
                D_{t_K}\le W^7,\qquad D_{t_0}\le m/W^{90}.
$$
每行按横序每隔 $D_{t_K}$ 项取一项，保留至少 $m/W^{12}$ 项。对 $j=K$，按抽批号后、隔项前的秩应用 421，引理保证**全部三点**的真实误差大于 $h_{K,b_K}/32$。对其他 $j$，直接用最后所余行上的秩，秩差都至少 $D_{t_j}$ 的三点亦有误差大于 $h_{j,b_j}/32$。对每个 $j$，每行都有这样的三点。

记 $b=b_j$。对合格的三点，真实误差也至多是 $H_i/50$。每对横距至少为 $h_{j,b}/(640H_i)$，因为减掉 $s_i x$ 后中间点距弦的残差至多是较短相邻横距的 $20H_i$ 倍。用 (1)、419 式 (3) 和 403 第 3 节，横序不变，斜率界为 $11H_i$，有符号误差改变量至多 $22\epsilon_m h_{j,b}$。因此可取 419 的 $a_*=\lfloor g/(8\tau)\rfloor$。这些界只用各点自身估计，故允许混用不同套。全部相应误差都在
$$
                        [h_{j,b}/64,H^+_{j,b}/8].                  \tag{2}
$$

<a id="layers"></a>

## 4　同时隔开每一份区间

逐个 $j$ 处理，以行数为准。按 $b$ 模三取最多的一类，其相邻非空块满足后一块的 $h$ 至少为前一块的 $H^+$。各块均有 $H^+>(50/32)h$。按非空块次序模十再取最多的一类，因 $(50/32)^9>16$，(2) 有要求的二倍间隔。删行不会破坏已经得到的性质。总行数损失因子至多 $30^{K+1}=m^{o(1)}$。

固定 $0<\lambda<1$，选 $j$ 使 $\log_m t_j=1-\lambda+o(1)$，这样的 $j$ 存在，因为网格最大步长趋零且两端趋于零和一。则 $D_{t_j}=m^{\lambda+o(1)}$，每个非空块至多含 $Nt_j$ 次出现，与总量 $m^{4+o(1)}$ 比较即得区间数。$j=K$ 给出第三项。$\square$

<a id="english"></a>

## English proof

Assume 419 and strict concavity of the original rows, available by 405 §2 and 421 if the planar exponent admits no power saving. Fix $0<\sigma<1/3$. One common subtable of $m^{3+o(1)}$ rows of length $m^{1-o(1)}$ admits the $m^{2-o(1)}$ reconstructions of 419 with disjoint seed label sets of size at most $m^{1/3+\sigma}$ each. Each copy uses one point per label.

Every triple in each retained row preserves horizontal order, strict concavity and the relative precision of 419 (2). Every secant slope stays within $11H_i$ of the row direction. One may mix copies independently at the labels. For each fixed $0<\lambda<1$ assign each row to an interval in a list of positive closed intervals with successive lower endpoints at least twice the preceding upper endpoints. For a common integer threshold $m^{\lambda+o(1)}$, all triples with both rank differences at least the threshold have true and reconstructed errors in the assigned interval. Each label is used at most $m^{1-\lambda+o(1)}$ times per interval. There are at least $m^{\lambda-o(1)}$ nonempty intervals. A further list covers every triple with multiplicity at most $m^{1+o(1)}$ per label, without a power lower bound on the list size. The intervals and assignments may change with the exponent. The rows and coordinates stay fixed. This separate extraction does not require simultaneous fixed windows as in 420.

Use $h,g,C$ and the batches of 419. Write $I=Jm,L=\log(2m)$ and take $W=m^{o(1)}$ dominating $\exp(L^{3/4}),m/g,T_0,C_0$ and the maximum number $Q$ of candidate batches per label. Put $K=\lceil\sqrt L\rceil$ and
$$
 t_j=\left\lfloor(W^{100})^{1-j/K}(m/W^2)^{j/K}\right\rfloor,
                         \quad 0\le j\le K.
$$
All are eventually increasing and at most $g/W$. Define failures using only $\tau=\lceil T_0L^6\rceil$ as in 419 §3. Discard the first $g$ occurrences and targets with too many failures in the long window, at cost $o(I)$. For each $t_j$ take the dyadic class $w_j$ of the row-index gap to the $t_j$th preceding occurrence as in 403 §2. Denote its blocks and associated heights by $b_j,h_{j,b_j},H^+_{j,b_j}$. Discard the entries of a class at a label if its three blocks have more than $g/2$ occurrences there. This costs $O(LI\sum_j t_j/g)=o(I)$ over all classes and indices. Thus each entry has at least $t_j$ preceding heights at least $h_{j,b_j}$, and the same backward walk as in 419 gives simultaneously
$$
    m^C H_{-g}(i,u)\le\epsilon_m h_{j,b_j},\qquad
                       \epsilon_m=m^C2^{-g/(4\tau)} .
$$
Each label occurs at most $t_j$ times in a fixed block of a fixed class.

There are at most $(O(L))^{K+1}=o(W)$ class vectors. Keep the most frequent and discard rows shorter than $m/W^2$, retaining at least $I/(2W)$ entries. For each $j$ the block of each remaining row is now fixed. Choose one batch per label as in 419 §4. The expected length per row is at least $m/W^3$, so independent tails and a union bound give length at least $m/W^4$ in every row.

The thresholds of 421 satisfy $D_{t_K}\le W^7$ and $D_{t_0}\le m/W^{90}$. Take every $D_{t_K}$th entry of each row, keeping at least $m/W^{12}$. Apply 421 in the order before this thinning for $j=K$, and in the final order for the other indices. Thus for $j=K$ every triple, and otherwise every triple with both rank gaps at least $D_{t_j}$, has true error between $h_{j,b}/32$ and $H_i/50$, with the lower inequality strict, $b=b_j$. Such triples exist in every row for every $j$.

Each pair in such a triple is separated horizontally by at least $h_{j,b}/(640H_i)$, since after subtracting $s_i x$ the middle residual is at most $20H_i$ times the smaller consecutive gap. The calculation in 403 §3 using 419 (3) preserves order, bounds the slope discrepancy by $11H_i$, and changes the signed error by at most $22\epsilon_m h_{j,b}$. This yields 419 (2) with $a_*=\lfloor g/(8\tau)\rfloor$ even for mixed copies. All relevant errors are in $[h_{j,b}/64,H^+_{j,b}/8]$.

For each $j$ successively keep the most populous residue of $b$ modulo three by row count. A succeeding occupied block then has $h$ at least the preceding $H^+$. Since $H^+>(50/32)h$ in each, taking one residue modulo ten of the occupied-block ranks achieves the desired separation, as $(50/32)^9>16$. The loss is at most $30^{K+1}=m^{o(1)}$. For each fixed $0<\lambda<1$ choose $j$ with $\log_m t_j=1-\lambda+o(1)$, possible by the vanishing mesh. Then $D_{t_j}=m^{\lambda+o(1)}$. Each block accounts for at most $Nt_j$ of the $m^{4+o(1)}$ retained occurrences. This proves the count, and $j=K$ gives the all-triples statement.
