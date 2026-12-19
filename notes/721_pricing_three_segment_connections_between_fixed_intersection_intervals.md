# 721　用固定真交间隔间的三段路表示列内深度

2026-12-19 · [English proof](#english) · [坐标预测](607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#main) · [盘上读数](608_stopped_affine_cores_on_a_disk_have_constant_moments_at_all_contacts.md#parity) · [端点表](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#run) · [局部量](720_local_depth_over_the_final_chord_without_any_row_repetition_fee.md#residual)

<a id="main"></a>

## 1　顶点在最后一次恢复前确定

固定 $A,S$，$L=A\sqcup S$。将 $B$ 减半为 $B_0$。等价地，先让 $S$ 中每标签以概率 $1/4$ 入 $B_0$，再将 $J=S\setminus B_0$ 中每标签独立以概率 $1/3$ 恢复。仍写 $B$ 为全部恢复后的新增真面。$J$ 中最后未恢复者正是 $G$。下文先固定 $A,S,B_0$，不看后一次恢复。

在每两张 $L$ 面的实际交段上，以全部其他 $L$ 面的真实交点分段。每个开段给一个中点及其两张定义面，共
$$
                 O(1+|L|^2+m_L)
$$
份，$m_L$ 为 $L$ 内实际相交三元组数。称为内部记录。对每张定义面试两种入射侧，并列常数份。框面用不与输入接触的外框。

另列 633 第 3 节的端记录，含那里的空间位置和定义对。用未截短的长列即可，额外截短在下节处理。只用定义对在 $A\cup B_0$ 内的两类记录。只在无第三面接触的点出发。若小表的位置恰有别的 $L$ 面接触，可在定义交线上向两侧各列一个足够近的点，尝试两种方向。沿用 633 的常数成功率及有界使用重数。两张表的总长度期望为 $O(N)$，$N=r^2+mp^3$。

给一份端记录和一份内部记录。沿前者所在交线走一段，再以直段连接到后者所在交线上，沿后者交线到其记录点。允许第一或第三段为空。对 $J$ 各标签，取三段路的实际横穿次数模二作向量 $c$。两份记录的定义标签不在 $J$ 中。只使用其余标签不碰拐点和路端、无重合、无原边接触的路。必要时在交线的开段内任选一般位置的拐点。每种读法只须保留不同的向量，有限。可提前限定只列满足额外条件的路。下节约定哪些路需要被列入。

<a id="path"></a>

## 2　从真实长列得到一条观测全零的路

对 720 的 $D_i$ 和内部折线 $y$，令 $d_i^*(y)$ 数 720 第 4 节留下的纯标记，要求在 $D_i$ 所在格有完整截面，四角全正，整道列内横线 $y$ 全负。可对截短版本的四角这样定义。

**引理 1。** 每份 $(i,y)$ 可以用一份端记录和一份内部记录表示。给定大样本，以下关系以统一正常数概率在小表成立，
$$
             c|_{B\setminus B_0}=0,\qquad
                   d_i^*(y)\le |c|+C_i .                         \tag{1}
$$
$C_i$ 是可求和指数矩的列端费用。对于同一块，端记录的保留条件与 $y$ 无关，内部记录的保留逐 $y$ 另算。对同一对样本每份端记录只给有界个块使用。

**证明。** 用原列的一个端，记作 $t$。取 633 的成功读法，再要求 $y$ 的两张支撑在 $A\cup B_0$ 中。至多多保留两张，成功率仍有统一正下界。端记录的点与原端线在同一普通 $R$ 真交间隔。在列内的 $t$ 上取第一拐点 $P$，在 $y$ 上取第二拐点 $Q$。各取相对内点，$Q$ 落在某个 $L$ 开段内，取该段的中点作内部记录。第一段只遇纯标记，数目由原 $t$ 的整段价格支付。末段没有其他 $L$ 接触。中段在原凸格内。两点在真上沿，开弦下方有真间隙，弦自身也可能位于一张共同定义面上。它不能穿过一张其他真面。具体地，闭格内一条直段若与一张真面相对内部横穿，其两侧的近旁内点将使该真面进入开格，矛盾。原边也不能在开部截停检验。中段在开投影中，闭格中该开投影处的上下真界之间及两界上都没有无关的 $L$ 原边，见 628 第 2 节。定义对都在 $A\cup B_0$。

未作截短时，每张所计标记在 $P$ 为正、在 $Q$ 为负，且截面完整，恰横穿一次中段。若从原端向里作了有界截短，在新端为正而在 $P$ 不为正的标签，用原端和新端的整段接触或原端的负号名单支付。两道端线中途取等给真实接触，由完整截面保证。剩余者仍恰穿一次。将可能也穿过第一段的标签全部交给原端整段价格，得 (1)。各项的指数矩由 633、671、676 给出。两端定义线共用一张面时，忽略的仍只有真标签。$\square$

<a id="loads"></a>

## 3　给每条边的两端分别限定可用的价格

对所需的三段路向量画二部多重图。以下是**充分条件**。可以给定小表后随机选择若干张二元表，每份顶点记录在本次至多使用常数张表。每张表行的 VC 维至多 $d$。对每条所用边 $uv$，以至少 $\delta>0$ 的概率有一张共同的表，满足
$$
                         c_{uv}=x_u\oplus x_v .                  \tag{2}
$$
这里的随机选择不使用恢复位，$d,\delta$ 为绝对常数。允许先将所需路分成常数类，顶点可有常数份副本。只在实际使用的读法上要求 (2)，但表的分布必须预先确定。

**定理 2。** 在此条件下，给每个 $L$ 开段 $e$ 记负载
$$
         \lambda_e=\sum_i h_i^{-1}
             \#\{y:a_i<y<b_i,\ Q(i,y)\text{ 取在 }e\}.
$$
对同一列的 $y$ 可预先在大样本上任选该横线相对内点所在的开段，拐点在其中一般选取。只要有 (2) 的读法即可。有切割界
$$
     \boxed{\displaystyle
            O\left(N+\mathbb E\sum_e\lambda_e
                                  \log^3(2+\lambda_e)\right).}   \tag{3}
$$
可以只给实际共用的内部线配负载，按 720 式 (1) 的条件概率替换 $h_i^{-1}$。在 (2) 成立且每个开段负载有界时达到目标阶。这里按整个 $L$ 开段计，包含所有首尾相接的行片。

**证明。** 对 (2) 用 607 的多数预测。每个顶点在各自出现的表上分别预测，将“一张表预测失误过多”对它所用的常数张表取并。仍得到一个顶点价格 $b_v$，给定小表时有统一指数尾。每条观测全零且有 (2) 的边同时满足
$$
                     |c_{uv}|\le C_{d,\delta}\max(b_u,b_v).
$$
即使 (2) 在不同向量上使用不同事件，仍按 607 第 3 节逐边找一次两个价格同时适用的预测即可。顶点上有限份入射副本的价格取最大。

将 (1) 立方，乘 $1/h_i$，取小表成功指示。先条件于大样本时左侧的 $d_i^*(y)^3$ 保留常数比例。右侧原端价格及每份小表端记录的价格只按常数次计，因为每块全体 $y$ 的权和至多一。内部记录的价格立方计 $\lambda_e$ 次。用
$$
               u b^3\le C_c\big(u\log^3(2+u)+e^{cb}\big)
$$
和全部小表记录的期望长度，代回 720 第 4 节即得 (3)。$\square$

<a id="scope"></a>

## 4　横向的分段

若一个 $L$ 开段有太多不同的行片，可在小表中给原开段增设固定副本或将它切成子段，再按相应的内部记录计负载。表长须另计。另一种做法是直接假定 $\sum_e\lambda_e^2=O(N)$ 在期望下成立。这里只用 $\sum_e\lambda_e=O(P)$ 和 $u\log^3(2+u)=O(u+u^2)$。不以一条行的 $D_\rho$ 有界单独推断所有开段负载有界。

(2) 还有独立的几何内容。若在一批连接的整条路上，所有待观察三角形都能按完整支撑面计算横穿奇偶，两端取同一侧约定，便可用所在半空间的符号表。一般三角形有原边，开段之间的路可以绕过原边。第 2 节只保证每条所需路避边，尚未保证各路共用同一个读数。

<a id="english"></a>

## English proof

Fix $A,S$ and thin $B$ by half to $B_0$. Equivalently, keep each label of $S$ with probability $1/4$ and subsequently restore each label in $J=S\setminus B_0$ independently with probability $1/3$. Condition on the first table.

Split every actual pair segment in $L=A\sqcup S$ at every triple of $L$ and record interior midpoints. There are $O(1+|L|^2+m_L)$ of them. Also use the end records of 633, Section 3, for untrimmed columns. Use both kinds only for defining pairs in $A\cup B_0$. At an exceptional point of an end record we may try both sufficiently close neighbors on the same axis. Allow a bounded number of local incidence choices. The table has expected size $O(N)$.

For each pair of records, take paths going first along the end axis, then by a chord between the axes, then along the interior axis to its recorded point. Avoid original edges, nongeneric crossings and contacts at bends for the labels of $J$. The first and last links may be empty. Record the binary vector $c$ of actual crossing parities on $J$. Only finitely many different vectors occur. The families or reading rules can be restricted in advance if they contain the required paths below.

For the chosen column $D_i$ and fold $y$ let $d_i^*(y)$ count the ghosts remaining in 720, Section 4, with a complete section, all four corners positive and the whole crossbar negative. With constant probability given the large sample we can read a path such that
$$
                  c|_{B\setminus B_0}=0,\qquad
                         d_i^*(y)\le |c|+C_i.
$$
Here the end costs $C_i$ have summable exponential moments. Indeed retain the witnesses of 633 at the original end $t$ together with the two supports of $y$, a constant total per test. Choose the two bends in the relative interiors of the crossbars at $t,y$, the latter in a prescribed open $L$ interval meeting the crossbar in a nondegenerate segment. The first link stays within an ordinary $R$ interval and its ghost contacts are paid by 633. The last has no other $L$ contacts. The chord is in the original closed convex cell, projecting to its open footprint. It avoids all original edges by 628, Section 2, and cannot transversely cross any true surface, since nearby interior points on both sides would force it into the open cell. A common defining face is outside $J$.

In the absence of trimming each counted ghost strictly separates the bends and crosses the chord exactly once by completeness. After bounded trimming, a nonpositive sign at the original $t$ facing the positive trimmed end is paid by an end contact or the negative-end list, using 633, 671 and 676. Charge possible second hits on the first link to the original end. This proves the claim. The end witness can be chosen for the block before individual tests for $y$, and each small end record has bounded use by blocks.

Assume that given the small table there is a distribution of binary tables, with at most a constant number of memberships per vertex and VC dimension at most a constant $d$ in each table. For each required edge $uv$ assume that with probability at least $\delta>0$ in this distribution there is a common table with $c_{uv}=x_u\oplus x_v$. The distribution must precede the restoration. This is a geometric hypothesis.

For each elementary $L$ interval $e$ let $\lambda_e$ sum $1/h_i$ over all $(i,y)$ using it at the second bend, choosing the interval given the large sample independently of thinning. Then the cutting bound is
$$
                   O\left(N+\mathbb E\sum_e\lambda_e
                                        \log^3(2+\lambda_e)\right).
$$
Indeed 607 applied to each table, taking the union of prediction failures over the bounded memberships of each vertex, gives prices $b_v$ with uniform conditional exponential tails. Every required edge zero on the observed coordinates satisfies $|c_{uv}|\le C_{d,\delta}\max(b_u,b_v)$ simultaneously. Only per-edge positive probability of a common successful prediction is needed.

Cube the path estimate and multiply by the success indicator and $1/h_i$. The lower bound on success retains a constant fraction in expectation. End prices are used with bounded weight, since the weights in each block sum to at most one. On the interior side use $u b^3\le C_c(u\log^3(2+u)+e^{cb})$ with $u=\lambda_e$ and apply 720. Conditional common-fold probabilities can replace the weights in the first bound of 720. A bounded load or an expected sum of squared loads $O(N)$ suffices. The load is over the whole elementary interval, possibly containing several separate runs. Any further fixed subdivisions must be counted in the table size.

For example, full supporting planes on the relevant paths give halfspace signs as the tables. With bounded triangles the paths can wind around original edges. Avoiding those edges on each path separately does not establish a common parity representation.
