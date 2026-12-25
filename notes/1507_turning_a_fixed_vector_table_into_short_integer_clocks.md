# 1507　把固定向量表转成整数时钟，跨度与记录数同阶

2026-12-25 UTC · 手册第 2 问 · [有限表定义](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) · [指数证书](1506_a_five_column_integer_witness_below_the_second_power.md#main) · [逐线选位](1234_selecting_the_first_free_digits_and_separating_their_suffixes_with_one_integer_coordinate.md#main) · [English proof](#english)

<a id="main"></a>
## 1　输出

设 $0<\beta<2$，且有一张 1505 的有限表，参数为 $(S_0,M_0,K_0)$，满足严格不等式 $S_0 M_0^\beta>K_0^4$。给充分大的实数 $X$。存在 $S$ 条整数记录 $(a,b,c,z,t)$ 和每条各自的 $m$ 个候选时刻位置
$$
                 1\le U_1<\cdots<U_m\le B
$$
及一套公用的整数位置 $\mathcal W$，大小为 $W$，满足
$$
 \begin{gathered}
  B\asymp S,\qquad \log S+\log W=O(\log X),\qquad
  m\asymp X,\qquad \frac S{W^4}\asymp X^{-\beta}.                   \tag{1}
 \end{gathered}
$$
所有记录的五项和所有普通位置的绝对值为 $O(B)$。有 $a-t\le0$，且 $F=b+c+z-a$、$I=F-a+t$ 均单射。令 $w=\lceil S^{1/16}\rceil$，每条记录的每个位置 $U_j$ 均满足
$$
 \begin{aligned}
       e-U_j\in\mathcal W\quad\text{对所有}\quad
       e\in\{a,2a-t,b,c,2c-t,z\}
            \cup\{t-d:0\le d\le32w,\ d\in\mathbb Z\}.              \tag{2}
 \end{aligned}
$$
特别注意这里只给 $b$ 留一项。

取 $J_*=100$，$\pi=2^{-J_*}$，任意整数 $X\le p\le12X$。可指定前缀满足 1234 的条件 (2)。在任意记录中取 $p$ 个位置，要求各指定长度 $j$ 的前缀至少被取 $\min(p,\pi j/2)$ 个。用这些位置组成的 $2^p$ 个四进制零一时刻中，记半径 $2^{-u}$ 的闭区间所占的最大比例为 $\mu(u)$，最大值对**全部记录、取法及中心**取。对于任意固定 $C>0$，
$$
                         \sum_{u=0}^{\lfloor CB\rfloor}\mu(u)=O_C(1). \tag{3}
$$
常数可依赖取定的有限表。

## 2　留出时钟位置，再取直积

记原表中 $t$ 和 $t-v$ 各自的不同值数上界为 $D$。给 $a,b,c,z$ 各添一枚私人整数，在四根独立的轴上取 $0,\ldots,A-1$，平移及 $t$ 在新轴上为零。新表参数为
$$
                s=S_0 A^4,\qquad M=M_0,\qquad k=K_0 A .
$$
各私人整数在两个输出中都能单独读回。即使 $2a-t,2c-t$ 也各只多 $A$ 倍。$D$ 不变，故可固定充分大的整数 $A$，使
$$
             s>M^2,\quad k<s,\quad D s^{1/16}<k,\quad sM^\beta>k^4 .
$$
取 $r=\lceil\log_M(2^{110}X)\rceil$ 次直积。现在有 $s^r$ 条记录，每条有 $M^r$ 个允许平移。所有向量的每个分量仍在固定有界整数区间内。

## 3　用同一个线性形式压缩

选固定整数 $C_0\ge1$，大到能界住两个不同 $F$、两个不同 $I$ 或同一记录中两个平移之差的每个分量的绝对值。取 $P=64 C_0 s^r$，在模 $P$ 下随机取一个线性形式，各系数独立均匀。任一所列非零差向量被映为零的概率至多 $C_0/P$。确实，固定一个非零分量 $d$ 以外的所有系数，剩下的同余式至多有 $\gcd(|d|,P)\le C_0$ 个解。这里不要求模数为素数。

每个码的每一对碰撞删去一端，另删去发生内部平移碰撞的记录。删去数的期望至多
$$
              \left(2\binom{s^r}{2}+s^r\binom{M^r}{2}\right)
                             C_0/P<s^r/2 .
$$
故存在一个选择留下 $s^r/2\le S\le s^r$ 条。用同一形式将所有输入及平移取到 $[0,P)$，再给 $a$ 减去 $P$。两码仍因模 $P$ 互异而在整数中互异，且 $a-t<0$。记各平移的普通整数代表为 $\bar v$。

## 4　短前缀和普通位置的总数

取 $B=4P$。令 $L$ 为不小于 $8\pi^{-1}\log_2 B$ 的最小二次幂。$L=O(\log X)$，最终小于 $P$。每条记录的候选位置为
$$
                    1,\ldots,L,\qquad 2L+\bar v
                    \quad\text{（全部 $M^r$ 个，按序排）}.
$$
它们各自互异，$m=L+M^r$，均在 $[1,B]$ 内。对于 (2) 的前六项，原位和移后各至多有 $k^r$ 个剩余类，整数代表只多常数倍，因为这些表达式全在长度 $O(P)$ 的区间内。前缀按原位另付 $L$ 倍，末段只多一个公用位移 $2L$。同理时钟项的费用为 $O((L+1)D^r w)$。所以所需位置的并至多
$$
                 O\big((L+1)(k^r+D^r s^{r/16})\big)
                    =O((L+1)k^r).
$$
取 $W=\lceil (S X^\beta)^{1/4}\rceil$。因 $M^r\asymp X$ 和 $s M^\beta/k^4>1$，上述开销为 $o(W)$。又 $S\gtrsim X^2$、$\beta<2$，故 $W=O(B)$，可在 $[-O(B),O(B)]$ 内补足。

## 5　对所有选法先取上确界

指定从 $2^{110}$ 至 $L$ 的各二次幂前缀，再加总长。显然 $\pi m\ge 2p$，且 $\sum_j4/(\pi j)<1/4$。对 $2j\le u<4j$ 及上述二次幂 $j<L$，固定被选的前缀以后的所有比特。剩余时刻落在步长 $4^{-j}$ 的平移格上，闭区间至多含三点。因此
$$
               \mu(u)\le 3\cdot 2^{-\min(p,\pi j/2)} .
$$
在 $u\ge2L$ 时用 $j=L$ 给出 $3B^{-4}$ 的界，因为 $\log B=O(\log X)$。小于首段的精度只有常数项，其余各段用 $\sum_j j2^{-\pi j/2}<\infty$ 即证 (3)。

<a id="english"></a>
# From a fixed vector table to short integer clocks

## 1. The integer realization

Assume $0<\beta<2$ and a fixed table of Note 1505 with parameters $(S_0,M_0,K_0)$ satisfying $S_0 M_0^\beta>K_0^4$. For sufficiently large real $X$ we construct $S$ integer records $(a,b,c,z,t)$, with $m$ candidate positions $1\le U_1<\cdots<U_m\le B$ for each, and a common set $\mathcal W$ of $W$ ordinary positions, such that
$$
 B\asymp S,\quad \log S+\log W=O(\log X),\quad
 m\asymp X,\quad S/W^4\asymp X^{-\beta}.                            \tag{1}
$$
All positions and entries are $O(B)$ in absolute value. We have $a-t\le0$ and both $F=b+c+z-a$ and $I=F-a+t$ are injective. With $w=\lceil S^{1/16}\rceil$, for every candidate of each record,
$$
 \begin{gathered}
 e-U_j\in\mathcal W\quad\text{for every}\\
 e\in\{a,2a-t,b,c,2c-t,z\}\cup\{t-d:0\le d\le32w,\ d\in\mathbb Z\}.
 \end{gathered}                                                       \tag{2}
$$
Only one expression is needed for $b$.

Take $\pi=2^{-100}$ and any integer $X\le p\le12X$. We can designate prefixes satisfying (2) of Note 1234. Select any $p$ positions with at least $\min(p,\pi j/2)$ in each designated prefix of length $j$. Use binary digits in these positions to form $2^p$ base-four times. Let $\mu(u)$ be the largest fraction in a closed interval of radius $2^{-u}$, maximizing over all records, allowed selections and centers. For fixed $C>0$ we obtain
$$
                     \sum_{u=0}^{\lfloor CB\rfloor}\mu(u)=O_C(1).    \tag{3}
$$
All constants may depend on the fixed table.

## 2. Making room for the clock

Let $D$ bound separately the cardinalities of $t$ and $t-v$ on the fixed table. Adjoin to $a,b,c,z$ one private integer each on four separate axes, ranging from $0$ to $A-1$, with $t$ and translations zero on those axes. The new parameters are
$$
                      s=S_0 A^4,\qquad M=M_0,\qquad k=K_0 A .
$$
Both outputs recover all four private integers. Even the doubled expressions require at most $A$ times as many values. The bound $D$ stays fixed. Choose a fixed integer $A$ so large that
$$
               s>M^2,\quad k<s,\quad D s^{1/16}<k,\quad sM^\beta>k^4.
$$
Take $r=\lceil\log_M(2^{110}X)\rceil$ direct factors. There are $s^r$ records with $M^r$ allowable translations each. Every component of every vector still belongs to a fixed bounded interval of integers.

## 3. One linear map for all the entries

Fix an integer $C_0\ge1$ bounding the absolute components of all differences of two $F$ values, two $I$ values, or translations within a record. Put $P=64 C_0 s^r$ and choose a linear form modulo $P$ with independent uniform coefficients. Any of the indicated nonzero differences vanishes with probability at most $C_0/P$. Indeed, conditioning on the coefficients outside a nonzero component $d$ leaves at most $\gcd(|d|,P)\le C_0$ choices. No primality is needed.

Delete one endpoint of each collision for either code and every record with a collision between its translations. The expected number deleted is at most
$$
              \left(2\binom{s^r}{2}+s^r\binom{M^r}{2}\right)
                               C_0/P<s^r/2 .
$$
Fix a realization retaining $s^r/2\le S\le s^r$ records. Use the same form to represent all entries and translations in $[0,P)$, then subtract $P$ from $a$. Both codes remain distinct modulo $P$, hence also as integers, and $a-t<0$. Write $\bar v$ for a translation representative.

## 4. The cost of a short initial interval

Set $B=4P$. Let $L$ be the least power of two at least $8\pi^{-1}\log_2 B$. We have $L=O(\log X)$ and eventually $L<P$. For each record use
$$
                 1,\ldots,L,\qquad 2L+\bar v
                 \quad\text{for all its translations, in order}.
$$
The $m=L+M^r$ positions are distinct within a record and at most $B$. For each of the first six expressions in (2), before or after translation, there are at most $k^r$ residues. Passing to integer values costs a constant factor since their range has length $O(P)$. The initial interval costs a further factor $L$ on the unshifted table. On the final part we need just the common offset $2L$. The clock expressions cost $O((L+1)D^r w)$ in total. The union of the required positions thus has size
$$
               O\big((L+1)(k^r+D^r s^{r/16})\big)=O((L+1)k^r).
$$
Take $W=\lceil(S X^\beta)^{1/4}\rceil$. Since $M^r\asymp X$ and $sM^\beta/k^4>1$, the last cost is $o(W)$. We have $S\gtrsim X^2$ and $\beta<2$, so $W=O(B)$ and we may pad to this size within an interval of length $O(B)$ about zero.

## 5. Uniform concentration

Designate all powers of two from $2^{110}$ to $L$ and the full length. Then $\pi m\ge2p$ and $\sum_j4/(\pi j)<1/4$. For $2j\le u<4j$ with a designated power of two $j<L$, fix all selected digits beyond $j$. The remaining times belong to a translate of the grid of step $4^{-j}$, so at most three can lie in the interval. This gives $\mu(u)\le 3\cdot2^{-\min(p,\pi j/2)}$. For $u\ge2L$ the same estimate at $j=L$ is at most $3B^{-4}$ since $\log B=O(\log X)$. The initial range has fixed length, and $\sum_j j2^{-\pi j/2}<\infty$ handles all intermediate ranges. This proves (3).
