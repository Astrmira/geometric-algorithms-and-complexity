# 1505　四张位置表共同平移的熵判据

2026-12-25 UTC · 手册第 2 问 · [此前的前缀表](1235_a_single_position_clock_with_summable_windows_and_no_short_initial_table.md#main) · [单标记的限制](1214_weighted_endpoint_tables_and_the_sharp_cubic_prefix_norm.md#main) · [English proof](#english)

<a id="main"></a>
## 1　有限表

在某个自由交换群 $\mathbb Z^D$ 中取 $S$ 条记录 $(a,b,c,z,t)$，每条有 $M\ge 2$ 个不同的允许平移 $v$。两个量
$$
                 F=b+c+z-a,\qquad I=F-a+t
$$
各自须在记录上单射。对每个
$$
                   e\in\{a,2a-t,b,c,2c-t,z\}                       \tag{1}
$$
分别要求原来的 $e$ 值至多 $K$ 个，全部记录、全部允许平移的 $e-v$ 值也至多 $K$ 个。称其为参数 $(S,M,K)$ 的表。暂不限制 $t$ 的值数。后一篇的几何实现把 $b$ 放在比 $c$ 更小的尺度，只须支付 $c$ 的平方项。

令 $J,U$ 为有限支撑的整数随机变量，联合律有理。给定 $J$，三个整数 $X_1,X_2,X_3$ 由它确定，且 $X_1+X_2+X_3=J$。对数及熵以二为底。记
$$
 \begin{aligned}
 p&=H(U),& h&=H(U\mid J),& E&=\sum_i H(X_i),\\
 d&=\tfrac13\sum_i\big(H(X_i-U)-H(X_i)\big),&
 v_0&=\tfrac23p-d,& L&=h+v_0 .
 \end{aligned}                                                       \tag{2}
$$
设 $p,v_0>0$。取独立公平比特 $D_0$，要求
$$
       \sum_i H(2X_i+D_0-U)\le 3+\sum_i H(X_i-U).                   \tag{3}
$$

**定理。** 对每个
$$
                 \beta>\frac{E-H(J)+2p}{L}                          \tag{4}
$$
存在一张有限表使 $S M^\beta>K^4$。只须构造一张这样的表，以后对它取直积。从 $U$ 的条件分布中获得的平移数要按 $H(U\mid J)$ 计，使用这些平移的代价则按各个边缘分布计。

## 2　先分别计算每一列的开销

所有乘积都是向量拼接，记录、平移均独立取直积，故两种单射及各列值数的乘法上界均保留。给四列 $a,b,c,z$ 分别计原位和移后值数的二进对数，$a,c$ 两列各自还须覆盖 (1) 中对应的第二个表达式，取上界的较大者。先让各列有不同预算。

取 $n$ 为共同分母的倍数。对 $(J,D_0)$ 的准确频数取长度 $n$ 的所有词，给每词配上和它一起实现 $(J,D_0,U)$ 准确联合频数的全部 $U$ 词。平移词数与底词的排列无关。一个有限字母分布 $P$ 的准确频数词有 $n!/\prod_s(nP_s)!$ 个，取对数得 $nH(P)+O(\log n)$。对条件分布分组用同一公式即可。任一逐位函数的像词也有固定频数，所以此估计直接给出每一列的上界。

用三段各长 $n$ 的独立词，轮换 $(X_1,X_2,X_3)$ 的次序，每个量在每一列恰出现一次。记 $N=3n$。在每段的每一位取
$$
 a=t=0,\qquad (b,c,z)=(2X_i,\,2X_j+D_0,\,2X_k),\qquad v=2U .
$$
有 $F=I=2J+D_0$，它决定底词。记录数、每记录平移数的对数分别为 $N(H(J)+1)$、$Nh$，误差 $O(\log N)$。以下各列费用均除以 $N$，略去 $o(1)$。置 $e_0=E/3$。

| 列 | 原位 | 移后 |
|---|---:|---:|
| $a$ | $0$ | $p$ |
| $b,z$ 各自 | $e_0$ | $e_0+d$ |
| $c$ | $e_0+1$ | $e_0+1+d$ |

其中 $c-v$ 保留奇偶位，$2c-t-v=2(2X_j+D_0-U)$，后三段的平均费用由 (3) 控制。故原位四列费用之和扣去记录数对数的余量为 $E-H(J)$。

## 3　在三列中轮流保留整个词

令 $m=\lceil 2^{Np/3}\rceil$。取三个独立块，每块把 $b,c,z$ 中的一列指定为特殊列。令 $\mathbf e_r$ 为第 $r$ 个标准基向量，$x=2\mathbf e_r$。选
$$
       1\le r\le m,\qquad w\in\{0,1,2,3\}^m,\qquad w_r\ge2 .
$$
特殊列取 $w$，其余三列及 $t$ 取 $x$，只给一个平移 $v=x$。两码均为 $x+w$，唯一不小于四的坐标确定 $r$，再还原 $w$。特殊列原位和移后至多各有 $4^m$ 个值。若特殊列为 $c$，还要计
$$
         2c-t=2(w-\mathbf e_r),\qquad 2c-t-v=2(w-2\mathbf e_r).
$$
两者也各至多 $4^m$ 个值。普通列原位至多 $m$ 种，移后只有零。每块记录数恰为 $m4^m/2$，故按上述预算的原位余量为 $2\log m+1$。三块合计使 $a$ 列的移后费用相对原位下降 $p$，使 $b,c,z$ 各下降 $2p/3$，总余量增加 $2p$。这里仍按 $N$ 归一。特别地，$4^m$ 虽极大，它的对数在相减时逐项消去。

## 4　使两端费用一致

取 $P=\lceil 2^{Nv_0}\rceil$。在新坐标取 $a=-\alpha$，其余全零，$0\le\alpha<P$，每记录配全部 $0\le v<P$。两码为 $\alpha,2\alpha$。$a$ 列原位各式至多 $P$ 种，移后各至多 $3P$ 种，另外三列移后各付 $P$。该块的归一化余量为零，增加平移数对数 $v_0$。合计后四列的移后与原位之差分别为
$$
                p-p=0,\qquad d-2p/3+v_0=0 \quad\text{（三次）}.
$$

对每列取两端预算中较大者向上取整为整数位数 $k_i$，令 $k_*=\max_i k_i$。在四个互不相同的新坐标上各给一列添独立的 $k_*-k_i$ 位整数，$t$ 及平移在这些坐标上全为零。两码中各数的系数均非零，故都能唯一恢复。两端预算升到 $K=2^{k_*}$，增加的总位数与记录数对数的增量完全相同。于是
$$
       4\log K-\log S=N(E-H(J)+2p)+o(N),\qquad
       \log M=NL+o(N).
$$
由 (4) 取充分大的一个有限 $N$ 即证。这里的 $N$ 取定后不会随弱网参数变化。

<a id="english"></a>
# An entropy criterion for translating four position tables

## 1. A finite inequality

A table has $S$ records $(a,b,c,z,t)$ in a free abelian group of finite rank, each with $M\ge2$ distinct allowable translations $v$. Both
$$
                F=b+c+z-a,\qquad I=F-a+t
$$
must be injective on the records. For each expression
$$
                    a,\quad 2a-t,\quad b,\quad c,\quad 2c-t,\quad z           \tag{1}
$$
at most $K$ values occur before translation, and at most $K$ after subtracting $v$ over all records and their translations. At this stage we put no separate bound on $t$. The geometric application places the velocity corresponding to $b$ at the smaller of two scales and needs just one of their squares.

Let $(J,U)$ be integer valued with a finite rational law. Write $J=X_1+X_2+X_3$ with each $X_i$ determined by $J$. In bits put
$$
 \begin{aligned}
 p&=H(U),& h&=H(U\mid J),& E&=\sum_i H(X_i),\\
 d&=\tfrac13\sum_i\big(H(X_i-U)-H(X_i)\big),&
 v_0&=\tfrac23p-d,& L&=h+v_0 .
 \end{aligned}                                                        \tag{2}
$$
Suppose $p,v_0>0$. For an independent fair bit $D_0$ suppose
$$
       \sum_i H(2X_i+D_0-U)\le 3+\sum_i H(X_i-U).                    \tag{3}
$$

**Theorem.** For every $\beta>(E-H(J)+2p)/L$, some finite table satisfies $S M^\beta>K^4$.

## 2. Conditional choices and marginal costs

We concatenate vectors in disjoint coordinates. Records and translations are multiplied independently. This preserves both injections and multiplies the cardinality bounds. For now we maintain separate budgets for the four columns $a,b,c,z$ before and after translation. For $a,c$ each budget must cover its second expression in (1) as well. We take the larger bound on the two cardinalities.

Take $n$ divisible by the denominators of the joint law of $(J,D_0,U)$. Use all words of length $n$ with the prescribed counts of $(J,D_0)$, giving each word all $U$ words with the required joint counts. The latter number is independent of the ordering of the first word. A type with frequencies $P_s$ has $n!/\prod_s(nP_s)!$ words, with logarithm $nH(P)+O(\log n)$. Applying this within classes gives the conditional formula. Every image under a letterwise map also has a fixed type, which bounds its number of values.

Use three independent stretches of length $n$, cyclically permuting the three summands. Put $N=3n$. At each letter set
$$
 a=t=0,\qquad (b,c,z)=(2X_i,\,2X_j+D_0,\,2X_k),\qquad v=2U .
$$
Both outputs equal $2J+D_0$, determining the original word. The logarithms of the record count and the number of translations per record are $N(H(J)+1)$ and $Nh$, respectively, up to $O(\log N)$. In the next display all logarithmic budgets are divided by $N$, up to $o(1)$, and $e_0=E/3$.
$$
\begin{array}{c|cc}
  &\text{original}&\text{translated}\\ \hline
 a&0&p\\
 b,z\ \text{each}&e_0&e_0+d\\
 c&e_0+1&e_0+1+d
\end{array}
$$
Parity recovers $D_0$ in $c-v$. The translated second expression is $2(2X_j+D_0-U)$, whose average cost is covered by (3). The sum of original budgets minus the log record count, in the same units, is $E-H(J)$.

## 3. Three auxiliary words

Put $m=\lceil 2^{Np/3}\rceil$. Use three independent blocks, one for each choice of a distinguished column among $b,c,z$. With $x=2\mathbf e_r$ in the standard basis, choose
$$
        1\le r\le m,\qquad w\in\{0,1,2,3\}^m,\qquad w_r\ge2 .
$$
The distinguished column takes $w$, the remaining columns and $t$ take $x$, and the only translation is $v=x$. Both codes are $w+x$. The unique coordinate at least four determines $r$, and then $w$ is recovered. The distinguished column needs at most $4^m$ values at either end. When it is $c$, we also have
$$
         2c-t=2(w-\mathbf e_r),\qquad 2c-t-v=2(w-2\mathbf e_r),
$$
again with at most $4^m$ possibilities each. Every other column needs $m$ values before translation and one after.

There are exactly $m4^m/2$ records per block. Thus the excess of the original log budgets over the log count is $2\log m+1$ per block, before normalization. All three blocks together reduce the translated cost relative to the original by $p$ in column $a$ and by $2p/3$ in each of the other columns. They add $2p$ to the normalized excess. The large terms $2m$ cancel exactly.

## 4. Equalizing the budgets

Put $P=\lceil 2^{Nv_0}\rceil$. In a new coordinate let $a=-\alpha$, $0\le\alpha<P$, with the other entries zero. Use all translations $0\le v<P$. The codes are $\alpha,2\alpha$. Each expression for $a$ needs at most $P$ values before translation and $3P$ afterwards. The other columns acquire at most $P$ values each after translation. This block has zero original excess and adds $v_0$ to the normalized log translation count. The resulting translated costs minus the original ones are
$$
            p-p=0,\qquad d-2p/3+v_0=0\quad\text{(three times)},
$$
up to $o(1)$.

Round the larger log budget at the two ends of each column up to $k_i$ bits, and let $k_*=\max_i k_i$. Give each column an independent integer of $k_*-k_i$ bits in its own new coordinate, using zero there for $t$ and all translations. Both outputs recover all four integers since their coefficients are nonzero. Setting $K=2^{k_*}$ adds exactly as many bits to the log count as to the total budgets. We have obtained
$$
    4\log K-\log S=N(E-H(J)+2p)+o(N),\qquad
    \log M=NL+o(N).
$$
Taking one sufficiently large finite $N$ proves the theorem. This choice can be fixed independently of the eventual weak-net parameter.
