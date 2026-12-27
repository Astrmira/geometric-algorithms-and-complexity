# 1772　前层直接取整数线性组合，末层取模，总位数不逐层放大

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [分层表](1771_a_multilevel_table_with_free_intervals_for_the_slope_digits.md#main) · [二进时刻](1740_prescribed_binary_times_by_reserving_digits_for_carries.md#main) · [English proof](#english)

<a id="main"></a>

沿用 1771。记 $P_i=\prod_{j\le i}S_j,\ d_i=\min(i,s+1-i)$，取
$$
 H_i=C d_i^4 P_i,\quad D_1=1,\qquad
 D_{i+1}=2^{\lceil\log_2(64H_i)\rceil}\quad(1\le i\le s).              \tag{1}
$$
$C$ 为充分大的固定正整数。特别地 $H_s=CS$。各层区间坐标乘 $D_i$，核心另作以下压缩。取 1771 的起始常数 $A$ 充分大，便有
$$
           H_{i+1}\ge100H_i,\qquad D_i R_i\le H_i/100.                \tag{2}
$$
这只需 $d_i/d_{i+1}\le2$ 及 $S_i/R_i\ge(m_i4^{m_i}/2)^3$。

**定理。** 可保留至少 $S/2$ 条记录，把五槽及平移变成整数，各层贡献相加。两码 $F,I_*$ 仍各自单射，且各槽和两码的绝对值均小于 $16H_s$。对每条记录，前 $i$ 层的平移和加 $5H_i$ 给出一组正整数位置
$$
          \mathcal T_i\subset[2H_i,8H_i],\qquad
          |\mathcal T_i|=\begin{cases}\prod_{j\le i}T_j&i<s,\\ M&i=s.\end{cases}  \tag{3}
$$
遍历保留的记录及本层位置 $u\in\mathcal T_i$，对每个普通位置 $e$ 有
$$
 \#\{e-u\}\lesssim J,\qquad
 \#\{a-u-D_j t:0\le t\le T_j,\ t\in\mathbb Z\}\lesssim J              \tag{4}
$$
对每个固定 $i,j$ 成立。位置组允许依赖记录。

## 1　核心的压缩

每个前层 $i<s$ 的核心向量有 $3m_i$ 个坐标。各层独立，取系数独立均匀分布于 $[-Q_i,Q_i]\cap\mathbb Z$ 的线性形式，其中
$$
              Q_i=\left\lfloor H_i/(C_0d_i\sqrt{m_i})\right\rfloor .
$$
先取充分大的常数 $C_0$，再定 $C$。固定一条记录，该核心的五槽和唯一平移向量的坐标均在 $[0,3]$ 内，像的方差均为 $O(H_i^2/(C_0d_i)^2)$。删去这些读数中有一项绝对值超过 $H_i$ 的记录。由 $\sum d_i^{-2}=O(1)$，期望删去比例可以任意小。

对一个前层的两个不同核心记录，其核心码 $F=I_*$ 之差在 $h$ 个坐标非零，每个非零差属于 $\{\pm1,\ldots,\pm5\}$。差像在任意指定整数处的概率至多 $O(1/(Q_i\sqrt h))$。保留出现最多的绝对值，吸收符号并固定其它系数，即归结到至少 $h/5$ 个均匀整数的和。为核对此界，置 $q=2Q_i+1$，对 $b\ge2$ 项用正交性将最大概率界为
$$
          2\int_0^{1/2}\left|\frac{\sin(\pi q t)}{q\sin(\pi t)}\right|^b\,dt .
$$
当 $t\le1/(2q)$，对两个独立均匀整数之差用 $1-\cos(2\pi y)\gtrsim y^2$ 得模长至多 $\exp(-c q^2 t^2)$。其余区间用 $(2qt)^{-1}$。两段合计为 $O(1/(q\sqrt b))$，单项显然。

固定第一个核心，另一个在不足 $m_i/10$ 个坐标不同的选择至多 $\sum_{h\le m_i/10}\binom{3m_i}h 5^h$，占全部 $(m_i4^{m_i}/2)^3$ 个核心选择的指数小比例。这是因为每个核心码唯一恢复选择。故在所有不同核心选择上，差像最大单点概率的平均值至多
$$
                         O(C_0d_i/H_i).                             \tag{5}
$$

末层核心用共同均匀线性型模素数 $p\in[H_s,2H_s]$，各槽及平移各自取 $[0,p)$ 的代表元。只在此处取模。末层的两个核心码各自区分核心记录，所有向量坐标的绝对值小于 $S_s$，故任一非零码差映到指定整数的概率至多 $1/p$，看模 $p$ 即可。

## 2　为何不需把各层的冗余相乘

先只看未因越界而删除的记录。给定某码发生相等的两条记录，设两者核心选择不同的最高层为 $i$。在更高层，码差完全来自区间坐标，因而为 $D_{i+1}$ 的倍数。前 $i$ 层的总码差由 (2) 小于 $32H_i$，所以高层区间贡献也必须相同。两码在区间上分别读 $j$ 或 $2j$，区间数字按 (2) 不会进位到下一层，故前述两条记录在 $i$ 以上完全相同。若各层核心都相同，则不可能有不同记录冲突。

对固定的第一条记录，每个最高差层 $i$ 至多有 $P_i$ 个候选。在计数时允许候选自身越界，求相等的概率时也不对未越界作条件化。固定其它层的随机选择后，(5) 对此层求和，末层改用 $1/p$。故每条记录因两个码发生冲突而需删除的概率至多
$$
             O\!\left(\sum_i P_i C_0d_i/H_i\right)
                     = O(C_0/C)\sum_i d_i^{-3}=O(C_0/C).
$$
这里 $D_{s+1}$ 只供上界和后续的二进标记使用。

对于同一记录，末层以前的平移差只来自各区间。由 (2)，这些偶数数字乘步长后的和一一不同。全层平移若有不同的末层核心平移，碰撞概率至多 $1/p$。每条记录因平移冲突而需删除的概率至多 $M^2/p=o(1)$，这里 $\ln S_s\asymp m_s\gg n$。综合三项，存在选择保留至少一半记录。每个前层核心像的绝对值至多 $H_i$，末层至多 $2H_s$。由 (2) 直接得槽、码的界以及 (3)。

式 (4) 的第一条来自 1771 的前缀计数。前层直接作整数线性组合，同一读数仍给出同一个值。末层一个原位或移后读数按整数取值时，每个模 $p$ 的值至多产生常数个代表，因为组合系数绝对值和至多四。第二条只需将第 $j$ 层的原负号区间延长 $T_j$，无论该层是否已平移，都只增一个固定因子。这证明了定理。$\square$

## 3　用前一层的位数跨过后一层的间隔

若全取 $i<s$ 的位置，再在末层任取若干位置，记所选位置集为 $\mathcal T$。用独立等概率比特给出时刻 $\sum_{u\in\mathcal T}\epsilon_u4^{-u}$。写 $\mu(v)$ 为半径 $2^{-v}$ 的区间最大概率，对任意固定 $C_1>0$ 有
$$
                      \sum_{v=0}^{\lfloor C_1 H_s\rfloor}\mu(v)=O_{C_1}(1).
$$
确实，固定其它比特后，只变前一组 $\mathcal T_{i-1}$，间距至少 $4^{-8H_{i-1}}$。故在 $v\ge16H_{i-1}$ 时最大概率至多 $3\cdot2^{-|\mathcal T_{i-1}|}$。首组 $H_1$ 有界。对于 $2\le i<s$，
$$
 \ln H_i=O(m_i),\qquad
 \ln|\mathcal T_{i-1}|\ge2\sum_{j<i}x_j
                         =x_i-A'+2i-3 .
$$
因 $A'$ 有固定上界，$H_i2^{-|\mathcal T_{i-1}|}$ 的和一致有界。末层 $\ln H_s=O(e^{0.167n})$ 而 $|\mathcal T_{s-1}|\ge e^{0.22n}$，故末层也成立。

<a id="english"></a>

## Integer compression with separate scales and constant total overhead

[中文证明](#main) · [Multilevel table](1771_a_multilevel_table_with_free_intervals_for_the_slope_digits.md#english)

Use the table of 1771 with $P_i=\prod_{j\le i}S_j,d_i=\min(i,s+1-i)$ and the scales (1), where $C$ is a large absolute integer. Multiply each interval coordinate by $D_i$. We can compress the cores to integers and add all levels, retaining at least $S/2$ records on which both codes separately distinguish records. The slots and codes have magnitude below $16H_s$. The sum of translations on levels through $i$, plus $5H_i$, gives the set (3) for each record. For each fixed $i,j$, (4) bounds all ordinary readings and also the extra offsets of the negative slot. In particular the final scale is $H_s=CS$.

**Proof.** The level sizes give (2). Before the last level choose independent linear maps with coefficients uniform on the integers from $-Q_i$ to $Q_i$, where $Q_i=\lfloor H_i/(C_0d_i\sqrt{m_i})\rfloor$. Each of the five core slots and the unique core translation has $3m_i$ coordinates bounded by three. Its image has variance $O(H_i^2/(C_0d_i)^2)$. Discard records with any of these magnitudes exceeding $H_i$. The expected discarded fraction is small for large $C_0$ since $\sum d_i^{-2}=O(1)$.

Two different cores on this level have a code difference in $\{-5,\ldots,5\}^{3m_i}$. With $h$ nonzero entries its image has maximum atom $O(1/(Q_i\sqrt h))$. Condition off the most frequent nonzero absolute value and absorb signs. For $b\ge h/5$ uniform summands, Fourier inversion bounds each atom by the integral in Section 1 with $q=2Q_i+1$. Up to $1/(2q)$ the modulus is at most $\exp(-c q^2 t^2)$ by taking a difference of two independent uniforms and using the quadratic lower bound for $1-\cos(2\pi y)$ on $|y|\le1/2$. Elsewhere it is at most $(2qt)^{-1}$. Integration gives $O(1/(q\sqrt b))$ for $b\ge2$, and one summand is immediate. For a fixed first core the number of second cores with $h<m_i/10$ is at most $\sum_{h\le m_i/10}\binom{3m_i}h 5^h$, an exponentially small fraction because the core code determines the record. The average maximum atom is consequently $O(C_0d_i/H_i)$.

On the final core only, apply one uniform linear functional modulo a prime $p\in[H_s,2H_s]$ taking representatives in $[0,p)$. Every distinct pair of core choices gives nonzero differences of both codes modulo $p$ before projection. The probability of any prescribed value of a projected difference is at most $1/p$.

For a collision of either code among records within the bounds, let $i$ be the highest differing core. Higher levels contribute a multiple of $D_{i+1}$, while the difference through $i$ has magnitude below $32H_i$. Thus the higher interval digits coincide by (2), as they read $j$ or $2j$. If all cores coincide a collision is impossible. For each fixed first record there are at most $P_i$ candidates with this highest differing core. Sum over all candidates without conditioning the random maps on retention. Using the average atom bound with the other levels fixed and $1/p$ on the last level gives collision probability at most $O(C_0/C)\sum_i d_i^{-3}$. Translations with equal core selections are separated by their even interval digits. Distinct final core translations cost at most $M^2/p=o(1)$ in collision probability. This proves retention and (3). For (4), integer maps preserve all core identities. Only the last level can introduce extra representatives, bounded in number by an absolute constant per residue. Offsets of $a$ lengthen just one interval by $T_j$, a bounded factor.

Finally include all groups before the last and any subset of the last group, using independent fair bits at these base-four positions. The maximum interval mass at radius $2^{-v}$ sums to $O_{C_1}(1)$ for $0\le v\le C_1H_s$. Indeed for $v\ge16 H_{i-1}$ conditioning on all bits outside group $i-1$ bounds the mass by $3\cdot2^{-|\mathcal T_{i-1}|}$. The first scale is bounded. For $2\le i<s$ use $\ln H_i=O(m_i)$ and $\ln|\mathcal T_{i-1}|\ge x_i-A'+2i-3$. The sum of $H_i2^{-|\mathcal T_{i-1}|}$ is uniformly bounded. Finally $\ln H_s=O(e^{0.167n})$ and $|\mathcal T_{s-1}|\ge e^{0.22n}$. $\square$
