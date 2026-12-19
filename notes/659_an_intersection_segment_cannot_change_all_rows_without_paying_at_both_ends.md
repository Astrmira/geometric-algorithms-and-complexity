# 659　相交线段失去所有公共行以前，两张三角形都必须留下记录

2026-12-19 · [English proof](#english) · [余域的段数](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#pairs) · [直通坐标](653_weak_contacts_can_break_cycles_and_narrow_dominoes_can_be_removed.md#erosion) · [常规去向](658_a_triangle_has_at_most_one_regular_continuation_across_each_side.md#unique)

<a id="main"></a>

## 1　要数的是实际相交对

取 658 的块。可以只看若干个完整分支。设每条实际极大行沿途至多经过 $d$ 块，$d\ge1$。一块可以有任意多条原列。一条直线在投影中依次跨越这些块时可以改变所在行，故这个假定本身没有给直线的到访次数上界。

写 $Z_K^\circ$ 为 $K$ 的开投影上严格夹在 $V_K,U$ 之间的区域。用 632 中 $a_{ij}(R)$ 的记法，置
$$
         I_K^\mu=\sum_{\substack{i<j,\ i,j\notin R\\
                       T_i\cap T_j\cap Z_K^\circ\ne\varnothing}}
                                      \mu_i\mu_j .
$$

**定理 1。** 逐份样本有
$$
        \sum_K I_K^\mu
             \le C d\sum_{i<j}\mu_i\mu_j a_{ij}(R)
                      + C d^2\sum_K e_K^2 .                      \tag{1}
$$
因而按 632、658，固定 $d$ 时左边的期望为 $O_d(r^2+mp^3)$。这里不要求接触图是森林，也不要求每块的邻居数有界。

<a id="strings"></a>

## 2　相交线上的连续到访

取一段 $T_i\cap T_j\cap\Omega_R$。沿段前进，每进入一块的 $Z_K^\circ$ 就记一次到访。同一对在同一块上至多有两次开到访，因为 $V_K$ 是至多两个仿射式的最小值，$Z_K^\circ$ 是至多两个开凸体的并。只要计段数时按整条实际交线合计，这个上界也成立。事实上 $Z_K^\circ\subseteq\Omega_R$，由 629 的逐列比较和 636 第 3 节在块内红缝上的半邻域论证即可。

把经过公共红侧连续进入相邻块的到访接起来，称为一串。跨入点的高度在两岸都严格高于相应的 $V$，且低于真高度。每次在中间块都从相对的红侧离开，因为投影是直段，不能两次横穿同一直边。下面说明串数至多
$$
                 a_{ij}(R)+C\sum_K{\bf1}_{i,j\in E_K}.          \tag{2}
$$

* 若到访在开段中从底图开始，两张三角形都实际碰到这张图。每块只给常数次。
* 真上沿不在余域内，蓝边处两层相同。红侧上的 $V_K$ 正是边上整列的 $b$。从一侧严格在 $V_K,U$ 之间过墙时，对岸是同一排，且其下界在本侧整条列上不高于 $V_K$。因为在两头不高于共用真高度且下界凸。对岸中间体的下界同样如此。若对岸是已删单格，或高度不高于对岸的整列 $b$，已经在对岸中间体内。否则在对岸也严格夹在 $V,U$ 之间，必接成同一串。这个论证反向一样成立。

可对所有可能分组同时使用一般位置。$i,j$ 均非真面，交线投影不沿竖墙或真折线走。对端点的偶合也可直接处理。若在红侧的某个行端过墙，取沿投影进入的扇区。紧贴上沿的对岸格固定，若对岸列恰在此换列，则对岸中间体达到真高度，该点不在余域。只有一岸取到底图时直接按该图计。故 (2) 成立。

<a id="common"></a>

## 3　单张标签连续常规就有公共行

**引理 2。** 在一串的任一连续部分，若 $i$ 在所有到访块上常规，则这些块有一条行沿这条路径直通。对 $j$ 也一样。

沿到访次序对齐每块的整数行区间 $[a_\nu,b_\nu)$，每格占一。只沿当前路径对齐，即使重复到访同一块也不预设相同坐标。相邻两块的接触就是它们的区间交，在这段内所有单位相配。若全体区间无公共单位，取第一次使交集变空的块 $B$。反向行坐标后可设它的下端不低于先前各块上端的最小值 $b$。取在前面达到了上端 $b$ 的一块 $A$。

$A$ 与 $B$ 不相邻。在 $A$ 和 $B$ 之间，每块都满足 $a_\nu<b\le b_\nu$。故 $A$ 的上端蓝线 $f$ 通过全部这些块，直到进入 $B$ 前的最后一道红侧。每一步都沿同一普通真交段直通。相交段离开 $A$ 时在 $f$ 下方的行侧，进入 $B$ 时在 $f$ 上方的行侧或恰在这条分界上。这里上下只表示行序。相交段在中途的投影必碰到这条连续蓝线，因每块中横线都把两种行侧分开。该处高度严格低于真上沿。

而在 $A$ 的端线上，$g_i$ 由 658 引理 2 在两角严格高于真高度，因而整线严格偏高。沿 $f$ 走到刚才的位置，必达到等高。所在块也常规，658 引理 2 使这次相遇属于实际三角形。于是 $T_i$ 碰到了 $A$ 的 $\widehat f$，与 $i\notin E_A$ 矛盾。引理得证。$\square$

若有公共行，它在直通次序中穿过每一块，不可能重复，因为这一行的投影严格向前。所以每 $d+1$ 次连续到访中，$i,j$ 各至少在一处由 $E$ 记录。两处可以不同。

<a id="two"></a>

## 4　由两头分别确定路径

把每串分为连续的 $d+1$ 项组和一个至多 $d$ 项的余段。余段用 (2) 收费。每个整组选一对距离最短的记录位置，分别属于 $i$、$j$。若两者同位，按该块的 $e_K^2$ 计。给定一对标签，同一块至多到访两次，故不会反复计。

其余情形按所选位置从先到后取有向子路 $\sigma=(K_0,\ldots,K_l)$，$1\le l\le d$，必要时交换 $i,j$ 的名字。最短性保证 $i\in E_{K_0}$，$i$ 在 $K_1,\ldots,K_l$ 上全部常规。$j$ 从另一头看具有同样性质。

对每条有向子路和所经实际接触，记 $A_\sigma$ 为 $E_{K_0}$ 中满足以下条件的标签总权。它在后续块都常规，而且沿每次接触都满足 658 定理 3 的实际通过条件。反向定义 $A_{\bar\sigma}$。一条子路供应的整组权重至多 $C A_\sigma A_{\bar\sigma}$，因每个实际标签对在第一块至多有两次到访。

固定 $l,K_0$ 和出发的一侧。每张起点标签至多有一条这样的子路，逐步应用 658 定理 3 即可。因此
$$
             \sum_{\sigma:\ |\sigma|=l} A_\sigma^2
                         \le 2\sum_K e_K^2 ,
$$
这里 $|\sigma|$ 计步数，先在同一块同一侧求和再平方。对反向同理。以 $2xy\le x^2+y^2$ 并对 $l$ 求和，所有整组权重至多 $O(d\sum_K e_K^2)$。每组含 $d+1$ 次到访，连同 (2) 的余段即得 (1)。$\square$

只在第 3 节用到了行所经块数的上界。单张标签可以反复出现在不同块的名单中，控制两张标签共同通过的费用用的是两个相向的唯一延续。

<a id="english"></a>

## English proof

Use the blocks of 658 on any collection of whole components. Assume each maximal row traverses at most $d\ge1$ blocks, with arbitrarily many original columns per block. A projected straight line can change rows, so its own number of visits is not bounded by assumption. Let $Z_K^\circ$ use the open projection and strict inequalities between $V_K$ and $U$. Let $I_K^\mu$ count actual nonreal pairs meeting in $Z_K^\circ$, weighted by $\mu_i\mu_j$.

**Theorem.** For each sample,
$$
        \sum_K I_K^\mu
           \le C d\sum_{i<j}\mu_i\mu_j a_{ij}(R)
                         + C d^2\sum_K e_K^2 .
$$
By 632 and 658 this has expectation $O_d(r^2+mp^3)$. There is no forest or degree assumption.

**Consecutive visits.** Follow a segment of $T_i\cap T_j\cap\Omega_R$ and record visits to $Z_K^\circ$. There are at most two open visits to any block for a fixed pair over the entire intersection line. Indeed $V_K$ is the minimum of at most two affine functions, giving a union of at most two open convex bodies. Also $Z_K^\circ\subseteq\Omega_R$ by the column comparison of 629 and the two half-neighborhoods at interior seams in Section 3 of 636.

Join consecutive visits across common red sides into strings, with height strictly above both lower graphs and below the common roof. Each intermediate block is exited on the red side opposite the entrance since a straight projection cannot cross one straight side twice. The number of strings is at most
$$
                     a_{ij}(R)+C\sum_K{\bf1}_{i,j\in E_K}.
$$
An interior start at a bottom graph gives both labels there. The true roof is outside the domain and blue ends have no thickness. The graph on an outer red side is exactly the terminal chord of the extreme original column. The opposite chain has the same true roof and its lower bound, also that of its middle hull, is no higher than this chord by convexity and the two endpoints. A crossing below or on the opposite terminal chord, including a discarded singleton opposite, is already in the opposite middle hull. Otherwise the visit continues strictly between the two graphs on both banks. Apply the same argument backwards.

Use general position simultaneously for all groupings. A nonreal pair does not project along a wall or true fold. At a row division take the sector entered by the projected segment. The opposite cell near the roof is fixed. A change of opposite column there would put the point in the middle hull reaching the true height. Equality on either lower graph can be charged to that graph.

**Common row lemma.** If one label $i$ is regular throughout a consecutive part of a string, a row runs through the whole specified path. Align the integer row intervals $[a_\nu,b_\nu)$ along this path only, even on repeated visits. Each contact is the entire intersection in aligned coordinates. Suppose $B$ is the first block making the intersection empty. Reverse coordinates if necessary so that its lower end is at least the smallest previous upper end $b$. Take a preceding block $A$ with upper end $b$.

The blocks $A,B$ are not neighbors. Each intermediate block satisfies $a_\nu<b\le b_\nu$. The top blue fold $f$ of $A$ therefore continues on one ordinary real run through all of them to the last red side before $B$. The projected segment leaves $A$ on the lower row side of this fold and enters $B$ on the upper row side or the division itself. It has to meet the continued fold in projection, since the fold separates the two row sides within each block. The actual height there is strictly below the roof. On the terminal fold of $A$, the height $g_i$ is strictly above the roof at the two corners by Lemma 2 of 658 and thus along the entire fold. An equality follows on the continuation. Lemma 2 at the block of equality makes this a contact on the actual triangle, contradicting $i\notin E_A$ because of the full run $\widehat f$. This proves the lemma. A common row progresses strictly through the blocks and cannot repeat one. Thus every $d+1$ consecutive visits contain a record for each label, possibly in different blocks.

**Counting from both ends.** Split each string into groups of $d+1$ consecutive visits and a remainder of at most $d$. Use the string count for the latter. In each full group choose closest record positions for the two labels. Coincidence costs $O(\sum_K e_K^2)$ in group weight because each pair visits a block at most twice. Otherwise orient the subpath $\sigma=(K_0,\ldots,K_l)$ from the earlier to the later position, $1\le l\le d$, exchanging label names if necessary. By minimality $i\in E_{K_0}$ and $i$ is regular thereafter on this subpath. The reverse holds for $j$.

Let $A_\sigma$ be the weight in $E_{K_0}$ regular on all subsequent blocks and satisfying the actual passage condition of Theorem 3 of 658 on every specified contact. Use $A_{\bar\sigma}$ for the reverse path. The group weight supplied by this subpath is at most $C A_\sigma A_{\bar\sigma}$ by the visit bound at the first block. For fixed length, first block and outgoing side, every starting label admits at most one such path by that theorem. Summing before squaring within each block and side gives
$$
                   \sum_{\sigma:\ |\sigma|=l} A_\sigma^2
                                    \le 2\sum_K e_K^2 ,
$$
where length means number of steps. The same holds in reverse. Apply $2xy\le x^2+y^2$ and sum over lengths. This gives $O(d\sum_K e_K^2)$ for full groups. Multiply by $d+1$ visits per group and include the remainders. $\square$
