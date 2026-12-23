# 1028　同时跟踪全部实际交段，浅层标签的出入和倒序只按变化计

2026-12-23 UTC · [长列上的四个邻居](1027_four_ordered_neighbours_on_strict_red_walls_of_the_original_columns.md#main) · [真实交段](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#sample) · [按红墙计的交对费](916_linear_excess_for_the_actual_intersection_price_of_every_red_contact.md#main) · [English proof](#english)

<a id="main"></a>

## 1　沿交线走，不沿墙走

用 1027 的长列和严格墙。固定原样本资料，以下暂取横截一般位置。对非真 $i,j$ 的每个开交段
$$
        \gamma\subset T_i\cap T_j\cap\Omega_R
$$
取最大连通段，在相对内部按序列出一道道所遇严格墙。两端图册分别读。每道墙上有四个方向，来自 $i,j$ 这两条截线的正反两向。方向在整段上统一，按 $T_i$ 内交线的两侧及 $T_j$ 内的两侧记，不能逐墙换向。

在一侧的射线上，从本次交点到探测面自己的原边或墙的边界为止，列出实际横穿的其余非真标签，按距离排序得到词 $A$。只在实际截段上排，每个标签至多一次。记标签质量 $\mu_l=p+{\bf1}_{l\in G}\le2$。词尾用空号 $\bot$。对 $0<\lambda\le1/4$，每个标签独立以 $\lambda\mu_l$ 的概率留用，所有词共用同一张选择表。取词中第一个留下的字，若全空取 $\bot$，记为 $F(A)$。定义
$$
              d_\lambda(A,A')=\Pr\{F(A)\ne F(A')\}.
$$

**定理 1。** 对固定 $\lambda$，按全部无序对、各段、四侧、相邻两次横穿求和，
$$
        \boxed{\displaystyle
      \mathbb E\sum_{i<j}\mu_i\mu_j\sum_{\gamma,\text{侧}}
                   \sum_{A,A'\ \text{相继}}d_\lambda(A,A')
                      \le C N/\lambda .}                           \tag{1}
$$
只求和非真对，下同。这里没有假设所有原词短，没有按词长给横穿加权。外层期望只需对原资料取，$d_\lambda$ 已在给定资料后计算。

<a id="proof"></a>

## 2　只抽另一张面

