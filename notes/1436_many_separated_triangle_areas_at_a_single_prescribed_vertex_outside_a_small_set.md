# 1436　几乎每个顶点都能读到近线性多档三角形面积

2026-12-24 UTC · 手册第 2 问 · [条件和此前弓高估计](1347_projective_projections_and_additive_energy_in_near_incidence_tables.md#english) · [按使用间隔分批](751_a_single_positive_singular_direction_carries_all_late_errors.md) · [English proof](#english)

<a id="main"></a>

## 1　同时固定顶点和横向跨度

沿用 1347 第 1 节的后期表条件。给定任意子集 $S$，允许先将全部点分别移动至多 $\rho=H_-B^{-10}$。对 $p\in S$，只考虑三个顶点都在 $S$、在同一后期行上出现、包含 $p$ 的三角形。取非零面积的最长倍增长度为 $L_S(p)$。有
$$
       |S|\le m^{2+o(1)}(1+\max_{p\in S} L_S(p)).
$$
若 $|S|=m^{3+o(1)}$，则除至多 $m^{3-\delta+o(1)}$ 个顶点外，每个顶点都能给出至少 $m^{1-\delta}$ 档，$0<\delta<1$ 固定。对每个这样的顶点还可另行固定一档横向跨度，取出的三角形跨度之比至多二，且同一批三角形对所有允许的移动都有效。跨度在原坐标中计算。

此前弓高对应面积除以横距。若横距没有位数上限，不能径直把两者互换。这里按同一标号的两次使用间隔分批，使表中每个标号每批只出现少量次数。再在全体横坐标上沿最大空隙二分。下降时进入较小一侧的标号各有一份短尺度表。在一行内，可让大量标号分别充当面积证书的顶点，同时从自己的表中读出跨度。

<a id="english"></a>

## English proof

Use the later table of Note 1347, Section 1, writing $p$ both for a label and its position. Only the following hypotheses are used. There are at most $m^{3+o(1)}$ labels and ordered rows, each row with at most $m$ distinct labels. Every label occurs in at least $m^{1-o(1)}$ rows. The coordinates satisfy $0\le x\le1$, $|y|\le B$, where $B\ge 2n/\omega$ with $n$ at least the number of labels and $0<\omega\le1$. Each closed abscissa interval of length $\omega$ contains at most $m^{o(1)}$ entries of a row. Row $i$ lies in a vertical band of half-width $H_i/100$ around an affine function, and its positive heights $H_i$ are nondecreasing with minimum $H_-\le1$.

For every $w>0$ and $1\le t\le m$, among entries of a row with at least $t$ previous occurrences at heights at least $16w$, any vertical band of half-width $w$ around an affine function contains at most $m^{o(1)}(m/t+1)$ such entries. The subpower factors are uniform.

For a subset $S$ and $p\in S$ consider triples containing $p$ in a common later row, all vertices from $S$. Define $L_S(p)$ to be the maximum number of such triples, in a fixed order, with the following simultaneous properties.

* Their original horizontal spans are in one dyadic bin.
* After any perturbation of all positions by at most $\rho=H_-B^{-10}$ in maximum norm, their absolute affine determinants are positive and successively at least double.

A determinant is twice the area. The perturbations need not preserve the row conditions.

**Theorem.** For every nonempty subset,
$$
                |S|\le m^{2+o(1)}(1+\max_{p\in S} L_S(p)).          \tag{1}
$$
Consequently at most $m^{2+o(1)}(1+D)$ labels in $S$ have $L_S(p)\le D$ for any $D\ge0$. Apply (1) to that subset, using monotonicity.

**Proof.** Write $N=|S|$, $a=N/m^2$. Fix any sufficiently small constant $\epsilon>0$. We may assume $a\ge m^{4\epsilon}$, as otherwise the bound with loss $m^{4\epsilon}$ holds trivially. Put
$$
                       t=\lceil m^{1+2\epsilon}/a\rceil .
$$
This lies between one and $m$ for large $m$. Ignore the first $t$ occurrences of each label in $S$, retaining them in its history. For every remaining occurrence look at the difference of row numbers to its $t$-th preceding occurrence. Keep the most frequent dyadic bin $[d,2d)$ of these differences. There are $O(\log m)$ bins, so we retain at least $Nm^{1-o(1)}$ occurrences. Remove rows with fewer than $a m^{-\epsilon}$ retained entries. This costs at most $m^{3+o(1)} a m^{-\epsilon}=o(Nm^{1-o(1)})$, where the right-hand comparison is to the preceding lower bound.

Divide the original row numbers into consecutive blocks of $d$, numbered from zero. Block $b$ starts at $bd+1$. Let $h_b$ be the height at row $\max(1,(b-2)d+1)$, and $H_b^+$ the height at its last row, truncating the final block. Every retained entry in the block has at least $t$ previous uses with height at least $h_b$. A label occurs at most $t$ times among the retained entries of the block, since otherwise its last retained occurrence would have its $t$-th predecessor at distance less than $d$. If $b'\ge b+3$, then $h_{b'}\ge H_b^+$.

On $S$ form a binary tree by splitting each node with distinct abscissae at a largest gap in its sorted abscissae. Stop at a single abscissa. Mark the smaller child by population at every split, breaking ties arbitrarily. Each label enters a marked child at most $\log_2 N$ times. If a set of entries in a node meets both children, its span $w'$ is between that node's splitting gap and $N$ times the gap. Thus the possible dyadic bins of such spans for a given label in a marked child number at most $O(\log^2(2N))$ over its path.

In a retained row of size $r$ start at the root. While the current node contains at least $r/2$ retained entries of this row, descend as follows. If only one child meets the retained entries, take it. If both do, assign all retained entries in the marked child to this node and descend to the unmarked child. A terminal node contains at most $m^{o(1)}<r/2$ entries. Thus at least half the row is assigned at steps with both children occupied.

For each assigned $p$, take all the retained row entries in the node where it was assigned. Their span $w'$ exceeds $\omega$ by the row window bound. Choose a farthest entry $v$ in abscissa from $p$, so $|x_v-x_p|\ge w'/2$. The band of half-width $h_b/16$ about $pv$ contains at most
$$
                      m^{o(1)}(m/t+1)=o(a m^{-\epsilon})
$$
of these entries by the history bound. Choose $u$ outside it. The original absolute determinant of $p,v,u$ is greater than $w'h_b/32$. It is at most $w'H_b^+/50$ by subtracting the affine function of the row and using the full span. Its actual horizontal span is in $[w'/2,w']$.

In particular $H_b^+>(50/32)h_b$ in each occupied block. The determinant changes by $O(B\rho)=o(\omega H_-)$ uniformly under the allowed perturbations. Thus it stays in $[w'h_b/40,w'H_b^+/40]$.

Some label is assigned at least $m^{1-o(1)}$ times, in at least $m^{1-o(1)}/t$ distinct blocks. Keep one assignment per such block. By the tree bound, up to logarithmic factors we can fix the dyadic bin of $w'$ and also that of the actual span. Keep one residue class of $b$ modulo three and then every sixth remaining block. Between successive choices there are five intermediate blocks of growth greater than $50/32$, with adjacent height windows disjoint in their interiors. This overcomes the factor of two in $w'$ and leaves a factor greater than two between consecutive determinant ranges. We obtain $L_S(p)\ge a m^{-2\epsilon-o(1)}$. Since $\epsilon$ is arbitrary, this proves (1). $\square$
