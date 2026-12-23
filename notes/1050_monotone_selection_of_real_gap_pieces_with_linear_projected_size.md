# 1050　按真实间隙选留墙片，删纯标记时没有新墙伸入

2026-12-23 UTC · [原带](1047_a_monotone_firing_rule_using_only_original_edge_planes.md) · [延长接入](1048_fractional_exponential_tails_at_adaptive_extension_junctions.md) · [末批](1049_simultaneous_edge_only_shots_after_all_real_firings.md) · [凸性](609_fixed_vertical_stations_before_a_second_sample_of_real_triangles.md#convex) · [按侧面保留](613_preserving_a_cell_under_deletion_of_edge_only_marks.md) · [English proof](#english)

<a id="main"></a>

## 1　划片和选留分开

采用 1047–1049。$R$ 为全部到场面，$G$ 为末批纯标记，$L=R\cup G$。记 $m$ 为原输入三重交数，$N=r^2+mp^3$。先保留全部暂存墙。下面用**固定切分**得到基本片。除墙主本身可能属于 $G$ 外，切分只依赖真面及其出发记录。

* 对一条直接带，在原两端、$e$ 与其他 $R$ 面的实穿、$J$ 内与各 $R$ 原边投影支撑的交点处作竖切。凡 $P_e$ 中本标签的实际原边均在直接部分。略去本面本身，再用其他 $R$ 截痕分格。
* 对一条已射出的延长片，用它的起列和实际末列。若内部有后来到场的真截段原端点，沿该横标把此片竖切。再用 $R$ 截痕分格。射出时的上下真界都仍在场，不用补造支撑。

各条带开部剩下的截痕都是整弦，所得基本片凸。这里射出时末列可以由另一条当时的墙给出，末批不会改写这个位置。新到场造成的内部原端点一定来自一条实际直接带。

给以下各处作登记，按实际有关系的高度段记录正长开列。

1. 上述固定切分的各端列，包括各发射的起列、末列。直接带上再登记 $J$ 内其余 $L$ 原边投影支撑的交点。直接带与本边实穿 $R$ 面的地方按两侧读。
2. 暂存墙相遇的全部位置，用实际相交的正长高度段。对于一个在这里到达或贯穿的片，在此段上把它所有紧邻的基本片登记。若有直接带，允许把直接带的整个初始高度都列入。在另一张墙上只登记实际接触长度。
3. 对每段没有实穿的开 $e$，登记含该段的基本片，限在所属直接带。这一项包括两端都收缩的情形。

**只保留登记到的基本片，取闭包**。在正长端列或相遇段内登记时，用 $R$ 分出的每个正长子间隙，两侧有基本片的都取。保留的是整片，不沿新增的纯标记位置切成互不依赖的小片。后续作计数或同步时可沿已登记位置分段。

<a id="size"></a>

## 2　空间格和墙端数

**定理 1。** 得到开内部两两不交的闭凸格 $\mathcal C$，在外框内覆盖。开格避开 $R$ 及 $L$ 全部原边。基本片数（只算留下的）、登记子间隙数、接入数和各格投影多边形边数之和的期望均为 $O(N)$。对每个登记子间隙 $I$ 记 $w_I$ 为未入 $R$ 的命中数，$g_I$ 为纯标记命中数，有
$$
            \mathbb E\sum_I \exp\big(c(pw_I+g_I)^{1/3}\big)=O(N).       \tag{1}
$$
第三项的沿边登记只计次数，不把整条斜边叫作竖列。

**计数。** 各个 $A$ 表沿 $e$ 的直接带数是 $O(1+|A|)$。一条真截段、一道端点竖切与 $e$ 各交至多一次。沿边固定站、可能的直接接头和原带的正长端，都是一个输入原顶点、一条边与一真面的实穿，或两条原边的支撑投影相遇，后者至少一条有实际边点，初始竖切的端点也按此算。每个位置从给定高度向上下查到相邻 $A$ 支撑，只须跳过常数个指定标签。含本边时允许忽略自身。在初始切缝一侧和另一侧分别看。指定所需一两个标签的身份，合计概率 $O(r^2)$。其余标签中，在这些区间内总数乘 $p$，最终到场数与纯标记数，都有统一指数矩。先用 $A$ 的几何尾，再用独立的乘 $p$ 抽样得到后两项。用一根初始列内最终到场数加常数支付在该处的全部子间隙数。每个子间隙只有常数个局部扇区。此计数也付延长片的起列、后来竖切处和由直接墙截停的末列。原边自身在相邻竖平面内造成的必然关联按两侧的同一位置付。

剩下的正长末列和墙间接入都是两条延长片相遇，由 1049 支付。一个正长子间隙只登记常数片。沿边开段登记数由上述各固定站和直接带数支付。收缩端数不超过留片数的两倍。故有 (1) 和前三种数量的结论。

**局部贯穿。** 在一般高度看一根竖接线。固定竖切的两旁若有同一墙，两旁临接的各层都已保留。新到场真端点造成的竖切对原片两侧同样保留。在原带侧端，若一边终止是由 $A$ 截段的自由端引起，则从本高度向这个端点走，能直达的原边的直接带贯穿。若有被忽略的本边挡住，改用本边。这正是 268 及 609 的固定站检验。实际原边端点和穿过 $A$ 面时，在 $J$ 的正长端向外需要的每个起列间隙都已出发。起列处若有本边相邻的另一原边，开端附近两方向的必需墙仍存在。同批延长相遇时允许共同贯穿。若是后片遇到早片而停，早片原来就在这里贯穿，接入的全部最终子间隙已在两侧登记。若新直接墙后来通过一条延长片，同样按两侧保留。没有一条删去的基本片能在其竖直侧界留下未登记的正长断口。其余开端只会在收缩处结束。

真面边界已由第 3 项及相邻站的直接墙封住，墙与真面交线的一般点至少一面贯穿。故空间开分支凸，使用 611 第 4 节的可见性证明即可。竖直墙间的接头已有预算。单墙遇两面时，夹在中间的尖点由留片端点支付，同侧换面不产生投影角。没有竖墙的角由真三重交与框支付，$\mathbb E m_R\le 8mp^3$。由 190 的投影计数即得结论。$\square$

<a id="retention"></a>

## 3　不必保住每个分点

**定理 2。** 固定真面资料。删掉部分 $G$ 后按同一规则重建，总墙集只会缩小。每个 $C\in\mathcal C$ 若有 $k_C$ 张竖直侧面，指定至多 $2k_C$ 个纯标记即可保留整只 $C$。一张侧面只按支撑平面计一次，不问有多少登记。

**证明。** 各末批暂存片只用自己的纯身份。固定切分从未把另一个纯标记作为必要资料。一个登记只需本墙主和至多一个相遇或指定横标的墙主，删除其他纯标记不会妨碍这一登记。故删样不会增加任何片。每个竖直侧面保住其开部内的一块二维开集，新开凸格包含旧开格，却不能越过这个面，否则该开片会落在新开格内部。其他支撑本来就是真面或外框。这些半空间切出旧格，故新旧相同。$\square$

**推论 3。** 令 $u_C$ 为原边进入 $C^\circ$ 的原标签数。则有
$$
    \mathbb E\sum_C(1+k_C)
          \exp\!\left(c\,\frac{p u_C}{1+k_C}\right)=O(N).          \tag{2}
$$
由 613 的抽薄法，留每个纯标记的概率取 $1/2$。大样本无标记的原边能入开格，恢复条件概率至少 $2^{-2k_C}$。在小样本中给定一格，开格内的 $u_C$ 个原边标签均不在小样本，它们不被补回的概率至多 $\exp(-p u_C/2)$。在 $p u_C\ge 8(1+k_C)$ 的部分支付恢复因子后仍有指数余量。其余由总侧面数支付。小样本只须在 1049 和本篇把纯标记概率减半，上界不变。这里的分母不能直接去掉。

<a id="english"></a>

## English proof

After Notes 1047–1049 divide the stored walls into convex basic pieces using only real data apart from the possible pure status of the wall owner. On direct strips split at the ends, real crossings of the edge and crossings in the direct interval with projected supporting lines of real edges. Use all real traces except the owner. On each fired extension split at later real trace endpoints inside it, then take the cells of all real traces. The old upper and lower boundaries remain supported. All traces act as full chords between the splits.

Register the positive sections at all fixed ends and splits and, on direct strips, the further projected supporting lines of pure edges. Register every actual wall meeting on both walls in the relevant height interval. On each side take all basic pieces incident in positive length, using every final gap. Also keep the basic pieces along the actual edge between its real crossings. Retain whole registered pieces. Do not make their retention depend on further pure subdivisions.

Direct stations and meetings involving a direct strip specify one or two labels. From the fixed height read to the first other initially present face on either side, omitting the designated labels. The scaled raw count has a geometric tail. The final arrivals and pure marks have exponential moments by binomial sampling. The total probability of these names is $O(r^2)$. This also pays for starts, later endpoint splits and direct stops. All remaining positive stops and junctions are covered by Note 1049. Each final section pays for boundedly many local sectors. Collapsing ends are charged to retained pieces.

Across fixed cuts both sides retain every incident gap. At an original slit the direct strip through the visible edge continues, using the omitted edge itself if necessary. At an end of the direct interval every required extension has been launched. An earlier sheet continues across every later arrival, since all final subgaps there have been registered on both sides. The actual edges are sealed. The local convexity argument of Notes 268, 609 and 611 now applies. A tip between real faces costs a retained end, and a same-side switch creates no projection corner. Note 190 gives the projected size bound, adding real triples only once in expectation.

Removing pure marks only removes sheets. The basic subdivision of a remaining sheet does not change and each registration uses at most two pure owners. Preserve one open patch of every vertical facet. Convexity prevents enlargement beyond it, so this keeps the entire cell. Half-thinning the pure marks as in Note 613 gives (2) by paying the recovery factor only above a fixed multiple of the number of sides.
