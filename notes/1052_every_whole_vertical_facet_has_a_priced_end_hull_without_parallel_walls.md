# 1052　不加平行辅助墙，整张竖直侧面的端列凸包已有全部固定阶矩

2026-12-23 UTC · [空间格](1050_monotone_selection_of_real_gap_pieces_with_linear_projected_size.md) · [两侧延读](1051_reserve_sampling_on_both_sheets_of_an_adaptive_junction.md) · [整面和分片](614_exponential_prices_across_an_entire_vertical_facet.md) · [投影边平均](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md) · [English proof](#english)

<a id="main"></a>

## 1　合并不按分片数加倍

设 $F$ 是 1050 的凸格 $C$ 的一整张竖直侧面，$P_F$ 为这张面的两端闭列的凸包，收缩列也取。另可把 $F$ 在全部登记处及需要的本边事件处细分，分别取相邻两列的凸包。对这些集合 $P$ 合计，$w(P)$ 为与闭集相遇的非真标签数，$g(P)$ 只取纯标记，重复标签在各项内去重。则
$$
          \boxed{\displaystyle
               \mathbb E\sum_P \exp\big(c(pw(P)+g(P))^{1/3}\big)
                      =O(r^2).}                                  \tag{1}
$$
这里没有交入只在真面间出现的零厚投影边。它们在下一节另计。

**证明。** $P_e$ 上的侧面按所在一侧取本边的真实截痕或忽略它。与 614 相同，$F$ 的开横区间上是一条真实间隙的连续一段。上下界同侧换面不会打断。一个其他真实截段的端点不能在相对开部，否则一部分真面进入 $C^\circ$。它也不能在开横区间内截断所读间隙而不进入相对开部。若端点恰在间隙上界或下界且有一侧仍有正厚度，支撑从此终止必须有等高接替者，除本边外由一般位置排除。如读本边，本边的实际端点也已由相邻边墙及延长封住。由此真实端点竖切不能打断本面。在每个 $F$ 内取一个相邻的保留基本片，沿该片找到一个登记入口。

为说明最后一步，延长片和不含本边的直接基本片都是从登记的正长子间隙保留。基本片的一个开侧只能在相遇时或实际本边处换邻。前者正是登记入口。忽略本边的开侧无须因本边分开，读本边的开侧按其上下分开。若须从含本边的基本片内出发，在相邻两个固定横标之间，本边是内直段且不遇其他支撑。这个含本边的间隙在横标端不能两端都在忽略本边的表中收缩，否则本边也到达两真面交点或框，违背一般位置。在任一正长端列可从适当一侧起步。若加入本边后所需半列恰收缩，就沿本边紧邻的一侧取芽。此时仍是同一个固定站的有界种选择。1051 第 2 节在读本边前先看完整正长间隙全部截高，故这一芽也可以使用。更具体地，先在起点作无穷小水平移动，在两条已知相遇支撑之间取点。未给定的有限批截线不通过该顶点，故没有新增待查标签。单个入口只供有限个局部扇区。

在一张整面上从这个入口向左右读。未入样段若有端点在开面内，沿相应方向计入 1051 的 $E$，因为其他纯标记的实际原边不入开面，横穿侧面的原边否则会进入一侧开格。在入口位置的自由端点按开列或强制关联计。本边自己的标号可另加一。其他段若碰 $P_F$，要么碰一根端列，要么在 $F$ 中从一界穿到另一界。确实只在上沿进出且未到两根端列的完整弦，其直线在两端都严格高于上沿，故避开端列凸包。下沿同理，见 604 第 3 节。跨过入口的段由入口列支付，单侧的完整跨越交给 1051。两端有正厚时用 1050，收缩点只涉及常数个标签，擦碰和强制共线按一般位置处理。这给出整面部分。

细分后不必让同一入口重复付费。每个完整跨越或自由端点，只要未碰细分列，便只能在一只子面上使用。将完整跨越数和自由端点数分别分摊，对任意非负 $z_i$ 有
$$
 \sum_i\big(\exp(c z_i^{1/3})-1\big)
 \le C_c\sum_{z_i<1}1+\sum_{z_i\ge1}\exp(c z_i^{1/3}).
$$
右侧第二项至多 $(\sum_i z_i)\exp(c(\sum_i z_i)^{1/3})$。调小 $c$，计入分片总数即可。碰细分列的段按子面自己的两端支付。若开弦从整面外侧跨过多片，它在不含弦端的那些片上必遇细分列。上述各项用固定项数的最大值合并，得到 (1)。$\square$

<a id="middle"></a>

## 2　任意投影边数的读法

对 $C$ 的投影边界取原拐角，或再加上相应登记，表长 $d_C$。所有这些位置的完整闭列凸包为 $K_C$。对 $K_C$ 只计进入三维开内部的标签，得
$$
        \mathbb E\sum_C d_C\exp\left[
            c\left(\frac{p w_{\rm int}(K_C)+g_{\rm int}(K_C)}
                             {d_C}\right)^{1/3}\right]=O(N).     \tag{2}
$$
事实上零厚投影边用 615 式 (3)，两真支撑最终在场概率 $O(p^2)$，各真交段上的第三标签独立以至少 $p$ 的概率成为真面，纯标记在非真标签中独立取。遇一零厚边的定点只能有常数个局部扇区。若从一段分成许多小段，除常数项外按上一节的分摊或用每条支撑上的几何尾直接求和。合计多出 $O(N)$。

无原边进入开格的输入片要么不进入开格，要么在开格中为完整平面截面。若其支撑穿过中间凸包，必分开两生成点，故在沿投影边界连通的一周端列及侧弦上留痕。其余用 1050 式 (2)，纯标记没有这一项。取 $f(z)=\exp(c z^{1/3})$ 时在零附近不能直接用 Jensen。可改用 $\exp(c(z+M)^{1/3})$，其中固定 $M$ 满足 $c M^{1/3}\ge2$，此函数凸且与原函数差有界倍数。按边平均即得 (2)。

<a id="english"></a>

## English proof

Take one whole vertical facet in the true segment table, with the owner edge included on its incident side and omitted on the other. Its open span continues in one real gap until a tip or end. A transverse real endpoint in its relative interior would enter the spatial cell, and an endpoint interrupting a bound would need a coincident replacement there. Use the argument of Note 614. Within the facet a retained piece supplies a registered start. A change of neighbour at a meeting is itself registered. For a piece containing the actual edge use an end of the corresponding interval in the table omitting that edge. A collapsed half-interval on putting the edge back is read by an inward germ between the prescribed meeting supports, as one may first expose the whole interval of the omitted-edge table. Each starting incidence supplies boundedly many sectors.

From the start read in both directions using Note 1051. An interior original endpoint is paid before the first pure endpoint because no pure edge can enter the open cell. A full chord missing both end sections and meeting their hull must cross opposite boundaries by Note 604. Chords crossing the start are paid by its section. Other through chords are charged on their own side. Positive ends use Note 1050. In pricing subdivisions, a chord not hitting either of a subfacet's end sections must lie in that subfacet whenever it contributes. Assign these chords and the interior endpoints disjointly and absorb polynomial factors into a weaker stretched exponential. This proves (1).

Zero-thickness projection edges lie on true pair segments. Use the geometric gaps of Note 615 and the independence of the final real sample, with bounded local multiplicity. Full plane sections entering the middle hull are detected on the connected boundary chain. The remaining labels have entering rims and use Note 1050. For Jensen shift the stretched exponential by a large fixed constant to make it convex. This proves (2), with normalization by the number of projection records.
