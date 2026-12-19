# 692　换弦时可以翻到负端的另一侧

2026-12-19 · [English proof](#english) · [单侧封口](671_one_marked_price_per_selected_fold_for_all_opposite_ends.md#transfer) · [内墙](676_shortening_a_chord_once_at_its_positive_end.md#local) · [同时估计所有距离](679_one_exponential_remainder_for_all_distances_from_a_selected_fold.md#main) · [原退回量](680_an_averaged_escape_cost_for_strips_with_unbounded_excursions.md#main)

<a id="main"></a>

## 1　给每个块内的折线两条出路

取 673 的列路径。每个块 $i$ 的行区间为 $I_i=[a_i,b_i)$，相邻块所有公共行均过墙。用行号 $y$ 指单位 $[y,y+1)$。固定块中严格内部的折线 $f$，即 $a_i<f<b_i$。记 $\rho_+,\rho_-$ 为经过本块的行 $f,f-1$ 各自所在的实际极大行。对各自极大行，从 $i$ 到该行左、右末块的两条闭路径分别组成 $\mathcal P_+,\mathcal P_-$。定义
$$
 \begin{aligned}
 d_i^+(f)&=b_i-\max_{P\in\mathcal P_+}\min_{j\in P}b_j,\\
 d_i^-(f)&=\min_{P\in\mathcal P_-}\max_{j\in P}a_j-a_i,\\
 \eta_i(f)&=\min\{d_i^+(f),d_i^-(f)\}.
 \end{aligned}                                                   \tag{1}
$$
两个方向用的行可以在不同位置停止。上式取到零时，只要求一个列端能原高通行。

在一条组成块 $i$ 的原列 $D$ 中，取任一条红侧 $w$。令 $q_-,q_+$ 为 $D$ 在这条侧的两份选中端线记录。用 676 的价格 $B_\rho,C_q$，把 679 的 $Z_q$ 及常数一并入 $C'_q$。沿用 $N=r^2+mp^3$，$p=r/n$，$m$ 计实际三重交。有
$$
             \mathbb E\left(\sum_\rho e^{c B_\rho}
                                +\sum_q e^{c C'_q}\right)=O(N). \tag{2}
$$
允许预先作一次有固定上限的截短，常数可依赖这项上限。

**定理 1。** 令 $K$ 为一只长列矩形，其行区间为 $[f,b_i)$ 或 $[a_i,f)$，经过 $D$ 的相应全宽小带。允许 $w$ 在矩形内部。实际碰到四角图的纯标记数满足
$$
  \boxed{\displaystyle
     |G(V_K)|\le C\big(C'_{q_-}+C'_{q_+}+B_{\rho_-}
                                     +B_{\rho_+}+\eta_i(f)\big).} \tag{3}
$$
两只半块图可用同一份右端。选择较小的退回量时无须知道哪一张三角形将遇图。

<a id="switch"></a>

## 2　为什么能改用原矩形外的另一头

把本端翻到上方。以 $U$ 记真上沿，$g$ 记所检纯标记的平面高度。先排除遇到矩形两条蓝边所在普通真交整段的情形。列端的整段由对应 $C'_q$ 支付，$f$ 的整段由 $B_{\rho_+}$ 支付。按 637、676，余下者在两条蓝边异号，且在 $w$ 上的侧弦有实际横穿。

若负端就是列端，直接用 676 第 2 节和该端的 $C'_q$。以下 $f$ 为负，矩形另端 $t$ 为正。在 $w$ 上，
$$
                      g(f)<U(f),\qquad g(t)>U(t).
$$
由 671 引理 2 的开格论证，标记平面进入 $D$ 所属的开格 $Q^\circ$，而且 $Q$ 内整个闭截面都在实际三角形上。具体说，原侧弦横穿点不在标记原边上，将其两旁的弦点略推入格仍异号。开平面截面连通且没有标记原边，取闭包即可。**这一步先于换弦。**

按 (1) 选择一头 $q$，也用 $q$ 表示它的行号。允许它和 $t$ 在 $f$ 的相反两侧。

* 若 $g(q)=U(q)$，用 $q$ 的真交整段。若 $g(q)<U(q)$，用 $J_Q(q)$。确实 $q,t$ 通过同排，有等高即在完整截面上给出两端相应的真交整段接触，否则在整道横线上分别保持负、正。
* 若 $g(q)>U(q)$，则 $[q,f]$ 两端真高度的直弦位于 $Q$，两端异号。完整截面保证这条新弦上的交点仍在实际三角形内。新弦和原弦可以只共用 $f$，两交点间无须沿着原弦移动。

<a id="reach"></a>

## 3　从所选端只截一次

以选择 $q=b_i$ 为例。取实现 (1) 的路径及 $u=b_i-d_i^+(f)\ge f+1$。若 $g(u)\le U(u)$ 且 $u<q$，从 $u$ 到 $q$ 已可用 $F(u)$ 加 $q$ 的真交整段。理由仍是上节的完整截面与两条横线的符号。若 $g(u)>U(u)$，用 $[f,u]$ 两端的弦。这条弦也在 $Q$ 内，有实际接触。

从 $w$ 沿选定方向直到 $\rho_+$ 的该端，$[f,u)$ 全部能通过。若先穿过块 $i$ 的其余原列，它们两端对齐。将出发弦作为这只延伸矩形的侧弦，按 637 或遇到 $f,u$ 的蓝整段，或横贯到终墙，负端仍是 $f$。终墙正对已删单格，按 671 交给 $B_{\rho_+}$。出发墙已经是终墙时直接用同一记录。$u=q$ 时用 $C'_q$，否则 679 给出
$$
                           F(u)\le C d_i^+(f)+Z_q .
$$
选择 $q=a_i$ 时反向用 $\rho_-$。从而得到 (3)。$\square$

举例说，在同有公共行的缝合带上，若下端不减，则行 $f-1$ 一直向左走时所遇下端均不高于 $a_i$。所以 $\eta_i(f)=0$，即使上端在本列有任意高的突起。原来的单向传送可能要为整座突起付费。式 (3) 只估计有一个整列端的旧图，若把每一行接入都另付一次，仍可能重复使用同一列端。

<a id="english"></a>

## English proof

Use the paths of Note 673, with a fixed bounded preliminary trim allowed. Block $i$ occupies rows $I_i=[a_i,b_i)$. For an interior fold $a_i<f<b_i$, let $\rho_+,\rho_-$ be the actual maximal rows through the block at levels $f,f-1$, respectively. In each row take both closed paths from $i$ to a last block of that row. Denote these two choices by $\mathcal P_+$ and $\mathcal P_-$, respectively. Put
$$
 d_i^+=b_i-\max_{P\in\mathcal P_+}\min_{j\in P}b_j,\qquad
 d_i^-=\min_{P\in\mathcal P_-}\max_{j\in P}a_j-a_i,\qquad
 \eta_i(f)=\min(d_i^+,d_i^-).
$$
Choose a red side $w$ of an original column $D$ in the block and its two selected end records $q_-,q_+$. Use the prices of Note 676 with the remainder of Note 679 and one added to each end price $C'_q$. Then
$$
         \mathbb E\left(\sum_\rho e^{cB_\rho}
                            +\sum_q e^{cC'_q}\right)=O(N),\qquad
         N=r^2+mp^3,\quad p=r/n .
$$
Here $m$ counts intersecting triples. For any rectangle $K$ occupying $[f,b_i)$ or $[a_i,f)$ and including the corresponding strip across $D$,
$$
 |G(V_K)|\le C\big(C'_{q_-}+C'_{q_+}+B_{\rho_-}
                                     +B_{\rho_+}+\eta_i(f)\big).
$$
The side $w$ may be internal to $K$.

Indeed, first pay for actual hits on the two extended true blue segments by the end record and $B_{\rho_+}$. By Notes 637 and 676 every remaining ghost has strict opposite signs on the two blue sides and an actual crossing of the red chord on $w$. A negative column end is covered by its own record. Thus suppose that the ghost plane $g$ is below the true roof $U$ at $f$ and above at the other end $t$. The chord crossing is in the relative interior of the triangle by Note 629. Push nearby chord points of opposite signs slightly into the open cell of $D$. Its open plane section contains an actual point and no marked edge, so its entire closed section belongs to the triangle.

Choose the column extreme $q$ realizing the smaller loss, even if it lies across $f$ from $t$. Equality at $q$ gives a true hit. A negative sign there gives the list $J_Q(q)$ of Note 671, since $t$ is positive. Equality anywhere along either transverse line gives an actual hit by completeness, and otherwise the signs persist across both lines. For a positive sign at $q$ the chord between the true heights at $q,f$ has an actual crossing since this chord is in the cell. The two chords need only share their negative endpoint.

For $q=b_i$ take $u=b_i-d_i^+\ge f+1$. A nonpositive sign at $u<q$ is covered by $F(u)$ in Note 679 and the price of $q$, by the same two-line test. A positive sign gives an actual chord crossing on $[f,u]$. The entire interval passes from $w$ to the chosen end of $\rho_+$, first across any remaining aligned columns of the block. Using that chord as a side of the extended rectangle gives a hit on either extended blue segment or a crossing all the way to the terminal wall with negative end $f$. The opposite deleted singleton there gives the price $B_{\rho_+}$ by Note 671, also when the wall is already terminal. At $u=q$ use $C'_q$. Otherwise $F(u)\le C d_i^++Z_q$ by Note 679. Reverse the order for $q=a_i$ and use $\rho_-$. This proves the bound.

For nondecreasing lower ends the left path of $\rho_-$ gives zero loss, with unrestricted upper peaks. The estimate applies to graphs with a column extreme as one end. Reusing that column once per incoming row would still leave a multiplicity problem.
