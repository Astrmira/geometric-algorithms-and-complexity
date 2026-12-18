# 531　一次进入清空一块矩形，同根释放的孩子在以后各占一段

2026-12-18 · [English proof](#english) · [共同在场次序](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#word) · [弦上的扫描森林](530_a_sweep_forest_on_the_chords_and_the_exact_cost_of_releases.md#main) · [进入距离](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#record)

<a id="main"></a>

## 1　后面的见证可以来自任意上链

把 517 的所有上链按接触升序连接，同一行仍按上链横坐标从左到右读。每段在相对内部选严格见证。以下各接触仍从每份不同的名单中仅取一次。固定左半段方向和 $K=256M^2$。

**定理 1。** 取中心为 $j$ 的一条内部记录，进入点为 $y=a_j+d$，接触为 $t$。若 $T>t$ 是同一中心在这一方向上的另一条内部记录的接触，则在这两次 $j$ 的见证之间不能读到任何其他满足
$$
                          a_j-10d\le a_h<t                          \tag{1}
$$
的标号 $h$。特别地，把所有上链片记为 $(a_h,t_h)$，去掉 $j$ 后矩形
$$
                              [a_j-10d,t)\times(t,T)               \tag{2}
$$
为空。这包括不在删减表中、甚至没有内部记录的标号。

**证明。** 假设读到了 $h$。由于 $a_h<t$，它在 $t$ 也在场。在 $y$ 处比较两条在场弦，由 510 式 (3) 得
$$
           d s_j/2\le H_j(y)\le H_h(y)\le 11M d s_h .
$$
因此
$$
       b_h\ge a_j-10d+s_j/(22M)
                 \ge a_j+\left(1/(22M)-10M/K^2\right)s_j
                 >a_j+s_j/K>T .
$$
这里 $d\le M s_j/K^2$，末项来自 $j$ 在 $T$ 处的出邻弦。故这三次见证处两弦始终共同在场。包含时不能两者都获胜，交错时由 522 第 2 节不能先 $j$ 后 $h$ 再 $j$。证明同时处理了中间见证位于第一行末部或最后一行前部的情形。$\square$

<a id="cluster"></a>

## 2　起点在短区间内的一批弦

固定起点区间 $B$，长度为 $D>0$。用 525 第 2 节余表，允许再取子表。对于 $a_j\in B$，从 $j$ 在余表中首次满足 $d\ge D$ 的记录起，到该中心最后一次余表记录为止，取闭接触区间 $L_j$。若没有这种记录就不取区间。

**推论 2。** 所有 $L_j$ 两两不交，端点也不共用。在 $L_j$ 内，其他起点在 $B$ 中的标号，只有在首行的 $j$ 以前才可能有上链见证。

**证明。** 取 $L_j$ 首行，接触记为 $t$。有 $t-a_j>100d$ 且 $d\ge D$，故 $B\subset[a_j-10d,t)$。在原始表中，$L_j$ 末行之后还有 $j$ 的内部记录，因为每个中心的末两次都已删去。取其中一次为 $T$，用定理 1 即得见证限制。两个区间若有同一首行，就按该行两见证的先后用较早的一个排除较晚的一个。若首行不同，则较晚的首行不能落入较早的闭区间。$\square$

<a id="children"></a>

## 3　同一个根释放以后

在 530 的森林中，固定父亲 $j$。每个标记孩子 $k$ 只取标记所在行之后的余表记录，非空时记其首末接触之间的闭区间为 $P_{j,k}$。则
$$
          P_{j,k}\subset (b_j,b_k),\qquad
          P_{j,k}\cap P_{j,h}=\varnothing\quad(k\ne h).            \tag{3}
$$
并且在 $P_{j,k}$ 的首行读到 $k$ 后，直至末行读完，所有起点在 $[a_j,b_j]$ 中的其他标号都不能出现。

事实上，取 $B=[a_j,b_j]$。530 式 (3)、(4) 给 $a_k<a_j+s_j/K$，而标记后的每个 $d'>129(b_j-a_k)>s_j$，于是可用推论 2。也可以直接对标记后的首次记录用定理 1。这里无须各孩子同属一个端点组，或在下一次出现时有相近的进入距离。

若对每条有后续记录的标记边给一笔重量，等于 $P_{j,k}$ 覆盖的非空行数，则固定 $j$ 的总重至多是 $b_j$ 以后的行数。列的末次标记至多再损失 $n$ 笔。这仍是按父亲分开算的上界。不同父亲的这些区间能否同时大量重叠，是用 530 式 (1) 获得线性界时仍需处理的问题。

[有理数复算](../experiments/verify_inner_zone_expiration.py)在 9,338 行未删减上链上核对 4,555 次标记释放，并在 71 对中心复用之间核对 1,133 个见证位置。未删减表上的森林只使用 530 第 2 节的共同在场次序，未将四步间隔应用到该表。

<a id="english"></a>

## English proof

Concatenate the ceilings by increasing contact and read each from left to right, with strict witnesses in the relative interiors of the pieces. Use one contact per distinct active set. Fix the left-half orientation of Note 517 and $K=256M^2$.

**Vacant rectangle.** Let $j$ have an internal record with entry $y=a_j+d$ at contact $t$, and another internal record in this orientation at $T>t$. Between these two witnesses of $j$, no other ceiling label $h$ can have $a_j-10d\le a_h<t$. In particular, upon plotting all ceiling pieces as pairs of start and contact and removing label $j$, the rectangle $[a_j-10d,t)\times(t,T)$ is empty.

Indeed, such a label would be active at $t$. Comparing the active chords at $y$ gives
$$
            d s_j/2\le H_j(y)\le H_h(y)\le 11M d s_h.
$$
Since $d\le M s_j/K^2$, this implies
$$
       b_h\ge a_j+\left(1/(22M)-10M/K^2\right)s_j
                   >a_j+s_j/K>T.
$$
The last inequality uses the outgoing neighbour of $j$ at $T$. With both chords active throughout, strict containment excludes one winner and interlacing endpoints exclude the order $j,h,j$ by §2 of Note 522. The argument also applies to intermediate witnesses in the first or last row. The intermediate label need not have any internal record.

**Disjoint spans.** Fix an interval $B$ of starts of length $D>0$. In any subtable retained in §2 of Note 525, take each centre starting in $B$ from its first record with $d\ge D$ to its last retained record, omitting empty cases. These closed contact spans are pairwise disjoint. Indeed, at the first record $t-a_j>100d$, so $B\subset[a_j-10d,t)$. Beyond the last record in the span there is still an original record of $j$, since the last two were deleted. Use it as $T$ in the preceding proof. No other label starting in $B$ can occur after $j$ in the first row or anywhere in the span's later rows. A shared first row is excluded by applying the conclusion to the earlier of the two witnesses.

For any parent $j$ of Note 530, let $P_{j,k}$ be the closed span of the retained records of its marked child $k$ strictly after the marking row, when nonempty. Then
$$
                   P_{j,k}\subset (b_j,b_k)
        \quad\text{and}\quad P_{j,k}\cap P_{j,h}=\varnothing\quad(k\ne h).
$$
Take $B=[a_j,b_j]$. Equations (3) and (4) of Note 530 give $a_k<a_j+s_j/K$ and $d'>129(b_j-a_k)>s_j$ after marking. The disjoint span result applies, as does the exclusion of every other label starting in $B$ after the first witness of $k$ through the end of its last row.

Thus the total number of nonempty rows covered by these spans, summed over the marked children of one parent, is at most the number of rows after that parent's right endpoint. At most $n$ marks in all have no subsequent record of their child. Overlaps across different parents still require a bound to obtain linearity from (1) of Note 530.
