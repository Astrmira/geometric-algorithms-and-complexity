# 1515　按两列计平移数，四列表的分母指数至少为 $3/2$

2026-12-25 UTC · 手册第 2 问 · [单列条件熵](1514_a_four_thirds_bound_for_translated_position_tables.md#many) · [指数定义](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#main) · [English proof](#english)

<a id="main"></a>
## 1　原始计数

记录 $s$ 指定交换群里的 $a,b,c,z$，且 $F=b+c+z-a$ 区分记录。给它一个非空有限平移集合 $V_s$，大小为 $m_s$。记
$$
              D=a-v,\quad P=b-v,\quad Q=c-v,\quad U=z-v.
$$
对于任一表达式 $x$，$K_x$ 是它在全部允许的 $(s,v)$ 上的值数。令
$$
             m(b,c)=\left|\bigcup_{s\text{ 的两列为 }b,c} V_s\right|.
$$

**定理 1。** 有
$$
  \left(\sum_s m_s^{3/2}\right)^2
            \le K_D^2\, K_b K_c K_z K_P K_Q K_U .                    \tag{1}
$$
下文的式 (2) 同时控制各 $(b,c)$ 类的平移并集。

对 $x$ 记 $N(x)$ 为全部 $b$ 值与全部 $Q$ 值的笛卡尔积内满足 $b+Q=x$ 的对数。对一项 $(s,v)$ 取 $x=P+c=b+Q$。固定此 $x$ 时，$z,D$ 决定 $F=x+z-D$，进而决定 $s,v$。所以
$$
             \sum_{s,v} N(P+c)\le K_z K_D K_b K_Q .
$$
固定 $b,c$ 时，$U,D$ 决定 $F=b+c+U-D$，所以 $\sum_{s:\,(b,c)}m_s\le K_U K_D$。固定 $P,c$ 时，只有 $N(P+c)$ 种可能的 $b$，且每种给出唯一 $v=b-P$。于是
$$
             \sum_{s,v}\frac{m_s}{N(P+c)}
                       \le K_P K_c K_U K_D .
$$
两式用柯西不等式相乘即得 (1)。

若在一个固定的 $(b,c)$ 上，令 $d_v$ 为允许平移 $v$ 的记录数，$d=\sum_v d_v$，则在上述第二个和式中还可将 $m_s$ 换成 $d/d_v$。每个固定 $(b,c,v)$ 的分子之和正好为 $d\le K_UK_D$。因而
$$
           \left(\sum_{(b,c)}\sqrt d\sum_{v:d_v>0}\sqrt{d_v}\right)^2
                    \le K_D^2 K_b K_c K_z K_P K_Q K_U .             \tag{2}
$$
给定 $(b,c)$，有 $\sum_s m_s^{3/2}=\sum_v\sum_{s:v\in V_s}\sqrt{m_s}\le\sum_v\sqrt{d_v d}$，故 (2) 蕴涵 (1)。在平移集合互不相交时 (2) 给出的左边为 $\big(\sum_{(b,c)}m(b,c)^{3/2}\big)^2$。即使有重合，$d\ge m(b,c)$ 且 $\sum_{v:d_v>0}\sqrt{d_v}\ge m(b,c)$，这个推论仍成立。

<a id="entropy"></a>
## 2　为什么按两列计会更强

对任意有限支撑联合律，用 $V$ 表示平移。由
$$
              F+D=P+c+z=b+Q+z=b+c+U
$$
以及熵的次可加性，
$$
\begin{aligned}
 H(V\mid b,c)
 &= H(P,c)+H(b\mid P,c)-H(b,c)\\
 &\le H(P)+H(c)+H(b,Q)-H(P+c)-H(b,c)\\
 &\le H(b)+H(c)+H(z)+H(P)+H(Q)+H(U)-2H(F\mid D).
\end{aligned}                                                       \tag{3}
$$
其中 $H(b\mid P,c)\le H(b\mid P+c)=H(b,Q)-H(P+c)$。与 [单列证明](1514_a_four_thirds_bound_for_translated_position_tables.md#main) 相比，直接保留 $c$ 作为条件即可省掉一次条件互信息估计。式 (3) 也适用于 $F$ 有重值的概率表。

更一般地，用 1514 定理 2 的 $d\ge3$ 个正号列及记号 $B_i,P_i,D,e_j$，有
$$
 \frac1{d-1}\sum_{j\ne i} H(V\mid B_i,B_j)
 \le H(P_i)-H(B_i)+\frac1{d-2}\sum_{j\ne i} e_j .                    \tag{4}
$$
确实，固定 $j\ne i$，式 (3) 的前两步给出
$$
       H(V\mid B_i,B_j)\le H(P_i)-H(B_i)+e_j+I(B_i;B_j).
$$
对任意 $r\ne i$，$\sum_{j\ne i,r} I(B_i;B_j)\le e_r$。这是因为各互信息之和至多是除 $B_r$ 外各原列的边缘熵和扣去联合熵，用 $P_r$ 补足 $F+D$ 即可。对 $r$ 求和时每项出现 $d-2$ 次，得到 (4)。

在 $F$ 区分记录且各 $B_i,P_i,D$ 的值数至多 $K$ 时，用正比于 $m_s^\rho$ 的概率抽记录，再抽均匀平移，其中 $\rho=2-1/(d-1)$。令 $k=\log_2 K$ 及 $e=dk-H(F\mid D)$。每个 $j\ne i$ 都满足 $e_j\le e-(k-H(B_i))$。因此 (4) 右边至多 $(d-1)e/(d-2)$。左边至少是 $H(V\mid s)=\mathbb E\log_2 m_s$。由 $H(F\mid D)=H(s)+\mathbb E\log_2m_s-H(D)$，得到
$$
                       \sum_s m_s^{\,2-1/(d-1)}\le K^{d+1}.          \tag{5}
$$

<a id="scope"></a>
## 3　对第二问的限制

$d=3$ 时，若每条记录有至少 $M$ 个可选平移，则 $SM^{3/2}\le K^4$，所以
$$
                     3/2\le\gamma<1.967249065.
$$
由 [行长条件](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#main)，当 $q\lesssim h^4 S$、$\log R\gtrsim hW$、$K\lesssim W$ 和 $M\ge\log_2 q$ 时，
$$
           q=O\left(\frac{(\log R)^4}{(\log\log R)^{3/2}}\right).
$$
这说明若想把当前的分母幂降到 $3/2$ 以下，只调整这四列的平移表不能做到。该结论不限制其他几何构造。一般弱网上下界的主幂仍未相同。

<a id="english"></a>
# A product bound for translation counts in four-column tables

**Abstract.** For records identified by one signed sum, we bound the sum of the three-halves powers of the allowed translation counts by a product of seven image sizes. The elementary proof uses the multiplicities of a two-term sum. With $d$ positive columns the exponent becomes $2-1/(d-1)$.

## 1. A counting argument

Each record $s$ specifies elements $a,b,c,z$ of an abelian group. Suppose that $F=b+c+z-a$ distinguishes the records. Assign to each a nonempty finite set $V_s$ of translations, with size $m_s$. Write
$$
              D=a-v,\quad P=b-v,\quad Q=c-v,\quad U=z-v.
$$
For any expression $x$, write $K_x$ for the number of its values over all allowed pairs $(s,v)$.

**Theorem 1.** We have
$$
             \left(\sum_s m_s^{3/2}\right)^2
                  \le K_D^2\, K_b K_c K_z K_P K_Q K_U .              \tag{1}
$$

Let $N(x)$ count representations $b+Q=x$ in the Cartesian product of the two image sets. At a pair $(s,v)$ put $x=P+c=b+Q$. For fixed $x$ the values $z,D$ determine $F=x+z-D$ and thus both $s$ and $v$. Hence
$$
             \sum_{s,v} N(P+c)\le K_z K_D K_b K_Q .
$$
For fixed $b,c$ the values $U,D$ determine $F=b+c+U-D$, so the sum of $m_s$ over the records with these two values is at most $K_U K_D$. For fixed $P,c$ there are at most $N(P+c)$ possible values of $b$, each giving a single $v=b-P$. Therefore
$$
             \sum_{s,v}\frac{m_s}{N(P+c)}
                       \le K_P K_c K_U K_D .
$$
Cauchy–Schwarz proves (1).

In a fixed class $(b,c)$ let $d_v$ count the records allowing translation $v$ and $d=\sum_v d_v$. Replace $m_s$ in the second sum by $d/d_v$. The numerator now sums to $d\le K_U K_D$ for fixed $b,c,v$. This proves
$$
         \left(\sum_{(b,c)}\sqrt d\sum_{v:d_v>0}\sqrt{d_v}\right)^2
                     \le K_D^2 K_b K_c K_z K_P K_Q K_U .             \tag{2}
$$
Within each class $\sum_s m_s^{3/2}=\sum_v\sum_{s:v\in V_s}\sqrt{m_s}\le\sum_v\sqrt{d_v d}$. Thus (2) implies (1). It also bounds the square of the sum over classes of the three-halves powers of the sizes of their translation unions, since each such size is at most both $d$ and $\sum_v\sqrt{d_v}$.

## 2. Conditioning on two columns

For any finitely supported joint law let $V$ denote the translation. From $F+D=P+c+z=b+Q+z=b+c+U$,
$$
\begin{aligned}
 H(V\mid b,c)
 &= H(P,c)+H(b\mid P,c)-H(b,c)\\
 &\le H(P)+H(c)+H(b,Q)-H(P+c)-H(b,c)\\
 &\le H(b)+H(c)+H(z)+H(P)+H(Q)+H(U)-2H(F\mid D).
\end{aligned}                                                       \tag{3}
$$
Here $H(b\mid P,c)\le H(b\mid P+c)=H(b,Q)-H(P+c)$. Compared with the single-column argument of Note 1514, keeping $c$ as a condition saves a conditional mutual information term. Formula (3) also holds with repeated code values.

For $d\ge3$ positive columns use the notation $B_i,P_i,D,e_j$ of Note 1514, Theorem 2. We claim
$$
 \frac1{d-1}\sum_{j\ne i} H(V\mid B_i,B_j)
 \le H(P_i)-H(B_i)+\frac1{d-2}\sum_{j\ne i} e_j .                    \tag{4}
$$
Indeed the first two steps of (3) give
$$
       H(V\mid B_i,B_j)\le H(P_i)-H(B_i)+e_j+I(B_i;B_j).
$$
For each $r\ne i$ we have $\sum_{j\ne i,r} I(B_i;B_j)\le e_r$. This sum is at most the sum of the entropies of the original columns other than $B_r$ minus their joint entropy, by conditional subadditivity given $B_i$. Use $P_r$ to complete $F+D$. On summing over $r$, each mutual information is counted $d-2$ times, proving (4).

If $F$ identifies the records and each $B_i,P_i,D$ takes at most $K$ values, choose record $s$ with probability proportional to $m_s^\rho$ and a uniform translation in it, where $\rho=2-1/(d-1)$. Write $k=\log_2 K$, $e=dk-H(F\mid D)$. For $j\ne i$ we have $e_j\le e-(k-H(B_i))$. Hence the right side of (4) is at most $(d-1)e/(d-2)$, and the left side is at least $H(V\mid s)=\mathbb E\log_2 m_s$. Since $H(F\mid D)=H(s)+\mathbb E\log_2m_s-H(D)$ this gives
$$
                      \sum_s m_s^{\,2-1/(d-1)}\le K^{d+1}.           \tag{5}
$$

## 3. Consequence for the planar construction

For $d=3$ and at least $M$ options per record, $SM^{3/2}\le K^4$. Thus the exponent defined in Note 1510 satisfies
$$
                     3/2\le\gamma<1.967249065 .
$$
Under the assumptions $q\lesssim h^4 S$, $\log R\gtrsim hW$, $K\lesssim W$ and $M\ge\log_2 q$, this gives
$$
           q=O\left(\frac{(\log R)^4}{(\log\log R)^{3/2}}\right).
$$
Improving the denominator power below $3/2$ would therefore require a change beyond adjusting these translation tables. The conclusion does not restrict other geometric constructions or settle the leading power in the weak net problem.
