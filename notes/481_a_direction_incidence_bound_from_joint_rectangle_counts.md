# 481　方向按倍数分开的点线关联上界

2026-12-18 · [English proof](#english) · [双树计数](480_two_entropy_sums_for_pairs_of_coordinate_scales.md#main) · [数位下界](482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#main) · [局部方向见证](473_constant_relative_transversality_by_local_line_parameters.md#main)

<a id="main"></a>

## 1　每个标号分开即可

给 $n\ge2$ 个有平面坐标的标号，$J$ 行 $S_i$，方向参数 $t_i>0$。行内横坐标互异。固定 $C\ge1$，要求对同一行中的任意两点
$$
            C^{-1}t_i|\Delta x|\le|\Delta y|\le C t_i|\Delta x|.      \tag{1}
$$
每个标号上，参数落入任何一个二进档的关联行至多 $A$ 条。其他标号可重复使用同一批方向。置 $L=\log n$，除显式底数外用自然对数，$I=\sum_i |S_i|$。

**定理 1。** 在这些假设下
$$
 \boxed{I=O_C\left((An+J)L^{1/4}
                 \exp\!\sqrt{(\log 2)L}\right).}                     \tag{2}
$$
特别地，$n$ 个点和 $n$ 条直线，若在每点处非零有限斜率按绝对值每档至多常数条，关联总数至多为 (2) 中 $A=O(1)$ 的界。横竖直线各额外贡献至多 $n$，这里直线互异。允许 (1) 的好处在于它也覆盖每行内方向略有偏移的表。

更精细地，取 $s\ge2$，可删去至多 $O_C(An L^2 e^{2s})$ 次关联，令 $k_i$ 为各行保留数，则
$$
 \sum_{i:k_i\ge2} k_i\log_2 k_i
              \exp\!\left(-\frac{L}{\log_2 k_i}\right)
             =O_C\left(An(L+L^2/s^2)\right).                       \tag{3}
$$

<a id="rect"></a>

## 2　把分支定位到共同矩形

每轴用三套二进网格，在长 $2^a$ 的一级，端点为 $2^a(\mathbb Z+(-1)^a j/3)$，$j=0,1,2$，区间半开。每套逐级嵌套。给定跨度 $D>0$ 的闭区间，总能找到长在 $[16D,32D)$ 的格子，包含该区间左右各扩 $D$ 后的闭区间。因为三套端点合并后间距至少 $16D/3$。只需有限层，取到覆盖所有正点距及以下要用的细分为止。

固定整数 $d$ 使 $2^d>2^{16}C^2$。对两轴的每对格子构成的矩形 $D_0$，取其中全体标号，数目为 $m$。两轴各向下跳 $d$ 层，在各自细分中选占标号最多的一格，固定并列规则。以 $p,q$ 分别表示横、纵坐标落在各自主格外的比例。由 480 及其末段，所有这些矩形满足该篇 (1) 的两个界，常数只依赖 $C$。网格顶层可在全体标号下作为第一次分割，若过多则在上方加二分节点。

若矩形宽 $W$、高 $H$ 满足
$$
                  t_i/(2C)\le H/W\le 2Ct_i,                      \tag{4}
$$
就允许用它检查行 $i$。固定一个矩形和其中一个标号，只需检查 $O_C(A)$ 条关联行。若 $p,q$ 都大于 $e^{-s}$，删除矩形内被检查的全部关联。若仅有一个不大于 $e^{-s}$，删除没有落在该轴主格的关联。若两者都不大于 $e^{-s}$，删除两个主格都没落入的关联。这意味着一项要保留，就须在每次检查中至少落入一个外部比例不超过 $e^{-s}$ 的主格。

在每个矩形，三种情形所删的标号数分别至多 $m$、$m\min(p,q)$、$m\min(p,q)$。最后一种不能直接用 $O(e^{2s}mpq)$，因为两方向的极小分支可能重合。此时将两边的非主格各合为一类，记交的概率为 $r$。若 $r\le 2pq$ 则直接计，若 $r>2pq$，由 [480 §3](480_two_entropy_sums_for_pairs_of_coordinate_scales.md#rare) 的对数和不等式有 $m r=O(\Delta_1)$。故总删除数为 $O_C(An L^2e^{2s})$。

<a id="tree"></a>

## 3　留下的每次分裂恰有两群

对每个保留数至少二的行递归。当前子表横纵跨度分别为 $D_x,D_y$，由 (1) 知 $D_y/D_x\in[t_i/C,Ct_i]$。按上节取两个外扩格的矩形，满足 (4)。在此矩形，横坐标都落在同一横主格的项，横向跨度至多 $32\cdot 2^{-d}D_x$，纵向至多 $32C^2\cdot 2^{-d}D_y$。纵主格也一样。因此任何这样的群在每轴跨度都小于当前的 $1/2048$。

由保留规则，只能是两轴外部比例均至多 $e^{-s}$，且两个群都非空。若有一项同时在两群内，全部项的横向跨度小于 $D_x/1024$，矛盾。故恰好分成横主群和纵主群，两群在每一轴的间距都超过相应跨度的 $9/10$。

以两群为儿子，单项即停止。每个非叶儿子所选的下一个矩形在两轴长度都小于父跨度的 $1/64$，包含在父矩形内，且在另一轴上不碰另一群的主格。于是儿子处的环境标号数与当前 $m$ 的比值，横主群至多 $q$，纵主群至多 $p$。对叶子令环境数为一，同样成立。

对横主群内每项计 $p$，纵主群内每项计 $q$，即计**另一个**儿子可用的比例。同一矩形一次所计至多 $2mpq$。给定一个标号和一条行，在它的一条递归路径上不会再用同一个矩形。故对同一矩形遍历各行和节点，以 (4) 计重复，合计至多 $O_C(Ampq)$。由 [480 式 (1)](480_two_entropy_sums_for_pairs_of_coordinate_scales.md#main)，所有费用至多 $O_C(An(L+L^2/s^2))$。

<a id="opposite"></a>

## 4　如何把另一侧的比例换回本侧的深度

在一行中均匀选一个保留标号。在一个内节点，两个儿子的行内比例设为 $\alpha,1-\alpha$，按此顺序记其环境比例上界为 $r_0,r_1$，即 $q,p$ 或反序。令
$$
 h=-\alpha\log_2\alpha-(1-\alpha)\log_2(1-\alpha),\qquad
 b=\alpha\log(1/r_0)+(1-\alpha)\log(1/r_1).
$$
有 $0<h\le1,\ b\ge s\ge2$。本次平均费用满足
$$
         \alpha r_1+(1-\alpha)r_0\ \ge\ c\,h\,e^{-b/h}.           \tag{5}
$$
确实，左边至少为 $\min(\alpha,1-\alpha)e^{-b}$。二元熵满足 $h^2\le C_0\min(\alpha,1-\alpha)$，可用 $-x\log x=O(\sqrt x)$。又 $e^{-b(1/h-1)}\le h$，因为 $1/h-1\ge\log(1/h)$。

沿随机路径，各次 $b$ 的期望和至多 $L$，由环境数的比值相消。各次 $h$ 的期望和恰为 $\log_2 k_i$，由行内比例相消。故以到达概率乘 $h$ 为权，对 $e^{-x}$ 用凸性，该行平均费用至少为
$$
                c\log_2 k_i\exp(-L/\log_2 k_i).
$$
乘 $k_i$ 再求和即得 (3)。

最后取 $s=\sqrt L/4$，只需考虑充分大的 $n$。删除数为 $O_C(An L^2 e^{\sqrt L/2})$。置 $z=\sqrt{(\log 2)L}$，$K=L^{1/4}e^z$。小于 $K$ 的行共至多 $JK$ 项。其余每项在 (3) 左端的权重至少
$$
 \log_2 K\,e^{-L/\log_2 K}
  \asymp \sqrt L\,e^{-z+(\log L)/4}
  =L^{3/4}e^{-z},
$$
其中 $z^2/(z+(\log L)/4)=z-(\log L)/4+o(1)$。式 (3) 右端为 $O_C(AnL)$，故这些项至多 $O_C(An K)$，即 (2)。$\square$

<a id="english"></a>

## English proof

Take $n\ge2$ planar labels and $J$ rows with positive parameters $t_i$. Within row $i$, abscissae are distinct and $|\Delta y|/|\Delta x|\in[t_i/C,Ct_i]$ for every pair. At every label assume that at most $A$ incident parameters lie in any dyadic bin. Put $L=\log n$ in natural units. Then
$$
 I=\sum_i|S_i|=O_C\left((An+J)L^{1/4}\exp\sqrt{(\log 2)L}\right).
$$
For distinct straight lines, horizontal and vertical lines can be counted separately at a total cost of at most $2n$.

On each axis use three nested grids with endpoints $2^a(\mathbb Z+(-1)^aj/3)$ at scale $a$, for $j=0,1,2$, using half-open cells. Every closed interval of length $D>0$, extended by $D$ at each end, fits in one cell of length in $[16D,32D)$. The combined endpoint spacing at this scale is at least $16D/3$. Use finitely many levels covering every relevant positive distance and the subdivisions below. For a rectangle of two grid cells take all $m$ labels inside. Subdivide each coordinate $d$ levels further with $2^d>2^{16}C^2$, and take a most populated subcell on each axis, breaking ties consistently. Denote the fractions outside these two main subcells by $p,q$. Apply [480](480_two_entropy_sums_for_pairs_of_coordinate_scales.md#english) to each pair of grids and depth classes. Extra binary nodes above the grids can connect the finite top partitions. All constants depend only on $C$.

A rectangle of width $W$ and height $H$ tests row $i$ when $H/W\in[t_i/(2C),2Ct_i]$. Thus each label in the rectangle is tested for $O_C(A)$ rows. Fix $s\ge2$. Keep an incidence only if at every test containing the label it belongs to at least one main subcell with outside fraction at most $e^{-s}$. If both fractions exceed $e^{-s}$, the $m$ tested labels are bounded by $me^{2s}pq$. If exactly one does, at most $m\min(p,q)\le me^s pq$ labels fail. If neither does, let $r$ be the probability of being outside both. For $r>2pq$ the log-sum inequality in 480 gives $mr=O(\Delta_1)$, and otherwise $mr\le2mpq$. Thus deletions total $O_C(AnL^2 e^{2s})$.

Recursively split each surviving row of size $k_i\ge2$. For a subrow of positive spans $D_x,D_y$ take the covering cells above in each coordinate. Their rectangle tests the row by the pairwise bounds. The group in either main subcell has both spans less than $1/2048$ of the corresponding current spans, by $32C^2 2^{-d}<1/2048$. Hence both fractions must be at most $e^{-s}$ and both groups must occur. They are disjoint since otherwise their union would have too small a span. They are separated on each axis by more than nine tenths of the current span. Each nonsingleton child rectangle has both lengths below $1/64$ of the parent spans, lies inside the parent rectangle by its margins, and misses the other group's main subcell on the other axis. Consequently the ambient child counts relative to $m$ are bounded by $q$ for the horizontal group and $p$ for the vertical one. Give singleton leaves ambient count one.

Charge $p$ per horizontal-group incidence and $q$ per vertical-group incidence, using the bound for the opposite child in each case. A given rectangle charges $O_C(Ampq)$ over all rows and nodes, since it is used at most once on a path and each tested label has $O_C(A)$ choices of row. The second estimate of 480 bounds the total by $O_C(An(L+L^2/s^2))$.

Choose a uniform surviving label of a row. At an internal node let $\alpha,1-\alpha$ be the child fractions within the row, $r_0,r_1$ the corresponding ambient bounds, $h$ the binary entropy in bits, and $b=\alpha\log(1/r_0)+(1-\alpha)\log(1/r_1)$. The mean charge there is at least
$$
 \alpha r_1+(1-\alpha)r_0
 \ge \min(\alpha,1-\alpha)e^{-b}
 \ge c h e^{-b/h}.
$$
Indeed $h^2=O(\min(\alpha,1-\alpha))$ and $e^{-b(1/h-1)}\le h$ since $b\ge2$. Along the random path the expected sum of $b$ is at most $L$ by telescoping ambient counts. The expected sum of $h$ is $\log_2 k_i$ by telescoping row counts. Jensen's inequality for $e^{-x}$ with weights equal to reach probabilities times $h$ gives
$$
 \sum_{i:k_i\ge2} k_i\log_2 k_i\exp(-L/\log_2 k_i)
       =O_C\left(An(L+L^2/s^2)\right).
$$
For large $n$ take $s=\sqrt L/4$, $z=\sqrt{(\log 2)L}$ and $K=L^{1/4}e^z$. Deletions are $O_C(AnK)$. The short rows cost at most $JK$. For $k_i\ge K$, the increasing per-label weight is at least $\log_2 K\,e^{-L/\log_2 K}\asymp L^{3/4}e^{-z}$ by expanding $z^2/(z+\frac14\log L)$. This bounds their total by $O_C(AnK)$ and proves the theorem. $\square$
