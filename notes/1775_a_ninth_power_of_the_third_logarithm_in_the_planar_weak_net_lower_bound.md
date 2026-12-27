# 1775　平面弱网下界的附加损失降至三重对数的九次方

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [临界参数](1766_the_optimal_gaussian_for_the_three_positive_columns.md#main) · [分层表](1771_a_multilevel_table_with_free_intervals_for_the_slope_digits.md#main) · [整数压缩](1772_integer_compression_with_separate_scales_and_constant_total_overhead.md#main) · [平面投影](1774_absorbing_the_slope_tag_in_the_negative_slot_of_the_quadratic_projection.md#main) · [指数核验](../experiments/handbook_20261223/multilevel_slope_and_gram_cost.py) · [English proof](#english)

<a id="main"></a>

**定理。** 令 $X=\log_2\log_2 R$，$\beta_G$ 为 1766 式 (4) 的零点，
$$
          1.94007526274942999305<\beta_G<1.94007526274942999306 .
$$
对充分大的 $R$，置
$$
                 G(R)=\frac{(\log_2 R)^4}{X^{\beta_G}(\ln X)^9}.
$$
则对一般平面凸集，存在常数 $C$ 使
$$
 \boxed{\displaystyle
        f_2(R)=\Omega(RG(R)),\qquad
        F_2(R,b_*)=\Omega\!\left(R\min\{b_*,G(R)\}\right)
                    \quad(b_*\ge C\log_2 R).}                       \tag{1}
$$
第二式把样本限制在 $[-2^{b_*},2^{b_*}]^2$ 内的整数点。两式都可取无三点共线的样本，允许任意实刺点。由于 $(\ln X)^9=o(\exp(c\sqrt{\ln X}))$ 对每个常数 $c>0$ 都成立，(1) 渐近改进了 [1769](1769_a_planar_weak_net_lower_bound_at_the_gaussian_exponent.md#main)。这里没有断言 $\beta_G$ 对一般平移表最优。

## 1　逐项计算附加费用

取 1766 式 (5) 的 $D_0$，选择
$$
       n=\left\lceil\frac{\ln X+(13/12)\ln\ln X+C_3}{D_0}\right\rceil .
$$
由 1771 式 (1)，取绝对常数 $C_3$ 足够大，得
$$
       M\asymp n^{-13/12}e^{nD_0}\ge12X,\qquad
       J^4/S\lesssim e^{n\beta_G D_0}n^{1+3\log_3 2}.                  \tag{2}
$$
用 1772 的压缩，保留 $S'\in[S/2,S]$。此时 $\ln S\gtrsim e^{0.16n}$ 而 $\ln S=O(e^{0.167n})=o(X)$。在整个 $X\le p\le12X$ 范围内，
$$
       \log_2 D_{s+1}\le p,\qquad
       \sum_{i<s}|\mathcal T_i|\lesssim s e^{0.22n}=o(X).
$$
故每条记录可以全取前 $s-1$ 层的时刻位，再从末层补至 $p$ 位。

令
$$
               W=\left\lceil(S'X^{\beta_G}(\ln X)^9)^{1/4}\right\rceil .
$$
有 $W=o(B_*)$，其中 $B_*=256H_s\asymp S'$。由 (2)、$s=\log_3 n+O(1)$ 和 $n\asymp\ln X$，
$$
       \frac{(s^2 J\log_2(2p))^4}{S'}
             \lesssim (\ln n)^8 X^{\beta_G}n^\xi,\qquad
           \xi=5+3\log_3 2+\frac{13\beta_G}{12}.                   \tag{3}
$$
具体地，四条内积限制与补齐贡献一次幂，三块的记录损失贡献 $3\log_3 2$，给进位留位贡献四次幂，平移数的 $n^{-13/12}$ 贡献 $13\beta_G/12$。由 1766 的区间和有理对数界，
$$
                         8.9944<\xi<8.9946<9.
$$
因此 (3) 右侧为 $o(W^4/S')$，足以满足 1774 式 (1)。这一步保留了 $(\ln n)^8$，没有把它当成常数。

## 2　从各个规模到任意 $R$

保持表和 $W$ 不动，在 $\lfloor X/2\rfloor\le j\le\lceil2X\rceil$ 上取
$$
 h=2^j,\qquad p=4j+\lceil\log_2 S'\rceil,\quad q=2^p,\qquad
 \log_2 N=2 C_0hW+pS'.
$$
有 $X\le p\le12X,\ q/2<h^4S'\le q$，且 $\ln S',\ln W=o(X)$。因此一致有
$$
         \log_2 R_j=\log_2(2N/q)\sim2C_0 hW,\qquad \log_2 N=o(q).
$$
相邻两项的对数比趋于二，两端分别小于和大于 $\log_2 R=2^X$。取 $R_j\le R<R_{j+1}$，得到
$$
                      q\asymp(\log_2 R)^4 S'/W^4\asymp G(R).
$$
用 1774 的样本作 $\lfloor R/R_j\rfloor$ 份分离平移副本。总点数在 $[Rq/4,Rq/2]$ 内，每个测试含至少 $q/2$ 个点，横截数相加得到 $\Omega(Rq)$。按 [1508 第 6 节](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main)，避开跨副本共线只需另加 $O(\log R)$ 位。总计至多 $C_4G(R)$ 位。

若 $b_*<2C_4G(R)$，在充分大处用 $G$ 的连续递增性取 $R'$ 使 $G(R')=b_* /(2C_4)$。先以 $R'$ 构造，再取 $\lfloor R/R'\rfloor$ 份分离副本，横截数为 $\Omega(Rb_*)$。增大 (1) 中的常数 $C$ 后，新增平移所需位数不超过 $b_*/2$。得证。$\square$

<a id="english"></a>

# A ninth power of the third logarithm in the planar weak net lower bound

**Theorem.** Put $X=\log_2\log_2R$ and let $\beta_G$ be the root in 1766 (4), with
$$
            1.94007526274942999305<\beta_G<1.94007526274942999306.
$$
For sufficiently large $R$ set
$$
                   G(R)=\frac{(\log_2 R)^4}{X^{\beta_G}(\ln X)^9}.
$$
For arbitrary planar convex sets and some absolute $C$,
$$
 \boxed{\displaystyle
        f_2(R)=\Omega(RG(R)),\qquad
        F_2(R,b_*)=\Omega\!\left(R\min\{b_*,G(R)\}\right)
                    \quad(b_*\ge C\log_2 R).}                       \tag{1}
$$
The second bound restricts the sample to integer points of $[-2^{b_*},2^{b_*}]^2$. Both samples can be in general position and piercing points may lie anywhere in the real plane. Since $(\ln X)^9=o(\exp(c\sqrt{\ln X}))$ for every fixed $c>0$, this asymptotically improves 1769. Optimality of $\beta_G$ over general translation tables remains open.

## 1. Accounting for the extra factors

With $D_0$ from 1766 (5), choose
$$
          n=\left\lceil\frac{\ln X+(13/12)\ln\ln X+C_3}{D_0}\right\rceil .
$$
By 1771 (1) a large absolute $C_3$ gives
$$
       M\asymp n^{-13/12}e^{nD_0}\ge12X,\qquad
       J^4/S\lesssim e^{n\beta_G D_0}n^{1+3\log_3 2}.                  \tag{2}
$$
Use 1772 to retain $S'\in[S/2,S]$. Then $\ln S\gtrsim e^{0.16n}$ and $\ln S=O(e^{0.167n})=o(X)$. Throughout $X\le p\le12X$,
$$
       \log_2 D_{s+1}\le p,\qquad
       \sum_{i<s}|\mathcal T_i|\lesssim s e^{0.22n}=o(X).
$$
For each record take all time bits before the last level and complete to $p$ bits from the last level.

Set
$$
               W=\left\lceil(S'X^{\beta_G}(\ln X)^9)^{1/4}\right\rceil .
$$
Then $W=o(B_*)$ where $B_*=256H_s\asymp S'$. From (2), $s=\log_3 n+O(1)$ and $n\asymp\ln X$,
$$
       \frac{(s^2 J\log_2(2p))^4}{S'}
             \lesssim (\ln n)^8 X^{\beta_G}n^\xi,\qquad
           \xi=5+3\log_3 2+\frac{13\beta_G}{12}.                   \tag{3}
$$
The thin Gram conditions and balancing cost one power, the three blocks cost $3\log_3 2$, the carry reserves cost four powers, and the factor $n^{-13/12}$ in the translation count costs $13\beta_G/12$. The interval in 1766 and rational logarithm bounds give
$$
                          8.9944<\xi<8.9946<9.
$$
Thus even with $(\ln n)^8$ the right hand side of (3) is $o(W^4/S')$, as needed for 1774 (1).

## 2. Interpolation to every size

Keep the table and $W$ fixed. For $\lfloor X/2\rfloor\le j\le\lceil2X\rceil$ take
$$
 h=2^j,\qquad p=4j+\lceil\log_2 S'\rceil,\quad q=2^p,\qquad
 \log_2 N=2 C_0hW+pS'.
$$
We have $X\le p\le12X,\ q/2<h^4S'\le q$ and $\ln S',\ln W=o(X)$. Consequently
$$
         \log_2 R_j=\log_2(2N/q)\sim2C_0hW,\qquad \log_2 N=o(q)
$$
uniformly. Consecutive logarithms have ratio tending to two and the endpoints straddle $\log_2 R=2^X$. Take $R_j\le R<R_{j+1}$. Then
$$
                       q\asymp(\log_2 R)^4 S'/W^4\asymp G(R).
$$
Take $\lfloor R/R_j\rfloor$ separated translated copies of the sample in 1774. The total size lies in $[Rq/4,Rq/2]$, each test contains at least $q/2$ points and the transversal numbers add to $\Omega(Rq)$. By 1508, Section 6, avoiding collinearities across copies costs an extra $O(\log R)$ bits. This gives a total of at most $C_4G(R)$ bits.

If $b_*<2C_4 G(R)$, choose $R'$ with $G(R')=b_* /(2C_4)$ by eventual continuity and monotonicity. Use the construction at $R'$ with $\lfloor R/R'\rfloor$ separated copies to get $\Omega(Rb_*)$. A large enough $C$ in (1) leaves $b_*/2$ bits for these last translations. $\square$
