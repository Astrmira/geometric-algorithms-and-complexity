# 1237　逐线选位给出的平面弱网下界

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [此前下界](1218_a_dense_two_scale_planar_lower_bound_with_an_integer_bit_budget.md#main) · [上界](1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md#main) · [English proof](#english)

<a id="main"></a>

## 1　结论

$f_2(R)$ 表示有限非空平面点集关于全部凸集的最坏弱 $1/R$ 网大小。$F_2(R,b)$ 限制输入为 $[-2^b,2^b]^2$ 中的整点，两者都允许平面任意刺点。用二进对数，记
$$
 X=\log\log R,\qquad T=\log X,\qquad \eta=\log 3-\frac23,\qquad
 G(R)=\frac{(\log R)^4}{X^2 T^\eta}.
$$

**定理。** 有绝对常数 $C$，对充分大的实数 $R$ 及 $b\ge C\log R$，
$$
  \boxed{\displaystyle
      f_2(R)=\Omega\!\left(\frac{R(\log R)^4}
               {(\log\log R)^2(\log\log\log R)^{\log_2 3-2/3}}\right),
 \qquad F_2(R,b)=\Omega\!\left(R\min\{b,G(R)\}\right).}               \tag{1}
$$
相应整点样本可取无三点共线，大小 $\Theta(R\min\{b,G(R)\})$。测试只需有限个凸多边形，分数横截数至多 $R$，普通横截数至少为所列下界。无位数限制时取 $b$ 充分大即可。

对比 1218，令 $\ell=\log T$，提高因子为 $\ell^{2/3}/(\log\ell)^{\eta-2/3}$，趋于无穷。关键变化是每条原线可在不同位置提供运动所需的比特。这样只按被使用的位置计费，初始段可固定为绝对常数。仍有 [上界](1102_a_three_halves_logarithmic_power_for_weak_nets_in_the_plane.md#main) $O((R\log(2R))^{3/2})$，两边 $R$ 的幂次不同。第 2 问的紧阶没有确定。

<a id="proof"></a>

## 2　参数与证明

在给定 $R$ 后按 [单位置时钟](1235_a_single_position_clock_with_summable_windows_and_no_short_initial_table.md#main) 取 $S,W,B$。令 $m$ 为其每张候选表的长度，所有记录共用同一长度。对
$\lfloor X/2\rfloor\le n\le\lceil2X\rceil$ 的整数取
$$
               h=2^n,\qquad p=4n+\lceil\log S\rceil,\qquad q=2^p .
$$
有 $q/2<h^4 S\le q$ 及 $X\le p\le12X$。由 [逐线选位](1234_selecting_the_first_free_digits_and_separating_their_suffixes_with_one_integer_coordinate.md#main) 用 $Ch$ 个普通坐标、$S$ 个时钟和一个公用整数坐标。这里 $C$ 固定为 [标记定理](1236_marking_a_pencil_after_a_line_dependent_change_of_speed.md#main) 所需整数。点数及门槛为
$$
             \log N(n)=Ch W+mS+2B+1,\qquad R_n=2N(n)/q .
$$
注意时钟支付的是**全部候选位** $m$，取作列的只是其中 $p$ 个自由位。$m=O(X)$，$\log S+\log W=o(X)$，$B\asymp S$，故在整个扫描区间上 $\log R_n\sim Ch W$，相邻对数比趋于二，且 $\log N(n)=o(q)$。端点夹住 $\log R=2^X$。取 $R_n\le R<R_{n+1}$。于是
$$
 \frac{q}{(\log R)^4}\asymp
       \frac S{W^4}\asymp\frac1{X^2 T^\eta}.
$$
由 1236，已有 $N(n)$ 个 $O(q)$ 位一般位置整点，所有半列凸包的横截数为 $\Omega(N(n))$。证明只按 $h^4 S$ 个给定方向计数。虽然一个方向有多种提升速度，1234 证明同一给定方向内的提升实线不交。1235 的短区间比例是在取最大值以后才求和，故不同列的时刻表可以不同。

在两两分离的盒内放 $\lfloor R/R_n\rfloor$ 个整平移副本，测试保留在各自盒内。总点数 $N'$ 在 $Rq/4$ 与 $Rq/2$ 之间，每个测试至少有 $q/2\ge N'/R$ 个点。各盒横截数相加为 $\Omega(Rq)$，给每点权 $2/q$ 总价至多 $R$。为免跨副本共线，逐盒选平移时避开至多 $O((Rq)^3)$ 条直线，来自两旧一点新或一旧两点新。每个预定窗口给出边长大于禁线数的整方格即足够，额外位数 $O(\log(Rq))=O(q)$。

全增益所需位数至多 $c_1G(R)$，增大 $c_1$ 至少为一。若 $b<2c_1G(R)$，取较小的 $R'$ 使 $G(R')=b/(2c_1)$。这对充分大 $R$ 可行，因 $G$ 在尾部连续、严格递增且趋于无穷，$b\ge C\log R$。用 $R'$ 的全增益版本，另作 $\lfloor R/R'\rfloor$ 个分离副本。仍有重性，横截数相加，分数总价至多 $R$。第二次整平移最多另用 $O(\log(RG(R)))\le b/2$ 位，取 $C$ 足够大即可。$\square$

## 3　适用范围

把平面实例放进更高维的一个平面，原测试也都是凸集，所以同一下界适用于 $f_d(R)$，$d\ge2$。若要求测试全维，在正交方向取与一个固定小立方体的积，再把任意横截集投影回原平面即可。这里没有声称这一传递在各维都给出最强的已有下界。

[单首段模型的紧界](1215_the_exact_cost_of_terminal_overlap_in_single_start_prefix_clocks.md#main) 要求统一平移、整段预留和整列覆盖。1234 在一条直线上检验所有位后才选择最早的 $p$ 个自由位，故不满足那一模型的假设。[前缀计数](1214_weighted_endpoint_tables_and_the_sharp_cubic_prefix_norm.md#main) 的指数 $\eta$ 在本构造中仍然出现，它并未给出一般弱网的上界。

<a id="english"></a>

## English proof

Let $f_2(R)$ be the worst minimum size of a weak $1/R$-net for all convex sets on a finite planar sample, and let $F_2(R,b)$ restrict the sample to integer coordinates of absolute value at most $2^b$. Stabbing points are unrestricted. With binary logarithms put $X=\log\log R$, $T=\log X$, $\eta=\log 3-2/3$ and $G(R)=(\log R)^4/(X^2 T^\eta)$. Then
$$
        f_2(R)=\Omega(RG(R)),\qquad
        F_2(R,b)=\Omega(R\min(b,G(R)))\quad (b\ge C\log R).
$$
We obtain finite convex polygon families with fractional transversal number at most $R$ and the stated integral lower bounds. The integer samples can be in general position. The improvement over Note 1218 is a factor $(\log T)^{2/3}/(\log\log T)^{\eta-2/3}$.

For the target $R$ fix the data of Note 1235. Take $h=2^n$, $p=4n+\lceil\log S\rceil$ and $q=2^p$ as $n$ ranges from $\lfloor X/2\rfloor$ to $\lceil 2X\rceil$. Then $q/2<h^4 S\le q$ and $X\le p\le12X$. Notes 1234 and 1236 use $Ch$ ordinary coordinates, $S$ clocks of $m$ candidate bits each and one extra integer coordinate. Thus $\log N(n)=ChW+mS+2B+1$. This counts every candidate bit, although only the first $p$ free bits on each eligible line are used to form a row. Since $m=O(X)$, $B\asymp S$ and $\log S+\log W=o(X)$, we have $\log N(n)=o(q)$ and $\log R_n\sim Ch W$ for $R_n=2N(n)/q$. Choose adjacent indices bracketing $R$. Then
$$
             q/(\log R)^4\asymp S/W^4\asymp1/(X^2T^\eta).
$$
By Note 1236 all half-row hulls in the integer sample require $\Omega(N(n))$ stabbers. Note 1234 gives disjointness of lifted real lines for each prescribed direction, so the varying speeds introduce no factor in the counting argument. The uniform window sum of Note 1235 applies even if the time sets differ from row to row.

Take $\lfloor R/R_n\rfloor$ separated copies. The sample size is between $Rq/4$ and $Rq/2$, so every test contains at least a $1/R$ fraction. Integral costs add and weight $2/q$ per point has total at most $R$. Avoiding collinear mixed triples excludes $O((Rq)^3)$ lines of translations per copy. Separated integer windows of side larger than this number suffice, costing $O(\log(Rq))=O(q)$ extra bits. This proves the bound with at most $c_1G(R)$ bits.

If $b<2c_1G(R)$, first use $R'$ defined by $G(R')=b/(2c_1)$ on the eventually increasing tail. Take $\lfloor R/R'\rfloor$ copies as above, now spending at most $O(\log(RG(R)))\le b/2$ extra bits. This proves the bit-sensitive statement. Embedding in a plane preserves the unrestricted lower bound in every dimension at least two, by projection. These are lower bounds only. The tight order in Handbook Problem 2 remains open.
