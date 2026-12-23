# 1057　把对岸特殊片的角也当作空间标记，直接同步各条原边墙

2026-12-23 UTC · [非条格](1055_all_large_raw_cells_leave_only_strips_on_input_walls.md#count) · [带格的外侧](1056_charging_the_compressed_bands_by_their_two_outer_sides.md#outer) · [配对](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#local) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed) · [English proof](#english)

<a id="main"></a>

## 1　局部名单

取 1055–1056 的非条格和合并后的带格，统称 $Q$。在各排内，常规四边形沿两岸的边称红边，真折线称蓝边，带格的零端也暂叫蓝边。上下分开说。取下列**空间点**的并集 $W$，相同点只取一次。

1. 所有 $Q$ 的投影角列两端。
2. 所有非条格的特殊片的全部顶点，含普通角。
3. $L$ 中的原顶点，$L$ 中原边与另一张实际三角形的交点，两条 $L$ 原边投影相交时各自的实际高度点。

正厚侧面 $F$ 用闭集。对 $w\in W\cap F$，把 $w$ 的投影标在此岸。从该位置沿每个可走方向分别列出本端高度的前两次变化，起点处的变化也算。凡排内蓝线在一端被列出，就把这条线选中。两端都列出的可任择一端计费。排的原终端已有，因此实际只须新增排内蓝线。蓝线两端均取**本端**的真实点。按 1055 第 3 节取新凸包 $P_Q$，每排在入选线之间分列。

**定理 1。** 标点入射数、可选端数、列数的期望之和为 $O(N)$。删去单格列后，长列组成 629 的两色四边形曲面，边界小边数期望 $O(N)$。每条长列的闭层
$$
              Z(D)=\{(x,z):x\in D,\ b_D(x)\le z\le U(x)\}
$$
避开 $L$ 中的所有实际原边。这里 $b_D$ 为该列四角的上凸壳。每条红边都在某个输入原边的竖平面上。

**证明。** 投影角和特殊片用 1053 式 (1)、1055，第三类用 $O(1+|L|^2)$。每个空间点只供常数个侧面，因通过它的原支撑和局部扇区数有绝对上界。每个标点只产生常数个候选。即便某只 $Q$ 的侧面非常多也如此。

<a id="match"></a>

## 2　只看紧邻真实面的间隙

一条闭红小边若含标点，则该小格自成一列。两个端点若不是原终端，必在该标点左右的前两次变化内。下面仅看红边不碰标点的一只常规小格。

实际 $L$ 原边与闭 $Q$ 相交只可能在投影边界上。否则在真面的相对内部横穿或给出本边自己的支撑。前者会从一侧进入格内，后者紧邻该边的直接墙会进入格内。若两种同时发生，从横穿的内侧读，结论相同。这里使用 628 第 2 节的局部论证，所需的直接墙在 1050 中一直保留。带格压缩不越过这种墙。

在一岸两相邻标点的开区间内，真上沿若沿终止的实际边，则在整段上沿此边仿射，因离开时必有原顶点、原边面交或投影角。否则沿整段紧贴上沿之下有同一只对岸格，使用相同的真实高度。在开仿射段换对岸时必有投影角列的上端落到本侧面，已由第一类点记录。另一张真面的边界横过本岸时已有第三类点。普通换面位置两侧都在同两面较低者下方读；若对岸在那里断开，仍给出投影角。三面事件是内点或投影角，开正岸不会有未记录的三面事件。此论证和 628 相同，只使用紧邻上沿的高度，不要求两侧底部相同。

所看红边的两端是普通换面点，因带格零端及排外缘都含标点。前述仿射终止情形不可能。若对岸是特殊片，其角在第二类里；否则对岸相同的整条红边配对，蓝线直通。故原先没有配对的小格必自成一列，删后只在单格列边上增加边界。极大行沿同面直通，不能闭合，按端点计数。全部蓝边界按列计。

长列的两条闭红侧均无标点，原投影角不在其上。若 $L$ 原边接触闭层，只能在红侧上。横过此侧时有第三类点。沿本岸时，原边在该闭侧面内所占区间的端点都是标点，所以覆盖整段。原边在长列两端严格低于上沿。等号时或有实际边面交，或整段是自身真边终止的仿射情形。由仿射插值，在红侧上严格低于 $b_D$。下端对称。这就证明定理 1。$\square$

<a id="recovery"></a>

## 3　恢复的是点，不必恢复相邻次序

考虑三种小样本，分别只降真、只删纯、以及 1054 的联合抽薄。小表对非条格列每个特殊角和**所有**从标点读出的前两次换面点及其真折线另一端；对每只带格外侧，列标点读出的前两次换面点。两表都可再列读到的该点投影处整列的上下端。小表期望长度 $O(N)$，由同一计数。保留一份旧名字的意思是同时找到旧坐标和指定的局部侧别。

**引理 2。**

* 非条格的入选蓝线两端在联合抽薄下能同时以常数概率在所属新非条格中找到。任意两份此类记录及特殊角也可同时找回。
* 只降真时，每个带格的指定外岸上的入选端及该处整列可用常数代价保留。此时所看的岸可能已属于非条格。
* 只删纯时，每份带格入选端记录和**整个带格**能用常数代价同时保留。

**证明。** 第一类标点若来自非条格，保住非条见证、角的两侧和端高支撑。第二类按 1055 第 4 节保住特殊性及局部支撑。第三类固定相关标签。来自带格的角只需保住该外端原始条格的四侧和尖端支撑，且外侧仍是外侧，按 1056 第 2 节。这在联合抽薄下也成立。按先降真再去掉纯标记的顺序检查。具体地保住外端格的两墙和两零边及原来可用的一个登记的必要标签；外露内墙另保住对岸非条见证。降真后老登记片仍被覆盖，删除时留下的旧登记依据仍在，因为实际开接触或指定站的标签没有删。原始墙片形状不变。若外端成了非条格，四侧仍固定。故角仍在点表。这里不要求跨整个带格保持全部外缘。

接着在读入的本岸保住该侧支撑、起点处本端支撑和到所选换面点为止至多三张相继的真支撑。保留这几段的支撑平面，扩大的原始格在旧段上既不能降低上沿也不能抬高它。标点仍在闭侧面，故还会读到该点。下沿同理，保住目标处另一端的支撑即保住整列。非条格再保住同一折线另一端的侧支撑和非条见证，折线两端仍固定。只删纯时，整个带格按 1053、1056 保留，另保留标点的见证即可。每一项只用常数个独立标签，固定多项时取并。标点读出的同一端若有多种来源，只按换面点及所用局部格去重。重数由一处的扇区数控制。$\square$

联合抽薄不保持全部 $S$ 登记。这里用的是**指定的一项**登记。也不声称抽薄后相邻入选蓝线之间没有新入选线。

<a id="english"></a>

## English proof

In the cells of Notes 1055–1056 mark spatial endpoints of projection corners, all vertices of special faces, and the actual vertices, edge-face crossings and lifted projected edge crossings of the marked input. From a mark on a closed positive side read the first two changes of each contour in each direction, including a change at the mark. Select the corresponding internal creases. Bounded local incidence and the preceding counts give expected size $O(N)$.

A red unit containing a mark is isolated as a singleton. In a mark-free interval the upper contour either follows an actual terminating edge throughout or sees the same opposite cell immediately below the common contour. A change of that cell gives an opposite corner endpoint. A rim crossing or departure from a terminating edge is marked. At an ordinary switch the two supporting planes continue across the wall. Both endpoints of a mark-free unit are switches and the opposite face cannot be special because its vertices were marked. Hence the unit is paired. Deleting singletons leaves linear expected boundary. A marked rim can only touch a cell over its projected boundary by the direct walls. On a long column it cannot cross the red side or start or end on it. If it runs along that side, its height lies strictly below both terminal heights and hence below the lower chord. This proves closed avoidance.

To recover a record preserve the supports giving the starting mark and the side, and the successive contour planes up to the desired change. The raw cell only enlarges and these planes force the old heights on the observed segments. Preserve the far wall of a crease for a nonband. A band corner needs just its outer raw strip and an externality witness, by Note 1056. Under joint thinning preserve the labels of a specific old registration, or the opposite nonband witness. A retained registration persists under demotion and survives pure deletion when its own labels are kept. Under demotion an outer side may now belong to a nonband and is still read. Under pure deletion a whole band and a selected endpoint can be kept together. These are bounded certificates with bounded local multiplicity. No recovery of consecutive selections is claimed.
