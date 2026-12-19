# 849　放大错位孔排对未对齐前缀费用的限制

2026-12-19 · [English proof](#english) · [方孔](828_choosing_feedback_contacts_by_a_weighted_spanning_forest.md#limit) · [长接触](835_sharp_cuttings_with_bounded_cycle_rank_after_short_blue_contacts_are_removed.md#main) · [预切](847_a_cutting_bound_by_the_first_separator_seen_from_each_unaligned_end.md#main) · [连续费用](848_a_fractional_packing_of_blue_prefixes_with_an_entropy_objective.md#main)

<a id="main"></a>

## 1　连最小的预切费用也可能高于周长

在 828 取恒等排列，记孔数为 $q$。从宽 $2q+1$、高 $3q$ 的整数阵列中删去格 $(2i+1,q+i)$，$0\le i<q$。将每格换成边长 $d$ 的方阵，缺口同比放大。横坐标从零起。原周长 $P=(14q+2)d$。

**命题 1。** 用纯长度 $L(c)=|c|$ 代入 847，在这个抽象方格曲面上对所有整数 $d\ge1$，充分大的 $q$ 有
$$
       \min_F\left\{\sum_{c\in F}|c|
                +\sum_{a\in\mathcal U}\Phi(g_a(F))\right\}
                        =\Omega(q\log^4 q).                        \tag{1}
$$
因此取 $q=2^t,\ d=t$，额外费用与周长之比至少为 $\Omega(t^3)$。同一下界适用于 848 的连续费用 $D$，并且任意增大红接触费用仍成立。

**证明。** 每道红接触都长至少 $qd$。若 $|F|\ge\log^4 q$，第一项已经足够。否则在 $q/4\le i\le3q/4$ 的各相邻孔行组之间，看第 $i$ 只孔所在最后一行和第 $i+1$ 只所在第一行。它们左边公共蓝接触的右头在
$$
                               x_i=(2i+1)d .
$$
下一行向右仍继续，所以这是未对齐端。它向左至少有 $qd/2-1$ 个内部横穿。

置 $s=\lfloor qd/(100\log^4 q)\rfloor$。每道红接触的横坐标固定，至多使 $1+s/(2d)$ 个这些端的前 $s$ 项中有这道接触，因为 $x_i$ 两两相隔至少 $2d$。全部入选接触只能影响
$$
                    |F|(1+s/(2d))\le\log^4 q+q/200
$$
个端。于是还剩 $\Omega(q)$ 个端的 $g_a(F)\ge s$。有 $\log(1+s)\ge\tfrac12\log q$ 对充分大的 $q$ 一致成立，得 (1)。用 848 定理 1 和单调性即得其余结论。$\square$

<a id="comparison"></a>

## 2　两种尺度条件都不是周长的推论

放大后各原列变成 $d$ 条整高相接的列，故列图仍有独立环数 $q$。对固定 $k,s_0$，当 $d>2k+2s_0+2$ 时，各红接触在纵向截短后仍非空，横坐标仍为 $d$ 的倍数。每条非空蓝接触宽度不小于 $d$，故 835 的 $\mathcal A_{k,s_0}$ 仍有独立环数 $q$ 的分支。

若只作为方格运算，把每组整高相接且上下界相同的并排列收成一列，对此例可还原 $d=1$ 的横向尺寸。在连续的两组孔行间只共用一格的中间蓝段会在 $s_0=1$ 时被去掉。第一组左段和最后一组右段也只宽一。压掉组内重复行后，剩下两侧各一条链，分别只接上一端的完整行，故无环。组内宽一的行若未压缩也只能成为孤点。这提示在按列数付费时应区分同一对上下界反复出现的情形。

式 (1) 对抽象费用成立。没有从阵列推出真实样本的概率下界，列的合并也还要检验实际冲突费用。

<a id="english"></a>

## English proof

Use the identity permutation in 828. Delete cells $(2i+1,q+i)$ for $0\le i<q$ in an array of width $2q+1$ and height $3q$. Replace each cell and hole by a $d$ by $d$ square, giving perimeter $(14q+2)d$.

**Proposition.** Even with $L(c)=|c|$ the minimum discrete charge in 847 is $\Omega(q\log^4 q)$ uniformly for integer $d\ge1$ and large $q$. For $q=2^t,d=t$ the ratio to perimeter is $\Omega(t^3)$. This lower bound also holds for the continuous value of 848 and any increase of the red costs.

Each red contact has length at least $qd$. If there are at least $\log^4 q$ selected contacts their length suffices. Otherwise take the interface between the last row of hole group $i$ and the first row of group $i+1$, for $q/4\le i\le3q/4$. The left common blue contact has its right end at $x_i=(2i+1)d$. It is unaligned since the next row continues. There are at least $qd/2-1$ internal crossings to its left.

Put $s=\lfloor qd/(100\log^4 q)\rfloor$. Since the $x_i$ are spaced by $2d$, each red contact can lie in the first $s$ positions for at most $1+s/(2d)$ such ends. At most $\log^4 q+q/200$ ends are affected. For $\Omega(q)$ others the log of one plus the empty prefix length is at least half $\log q$ for large $q$. This proves the claim. Use 848 and monotonicity for the remaining statements. $\square$

The column rank remains $q$ under any fixed vertical trim $k$ and horizontal threshold $2s_0$ when $d>2k+2s_0+2$. All red contacts persist and horizontal coordinates are still multiples of $d$. Thus 835 also has a component of rank $q$.

As a grid operation, contracting each strip of full-height duplicate columns restores horizontal scale one. Between consecutive hole groups the middle contact then has width one. The first left and last right intervals also have width one. At threshold two, after suppressing repeated rows, only two side chains remain, each attached at one end to a full row region. Repeated rows of width one, if kept, are isolated. Hence the retained graph is a forest. This observation by itself does not pay for actual geometric conflicts. Nor does the array give a probability lower bound for spatial samples.