固定第一个探测面 $i$，不抽它。对每个其他非真 $l$ 独立按 $\lambda\mu_l$ 抽入 $Y$。在 $T_i$ 上作 632 的图 $G_i$，再画 $Y$ 的实际交段，得 $G_i(Y)$。用 1027 平面引理，只在 $T_i$ 上沿每张入选 $j$ 的交段读两侧。将遇到原边、真面、中间体的停止统统改为 $\bot$。给定 $j$ 入选，任一相邻位置的改变概率正是 $d_\lambda(A,A')$，因为沿射线离开起点后不再遇到 $T_j$。其余标签的条件概率不变。取期望，得
$$
  \sum_{j\ne i}\lambda\mu_j
             \sum_{\gamma,\ i\text{ 的两侧}}\sum_{A,A'}d_\lambda(A,A')
             \le C\,\mathbb E_Y\big(|V(G_i(Y))|+|E(G_i(Y))|\big).     \tag{2}
$$
若交段内某处分属不同的原图边，按这些边端再加一次变化，仍由右端支付。每次横穿处对应同一道墙，保留下来的下一个图边就是该词的第一次入选。射线在探测面原边或墙边界以外的延长不参与。

将右侧乘 $\mu_i$ 并求和，只付 $O(N)$。可在另一独立表里以 $\mu_i/2$ 的概率选 $i$，把两表取并，按 632 的逐面估计。对于入选的 $i$，并表的其他交线只增加平面图的细分，可计入所有线段端点。在实际一般位置下也可直接按该篇式 (4) 数每个中间体接触和实际三重交。左边在两个方向各给两侧，于是 (1) 成立。$\square$

<a id="variation"></a>

## 3　无需实际抽样的后果

对 $L\ge1$，定义某字的位置费用为它之前所有字的总质量。称位置费用至多 $L$ 为浅。对相邻词 $A,A'$ 定义

* $D_L$ 为一边浅而另一边**完全没有**的字的质量和，两个方向都计。
* $I_L$ 为在两边均浅、但相对次序相反的无序字对的质量乘积和。
* $V_L$ 为一边浅、另一边虽有但位置费用大于 $2L$ 的字的质量和，两个方向都计。

有绝对常数使
$$
 \boxed{\displaystyle
 \mathbb E\sum_{i<j}\mu_i\mu_j\sum_{\gamma,\text{侧}}\sum_{A,A'}
               \left(\frac{D_L+V_L}{L^2}+\frac{I_L}{L^3}\right)
                         \le C N .}                               \tag{3}
$$
另对每条交段的同一侧取**沿途至少一次为浅**的不同标签的总质量 $U_L$，则
$$
           \mathbb E\sum_{i<j}\mu_i\mu_j
                          \sum_{\gamma,\text{侧}} U_L
                             \le C N L^2.                          \tag{4}
$$

取 $\lambda=1/(4L)$。质量 $O(L)$ 的前缀全部落空的概率有绝对正常数下界，因为单字率至多 $1/2$。对 $D_L$ 的一个字使其入选且浅前缀落空，它就是该边首选；另一边没有。在同一方向上各字事件互斥。对 $V_L$ 再要求另一词在该字之前、且不属于浅侧前缀的某个字入选。这部分质量至少为 $L$，与先前事件独立，概率至少 $1-e^{-1/4}$。所以 $D_L+V_L\le C L d_\lambda$。

对倒序对，让两字都入选，除它们以外使两词中在这两字之前的字全部落空，所需排除质量至多 $2L$。两张词现在给出不同的首字，且首字对唯一确定这只无序对。故 $I_L\le C L^2 d_\lambda$。代入 (1) 得 (3)。

对 (4)，每个曾为浅的字只指定一次浅出现，成为当处首字的概率至少为 $c\mu_l/L$。实际沿途有过的不同首字数至多一加变化数。用 (1) 和 632 的实际开段总权界得 (4)。以上估计可先用于任意充分小的一般扰动，按 1027 的约定处理原来的严格事件。若有等高需保留一份一致的微扰次序。$\square$

**限制。** 完全相同的长词可以在很多道墙上重复而不增加 (1)。这里控制了整份输入的变化和浅标签并集，尚未把一条长而恒定的表的前缀纪录费用消掉。

<a id="english"></a>

## English proof

For each actual pair segment in the open residual region, list strict wall crossings in order. Each of the four fixed sides gives at a crossing the ordered list of actual further nonreal labels encountered before the probe rim or strict wall boundary. Select labels independently with probabilities $\lambda\mu_l$, with the same choices across positions. The probability of different first selected letters, including the empty outcome, defines $d_\lambda$.

Keep the first plate $i$ fixed. On this plate insert the traces of independently selected probes. For every selected $j$ apply the planar lemma of Note 1027 on the two sides of its trace, counting all nonprobe stops alike. Conditional on selecting $j$, that label never occurs again on a ray from the intersection. The probability of a change between two positions is precisely $d_\lambda$. This proves (2). To sum the right side with weights $\mu_i$, take an independent sample at rate $\mu_i/2$ and use the total planar graph estimate of Note 632 on the union. Summing both orientations proves (1) with just one inverse rate.

At rate $1/(4L)$, a letter preceded by mass at most $L$ becomes first with probability at least a constant times its mass divided by $L$. If it disappears, the other answer differs. If its new preceding mass exceeds $2L$, at least $L$ of new preceding mass outside the old prefix can supply a different answer with constant conditional probability. For an inversion shallow in both lists, select both letters and avoid their other predecessors in both lists. The differing answers identify the unordered pair. Summing these disjoint events proves (3). For (4) choose one shallow occurrence per distinct letter. The number of distinct first letters seen is bounded by one plus the number of changes. Use (1) and the total weight of actual residual segments.
