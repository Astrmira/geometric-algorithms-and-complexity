# 929　只切换一次平移规则的多层时刻表

2026-12-23 · [上一步 Q4480](../experiments/handbook_20261223/sources/Q4480.md) · [公共源点](681_marking_unequally_spaced_rows_by_two_slope_references.md#proof) · [速度修正](687_a_small_slope_correction_shared_by_all_coarse_indices.md#main) · [列的计费](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#charge) · [整数复算](../experiments/handbook_20261223/multiscale.py) · [English summary](#english)

<a id="main"></a>

## 1　结论和构造原则

令 $f_2(R)$ 为平面有限非空点集上，刺中所有至少含 $1/R$ 比例点的凸集所需的最少自由刺点数的最坏值。对数均以二为底。设 $X=\log\log R$，$T=\log X$。

**定理。** 对所有充分大的实数 $R$，
$$
 f_2(R)=\Omega\left(
   \frac{R(\log R)^4\log T}{X^2 T^3}\right).                    \tag{1}
$$
同一构造给出一族有限凸多边形，总分数刺穿价至多 $R$，普通刺穿价满足 (1)。只要求非空有限实坐标点集。没有沿用 688 的坐标位数界。

Q4480 给出分母 $X^2 2^{O(\sqrt T)}$。该构造先用高位的连续比特支付全部位置跨度，再在低位取许多不同平移。这里每层只需一个稀有数字。较粗的时间段在更深的层到来前已经提供足够多的高位选择。若各层可任意决定是否使用平移，单个普通坐标也可能付出随层数指数增长的代价。我们只用**一个初段**上的平移，而且在每个非末层结束时只用该层部分平移。

## 2　层长与时间段数

取 $b=\lceil4T\rceil$，$P=4b$，$A=\lceil16X/b\rceil$。置 $L_0=1$。依次取
$$
 M_i=\left\lfloor\frac{b L_{i-1}}{200(i+1)^2}\right\rfloor,\qquad
 N_i=\min\{M_i,\lceil A/L_{i-1}\rceil\},\qquad L_i=N_i L_{i-1}.
$$
在第一次 $L_k\ge A$ 时停止，写 $L=L_k$。令
$$
 m_i=\left\lceil N_i/(i+1)^2\right\rceil\quad (i<k),\qquad
 m_k=N_k,\qquad a_i=m_i L_{i-1}.
$$

**引理 1。** 各 $N_i\ge2$，且
$$
 A\le L<2A,\quad
 \sum_i N_i=O(X/b),\quad
 2^k=O(T/\log T),\quad
 \sum_{i=1}^k m_i/N_i=O(1).                                      \tag{2}
$$
此外，对每个 $j\le k$，
$$
 200\sum_{i=1}^j N_i \le b\left(1+\sum_{i<j}a_i\right).           \tag{3}
$$

**证明。** 只要之前每层至少翻倍，$M_i\ge c b$，因为 $2^{i-1}/(i+1)^2$ 有正的下界。最后一次上整也至少为二。故过程停止，末步给 $L<2A$。由 $N_i\le L_i$ 和翻倍得第二式。每个非末步都有
$$
 \log L_i\ge 2\log L_{i-1}+\log b-\log(400(i+1)^2).
$$
展开到 $k-1$，误差至多 $2^{k-1}\sum_{i\ge1}2^{-i}\log(400(i+1)^2)=O(2^{k-1})$。而 $\log L_{k-1}<\log A=O(T)$，给出第三式。非末步的上整误差之和为 $O(k/b)$，所以第四式成立。最后 $200 N_i\le bL_{i-1}/(i+1)^2$，对 $i>1$ 右端至多 $ba_{i-1}$，相加得 (3)。$\square$

## 3　每层一枚三进制标记

暂省去下标，写本层长度 $N$，$C=2^N$，$s=CN-1$，$v=N^2$，$Z_0=3^N s^3$，$Q=Z_0 v$。下文 $Q_i$ 均指本层总进制，不与查询数混用。

取 $x=3^r$，$0\le r<N$。令 $d$ 是任意 $N$ 位三进制零一词，要求第 $r$ 位为零。再独立取 $\alpha,\beta,\gamma\in[0,s)$ 和 $\zeta\in[0,v)$ 的整数，定义
$$
 a=x-3^N\alpha,\quad b'=x+3^Ns\beta,\quad
 c=x+3^Ns^2\gamma,\quad z=x+d+Z_0\zeta,\quad t=x .
$$
$b'$ 是第二个物理指数，区别于段长 $b$。本层记录数与计数基准为
$$
 S_i=N2^{N-1}s^3v,\qquad K_i=C N^2.
$$
可选择不平移，或减去 $U=x+Z_0u$，$0\le u<N$。这些正整数逐个小于 $Q$，各记录内互异。需要收费的八个槽为
$$
 a,b',c,z,t,2a-t,2b'-t,2c-t .
$$

**引理 2。** 两个整数 $F=b'+c+z-a$ 与 $I=F-a+t$ 各自决定本层记录，甚至模 $Q$ 也如此，且 $J=a-t\le0$。除 $z,t$ 外的每个槽，原始可能值至多 $Ns$，只用 $u<m$ 平移后至多 $ms$。$t$ 的对应两数为 $N,m$。$z$ 的原始值与全部平移值之并至多 $K_i(1+1/N)$。

**证明。** 两个码模 $3^N$ 都等于 $2x+d$，唯一的二给出 $r$，其余位给出 $d$。下一位分别给出 $\alpha$ 或 $2\alpha$ 模奇数 $s$。解出后减去实际贡献再除以进制，依次读出 $\beta,\gamma,\zeta$。这也处理了 $2\alpha$ 的进位。前述六个槽相减后，$x$ 消失，均只剩一枚普通数字和 $u$。平方槽里的倍数二不会增加选择数。$z$ 的低部在平移前为 $x+d$，平移后为 $d$，两者都属于同一个含 $C$ 个词的零一集。高部的系数落在 $[-N+1,v-1]$，得所称并界。$\square$

令 $Q_{[j]}=\prod_{i\le j}Q_i$，$Q_{[0]}=1$，各层从低到高按权 $Q_{[i-1]}$ 叠加整数。$S=\prod_i S_i$，$K=\prod_i K_i$。整条记录的两码仍各自单射，$J\le0$。每个槽及两码绝对值为 $O(Q_{[k]})$，因为每层绝对值至多常数倍的进制，而进制至少二。并且
$$
 \log Q_i\le8N_i,\quad \log S,\log K,\log Q_{[k]}=O(X/b)=o(X),
 \qquad \frac{S}{K^4}
 =\frac{1}{2^k L^2}\prod_i(1-1/(2^{N_i}N_i))^3
 \asymp\frac{1}{2^k L^2}.                                       \tag{4}
$$
最后一步用非末层 $N_i\ge c b$ 与 (2)，末层可单独计。

<a id="clock"></a>

## 4　真实时刻、位置总数和抗集中

给每条记录先设一段 $U=0$。其后依层号 $j=1,\ldots,k$ 加入
$$
 U=\sum_{i=1}^j Q_{[i-1]}(x_i+Z_{0,i}u_i),\qquad
 0\le u_i<N_i\ (i<j),\qquad 0\le u_j<m_j.                       \tag{5}
$$
各 $U$ 不重复，且第 $j$ 层全落在 $[Q_{[j-1]},Q_{[j]})$。每层有 $a_j$ 个。每段含 $b$ 位，位置起点 $-b-PU$。即在该处放 $2^{-b-PU}[2^b]_0$，其中 $[l]_0=\{0,\ldots,l-1\}$。按上述顺序保留恰好 $p$ 位，允许最后一段只留低端的若干位，$X\le p\le12X$ 为整数。由于 $ba_k=bL\ge16X$，总容量足够。取所有段的和为时刻表。段间间距使时刻互异，共 $q=2^p$ 项，均在 $[0,1)$，最小间距至少 $2^{-B}$，$B=P Q_{[k]}$。

**引理 3。** 对任意固定 $C_1>0$，记 $M(l)$ 为任意记录、任意中心、半径 $2^{-l}$ 的闭区间能容纳的最大时刻比例，允许每个 $l$ 更换记录和中心。则
$$
 \sum_{l=0}^{\lceil C_1B\rceil}M(l)=O_{C_1}(1).                  \tag{6}
$$

**证明。** $l<P$ 时固定其余各段，首段均匀给 $M(l)\le2^{1-l}+2^{-b}$。对 $P Q_{[j-1]}\le l<P Q_{[j]}$，固定第 $j$ 层及以后的所有位。前面有 $p_j=\min\{p,b(1+\sum_{i<j}a_i)\}$ 位，给出 $2^{p_j}$ 个不同的平移网格点，步长至少 $2^{-P Q_{[j-1]}}$。区间至多取三个，故 $M(l)\le3\cdot 2^{-p_j}$。当 $p_j<p$ 时，(3) 给 $\log Q_{[j]}\le p_j/25$。这些层总和不超过 $3kP\,2^{-24b/25}$。其余层和末尾 $l\ge B$ 一起付 $O_{C_1}(B2^{-p})=o(1)$，因为 $\log B=o(X)$。$\square$

**引理 4。** 将八槽的整条记录指数同时乘 $P$。对一个缩放后速度指数 $e$ 和段 $U$，保留从 $e-b-PU$ 起的 $2b$ 个整数位置。再允许 $e=Pt-r$，$0\le r\le32\lceil S^{1/16}\rceil$。所有记录的全部保留位置合起来至多 $O(bK)$，绝对值 $O(B)$。每一条记录的一种速度下的各段预留互不重叠。

**证明。** 固定一个非 $z,t$ 槽。未移时有至多 $K$ 个起点。对截止到第 $j$ 层的平移，较低层各有至多 $N_i s_i$ 个值，较高层也各有至多 $N_i s_i$ 个值，第 $j$ 层至多 $m_j s_j$ 个值。因此总数至多
$$
 K\left(1+\sum_j m_j/N_j\right)=O(K).
$$
同理 $t$ 有 $O(L)$ 个起点。因 $S\le K^4$ 且 $L^2\le K$，全部修正后的起点数仍为 $O(K)$。对 $z$ 直接按每层的并集相乘，代价至多 $K\prod_i(1+1/N_i)=O(K)$。这里不能给每一层另乘一个常数。最后用 $P=4b$ 和 $U$ 的互异性。$\square$

## 5　几何转移和实数门槛

让 $\lfloor X/2\rfloor\le n\le\lceil2X\rceil$ 遍历整数。置 $h=2^n$，$D=h^4S$，$p=4n+\lceil\log S\rceil$，$q=2^p$。由 (4) 有 $X\le p\le12X$，$D\le q<2D$。把普通坐标的共同位置表补到恰有 $W=\lceil C_2 bK\rceil$ 位，所有 $n$ 用同一个 $S$ 和 $W$。取 $C_3 h$ 个普通坐标和 $S$ 个记录时钟，$C_2,C_3$ 为足够大的固定整数。每个时钟取本记录的 $q$ 个时刻。

1. [686 §3](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#cover) 的逐段偏移给每个活动普通坐标至少 $(1-2^{-b})^{\lceil p/b\rceil}$ 的覆盖比例。即使最后一段较短，仍保留 $2b$ 位，故比例不减。该下界趋于一。每向最多 90 个活动普通坐标。时钟复原时刻，段内减法复原偏移，故同向各列在不同直线上，合计覆盖正比例的标号。
2. 在 [687 §1–3](687_a_small_slope_correction_shared_by_all_coarse_indices.md#main) 用 $S$ 条记录、$w=\lceil S^{1/16}\rceil$、$H=2^{C_4 B}$，沿实际 $F$ 排名。缩放后 $J\le0$、两码为不同整数、绝对值 $O(B)$，且 $w=o(B)$。因此固定足够大的 $C_4$ 即使初始斜率误差小于 $H^{-2}$，固定 $J$ 下的修正至少为 $H^{-1}2^{-32w}$，严格余量可由小扰动保持。引理 4 支付修正交叉项的普通速度，余下两项仍放在时钟系数。
3. 由 [681 §2–3](681_marking_unequally_spaced_rows_by_two_slope_references.md#proof)，刺点同时落在三列以上时，各原线有公共源点，按归一化残差的平方根作标记。按 [688 §2–3](688_recursive_improvement_for_planar_weak_nets_and_piercing.md#charge)，两轮粗筛的被弃残差至多 $2^{O(B)}/H$，可取 $C_4$ 使其小于 $2^{-2B}/4$，每列至多一项。余下至多四组。截距、斜率占优时，分别使用 $F$、$I$ 的互异差。相消时至多五个 $J$，十六位前缀树中每层只递归两个子组。所用差均为 $O(B)$，式 (6) 给每刺点总共 $O(q)$ 个标记，覆盖了输入外任意实点。
4. 设标号总数为 $M(n)$。每列取所有半列凸包作测试。标记并必须超过该列一半，列数 $\Omega(M(n)D/q)$，于是自由刺点成本为 $\Omega(M(n))$。每个标号赋权 $2/q$，总量 $R_n=2M(n)/q$。这给出
$$
 \log R_n=1+C_3 2^n W+(4n+\lceil\log S\rceil)(S-1).
$$
此式递增，相邻比不超过二。由 (4)，在扫描起点它小于 $\log R=2^X$，在终点则大于 $\log R$。取 $R_n\le R<R_{n+1}$ 即有 $\log R\asymp h bK$。取 $\lfloor R/R_n\rfloor$ 个在互不相交凸盒内的平移副本，各测试仍含至少总点数的 $1/R$，代价相加为 $\Omega(Rq)$，分数总价至多 $R$。最后
$$
 q\gtrsim(\log R)^4\frac{S}{b^4K^4}
 \gtrsim\frac{(\log R)^4}{2^k b^4 L^2}
 \gtrsim\frac{(\log R)^4\log T}{X^2 T^3}.
$$
这就证明 (1)。$\square$

与手册第 2 问的距离仍在主幂。当前损失中的 $2^k$ 来自每层恰有一个二，$b^2$ 来自独立时刻段的覆盖和位置成本。这两项均为本构造的费用，不提供任意平面输入的上界。

<a id="english"></a>

## Proof in brief

With $X=\log_2\log_2 R$ and $T=\log_2 X$, the planar weak net lower bound is (1). In each layer, a ternary digit equal to two locates the unique marked position in both readings. The odd first private radix permits decoding in the second reading despite a possible carry. Subtracting the translation erases the location from the six ordinary slots. For the remaining subset slot the translated and untranslated values together cost at most $1+1/N_i$ times the original budget. These factors have bounded product.

Use only translations on a prefix of layers. Restrict the number of choices at its last layer as in §2. This makes the cost of the ordinary slots summable over the possible prefixes. Earlier digits remain separated when the later digits are fixed, giving the interval concentration bound of Lemma 3. The geometric transfer in §5 therefore applies to the resulting common positions, including the correction of the last velocity. The number of records per column is at least a constant times $(\log R)^4/(2^k b^4 L^2)$. The estimates of §2 give (1). Disjoint translated copies handle every intermediate real threshold. All piercing points may lie outside the input set.
