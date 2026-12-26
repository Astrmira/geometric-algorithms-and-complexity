# 1740　按连续数字段预留进位，给一整个方向指定相同时刻

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [原时钟](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#main) · [几何应用](1741_one_injective_sum_suffices_for_the_planar_weak_net_lower_bound.md#main) · [English proof](#english)

<a id="main"></a>

以下对数以二为底。固定 $0<\beta<2$。在有限秩自由阿贝尔群中取 $S_0$ 条记录 $(a,b,c,z,t)$，每条有 $M_0\ge2$ 个不同平移 $v$。只要求
$$
             F=b+c+z-a
$$
在记录上单射。对 $e\in\{a,2a-t,b,c,2c-t,z\}$，$e$ 和 $e-v$ 各至多有 $K_0$ 个值。假定 $S_0 M_0^\beta>K_0^4$。时钟项 $t$ 本身不受限。

**命题。** 给定充分大的 $X$，有 $S$ 条整数记录，$F$ 仍单射，记录分量均为 $O(B)$，并有
$$
   B\asymp S,\quad X^2\lesssim S=X^{O(1)},\qquad
                   W=\lceil(SX^\beta)^{1/4}\rceil.
$$
对任何整数 $X\le p\le12X$，给每条记录一个由 $p$ 个正位置 $U_j\le B$ 给出的 $q=2^p$ 元时刻集
$$
           \mathcal T=\left\{\sum_{j=1}^p \epsilon_j4^{-U_j}:
                                  \epsilon_j\in\{0,1\}\right\}.
$$
设普通轴有 $D$ 条，时钟轴每记录一条。有一个公共直积，大小
$$
                         \log N=2DW+pS,                             \tag{1}
$$
各坐标为共用 $O(B)$ 位分母的 $O(B)$ 位二进有理数。允许任意多个方向，每个方向指定一条记录，在其时钟轴速度一，其余时钟不动。普通轴至多 $100$ 条活动，每条速度为 $d4^e$，其中 $1\le d\le S$ 为整数，$e$ 为该记录的上述六项之一。

对每个方向，有平行且实直线两两不同的行，覆盖至少一半的点，每行恰取 $P_0+\tau v'$ 的 $q$ 个点，$v'$ 为所给速度，$\tau$ 遍历指定时刻。时刻位于 $[0,1/3]$，间距至少 $4^{-B}$。所有记录中半径 $2^{-u}$ 的闭区间所占最大时刻比例 $\mu(u)$ 对固定 $C>0$ 满足
$$
                        \sum_{u=0}^{\lfloor CB\rfloor}\mu(u)=O_C(1).            \tag{2}
$$
常数可依赖固定的表和 $\beta$。

**证明。** 沿 [1507 第 2、3 节](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#main) 给四列各加取 $A$ 个值的独立私有分量，新分量上 $t,v$ 均为零。用 $s=S_0A^4,k=K_0A,M=M_0$。取固定 $A$ 足够大使 $s>M^2$，仍有 $sM^\beta>k^4$。取 $r=\lceil\log_M(16X)\rceil$ 个直积因子。各分量的非零差绝对值有固定上界 $C_0$，这里用到 $F$ 的差和同记录内平移的差。

对全部条目用同一均匀随机线性形式模 $P=64C_0s^r$。每个上述非零差变零的概率至多 $C_0/P$。对每个 $F$ 冲突删一端，另删有平移冲突的整条记录，期望删除量至多
$$
                 \left(\binom{s^r}{2}+s^r\binom{M^r}{2}\right)C_0/P<s^r/2 .
$$
固定余下 $S\ge s^r/2$ 条，以 $[0,P)$ 中代表元作整数，$F$ 仍按整数算。每个 $e$ 和 $e-v$ 的取值在长度 $O(P)$ 的区间内，模 $P$ 各至多 $k^r$ 个，故各只需 $O(k^r)$ 个整数。

置 $B=4P$，$L=\lceil4\log B\rceil$。每记录先取 $U_j=1,\ldots,L$，再在本记录的平移中取 $p-L$ 个，使用位置 $2L+v$。由 $L=O(\log X)$，位置足够且全在 $[1,B]$。所有普通轴所需位置 $e-U_j$ 合并后成集合 $\mathcal W_0$，大小 $O((1+L)k^r)$。固定前 $L$ 位以外的时刻位，在精度 $u\le2L$ 时只需改看前 $\lfloor u/2\rfloor$ 位，固定其余所有位。它们落在平移网格上，至多三个时刻选法命中。故
$$
             \mu(u)\le3\cdot 2^{-\min(L,\lfloor u/2\rfloor)}
$$
对 $u\ge2L$ 仍可用全部前 $L$ 位。这给出 (2)。

令 $J=\lceil\log_4(1000pS)\rceil$。普通位置集合包含 $\mathcal W_0+\{0,\ldots,J\}$，仍只需 $O((1+\log X)^2k^r)=o(W)$ 个位置，因 $sM^\beta/k^4>1$。在 $[-O(B),O(B)]$ 中补到 $W$ 个位置，$W=O(B)$ 由 $s>M^2,\beta<2$ 得到。每条普通轴在这些位置放独立的四进制数字 $0,1,2,3$，其余位置放零。每条时钟轴取自己的 $\mathcal T$。这样得到 (1)。

固定方向。起点在活动时钟上取零，其他坐标均匀。将普通位置分为极大连续段 $[l,h]$。对活动轴上的一段，用该段中的 $e-U_j$ 计算最大增量。每个这样的位置都不超过 $h-J$。以 $4^l$ 为单位，所加整数最多
$$
            S\sum_{i=l}^{h-J}4^{i-l}\le S4^{-J}4^{h-l+1}.
$$
原段均匀取 $0$ 到 $4^{h-l+1}-1$，故溢出的比例至多 $S4^{-J}$。每活动轴涉及至多 $p$ 段，联合失败率至多 $100pS4^{-J}\le1/10$。对通过的起点，所有时刻的加法都在各段内完成。不同起点在活动时钟为零的超平面上，沿给定速度的实直线互不相交。因此每个起点提供完整的 $q$ 个点，且覆盖超过一半。$\square$

<a id="english"></a>

# Prescribing all binary times by reserving digits for carries

Use binary logarithms. Fix $0<\beta<2$. In a free abelian group of finite rank take $S_0$ records $(a,b,c,z,t)$, each with $M_0\ge2$ distinct translations $v$. Require only
$$
                             F=b+c+z-a
$$
to distinguish the records. For each $e\in\{a,2a-t,b,c,2c-t,z\}$ assume $e$ and $e-v$ have at most $K_0$ values each. Suppose $S_0M_0^\beta>K_0^4$. There is no separate restriction on $t$.

**Proposition.** For sufficiently large $X$ we have $S$ integer records with $F$ injective, entries $O(B)$, and
$$
   B\asymp S,\quad X^2\lesssim S=X^{O(1)},\qquad
                   W=\lceil(SX^\beta)^{1/4}\rceil .
$$
For each integer $X\le p\le12X$ give each record a set of $q=2^p$ times from $p$ positive positions $U_j\le B$,
$$
          \mathcal T=\left\{\sum_{j=1}^p \epsilon_j4^{-U_j}:
                                   \epsilon_j\in\{0,1\}\right\}.
$$
With $D$ ordinary axes and one clock axis per record, there is one product of size
$$
                          \log N=2DW+pS                             \tag{1}
$$
with $O(B)$-bit dyadic coordinates with common denominator of the same bit bound. Allow any number of directions. Each designates a record and moves its clock at speed one, leaving all other clocks fixed. At most $100$ ordinary axes move, each at speed $d4^e$ for an integer $1\le d\le S$ and one of the six expressions of that record.

Each direction supplies rows on distinct parallel real lines covering at least half the product. Each row takes all $q$ points $P_0+\tau v'$ for the prescribed velocity $v'$ and times $\tau$ of the record. Times are in $[0,1/3]$ and separated by at least $4^{-B}$. For each fixed $C>0$ the maximum fraction $\mu(u)$ of times in a closed interval of radius $2^{-u}$ over all records satisfies
$$
                         \sum_{u=0}^{\lfloor CB\rfloor}\mu(u)=O_C(1).            \tag{2}
$$
Constants may depend on the fixed table and $\beta$.

**Proof.** As in [1507, Sections 2–3](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#english) add one independent private coordinate of size $A$ per column, with $t,v$ zero in these coordinates. Set $s=S_0 A^4,k=K_0 A,M=M_0$. Choose a fixed large $A$ so $s>M^2$, still with $sM^\beta>k^4$. Use $r=\lceil\log_M(16X)\rceil$ direct factors. Fix a bound $C_0$ on absolute component differences of two $F$ values or of translations in one record.

Use one uniform random linear form modulo $P=64C_0s^r$ for all entries. Each indicated nonzero difference vanishes with probability at most $C_0/P$. Delete an endpoint per $F$ collision and every record with a translation collision. Expected deletions are at most
$$
               \left(\binom{s^r}{2}+s^r\binom{M^r}{2}\right)C_0/P<s^r/2 .
$$
Retain $S\ge s^r/2$ records with representatives in $[0,P)$, taking $F$ over the integers. Each $e$ and $e-v$ has at most $k^r$ residues and lies in an interval of length $O(P)$, hence has $O(k^r)$ integer values.

Put $B=4P$ and $L=\lceil4\log B\rceil$. For each record use $1,\ldots,L$ first and then $2L+v$ for $p-L$ of its translations. Since $L=O(\log X)$ we have enough choices and the positions lie in $[1,B]$. All required ordinary positions $e-U_j$ together form a set $\mathcal W_0$ of size $O((1+L)k^r)$. Freeze all time bits beyond the first $\min(L,\lfloor u/2\rfloor)$. The remaining choices lie on a translated grid with at most three choices in the given interval. Thus
$$
                 \mu(u)\le3\cdot 2^{-\min(L,\lfloor u/2\rfloor)},
$$
giving (2).

Put $J=\lceil\log_4(1000pS)\rceil$. Include $\mathcal W_0+\{0,\ldots,J\}$ among the ordinary positions. This needs $O((1+\log X)^2 k^r)=o(W)$ positions since $sM^\beta/k^4>1$. Pad to $W$ positions within $[-O(B),O(B)]$, possible by $s>M^2,\beta<2$. Each ordinary axis has independent base-four digits $0,1,2,3$ on these positions and zeros elsewhere. Each clock uses its own $\mathcal T$. This gives (1).

Fix a direction and take the moving clock initially zero, sampling all other coordinates uniformly. Divide the ordinary positions into maximal consecutive runs $[l,h]$. For each run on a moving axis, use the $e-U_j$ in it to bound the increment. Each is at most $h-J$. In units of $4^l$ we add at most
$$
             S\sum_{i=l}^{h-J}4^{i-l}\le S4^{-J}4^{h-l+1}.
$$
The run was uniform from zero through $4^{h-l+1}-1$, giving overflow probability at most $S4^{-J}$. At most $p$ runs are involved per moving axis. Joint failure probability is at most $100pS4^{-J}\le1/10$. From any successful start all additions at all times stay inside their runs. Distinct starts lie on the hyperplane of moving clock zero, so their real lines in this direction are disjoint. Each start supplies $q$ points, covering more than half the product. $\square$
