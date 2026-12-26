# 1722　按分母组数关联，射影整数像的维数门槛提高到 $61/301$

2026-12-26 UTC · 手册第 2 问 · [共同单位](1714_a_common_logarithmic_unit_for_horizontal_gaps_and_repeated_heights.md#main) · [同一外弦](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#main) · [和差矩界](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main) · [有限核验](../experiments/handbook_20261223/denominator_group_incidence.py) · [English proof](#english)

<a id="main"></a>

## 1　结果

设 $\mu$ 是平面有限支撑概率，$\delta>0$ 固定。去掉总质量至多 $R^{-\delta}$ 的点后，余点有同一矩阵 $T$ 给出的表示
$$
       (p,1)=Tz_p/d_p,\qquad d_p\ne0,\qquad
             z_p\in[-H,H]^q\cap\mathbb Z^q,\quad H\ge1,\ q\ge2 .
$$
**定理 1。** 若 $q^{301/122}\log(2qH)\le R^{1/2-\delta}$，则 $\mu$ 对所有凸集有大小 $O_\delta(R^{3/2-c_\delta})$ 的弱 $1/R$ 网，其中 $c_\delta>0$。特别地，若 $H\le R^{O(1)}$，维数条件可取
$$
                          \boxed{q\le R^{61/301-\delta}} .
$$
原门槛为 $29/144$，相差 $55/43344$。不要求控制横距比。任意点集的上界仍见 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main)。

