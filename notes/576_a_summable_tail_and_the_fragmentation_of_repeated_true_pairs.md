# 576　真实标签对的可求和尾界与反复打断

2026-12-18 · [English proof](#english) · [逐条加入](575_inserting_red_intervals_and_charging_only_blue_prefix_records.md#main) · [稀疏名单](516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#main) · [侧向换面](524_inner_zone_bounds_for_lateral_switches_and_a_two_degree_cutting_criterion.md#main) · [内区线性界](557_linear_inner_zones_of_circles_and_convex_graphs_with_bounded_curvature_ratio.md#main)

<a id="main"></a>

## 1　全部真实标签对的截断一阶矩

固定三维一般位置、竖直方向与原边顺序。$N=1+n^2+m$，$\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$。用 $x_f$ 计 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 两端普通横穿中由同一对真实三角形 $f$ 定义的总次数。允许所有三重交，取两端出现的和。外框涉及的角可直接列为特殊，费用 $O(N)$。在 575 中使用原始缺口。

**引理 1。** 对任意整数 $t\ge1$，
$$
                  \sum_f\min\{x_f,t\}=O(n^2\mathcal A(t)).        \tag{1}
$$
若 $x_f>0$，写 $a_f=\mathcal A(x_f)$。对任意固定 $\delta>0$，
$$
          \boxed{\displaystyle\sum_{x_f>0}
             \frac{x_f}{a_f\,\ln^{1+\delta}(2+a_f)}
                          =O_\delta(n^2).}                       \tag{2}
$$
特别地，任意固定 $0<\lambda<1$ 都有 $\sum x_f^\lambda=O_\lambda(n^2)$。

**证明。** 在 516 取 $D=t$，名单内至多 $O(n^2/t)$ 对，各付至多 $t$。名单外用 524 式 (1) 与 557 给出的 $\Psi(n)=O(1)$，因为保留的就近换面一定在名单内。此处用的是含侧向换面的一般界。二者相加即 (1)。

按 $2^j\le a_f<2^{j+1}$ 分组，空组略去。在 (1) 取本组最大的 $x_f$ 为 $t$，整组未截断质量就是 $O(n^2 2^j)$ 以内。对 (2) 的贡献至多 $O_\delta(n^2/(1+j)^{1+\delta})$，求和即可。最后一项由 $\mathcal A(t)=O(1+\log^* t)$ 即得。$\square$

<a id="gaps"></a>

## 2　只计被分成许多段的真交线

令 $g_f$ 为该对蓝间隔中**非空无向表**的数量，间隔长度 $d$ 只计其开部的红横穿。沿一条蓝间隔，两个定义真面不变。由同对各间隔的开部不重叠，
$$
            \sum_{I\text{ 属于 }f}d_I\le x_f,\qquad \sum_f g_f=O(N).
$$
这里 $g_f$ 可以超过三重交截成的真交段数。一个红色例外面就可能在真交段内部留下缺口。

固定 $\delta>0$。称 $f$ 落入集合 $\mathcal B$，当且仅当 $x_f>0$ 且
$$
                    g_f>\frac{x_f}
                                  {a_f\,\ln^{2+\delta}(2+a_f)}.    \tag{3}
$$

**定理 2。** 三维零冲突分割满足
$$
        \boxed{\displaystyle
        \tau_0=O_\delta\left(N+\sum_{f\in\mathcal B}
                         g_f\ln(2+x_f/g_f)\right).}                \tag{4}
$$
特别地，若每个 $f$ 都有 $g_f\le C x_f^\lambda$，其中固定 $0<\lambda<1$，就有 $O_{C,\lambda}(N)$ 的精确分割。也允许一部分 $f$ 不满足这个幂次条件而仅满足 (3) 的反向不等式。

**证明。** 均匀随机排列全部红间隔，用 575。每个 $f$ 的两向期望总纪录数由对数凹性至多为
$$
                         O(g_f\ln(2+x_f/g_f)),
$$
空项置零。函数 $g\ln(2+x/g)$ 关于 $g>0$ 单调递增。若 (3) 不成立且 $x_f>0$，将 (3) 右端代入，得到
$$
              O_\delta\left(\frac{x_f}
                    {a_f\ln^{1+\delta}(2+a_f)}\right).
$$
故这些对的总贡献由 (2) 付清。若满足幂次条件，则单对期望费用为 $O_{C,\lambda}(x_f^{(1+\lambda)/2})$，仍可求和。选择总费用不超过期望的排列即得。$\square$

<a id="inverse"></a>

## 3　若精确端失败，长度和断点必须同时很多

假定一般位置输入沿某序列有 $\tau_0/N\to\infty$。固定 $D,K\ge1$。在 (4) 的证明中可以把以下表的**均匀排列期望**全部计入 $O_{\delta,D,K}(N)$。

* $f$ 在 516 的 $B_D$ 以外，直接按全部 $x_f$ 求和。
* $f$ 不在 $\mathcal B$，使用 (2)。
* 间隔长度至多 $K$，按总间隔数计。

因此余下的长表在均匀排列下仍须有超线性总期望。可以先取 $D,K$ 任意大，名单的最大度只有 $O(n/D)$。对每个余下的 $f$，其全部非空间隔的平均长度却小于 $a_f\ln^{2+\delta}(2+a_f)$。这同时要求许多缺口和很长的表。这里说的长表贡献只在**总量**上成立，未对每对分别给出长表数下界。

本篇没有假设改变红排列后每类的费用还与均匀排列相同。尤其不能拿掉名单外的表、优化余表的排列，就把 (2) 当作对被拿掉表的确定费用。下一篇将用有列和约束的分配来处理这一点。

<a id="english"></a>

## English proof

Fix a generic spatial input, viewing direction and original edge order. Write $N=1+n^2+m$ and $\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$. For a pair $f$ of true triangles let $x_f$ count its ordinary crossings over both ends in Note 190. Frame events can be treated as special at cost $O(N)$.

**Truncated first moment.** For integers $t\ge1$,
$$
              \sum_f\min(x_f,t)=O(n^2\mathcal A(t)).
$$
Indeed, take the list of Note 516 with $D=t$. Its $O(n^2/t)$ pairs contribute at most $t$ each. Outside the list use Note 524, equation (1), including lateral switches, with $\Psi(n)=O(1)$ by Note 557. For $x_f>0$ put $a_f=\mathcal A(x_f)$. In a nonempty class $2^j\le a_f<2^{j+1}$ take $t$ to be the largest $x_f$ in the class. Its untruncated mass is at most $O(n^2 2^j)$. Thus for every fixed $\delta>0$,
$$
                  \sum_{x_f>0}\frac{x_f}{a_f\ln^{1+\delta}(2+a_f)}
                                =O_\delta(n^2)
$$
by summing $(1+j)^{-1-\delta}$. In particular $\sum x_f^\lambda=O_\lambda(n^2)$ for each fixed $0<\lambda<1$.

**Fragmentation bound.** Use the original notches of Note 575 and let $g_f$ count nonempty unoriented blue intervals for the pair $f$. Their interior crossing counts sum to at most $x_f$ and $\sum g_f=O(N)$. An exceptional face may cause a notch away from a triple point. Put
$$
       \mathcal B=\{f:x_f>0,\ g_f>x_f/(a_f\ln^{2+\delta}(2+a_f))\}.
$$
Then
$$
               \tau_0=O_\delta\left(N+\sum_{f\in\mathcal B}
                                       g_f\ln(2+x_f/g_f)\right).
$$
For a uniform red order, concavity bounds the expected two-way record count for $f$ by $O(g_f\ln(2+x_f/g_f))$, with zero for an empty family. This expression increases with $g_f$. Outside $\mathcal B$ substitute the threshold, obtaining $O_\delta(x_f/(a_f\ln^{1+\delta}(2+a_f)))$, which is summable. Whenever $g_f\le Cx_f^\lambda$ with fixed $0<\lambda<1$, the bound is $O_{C,\lambda}(x_f^{(1+\lambda)/2})$, also summable. Use an order no worse than its expectation.

If $\tau_0/N\to\infty$, for arbitrary fixed $D,K\ge1$ the lists of length greater than $K$ on $\mathcal B\cap B_D$ must still have superlinear total expected records under a uniform order. Charge pairs outside $B_D$ directly by total crossing mass, pairs outside $\mathcal B$ as above, and short lists by their count times $K$. The list graph $B_D$ has maximum degree $O(n/D)$, yet all nonempty intervals on each remaining pair have mean length below $a_f\ln^{2+\delta}(2+a_f)$. The conclusion concerns a total, with no individual long-list count asserted. The estimate for pairs outside $\mathcal B$ used uniform expectations and cannot simply be applied after changing the priority distribution.
