# 704　两次向下扫描，或一次同时读出封口的上下支撑

2026-12-19 · [English proof](#english) · [封口恢复](670_decoding_below_floor_ghosts_from_a_one_sided_wall_trace.md#collapse) · [保密旁查](702_a_hidden_second_scan_controls_neighborhoods_of_all_subsets.md#hidden) · [二部图](703_linear_edge_counts_from_two_bounds_on_neighborhoods.md#directed)

<a id="main"></a>

## 1　固定起步，不规定终止位置

在一张竖直平面中给有限条一般位置非竖直闭线段，每个标签一条。给定其中一批真段。其余独立以 $1/3$ 的概率恢复为真，未恢复者称为纯标记。起步记录给横标 $x_0$、向前方向及一张预先为真的上支撑。以下沿所给方向计横标。

考虑起步后具有正厚度的一个前缀。其下、上沿 $L,U$ 为连续凸、凹折线，二者都取真段高度，中间无真段。$U$ 从指定支撑起步，每次变化为两真段内部横穿，取较低者。只看前缀内部、严格夹在两沿间的纯标记交点。要求所用两段各自在仿射延长线落入这个闭间隙的地方都有实际段。以 $g_i$ 表示仿射高度。起点处和纯标记不取等，不发生三段共点。间隙的存在不作为条件概率的条件。

**引理 1。** 从所给起步可以定义 702 的一次主扫描和旁查，对所有上述前缀同时有以下性质。

* 若 $g_i(x_0)>U(x_0)$，随后从上方穿入上沿，则该次穿入是主扫描的一次新失败，在相应的仿射片那一轮登记。
* 若相遇的两段起步都高于上沿，按起步高度 $g_i(x_0)<g_j(x_0)$ 排序，则 $j$ 属于 $i$ 那一次失败的旁查名单 $N_i$。

**证明。** 从当前真上支撑出发，按前方相遇次序只查从高向低穿过它的实际段。查到第一张真段即转到它，开启新一轮。支撑用尽或无后继时停止。算法在有限个交点中严格向前。只要实际前缀还在延续，就一定按 $U$ 前进，因为真段在开仿射片中穿过会进入正厚度的间隙。到下一折点时一定读到新的真支撑。

$g_i-U$ 凸，故从正到负的穿入至多一次。遇到严格低于 $U$ 的点以前，若起步为正，第一次取等就是这样的穿入。此处是实际点，且此前该标签未被主扫描问过。这也适用于只在前缀内发生的向下横穿。

在 $i$ 的穿入处，旁查沿 $i$ 的实际段向前，按横标查从上方落到 $i$ 以下的段，查至第一张真段即停。若两纯标记在 $x_*$ 相遇且 $g_i(x_0)<g_j(x_0)$，则到 $x_*$ 以前 $g_i<g_j$，在 $i$ 穿入以前 $j$ 还在 $U$ 上方。由 $U-g_i$ 和 $g_i-L$ 的凹性，从穿入处至 $x_*$，除穿入处本身外，$i$ 始终严格在两沿之间。因此 $j$ 在该次旁查中遇到，且出发时主扫描尚未问过 $j$。$\square$

<a id="close"></a>

## 2　如果其中一张在起步时已经偏低

**引理 2。** 对一份给定起步，允许任意满足第 1 节的前缀。落在所计交点中、起步一低一高的不同无序对数 $K$ 满足
$$
                             \mathbb E K\le4 .                    \tag{1}
$$
这里直接计所有可用前缀的并。

**证明。** 对一份恢复结果和一对这样的标签，记低者为 $i$、高者为 $j$，交点横标为 $x_*$。再恢复这两张。直至 $x_*$ 以前，紧靠起步上支撑下方的连续间隙变成
$$
                    \big(\max(L,g_i),\ \min(U,g_j)\big).
$$
确实 $g_i<U$、$g_j>L$ 由端点比较及凹性保持，$g_i<g_j$ 直到相交。进入旧闭间隙的延长线都有实际段。于是开间隙保持正厚度，最初的上支撑未变。在 $x_*$ 首次封口。紧靠封口以前，下、上支撑**同时**来自 $i,j$，因相交高度严格在原间隙中。

给定放回后的表和起步，只看平面迹，按 670 第 3 节追踪连续间隙。指定上支撑下的正厚度开间隙局部唯一，首次封口前不能分叉。故能直接读出这两张并删去，得到原结果。映射从原结果与所计对到放回后结果为单射，前后概率比为 $2^2$。相加即得。$\square$

<a id="two"></a>

## 3　两条不同直线也可配合

对同一批标签给两份起步，扫描可以在不同竖直平面上进行。每份各看一段不超过 $h$ 个上沿仿射片的前缀。保留一批在两份扫描中都满足上述相遇条件的对。假设每对在两起步的相对高度次序相反。去掉在某一起步两张都低于上沿的对。则其余对的总数至多
$$
                  C(h+1+Z_1^2+Z_2^2)+K_1+K_2 .                  \tag{2}
$$
$Z_1,Z_2$ 各为 702 的统一余项，$K_1,K_2$ 各用 (1)。一低一高的对先用引理 2。对两次起步都双高的对，按第一起步时从低到高定向，由引理 1 得两个方向的旁查包含，使用 703 式 (4)。

这里允许事后才匹配两次起步。每个 $Z$ 和 $K$ 都仅由**本次**起步及随机标签确定，且各有自己的无条件矩界。因此一份起步用于有界多次时，无须枚举所有可能的起步对。

<a id="english"></a>

## English proof

Fix nonvertical closed segments in a vertical plane, one per label in general position. Some are already real. Each remaining label independently becomes real with probability $1/3$ and otherwise is a ghost. Fix a start coordinate $x_0$, direction and an already real initial upper support. Measure $x$ forward. Consider any positive-width prefix bounded by a convex lower chain $L$ and a concave upper chain $U$ of real segments with no real segment strictly between. The upper chain starts as prescribed and changes by proper crossings, taking the lower segment. Count ghost meetings strictly inside the prefix and gap. Each of the two affine extensions must be present on the actual segment wherever it is in the closed gap. Assume strict comparisons with ghosts at the start and no triple concurrence.

The main scan follows the current upper segment, querying actual downward crossings in order until the first real one, then turning onto that segment for the next round. Stop at exhaustion. As long as the prefix lasts this follows $U$, since a real crossing in the interior of a piece would enter the gap. A ghost $i$ entering $U$ from above is a fresh main failure since $g_i-U$ is convex. For a counted meeting at $x_*$ with $U(x_0)<g_i(x_0)<g_j(x_0)$, one has $g_i<g_j$ until the meeting, so $j$ was still unqueried when $i$ entered. Start an auxiliary search there along $i$, querying downward crossings until the first real one. By concavity of $U-g_i$ and $g_i-L$, the segment stays strictly inside the gap after entry through $x_*$. Thus $j$ is in that auxiliary list. Hide the results as in Note 702.

Count distinct unordered pairs with one label below and one above $U$ at the start, taking the union over all admissible prefixes. Their number $K$ satisfies $\mathbb E K\le4$. Indeed restore both, calling the initially lower label $i$ and the higher $j$. Up to their meeting the gap becomes
$$
                    (\max(L,g_i),\ \min(U,g_j)).
$$
The inequalities $g_i<U$, $g_j>L$ persist by concavity and $g_i<g_j$ until the meeting. Both traces are actual when inside the old gap. Thus the initial upper support is unchanged and the gap first closes at $x_*$. Its last lower and upper supports are exactly $i,j$, because the meeting is strictly inside the old gap. The positive gap immediately below the given initial support is locally unique and cannot branch before closure, as in Note 670. The restored table and start therefore identify both labels and recover the old outcome. This injection has probability ratio $2^2$.

Use two starts, possibly on different sections of the same labels, with prefixes each of at most $h$ upper pieces. Consider pairs meeting as above on both sections with reversed relative heights at the two starts. Discard pairs below the upper chain together at either start. The rest number at most
$$
                     C(h+1+Z_1^2+Z_2^2)+K_1+K_2 .
$$
First use the closure counts for mixed signs. For pairs starting high on both scans direct each from lower to higher at the first start. The two searches give the neighborhood containments in (4) of Note 703. Each remainder and closure count has its own unconditional moment bound and depends only on its own start and the random labels. Pairing starts after exposure with bounded multiplicity requires no enumeration of possible partners.
