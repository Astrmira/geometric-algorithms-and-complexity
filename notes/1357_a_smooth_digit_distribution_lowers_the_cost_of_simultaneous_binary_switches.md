# 1357　用平滑的数位分布降低同步二元切换的代价

2026-12-24 UTC · 手册第 2 问 · [切换](1348_binary_switches_produce_dense_pencils_at_many_lacunary_abscissae.md#switch) · [整数阶梯](1352_internal_prefix_lines_and_the_exact_packing_staircases_away_from_their_jumps.md#main) · [上界](1350_the_shared_mass_in_a_shifted_tree_gives_the_sharp_exponent_for_horizontal_exclusion.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同时切换只付平方根

采用 1352 的极值量。给整数 $h,L\ge1$，若
$$
                     M\ge(C L\sqrt h)^h,                            \tag{1}
$$
则 $P_0(M,L),P_1(M,L)\ge 2^{h-1}$。第 1 类的两张非横表可为任意有限表。与 1348 每位用 $O(hL)$ 个符号相比，此处只需 $O(\sqrt h L)$ 个。这里按标号分别限制横表，没有把结论加强到无权总预算。

**证明。** 取 $K=4L,\ U=\lceil16 K\sqrt h\rceil$，用 1348 的全部 $(2U)^h$ 条线。每位有变量和常数两种选择，指数为 $0,\ldots,U-1$。以
$$
       f(v)=\sqrt{2/(U+1)}\,\sin(\pi(v+1)/(U+1)),\qquad
       p(v)=f(v)^2
$$
在这些整数上给出概率，外面延拓为零。由正弦加法公式和边界零值，
$$
 \sum f^2=1,\qquad \sum (f(v)-f(v-1))^2=2-2\cos(\pi/(U+1)).
$$
用 $\tau_k$ 表示整数平移 $k$，三角不等式给出
$$
                   \|f-\tau_k f\|_2\le \pi k/(U+1)
                         \quad(1\le k\le K).                        \tag{2}
$$

先独立均匀选 $k$ 和类型串 $\sigma\in\{0,1\}^h$，变量记 1，常数记 0。各指数独立依 $p$ 选，所得字与 $k$ 独立，故横表命中率至多 $1/4$。在 $x=2^k$ 处，各实际输出指数为 $z_j=v_j+k\sigma_j$。比较另一试验，保持 $k,\sigma$ 的分布，但令输出指数 $z_j$ 直接独立依 $p$ 选，再令 $v_j=z_j-k\sigma_j$，越界算失败。

给定 $k,\sigma$，两个输出分布的平方根内积是一维内积的乘积，所有因子在 $[0,1]$。由 $1-\prod b_j\le\sum(1-b_j)$ 及 (2)，平方根向量的二范数距离至多 $\sqrt h\,\pi K/(U+1)<1/4$。全变差距离不超过此值，因为 $\sum|r^2-s^2|/2\le\|r-s\|_2\|r+s\|_2/2$。故第二个试验同时合法且避开横表的概率至少 $1/2$。在第二个试验中给定 $k,z$ 后，类型串仍独立均匀。因此有固定 $k,z$ 使至少 $2^{h-1}$ 个类型串成功。

这些成功的线在同一个点相交，斜率不同。轻微提高纵坐标得到第 1 类，理由同 1348。$\square$

<a id="balance"></a>

## 2　同时预算的次项

设 $F(M)$ 是使表长和剩余装填数均不超过同一整数的最小预算，取 1352 的任一类。写 $a=\log 2,\ V=\log M$。由 (1) 取 $L=2^{h-2}$，当 $h$ 是满足 $(C2^h\sqrt h)^h\le M$ 的最大正整数时，大 $M$ 下有 $F(M)>2^{h-2}$。用相邻整数比较
$$
                         a h^2+\tfrac12 h\log h+O(h)
$$
与 $V$，得
$$
       \log F(M)\ge\sqrt{aV}-\tfrac18\log V-O(1).                    \tag{3}
$$
具体地，取 $h=\lfloor\sqrt{V/a}-(\log V)/(8a)-C_0\rfloor$，二次项中的 $-\sqrt{V/a}\log V/4$ 抵消第二项的主校正，余下 $O(\sqrt V)$ 由足够大的 $C_0$ 支付。第 2 类用分离推出不交。由 1350 三类均有 $\log F(M)\le\sqrt{aV}+O(\log V)$。这里没有确定次项的精确系数。

<a id="english"></a>

## English proof

For the individual-list model of 1352, at least $2^{h-1}$ distinct slopes can survive at one common point whenever $M\ge(C L\sqrt h)^h$. Use the words of 1348 with $K=4L$, $U=\lceil16K\sqrt h\rceil$. On $0,\ldots,U-1$ use the probability $p=f^2$ with $f(v)=\sqrt{2/(U+1)}\sin(\pi(v+1)/(U+1))$, extended by zero. The squared distance from $f$ to its unit translate equals $2-2\cos(\pi/(U+1))$, by the sine addition formula. Translation by $k$ costs at most $\pi k/(U+1)$ in Euclidean norm.

Choose $k$ uniformly in $1,\ldots,K$ and a uniform binary word $\sigma$, with 1 denoting a variable digit. Independently take all exponents $v_j$ with law $p$. The word is excluded with probability at most $1/4$. Its output exponents at $x=2^k$ are $z_j=v_j+k\sigma_j$. In a second experiment take instead the $z_j$ independently with law $p$ and set $v_j=z_j-k\sigma_j$, counting invalid indices as failures. Conditional on $k,\sigma$, the affinities of the coordinate laws multiply. By $1-\prod b_j\le\sum(1-b_j)$ the Euclidean distance of the square roots of the joint laws is at most $\sqrt h\,\pi K/(U+1)<1/4$. Total variation is no larger by Cauchy–Schwarz. Thus the second experiment succeeds with probability at least half. For fixed $k,z$ in that experiment the word of types remains uniform, so for some $k,z$ at least $2^{h-1}$ choices succeed. They give distinct slopes through a common point. A small upward motion handles the other two versions. For the balanced budget put $L=2^{h-2}$ and use the value of $h$ following (3), giving (3) in all three cases. $\square$
