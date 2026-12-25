# 1516　同一记录抽两次平移，得到 $13/8$ 次矩界

2026-12-25 UTC · 手册第 2 问 · [七张像集的乘积界](1515_a_product_bound_for_the_three_halves_obstruction.md#main) · [四列表指数](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#entropy) · [证书核验](../experiments/handbook_20261223/translation_moments_and_entropy_certificate.py) · [English proof](#english)

<a id="main"></a>
## 1　八张像集的乘积

在任意交换群中，每条记录 $s$ 给出 $A,B,C,Z$，且 $F=B+C+Z-A$ 区分记录。它有 $m_s\ge1$ 个不同的平移 $V$。令
$$
              P=B-V,\quad Q=C-V,\quad R=Z-V,\quad D=V-A .
$$
用 $K_L$ 表示表达式 $L$ 在所有记录及允许平移上的值数。这里 $R$ 暂作列名。

**定理 1。** 有
$$
 \boxed{\displaystyle
 \left(\sum_s m_s^{13/8}\right)^{24}
       \le K_A^6 K_D^{18}(K_BK_CK_Z)^{11}(K_PK_QK_R)^{13}.}           \tag{1}
$$
若八个值数都至多是 $K$，则 $\sum_s m_s^{13/8}\le K^4$。与 1515 相比，这里把原来的负号列 $A$ 也计入。仍然不需要第二个码或两个平方项。

记 $X=(B,C,Z,A)$。下式对任意有限支撑联合律成立，允许 $F$ 重值。记 $h=H(V\mid X)$，各熵用二进单位。
$$
\begin{aligned}
 24H(F)+39h\ \le\ &6H(A)+18H(D)\\
       &+11(H(B)+H(C)+H(Z))+13(H(P)+H(Q)+H(R)).
\end{aligned}                                                       \tag{2}
$$
先由 (2) 推 (1)。用正比于 $m_s^{13/8}$ 的概率抽记录，再均匀抽取其中的平移。由单射性，$H(F)=H(s)$ 且 $h=\mathbb E\log_2 m_s$。于是 (2) 左边为 $24\log_2\sum_s m_s^{13/8}$。各边缘熵不超过值数的对数。

<a id="certificate"></a>
## 2　条件独立与证书

给定 $X$，从 $V$ 的条件律独立抽取第二份 $W$。对线性表达式列表 $L$，以 $[L]$ 表示联合熵的平均。平均遍历 $B,C,Z$ 三个符号的六种排列，以及 $V,W$ 的两种排列。先对表达式作代换，再在原来的联合律下算熵。没有假设 $B,C,Z$ 的分布对称。

使用下表的单字符名，拼接表示同时观察。$T=B+C+Z-V$，$s=B+C+Z-W$，这里的小写 $s$ 只在证书中表示线性式。
$$
\begin{array}{c|lll}
 (P,Q,R)&B-V&C-V&Z-V\\
 (p,q,r)&B-W&C-W&Z-W\\
 (a,e,g)&B+C-V&B+Z-V&C+Z-V\\
 (x,f,h)&B+C-W&B+Z-W&C+Z-W\\
 (b,i,j)&B-A&C-A&Z-A\\
 (c,l,n)&B+V-A&C+V-A&Z+V-A\\
 (k,m,o)&B+W-A&C+W-A&Z+W-A
\end{array}
$$
另有 $D=V-A$、$d=A-W$。表中单字符 $h$ 只表示 $C+Z-W$。

每组三项依次是正整数、条件列表、一个或两个符号。$0$ 表示空条件。一组 $t\,L\,u$ 贡献 $t([Lu]-[L])$，一组 $t\,L\,uv$ 贡献
$$
                     t([Lu]+[Lv]-[L]-[Luv]).
$$
分别是非负的条件熵和条件互信息的平均。每行有四组。

```
4 0 ZA      2 B fi      2 c Db      4 Fb A
18 0 Zq     2 V Dh      6 BC Zx     2 Fb Zm
2 0 Zd      4 P Vr      4 BV cg     6 BCZ jh
4 0 Zx      4 T aR      2 BQ pj     2 BCF io
2 0 Zi      2 T Rj      8 BF i      10 BCF im
2 0 Wj      8 F Z       2 BF ik     2 BAT kn
4 0 rd      2 F Zd      2 VA nx     4 BAF jk
4 0 Rq      4 F dj      1 Vx qp     1 VaW qo
6 0 sd      2 F kj      1 Vx Wn     1 Vbh rq
2 0 hk      6 a QP      6 PT eb     2 BCVF lo
6 B Zx      4 b Ad      2 Tb g      2 BATl nk
```

**合并规则。** 展开得到 168 个带系数的熵项。若两个列表的整数行生成同一个子群，观察任一个都能恢复另一个。故可按下述操作合并，完全不用估算熵值。

1. 以 $(B,C,Z,V,A,W)$ 为列序写整数系数矩阵。遍历上述十二个换名，对每个矩阵取行 Hermite 标准形，删零行，以字典序最小的结果为键。
2. 按键相加系数，空列表的熵取零。可先用欧几里得算法从左向右取正主元，每步消去下方各项，把上方各项化到 $[0,\text{主元})$。

记 $Y=(B,C+W,Z+W,A,3W)$。以下为合并后的全部非零项，其中 $X$ 展开为 $BCZA$，$Y$ 依照刚给出的定义展开。
$$
\begin{array}{c|rrrrrr}
 L&B&P&D&A&F&X\\ \hline
 \text{系数}&22&26&12&4&-16&22\\[2pt]
 L&XV&XVW&Y&YV\\ \hline
 \text{系数}&-20&-2&2&-2
\end{array}                                                         \tag{3}
$$
例如 $[Vg]=[V,C+Z]$，因 $g=C+Z-V$。用整数行可直接在有挠群中解释 (3)。若只在有理向量中工作，用有理行最简形即可，此时 $[Y]=[XW]$ 且 $[YV]=[XVW]$。

由 $Y$ 是 $(X,W)$ 的函数，
$$
       [YV]-[Y]\ge [XVW]-[XW]=h,\qquad
       [XV]=[X]+h,\qquad [XVW]=[X]+2h .
$$
因此 (3) 的和非负且至多
$$
              22[B]+26[P]+12[D]+4[A]-16[F]-26h .
$$
乘以 $3/2$ 给出 (2)。这里条件独立至关重要。若令 $W=V$，便不能把 $[XVW]-[X]$ 写作 $2h$。

<a id="scope"></a>
## 3　对平面下界方法的含义

回到 [平面下界](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#english)，重新以 $R$ 表示阈值的倒数。对 [四列表的指数](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#main) 有
$$
              1.625=\frac{13}{8}\le\gamma<1.967249065 .
$$
依 1510 的行长条件，$q(\log q)^{13/8}\lesssim(\log R)^4$。本结论给出该方法的限制，未给出达到 $13/8$ 的表。一般平面凸集弱网的主幂仍然开放。

<a id="english"></a>
# Two conditional translations give a thirteen-eighths moment bound

**Abstract.** If one signed sum identifies the records in a four-column table, eight image sizes at most $K$ force the sum of the thirteen-eighths powers of the translation counts to be at most $K^4$. We give a weighted product bound for unequal image sizes. Its proof uses two conditionally independent translations and an integer certificate for an entropy inequality.

## 1. A product of eight image sizes

In any abelian group let each record $s$ specify $A,B,C,Z$, with $F=B+C+Z-A$ distinguishing the records. Give it $m_s\ge1$ distinct translations $V$. Write
$$
            P=B-V,\qquad Q=C-V,\qquad R=Z-V,\qquad D=V-A .
$$
Let $K_L$ count the values of expression $L$ over all records and allowed translations.

**Theorem 1.** We have
$$
 \boxed{\displaystyle
 \left(\sum_s m_s^{13/8}\right)^{24}
       \le K_A^6 K_D^{18}(K_BK_CK_Z)^{11}(K_PK_QK_R)^{13}.}           \tag{1}
$$
Compared with Note 1515 this uses the original negative column $A$ as well. Neither a second code nor the doubled expressions are needed.

For $X=(B,C,Z,A)$ take any finitely supported joint law of $X,V$, allowing repeated code values. Put $h=H(V\mid X)$, with entropies in bits. We prove
$$
\begin{aligned}
 24H(F)+39h\ \le\ &6H(A)+18H(D)\\
       &+11(H(B)+H(C)+H(Z))+13(H(P)+H(Q)+H(R)).
\end{aligned}                                                       \tag{2}
$$
To obtain (1), sample records with probabilities proportional to $m_s^{13/8}$ and then their translations uniformly. By injectivity $H(F)=H(s)$ and $h=\mathbb E\log_2 m_s$. The left side of (2) becomes $24\log_2\sum_s m_s^{13/8}$. Each marginal entropy is at most the logarithm of its image size.

## 2. Conditional independence and the certificate

Given $X$, draw a second copy $W$ independently from the conditional law of $V$. For a list $L$ of linear expressions write $[L]$ for the average joint entropy over the six permutations of the symbols $B,C,Z$ and the two permutations of $V,W$. Substitute in the expressions before taking entropy under the original law. The law of $B,C,Z$ need not be symmetric.

Use single characters for the expressions below. Concatenation means observing all the indicated variables. Put $T=B+C+Z-V$ and $s=B+C+Z-W$. In this certificate the character $s$ is a linear form.
$$
\begin{array}{c|lll}
 (P,Q,R)&B-V&C-V&Z-V\\
 (p,q,r)&B-W&C-W&Z-W\\
 (a,e,g)&B+C-V&B+Z-V&C+Z-V\\
 (x,f,h)&B+C-W&B+Z-W&C+Z-W\\
 (b,i,j)&B-A&C-A&Z-A\\
 (c,l,n)&B+V-A&C+V-A&Z+V-A\\
 (k,m,o)&B+W-A&C+W-A&Z+W-A
\end{array}
$$
Also use $D=V-A$ and $d=A-W$. In the table only, the character $h$ denotes $C+Z-W$.

Each entry consists of a positive integer, a conditioning list and one or two symbols. Use $0$ for the empty list. The entry $t\,L\,u$ contributes $t([Lu]-[L])$, while $t\,L\,uv$ contributes
$$
                    t([Lu]+[Lv]-[L]-[Luv]).
$$
These are nonnegative multiples of averaged conditional entropies and conditional mutual informations. Each row has four entries.

```
4 0 ZA      2 B fi      2 c Db      4 Fb A
18 0 Zq     2 V Dh      6 BC Zx     2 Fb Zm
2 0 Zd      4 P Vr      4 BV cg     6 BCZ jh
4 0 Zx      4 T aR      2 BQ pj     2 BCF io
2 0 Zi      2 T Rj      8 BF i      10 BCF im
2 0 Wj      8 F Z       2 BF ik     2 BAT kn
4 0 rd      2 F Zd      2 VA nx     4 BAF jk
4 0 Rq      4 F dj      1 Vx qp     1 VaW qo
6 0 sd      2 F kj      1 Vx Wn     1 Vbh rq
2 0 hk      6 a QP      6 PT eb     2 BCVF lo
6 B Zx      4 b Ad      2 Tb g      2 BATl nk
```

**Collecting terms.** Expansion gives 168 signed entropy terms. Two lists with the same integer row lattice determine each other. The following instructions specify the arithmetic for collecting terms, without evaluating any entropy.

1. Form the coefficient matrix in the column order $(B,C,Z,V,A,W)$. For each of the twelve substitutions take the row Hermite normal form, omitting zero rows. Use the lexicographically least resulting matrix as the key.
2. Sum coefficients at equal keys and drop the empty list. One may use the Euclidean algorithm from left to right, taking a positive pivot, clearing below it and reducing the entries above it to the half-open interval from zero to the pivot.

With $Y=(B,C+W,Z+W,A,3W)$, the complete list of nonzero totals is
$$
\begin{array}{c|rrrrrr}
 L&B&P&D&A&F&X\\ \hline
 \text{coefficient}&22&26&12&4&-16&22\\[2pt]
 L&XV&XVW&Y&YV\\ \hline
 \text{coefficient}&-20&-2&2&-2
\end{array}                                                         \tag{3}
$$
For instance $[Vg]=[V,C+Z]$ since $g=C+Z-V$. Integer rows make (3) valid even for groups with torsion. For rational vectors one may use rational reduced row echelon form instead, with $[Y]=[XW]$ and $[YV]=[XVW]$.

Since $Y$ is determined by $X,W$,
$$
       [YV]-[Y]\ge [XVW]-[XW]=h,\qquad
       [XV]=[X]+h,\qquad [XVW]=[X]+2h .
$$
Consequently the sum in (3) is nonnegative and at most
$$
              22[B]+26[P]+12[D]+4[A]-16[F]-26h .
$$
Multiplication by $3/2$ proves (2). Conditional independence is essential to the step $[XVW]-[X]=2h$.

## 3. What this limits

Return to the planar construction of Note 1508, now using $R$ for the reciprocal threshold. For the exponent in Note 1510,
$$
                 1.625=\frac{13}{8}\le\gamma<1.967249065 .
$$
Under the row-length assumptions there we get $q(\log q)^{13/8}\lesssim(\log R)^4$. The bound restricts the method. It gives no table attaining $13/8$ and leaves the leading power for general planar weak nets open.
