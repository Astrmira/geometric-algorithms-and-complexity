# 388　分列后只查短段，在曲边带中只留同弧的弦

2026-12-17 · [English proof](#english) · [分块序列](183_dominating_segments_and_single_face_complexity.md#blocks) · [原边的直接换线](269_pricing_slice_channels_and_lateral_switches.md#price) · [三维应用](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#main)

<a id="main"></a>

## 1　只数下包络的真横穿

$n$ 条非竖直线段表示区间上的仿射函数。支撑线互异，不出现三线共点。求下包络，只在两段开部横穿、各在一侧成为唯一最低段时记一次真换线。忽略孤立端点。记 $L_i$ 为 [183](183_dominating_segments_and_single_face_complexity.md#result) 的函数，尤其 $L_1(t)=\max(1,\lceil\log_2 t\rceil)$。

**定理 1。** 任选 $t-1$ 根竖线得到 $t$ 列。一条段的开横区间若遇到至少一根所选竖线就称为长段。对每个固定整数 $i\ge1$，
$$
 \boxed{\#\{\text{有长段参加的真换线}\}
                       =O_i(n+t L_i(2+t)).}                     \tag{1}
$$
这里计入长段和短段之间的相互替换。各列可以很窄，所选竖线可看过整份排列再定。若 $t=O(n/\log(2+n))$，删去一笔线性费用后，每次换线的两条完整定义区间都在同一闭列中。

**一条合并规则。** 设一组段 $H$ 的下包络有 $a$ 个仿射区间，包括无定义区间，另有 $l$ 条段。两组合看时，涉及 $H$ 的真换线只有 $O(a+l)$ 次。按第一组包络的分点和另一组各段端点分段。在每个开区间上，第一组如有定义就是一条仿射式。它不高于另一组所有在场线的地方是一个区间。两组混合的真换线至多两次。分点处的换线单列即可。

**证明 (1)。** 在各列中，把长段单独作下包络。记其中在开区间上实际获胜的不同标签数为 $u_j$。每一条这样的段在本列至少伸到左端或右端。达到左端的段的包络序列压缩后没有 $abab$。若出现，则在 $a,b,a$ 的三处两段均已开始且均未退场，需两次翻转。达到右端者同理。分别只有 $O(u_j)$ 段，沿分点共同细分后合并仍只用 $O(1+u_j)$ 段。

逐列按首次获胜顺序读这些不同标签。拼起来得到一份每块无重复的三阶 Davenport–Schinzel 序列，允许块间重复。确实，这是长段下包络顺序的子序列，若 $ababa$ 出现，中间三处两段都在场。故
$$
                     \sum_j u_j\le C_i(n+t L_i(2+t))
$$
由 [183 式 (4)](183_dominating_segments_and_single_face_complexity.md#blocks) 得到。对全部长段和余下短段用合并规则即得 (1)。$\square$

**一个直接应用。** 对 $e$ 上、下两个方向分别截取 [269](269_pricing_slice_channels_and_lateral_switches.md#price) 的真实截段。横坐标只用 $e$ 自身的开区间，高度取相对 $e$ 的有向正差。选列时使用这些截短后的定义域。若有 $q$ 根竖线刺中全部开定义区间，这个方向的直接换线只有 $O_i(n+(q+1)L_i(2+q))$ 次。特别要区分与 $e$ 相交和由同一根竖线刺中。[322](322_rays_and_slice_channels_with_an_actual_transversal.md#ground) 对前者已有超线性例子。

<a id="band"></a>

## 2　上端出带的段

在一列 $(a,b)$ 中取两张连续图 $\ell(x)<g(x)$，上界允许 $+\infty$。考虑已经裁到这条开带的 $h$ 条直段，每段占一个开区间。端点可以在两条图上，也可以在带中。横坐标到达 $a,b$ 的端点另视为列端。

**引理 2。** 在这些段的下包络上，涉及至少一条在上界或列端终止的段的真换线共 $O(h)$ 次。允许高度在另一端从带内开始。

**证明。** 先单取右端在上界或右列端的段。压缩的下包络顺序无 $abab$。否则在中间 $b,a$ 两次中两者都在场，次序已经翻转一次。此后直到 $a$ 结束，$b$ 都在场且严格高于 $a$。若 $a$ 走到右列端，最后一个 $b$ 没有位置。若 $a$ 走到 $g$，$b$ 在这一内点严格低于 $g$，也矛盾。此组包络线性。左端在上界或左列端者倒序看。用 §1 的合并规则即可。$\square$

<a id="chords"></a>

## 3　没有原端点时只余一类

假定裁剪前各段已限制在本列，端点落在带内时称为原端点。带的下界是严格凸、严格凹或仿射的单张图。下界与支撑线无重合。若原端点恰在下界上，把这个端点当作下界接触。用 $\mathcal C$ 表示两端均在下界的带内弦，记 $x(\mathcal C)$ 为其单独下包络的真换线数。

**推论 3。** 除了 $O(h+x(\mathcal C))$ 次真换线，余下每次的**两条段各有一个原端点在开带内部**。下界严格凹或仿射时 $\mathcal C$ 为空。

**证明。** 引理 2 覆盖的段、两端在下界的弦、至少有一端在带内的段已穷尽全表。弦的包络变化只可能来自端点和内部换线，区间数 $O(1+|\mathcal C|+x(\mathcal C))$，非空时可去常数项。用合并规则把所有涉及弦的换线一起计掉。仿射或凹下界不容许正长弦的开部严格位于其上。$\square$

若带由一批互不相交的连续图分出，可对所有带分别上界。全表下包络在某条开带中发生的真换线，在这条带单独排列中一定也是换线。反向不必成立。这里从始至终计的是单方向包络，不含绕过端点才到达的侧向换线。

<a id="english"></a>

## English proof

Work with $n$ partial affine functions on intervals. Supports are distinct with no triple concurrence. On the lower envelope count a switch only at a proper crossing of two open segments, each uniquely lowest on one side. Isolated endpoint contacts do not count. Use the functions $L_i$ of [183](183_dominating_segments_and_single_face_complexity.md#result), with $L_1$ the rounded binary logarithm bounded below by one.

**Theorem 1.** Choose $t-1$ vertical lines in any way, partitioning the plane into $t$ columns. Call a segment long if its open horizontal interval meets any of the cuts. For every fixed $i\ge1$ the number of switches involving at least one long segment is
$$
                         O_i(n+t L_i(2+t)).
$$
In particular, for $t=O(n/\log(2+n))$, except for linearly many switches both defining segments lie entirely in the same closed column.

**Merging.** Suppose one group has an envelope with $a$ affine pieces, including gaps. Add $l$ other segments. Only $O(a+l)$ switches in the combined envelope involve the first group. Split at the breakpoints of its envelope and the endpoints of the added segments. In each resulting open interval the first envelope, when defined, is affine. The set where it lies below all the other active lines is an interval, giving at most two changes between groups. Count the split points separately.

**Proof of Theorem 1.** Form the envelope of the long segments alone. In column $j$ let $u_j$ count the distinct winners on open intervals. They suffice to reconstruct the envelope there, ignoring isolated endpoints. Each reaches the left or right edge of the column. Among those reaching the left edge, the compressed envelope order avoids $abab$, since both would be present throughout the first three appearances and would need to reverse twice. The same holds from the right. The two envelopes have linear size by the order-two bound. Refining at their breakpoints and merging costs $O(1+u_j)$ pieces.

List the distinct winners once per column in order of first appearance. Their concatenation is an order-three Davenport–Schinzel sequence with distinct entries in each block, allowing repetitions across block boundaries. It is a subsequence of the winning order, and in $ababa$ both segments must be present at all three middle appearances. Thus $\sum_j u_j\le C_i(n+tL_i(2+t))$ by [183, (4)](183_dominating_segments_and_single_face_complexity.md#blocks). Apply the merging bound with the short segments. $\square$

For each sign in [269](269_pricing_slice_channels_and_lateral_switches.md#price), restrict to the open horizontal extent of $e$ and positive signed height relative to $e$. If $q$ vertical lines hit all the resulting open domains, the number of direct switches in this direction is $O_i(n+(q+1)L_i(2+q))$. Merely meeting the reference segment $e$ allows [superlinear complexity](322_rays_and_slice_channels_with_an_actual_transversal.md#ground).

**Lemma 2.** In the band $a<x<b$, $\ell(x)<z<g(x)$ between two continuous graphs, allowing $g=+\infty$, take $h$ straight fragments each defined on one open interval. Only $O(h)$ switches involve a fragment with an endpoint on the upper graph or a vertical side of the column.

Consider just the fragments ending on the upper graph or at the right edge. The compressed order avoids $abab$. At the middle two appearances both fragments are present, and their order reverses. Thereafter $b$ lies strictly above $a$ until $a$ ends. If $a$ reaches the right edge, there is no room for the last $b$. If $a$ reaches $g$, then $b$ is strictly below $g$ at this interior point of its domain, again impossible. Read backwards for left endpoints. Use the merging bound for each group. $\square$

**Corollary 3.** Suppose $\ell$ is strictly convex, strictly concave or affine and no support coincides with it. Let $\mathcal C$ consist of the fragments with both endpoints on $\ell$. Let $x(\mathcal C)$ count switches in their envelope alone. With $O(h+x(\mathcal C))$ exceptions, each switch uses two fragments **each having an original endpoint inside the open band**. Indeed, apart from Lemma 2, a fragment lacking such an endpoint must be a chord in $\mathcal C$. The envelope of the chords has $O(1+|\mathcal C|+x(\mathcal C))$ pieces by counting endpoints and crossings. Merge it with the other fragments. For a concave or affine lower graph there are no such chords. $\square$

With several disjoint graphs the bands may be treated separately. A full-envelope switch in an open band survives on the local envelope in that band. This argument only counts direct switches. A lateral switch reached by going around an endpoint need not occur on any of these envelopes.
