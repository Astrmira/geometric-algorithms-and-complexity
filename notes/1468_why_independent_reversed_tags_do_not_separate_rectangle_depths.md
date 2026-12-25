# 1468　逐组添反序尾号不能错开位逆序矩形的覆盖高峰

2026-12-25 UTC · 手册第 2 问 · [位逆序图](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md#upper) · [单端熵问题](1452_when_the_entropy_of_just_one_list_suffices_for_rectangle_selection.md#main) · [English proof](#english)

<a id="main"></a>

## 1　候选构造与计数

在两份平面概率表 $\mu,\nu$ 上给有向点对赋权 $0\le w_{pz}\le\mu_p\nu_z$，总权为 $\alpha>0$。记闭轴平行矩形的最大覆盖权为 $D$。我们希望判断 $D\gtrsim\alpha^2/(1+H(\mu_x))$ 是否普遍成立。

按次序取 $J$ 组，第 $j$ 组有长 $\ell_j$ 的二进词和一个 $0$ 至 $g-1$ 的尾号。目标点第一坐标按组号递增作混合进制读数，每组先读词再读尾号。第二坐标按组号递减，组内先读倒序词再读尾号的补数。记 $Mg=\prod_j (g2^{\ell_j})$。目标等权。

第 $j$ 类起点保留第 $j$ 个词和其他各组的全部数据。在两轴上写到第 $j$ 个词为止，此后各位全部写成最大值。每个这样的标号给质量 $w_j/M$，$\sum_j w_j\le1$，余权孤立。对第 $j$ 个词的每个零位，连向只把该位改一、尾号可任取、其他组不变的全部目标。取满乘积权。则
$$
      \alpha=\frac{\sum_j w_j\ell_j}{2M},\qquad
      D=\frac{\sum_j w_j\ell_j}{M^2}.
$$

固定组和翻转位，刺点的两轴前缀至多允许一个起点标号，因而至多有 $g$ 个目标。这个逐位上界可以在同一点同时达到。两轴读出的每个词全为一，每个尾号全为零。这个点允许混用两份不同的输入，故只要 $g>1$，不必是目标点。取三组、每组一位、$g=3$，按零起算，上述刺点为 $(129,129)$，同时位于九个矩形内。最先查到的 $(128,128)$ 也达到同一个上界。

## 2　为何有必要计算最大覆盖

取 $\ell_j=2^j$，$w_j=2^{-j}/J$，$g=J\ge2$。第一表横坐标熵有界，且 $\alpha=1/(2M)$。若每个刺点只能在常数个组达到逐位上限，其他组至多达到 $1/g$ 倍，则会得到 $D=O(1/(JM^2))$，足以推翻单端熵界。实际 $D=1/M^2$。两端组覆盖同一点时，对应的目标点可以不同，中间组在两轴读到的尾号无需互补。这个构造保留了同一目标的起点严格反序、各组横坐标数分层等性质，仍不足以否定单端熵界。

<a id="english"></a>

# Why independent reversed tags do not separate rectangle depths

**Abstract.** We calculate the exact maximum depth of a family of bit-reversal rectangles with a separate tag after each word. The two coordinate orders use opposite tags. The maximum over all test points can occur outside the support of both measures and is the sum of the separate maxima. This rules out a proposed obstruction to a one-sided entropy estimate.

## 1. Two mixed radix orders

Use $J$ blocks of positive bit lengths $\ell_j$ and an integer $g\ge1$. Write $d_j=g\,2^{\ell_j}$ and $Mg=\prod_j d_j$. A state specifies a word $v_j$ of length $\ell_j$ and a tag $b_j\in\{0,\ldots,g-1\}$ for every $j$. Write $\operatorname{rev}(v)$ for bit reversal, including leading zeros. The point $z$ of a state has coordinates given by the following lists of digits, with the corresponding radices $d_j$:
$$
      x:\ (gv_j+b_j)_{j=1}^{J},
      \qquad y:\ (g\operatorname{rev}(v_j)+g-1-b_j)_{j=J}^{1}.
$$
Use most significant digits first and zero-based coordinates. Give each state mass $1/(Mg)$ in the target list.

For source type $j$ take one label for every choice of all data except $b_j$. In both coordinates keep the digits preceding block $j$ and its word in the indicated order. Fill its tag and all remaining digits by their maximum values. Give each such source label mass $w_j/M$, for $w_j\ge0$ with $\sum_j w_j\le1$. Add any remaining mass at one isolated label. Coincident locations with different labels are allowed.

Join the source to all targets obtained by changing one zero of $v_j$ to a one and choosing any $b_j$. Use the full product of endpoint masses. Each selected pair is strictly increasing in both coordinates. For a fixed target, flipping its ones back to zeros in the order in which they occur in its first coordinate gives sources in strictly increasing first and strictly decreasing second coordinate order. Indeed the first differing bit in either coordinate precedes any of the filled tails relevant to that comparison.

## 2. Exact maximum

**Proposition.** The total pair weight $\alpha$ and the maximum weight $D$ of closed rectangles through a single point are
$$
     \alpha=\frac{\sum_j w_j\ell_j}{2M},
                       \qquad D=\frac{\sum_j w_j\ell_j}{M^2}.        \tag{1}
$$

*Proof.* Each bit of a fixed type yields $(M/2)g$ pairs of weight $w_j/(M^2g)$. For depth it suffices to consider integer test points, by rounding up in both coordinates. A point outside the coordinate range contributes nothing.

Fix a type and a bit. The digits preceding the active block in the first coordinate determine all earlier blocks. Those preceding it in the second coordinate determine all later blocks. Inside the active word, the bits before the flipped bit in the first coordinate and before its reversal in the second recover every other bit. All the indicated prefixes agree at the two ends of an edge, hence also at any test point in its rectangle. Thus at most one source label and at most $g$ targets are possible. This proves the upper bound on $D$.

On each axis independently use all-one words and all-zero tags as the test digits. For any chosen type and bit take the matching source and targets from the preceding paragraph. In the source the flipped bit is zero on both axes, so it precedes the test point in both orders. In the target, the active word is all ones. Its tag is at least the test tag on each axis. In case of equality, the remaining digits on that axis are all maximal, since they were fixed by the opposite prefix, with reversed words and complementary tags. Thus all $g$ targets dominate the test point. This holds at once for every type and bit. $\square$

For instance, three one-bit blocks and $g=3$ give test digits $3,3,3$ in base six on both axes. The point $(129,129)$ lies in nine rectangles. The nearby point $(128,128)$ found by enumeration attains the same maximum. When $g>1$ the two independent tag lists are incompatible with a single target. The rectangles of two different types can contain the test point using different target states.

## 3. Consequence for one-sided entropy

Take $J\ge2$, $g=J$, $\ell_j=2^j$, $w_j=2^{-j}/J$. The first-coordinate entropy of the source is bounded by an absolute constant. Indeed encoding the type including the isolated label costs at most $1+(\log_2 J)/J$ bits in entropy. Within type $j$ the logarithm of the number of possible first coordinates is at most
$$
                 \sum_{i\le j}2^i+(j-1)\log_2 J.
$$
Its average with weights $w_j$ is bounded. Yet (1) gives $\alpha=1/(2M)$ and $D=1/M^2$.

A bound of $O(1/(JM^2))$ on $D$ would have contradicted the [one-sided inequality](1452_when_the_entropy_of_just_one_list_suffices_for_rectangle_selection.md#english). In particular it would have sufficed to bound the number of targets through a test point by one per bit outside a constant number of types. The simultaneous attainment in (1) rules out that argument. The [counterexample for a stronger second-moment inequality](1453_failure_of_a_simultaneous_threshold_bound_even_on_a_decreasing_line.md#english) concerns a different assertion.
