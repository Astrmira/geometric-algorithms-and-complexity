# 414　单张面上能被一批测试点发现的换线，紧阶只看测试数

2026-12-17 · [English proof](#english) · [公共凸多边形](413_convex_supports_of_letters_spanning_a_face_interval.md#main) · [本地字母](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#local) · [下包络例](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main)

<a id="main"></a>

## 1　定理

平面中 $s$ 条一般位置线段。每条有向支撑线写成 $\ell=(a,b,c)$，其左侧满足 $ax+by+c>0$，允许乘正数。沿一张面的全部边界按面在左行走。选至多 $D$ 个非零齐次向量 $q$，比较 $\operatorname{sgn}\langle\ell,q\rangle$。这包括平面点及无穷远方向。允许在看到排列和面以后选。相邻两条有向边的符号向量不同时，记一次变化。一处变化即使被许多向量检测到，也只算一次。可另在每条有向开边上任选一个位置，同时用至多 $D$ 条直线记录这些位置的侧别。

**定理 1。** 对任意上述选择，两类变化的并集满足
$$
            \boxed{\#\text{变化}=O\big(s\mathcal A(\min\{s,D\})\big).}        \tag{1}
$$
$D\ge1$，$\mathcal A(u)=1+\alpha(\lceil u\rceil+2)$ 如 [326](326_balanced_groups_and_unavoidable_envelope_switches.md#main)。只数真横穿处、只用无穷远方向、只看下包络时，允许选输入的最坏情形已达到此阶（$s\ge2$）。

若支撑全为非竖直，改用不随行走方向改变的正上方作正侧，仍有 (1)。把横向分量的符号加入方向测试即可，因为反向归一只在该符号变化处可能额外产生影响。

<a id="upper"></a>

## 2　用端位分块，贯穿部分只花线性次数

$D\ge s$ 直接用 [183 §2](183_dominating_segments_and_single_face_complexity.md#blocks) 的有向序列和[三阶序列上界](https://arxiv.org/abs/1204.1086)。以下 $D<s$。每个边界圈写成有向标号的线性序列，略去的首尾相邻只付一次。各圈不同标号数的总和至多 $4s$，见 [348 式 (4)](348_fractional_face_combination_with_an_additive_cost_per_segment.md#order)。

一圈有 $u$ 个标号。标出每个标号的首、末位。若 $u<D$，直接对整圈用三阶序列上界。否则按每 $D$ 个标记切为一段，至多 $1+2u/D$ 段，各段至多 $D$ 个标记，段间变化另付一次。

在一段内，把含本段端位的标号称作本地标号。其余出现的标号都贯穿本段。删去贯穿位置时，先把各个非空的连续本地串**分开**。不同本地串没有共同标号。否则同一标号的两次出现间有贯穿标号，再在本段两侧各补该贯穿标号就有五次交替。故各本地串的总长度 $O(D\mathcal A(D))$，见 [347 引理 2](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#local)。所有接触本地位置的变化至多为此数两倍。

其余变化出现在贯穿投影中。由 [413](413_convex_supports_of_letters_spanning_a_face_interval.md#main)，这些位置及有向支撑按同一个凸多边形的正向边界排列。每个位置测试的直线在整圈至多截出两个变号处，计零也只有常数次。每个有限测试点看不到左开半平面的那些边也只占一个连续的可见弧，边界共线计零只多常数次。具体地，从外点看凸多边形，遇到的近端边构成两条极限切线之间的一条边界链，从内点看则全为正，边界点只可能在一个面上取零。无穷远方向用法向的角次序相同。故每段只付 $O(D)$ 次贯穿变化。各段、各圈相加即得 (1)。$\square$

**一般形式。** 同一证明适用于任意一批已指定位置及支撑上的标记。只要在任意一段贯穿投影上沿凸边界至多变化 $O(D)$ 次，就有 (1)。例如 $D$ 根平行测试线可用来比较换线邻近位置的横坐标档。不能把一条长边内部穿过的每根测试线分别计入，这里只读每次边使用的一个位置。

<a id="lower"></a>

## 3　匹配下界

置 $a=\min\{s,D+1\}$。在 $a$ 条段上用 [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main) 的下包络下界。取斜率互异的一般扰动，保留已指定的严格换线。取相邻斜率之间的 $a-1$ 个方向。每处真换线都在两条段的同一侧行走，故至少一个方向发现变化。在互不交叠的横坐标区间内放 $\lfloor s/a\rfloor$ 份平移副本，对斜率作足够小的不同扰动，共用这份方向表。剩余段另放。所有指定换线均接触同一个无界面，条数为 $\Omega(s\mathcal A(a))$。有界的小 $a\ge2$ 用含一次换线的两段例补足常数。$\square$

<a id="measures"></a>

## 4　分数版本

给测试向量任意概率分布，每处相邻变化 $\xi$ 记单次发现概率 $d_\xi$。取 $D$ 次独立测试，见到该处的概率 $1-(1-d_\xi)^D$ 至少为 $(1-e^{-1})\min\{1,Dd_\xi\}$。故
$$
     \sum_\xi\min\{1,Dd_\xi\}=O\big(s\mathcal A(\min\{s,D\})\big),\qquad
     \sum_\xi d_\xi^\gamma=O_\gamma(s)\quad(\gamma>0).                     \tag{2}
$$
第二式按 $2^{-j-1}<d_\xi\le2^{-j}$ 取 $D=2^{j+1}$ 分层，使用 $\mathcal A(2^{j+1})=O(1+j)$。分布也可事后选定。

<a id="english"></a>

## English proof

On each boundary walk of one face of $s$ segments in general position, orient the edges with the face to the left. Write $\ell=(a,b,c)$ so that $ax+by+c>0$ on the left. Choose up to $D\ge1$ homogeneous test vectors $q\ne0$ and record $\operatorname{sgn}\langle\ell,q\rangle$. These allow finite points and directions at infinity. Also choose one position per oriented open edge and compare those positions with up to $D$ test lines. Count a transition once if either sign vector changes between consecutive uses, including transitions to or from zero.

**The bound is $O(s\mathcal A(\min\{s,D\}))$**, where $\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$. It holds for tests chosen after seeing the face. One can normalize nonvertical supports with the upper side positive by adding a direction test for the sign of horizontal motion.

Write the oriented words of [183](183_dominating_segments_and_single_face_complexity.md#blocks). The sum of their alphabet sizes is at most $4s$ by [348, (4)](348_fractional_face_combination_with_an_additive_cost_per_segment.md#order). The usual [order-three bound](https://arxiv.org/abs/1204.1086) suffices for $D\ge s$ or for a walk with $u<D$ symbols. In any other walk mark the first and last occurrence of each symbol. Cut every $D$ marks, paying once per cut and once at the wraparound. There are at most $1+2u/D$ blocks.

In a block, call a symbol local if it has a mark there. All other symbols present span the block. Contiguous strings of local occurrences separated by a spanning occurrence use disjoint alphabets. Indeed, enclosing a spanning symbol between two copies of a local one gives a five-term alternation by adjoining the spanning symbol before and after the block. So all local positions together cost $O(D\mathcal A(D))$ by [347, Lemma 2](347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#local). At most twice this many transitions touch them.

All other transitions persist in the spanning projection. By [413](413_convex_supports_of_letters_spanning_a_face_interval.md#main), the selected positions and supports follow the positive boundary of a common convex polygon. A test line changes side only constantly often, including zeros. For any finite test point outside the polygon, the near edges seen between the two extreme tangents form one boundary chain. Inside the polygon all signs are positive, with zeros on at most one face for boundary points. Directions at infinity obey the same constant bound by angular order of the normals. This costs $O(D)$ per block. Summing proves the claim. More generally the proof only needs $O(D)$ changes on each such spanning projection. Counting every line crossing in the interior of a long edge would be a different statistic.

For sharpness use $a=\min\{s,D+1\}$ segments from the [lower-envelope construction of 321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main), $s\ge2$. Perturb to distinct slopes preserving the prescribed switches. Choose $a-1$ directions separating successive slopes. Every true switch changes the sign at some chosen direction. Put $\lfloor s/a\rfloor$ translated copies in disjoint horizontal intervals and make sufficiently small independent perturbations keeping the same tests. Place any remaining segments away. The specified switches are incident to the same unbounded face and give $\Omega(s\mathcal A(a))$. For bounded small $a$ a crossing pair suffices up to constants.

Finally take any probability measure on tests and let $d_\xi$ be the chance of detecting transition $\xi$. With $D$ independent draws, $1-(1-d_\xi)^D\ge(1-e^{-1})\min\{1,Dd_\xi\}$. Thus
$$
        \sum_\xi\min\{1,Dd_\xi\}=O(s\mathcal A(\min\{s,D\})),\qquad
        \sum_\xi d_\xi^\gamma=O_\gamma(s)\quad(\gamma>0).
$$
For the second bound take $D=2^{j+1}$ on the level $2^{-j-1}<d_\xi\le2^{-j}$ and sum using $\mathcal A(2^{j+1})=O(1+j)$.
