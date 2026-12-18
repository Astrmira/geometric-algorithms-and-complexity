# 613　只删边标记，每张竖直侧面保留两个见证就够

2026-12-18 · [English proof](#english) · [平行补墙](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#direct) · [原输入的费用](612_exponential_wall_costs_for_the_entire_unsampled_population.md#main)

<a id="main"></a>

## 1　一个没有真面数的证书

固定 611 的 $A$ 及 $B$，即全部真面 $R=A\cup B$ 和第一批身份都不动。记 $G=S\setminus B$，其中各标签只用来放边。给定 $G'\subseteq G$，按同一投影和同一规则，用 $B\cup G'$ 替换 $S$，重做整个构造。只数空间凸格自己的面，$k(C)$ 为一只凸格 $C$ 的竖直侧面数。即使沿侧面有很多站、别墙的端点或真面换线，仍只算一个面。

**定理 1。** 对每只 $C$，可指定 $Z_C\subseteq G$，满足
$$
        |Z_C|\le 2 k(C),\qquad
        Z_C\subseteq G'\subseteq G
           \ \Longrightarrow\ C\text{ 仍是一只完整的凸格}.       \tag{1}
$$
不要求墙上的分点表保持原样。结论允许重做时横带穿过已删的原边位置，也允许原来没有保留的直接墙格变为保留。

<a id="basic"></a>

## 2　先把一条直接墙拆成与其他边标记无关的格

取一条仍使用的原边 $e$，它自己的标签若在 $G$ 就保留。按第 611 篇第 2 节做表，先只用 $R$ 和 $e$ 自己的标签作分段。忽略自身面，逐段取包含本边的 $A$ 间隙，再用 $B$ 真面切开。称这些开凸格为本边的基本格。现在才考虑其他纯边标记。

一个附加分段横标若在基本格的开投影内，左右两侧短片都必须留下，且直至下一分点或收缩端都留下。故每个基本格总是**全留或全无**。基本格如有一端正长或本身包含本段 $e$，它一定全留。其余的格有两个收缩端。要使其中一个格留下，有两种可能。

* 一条标记使本段 $e$ 新增分点，其横标在该格开投影内。只须留下该标记。
* 一条横带实际到达这个开格。留下发起横带的标签即可。起始位置来自原顶点或一条原边与 $A$ 真面的横穿，除 $A$ 外至多要一张标签。沿横带走的是相同的真间隙。删标记只会把第一道端点竖切推远，本边 $e$ 还在，故原来达到 $e$ 的这条路仍在此处停下。

以上各用至多一张额外标签。反过来，若某个基本格原来不在、删除后才有，它以前连一个内部附加分点都没有，删除不能创造分点。只可能有一条横带在删除后新到达它。

<a id="side"></a>

## 3　保住全部原侧面

在横墙上，只须为起始事件保留原边标签。所到的每个原真间隙都可沿相同路线走到原来的位置。去掉远端切缝不会把走过的区域删去。不同起始事件的 $x$ 不同。

直接侧面先保留其原边标签。需要额外见证的基本格至多一个。确实，一个两端收缩的基本格如果给这张侧面的一个相对开片，那么整张侧面不能穿过它的任一收缩端而继续延伸。沿开投影看，侧面在墙上的开高度区间位于同一基本格中，可能只用 $e$ 一侧的区间。真实的其他截线不能进入这段高度内部，因为在分段开部它们都横贯该墙。该侧面的正长截面也不能在分段内从一个基本格跳到另一个。趋向收缩端时侧面截长趋零，凸面在投影内部不可能这样收缩。若收缩端恰在原有分段点，同一论证用单侧极限。故只须为这一个基本格留下第 2 节的见证。无须保留同一面上用于细分的每个标记。将所选标签取并得到 $Z_C$，其大小满足 (1)。

<a id="intrusion"></a>

## 4　排除新墙进入旧开格

先看横带。删标记后它只能从仍在的事件重新出发，初始真间隙表不变。在相应辅助平面内，每段新增加的横墙是从原远端继续沿同一真间隙前进，直至收缩或遇新的首个竖切。若它进入 $C^\circ$，从带内一般位置往回查第一次进入。真面贯穿处不能进入，封口也不能继续。不同横墙平行。因而它须从一张旧直接墙进入。

这里看的是开带中正厚度的通过。可沿一段开高度取一般点，避开上下端。若刚从旧远端开始进入，旧远端本身就是这样的通过处。其他投影偶合由一般位置排除，入射原顶点只在起始列。该侧面的支撑为 $P_f$，原边 $f$ 在此横标上存在。侧面的全部所用高度都在含 $f$ 的旧 $A$ 间隙内，按略去自身面读。因此 $f$ 的截点本会向所查高度竖切。$f$ 已由第 3 节留下，新横墙不能在这个高度穿过它。故无新横墙进入 $C^\circ$。

再看新出现的直接基本格。两端均为收缩端，开部不含本边，也没有任何旧的附加分点。其内部不遇旧真面，也不遇其他旧直接墙。后一种相遇的投影会是固定或附加分点。旧横墙不能穿过它，原因仍是本边的竖切。若横墙在此以正厚度接入，则按规则基本格原已保留。开部也没有仅在单个高度碰到的横墙尖端，那需要意外的收缩点与本边投影重合，或一条真面通过基本格内部。于是整个开基本格都在同一个旧开格内。若此格为 $C$，按第 2 节必有一段刚延长的横墙到达其内部，这与上段矛盾。

全部旧侧面都还在，真面未动，又没有新墙进入。由开格连通性得 (1)。$\square$

<a id="edge"></a>

## 5　穿进格内的原边也有指数估计

回到 612 的概率。设 $u_C$ 是至少一条原边进入 $C^\circ$ 的输入标签数，$b_C=\max(1,k(C))$。则有绝对 $c>0$ 使
$$
       \boxed{\displaystyle
          \mathbb E\sum_C p u_C\exp(c p u_C/b_C)=O(r^2).}        \tag{2}
$$
这里没有三重交项。因而对任意固定实数 $s\ge1$，
$$
                \mathbb E\sum_C (p u_C)^s/b_C^{s-1}=O_s(r^2).    \tag{3}
$$

先说明两个一阶计数，在纯边标记的概率再减半后也成立。第 611 篇中，墙格及接合数的期望为 $O(r^2)$。每个墙格按实际接入分段以后，每片只邻接常数只空间格。的确，除沿本边自身分成两部分外，开部无真面进入。两张墙的相遇已按实际接合处理。故
$$
                     \mathbb E\sum_C k(C)=O(r^2).               \tag{4}
$$
对原边到访，逐条真面和每张直接支撑各至多使一般的未标记边多进一格，合计期望 $O(nr)$。再按第 612 篇第 3 节，每次横带出发的初始开带内，穿入的未标记边都在走到首个标记前查过。给定 $A$，每次只需沿顺序找其余标签的第一项入标，每标签至多三条边，次数期望 $O(1/p)$。只数旧横带，不需要为 $B$ 切出的每个高度另付。起始事件的概率和为 $O(r^2)$。未标记边同这些平面的意外重合可排除。标记过的原边不进开格。得到
$$
                    \mathbb E\sum_C p u_C=O(r^2).              \tag{5}
$$
为核对减半模型，条件于 $A,B$，其余标签独立以概率 $\theta=p/(2-p)$ 入 $G$。再以概率 $1/2$ 保留 $G$，给定 $A$ 时每个其余标签为 $B$ 或保留标记的概率为 $3p/4$。上述端站估计与首项估计都照用。

现将 $G$ 减半为 $G'$。给定原抽样，一只格连同见证留到小样本的概率至少 $2^{-2k(C)}$。反向条件于 $A,B,G'$，补回每个剩余标签的概率为 $\theta/(2-\theta)\ge p/4$，相互独立。要有同一只格，其 $u_C$ 个标签一个也不能补回。对
$$
                     f(C)=p u_C\exp(c p u_C/b_C)
$$
将同时出现在大小样本的格按 $f(C)2^{2k(C)}$ 计权，从两个方向取期望，得到
$$
 \mathbb E\sum_{C\ {\rm 大}} f(C)
    \le \mathbb E\sum_{C\ {\rm 小}} f(C)\,2^{2k(C)}e^{-pu_C/4}.
$$
该不等式也适用于任何由几何格本身指定的子表。只对 $pu_C\ge16 b_C$ 使用，取 $c=1/16$，右侧系数连指数至多一，由小样本的 (5) 支付。其余用大样本的 (5)。这证明 (2)，(3) 由指数支配任意固定次幂得到。

<a id="english"></a>

## English proof

Keep $A,B$ and hence all true faces fixed in [611](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#main). Put $G=S\setminus B$. Only these edge-only labels may be deleted. For every space cell $C$ with $k(C)$ vertical facets there is a set $Z_C\subseteq G$ of size at most $2k(C)$ such that for every $Z_C\subseteq G'\subseteq G$, rebuilding with $B\cup G'$ in place of $S$ retains $C$ as an entire cell. Count the facets of the convex cell itself, ignoring subdivisions. The marks on them can change.

**Basic cells of a carrier.** Fix an edge $e$ that is being retained. Make its direct pieces using only $R=A\cup B$ and its own label. Ignore its own face, take the $A$ gaps along it and cut them by $B$. Call these convex regions basic cells. An extra splitting position inside the open projection of a basic cell retains pieces on both sides all the way to the next division or tip. Thus each basic cell is entirely present or entirely absent. Positive fixed ends or containing the edge suffice for retention. A remaining cell has two tips. It suffices to keep one extra mark making a division inside its open projection, or the source label of a transverse arrival there. A source is determined by a vertex or a crossing with $A$. Deleting marks can only move the first vertical stop farther along the same true gap, and the receiving $e$ is still present. In particular a newly appearing basic cell must be reached by a newly extended transverse wall, since divisions can only disappear.

**Old sides.** On each transverse facet preserve its launch label. This keeps the same true gaps at least as far as before. On a direct facet preserve the edge label. At most one basic cell needing an extra witness can contribute a relatively open patch to this facet. Indeed the open height interval of the facet cannot jump between basic cells within the open piece, since the other true chords there are complete. It may use just one side of its own edge. If a basic cell collapses at both ends, the facet section would shrink to zero at either end, also in a one-sided limit at a division. A convex facet cannot do this at an interior horizontal position. Thus keep just one additional witness if needed.

**No intrusion.** A new transverse piece continues a previous true gap beyond an old stop. Were it to enter $C^\circ$, trace back to first entry, using a generic height in the positive section. It cannot cross a true face, continue through a tip or cross a different parallel auxiliary plane. Hence it enters across an old direct side, possibly at the old stop itself. Accidental projected vertex coincidences are excluded, and forced source-vertex incidences occur only at launch. The side on $P_f$ is in the initial gap of the actual edge $f$, ignoring its own face. Its edge point would cut the transverse gap vertically at that height. Since $f$ was retained, passage is impossible.

Any newly present direct basic cell has two tips, does not contain its edge and had no interior extra division. Its interior contains no true trace and cannot meet another old direct wall, as that would give a fixed or extra division. An old transverse strip could not pass through because of the edge cut. A positive arrival would already have retained the cell. A tip alone in this interior would require an accidental coincidence or a true trace there. Hence the whole open basic cell lies in one old space cell. If this were $C$, a newly extended transverse wall would have to reach its interior, which has just been excluded. Thus the old boundary remains and the interior stays intact.

**Exponential edge estimate.** In the model of [612](612_exponential_wall_costs_for_the_entire_unsampled_population.md#main) let $u_C$ count input labels with at least one original edge entering $C^\circ$, and $b_C=\max(1,k(C))$. Then
$$
 \mathbb E\sum_C pu_C\exp(c pu_C/b_C)=O(r^2),\qquad
 \mathbb E\sum_C(pu_C)^s/b_C^{s-1}=O_s(r^2)\quad(s\ge1).
$$
There is no triple term. First $\mathbb E\sum_C k(C)=O(r^2)$, since the retained wall cells split at actual arrivals have constantly many incident space cells per piece. Only the carrier's own edge can additionally divide its interior. Also $\mathbb E\sum_C pu_C=O(r^2)$. Indeed each true face and each direct carrier adds at most one crossing per unmarked edge in general position, $O(nr)$ in expectation. On a transverse launch the unmarked edges crossing the original open strip are tested before the first mark. Conditional on $A$ and the defining statuses, the expected number is $O(1/p)$ by the ordered search, with at most three edges per label. Count once per initial strip regardless of subsequent real cuts. Launch probabilities sum to $O(r^2)$. Marked edges do not enter open cells.

Given $A,B$ the other labels join $G$ independently with probability $\theta=p/(2-p)$. Thin $G$ independently by half. Both first-moment bounds still hold because given $A$ the total probability of a $B$ or remaining edge mark is $3p/4$. Given the larger sample, each cell survives with probability at least $2^{-2k(C)}$. Conversely given the smaller sample the remaining labels are added independently with probability $\theta/(2-\theta)\ge p/4$. The same cell requires all $u_C$ labels to stay absent. Weight common cells by $2^{2k(C)} f(C)$ to obtain
$$
 \mathbb E\sum_{\rm large} f(C)
       \le\mathbb E\sum_{\rm small}2^{2k(C)} f(C)e^{-pu_C/4}
$$
for any nonnegative geometric cell weight. Use $f(C)=pu_C\exp(pu_C/(16b_C))$ restricted to $pu_C\ge16 b_C$. On the right the combined exponential factor is at most one. Apply the small-sample first moment there and the large-sample first moment on the complementary range. This proves both estimates.
