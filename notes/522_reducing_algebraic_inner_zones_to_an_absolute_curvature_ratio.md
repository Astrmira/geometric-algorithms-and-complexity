# 522　代数凸弧的整个内区可归到二阶导数比至多八

2026-12-18 · [English proof](#english) · [内区的计数口径](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#main) · [长弦的端点选择](511_linear_chord_envelopes_under_power_bounds_on_the_second_derivative.md#active) · [序列加法界](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#add)

<a id="main"></a>

## 1　只留一个不含次数的量

记 $\Psi(u)$ 为下列量的上确界。取 $1\le s\le u$ 条一般位置弦，取定义在包含全部端点的开区间上的凸图 $f$，满足 $2\le f''\le16$。用 517 的口径数不同贴弧面上链的仿射片总数，除以 $s$ 后加一。这里不要求 $f$ 是代数函数。取 $\mathcal A(z)=1+\alpha(\lceil z\rceil+2)$。

**定理 1。** 一张连续严格凸函数图若在次数至多 $D$ 的非零实多项式零集内，则 $n$ 条一般位置弦的整个内区复杂度满足
$$
             O\left(n\left(\Psi(n)+\mathcal A(\min(D,n))\right)\right).
                                                                    \tag{1}
$$
常数绝对。已知的三阶界只给出 $\Psi(n)=O(\mathcal A(n))$。[518](518_expiration_and_nesting_in_the_inner_zone_of_convex_graphs.md#main) 说明控制 $\Psi$ 只需数远离接触位置的重复记录。即使只对代数图使用 (1)，也可在右边把 $\Psi$ 限于相同次数的图，因为仿射坐标变换不增加次数。

<a id="word"></a>

## 2　按接触位置读上链时的次序

按 $t$ 增大，各不同的 $F_t$ 任选一个接触。每个面内按横坐标从左往右读上链，用片内部的严格见证。只合并相邻同号，所丢次数不超过面数。任意子序列在压缩后都是三阶 Davenport–Schinzel 序列。这里给出直接证明，并记录下面会用到的限制性质。

设 $a_j<a_k<b_j<b_k$。在二者都在场的所有接触中，字母只能先 $k$ 后 $j$。同面由交点次序即知。反设较早接触 $t$ 读到 $j$，较晚 $t'$ 读到 $k$，相应见证为 $x,x'$。它们在横穿的两侧，故 $x'<x$。若有一条后加入的 $z$，它在 $x'$ 处高于 $k$，在 $x$ 处低于 $j$，因而低于 $k$。但 $a_z\in(t,t')$，且 $a_z<x'$，在该起点 $z$ 低于 $k$。这要两次翻转。若有一条先退出的 $z$，它在 $x$ 处高于 $j$，在 $x'$ 处低于 $k$ 从而低于 $j$，而 $b_z\in(t,t')$ 在 $x$ 右边且在此终点 $z$ 低于 $j$，同样不可能。于是两份名单相同，与每个面只取一次矛盾。整份字在这两字母上的次序至多为 $j^*k^*j^*k^*$。包含时外弦在内弦在场期间不能获胜，区间分离时更简单。

若只保留某一子族中的任意见证，压缩后的长度至多为子族自身的上链总片数加上子族大小的一次量。确实，子族在原接触处的名单决定一张子族面，见证仍在该面上链。沿接触次序子族名单最多改变子族大小的两倍。只看名单相同的所有段落，任意两种出现的标号必为交错端点，且仍按上述共同在场次序排列，故合并这些段落再压缩时，各标号最多出现一次。把段落重新断开只多收断点数。特别地，若一批弦经过公共横坐标，限制字的压缩长度线性。还可直接在该坐标的左右两侧分别看接触，只有加入或只有退出，上述二字母次序各自不含 $abab$。

<a id="long"></a>

## 3　长弦不用二阶导数比的代价

在 [511](511_linear_chord_envelopes_under_power_bounds_on_the_second_derivative.md#main) 的幂区间上令
$$
     T=2+|p|+|p+1|^{-1}+|p+2|^{-1},\qquad
             \delta=1+1/(8T).
$$
先单看长弦 $b/a>\delta^2$ 的排列。每个上链见证的横坐标 $x$ 属于当前在场名单的整个公共区间。用 511 §4 的比较，令 $A(t),B(t)$ 为最晚在场起点和最早在场终点。每个见证的弦有
$$
             a\ge 4^{-T}A(t) \quad\text{或}\quad b\le4^T B(t).
$$
这是用接触 $t$ 确定名单，再在可能相距很远的 $x$ 处比较。

先将满足第一式的见证指给起点，其他指给终点。同一上链按 517 式 (1) 的端点次序只从起点类切到终点类一次，故两类各算压缩字长后，只需补回 $O(n)$ 个面间和类间断点。各类中的字母仍用原弦，每类各自应用 [347 定理 3](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#add)。按指定端的 $\delta$ 进档号模
$$
                    h=3+\lceil T\log 4/\log\delta\rceil
$$
分组，$h=O(T^2)$。

**同余后的不同档只需切开线性多次。** 起点类的一个同余组中，较大档、较小档、较大原档的次序不可能出现。因为同一档内所有长弦经过公共竖线，它们的在场时间之并是一个区间。两次较大档之间的接触处，必有至少一条较大档的弦在场。这和较小档的指定端条件矛盾，因为两档相差的因子大于 $4^T$。终点类对调大小即可。因此读完整档号再压缩不含四次交替，总档段数为档数的一次量。每档的字母限制长度由第 2 节的公共横坐标结论控制。断开时加上档段数，全部同余组的压缩长度之和为 $O(n)$。代入 347 得长弦费用 $O(n\mathcal A(T))$。

<a id="short"></a>

## 4　短弦与分点

按 $a$ 所在档分短弦。每一档的短弦端点只占连续三档，二阶导数比至多 $2\delta^{3|p|}\le2e^{3/8}<8$。纵向缩放后可用 $\Psi(n)$。档号模三相同的不同档，所用横区间分离，限制字按档次直接相加。由第 2 节及 347 合并这三类和长弦得 $O(n(\Psi(n)+\mathcal A(T)))$。

最后用 [512](512_power_intervals_and_the_two_logarithmic_exceptions_on_algebraic_graphs.md#main) 分段。对数例外已切成二阶导数比至多八的区间。其余区间 $T\le(D+1)^{O(1)}$。各段内部弦只需相加，跨分点的弦各按一个分点成组，每组有公共横坐标。必要时把定义域的有限端点也作分点。按第 2 节的限制性质和 347 再合并，结合 [514 §1](514_chord_envelopes_with_inverse_ackermann_dependence_on_the_degree.md#main) 的 $\mathcal A(D^{O(1)})=O(\mathcal A(D))$ 及一般三阶界，由 [517](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#lower) 补上下链与各端，即得 (1)。$\square$

[有理数复算](../experiments/verify_inner_zone_expiration.py)在 519 的抛物线表中加入 31,034 次共同在场次序比较，也包括没有上链换线的非空名单。

<a id="english"></a>

## English proof

### Reducing every algebraic convex graph to an absolute second derivative ratio

Let $\Psi(u)$ be one plus the supremum, for $1\le s\le u$ chords, of the total number of ceiling pieces of all distinct incident faces in [517](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#english) divided by $s$. Use general position and graphs on open intervals with $2\le f''\le16$. The ordinary order-three estimate gives $\Psi(u)=O(\mathcal A(u))$, where $\mathcal A(z)=1+\alpha(\lceil z\rceil+2)$.

**Theorem.** For $n$ chords of a continuous strictly convex graph on the zero set of a nonzero polynomial of degree at most $D$, the entire inner zone has complexity
$$
                   O\big(n(\Psi(n)+\mathcal A(\min(D,n)))\big)
$$
with an absolute constant. One may restrict $\Psi$ here to algebraic graphs of the same degree bound, since affine coordinate changes preserve it.

**Contact order.** Take one contact $t$ per distinct face and read ceilings in increasing contact order, left to right within each, using strict interior witnesses. Compressing adjacent repetitions loses at most the number of faces. For $a_j<a_k<b_j<b_k$, during simultaneous activity one can only read $k$ before $j$. This holds on a single ceiling by crossing order. Suppose $j$ is read at $t$ with witness $x$ and $k$ at $t'>t$ with witness $x'$, both active at both contacts. Then $x'<x$ on opposite sides of the crossing. A newly active line $z$ would be above $k$ at $x'$ but below $j$ and thus below $k$ at $x$. Its start in $(t,t')$ is before $x'$ and there it is below $k$, requiring two reversals. An expired $z$ would be higher than $j$ at $x$ but below it at $x'$ and at its end in $(t,t')$ to the right of $x$. This too is impossible. Hence the lists would coincide, contrary to choosing one contact per face. The full restriction is of the form $j^*k^*j^*k^*$. For nested intervals the outer chord cannot win during common activity. Disjoint intervals are immediate. All compressed subwords thus have order three.

Keep any witnesses of a subfamily. Its compressed word costs at most its own ceiling complexity plus a linear term in its size. Each witness survives on the ceiling determined by the restricted active list. This list changes at most twice per retained chord. Combine the runs with any one list. By simultaneous order, any two labels read there have interleaved endpoints and occur in one order only. Each label therefore occurs at most once after compression. Splitting the runs again costs at most the number of list changes. In particular a subfamily spanning a common abscissa has linear compressed cost. On either side of that abscissa the sweep uses only insertions or only deletions, and the pair order excludes $abab$ there.

**Long chords.** On a power interval of [511](511_linear_chord_envelopes_under_power_bounds_on_the_second_derivative.md#english) use its $T$ and put $\delta=1+1/(8T)$. Start with the long chords $b/a>\delta^2$ alone. Let $A(t)$ and $B(t)$ be the latest start and earliest finish of its active list. A ceiling witness $x$ is in the common domain of the entire list, so the estimates of 511 at $x$ give $a\ge 4^{-T}A(t)$ or $b\le4^T B(t)$. Assign the first type whenever possible and the second otherwise. Both endpoints decrease along the ceiling, hence each face uses at most two runs. The two compressed words together therefore pay for all pieces up to a linear term for the run boundaries.

In each word apply the additive estimate of [347](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#english) by index of the assigned multiplicative bin modulo $h=3+\lceil T\log 4/\log\delta\rceil=O(T^2)$. In a residue group of starts a larger bin cannot surround a smaller one. All chords in the larger bin span a common abscissa, so their union of active times is an interval. Some such chord would be active at the middle contact, contradicting the start estimate since distinct congruent bins differ by a factor greater than $4^T$. For finishes reverse the two sizes. The word of bin names after compression thus has order at most two. Each individual bin contributes linear compressed cost by the common-abscissa bound, and cutting back into runs adds only linearly many cuts. Total compressed cost over all residue groups is linear. The additive estimate gives $O(n\mathcal A(T))$.

**Short chords.** Group by start bin. Endpoints occupy three consecutive bins and the second derivative ratio is at most $2\delta^{3|p|}\le 2e^{3/8}<8$. Scale vertically and use $\Psi(n)$. Separate start bins by residue modulo three so distinct bins in a class have disjoint domains. Merge these three classes and the long chords, obtaining $O(n(\Psi(n)+\mathcal A(T)))$.

Finally apply [512](512_power_intervals_and_the_two_logarithmic_exceptions_on_algebraic_graphs.md#english). The exceptional intervals already have ratio at most eight and the others have $T\le (D+1)^{O(1)}$. Internal contributions on disjoint intervals add. Group remaining chords by a split abscissa they span, including finite domain ends when necessary. Apply the restriction estimate and 347 again. Use $\mathcal A(D^{O(1)})=O(\mathcal A(D))$ from [514](514_chord_envelopes_with_inverse_ackermann_dependence_on_the_degree.md#english), the general order-three bound, and 517 for the floors and face ends. $\square$

The [rational check](../experiments/verify_inner_zone_expiration.py) adds 31,034 simultaneous-activity comparisons on the parabola instances of 519, including nonempty lists with no ceiling switches.
