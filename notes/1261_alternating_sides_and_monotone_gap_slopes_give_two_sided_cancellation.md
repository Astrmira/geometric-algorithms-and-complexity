# 1261　交替的两侧和单调的斜率迫使双向抵消

2026-12-24 UTC · 手册第 2 问 · [双重次序](1259_positive_mass_blocks_with_two_simultaneous_orders_from_por.md#main) · [窄档](1260_reading_each_adjacent_ratio_by_a_fixed_line_with_two_proportional_blocks.md#bins) · [English proof](#english)

<a id="main"></a>

## 1　两个余坐标

在 1259 的 $2t+1$ 个组中，按
$$
                         B_0,A_1,B_1,\ldots,A_t,B_t
$$
排列。从每个 $B_j$ 固定一项 $b_j$。从各 $A_i$ 子表中独立均匀标出一项 $a_i$，子表大小都趋于无穷。这里用不到窄档条件。对每一份标记，在投影坐标上取非零线性式 $Y$ 消去所有标记，另取 $Z=z-L(v)$ 消去所有标记。它们存在，且在原齐次空间中共同核恰为标记张成的空间。对其余标号令 $s=Z/Y$，分母非零且各比值互异，分别由投影和原空间的一般位置保证。

**引理 1。** 可固定每个子表中常数个辅助标号，数目只依赖 $d$。对于至少一半的标记元组，以下性质同时成立。

* 间隔点 $b_j$ 的 $Y$ 符号交替，其 $s$ 严格单调。
* 对每个 $i$，可从第 $i$ 份辅助表中取两个非标记点，其 $Y$ 符号相反，斜率 $s$ 落在去掉所有间隔点斜率后的同一开区间。

因而对每个 $i$，将一个辅助点与一个间隔点正组合到 $Y=0$ 时，能得到 $Z$ 的两个严格符号。结论允许逐列乘任意正数，也允许在投影中统一改基。

<a id="order"></a>

## 2　交替与单调

任取 $t+1$ 个不同组递增排列的投影列，其行列式在 $u$ 坐标为正，证明见 [1259 末段](1259_positive_mass_blocks_with_two_simultaneous_orders_from_por.md#mass)。$Y(b_j)$ 正比于把 $b_j$ 附在 $a_1,\ldots,a_t$ 后的投影行列式，故符号为固定符号乘 $(-1)^{t-j}$。对 $j<l$，把 $b_j,b_l$ 依次放在全部标记后，原空间齐次行列式符号为固定符号乘 $(-1)^{2t-j-l}$，由组序和 1259 的全维符号条件。此行列式又等于
$$
                      C Y(b_j)Y(b_l)(s(b_l)-s(b_j))
$$
其中 $C\ne0$ 只依赖标记和坐标。故 $s(b_l)-s(b_j)$ 符号恒定。

<a id="flank"></a>

## 3　辅助点与标记共用一次抽样

固定 $i$、其余标记及全部间隔点。记 $A_-$ 为其余标记按序组成的表。给第 $i$ 份子表任取一个全序。对 $p<p'$ 的无序对，将下列行列式的符号一起作为颜色，前者用投影列，后者用原齐次列。
$$
                    [A_-,p,p'], \qquad
                    [A_-,p,p',b_j]\quad(0\le j\le t).
$$
取这个有限颜色数的三角形 Ramsey 数 $M$。任意同色三角形的中项作为 $a_i$ 时，两端满足引理第二条。确实把中项固定在行列式的倒数第二个投影位置时，交换次序让两端的全部符号一起反向。第一个符号给出 $Y$ 的相反符号，用对应的全维行列式除以投影行列式则给出两端斜率相对每个 $s(b_j)$ 的同一侧。列顺序的固定换位无影响。

在任何辅助表连同标记构成的集合中，不能作此中项的标号少于 $M$ 个，否则它们内部已有同色三角形。预先在每个子表均匀无放回抽 $m\ge 8tM$ 个辅助标号，与查询独立。标记落入其样本的总概率为 $o(1)$。对每个位置，在不碰撞时给定无序并集和其余标记，标记在 $m+1$ 项中均匀，失败概率小于 $M/(m+1)$。取并再取平均，可固定同一份样本使至少一半元组全部成功。

<a id="cancel"></a>

## 4　从符号到正组合

对每个 $j$，选 $Y$ 与 $b_j$ 相反的那个辅助点 $p$，将两列正组合至 $Y=0$。所得 $Z$ 的符号为
$$
                     \operatorname{sgn}Y(b_j)\,
                     \operatorname{sgn}(s(b_j)-s(p)).
$$
第二因子不依赖于选哪一个辅助点，随 $j$ 至多改变一次。第一因子逐项交替，$t+1=d\ge3$，故乘积必有两个符号。再正组合这两份结果便同时消去 $Y,Z$。$\square$

两组余坐标在这里各有用途。$Y$ 决定少量间隔点能否将辅助点拉回标记的投影超平面。$Z$ 只使用符号，不要求末坐标有任何大小界。若只剩两个间隔点，乘积恒号尚有可能，这个论证没有给出平面的线性上界。

<a id="english"></a>

## English proof

Order the groups of [1259](1259_positive_mass_blocks_with_two_simultaneous_orders_from_por.md#main) as $B_0,A_1,B_1,\ldots,A_t,B_t$. Fix $b_j\in B_j$. Mark $a_i$ uniformly and independently in growing sublists of the $A_i$. Take a nonzero projected linear form $Y$ vanishing at the marks and $Z=z-L(v)$ vanishing there. Their common kernel in homogeneous space is exactly the span of the marks. For all other labels $s=Z/Y$ is finite and distinct by the two general position assumptions.

The signs of $Y(b_j)$ alternate. Indeed increasing projected determinants in $u$ coordinates are positive by the product estimate of 1259. Appending $b_j$ to the marks contributes sign $(-1)^{t-j}$ up to a fixed sign. For $j<l$, the full determinant appending $b_j,b_l$ has sign $(-1)^{2t-j-l}$ up to a fixed sign by the full order property. It equals
$$
                   C Y(b_j)Y(b_l)(s(b_l)-s(b_j))
$$
with a common nonzero $C$. Hence gap slopes are strictly monotone.

For each $i$ fix the other marks $A_-$ and the gaps. Order its sublist arbitrarily. Color each unordered pair $p<p'$ by the signs of the projected determinant $[A_-,p,p']$ and all full determinants $[A_-,p,p',b_j]$. Let $M$ be the triangle Ramsey number for this many colors. If the middle of a monochromatic triangle is the mark, the two ends have opposite $Y$ and their slopes are in the same component of the complement of the gap slopes. Indeed putting the middle first in each pair reverses all signs together on one end. The projected signs give opposite sides and dividing the full determinants by the projected ones gives the same comparisons with every gap slope.

In any set fewer than $M$ labels fail to serve as a middle, or these failures contain a monochromatic triangle. Independently sample $m\ge8tM$ auxiliary labels without replacement in each group, independently of the marks. Collisions with marks cost $o(1)$. In each group conditional on no collision, the unordered union and the other marks, the mark is uniform on $m+1$ labels. Failure has probability below $M/(m+1)$. By the union bound and averaging, fixed auxiliary samples suffice simultaneously for at least half the mark tuples.

For each $i$ and gap $b_j$ choose the auxiliary end $p$ with opposite $Y$. A positive combination killing $Y$ has $Z$ of sign
$$
                \operatorname{sgn}Y(b_j)\,
                \operatorname{sgn}(s(b_j)-s(p)).
$$
The second factor is independent of the choice of end and changes at most once. The first alternates on $d\ge3$ terms. Both signs occur. A further positive combination kills $Y,Z$ simultaneously. These statements are invariant under positive rescaling of columns and a common projected change of basis. $\square$
