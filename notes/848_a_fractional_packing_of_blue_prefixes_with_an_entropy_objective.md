# 848　未对齐端的前缀分数装填与一个精确熵公式

2026-12-19 · [English proof](#english) · [第一道分隔](847_a_cutting_bound_by_the_first_separator_seen_from_each_unaligned_end.md#main) · [按实际交线计费](827_the_sharp_three_dimensional_bound_with_bounded_cycle_rank_per_component.md#main)

<a id="main"></a>

## 1　给每道红接触一份非负强度

固定 847 的原样本和全部费用。写 $P_{aj}=\{c_{a1},\ldots,c_{aj}\}$，$1\le j\le w_a$。用自然对数和
$$
           h_j=\log^4(1+j)-\log^4 j>0 .
$$
每个前缀保留自己的身份。对各红接触取 $u_c\ge0$，独立以概率 $1-e^{-u_c}$ 选入 $F$。令
$$
 D=\min_{u\ge0}\left\{\sum_c L(c)u_c+
                    \sum_{a,j}h_j\exp\left(-\sum_{c\in P_{aj}}u_c\right)
                                                    \right\}.     \tag{1}
$$
由于 $L(c)\ge1$，最小值达到。即使没有非空前缀也使用这个约定。

**定理 1。** 847 式 (1) 的方括号最小值不超过 $D$，且有
$$
  \boxed{D=\max\ \sum_{a,j} x_{aj}\left(1+\log\frac{h_j}{x_{aj}}\right)}
                                                                    \tag{2}
$$
其中 $0\le x_{aj}\le h_j$，零项取零，约束为
$$
                     \sum_{a,j:c\in P_{aj}}x_{aj}\le L(c)
                               \qquad\text{对每道红接触 }c .        \tag{3}
$$

**证明。** 前缀中无一道入选的概率正是 (1) 中的指数项。对每一头从 $j=1$ 加到第一道入选以前，增量 $h_j$ 之和为 $\Phi(g_a(F))$。又 $1-e^{-u_c}\le u_c$。故期望给出第一项结论。

对于 $s\ge0$，$h>0$，
$$
              he^{-s}=\max_{0\le x\le h}x(1+\log(h/x)-s),
$$
在 $x=he^{-s}$ 取等。逐项代入，并用 (3)，知右侧可行值不超过 $D$。反过来，在 (1) 的极小点取
$$
                        x_{aj}=h_j e^{-\sum_{c\in P_{aj}}u_c}.
$$
每个坐标向右的导数非负，正坐标的导数为零。这恰给出 (3) 及在 $u_c>0$ 处的等号。把这些等号代回即得 (2)。$\square$

式 (2) 精确对应连续目标 (1)。对于原来的离散选缝费用，先使用了独立选择和 $1-e^{-u}\le u$，没有断言两者最优值相等。

<a id="linear"></a>

## 2　一个线性目标足够

令 $B$ 为同一可行域上
$$
               \max\sum_{a,j} x_{aj}\log(2+\log(1+j)).
$$

**推论 2。** 有 $D\le C|\mathcal U|+6B$。因而若对实际样本 $\mathbb E B=O(N)$，即可得到三维目标阶切割。

**证明。** 在上面的单变量公式取 $s=6\log(2+\log(1+j))$，得到
$$
    x_{aj}(1+\log(h_j/x_{aj}))
       \le 6x_{aj}\log(2+\log(1+j))
                   +\frac{h_j}{(2+\log(1+j))^6}.
$$
由中值定理 $h_j\le4\log^3(1+j)/j$，最后一项对正整数 $j$ 可和。在每个原未对齐端付一次常数即可。用 $\mathbb E|\mathcal U|=O(N)$ 及 847。$\square$

还可以把 $L(c)$ 换成 827 的路径总权上界，放宽 (3)。要用这种放宽证明上界，就必须对放宽后的每份可行装填给出估计。

<a id="english"></a>

## English proof

Fix the sample and charges of 847. Keep separate identities for prefixes $P_{aj}=\{c_{a1},\ldots,c_{aj}\}$ and put $h_j=\log^4(1+j)-\log^4 j$. Use nonnegative rates $u_c$ and independent choices of probability $1-e^{-u_c}$. The minimum $D$ in (1) is attained since $L(c)\ge1$.

**Theorem.** The minimum discrete charge in 847 is at most $D$. The latter equals the maximum of $\sum_{a,j}x_{aj}(1+\log(h_j/x_{aj}))$ subject to $0\le x_{aj}\le h_j$ and $\sum_{a,j:c\in P_{aj}}x_{aj}\le L(c)$ for every red contact. Terms at zero are zero.

The exponential in (1) is the probability that the prefix receives no choice. Summing the increments up to the first selection gives precisely $\Phi(g_a(F))$. Also $1-e^{-u_c}\le u_c$. Taking the expectation gives the first claim.

For $s\ge0$, the maximum of $x(1+\log(h/x)-s)$ on $[0,h]$ is $he^{-s}$ at $x=he^{-s}$. Apply this identity and the capacity constraints for one direction. At an optimizer of (1) set $x_{aj}=h_j\exp(-\sum_{c\in P_{aj}}u_c)$. The one-sided derivatives are nonnegative and vanish on positive coordinates. This is exactly feasibility and equality of the capacity constraints where $u_c>0$. Substitution proves equality in (2). This equality concerns the continuous objective, with only an upper bound for the discrete cost. $\square$

**Corollary.** On the same feasible set let $B$ maximize $\sum_{a,j} x_{aj}\log(2+\log(1+j))$. Then $D\le C|\mathcal U|+6B$. In the scalar identity take $s=6\log(2+\log(1+j))$. The remainder $h_j/(2+\log(1+j))^6$ is summable in $j$ since $h_j\le4\log^3(1+j)/j$. Charge it once per original unaligned end. Consequently $\mathbb E B=O(N)$ suffices for the three-dimensional target by 847. One may increase each capacity to the path load of 827 for a stronger sufficient condition. $\square$
