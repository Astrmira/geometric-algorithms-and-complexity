# 1066　只从紧贴本端的两侧取标点，删纯后原长列至多分成五段

2026-12-23 UTC · [删纯](1053_promotion_after_the_last_batch_fixes_the_entire_wall_set.md#keep) · [空间标点](1057_synchronizing_the_original_sides_by_spatial_marks.md#main) · [接缝](1064_a_continuous_floor_with_local_exponential_prices_and_no_marked_rims.md#main) · [端点价格](1065_one_bottom_chord_replaces_the_sign_test_on_every_anchored_rectangle.md#main) · [English proof](#english)

<a id="main"></a>

## 1　略去其他空隙里的角

仍用 1053–1056 的非条格与带格。给出 1057 的一个**另选版本**，上、下端分开。对上端的一张正侧 $F$，在其上沿附近，另一侧若有格与本格沿一段开投影区间紧接同一真实上沿，称其为该段的对岸。这里实际高度有正长开重叠。按区间两端取单侧极限。下端翻转。

1. 1057 第三类实际标点只要落在闭 $F$ 上，仍全部保留。第三类在本版还要加宽一项。每条 $L$ 实际原边与另一条 $L$ 原边的**整张竖直支撑平面**横交时，取前者的实际交点，即使后者只以延长部分到达也取。新增点至多 $O(|L|^2)$，每个只需保住两个标签，删纯时不新增。
2. 本格这张侧的两个投影端和上沿的特殊片角仍取。第一、二类从其他格传来的点，只取**对岸在相应开区间闭包上的上沿角**，包括其投影端的上沿点与特殊片角。换对岸时两份均可取。点本身的高度须为共同上沿。

其余按 1057，保留每排两端，在标点两向取前两次真换面，以换面为起点时计入起点。内选的横线只取一次。以下称此为局部选线。

**引理 1。** 1057 的长列配对和闭层回避、1058 的中间切割和两端价格、1059 的分组、1063–1065 的结论对局部选线均成立。这里仍可用 1057 的**原表**（第三类同样加宽）为局部选线的每份端点记录定价。

**证明。** 只少取旧线，因而任意一个被选端点仍可用 1057 原表的一份来源证据。1061 的同格任意配对不要求两条入选线相邻。中间凸包和列图的估计及 1058 中按极大行的证明只需这些价格、配对和单格见证。

检查一条闭红单位上没有本规则标点时的对岸。在当前上沿的一张开真片内，紧贴该片的另一侧空隙若改变，上沿有原边事件或对岸侧的投影端。确实在共同真片下方足够近处读侧面，正厚侧开部不能中途消失，除非到侧端、厚度收缩，或有另一张真片到达同一高度。出现原边时已入第一款；遇普通换面则沿两张真片的较低一侧读。此处紧下方的两个局部扇区分别是本格和对岸，只有投影角才能再截开其中一个，且这样的角从至少一侧的开区间到达。三张真面在正侧开部不作偶然共点。终止真边若覆盖整个单位，只能在原边事件处终止，不能给两个无标点的普通换面端。一个单位若对岸是特殊片，其与共同上沿的角也从该开区间读到。故同一红单位有同一对岸和完整的常规配对。沿长列继续时两侧相同，换面处直通。没有用到在换面位置仅从两张真面之间的收缩楔区碰到该点的格。

对原边回避的检查也只用保留的点。横过红侧的实际标记边在自己的真实高度列入，沿本侧的实际边在两端之间若有进出，则经过原顶点、实交、投影角或另一墙的投影相交。沿整段时由两端比较和仿射插值严格低于列弦。故 1057–1059 和 1063–1065 所需的条件都已满足。$\square$

<a id="keep"></a>

## 2　无需保住任一高边数格的全投影

固定 $R_0,S,B$ 及出发资料，独立删去一半 $G$，保持 $R$，小表也采用局部选线。

**定理 2。** 每条大表长列 $D$ 可以指定绝对常数个纯标签。只要这些标签不删，就能在小表的一排里把 $D$ 读成至多五个连续列的并。真屋面、各单位和两岸位置都相同。可同时要求两端仍有指定的端点记录。任何固定数目的这种请求有统一正的联合成功概率。

**证明。** 先说明如何在删纯时保住同一排中任意一段连续常规片，不限片数。若属带格，按 1053 保住整个带格。若属非条格，保留 1055 的非条见证和两张相对正侧的原始墙。每个常规片所在真面均保留，围成它的四条边由这两道侧墙和相邻的两张真面给出。原格只扩大，而这四个固定半平面已经限制了整张四边形。因此每张开片和两条边上的真正换面仍在。要保证片角仍普通，还须防止原来处于正侧开部的点成为投影角。旧投影只扩大，原支撑仍在，故原正侧开部在这些点附近仍是正侧开部。真三面关系不动。保留整段只用了同一对侧墙。

对 $D$ 自己以及它两张红侧的对岸各用一次上一段。引理 1 保证每张红侧所需的对岸是一整段，且在同一排内。如对岸是带格照常保住。这样两张侧都还有从头到尾相同的紧邻真片。另保住 $D$ 两端的选择证据。若是排端，用原特殊片见证及局部支撑；内选线用 1057 的保留法。为保住从对岸传来的标点，另保住该点在对岸的局部支撑、共用墙及相应特殊性或投影端，带格可保住整格。投影端或特殊角在同一侧的开区间上仍可接近，因为原有这个开侧面贴近上沿的两块都含在相应的新格内，墙仍在。第三类标点则保住它自己的标签。保持所需的前两次变化只用原有真面。凡涉及非条格不要求保住其余投影边。

在 $D$ 红侧相对开区间内，本端和对岸的全部常规片仍然常规，无新增投影侧端，不能新增第二款的标点。第一款也不新增。确实原有开投影区间上本格的整列不变。每个非例外横标上下端都由仍在的真面支撑，原始墙只竖切；其余位置由连续性。带格则原格不变。故新来的实际标点不可能靠扩高侧面进入，标记集又只减小了。此处若把别的高度或别的楔区的所有新特殊角也取来，前面的证明并未排除它们。

于是从外部或恰在两头的标点读到的新增选线，在原列内部只能是从某一头数的前两条真折线。两岸的折线顺序相同。最多多出四条，故为至多五列，包含可能的单格。各份证据联合只须保住相应标签的并。$\square$

<a id="list"></a>

## 3　表长

在小表把每一排至多五个连续列的并全部列出，带两个端点及局部方向。本表的期望规模为 $O(N)$。同一几何区间有界个端点记录和局部副本，故恢复的原列按区间和本地支撑去重后只需有界重数。若在一条指定真折线旁的指定常规片上寻找包含它的这种并，先定该片的小表列，只有有界种首尾选择。即使排的总长度和非条格的投影边数都无界，仍有这两个计数。

<a id="english"></a>

## English proof

Use a separate selection for each end. Keep all physical marks on a closed vertical side, including intersections of a marked edge with the full vertical carrier of another marked edge. This adds at most quadratically many marks, each supported by two labels. Apart from its own upper corners, take only upper corners coming from an opposite cell sharing a positive interval immediately below the same true contour, allowing one-sided limits. Read the first two changes in either direction as before. The ordinary matching and rim arguments only need these events. In particular a wedge touching a switch from between the two true planes does not supply an additional cut. All selected ends still occur on the old price lists.

At fixed real faces delete half the pure marks. For any interval of consecutive regular quadrilaterals retain its band, or retain its nonband certificate and its two side walls. Every quadrilateral remains fixed by the two walls and the adjacent true supports. The old open sides remain open there. Do this for the given column and the one facing run on each side. Retain the two selection witnesses, also keeping the facing incidence of each transmitted mark. The same real supports fix contour heights. No new physical mark can enter the old open sides. There is no new relevant special corner there because the facing regular pieces persist. Thus new selected cuts can only be among the first two switches from either end. These positions agree on the two sides. At most five small columns suffice and the list of all such unions has expected linear size.
