# 1752　每步知道一个位置的平移表，统一指数下限为 51/28

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [四列构造](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) · [共用映射](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) · [全部拆法](1751_mixed_moments_counting_every_decomposition_in_four_translated_columns.md#main) · [证书复核](../experiments/handbook_20261223/fixed_positions_and_mixed_translation_moments.py) · [English proof](#english)

<a id="main"></a>

## 1　两组不等式

在交换群中取有限支撑的 $(X,V)$，记
$$
 X=(A,B,C,Z),\quad Y=(D,P,Q,R)=X-(V,V,V,V),\quad F=B+C+Z-A,
 \quad h=H(V\mid X),\quad d=H(X\mid F).
$$
对 $w=(u,l,l,l)$ 写 $C_{l,u}=\sum_i((1-w_i)H(X_i)+w_iH(Y_i))$。

**定理。** 若 $X,Y$ 的八项中有一项为常数，则下列两组不等式同时成立，
$$
                    H(F)+\beta h+c d\le C_{l,u}.                   \tag{1}
$$
按正号列的置换把常数放在表中指定的位置。一项移后读数固定就有 $h=0$，相应处写零。

| 已知位置 | 第一组 $(l,u)=(5/8,3/4)$ 的 $(\beta,c)$ | 第二组 $(l,u)=(9/14,5/7)$ 的 $(\beta,c)$ |
|---|---|---|
| $A$ | $(15/8,7/16)$ | $(51/28,25/56)$ |
| $Z$ | $(29/16,13/32)$ | $(51/28,23/56)$ |
| $D$ | $(0,3/4)$ | $(0,16/21)$ |
| $R$ | $(0,3/4)$ | $(0,5/7)$ |

例如 $A=0$ 时，用 [1699](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) 的记号，第一组给出 $\Phi+(7/16)d\le0$，其中 $\beta=15/8$。在整数上，$V$ 非恒定时这个不等式严格。事实上下节第一份证书若取等，任意不同正号列 $B,C$ 满足 $\operatorname{Cov}(B,C)=\operatorname{Cov}(B,V)$，又有 $\operatorname{Cov}(B,C+Z-V)=0$。于是三个正号列各与 $V$ 不相关。证书还给出 $\operatorname{Cov}(V,C+Z-V)=0$，故 $\operatorname{Var}(V)=0$。当 $V$ 恒定，取等恰需三个正号列独立且和决定三列。严格性未给出与支撑无关的正间隔。

前两行的 $c$ 在各自其余系数固定时已最大。令其余三个原位和 $V$ 独立均匀取 $1,\ldots,n$。此时 $H(F),h$ 均为 $\log n+O(1)$，$d=2\log n+O(1)$，右边为 $(3+w_i)\log n+O(1)$，其中 $i$ 是常数原列。

## 2　整数证书

平移一个原槽使指定的常数变为零，对移后常数则令该原槽等于 $V$。余下三个原槽在 $A,D$ 两案为 $B,C,Z$，在 $Z,R$ 两案为 $A,B,C$。用下表计算辅助量。$G$ 不含已删去的原槽。原位固定时 $F=G$，移后固定时 $F=T$ 或 $U$，分别对应 $D,R$。

| 案 | $G$ | $T$ | $U$ | $J$ |
|---|---|---|---|---|
| $A,D$ | $B+C+Z$ | $G-V$ | $G-2V$ | $C+Z-V$ |
| $Z,R$ | $B+C-A$ | $G-V$ | $G+V$ | $B+C-V$ |

另记 $S=C+Z$，$b=B-A,\ c'=C-A$，$x=b-V,\ y=c'-V,\ r=b+V,\ s=c'+V$。证书中单字符 `c` 代表 $c'$。

每段首行给已知位置和两个乘数 $N_1,N_2$。每个四元组 $a_1,a_2,L,ij$ 对第 $k$ 组贡献 $a_k I(i;j\mid L)$，末项只有一个字符时改用 $a_k H(i\mid L)$，短横线表示空条件。各熵都在余下正号列的全部排列上平均。

```
@ A 16 56
2 4 - BJ   16 56 - BQ   6 18 - VJ   6 18 - VT
0 4 - VU   0 6 - PJ   14 46 - PS   3 9 G BC
6 22 G BV   6 18 S CV   8 28 S CP   0 4 U PQ
8 28 J CZ   6 18 T BP   4 14 BJ CZ   0 2 PJ CZ
14 46 CZ BV   12 40 BG CV
@ Z 32 56
6 10 - AB   2 6 - AP   12 20 - BV   4 4 - BD
2 6 - By   24 40 - BQ   2 6 - VT   6 10 - Vc
8 16 - DP   12 20 - DJ   2 6 - Pc   4 4 - Ps
2 6 x AV   12 20 J BC   4 4 r BV   1 3 G BC
2 6 G BV   12 20 G BD   4 4 G BQ   2 6 T BP
6 10 b AD   2 6 b CD   24 40 C VG   28 52 CG AV
18 30 CG AD   12 20 CV AB
@ D 8 84
3 30 - BJ   6 60 - BQ   9 102 - VP   7 78 V BC
3 30 J CZ   2 20 T BC   1 10 BJ CZ   5 54 ZV BC
@ R 8 28
2 8 - AJ   1 2 - BC   3 10 - BD   4 16 - BQ
3 10 - VT   6 20 - DP   1 6 U V   1 2 U BV
2 8 J BC   3 10 D PQ   2 8 T AD   1 2 T VD
3 10 C BD   2 8 BC VD   1 2 CU BV   3 10 DT AP
```

**核验规则。** 各段每组之和等于
$$
     N_k\{C_{l,u}-(1-c)H(F)+(\beta-c)H(X)-\beta H(X,V)\}.          \tag{2}
$$
逐项展开条件熵与条件互信息，以三个余下原槽和 $V$ 为列写出列表的整数系数矩阵。对每种排列分别加入其贡献，右边也乘排列数。用整数可逆行运算将列表化为行 Hermite 标准形，去掉零行，同形系数相加，空表丢弃。两边相消即为 (2)。例如第一段第一组只用 14 项，平均后余下
$$
  6\sum_{i=1}^3 H(X_i)+10\sum_{i=1}^3 H(Y_i)
              +12H(V)-9H(F)+23H(X)-30H(X,V).
$$
[脚本](../experiments/handbook_20261223/fixed_positions_and_mixed_translation_moments.py)直接读取上表，用整数和有理数各合并一次。整数运算保证群有挠时仍可恢复读数。各项非负即证 (1)。

## 3　下一步允许由过去选择已知位置

令各个原列和平移都是长度 $n$ 的词，按坐标计算 $F$。在给定过去 $K_j=(X_{<j},V_{<j})$ 的每种正概率情形下，第 $j$ 步有一个位置为常数，位置及其值均可依赖过去。写
$$
 \Delta=\sum_j I(F_j;X_{<j}\mid F_{<j}),\qquad
 \Lambda=\sum_j I(X_j;V_{<j}\mid X_{<j}).
$$
则有
$$
     \boxed{\displaystyle H(F)+\tfrac{51}{28}h+\tfrac{23}{28}\Lambda
                   \le C_{9/14,5/7}+\Delta .}                      \tag{3}
$$
若每步可选 $A$ 或任一移后位置，系数可改为 $15/8,7/8$，右侧改用 $C_{5/8,3/4}+\Delta$。各步的 $c d$ 还可按该步条件律平均加在左边。

确实，对第二组移后固定的两行也可用 $51/28$，因为该步 $h$ 为零。逐步对给定过去的律使用 (1)。各位置右侧的和至多为对应整词的熵，因为已知过去包括该位置自己的过去。两条链式公式为
$$
 \begin{aligned}
 \sum_j H(F_j\mid K_j)
   &=H(F)-\Delta-\sum_j I(F_j;V_{<j}\mid X_{<j})
      \ge H(F)-\Delta-\Lambda,\\
 \sum_j H(V_j\mid K_j,X_j)&=H(V\mid X)+\Lambda .
 \end{aligned}
$$
后一式把 $H(X,V)$ 按各步依次展开后减去 $\sum H(X_j\mid K_j)$。相加得 (3)，第一组同理。这里允许早期平移依赖后面的原词。

特别地，若每个 $F_{<j}$ 决定 $X_{<j}$，或各步独立，则 $\Delta=0$。对这类表若主码单射，八个位置整词各不超过 $K$ 个值，有
$$
                        \sum_f m_f^{51/28}\le K^4 ,
$$
其中 $m_f$ 为该记录允许的平移词数。按 $m_f^{51/28}$ 比例抽取记录，再均匀抽取平移即可。第二种位置限制下同理得 $15/8$。对于只在最后才知道原词的表，不能由单射性删去 $\Delta$。这两条结论都没有将任意四列表的下限从 $13/8$ 提高。$\square$

<a id="english"></a>

## A position known at each step

Let $X=(A,B,C,Z)$, $Y=(D,P,Q,R)=X-(V,V,V,V)$ and $F=B+C+Z-A$ for a finitely supported law in an abelian group. Write $h=H(V\mid X)$ and $d=H(X\mid F)$. Give the shifted variables weights $(u,l,l,l)$ and the original variables the complementary weights. Their weighted entropy sum is $C_{l,u}$.

If one of the eight positions is constant, (1) holds with both sets of coefficients in the first table. Its rows correspond to the known positions $A,Z,D,R$, up to permutations of the positive columns. The entries are $(\beta,c)$ for the weights $(l,u)=(5/8,3/4)$ and $(9/14,5/7)$ respectively. For a fixed shifted position we have $h=0$. In the first two rows the coefficient $c$ is optimal for the other stated parameters. Take the other three original columns and the shift independent uniform on $[1,n]\cap\mathbb Z$. Then $H(F),h$ each equal $\log n+O(1)$, $d=2\log n+O(1)$, and the right side is $(3+w_i)\log n+O(1)$ for the fixed original index $i$.

Here are full verification instructions for the common certificate in Section 2. Subtract a constant from one original column to make the known entry zero. Thus its original value is zero or $V$. The remaining original columns are $B,C,Z$ in cases $A,D$ and $A,B,C$ in cases $Z,R$. Use the second table for $G,T,U,J$. Then $F=G$ in the original cases, $F=T$ in case $D$ and $F=U$ in case $R$. Put $S=C+Z$, $b=B-A$, $c'=C-A$, $x=b-V$, $y=c'-V$, $r=b+V$, $s=c'+V$. In the certificate `c` represents $c'$.

Each header specifies the known position and two multipliers $N_1,N_2$. In column $k$ the entry $a_1,a_2,L,ij$ contributes $a_k I(i;j\mid L)$, or $a_k H(i\mid L)$ for a single final symbol. A dash means no conditioning. Average each expression over all permutations of the remaining positive columns. The sum of each column in each block equals (2). To check this, expand the conditional quantities and write each list of readings as integer rows in the three remaining columns and $V$. Sum over permutations, multiplying the right side by the same group size. Reduce by invertible integer row operations to row Hermite form, discard zero rows and collect equal forms. Empty lists contribute zero. The integer calculation applies also to groups with torsion. The [verification script](../experiments/handbook_20261223/fixed_positions_and_mixed_translation_moments.py) checks this identity directly from the certificate, and repeats the calculation over the rationals. Nonnegativity proves (1).

In case $A$ with the first weights, equality over the integers forces $V$ constant. The first block forces $\operatorname{Cov}(B,C)=\operatorname{Cov}(B,V)$ for any distinct positive columns, as well as $\operatorname{Cov}(B,C+Z-V)=\operatorname{Cov}(V,C+Z-V)=0$. Permuting the columns gives $\operatorname{Var}(V)=0$. With $V$ constant, equality requires and suffices that the three positive columns be independent and determined by their sum.

For words of length $n$, require a known position at step $j$ conditionally on $K_j=(X_{<j},V_{<j})$. Both the position and value may depend on the past. Use the definitions of $\Delta,\Lambda$ in Section 3. Apply (1) conditionally at each step and average. Each sum on the right is at most the entropy of that full word since the past contains its own prefix. On the left the sum of output entropies is at least $H(F)-\Delta-\Lambda$ by the chain rule and data processing. The sum of conditional shift entropies equals $h+\Lambda$ by expanding $H(X,V)$ in interleaved order. This proves (3), even when earlier shifts depend on future original columns. We may retain the average local $cd$ terms. If the known position is always $A$ or a shifted position, use the first weights with $15/8$ in place of $51/28$ and $7/8$ in place of $23/28$.

If each output prefix recovers the original prefix, or the steps are independent, then $\Delta=0$. With an injective output and at most $K$ values per position, choose each record with probability proportional to $m_f^{51/28}$ and then choose a uniform shift among its $m_f$ options. This gives $\sum_f m_f^{51/28}\le K^4$, with exponent $15/8$ under the stronger position hypothesis. Injectivity only at the final step need not give $\Delta=0$. The unrestricted four-column lower limit remains $13/8$.
