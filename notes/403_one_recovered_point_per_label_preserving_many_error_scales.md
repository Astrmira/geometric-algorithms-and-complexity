# 403　每个标号只用一个恢复点，同时保留多层误差

2026-12-17 · [English proof](#english) · [恢复候选](402_recovering_both_coordinates_from_fewer_seeds_than_row_length.md#main) · [时间分块](373_multiple_matchings_at_separated_scales_of_affine_error.md#time) · [抽样](374_sampling_matchings_whose_every_triple_has_controlled_error.md#main)

<a id="main"></a>

## 1　长行和短匹配两种结论

沿用 402 的条件，令 $L=\log(2m)$。再假设每行在一条竖直半宽 $H_i/100$ 的仿射带内，且对所有仿射函数 $f$、$w\ge0$、整数 $t\ge1$，
$$
 \#\{u\in S_i:|y_u-f(x_u)|\le w,\quad
          \#\{j<i:u\in S_j,\ H_j\ge16w\}\ge t\}
             \le C_0(T_0 m L^2/t+L),\qquad 1\le T_0\le L^{C_0}.    \tag{1}
$$

**定理 1。** 固定 $0<\sigma<1/24$，只用 $m^{23/24+\sigma}$ 个以内的种子点，可给所用每个标号固定**唯一一个**由 402 算出的点。存在若干正闭区间 $[A_b,B_b]$，$A_{b+1}\ge2B_b$，以及 $m^{3+o(1)}$ 条原行，每行仅分到一个区间，保留 $m^{1-o(1)}$ 个标号。同区间内任一标号至多用 $L^{O(1)}$ 次。每行除 $o(1)$ 比例的三元组外，三点横序不变，真实点与恢复点的竖直内插误差都在所属区间。区间数至少为 $m^{1-o(1)}$。

**推论 2。** 固定整数 $\ell\ge3$。可在至多 $m^{2+o(1)}$ 个标号上选出 $m^{3+o(1)}$ 个 $\ell$ 元组，各区间内是匹配。每个元组的所有三点都满足上述结论，任意两个元组至多共用一个标号。对恢复点，每个元组内的点对斜率与所在行的方向相差至多 $11H_i$，也至多为 $200 B_b$ 除以该元组的横向跨度。共用标号的两个元组的斜率区间之距至少是其较大宽度的 $F/100$ 倍。

若另有一份 $m^{o(1)}$ 个实数的表，使原表每行至多 $m^2/L^6$ 个无序对以外，任一对的两个横坐标都能用表中数逼近到横距的 $o(1)$ 倍，推论 2 中还可使所有元组的恢复点共用 [375](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main) 的 $\ell$ 个窗口，窗口相对宽度为任意预先固定的 $0<\delta<1/10$。

<a id="ages"></a>

## 2　同时隔开最近使用次数和时间块

令 $t=\lceil T_0 L^6\rceil$，$g=\lceil t L^4\rceil$，用 402。设其中的误差指数为 $C$，记 $a=\lceil(C+12)\log_2 m\rceil$。各标号最初 $g$ 次出现总计 $Ng=o(I)$。对剩余出现，用 $H_{-t}$ 表示倒数第 $t$ 次先前高度。在 (1) 中用行自身的带中心、半宽 $H_i/32$，可知
$$
               H_{-t}(i,u)\ge H_i/2
$$
的出现共至多 $O(I/L^4)$ 次。下面用连续 $a$ 次成功比较取得多项式倍数的精度。

以下仍在原序列比较，从 $(i,u)$ 向前 $t$ 位所在的行号记为 $j$，取二的非负整数次幂 $w$ 使 $w\le i-j<2w$。把行序列分成长度 $w$ 的块，末块可短。当前第 $b$ 块为 $bw+1,\ldots,(b+1)w$ 与原序列的交。令
$$
       h_b=H_{\max(1,(b-2)w+1)},\qquad
                     H_b^+=H_{\min(J,(b+1)w)} .
$$
在同一块内，每个标号的这一档出现至多 $t$ 次，否则最后一次倒数第 $t$ 次先前使用距它不到 $w$。每次这一档出现的 $t$ 次最近先前高度都至少为 $h_b$。

还要使恢复所用的更早高度足够小。对每个 $w$、每个标号，若当前块和前两块共含该标号超过 $g/2$ 次，就去掉当前块中该标号的这一档出现。对固定 $w$，每次原出现计入至多三个块的检查，每个违反的标号块对只删至多 $t$ 次。对 $O(L)$ 个 $w$ 求和，共删 $O(L I t/g)=o(I)$ 次。

对余下出现，退 $g-at$ 位必早于前两块的起点，因为 $g-at>g/2$。再连续退 $a$ 次，每次退 $t$ 位。对这条移位后的比较链，每个失败比较至多计入 $a$ 次，因为它到当前出现的序号差只有 $a$ 种可能，故再除 $o(I)$ 次便有
$$
                          H_{-g}(i,u)\le2^{-a} h_b .              \tag{2}
$$
这里需要移位后的链，单用从当前高度开始的衰减不能得到 (2)。连同 402 的例外一并删去。于是为每次剩余出现指定一个合格候选，满足
$$
         |\delta y-s_i\delta x|\le m^{-10}h_b,\qquad
               |\delta x|\le m^{-10}h_b/(F H_i).                  \tag{3}
$$

<a id="retain"></a>

## 3　固定坐标后仍有足够多项

照 [373 第 2 节](373_multiple_matchings_at_separated_scales_of_affine_error.md#time)，删去每行每档不足 $m/L^2$ 项的部分，损失 $O(I/L)$ 次。取最多的一档 $w$，再按 $b$ 模三保留最多的一类。非空行的剩余集合记为 $V_i$，有
$$
                   |V_i|\ge m/L^2,\qquad
                           \sum |V_i|=\Omega(I/L).
$$
相邻保留块的后一 $h$ 至少是前一 $H^+$。任意半宽 $h_b/16$ 的仿射带由 (1) 至多含 $O(m/L^4+L)=o(|V_i|)$ 个 $V_i$ 中的点。

令 $Q=m^{o(1)}$ 为 402 的候选表长度的共同上界，补空位至该长度。对每标号独立均匀选一格，只保留指定合格候选恰好在该格的出现。对每行、每份预定标号子集，保留次数为相应独立伯努利和。故可以同时使每个 $V_i$ 保留 $(1+o(1))|V_i|/Q$ 项，每个上述窄带在所余行内仍只占 $o(1)$ 比例。若有预先排除的点对，也可令各行中所余的排除点对仍占 $o(1)$ 比例。具体地，子集计数用二项尾界，带迹种数为 $m^{O(1)}$，因为在斜率、截距平面只需排列 $2m$ 条直线。点对计数的期望至多 $m^2/(L^6 Q^2)$，每个独立选择只改变至多 $m$ 对。用有界差分不等式，偏离期望超过 $m^{7/4}$ 的概率至多 $2\exp(-2\sqrt m)$。相对于所余行长平方这两项都是低阶量。对全部行取并即可。

在余行中均匀取三点，除 $o(1)$ 比例外没有一点落在过另两点的半宽 $h_b/16$ 的带内。按真实横序取中间点，竖直内插误差 $e$ 满足
$$
                        h_b/16< e\le H_i/50 .                     \tag{4}
$$
对这样的三点，任一对横距至少是 $h_b/(320 H_i)$。确实，减去 $s_i x$ 后，真实高度差至多是横距的 $10H_i$ 倍，过两点的直线也有这一斜率界。若有一对更近，取经过其中一点及第三点的直线，另一点会落在禁带内。

由 (3) 横序不变，恢复点的相应三条割线斜率距 $s_i$ 至多 $11H_i$。在减去 $s_i x$ 后，把真实两端点连线延续到恢复的横坐标，其与三个恢复点的有符号高度差相比原差各变化至多 $11m^{-10}h_b$。用恢复后的两端残差在中间位置插值，得 $|\hat e-e|\le22m^{-10}h_b$。于是两种误差都在
$$
                          [h_b/32,H_b^+/8].                       \tag{5}
$$
每个非空块由 (4) 满足 $H_b^+>(50/16)h_b$。将非空块重新排序，按序号模四取保留出现数最多的一类，(5) 就有要求的间隔。共余 $m^{4-o(1)}$ 次出现，每区间每标号至多 $t$ 次，故至少有 $m^{1-o(1)}$ 个区间。每行最多 $m$ 项，故至少有 $m^{3-o(1)}$ 行。定理得证。

<a id="match"></a>

## 4　抽成真正的匹配

所余各行长度至少 $m^{1-o(1)}$，记其最小值为 $d$。同时抽取 $\lceil16\ell N/d\rceil=m^{2+o(1)}$ 个标号，按 [374 第 2–3 节](374_sampling_matchings_whose_every_triple_has_controlled_error.md#proof) 在各行中随机分成 $\ell$ 元组。每个整组均匀，含不合格三点或预先排除点对的比例为 $o(1)$。每行期望有常数个以上的合格整组，每个区间的贪心匹配至多损失 $\ell t$ 倍。于是共得 $m^{3+o(1)}$ 个元组。

恢复横向跨度至多 $1+o(1)$，所以 $11H_i$ 不超过 $200 B_b$ 除以该跨度。同一原行内元组不交，分享标号必来自不同原行。其原方向差大于 $F\max(H_i,H_j)$，每个斜率区间宽度至多 $22H_i$，故得到所述分离。若要求统一窗口，对每个点取与它最近的元组内同伴，用公共表逼近该点的真实横坐标。由 (3) 改成恢复横坐标只再损失相对 $o(1)$。固定 $\ell$ 时只有 $m^{o(1)}$ 份中心清单，取最多的一份即可。$\square$

<a id="english"></a>

## English proof

Assume 402, the vertical half-width bound $H_i/100$ and (1), with $L=\log(2m)$ and $T_0\le L^{C_0}$. Fix $0<\sigma<1/24$. We claim that $m^{23/24+\sigma}$ seed points suffice to assign **one** candidate from 402 to each used label. On $m^{3+o(1)}$ original rows of retained length $m^{1-o(1)}$ each, all but a vanishing fraction of triples per row preserve horizontal order and have both true and reconstructed vertical interpolation errors in a common positive interval for that row. Successive intervals are separated by a factor of two, and a label occurs at most polylogarithmically often per interval. There are at least $m^{1-o(1)}$ intervals.

Let $t=\lceil T_0 L^6\rceil$, $g=\lceil tL^4\rceil$, and $a=\lceil(C+12)\log_2 m\rceil$ for the exponent in 402. Exclude the first $g$ occurrences of each label as targets. Apply (1) with the row's own center and half-width $H_i/32$. At most $O(I/L^4)$ occurrences have $t$-th preceding height at least $H_i/2$. All comparisons use the original occurrence sequences.

For the row index $j$ of the $t$-th predecessor choose the dyadic $w$ with $w\le i-j<2w$. In consecutive blocks of $w$ rows, any label occurs in this class at most $t$ times per block. The preceding $t$ heights are at least $h_b$, the first height of block $b-2$ or the initial height if necessary. Write $H_b^+$ for the last height in block $b$. For a given label discard its class members in block $b$ if the block and its two predecessors contain over $g/2$ occurrences of the label. For a fixed $w$ each occurrence contributes to at most three such counts and each discarded label-block pair costs at most $t$ targets. The total cost is $O(L I t/g)=o(I)$.

For a remaining target, going back $g-at>g/2$ occurrences reaches a position before the three blocks. Then take $a$ more jumps of $t$ occurrences each. A failed halving comparison can affect at most $a$ targets, because their offsets from the comparison are fixed. Thus outside $o(I)$ more targets, (2) holds. Select a candidate from 402 satisfying (3) for each of these occurrences.

Discard row classes of size less than $m/L^2$, choose the largest class by total size, and keep the largest residue of $b$ modulo three. The nonempty sets $V_i$ have size at least $m/L^2$ and total size $\Omega(I/L)$. The next retained $h$ is at least the preceding $H^+$. Every affine band of half-width $h_b/16$ contains $O(m/L^4+L)=o(|V_i|)$ labels of $V_i$ by (1).

Pad the candidate lists to a common length $Q=m^{o(1)}$. Choose one slot independently per label and retain only occurrences designated for that slot. Simultaneously each $V_i$ can retain $(1+o(1))|V_i|/Q$ labels with every such band still containing a vanishing fraction. Use binomial tails and the polynomial number of band traces from the arrangement of $2m$ lines in slope-intercept space. If up to $m^2/L^6$ pairs per row are forbidden, the expected number remaining per row is at most $m^2/(L^6 Q^2)$. One random choice affects at most $m$ pairs, so by bounded differences a deviation over $m^{7/4}$ has probability at most $2\exp(-2\sqrt m)$. Both terms are negligible relative to the retained row length squared. Take a union bound over rows.

For all but $o(1)$ of the triples on each remaining row, no point belongs to the band of half-width $h_b/16$ about the line through the others. This gives (4). Any two abscissae in such a triple differ by at least $h_b/(320H_i)$, since in coordinates sheared by $s_i$ the true secant slopes are bounded by $10H_i$. Thus (3) preserves order and keeps the new secant slopes within $11H_i$ of $s_i$. Evaluate the true endpoint line at the reconstructed abscissae. Its signed residual at each point changes by at most $11m^{-10}h_b$. Interpolating the two new endpoint residuals at the new middle abscissa changes the interpolation error in total by at most $22m^{-10}h_b$. Both errors lie in (5). Each nonempty block has $H_b^+>(50/16)h_b$. Number the surviving blocks in order and take the heaviest residue modulo four for the required separation. The resulting $m^{4-o(1)}$ occurrences, at most $t$ per label per interval, prove the claim.

For fixed $\ell\ge3$, sample $\lceil16\ell N/d\rceil=m^{2+o(1)}$ labels, where $d$ is the minimum retained row length. Group the sampled labels uniformly within each row as in [374](374_sampling_matchings_whose_every_triple_has_controlled_error.md#proof). Almost all groups pass all triple and pair tests. Each row contributes at least a constant in expectation. Greedy matching per interval loses at most a factor $\ell t$, leaving $m^{3+o(1)}$ tuples. Tuples from the same row are disjoint. Others share at most one label, and if they share one their secant intervals are separated by at least $F/100$ times the larger width. Their spans are at most $1+o(1)$, so the slope bound also satisfies $200B_b$ divided by span. If a common list of $m^{o(1)}$ centers approximates both abscissae of every allowed pair to relative error $o(1)$ in their distance, use each point's nearest tuple neighbor to choose its center. By (3) the same centers work for reconstructed points. For fixed $\ell$ the most frequent center list yields the common windows of 375 at any fixed relative width $0<\delta<1/10$, losing only a factor $m^{o(1)}$. $\square$
