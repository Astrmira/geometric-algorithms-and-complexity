# 824　从基边的另一头给终止带内的每次到访收费

2026-12-19 · [English proof](#english) · [余域](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#main) · [邻格](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [旧交对估计](811_counting_intersecting_pairs_in_the_new_rows_of_a_column_piece.md#pairs) · [终止带](822_stopping_a_row_sweep_on_an_entire_removed_contact.md#main) · [常面数父体](823_transfers_when_the_first_terminal_strip_has_arbitrary_height.md#main)

<a id="main"></a>

## 1　只数穿过打开接触的实际相交对

沿用 822。对两长列 $D,D'$ 的一段原红接触 $c$，在公共竖面内定义
$$
 \Sigma_c=\{(x,z):x\in c^\circ,\ \max(b_D(x),b_{D'}(x))<z<U(x)\}.
$$
这里 $c^\circ$ 是整段投影的相对内部，$U$ 为共用真高度。下端取反向。记
$$
          Q(c)=\sum_{\substack{i<j\\ i,j\notin R}}
                \mu_i\mu_j\,{\bf1}_{T_i\cap T_j\cap\Sigma_c\ne\varnothing},
          \qquad \mu_i=p+{\bf1}_{i\in G}.
$$
实际相交线的投影与每面红墙横截。可按 632 第 2 节取一般投影，使交线投影不平行于任何原边及横切方向。$\Sigma_c$ 位于 $\Omega_R$，因为两个格都在墙上覆盖所取高度，且两岸的中间凸体均在其下。

对 822 的全部 $E\in\mathcal E$ 用 811 的 $I_E^\mu$，在 $Y_E^\circ$ 内实际相交才计入。

**定理 1。** 有绝对常数 $C$ 使
$$
            \mathbb E\sum_{E\in\mathcal E} I_E^\mu
                     \le C\left(N_F+\mathbb E\sum_{c\in F}Q(c)\right).
                                                                    \tag{1}
$$
本式中没有对全部新基边的两岸另算一份实际交对。

<a id="exit"></a>

## 2　有一头一定不在基边上

**证明。** 先记一个事实。到访的端点若在外红侧、位于 $\Omega_R$ 且严格在 $V_E$ 和 $U$ 之间，则必在某道 $\Sigma_c$ 中。在整个所用原列红侧的对岸，641 给出同一只格和同一排。对岸中间凸体的下沿不高于该原列的整侧弦，该弦又不高于 $V_E$。因点在 $\Omega_R$，故它严格高于对岸中间体上沿。对岸不可能是被删单格，也不可能恰在对岸列界，因为那里对岸上沿已经达到 $U$。于是对岸是某条长列 $D'$ 的内部，得所述严格不等式。反向用于下端。

每段 $T_i\cap T_j\cap\Omega_R$ 在各 $Y_E^\circ$ 的到访均为开区间，至多两次到访同一 $E$，理由同 811。所有这些开层两两不交。以下三类端点可以立即支付。

1. 该段端点，按 632 计算，每端方向至多一次。
2. 到达 $V_E$，按 $\omega(V_E)^2$ 计算，蓝边的零厚接触也在这里。严格在原段内的端点不在 $U$ 上。
3. 内部端点在已打开的接触上且严格在两图之间，按前段用 $Q(c)$。每个实际相交对在每道竖墙只有一个交点，每个方向至多一次。

首先处理终止带。其投影两条红侧分别是基边及打开的接触。直线的一次非空到访不可能两端都在基边上，否则投影整段在该边直线上，与开投影相矛盾。因此至少有一端可按以上三类付费。特别地，若它在所开接触一侧且严格在两图之间，对岸长列覆盖终止带的整个行区间。其整列侧弦不高于终止带的侧弦，因屋面凹，所以这个点一定在 $\Sigma_c$ 内。这里允许另一端通向一只还没估价的相邻大层。终止带全部到访的权积和已由 (1) 的右边控制，使用了 822 式 (2)。

<a id="other"></a>

## 3　列片可以向终止带交接

再处理单独根列或列片的新行。对尚未支付的严格红侧端点，只可能横过森林中保留的接触。相邻行在行片上，因同一列片内该高度的极大连续串已经全部计入，跨原列的新红缝必为一只行片的基边。与 811 第 3 节一样，临界点在对岸整列的开高度中。

若在 823 的闭父体中，用该父体的平方付费。每对每只凸父体与直线相交为一段，且不遇这些开新行层，仍只有两个端向。若在对岸终止图上，按该图权的平方收费。说明这里的重数。严格在 $U$ 以下时，点只能处在相邻终止带基边的内部。一个固定终止带只有这一面基边，实际相交线只遇一次。真实单行没有这类点。

其余点严格在终止图与真屋面之间。投影不在该带的两道蓝端，因为那里图已到真高度。由于交线横穿这面基边，对岸立刻有同一条线在该终止带开层里的一次到访。每次这样的到访最多接收两个端点，第 2 节已经为它付费。交界处沿任一岸取闭极限仍适用，若终止带在此结束，则其蓝端无厚度，只有闭父体需要考虑。

综上，除 $\sum_{c\in F}Q(c)$ 外，只用 632 的交段数、822 的图权平方及 823 的闭父体权平方，得 (1)。$\square$

<a id="english"></a>

## English proof

For each original red contact $c$ between $D,D'$ let $\Sigma_c$ be the part of its vertical plane strictly above both column graphs and strictly below the common roof $U$ over the relative interior of $c$. Reverse heights at the lower end. It lies in $\Omega_R$ since both cells occupy the indicated heights and both cores are below them. Set
$$
       Q(c)=\sum_{\substack{i<j\\i,j\notin R}}
                 \mu_i\mu_j\,{\bf1}_{T_i\cap T_j\cap\Sigma_c\ne\varnothing},
       \qquad \mu_i=p+{\bf1}_{i\in G}.
$$
Use general projection as in Section 2 of 632 so actual pair lines are transverse to these walls. For the entire collection of 822,
$$
              \mathbb E\sum_{E\in\mathcal E} I_E^\mu
                 \le C\left(N_F+\mathbb E\sum_{c\in F}Q(c)\right).
$$

A visit endpoint on an outer red side, inside $\Omega_R$ and strictly between $V_E$ and $U$, belongs to some $\Sigma_c$. Indeed the opposite cell and run extend along the whole original column side by 641. The opposite core's lower graph lies below the full side chord, which is at most $V_E$. The point is outside the core and hence strictly above its upper graph. This excludes a singleton and any opposite column end, where that graph reaches $U$. The other bank is in the interior of a long column along this wall.

On each component of $T_i\cap T_j\cap\Omega_R$, visits to the disjoint open layers $Y_E^\circ$ are intervals, at most two per layer as in 811. Charge three types of endpoints immediately. Component ends use 632 once per end direction. Contacts with $V_E$ cost $\omega(V_E)^2$, including zero thickness on blue edges. Interior points of the component cannot lie on $U$. For an interior endpoint strictly between the graphs on an opened contact pay $Q(c)$, at most once in each direction for a pair and a wall.

First take the terminal bands. Their red sides are the base and the opened contact. A nonempty visit cannot have both ends on the base wall, as then its projection would lie on that line and miss the open projection. Hence at least one end is paid by the three cases. In particular a strict exit on the opened side necessarily belongs to $\Sigma_c$. The opposite column covers the whole height interval of the band, so its full side chord is no higher than the terminal side chord by concavity. This bounds the weight of all visits to terminal bands using (2) of 822, regardless of the region beyond their bases.

Next consider the separate roots and the column-piece batches. An unpaid strict side endpoint must cross a retained contact to a row piece. Maximal strings in the same column piece are already included and each new red seam in the forest is a row-piece base. The opposite point lies strictly in the original column layer as above. If a closed parent of 823 contains the point, charge its squared weight. The line meets that convex parent in an interval disjoint from the open layers, with only two possible incident directions. If the endpoint lies on a terminal graph pay its squared weight. Below $U$ this can only be on the interior of the terminal band's unique base side, met at most once by the pair line. A true single row cannot have such a point.

Otherwise the height is strictly between the terminal graph and the true roof. The projection cannot be on either blue end of the band. The transverse crossing therefore gives an immediate visit to its open layer. Charge at most two endpoints per such visit, already paid above. At a junction use closed one-sided limits. A terminal band ending there has no thickness on its blue end, leaving just the closed parent case. This proves the bound using 632, 822 and 823 in addition to the opened-contact charges. $\square$
