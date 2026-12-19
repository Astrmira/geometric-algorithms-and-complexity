# 867　横向升降次数有界时的切割界及反向排列

2026-12-19 · [English proof](#english) · [固定截短](835_sharp_cuttings_with_bounded_cycle_rank_after_short_blue_contacts_are_removed.md#main) · [前缀](849_dilated_staggered_holes_can_force_a_large_prefix_charge.md#main) · [交替排列](858_a_uniform_bound_on_dilated_staggered_holes.md#alternating) · [空间切割](865_a_cutting_criterion_for_one_sided_stops_and_straight_paths.md#main) · [换路](866_switches_between_lower_and_upper_paths_in_permuted_hole_arrays.md#paths)

<a id="main"></a>

## 1　交替孔排可达到三维目标

**定理 1。** 在 782 的一般位置三维抽样中，设两端的长列曲面逐分支有 866 的原格、配对、侧及端的资料。只要求这些组合资料相同。若各分支的 $s$ 一致有界，则有第 7 问所需的
$$
                        O\big(r^2+m(r/n)^3\big)
$$
规模切割。$q,d$ 可各自任取。也可仅在这样的分支上用这个界，另计其余分支的上部和还原费用。

**证明。** 按 866 引理 1 开蓝缝。各原周长之和的期望是 $O(N)$，取 $\eta=1$ 即有 $M_1=O(N)$。长段图取 866 定理 2 的确定性反馈集。行路径及所有实际交段均满足 865 推论 2 的相反侧条件，因而 $k\le1+\sup s$。代入即得。$\square$

特别是 858 的交替排列 $p_{2j}=j$、$p_{2j+1}=q/2+j$。其逆 $\sigma$ 依次为全部偶数、全部奇数，各自递增。原始符号序列至多三段，去掉短中段后只会减少或保持。故可以取 $k=4$，与放大倍数无关。在这个例子中，原行图即使按 851 删尽可开接触，仍可能有 $q-2$ 个独立环。

<a id="inverse"></a>

## 2　交换两个排列角色后

现在取 $q=2h\ge8$，令 $\sigma_{2j}=j$、$\sigma_{2j+1}=h+j$。此时 $p$ 先列偶数再列奇数。

**命题 2。** 对上述数据，以下三条同时成立。

1. 851 的全部开缝后，有分支的独立环数至少为 $q-2$。
2. 按 866 开蓝缝后，即使允许随机选择红反馈集，按全部直通路径统一收费也至少为 $q/3$。对每个红反馈集，子接触总长度至少为 $q(h-2)d$。
3. 847 的纯长度最优前缀费用至少为 $\Omega(q\log^4 q)$。这一条对任意排列都成立。

**证明。** 在 858 的行图记号下，第一只孔在最左，末只在最右。保留从第二只起的左链和到倒数第二只为止的右链，两链内宽度都至少 $3d$。相继孔的横向编号差至少二，故各中间蓝接触宽度至少 $3d$，且两端在所保留的两链上。$q-1$ 道中间接触留下至少 $q-2$ 个独立环。

每个中段高度为 $(h-1)d$ 或 $(h-2)d$，均保留。每一步都换符号，于是 $s=q-1$。866 式 (1) 给路径结论。长段图的环秩为 $1+(q-1)=q$。每只中段左右两面的接触都贯穿它的全高，余下接触长度至少 $qd$。故长度结论也成立。

最后，任意排列中至少 $q-1-2\lceil q/4\rceil$ 对相继孔的横向编号都不小于 $\lceil q/4\rceil$。取它们左段接续的右头
$$
                     (2\min\{p_j,p_{j+1}\}+1)d .
$$
每头未对齐，有至少 $qd/2-1$ 个原横穿。每个位置至多重两次，去重后仍有 $\Omega(q)$ 个，间距至少 $2d$。每道原红接触仍长至少 $qd$。照 849 取 $z=\lfloor qd/(100\log^4 q)\rfloor$。若预切少于 $\log^4 q$ 道，至多 $\log^4 q+q/200$ 个不同位置在前 $z$ 项中遇上预切，余下仍有 $\Omega(q)$ 个各付 $\Omega(\log^4 q)$。预切更多时用长度项。$\square$

取 $q=2^t,d=t$ 即可使三类判据同时失去常数保证。这里第二项针对 866 的指定蓝切法，第三项在原阵列上计算。这些限制都没有排除另一种蓝开缝。在上述反向排列中，除去一个跳跃，各中间蓝接触恰跨三组。

<a id="english"></a>

## English proof

Suppose the components of the long-column surfaces in the general-position three-dimensional sampling of 782 have the incidence, side and endpoint data of 866 with uniformly bounded $s$. The widths and the number of holes may vary across components. The openings of 866 at $\eta=1$ cost $O(P)$ per component and expected total perimeter is $O(N)$ for $N=r^2+m(r/n)^3$. Its feedback set crosses every path of 865 at most $1+\sup s$ times. Corollary 2 there gives a cutting of size $O(N)$. One can apply this argument only to the matching components and charge the others separately. In particular the alternating order of 858 has inverse listing the even indices then the odd ones in increasing order. There are at most three sign runs, also after dropping short middles, so four crossings suffice for every dilation.

For the reverse example take $q=2h\ge8$, $\sigma_{2j}=j$, $\sigma_{2j+1}=h+j$. Now $p$ lists evens then odds. In the row graph keep the left chain except at the first hole level and the right chain except at the last. Their internal contacts have width at least $3d$. So do all $q-1$ cross contacts since successive horizontal hole indices differ by at least two. All cross contacts join the retained chains. Even deleting every contact eligible in 851 leaves cycle rank at least $q-2$ in one component.

Every middle in 866 survives with height $(h-1)d$ or $(h-2)d$. Signs alternate, so the worst expected path cost for every distribution on feedback sets is at least $q/3$. The split graph has cycle rank $q$. Both contacts at each middle span its full height, and other contacts have length at least $qd$. Every feedback set thus has total contact length at least $q(h-2)d$.

For **every** permutation the pure length optimum in 847 is $\Omega(q\log^4 q)$. At least $q-1-2\lceil q/4\rceil$ adjacent pairs have both horizontal indices at least $\lceil q/4\rceil$. Their left contacts end at unaligned positions $(2\min\{p_j,p_{j+1}\}+1)d$ with at least $qd/2-1$ internal crossings. Each position occurs at most twice. Keep one per position. They are spaced by at least $2d$. With fewer than $\log^4 q$ preinsertions at most $\log^4 q+q/200$ distinct positions are affected within the first $\lfloor qd/(100\log^4 q)\rfloor$ crossings, as in 849. The others give the claimed bound. For more preinsertions use the original length lower bound $qd$.

At $q=2^t,d=t$ these criteria all lose a uniform guarantee on the reverse example. The path obstruction refers to a specified blue split, and the prefix bound to the original array. Neither rules out different blue cuts. Except for a single jump the cross contacts of this example span exactly three groups.