我们证明有序表上的必要条件。用 [1714 的严格凹表](1714_a_common_logarithmic_unit_for_horizontal_gaps_and_repeated_heights.md#main)，指定 $m^{4-o(1)}$ 条旗，所涉标号都有上述表示。以下对数用二进制。

**定理 2。** 有
$$
                         q^{301/122}\log(2qH)\ge m^{1-o(1)}.          \tag{1}
$$
证明只在第一轮历史分批中取外弦。即使分母总组数很多，关联估计仍给出每条保留行后半段实际能用的组数。下文还保留按有效组数计的形式。

## 2　分组后长行一定见到多少组

可设 $q\le m^{1/2}$，否则 (1) 已满足。由 1714 保留 $m^{4-o(1)}$ 条指定旗，取 $W\ge(\log m)^4$，使同行横距大于 $2^{-W}$，每点任一长 $W$ 的窗口内只出现 $m^{o(1)}$ 次对数高度。置
$$
   V=\max(W,\lceil\log(2qH)\rceil),\qquad
                            j(p)=\lfloor\log|d_p|/V\rfloor .
$$
按 [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main)，组号共 $O(q)$ 个。

先按每个组的不同标号数分二进档，再对每个非空的行与组的交集，按其中的旗数分二进档。固定这样的两档，使所留旗数 $I=m^{4-o(1)}$，因为只有 $O(\log^2 m)$ 种档对。设仍在使用的组有 $b$ 个，最初各有 $[P,2P)$ 个标号，所选行组交各有 $[s,2s)$ 条旗。有 $bP\le m^{3+o(1)}$。设组 $g$ 用了 $L_g$ 行。由 [1662 引理 1](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) 分别在这些矩形中计旗，得
$$
 \begin{aligned}
  \sum_g L_g&\le I/s,\qquad \sum_g L_g\le b m^{3+o(1)},\\
  I&\lesssim P^{2/3}\sum_g L_g^{2/3}+bP+\sum_g L_g\\
   &\lesssim P^{2/3} b^{1/3}(I/s)^{2/3}+o(I)
 \end{aligned}
$$
其中线性项用 $b\lesssim q\le m^{1/2}$。于是
$$
               \boxed{s\lesssim P\sqrt{b/I}
                                    \le m^{1+o(1)}b^{-1/2}.}         \tag{2}
$$
以后任意删除，任一行任意 $r$ 个余项至少涉及 $r/(2s)$ 个组。这里用的是删除前的上界，故对给定首点和割线后再选远端也成立。

## 3　每个块的见证数

取固定 $0<\epsilon<1/100$，只对第 2 节所留旗执行 [1715 第 3 节](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#main) 的一次分批，用 $c_*=1$ 和 $k=\lceil m^{2\epsilon}\rceil$。即逐点略过前 $k$ 次，按本行到第 $k$ 个前驱的行号差取旗最多的二进档 $[d,2d)$，去掉余长小于 $m^{1-\epsilon}$ 的行。仍有 $m^{4-o(1)}$ 条旗。原行号按每 $d$ 行分块，块号 $j$ 从零起。用从第 $\max(0,j-2)$ 块首行至本块末行的高度端点 $h_j,H_j^*$ 定
$$
                         I_j=[\log h_j,\log H_j^*] .
$$
每点每块至多 $k$ 条余旗，每条余旗已有至少 $k$ 次高度不低于 $h_j$ 的历史。故在该行任意半宽 $h_j/16$ 的仿射带里至多有 $m^{1-2\epsilon+o(1)}$ 项。

在余长 $r\ge m^{1-\epsilon}$ 的行上，选前半各点作 $p$，每组除去最后一点，仍有至少 $r/3$ 个首点，因为 $b=o(r)$。每个首点有同组 $u>p$ 仍在前半。在后半去掉到 $pu$ 的竖距不超过 $h_j/16$ 的项，再去掉只余一项的组。至少有 $r/3$ 项，故依 (2) 可用的不同组数至少为
$$
                         t\ge b^{1/2}m^{-\epsilon-o(1)} .            \tag{3}
$$
可将 $t$ 取为所有首点及其行上这一数目的最小值，至少为一。

有固定 $p$ 在 $m^{1-o(1)}$ 条行上作首点。按 1715 式 (6) 取同一模三余类中的块，贪心留取两两相距大于 $20V$ 的区间，数目
$$
                  N\ge m^{1-2\epsilon-o(1)}/(1+V/W).                \tag{4}
$$
这里每个选中块只用一条行。间距筛选每步至多跳过一个伸出当前右端加 $20V$ 的后继区间，其余被跳过的块内 $p$ 的实际对数高度都在同一个长 $20V$ 的窗口内。

固定所取的 $p$，记
$$
 M_p(u,v)=|\det((p,1),Tz_u,Tz_v)|,\quad
 \mathcal B=\{\lfloor(\log M_p(u,v))/V\rfloor-2j(p):M_p(u,v)>0\},
 \quad \mathcal C=\mathcal B+\{-4,\ldots,4\}.
$$
取 $u,v$ 遍历所涉点，有 $|\mathcal B|,|\mathcal C|\lesssim q^2$，因为固定 $p$ 后读数只用 $q^2$ 个绝对值至多 $H^2$ 的整数乘积。对 (3) 的每组取 $v<v'$，记 $D=j(v)-j(p)$。用 [1715 式 (3)](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#main) 的外弦 $pv'$，存在 $B\in\mathcal B$ 使
$$
              B+D\in\mathcal C,\qquad
                      \operatorname{dist}(V(B-D),I_j)\le10V .
$$
因此 $B-D$ 决定这一个块，而 $D$ 在所有块中合计只有至多 $b$ 个取值。

## 4　代回和差矩界

每块恰取 $t$ 个不同的 $D$，各留一个配对 $(B,D)$。以 $r(a)$ 记差 $a=B-D$ 的重数。用 [1721 定理 1](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#main)，取 $n=6,K_6=55$。同块的差可各不相同，由次可加性每块对 $\sum_a r(a)^{55/61}$ 至少贡献 $t^{55/61}$。故
$$
              N^{61}t^{55}\lesssim(q^2)^{62} b^{54}.
$$
代入 (3)、(4) 得到保留 $b$ 的界
$$
        m^{1-(2+55/61)\epsilon-o(1)}
               \lesssim(1+V/W)\, q^{124/61} b^{53/122}.             \tag{5}
$$
这里 $b$ 在选择 $\epsilon$ 之前已经固定。用 $b\lesssim q$、$1+V/W\lesssim\log(2qH)$，再令 $\epsilon$ 任意小，得到 (1)。在同一步用任意正整数 $n$，写 $K=n^2+3n+1$，则所得 $q$ 幂为
$$
             2+\frac{K+2}{2(K+n)} .
$$
其中分数减 $57/122$ 等于 $(4n^2-45n+126)/(122(K+n))$，分子为 $(n-6)(4n-21)$，在正整数上非负。故此步取六最优。

若定理 1 不成立，可取一列输入需要 $R^{3/2-o(1)}$ 个网点。由 [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main)，禁用允许去掉的标号后，仍能在原输入上得到这里的有序表，$m=R^{1/2+o(1)}$。公共仿射变换并入 $T$ 即可，(1) 与假设矛盾。$\square$

<a id="english"></a>

# Counting incidences by denominator class raises the dimension threshold to $61/301$

## 1. Statement

Let $\mu$ be a finitely supported probability measure in the plane and fix $\delta>0$. After discarding mass at most $R^{-\delta}$, suppose that the remaining points have the representation
$$
       (p,1)=Tz_p/d_p,\qquad d_p\ne0,\qquad
             z_p\in[-H,H]^q\cap\mathbb Z^q,\quad H\ge1,\ q\ge2
$$
with a common real matrix $T$.

**Theorem 1.** If $q^{301/122}\log(2qH)\le R^{1/2-\delta}$, the measure admits a weak $1/R$-net of size $O_\delta(R^{3/2-c_\delta})$ for all convex sets, for some $c_\delta>0$. In particular for $H\le R^{O(1)}$ it suffices that
$$
                           q\le R^{61/301-\delta}.
$$
The gain over $29/144$ is $55/43344$. There is no global aspect ratio hypothesis on the abscissae. For unrestricted input see [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english).

**Theorem 2.** In the strictly concave ordered table of [1714](1714_a_common_logarithmic_unit_for_horizontal_gaps_and_repeated_heights.md#english), suppose the labels supporting any $m^{4-o(1)}$ designated flags have the representation above. Then
$$
                       q^{301/122}\log(2qH)\ge m^{1-o(1)}.           \tag{1}
$$
We use base-two logarithms. Counting incidences in each denominator class supplies enough distinct shifts on the very first pass through the history blocks.

## 2. How many classes must a long row see?

Assume $q\le m^{1/2}$ as otherwise (1) holds. By 1714 retain $m^{4-o(1)}$ designated flags and take $W\ge(\log m)^4$ so that abscissae on a row differ by more than $2^{-W}$ and every window of length $W$ contains at most $m^{o(1)}$ log heights at each label. Set
$$
   V=\max(W,\lceil\log(2qH)\rceil),\qquad
                            j(p)=\lfloor\log|d_p|/V\rfloor .
$$
There are $O(q)$ class indices by [1435](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english).

Sort classes by dyadic population, counting distinct labels. Sort each nonempty row and class intersection by dyadic flag count. Keep a pair of bins supporting $I=m^{4-o(1)}$ flags, possible since there are $O(\log^2 m)$ choices. The $b$ classes in use had between $P$ and $2P$ labels each, so $bP\le m^{3+o(1)}$. The selected intersections have between $s$ and $2s$ flags each. If class $g$ uses $L_g$ rows, count in the rectangles separately by [Lemma 1 of 1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#english). This gives
$$
 \begin{aligned}
   \sum_g L_g&\le I/s,\qquad \sum_g L_g\le b m^{3+o(1)},\\
   I&\lesssim P^{2/3}\sum_g L_g^{2/3}+bP+\sum_g L_g\\
    &\lesssim P^{2/3}b^{1/3}(I/s)^{2/3}+o(I),
 \end{aligned}
$$
where the linear terms are negligible by $b\lesssim q\le m^{1/2}$. Hence
$$
                      s\lesssim P\sqrt{b/I}
                                  \le m^{1+o(1)} b^{-1/2}.           \tag{2}
$$
Any $r$ surviving entries on a row use at least $r/(2s)$ classes. This bound survives deletions made after fixing a starting point and its secant.

## 3. Witnesses in a block

Fix $0<\epsilon<1/100$. Apply one pass of [Section 3 of 1715](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#english) to the retained flags with $c_*=1$ and $k=\lceil m^{2\epsilon}\rceil$. Skip the first $k$ appearances at each label, choose the most populated dyadic bin $[d,2d)$ of row distances to the $k$-th preceding appearance and discard rows shorter than $m^{1-\epsilon}$. We still have $m^{4-o(1)}$ flags. Split the original row indices into blocks of length $d$, starting at block zero. For block $j$ write $h_j$ for the first height in block $\max(0,j-2)$ and $H_j^*$ for the last height in block $j$, and set $I_j=[\log h_j,\log H_j^*]$. Each label occurs at most $k$ times in a block. Every remaining flag has at least $k$ earlier appearances at height at least $h_j$. Thus each affine strip of vertical half-width $h_j/16$ contains at most $m^{1-2\epsilon+o(1)}$ entries of its row.

On a row of remaining length $r\ge m^{1-\epsilon}$ use each first-half point $p$ except the last of each class in that half. Since $b=o(r)$ there are at least $r/3$ choices, each with a later first-half point $u$ in its own class. From the second half discard entries within vertical distance $h_j/16$ of $pu$, then all singleton classes. At least $r/3$ entries remain. By (2) the minimum number $t$ of available classes over all such choices satisfies
$$
                     t\ge b^{1/2}m^{-\epsilon-o(1)},\qquad t\ge1.     \tag{3}
$$

Some fixed $p$ starts $m^{1-o(1)}$ rows. Take blocks in the largest residue class modulo three and greedily keep intervals at pairwise distance greater than $20V$. By (6) of 1715 the number retained satisfies
$$
                         N\ge m^{1-2\epsilon-o(1)}/(1+V/W).          \tag{4}
$$
Indeed at each step at most one skipped interval extends beyond the current right endpoint plus $20V$. The others contain actual log heights of $p$ in one window of length $20V$.

Take one such row per retained block. With this $p$ define
$$
 M_p(u,v)=|\det((p,1),Tz_u,Tz_v)|,\quad
 \mathcal B=\{\lfloor(\log M_p(u,v))/V\rfloor-2j(p):M_p(u,v)>0\},
 \quad \mathcal C=\mathcal B+\{-4,\ldots,4\}.
$$
As $u,v$ range over the labels, $|\mathcal B|,|\mathcal C|\lesssim q^2$ by the integer read in $q^2$ products bounded by $H^2$. For every available class take two of its entries $v<v'$ and put $D=j(v)-j(p)$. The common outer chord $pv'$ in (3) of 1715 gives $B\in\mathcal B$ with
$$
                   B+D\in\mathcal C,\qquad
                  \operatorname{dist}(V(B-D),I_j)\le10V.
$$
The difference $B-D$ thus determines the block. The shift $D$ has at most $b$ choices over all the blocks together.

## 4. The moment estimate

Keep exactly $t$ distinct shifts per block and one pair $(B,D)$ for each. Write $r(a)$ for the multiplicity of $a=B-D$. In [Theorem 1 of 1721](1721_every_step_of_the_alternating_chain_and_an_asymmetric_sum_difference_bound.md#english) take $n=6,K_6=55$. Different shifts of one block need not give equal differences. Subadditivity gives a contribution of at least $t^{55/61}$ per block to $\sum_a r(a)^{55/61}$. Hence
$$
                       N^{61}t^{55}\lesssim(q^2)^{62} b^{54}.
$$
By (3) and (4),
$$
           m^{1-(2+55/61)\epsilon-o(1)}
                      \lesssim (1+V/W)q^{124/61}b^{53/122}.          \tag{5}
$$
The choice of $b$ precedes the choice of $\epsilon$. Use $b\lesssim q$ and $1+V/W\lesssim\log(2qH)$, then let $\epsilon$ be arbitrarily small. This proves (1). For a general positive integer $n$ the resulting exponent of $q$ is $2+(K+2)/(2(K+n))$ with $K=n^2+3n+1$. The fraction exceeds or equals $57/122$ since the difference has numerator $(n-6)(4n-21)$ over $122(K+n)$.

If Theorem 1 failed, some sequence would require $R^{3/2-o(1)}$ points in a net. By [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#english), after forbidding the exceptional labels we still obtain such an ordered table on the original input with $m=R^{1/2+o(1)}$. Absorb the common affine changes into $T$. Now (1) contradicts the hypothesis. $\square$
