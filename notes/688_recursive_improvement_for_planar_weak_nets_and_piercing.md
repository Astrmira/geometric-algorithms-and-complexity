# 688　递归取点改进平面一般凸集弱网与刺穿下界

2026-12-19 · [English proof](#english) · [手册第 47 章第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [两段取点](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#main) · [编号](685_two_injective_height_indices_from_recursive_binary_positions.md#main) · [短区间界](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#main) · [斜率](687_a_small_slope_correction_shared_by_all_coarse_indices.md#main)

<a id="main"></a>

## 1　新的下界

记 $f_2(R)$ 为一般平面凸集的最坏弱 $1/R$ 网大小，点集有限非空，不限制刺点的位置。记 $\log^{(i)} R$ 为以二为底迭代 $i$ 次的对数。取 $L_1=\lceil\log_2\log_2 R\rceil$，$L_{j+1}=\lceil\log_2 L_j\rceil$，在首个 $L_s<n_0$ 处停止，$n_0$ 同 685。置
$$
       \Phi(R)=\frac{(\log R)^4}
                          {\prod_{j=1}^{s} L_j^{\,9/4^j}} .
$$

**定理 1。** 对充分大的实数 $R$，
$$
                  \boxed{\displaystyle f_2(R)=\Omega(R\Phi(R)).}   \tag{1}
$$
分母前三个幂次依次为 $9/4,9/16,9/64$，分别作用于二重、三重、四重对数。特别地，对每个固定 $\epsilon>0$，
$$
 f_2(R)=\Omega_\epsilon\!\left(
   \frac{R(\log R)^4}
        {(\log\log R)^{9/4}(\log\log\log R)^{9/16+\epsilon}}\right).
$$
与 [684](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#main) 相比又多出 $(\log^{(3)}R)^{7/16+o(1)}$ 倍。仍可取 $\Theta(R\Phi(R))$ 个一般位置整点，每坐标 $O(\Phi(R))$ 位，只用有限个凸多边形。[一般上界](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main)与此仍有多项式差距。

本证明沿用 [293 的行列式](293_four_direction_indices_in_planar_weak_nets.md#map)和 [Keller 的分方向取点与短区间计数](https://hexagonmath.org/pdf/2612.03333v1#page=2)。在此基础上，递归使用整份子表。斜率项和截距项各有自己的无碰撞编号。两项接近时才读取附加的固定十六位。

<a id="prune"></a>

## 2　先处理四个粗指标

按 685–687 取 $h=2^n$，$g=g(n)$，方向数 $D=h^4g$，$p=\lceil\log_2 D\rceil$，$q=2^p$。则 $4n\le p\le6n$，$D\le q<2D$。每列取所有半数子集的像凸包。

按 [681 §2](681_marking_unequally_spaced_rows_by_two_slope_references.md#proof) 处理一般投影和小弯曲。至多两列包含同一刺点时全标。否则取公共源点和公共的 $U,V$，每个出现方向只需标记距相应时刻中心至多 $\sqrt{R_v}$ 的项，其中
$$
                         0\le R_v=(V-m_vU)/E_v\le1 .
$$
下文用 686 的区间界直接计数。

保留出现的最大两个 $e$，再在各保留的 $e$ 内保留最大的两个 $\ell$，不足两个时全保留。丢弃其他值时从两个保留值各选一条作参考。由 $|F|\le16g$ 和 687 式 (3)，第一轮参考与被弃方向的高度比至多 $8\cdot 2^{32g} H^{-(15h+1)}$，斜率外推系数至多 $H^{5h+1}$。第二轮相应的界为 $8\cdot2^{32g}/H$ 和 $2$。由 [681 式 (5)](681_marking_unequally_spaced_rows_by_two_slope_references.md#two)，两轮被弃方向的 $R_v$ 都小于 $2^{-4g}/4$。按 686 的间距，每条至多一项，合计至多 $D$。

<a id="charge"></a>

## 3　高度的两种编号

剩余至多四组，每组固定 $\ell,i,j,k$。先说明一条计数规则。若一批出现方向各有互异的整数编号 $j_v\in[0,48g]$，且
$$
                            R_v\le C 2^{-j_v},                    \tag{2}
$$
则标记总数为 $O_C(q)$。确实，半径至多 $\sqrt C\,2^{-j_v/2}$，用 $\max(0,\lfloor j_v/2-\log_2(\max(1,\sqrt C))\rfloor)$ 代入 [686 式 (2)](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#main)。各半径档重复 $O_C(1)$ 次，均在求和范围内。

记 $\mu_v=L_*2^J$。由 687，$\mu_v/2<m_v<2\mu_v$。若 $U=V=0$，每方向至多标一项。否则将每组如下划分。

**截距占优，$|V|\ge4\mu_v|U|$。** 残差的绝对值介于 $|V|/2$ 与 $2|V|$。取本类出现的最小 $F_0$，由 $R_{v_0}\le1$ 和 687 式 (3) 得 $R_v\le32\cdot2^{F_0-F}$。以 $F-F_0$ 用 (2)。

**斜率占优，$\mu_v|U|\ge4|V|$。** 残差的绝对值介于 $\mu_v|U|/4$ 与 $3\mu_v|U|$。取本类出现的最小 $I_0$，其中 $I=F-J$，得到 $R_v\le96\cdot2^{I_0-I}$。以 $I-I_0$ 用 (2)。两个编号的单射性由 [685 式 (3)](685_two_injective_height_indices_from_recursive_binary_positions.md#main) 保证，且 $|F|\le16g,\ |J|\le8g$。

**余下方向。** 两个量都非零，$\mu_v$ 在一个端点比为十六的区间内，故只需处理至多五个整数 $J$。分别固定 $J$。按 [687 §3](687_a_small_slope_correction_shared_by_all_coarse_indices.md#prefix) 的十六位编号逐位分组，在每个共同前缀内留下下一位最小的两个已出现值。用这两个子组各一条参考，第二条记为 $v_2$。每个更大子组中的方向由斜率外推满足
$$
                   R_v\le2\cdot8\cdot8\cdot 2^{F_{v_2}-F_v}.
$$
本处处理的所有方向以 $F_v-F_{v_2}$ 用 (2)。两个留下的子组分别继续，缺少两个子组时无需参考。内部节点少于 $2^{16}$，叶至多 $2^{16}$ 个，每叶只剩一条记录。总标记为 $O(q)$，常数不依赖递归深度。

<a id="count"></a>

## 4　一般门槛和整数点

由 [686 §3](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#cover)，每方向覆盖固定正比例的标号，列数至少 $\delta ND/q$。每列上的标记并必须超过 $q/2$ 项，故每份 $N$ 点构造的刺穿数为 $\Omega(N)$。每点赋权 $2/q$ 给出总量 $R_n=2N/q$ 的分数横截。

现有 $\log R_n=\Theta(hn)$。取 $R_n\le R$ 的最大 $n$，则 $\log R=\Theta(hn)$ 且 $L_1\asymp n$。[685 式 (5)](685_two_injective_height_indices_from_recursive_binary_positions.md#size) 给出
$$
    q\asymp h^4 g(n)\asymp
        \frac{(\log R)^4}{L_1^4} g(L_1)\asymp\Phi(R).
$$
在不交方盒内取 $\lfloor R/R_n\rfloor$ 份，查询仍重，总量为 $\Theta(Rq)$，刺穿数逐份相加，得 (1)。

[684 §5](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#precision) 的位数论证在此可直接使用。具体地，$\log_2 H=4096g$、$\omega=O(h^4)$、普通坐标数位及所有时钟的小数位为 $O(g)$。修正项也是二进有理数，位数 $O(g)$。故统一的初始位数参数为 $B_0=h^4g$。清分母的余量至少 $2^{-O(B_0)}$，只需避开总次数 $2^{O(hn)}$ 的多项式乘积。先选线性投影，再选弯曲幅度和二次项，保持空交与 687 式 (3) 并使三点不共线。统一缩放及分离平移完成整点构造。若允许 $b\ge C\log R$ 位，另加 $q_n\le c b$ 条件取最大 $n$，由 $g(n+1)\asymp g(n)$ 还得 $\Omega(R\min\{b,\Phi(R)\})$。

[整数与有理数复算](../experiments/verify_recursive_time_codes.py)检查 117,265 条缩小参数的递归记录、605 个多层保留段、410 项短区间最大值、10 项覆盖乘积、840 次修正项展开、630 次前缀斜率比和 2,926 项主项比较，另计 44 个近抵消样本。三组偶数进制反例都使第二个模编号只取到一半的剩余类。

<a id="english"></a>

## English proof

Let $f_2(R)$ be the worst size of a weak $1/R$-net for general planar convex sets on finite nonempty samples. Put $L_1=\lceil\log_2\log_2 R\rceil$, $L_{j+1}=\lceil\log_2 L_j\rceil$ until the first $L_s<n_0$ with the cutoff of 685. Then
$$
    f_2(R)=\Omega(R\Phi(R)),\qquad
    \Phi(R)=\frac{(\log R)^4}{\prod_{j=1}^{s}L_j^{9/4^j}} .
$$
The first three denominator exponents are $9/4,9/16,9/64$ on the second, third and fourth iterated logarithms. In particular the lower bound holds with denominator $(\log\log R)^{9/4}(\log\log\log R)^{9/16+\epsilon}$ for any fixed $\epsilon>0$, with constant depending on $\epsilon$. The gain over [684](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#english) is $(\log\log\log R)^{7/16+o(1)}$. We use the determinant of [293](293_four_direction_indices_in_planar_weak_nets.md#english) and direction-dependent times and interval counting as in [Keller](https://hexagonmath.org/pdf/2612.03333v1#page=2). A polynomial gap to the general upper bound remains.

Use [685](685_two_injective_height_indices_from_recursive_binary_positions.md#english), [686](686_uniform_interval_counts_and_coverage_through_every_time_scale.md#english) and [687](687_a_small_slope_correction_shared_by_all_coarse_indices.md#english) with $h=2^n$, $g=g(n)$, $D=h^4g$ directions, $p=\lceil\log_2 D\rceil$, $q=2^p$. Thus $4n\le p\le6n$ and $D\le q<2D$. Take the convex hull of the image of every half-row. For a piercing point in at most two full hulls mark everything on them. Otherwise obtain the common source point and $U,V$ as in [681](681_marking_unequally_spaced_rows_by_two_slope_references.md#english). It suffices to mark all times within radius $\sqrt{R_v}$ of the corresponding centre where $0\le R_v=(V-m_vU)/E_v\le1$.

Keep the two largest present $e$ and within each the two largest present $\ell$, keeping all if fewer occur. To discard other values take one reference in each of the two retained values. Since $|F|\le16g$, the first round has reference-to-discarded height ratio at most $8\cdot2^{32g}H^{-(15h+1)}$ and extrapolation coefficient at most $H^{5h+1}$. The second has bounds $8\cdot2^{32g}/H$ and $2$. By (5) of 681 every discarded $R_v$ is below $2^{-4g}/4$. The spacing from 686 gives at most one mark per such row, at most $D$ in total.

In each of the at most four surviving coarse groups we use the following rule. If distinct integers $j_v\in[0,48g]$ satisfy $R_v\le C2^{-j_v}$, the cost is $O_C(q)$. Indeed apply the interval sum of 686 at $\max(0,\lfloor j_v/2-\log_2(\max(1,\sqrt C))\rfloor)$. Each scale occurs $O_C(1)$ times and all lie in the summation range.

Set $\mu_v=L_*2^J$, so $\mu_v/2<m_v<2\mu_v$. If $U=V=0$, mark at most one per direction. Otherwise split each group.

* For $|V|\ge4\mu_v|U|$ the absolute residual lies between $|V|/2$ and $2|V|$. Taking the smallest present $F_0$ in this class and using $R_{v_0}\le1$ gives $R_v\le32\cdot2^{F_0-F}$. Use $F-F_0$ in the rule.
* For $\mu_v|U|\ge4|V|$ the absolute residual lies between $\mu_v|U|/4$ and $3\mu_v|U|$. Take the smallest present $I_0$ for $I=F-J$ in this class. Then $R_v\le96\cdot2^{I_0-I}$. Use $I-I_0$. Both indices are injective by 685 and $|F|\le16g$, $|J|\le8g$.
* In the remaining case both quantities are nonzero and $\mu_v$ varies in an interval of ratio sixteen. There are at most five possible $J$. Fix each one and group by the sixteen rank digits of 687. At each retained prefix keep the two smallest present next digits. For larger children use one reference in each kept child, with second reference $v_2$. The common-prefix slope bound and interpolation give $R_v\le2\cdot8\cdot8\cdot2^{F_{v_2}-F_v}$. Use the rule with $F_v-F_{v_2}$ for all directions charged here. Continue inside both retained children. With fewer than two children no reference is needed. There are fewer than $2^{16}$ internal nodes and at most $2^{16}$ leaves, each with one record.

The total is $O(q)$ independent of recursion depth. By 686 there are at least $\delta ND/q$ rows. The marks of a transversal cover more than half of each row, proving a piercing lower bound $\Omega(N)$ on one copy. Weight $2/q$ per label gives a fractional transversal of weight $R_n=2N/q$.

Take the largest $n$ with $R_n\le R$. Since $\log R_n=\Theta(hn)$, we have $\log R=\Theta(hn)$ and $L_1\asymp n$. By (5) of 685,
$$
          q\asymp h^4g(n)\asymp (\log R)^4 g(L_1)/L_1^4
                                      \asymp\Phi(R).
$$
Use $\lfloor R/R_n\rfloor$ copies in disjoint boxes. Tests remain heavy, costs add and the total sample size is $\Theta(Rq)$.

For integer points in general position apply [684 §5](684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#precision) with $B_0=h^4g$. Indeed $\log_2 H=4096g$, $\omega=O(h^4)$, the ordinary positions and clock precisions are $O(g)$, and the new correction terms use $O(g)$ dyadic bits. After clearing denominators the margins are at least $2^{-O(B_0)}$. Excluded polynomials have total degree at most $2^{O(hn)}$. Choose the linear projection, bending amplitude and quadratics in that order, preserving the empty intersections and (3) of 687 while avoiding collinear triples. Common scaling and separated translations yield $O(\Phi(R))$ bits per coordinate. With $b\ge C\log R$ bits also impose $q_n\le c b$ in the maximal choice of $n$. Since $g(n+1)\asymp g(n)$ this gives $\Omega(R\min\{b,\Phi(R)\})$.

[Exact checks](../experiments/verify_recursive_time_codes.py) include 117,265 reduced-parameter records, 605 multilevel reservations, 410 interval maxima, 10 coverage products, 840 expansions, 630 prefix comparisons, 2,926 dominant-term comparisons and 44 near cancellations. Three even-radix examples attain only half of the residues for the second index.
