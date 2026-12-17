# 486　横坐标分散时，平面弱网代价的显式平方根指数

2026-12-18 · [English proof](#english) · [有限基线](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#finite) · [只抽需要的基线](485_short_height_lists_and_sampling_only_the_needed_baselines.md#sample) · [有序带](366_local_slope_comparison_for_ordered_affine_bands.md#main)

<a id="main"></a>

## 1　分散门槛和点数的交换

令 $R$ 充分大，$L=\log R$，$a=\log 2$，取 $8\le w\le L$，除显式底数外用自然对数。给定 $n$ 个平面标号，允许重合，$x_u>0$。给定整数 $1\le k\le n$，$n/k\le R$。

**定理 1。** 令 $A=e^w L^{14}$。可取至多
$$
        \boxed{O\left(\frac nk L^{16}\exp(a L/w)\right)}            \tag{1}
$$
个点，击中每个含有如下子集的凸集。该子集有 $k$ 个标号，任一横坐标档 $[2^j,2^{j+1})$ 中至多 $k/A$ 个。常数绝对。这里不限制表中其他标号的分布。

例如 $w=\sqrt{aL}$ 时，分散门槛的分母和相对 $n/k$ 的网大小均至多
$$
                     \exp\big(\sqrt{(\log 2)\log R}
                                      +O(\log\log R)\big).
$$
这是充分上界。[482](482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#main) 的下界针对方向计数，不能用来断言弱网代价必须达到此阶。

<a id="parameters"></a>

## 2　两个规模

只需对每个满足条件的子集的凸包 $Q$ 作网，若存在则 $k\ge A$。写 $R_0=n/k$。如 [367 §2](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#finite)，以 $O(R_0\log(2R_0))$ 个点击中含有 $k/100$ 个标号的线段，并在必要的纵向反射后，从
$$
                         B=O(R_0^2\log^2(2R_0))
$$
条基线中取一条 $g$。至少 $k/20$ 个指定标号满足 $h_u=y_u-g(x_u)>0$ 且从基线到标号的竖段都在 $Q$ 中。反射两侧分开处理。

取
$$
        M=\lceil R_0 L^{10}\exp(a L/w)\rceil,\qquad z=w+a .
$$
这是 485 的抽样大小，也是后文贪心可能截取的保留行数。记 $\ell=\log(2M)\le L+aL/w+10\log L+O(1)$。对这组 $M,z$，484 的两个参数记作 $P_*,Q_*$，则
$$
 P_*=O(e^w L^2),\qquad
 Q_*=\exp(a\ell/z)=O(L\exp(aL/w)),\qquad
 M\gg R_0(1+z)Q_* L^7 .                                          \tag{2}
$$
第二式使用 $a(L+aL/w)/(w+a)=aL/w$ 以及 $10a/(8+a)<1$。最后一式按足够大的 $L$ 可取任意固定的隐含下界常数。

## 3　没有重高度档

若在这些标号中，每个 $h_u$ 或 $h_u/x_u$ 的二进档均少于 $k/L^3$ 项，任选 $\lfloor k/20\rfloor$ 项。以此为一行，基线为 $g$。所有这样的行构成有限表。由 (2) 及横坐标分散条件，满足 [485 定理 2](485_short_height_lists_and_sampling_only_the_needed_baselines.md#sample) 的全部门槛。该篇 §3 以
$$
                        O(M\log^4(2B))
$$
个点击中各行竖段的凸包，故击中对应 $Q$。

<a id="heavy"></a>

## 4　有重高度档

若有至少 $k/L^3$ 个标号在同一 $h_u/x_u$ 档，先作共同射影变换 $(x,y)\mapsto(1/x,y/x)$。在 $x>0$ 内它双向保持线段，基线仍是直线，$h_u/x_u$ 变成实际高度。新横坐标一档至多涵盖两份旧档。击中查询的点都在正半平面，可反变换。原高度重档直接处理，两类分别计费。

因此只需考虑同一高度档。将它按常数比 $1+1/1000$ 细分，取同一细档的
$$
                          m=\lfloor k/L^5\rfloor
$$
项。以细档下端 $h_0$ 取 $H=h_0/4$。每项在 $g+h_0$ 上方或线上，竖直误差至多 $H/100$，向下长 $4H$ 的竖段均在 $Q$ 中。

按 $H$ 非递减作 [353 §2](353_counting_all_earlier_translations_in_planar_weak_nets.md#greedy) 的保留和平移，按平移重数跳过的门槛为 $m/2$。若能截取前 $M$ 个保留行，其 [359 式 (1)](359_a_balanced_decomposition_of_ordered_affine_bands.md#main) 的总重复量至多 $Mm/2$。对 $M$ 条带的中心线用 [484 定理 1 第二条](484_uniform_exception_lists_from_joint_counts_and_minimax.md#main)，每行特殊横档至多损失
$$
                  O(P_* k/A)=O(k/L^{12})=o(m)
$$
项，计入了倒数变换。按 [366 §3](366_local_slope_comparison_for_ordered_affine_bands.md#bins)，在每个标号依行序选代表。若已有代表 $c$ 使 $x_u|a_i-a_c|\le H_i$，就沿用，否则新增。不同代表满足 484 的分离，每个标号至多 $O(Q_*)$ 份。故 366 引理 1 给出
$$
             Mm=O(n Q_*\ell^4),\qquad
             M=O(R_0 L^9 Q_*).
$$
仅用 (2) 的粗略 $Q_*=O(L e^{aL/w})$ 会与定义中 $L^{10}$ 同次。此处用实际的 $10a/(8+a)<1$，即 $Q_*=O(L^{10a/(8+a)}e^{aL/w})$，故右端为 $o(M)$，矛盾。

所以不到 $M$ 行。按 353 对平移记录作平行四边形强网，费用 $O(M\log(2M))$。合并 §2–4 得 (1)。$\square$

<a id="english"></a>

## English proof

Let $L=\log R$ for sufficiently large $R$, $a=\log 2$, $8\le w\le L$, and $A=e^wL^{14}$. For $n$ possibly repeated planar labels with positive abscissae and $1\le k\le n$ satisfying $R_0=n/k\le R$, there is a set of
$$
                    O(R_0 L^{16}\exp(aL/w))
$$
points meeting every convex set containing $k$ labels with at most $k/A$ of them in each dyadic abscissa bin. At $w=\sqrt{aL}$ the dispersion denominator and the cost relative to $R_0$ are at most $\exp(\sqrt{(\log 2)\log R}+O(\log\log R))$. This is a sufficient upper bound. The incidence example of 482 does not prove its necessity for weak nets.

It suffices to hit the hulls of the specified subsets. We may assume $k\ge A$. As in [367](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#english), first hit segments containing $k/100$ labels with $O(R_0\log(2R_0))$ points. For each remaining hull, after one of two vertical reflections, choose a baseline $g$ from a list of $B=O(R_0^2\log^2(2R_0))$ functions. At least $k/20$ specified labels have $h_u=y_u-g(x_u)>0$ with the full vertical segments to the baseline in the hull.

Set $M=\lceil R_0 L^{10} e^{aL/w}\rceil$, $z=w+a$ and $\ell=\log(2M)$. The parameters of [484](484_uniform_exception_lists_from_joint_counts_and_minimax.md#english) satisfy
$$
 P_*=O(e^wL^2),\qquad Q_*=O(L^{10a/(8+a)}e^{aL/w}).
$$
Indeed $\ell\le L+aL/w+10\log L+O(1)$ and $a(L+aL/w)/(w+a)=aL/w$. Crucially $10a/(8+a)<1$.

When all bins of $h_u$ and $h_u/x_u$ on the selected labels have fewer than $k/L^3$ members, take any $\lfloor k/20\rfloor$ as one row. The estimates above verify all sampling hypotheses of [485](485_short_height_lists_and_sampling_only_the_needed_baselines.md#english). All such rows use the same baseline list, so $O(M\log^4(2B))$ points meet the hulls of their vertical segments.

When a bin of $h_u/x_u$ contains at least $k/L^3$ labels, first apply $(x,y)\mapsto(1/x,y/x)$ on the positive half-plane. This preserves segments in both directions, makes the height ratio a height, and a new abscissa bin meets at most two old ones. Work separately with the original heavy heights. Subdivide the heavy bin at ratio $1+1/1000$ and take $m=\lfloor k/L^5\rfloor$ labels from one subbin of lower endpoint $h_0$. With $H=h_0/4$ the labels are above or on $g+h_0$ within $H/100$ and have downward segments of length $4H$ inside the hull.

Apply the greedy retention and translations of [353](353_counting_all_earlier_translations_in_planar_weak_nets.md#greedy) in nondecreasing $H$ with threshold $m/2$. If $M$ rows are retained, their total repetition count in [359](359_a_balanced_decomposition_of_ordered_affine_bands.md#main) is at most $Mm/2$. Apply the second assertion of 484 to the $M$ center lines. Exceptional abscissa bins lose $O(P_* k/A)=O(k/L^{12})=o(m)$ entries per row. At each label choose representatives chronologically as in [366](366_local_slope_comparison_for_ordered_affine_bands.md#english), reusing a representative $c$ whenever $x_u|a_i-a_c|\le H_i$. Distinct representatives satisfy the separation condition and number $O(Q_*)$ per label. Thus 366 gives $Mm=O(nQ_*\ell^4)$, whence $M=O(R_0 L^9Q_*)=o(M)$, impossible. Fewer than $M$ retained rows cost $O(M\log(2M))$ points using the parallelogram net on the translations in 353. Combining the cases and undoing the coordinate changes gives the claimed bound. $\square$
