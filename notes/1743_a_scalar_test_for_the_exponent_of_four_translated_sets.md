# 1743　用一个有限整数集检验四列平移的最优指数

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [四个位置](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) · [双输出判据](1682_a_factorization_test_for_the_two_output_translation_exponent.md#main) · [有限核验](../experiments/handbook_20261223/four_positions_and_reversed_slopes.py) · [English proof](#english)

<a id="main"></a>

记 $\gamma_4$ 为 [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) 全部有限表的 $(4\log K_0-\log S_0)/\log M_0$ 下确界。取二进对数。这里仅要求 $F=b+c+z-a$ 单射。现有范围是
$$
              13/8\le\gamma_4<1.9400752628
$$
见 [1516](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#main) 和 [1700](1700_gaussian_entropy_and_a_smaller_denominator_in_the_weak_net_lower_bound.md#main)。

## 1　一个集合的逐点最大值

给定非空有限集 $D\subset\mathbb Z$。对 $f\in D+D+D-D$ 令
$$
 m_D(f)=\max_{\substack{x=(a,b,c,z)\in D^4\\ F(x)=f}}
             |(a-D)\cap(b-D)\cap(c-D)\cap(z-D)|.
$$
**定理。** 对 $\beta>0$，有 $\gamma_4\ge\beta$ 当且仅当对每个 $D$ 都有
$$
                   \boxed{\displaystyle\sum_f m_D(f)^\beta\le |D|^4.}           \tag{1}
$$
例如给定 $\beta<2$，只需一个集合使左边更大，就能用 1742 得到平面下界。允许不同 $f$ 使用不同长的平移列表。

事实上 $\gamma_4\ge\beta$ 等价于对一切有限支撑整数律 $(X,V)$ 有
$$
         H(F)+\beta h\le\sum_{i=0}^3\max\{H(X_i),H(X_i-V)\},\qquad
         X=(a,b,c,z),\quad h=H(V\mid X).                              \tag{2}
$$
从表到律只需均匀抽取记录及其平移。反向用 1742 的频数类推论，或直接对有理律取联合频数类，对每个 $F$ 词选一种原词，保留全部相容平移词。四列各加独立私有分量使各列的较大值数补至同一指数，$F$ 保留每个私有分量。任意严格反例可先作有理逼近。向量值可用一个公共整数线性型保留涉及的全部有限差别。

对 (1) 每个 $f$ 选极大元，按 $m_D(f)^\beta$ 比例抽 $f$，条件均匀抽交集中的平移。(2) 左边为 (1) 左边的对数。反之取表的 $n$ 次独立乘积，把八个值集合并并用上述线性型压成一个 $D$。则 $|D|\le8K_0^n$，至少 $S_0^n$ 个 $f$ 有 $m_D(f)\ge M_0^n$。代入 (1) 取 $n$ 次根并取极限即得结论。

## 2　两项差额的精确补齐

对任意 (2) 的律写
$$
 \begin{aligned}
 E&=\sum_{i=0}^3 H(X_i)-H(F),\qquad g_i=H(X_i-V)-H(X_i),\\
 A&=g_0,\qquad B=(g_1+g_2+g_3-2A)/3,\qquad t_\pm=\max(\pm t,0).
 \end{aligned}
$$
则有另一条公式
$$
                 \boxed{\displaystyle
           \gamma_4=\inf\frac{E+2A_++2B_+}{h+A_-+B_-}.}              \tag{3}
$$
取遍分母正的有限整数律。分母允许单靠负差额产生。给定一个律就能直接计费，无须求通用权。

先证明 $\gamma_4$ 不大于每个商。独立拼接六种正号列排列，按每份律计，三个正号差额均为 $B+2A/3$。使用下表的独立补充律，右列表示把各熵除以相应尺度后的极限。
$$
\begin{array}{c|c|c|r}
\text{特殊列}&\text{构造}&\text{尺度}&(A,B,E,h)\\\hline
 b&\text{区间}&\log n&(1,0,0,1)\\
 a&\text{区间}&\log n&(0,1,0,1)\\
 b&\text{盒}&\log m&(-1,0,2,0)\\
 a&\text{盒}&\log m&(0,-1,2,0)
\end{array}
$$
区间构造使特殊列和 $V$ 独立均匀取 $0,\ldots,n-1$，其余列为零。特殊列移后熵在 $\log n$ 与 $\log(2n)$ 之间。盒构造均匀取 $r\in\{1,\ldots,m\}$ 和 $w\in\{0,1,2,3\}^m$ 且 $w_r\ge2$。特殊列为 $w$，其余列和 $V$ 均为 $2\mathbf e_r$。输出为 $w+2\mathbf e_r$ 或 $6\mathbf e_r-w$，分别由唯一至少四或唯一为正的坐标恢复 $r$。故 $H(F)=2m+\log m-1$。特殊列移前移后均在盒内，条件于 $r$ 的熵均为 $2m-1$。

各补充律也作六种排列平均。按表中次序加入 $A_-,B_-,A_+,B_+$ 单位，两个差额都变为零。严格地，先取足够大固定的 $n,m$，再按各目标单位除以对应尺度选相对重数，用整数比任意逼近。对拼接律，(2) 右边减去 $H(F)$ 与条件平移熵的比趋于 (3) 的商。因此得到所需上界。

反向令 $\beta=\gamma_4$。任取 $x,y\in[\beta,2]$，置
$$
                 u=y-2x/3,\qquad l=x/3.
$$
因 $\beta\ge3/2$，两者均在 $[0,1]$。所以
$$
     \max_{x,y\in[\beta,2]} (yA+xB)
       =2A_++2B_+-\beta(A_-+B_-)
       \le\sum_{i=0}^3(g_i)_+ .
$$
这里 $yA+xB=ug_0+l(g_1+g_2+g_3)$。由 (2)，$\inf_{h>0}(E+\sum(g_i)_+)/h=\gamma_4$，故 (3) 的下确界也不大于 $\gamma_4$。

## 3　固定权的单函数检验

给定 $3/2\le\beta\le2$，有 $\gamma_4\ge\beta$ 当且仅当存在 $x,y\in[\beta,2]$，令 $w_0=y-2x/3,\ w_1=w_2=w_3=x/3$，使每个有限支撑整数概率函数 $p$ 满足
$$
   \sum_f\ \sup_{F(X)=f}
      \prod_i p(X_i)^{1-w_i}
       \left(\sum_v\prod_i p(X_i-v)^{w_i/\beta}\right)^\beta\le1.    \tag{4}
$$
在有限输入盒、有限平移盒上检验即可。空格取零，零次幂因子省略。

沿 [1682](1682_a_factorization_test_for_the_two_output_translation_exponent.md#main) 的紧性分离证明，(2) 等价于存在固定 $w_i\in[0,1]$ 使每个律满足 $\beta h\le E+\sum w_i g_i$。若无公共权，有限多律的非负整数组合在每一组权下都严格违反，独立拼接即矛盾。对正号列排列平均可令相应权相同。代入第 2 节四个极限，恰给出 $\beta\le x,y\le2$。

先为八个位置各用一份概率，在 (4) 中将对应因子换成各自的概率。由 $-H(L)=\sup_p\mathbb E\log p(L)$，先对给定 $X$ 下的平移分布作熵最大化，再对每个 $f$ 选择原词，最后对 $f$ 的分布作熵最大化，即得左侧的对数。故此检验等价于固定权不等式。若八份概率给出值 $T>1$，取 $n$ 次直积，八份积概率的均值给出一份公共概率。在原来每个位置上它至少是对应积概率的 $1/8$。总幂是四，故获得至少 $T^n/8^4$。对有限盒内所用的词、平移和输出作共同线性压缩，得一维反例。反向显然。$\square$

<a id="english"></a>

# A scalar test for the exponent of four translated sets

Write $\gamma_4$ for the infimum of $(4\log K_0-\log S_0)/\log M_0$ over all finite tables of [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#english). Use binary logarithms. Only $F=b+c+z-a$ needs to be injective. The current range is $13/8\le\gamma_4<1.9400752628$ by [1516](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#english) and [1700](1700_gaussian_entropy_and_a_smaller_denominator_in_the_weak_net_lower_bound.md#english).

## 1. Pointwise maxima for one set

For a nonempty finite $D\subset\mathbb Z$ and $f\in D+D+D-D$ put
$$
 m_D(f)=\max_{\substack{x=(a,b,c,z)\in D^4\\ F(x)=f}}
             |(a-D)\cap(b-D)\cap(c-D)\cap(z-D)|.
$$
**Theorem.** For $\beta>0$ we have $\gamma_4\ge\beta$ if and only if every such $D$ satisfies
$$
                   \boxed{\displaystyle\sum_f m_D(f)^\beta\le |D|^4.}           \tag{1}
$$
In particular, a single violation with $\beta<2$ gives the planar lower bound of 1742. Different outputs can have different numbers of translations.

Indeed, $\gamma_4\ge\beta$ is equivalent to
$$
         H(F)+\beta h\le\sum_{i=0}^3\max\{H(X_i),H(X_i-V)\},\qquad
         X=(a,b,c,z),\quad h=H(V\mid X)                               \tag{2}
$$
for every finite integer law of $(X,V)$. From tables to laws choose the record and its translation uniformly. Conversely, use the type class corollary of 1742. For a rational law take a joint type, choose one input word per $F$ word and keep all compatible translation words. Add independent private coordinates in the four slots to equalize the larger of the two cardinalities per slot on the exponential scale. The output retains all private coordinates. A strict violation persists by rational approximation. One common integer linear form preserves all relevant distinctions on finite sets of vectors.

For (1) select a maximizing tuple per $f$, sample $f$ proportionally to $m_D(f)^\beta$ and take a uniform translation in its intersection. The left side of (2) is the logarithm of the left side of (1). Conversely, take the $n$-fold product of a table and combine all eight image sets into one $D$ using the linear form above. Then $|D|\le8K_0^n$ and at least $S_0^n$ outputs have $m_D(f)\ge M_0^n$. Apply (1), take $n$th roots and pass to the limit.

## 2. Exact cost of balancing two differences

For any law in (2) write
$$
 \begin{aligned}
 E&=\sum_{i=0}^3 H(X_i)-H(F),\qquad g_i=H(X_i-V)-H(X_i),\\
 A&=g_0,\qquad B=(g_1+g_2+g_3-2A)/3,\qquad t_\pm=\max(\pm t,0).
 \end{aligned}
$$
Then
$$
                 \boxed{\displaystyle
           \gamma_4=\inf\frac{E+2A_++2B_+}{h+A_-+B_-}.}              \tag{3}
$$
Take the infimum over finite integer laws with positive denominator. Negative differences alone can make the denominator positive. This evaluates a law without optimizing universal weights.

First prove $\gamma_4$ is at most each ratio. Concatenate independent copies for all six permutations of the positive slots. Per copy, the three positive differences become $B+2A/3$. Use the following independent laws. The last column gives the limits after dividing by the indicated scale.
$$
\begin{array}{c|c|c|r}
\text{special slot}&\text{construction}&\text{scale}&(A,B,E,h)\\\hline
 b&\text{interval}&\log n&(1,0,0,1)\\
 a&\text{interval}&\log n&(0,1,0,1)\\
 b&\text{box}&\log m&(-1,0,2,0)\\
 a&\text{box}&\log m&(0,-1,2,0)
\end{array}
$$
In the interval law the special slot and $V$ are independently uniform on $0,\ldots,n-1$, and the others are zero. The translated special entropy lies between $\log n$ and $\log(2n)$. In the box law take a uniform pair of $r\in\{1,\ldots,m\}$ and $w\in\{0,1,2,3\}^m$ with $w_r\ge2$. The special slot equals $w$, the others and $V$ equal $2\mathbf e_r$. The output $w+2\mathbf e_r$ or $6\mathbf e_r-w$ recovers $r$ by the unique coordinate at least four or the unique positive coordinate respectively. Thus $H(F)=2m+\log m-1$. Both special readings stay in the box and have entropy $2m-1$ conditional on $r$.

Average each added law over the same six permutations. In table order add $A_-,B_-,A_+,B_+$ units. Both differences vanish in the limit. More precisely, fix large $n,m$, divide each desired amount by the corresponding scale and approximate these relative multiplicities by integer ratios. The ratio of the right side of (2) less $H(F)$ to the conditional translation entropy approaches the ratio in (3). This proves the upper bound.

Conversely set $\beta=\gamma_4$. For any $x,y\in[\beta,2]$ put $u=y-2x/3,\ l=x/3$. Both lie in $[0,1]$ since $\beta\ge3/2$. Thus
$$
     \max_{x,y\in[\beta,2]} (yA+xB)
       =2A_++2B_+-\beta(A_-+B_-)
       \le\sum_{i=0}^3(g_i)_+ ,
$$
using $yA+xB=ug_0+l(g_1+g_2+g_3)$. By (2), $\inf_{h>0}(E+\sum(g_i)_+)/h=\gamma_4$, so the infimum in (3) is at most $\gamma_4$ as well.

## 3. One function for fixed weights

For $3/2\le\beta\le2$, we have $\gamma_4\ge\beta$ if and only if there exist $x,y\in[\beta,2]$ such that, with $w_0=y-2x/3,\ w_1=w_2=w_3=x/3$, every finitely supported integer probability mass function $p$ satisfies
$$
   \sum_f\ \sup_{F(X)=f}
      \prod_i p(X_i)^{1-w_i}
       \left(\sum_v\prod_i p(X_i-v)^{w_i/\beta}\right)^\beta\le1.    \tag{4}
$$
It suffices to test finite input and translation boxes. Empty cells give zero and factors of exponent zero are omitted.

By the compact separation argument of [1682](1682_a_factorization_test_for_the_two_output_translation_exponent.md#english), (2) is equivalent to fixed $w_i\in[0,1]$ giving $\beta h\le E+\sum w_i g_i$ for all laws. Without common weights some nonnegative integer combination of finitely many laws would violate this strictly for every choice of weights, contradicting (2) by independent concatenation. Average over permutations of positive slots to equalize their weights. The four limits in Section 2 give exactly $\beta\le x,y\le2$.

Initially allow separate probabilities at the eight positions in (4). Use $-H(L)=\sup_p\mathbb E\log p(L)$ and maximize over the conditional law of translations at given $X$, then the choice of input per $f$, then the distribution of $f$. This gives the log of the left side, proving equivalence to the fixed weight inequality. If eight probabilities give $T>1$, take $n$ copies and use the average of their eight product probabilities as a common probability. It dominates each product probability divided by eight. The total degree is four, so this yields at least $T^n/8^4$. Compress all words, translations and outputs used in the finite boxes by one linear form to get a one-dimensional violation. The converse is immediate. $\square$
