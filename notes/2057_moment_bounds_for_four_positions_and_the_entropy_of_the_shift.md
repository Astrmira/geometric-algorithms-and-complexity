# 2057　四列平移的分段矩界与全部平移的熵

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [原证书](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#certificate) · [平面用途](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) · [满平移率](2056_sharp_exponents_at_full_shift_rate_in_arbitrary_fixed_arity.md#main) · [近等号](2058_entropy_and_conditional_independence_near_thirteen_eighths.md#main) · [有限核验](../experiments/handbook_20261223/four_position_moments_and_stability.py) · [English proof](#english)

<a id="main"></a>

## 1　两个能直接读出的界

在任意交换群中取有限支撑的 $(X,V)$。记
$$
 \begin{gathered}
 X=(A,B,C,Z),\quad F=B+C+Z-A,\quad h=H(V\mid X),\\
 D=V-A,\qquad (P,Q,R)=(B-V,C-V,Z-V).
 \end{gathered}
$$
先假设 $F$ 决定 $X$。用 $k$ 同时上界八个读数 $A,B,C,Z,D,P,Q,R$ 的边缘熵。由下文第 2、3 组，若记录 $x$ 有 $m_x$ 个允许平移，八个值数均至多 $K$，则
$$
 \sum_x m_x^{7/4}\le K^{65/16},\qquad
 \sum_x m_x^{23/12}\le K^{25/6}.
$$
因此每条有至少 $M$ 个平移时，第一条在 $K<M^2$ 时改进 $\sum_x m_x^{13/8}\le K^4$ 所给的记录数上界。若 $K=M^{3/2}$，第二条给 $S M^{5/3}\le K^4$。矩的次序与右边的幂要一起使用。

令 $\Delta=4k-H(F)-13h/8\ge0$。第 11、14 组还给出
$$
        \boxed{\quad 9h/4-14\Delta\le H(V)\le9h/4+20\Delta .\quad}
$$
特别地，若 $M\ge2$，所有记录合用的不同平移总数至多为 $M^{9/4-\delta}$，则
$SM^{13/8+\delta/14}\le K^4$。每条只留 $M$ 个平移后按记录及表内平移分别均匀抽取即可。

## 2　完整的系数

给定 $X$，从 $V$ 的条件律独立抽第二份 $W$。使用 [1516](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#certificate) 的单字符表及换名平均 $[L]$。例如 $[B]=(H(B)+H(C)+H(Z))/3$，$[V]=H(V)$。以下各行均断言
$$
             zH(F)+t h\le a[A]+b[B]+d[D]+p[P]+v[V].                 \tag{1}
$$
表头的小写字母只在此处代表系数。最右三列用于复核证明。

$$
\begin{array}{c|rr|rrrrr|rrr}
 j&z&t&a&b&d&p&v&r_0&r_1&r_2\\\hline
0&8&13&2&11&6&13&0&0&-3&-5\\
1&96&156&24&132&72&156&0&4&-44&-56\\
2&48&84&12&63&39&81&0&0&-12&-36\\
3&12&23&2&15&12&21&0&2&-5&-9\\
4&80&168&12&96&80&156&0&15&-22&-73\\
5&168&360&24&200&168&336&0&35&-46&-157\\
6&22&48&3&26&22&45&0&5&-6&-21\\
7&1380&3992&72&1528&1392&3908&0&492&248&-2120\\
8&3048&9930&124&3278&3264&9590&0&1508&818&-5374\\
9&75&262&0&80&83&254&0&36&40&-151\\
10&75&295&0&80&83&287&0&69&7&-151\\
11&14&25&3&18&11&24&1&0&-3&-11\\
12&8&17&0&9&8&15&2&3&-5&-6\\
13&10&24&0&10&10&20&5&8&-12&-6\\
14&80&121&22&115&58&125&-4&0&-39&-41
\end{array}                                                        \tag{2}
$$

读数上界相同时，第 $j$ 行给 $H(F)+(t/z)h\le ((a+b+d+p)/z)k+(v/z)H(V)$。例如第 13 行给
$H(F)+(12/5)h\le4k+H(V)/2$。不声称这些直线给出最优包络。在 $\log K/\log M\to1$ 处，[2056](2056_sharp_exponents_at_full_shift_rate_in_arbitrary_fixed_arity.md#main) 的多次抽样更强。

除第 14 行外，(1) 还对不要求 $F$ 决定 $X$ 的联合律成立。取独立于 $F$ 的随机种子 $L$，对每个可能的 $f$ 预抽一个 $X\mid F=f$，组成 $L$，然后由 $L,F$ 选出 $X$，最后只依 $X$ 抽 $V$。给定 $L$ 应用 (1) 再平均，左边不变。因右边各系数非负，去掉条件只会增大右边。对记录数的矩界，则按 $m_x^{t/z}$ 比例选记录，再在记录中均匀抽取平移。这样 $H(F)+(t/z)h=\log\sum_x m_x^{t/z}$。

## 3　整数证书的读法

[核验文件](../experiments/handbook_20261223/four_position_moments_and_stability.py) 的常量表 CERTIFICATES 依 (2) 行序列出全部正整数乘子及条件列表。每个三元组依次表示乘子、条件、一个或两个字母。$0$ 表示空条件。一个字母 $u$ 给 $[Lu]-[L]$，两个字母 $uw$ 给 $[Lu]+[Lw]-[L]-[Luw]$，其中 $L$ 为条件。由条件熵和条件互信息非负，各项均非负。

按 [1516](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#certificate) 写出每个列表的整数行。若加入 $F$ 的行不改变整数行群，先附加 $A,B,C,Z$ 四行。合法性来自 $F$ 决定 $X$。对十二种换名取最小的行 Hermite 标准形作为键。此操作比较的是换名平均，在有挠群中同样合法。空列表熵取零。

把每行的带权项全部展开，减去 (1) 的右边，合并后恰余
$$
              r_0[F]+r_1[FV]+r_2[FVW].
$$
第 0 组只用 26 项，第 1 组保留 52 个近等号时可用的非负项。逐行检查
$r_0+r_1+r_2=-z$ 和 $r_1+2r_2=-t$。因 $[FV]=H(F)+h,\ [FVW]=H(F)+2h$，余项恰是 (1) 左边的相反数。全部乘子与消元都可用整数复算。

---

<a id="english"></a>

# Moment bounds for four positions with separate control of the shift entropy

## 1　Two immediate consequences

Take a finitely supported pair $(X,V)$ in an abelian group. Write
$$
 \begin{gathered}
 X=(A,B,C,Z),\quad F=B+C+Z-A,\quad h=H(V\mid X),\\
 D=V-A,\qquad (P,Q,R)=(B-V,C-V,Z-V).
 \end{gathered}
$$
First assume $F$ determines $X$. Let $k$ bound the marginal entropies of the eight readings $A,B,C,Z,D,P,Q,R$. If record $x$ has $m_x$ allowed shifts and every alphabet has size at most $K$, rows 2 and 3 below give
$$
 \sum_x m_x^{7/4}\le K^{65/16},\qquad
 \sum_x m_x^{23/12}\le K^{25/6}.
$$
With at least $M$ shifts per record, the first improves the record bound from $\sum_x m_x^{13/8}\le K^4$ when $K<M^2$. For $K=M^{3/2}$ the second gives $S M^{5/3}\le K^4$. The order of a moment must be used with its corresponding power on the right.

Put $\Delta=4k-H(F)-13h/8\ge0$. Rows 11 and 14 give
$$
        \boxed{\quad 9h/4-14\Delta\le H(V)\le9h/4+20\Delta .\quad}
$$
In particular, for $M\ge2$, if the union of all shift lists has size at most $M^{9/4-\delta}$, then $SM^{13/8+\delta/14}\le K^4$. Retain $M$ shifts per record and sample uniformly at both stages.

## 2　Coefficients

Draw a second shift $W$ independently from the conditional law of $V$ given $X$. Use the letters and relabeling averages $[L]$ of [1516](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#english). For instance $[B]=(H(B)+H(C)+H(Z))/3$ and $[V]=H(V)$. Each row asserts
$$
             zH(F)+t h\le a[A]+b[B]+d[D]+p[P]+v[V].                 \tag{1}
$$
The lowercase letters in the header are coefficients here. The last three columns check the proof.

$$
\begin{array}{c|rr|rrrrr|rrr}
 j&z&t&a&b&d&p&v&r_0&r_1&r_2\\\hline
0&8&13&2&11&6&13&0&0&-3&-5\\
1&96&156&24&132&72&156&0&4&-44&-56\\
2&48&84&12&63&39&81&0&0&-12&-36\\
3&12&23&2&15&12&21&0&2&-5&-9\\
4&80&168&12&96&80&156&0&15&-22&-73\\
5&168&360&24&200&168&336&0&35&-46&-157\\
6&22&48&3&26&22&45&0&5&-6&-21\\
7&1380&3992&72&1528&1392&3908&0&492&248&-2120\\
8&3048&9930&124&3278&3264&9590&0&1508&818&-5374\\
9&75&262&0&80&83&254&0&36&40&-151\\
10&75&295&0&80&83&287&0&69&7&-151\\
11&14&25&3&18&11&24&1&0&-3&-11\\
12&8&17&0&9&8&15&2&3&-5&-6\\
13&10&24&0&10&10&20&5&8&-12&-6\\
14&80&121&22&115&58&125&-4&0&-39&-41
\end{array}                                                        \tag{2}
$$

With a common entropy cap, row $j$ gives $H(F)+(t/z)h\le ((a+b+d+p)/z)k+(v/z)H(V)$. For instance row 13 gives $H(F)+(12/5)h\le4k+H(V)/2$. We make no optimality claim for the envelope of these lines. At $\log K/\log M\to1$ the repeated sampling in [2056](2056_sharp_exponents_at_full_shift_rate_in_arbitrary_fixed_arity.md#english) is stronger.

Except for row 14, (1) also holds for laws where $F$ need not determine $X$. Take a seed $L$ independent of $F$, consisting of one draw from each conditional law $X\mid F=f$. Select $X$ using $L,F$ and draw $V$ using $X$ alone. Condition on $L$ in (1) and average. The left side is unchanged. Removing the conditioning on the right can only increase the result since the coefficients are nonnegative. For the table moments, sample records proportionally to $m_x^{t/z}$ and shifts uniformly within each record. Then $H(F)+(t/z)h=\log\sum_x m_x^{t/z}$.

## 3　Reading the integer certificates

The constant CERTIFICATES in the [checker](../experiments/handbook_20261223/four_position_moments_and_stability.py) lists the positive integer multipliers and conditioning lists in the order of (2). Each triple gives a multiplier, a conditioning list $L$ and one or two letters. A zero denotes the empty list. One letter $u$ gives $[Lu]-[L]$. Two letters $uw$ give $[Lu]+[Lw]-[L]-[Luw]$. Each term is nonnegative by conditional entropy or conditional mutual information.

Use the integer rows of [1516](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#english). If adjoining $F$ does not change the integer row group, adjoin $A,B,C,Z$ first. This is valid because $F$ determines $X$. Use the least row Hermite normal form among the twelve relabelings as the key. This compares relabeling averages and works with torsion. The empty list has zero entropy.

Expand each weighted sum and subtract the right side of (1). The entire remainder is
$$
              r_0[F]+r_1[FV]+r_2[FVW].
$$
Row 0 uses just 26 terms. Row 1 retains 52 nonnegative terms useful near equality. Check $r_0+r_1+r_2=-z$ and $r_1+2r_2=-t$ row by row. Since $[FV]=H(F)+h$ and $[FVW]=H(F)+2h$, this remainder is the negative of the left side of (1). Integer arithmetic suffices for the multipliers and row reductions.
