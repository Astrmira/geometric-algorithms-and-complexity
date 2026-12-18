# 511　弦长跨过任意多尺度时，只追踪最晚起点和最早终点

2026-12-18 · [English proof](#english) · [二阶导数比有界](510_linear_lower_envelopes_of_parabola_chords.md#main) · [代数弧的分段](512_power_intervals_and_the_two_logarithmic_exceptions_on_algebraic_graphs.md#main)

<a id="main"></a>

## 1　幂函数控制二阶导数就够了

设 $I\subset(0,\infty)$ 为区间。设 $p\ne -1,-2$，$\lambda>0$，并记
$$
 T=2+|p|+|p+1|^{-1}+|p+2|^{-1}.
$$

**定理 1。** 若 $f\in C^2(I)$ 满足
$$
                   \lambda t^p\le f''(t)\le 2\lambda t^p ,
$$
则任意 $n$ 条两端在其图上的弦，其下包络复杂度为 $O(T^2 n)$。允许横坐标任意接近零或任意大。

横轴平移或反射不改变结论。只要控制包含全部端点的紧区间，故以下把 $f''$ 在其余正半轴上延长为 $\lambda t^p$，接点容许跳跃。积分两次与原图至多相差一个仿射函数。若端点重复，可先扰动再按 [510 §5](510_linear_lower_envelopes_of_parabola_chords.md#limits) 取回。

<a id="power"></a>

## 2　先减去一条直线

放 $q=p+2$，$c=\lambda/|q(q-1)|$。可从 $f$ 减去一条仿射函数，得到 $F$ 满足
$$
          c t^q\le |F(t)|\le 2c t^q,\qquad
          \operatorname{sgn}F=\operatorname{sgn}\big(q(q-1)\big).
                                                                    \tag{1}
$$
在 $q>1$ 时用 $\int_0^t(t-s) f''(s)\,ds$，在 $q<0$ 时用 $\int_t^\infty (s-t) f''(s)\,ds$。在 $0<q<1$ 时用
$$
               F(t)=-\int_0^t s f''(s)\,ds-t\int_t^\infty f''(s)\,ds .
$$
三式均收敛且在原区间内部的二阶导为 $f''$。核不变号，直接积分幂函数便得 (1)。各弦同时减去同一仿射函数，比较不变。

<a id="short"></a>

## 3　短弦按相邻档相加

以 $\delta=1+1/T$，用 $[\delta^j,\delta^{j+1})$ 分档。弦横区间记为 $[a,b]$。若 $b/a\le\delta^2$，按 $a$ 的档分组。组内全部端点在连续三档，二阶导数最大最小比至多 $2\delta^{3|p|}\le 2e^3$。由 510 各组的包络长度之和为 $O(n)$。每个位置至多有三组在场，按各档端和组内包络分点合并，仍为 $O(n)$。只用到的档及它们紧邻的常数个档才需记入。

以下只看 $b/a>\delta^2$ 的长弦。建两张分组表，一张按 $a$ 所在档，一张按 $b$ 所在档。每组所有弦都经过同一条竖线，分别取起点档的右边或终点档的左边。分线两侧分别用 510 §3 的单侧序列界，因此两张表的各组下包络长度总和仍是 $O(n)$。

<a id="active"></a>

## 4　每个端点间隔只需固定数量的候选组

在不含端点的一个开间隔中，只要有长弦在场，令
$$
      A=\max_{\text{在场长弦}}a,\qquad B=\min_{\text{在场长弦}}b .
$$
在 $A\le t\le B$ 上比较**这份固定名单**。以下 $\ell_{ab}$ 表示 $F$ 的相应弦线。

* 若 $q>1$，用 $s^q\le s B^{q-1}$ 比较终点为 $B$ 的弦，其高度至多 $2ct B^{q-1}$。若获胜弦满足 $a\le t/2$，则其终点系数 $(t-a)/(b-a)\ge t/(2b)$，故高度至少 $ct b^{q-1}/2$。所以它必有 $b\le 4^{1/(q-1)}B$。否则 $a>t/2\ge A/2$。
* 若 $q<0$，起点为 $A$ 的弦高度至多 $2c A^q$。若获胜弦满足 $b\ge2t$，起点系数至少 $1/2$，故 $a\ge A/4^{1/|q|}$。否则 $b<2t\le 2B$。
* 若 $0<q<1$，取最小等于使 $-\ell_{ab}$ 最大。由 $s^q\ge a^q,\ s^q\ge s b^{q-1}$ 在 $[a,b]$ 上成立，以及 $(t-a)/(b-a)\le t/b$，得到
  $$
        c\max(a^q,t b^{q-1})\le -\ell_{ab}(t)
                         \le 2c(a^q+t b^{q-1}).
  $$
  最大值至少为 $c\max(A^q,t B^{q-1})$。所以获胜弦满足 $a\ge A/4^{1/q}$ 或 $b\le 4^{1/(1-q)}B$。

每种情形只需起点在 $[4^{-T}A,A]$ 或终点在 $[B,4^T B]$ 的档，至多 $O(T^2)$ 组。**这些档对整个端点间隔相同**，而且若名单固定，上述比较在整段公共定义域都成立。

把所有原端点、两张表的全部组内包络分点合在一起，只有 $O(n)$ 个位置。相邻位置之间，每个选中组提供一条直线或为空，$O(T^2)$ 条完整直线的最小值至多有 $O(T^2)$ 片。合并短弦和长弦的两张包络，得到定理。$\square$

当 $p$ 接近 $-1$ 或 $-2$ 时，(1) 中的仿射归一化会失去统一性。下一篇在代数图上直接限制这两类区间所能跨越的档数。

<a id="english"></a>

## English proof

### Only two moving endpoints are needed for long chords

**Theorem.** Suppose $\lambda t^p\le f''(t)\le2\lambda t^p$ on an interval of the positive axis, with $\lambda>0$ and $p\ne-1,-2$. Put $T=2+|p|+1/|p+1|+1/|p+2|$. The lower envelope of any $n$ chords has complexity $O(T^2 n)$, independent of the spread of their endpoints.

**Affine normalization.** Work on a compact subinterval containing the data and set $g=f''$ there, extending it by $\lambda t^p$ elsewhere on the positive axis. With $q=p+2$ and $c=\lambda/|q(q-1)|$ use
$$
 F(t)=
 \begin{cases}
 \int_0^t(t-s)g(s)\,ds & q>1,\\
 \int_t^\infty(s-t)g(s)\,ds & q<0,\\
 -\int_0^t s g(s)\,ds-t\int_t^\infty g(s)\,ds & 0<q<1.
 \end{cases}
$$
All integrals converge. On the data interval $F$ differs from $f$ by an affine function. The kernels have fixed sign so $ct^q\le |F(t)|\le 2ct^q$ and $F$ has the sign of $q(q-1)$. All comparisons between chords are unchanged.

**Static groups.** Use multiplicative bins with ratio $\delta=1+1/T$. Group chords on $[a,b]$ with $b/a\le\delta^2$ by the bin of $a$. Each group has all endpoints within three bins and second derivative ratio at most $2e^3$. By [510](510_linear_lower_envelopes_of_parabola_chords.md#english) their group envelopes have total length $O(n)$. At most three groups occur at any position, so merging still costs $O(n)$. For longer chords use two tables grouped by the bin of $a$ and of $b$ respectively. Within any group all intervals have a common abscissa at the inner edge of the bin. On each side of it one gets a linear envelope by the one-sided argument in 510. Both tables together have linear total envelope length.

**Moving groups.** Between consecutive endpoints let $A$ be the latest start and $B$ the earliest finish of the active long chords, skipping empty gaps. Compare this fixed family anywhere in $[A,B]$.

* For $q>1$ the chord ending at $B$ costs at most $2ct B^{q-1}$ by $s^q\le s B^{q-1}$ on its interval. A winner starting at $a\le t/2$ has height at least $ct b^{q-1}/2$ from its right endpoint alone. Thus $b\le 4^{1/(q-1)}B$ or $a>A/2$.
* For $q<0$ the chord starting at $A$ costs at most $2cA^q$. A winner ending at $b\ge 2t$ has left weight at least $1/2$, so $a\ge A/4^{1/|q|}$ or $b<2B$.
* For $0<q<1$ maximize the negated chord height. It lies between $c\max(a^q,t b^{q-1})$ and $2c(a^q+t b^{q-1})$ by interpolating at the two ends, using $(t-a)/(b-a)\le t/b$. The best value is at least $c\max(A^q,t B^{q-1})$. A winner has $a\ge A/4^{1/q}$ or $b\le 4^{1/(1-q)}B$.

Only bins meeting $[4^{-T}A,A]$ in the first table or $[B,4^T B]$ in the second are needed. These $O(T^2)$ groups are fixed throughout the gap. The input endpoints and all group envelope breakpoints give $O(n)$ subintervals. On each, the selected groups contribute at most $O(T^2)$ affine functions defined throughout, whose minimum has at most that many pieces. Merge this envelope with the short-chord envelope. Degeneracies follow as in 510. $\square$
