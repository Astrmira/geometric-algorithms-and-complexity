# 2063　按邻居次序开的短窗口，任意固定元关系与交比只需局部精度

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [小块读数](2062_locally_rescaled_stars_and_short_ordered_readings.md#main) · [读复根的实部](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root) · [全行判据](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) · [有限核验](../experiments/handbook_20261223/rescaled_stars_and_local_windows.py) · [English proof](#english)

<a id="main"></a>

## 1　窗口可以逐个自选原点和参数表

用 [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#main) 的早段、方向、$m,N,J,\tau,w$。$w$ 取整数。在各中心把邻居按参数 $v$ 排好，取任意多段连续窗口，每窗至多 $3w$ 项，每项在至多 $A$ 窗中，$A$ 固定。每窗任选原点 $c$ 和比例 $a>0$，使本窗内
$$
                  u=a(v-c)\in[-1,1],\qquad a\ge m w^{-K}             \tag{1}
$$
其中 $K\ge1$ 固定。给每窗至多 $w^\sigma$ 个任意实数。

**定理。** 固定 $A,K$ 和整数 $p\ge0,r\ge1$。若 $r=1$，另要求窗数至多 $m^4 w^{-1/3}$。有 $C,\sigma>0$ 使当 $m,w$ 充分大且
$$
 N+J\le m^3w^\sigma,\quad
 B=D^C(H+\log(2w))\le\log(1/(m^2\tau)),\qquad D\ge2,\ H\ge1,
$$
从一窗中选有序相异 $r$ 项，任选该窗的至多 $p$ 个表值代入次数至多 $D$、对数系数和至多 $H$ 的整式。所得 $r$ 元式记作 $P$。合计满足
$$
             P\ne0,\qquad |P(u_1,\ldots,u_r)|\le e^{-B}\|P\|_\infty
$$
的元组至多
$$
                           m^4 w^{r-1-\sigma}.                    \tag{2}
$$
范数在代入后取最大系数模。一个元组在每窗计一次，无论有多少个式子成功。

**证明。** 以 $C\to\infty,\sigma\downarrow0$ 取反例，故 $N+J\le m^3w^{o(1)}$。$1/m$ 间距与有界性给出 $O(m^4w^{o(1)})$ 个总项。删掉长度小于 $w^{1/2}$ 的窗时，若 $r\ge2$，所丢元组数至多 $O(m^4 w^{(r-1)/2+o(1)})$。

单项窗可令 $c=v$，这说明对元数一需要额外条件。上面的长窗合计至多 $O(m^4 w^{-1/2+o(1)})$ 个，降至一元时自动合格。

取 $M=H+\log(2w)$。如 [1901 第 2 节](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#budget) 允许预算放宽为 $D^{O(1)},MD^{O(1)}$，门槛 $R\le B$ 只要求 $R/(MD^j)\to\infty$ 对每个固定 $j$ 成立。取仍有 $m^4w^{r-1-o(1)}$ 个成功元组的最小元数 $r$，允许在反例序列上改取子列、门槛、固定参数数目与放宽预算。由最小性，当 $r>1$ 时，在小于 $R$ 且与 $R$ 之比留任意固定次幂余量的合格门槛 $S$，低一元的例外数有固定幂损失。以下保留的窗口数均为 $O(m^4w^{-1/3})$。

按末变量展开，取含最大系数的一个系数多项式。除去处于低一元例外中的前缀，代入前缀后的一元式有最大系数模至少 $e^{-S}\|P\|_\infty$。删去的前缀各至多带走 $3w$ 个元组。$r=1$ 时直接用原范数。按 [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#root)，可从前缀和表值读出某个复根的实部，误差至多 $2e^{-(R-S)/D^{O(1)}}$ 的常数倍。使用 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#read) 的单值公式即可，次数和对数预算可放宽。

在每窗固定末项选择数最多的一个前缀。因前缀至多 $(3w)^{r-1}$ 个，合计仍有 $m^4 w^{-o(1)}$ 项。再固定最常用的表值下标组，只损失 $w^{o(1)}$ 倍。区间图可按左端点贪心分成至多 $A$ 族互不交的窗，在每个中心使用同一批色名，留总数最多的一色。每窗一组，附上 $a,c$ 与前缀，回到 $v$ 的误差至多多乘 $w^K/m$。现在取 [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#main) 的尺度 $w'=w^{1/4}$，段数至多 $m^4/w'$。因 $R$ 的余量，对放宽的预算仍足够覆盖该篇所需门槛，且该门槛小于原来的 $B$。这违反 2062。$\square$

<a id="ratio"></a>

## 2　按排名相近的四点

取 $v_1<v_2<v_3<v_4$，首末排名之差至多 $w$。置
$$
                 Z=\frac{(v_2-v_1)(v_4-v_3)}
                          {(v_3-v_1)(v_4-v_2)}\in(0,1).
$$
用第 1 节的规模和预算，调整 $C,\sigma$ 后，满足某个一元检验 $Q\ne0,\ |Q(Z)|\le e^{-B}\|Q\|_\infty$ 的四元组合计至多 $m^4 w^{3-\sigma}$。$Q$ 可逐元组更换。可把每个中心每 $w$ 项分为一块，每块连同下一块作一窗，按首项所在块确定窗。允许在 $Q$ 中调用该窗的至多 $p$ 个实参数，表长如前。

每一项至多在两窗，故各中心窗的实际跨度之和有常数界。跨度超过 $w^2/m$ 的窗至多 $O(m^4 w^{-2+\sigma})$ 个，贡献 $O(m^4 w^{2+\sigma})$。余窗用 $a=m/w^2$，$c$ 取首项，满足 (1)。将分子、分母用 $u$ 写为 $U,V$，取 $P=V^D Q(U/V)$。代入参数前的次数及对数预算至多 $O(D)$ 和 $H+O(D)$。代入后
$$
                            \|P\|_\infty\ge e^{-O(D)}\|Q\|_\infty .
$$
事实上取 $u=(0,x,1,2)$，得 $P=(2-x)^D Q(x/(2-x))$。反代 $x=2z/(1+z)$ 并乘 $((1+z)/2)^D$ 即得 $Q$，两次操作将系数范数至多扩大 $e^{O(D)}$ 倍。实际 $|V|\le4$，因此用第 1 节即可，增大 $C$ 吸收放宽预算，最后略减 $\sigma$ 吸收常数。

早图有 $m^4w^{-o(1)}$ 面旗且 $N+J\le m^3w^{o(1)}$ 时，若 $w=m^{o(1)}$，上述近邻四元组总数为 $m^4w^{3+o(1)}$。确实短于 $2w$ 的中心合计至多 $2w(N+J)$ 项，其余中心每满 $w$ 项给出 $\binom w4$ 个四元组。这个结果本身不限制四个**恰好相继**的项，那样的四元组总共只有约一面旗一个。

---

<a id="english"></a>

# Local precision for fixed-arity tests and cross ratios in short rank windows

## 1　Window-specific origins and parameters

Use the early stage, direction and $m,N,J,\tau,w$ of [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#english), taking $w$ integral. Order the neighbors at each center by their parameter $v$. Use consecutive windows of at most $3w$ entries each with at most $A$ windows covering an entry. The constant $A$ is fixed. In each window choose an origin $c$ and scale $a>0$ with
$$
                  u=a(v-c)\in[-1,1],\qquad a\ge m w^{-K},           \tag{1}
$$
for fixed $K\ge1$. Give each window at most $w^\sigma$ arbitrary real parameters.

**Theorem.** Fix $A,K$ and integers $p\ge0,r\ge1$. For $r=1$ also require at most $m^4 w^{-1/3}$ windows. There exist $C,\sigma>0$ such that for sufficiently large $m,w$ assume
$$
 N+J\le m^3w^\sigma,\quad
 B=D^C(H+\log(2w))\le\log(1/(m^2\tau)),\qquad D\ge2,\ H\ge1.
$$
Take ordered distinct $r$-tuples in one window. Substitute up to $p$ parameters from that window in an integer polynomial of degree at most $D$ and log coefficient one-norm at most $H$, obtaining $P$ in $r$ variables. The number of tuples satisfying
$$
             P\ne0,\qquad |P(u_1,\ldots,u_r)|\le e^{-B}\|P\|_\infty
$$
is at most
$$
                           m^4 w^{r-1-\sigma}.                     \tag{2}
$$
The norm is the maximum coefficient modulus after substitution. Each tuple counts once per window, regardless of the number of successful tests.

**Proof.** Take counterexamples with $C\to\infty,\sigma\downarrow0$, hence $N+J\le m^3w^{o(1)}$. Boundedness and the gaps $1/m$ give $O(m^4w^{o(1)})$ entries. For $r\ge2$, discarding windows shorter than $w^{1/2}$ costs at most $O(m^4 w^{(r-1)/2+o(1)})$ tuples.

Singleton windows could use $c=v$, explaining the extra unary condition. The long windows number at most $O(m^4 w^{-1/2+o(1)})$, which meets the condition on reducing to arity one.

Put $M=H+\log(2w)$. As in Section 2 of [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english), allow enlarged budgets $D^{O(1)},MD^{O(1)}$ and thresholds $R\le B$ satisfying $R/(MD^j)\to\infty$ for every fixed $j$. Take the smallest arity $r$ still admitting $m^4w^{r-1-o(1)}$ successful tuples, allowing subsequences, such thresholds, any fixed parameter count and enlarged budgets. If $r>1$, at a smaller admissible threshold $S$ with $R/S$ larger than any fixed power of $D$ and tending to infinity, the previous arity has a power saving by minimality. The retained windows number $O(m^4 w^{-1/3})$.

Expand in the last variable and take a coefficient polynomial containing a largest coefficient. Outside the exceptional prefixes at the previous arity, after evaluating the prefix the univariate polynomial has maximum coefficient modulus at least $e^{-S}\|P\|_\infty$. Each discarded prefix costs at most $3w$ tuples. For $r=1$ use the original norm directly. By [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md#english), the prefix and table values give a real part of a complex root approximating the last entry with error $O(e^{-(R-S)/D^{O(1)}})$. The single-valued formulas of [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md#english) suffice under enlarged budgets.

In each window fix the prefix with the most successful last entries. There are at most $(3w)^{r-1}$ prefixes, leaving $m^4w^{-o(1)}$ entries in total. Fix the most common list of parameter indices in each window, at cost $w^{o(1)}$. Greedily color windows in order of their left endpoints with at most $A$ colors, using the same colors at different centers. Retain a largest color class by the total of remaining entries. Its windows are disjoint at each center. Use one group per window, adjoining $a,c$ and the prefix. Returning to $v$ multiplies the error by at most $w^K/m$. Apply [2062](2062_locally_rescaled_stars_and_short_ordered_readings.md#english) at scale $w'=w^{1/4}$, with at most $m^4/w'$ pieces. The margin at $R$ covers its threshold even with the enlarged budgets, and this threshold is below the original $B$. This contradicts 2062. $\square$

## 2　Four nearby ranks

Take $v_1<v_2<v_3<v_4$ with first and last ranks differing by at most $w$. Put
$$
                 Z=\frac{(v_2-v_1)(v_4-v_3)}
                          {(v_3-v_1)(v_4-v_2)}\in(0,1).
$$
Under the size and budget assumptions of Section 1 with adjusted $C,\sigma$, at most $m^4 w^{3-\sigma}$ quadruples pass a univariate test $Q\ne0,\ |Q(Z)|\le e^{-B}\|Q\|_\infty$. The test may vary by tuple. Split each list into blocks of $w$ entries, using each block and its successor as a window and assigning the tuple by its first entry. The test may use up to $p$ parameters from that window as above.

Each entry is in at most two windows, so at each center the actual spans sum to a bounded quantity. At most $O(m^4 w^{-2+\sigma})$ windows have span exceeding $w^2/m$, contributing $O(m^4 w^{2+\sigma})$ tuples. In the rest take $a=m/w^2$ and the first entry as $c$ in (1). Express numerator and denominator in $u$ as $U,V$ and let $P=V^D Q(U/V)$. Before specialization the degree and log budget are at most $O(D)$ and $H+O(D)$. After specialization
$$
                       \|P\|_\infty\ge e^{-O(D)}\|Q\|_\infty .
$$
Indeed, at $u=(0,x,1,2)$ we get $(2-x)^D Q(x/(2-x))$. Substitute $x=2z/(1+z)$ and multiply by $((1+z)/2)^D$ to recover $Q$. These operations cost at most $e^{O(D)}$ in coefficient norm. Since $|V|\le4$ on the actual inputs, Section 1 applies after increasing $C$ and slightly decreasing $\sigma$.

When the early graph has $m^4w^{-o(1)}$ flags, $N+J\le m^3w^{o(1)}$ and $w=m^{o(1)}$, the total number of these nearby quadruples is $m^4w^{3+o(1)}$. Centers of length below $2w$ contribute at most $2w(N+J)$ entries, and every full block at the other centers supplies $\binom w4$ tuples. The estimate alone does not control four consecutive entries, of which there are only about as many quadruples as flags.
