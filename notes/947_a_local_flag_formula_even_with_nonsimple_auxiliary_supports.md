# 947　允许非简单辅助支撑的局部旗数公式

2026-12-23 · [简单排列的三种状态](946_three_facet_states_and_a_product_at_every_chamber_corner.md#identity) · [完整旗与抽样](930_cuttings_from_rim_budgets_and_actual_section_flags.md#main) · [局部凸性](944_gluing_signed_planar_sections_at_arrangement_vertices.md#main) · [有限核验](../experiments/handbook_20261223/facet_states.py) · [English proof](#english)

<a id="main"></a>

## 1　手册第 7 问的一个局部等价形式

在固定外框单形 $W$ 的内部给 $n$ 张有标号的闭 $(d-1)$ 维单形 $T_i$。原片可退化相交，支撑 $H_i$ 可重复，单张输入仍为 $(d-1)$ 维。取 $p=r/n$，$1\le r\le n$。在框中用 $\tau$ 记普通切割的最少满维单形数，开冲突上限 $1/p$。与全空间版本只差维数常数，见 151。

取任意有限支撑排列，含框壁和全部 $H_i$。重合支撑在排列里只画一次，访客保留各自标签。允许任意多过同一点的辅助支撑。为这个排列作第 2 节的局部标记，按第 3 节的顶点公式得 $\Psi_p$。

**定理 1。** 有
$$
 \boxed{\displaystyle
       \tau\ \asymp_d\ \inf_{\text{有限支撑排列、合法局部标记}}\Psi_p .} \tag{1}
$$
上界对每份标记单独成立。反过来，给定一份 $t$ 只单形的切割，只须在输入和外框外再用 $O_d(t)$ 张支撑，就得到 $\Psi_p=O_d(t)$。所以若只问能否达到 $N_d=r^{d-1}+mp^d$ 量级，允许的额外支撑上限可同时取 $O_d(N_d)$。构造上界时无需先有单元访客配额、边界配额或一个可删样的原始切割。

(1) 中没有限制支撑一定来自原片。也没有说在一个预选的简单排列上求极小值就等价。**尚未得到所有输入的 $O_d(N_d)$ 赋值。**

<a id="labels"></a>

## 2　按原排列的侧面和顶点检查

原室是排列在框内的满维闭室。外壁闭。每张内部原侧面先指定开或闭。每张打通的原侧面 $F$ 再附一份付费表
$$
             A_F\ \subseteq\ \{i:H_i=\operatorname{aff}F\}.
$$
没有标签的辅助面表为空。只用以下检查。

1. 若某个 $T_i$ 与 $F$ 的相对内部有同支撑的相对开交，则打通时必须 $i\in A_F$。
2. 在每个原顶点 $v$ 周围取所有原室的满维闭切锥，原点平移到 $v$。沿打通的公共侧面连通分组。每组的锥并 $K$ 必须凸，组内一切相邻锥的公共侧面都须打通。
3. 在同一组内，对每张通过 $v$ 的支撑，所有属于本组、被打通且以它为支撑的入射使用相同的付费表。不同组之间无需相同。

第二项允许 $K$ 含直线。所有检查都是在原顶点的有限星形邻域或一张原侧面内完成。单纯的四边形只适用于简单排列。

**引理 2。** 开边分支仍给出凸块 $C$。每个 $C$ 中存在唯一的付费标签集 $\mathcal A_C$，它只含支撑进入开块的标签，并在每一张内部原侧面上给出指定的表。它包含实际进入 $C^\circ$ 的所有标签。

**证明。** 原顶点处第二项给出局部开凸分支。若点 $x$ 位于正维原面的相对内部，取该原面的一枚原顶点，沿其指向 $x$ 的方向，在顶点锥图中该方向上的一点附近观察。支撑和邻接正是 $x$ 的局部图。不通过 $x$ 的支撑在这里有固定严格符号。因组锥凸且其内部没有闭缝，该局部图中各组的开部分支仍凸。于是 944 定理 1 的极短路径极限论证逐字适用。每组锥也是相应全局凸块在该点的切锥。同一全局块不可能在一处占用两个不同的局部开分支，否则连接二者的小线段与全局开凸性矛盾。

取 $H$ 使 $H\cap C^\circ\ne\varnothing$。在此相对开凸截面中连接两个原侧面内点。路径只需经过 $H$ 内的余维一分隔。此处可以有许多别的支撑同时经过。穿点属于 $C^\circ$，故周围的邻接全部打通。两侧的原侧面都含这道分隔，把它们移到该分隔的任一原顶点处读，沿同一分隔的入射关系保持不变，第三项使两表相同。这样每张贯穿支撑有一份确定的表，取并就是 $\mathcal A_C$。若有实际访客，它在开块中有相对开片，第一项迫使其出现。$\square$

<a id="price"></a>

## 3　顶点上一个有界阶的和

对原顶点 $v$ 的一组 $K$，令 $A(v,K)$ 为本组所有打通入射的付费表之并。只涉及过点支撑。不必沿全局凸块追查。取 $I\subseteq A(v,K)$，其中 $s=|I|\le d$，要求法向量独立。记
$$
 L_I=\bigcap_{i\in I}(H_i-v),\qquad
                         Q=K\cap L_I .
$$
空组给全空间。定义 $a_v(K,I)$ 如下。

* 若 $L_I\cap\operatorname{int}K=\varnothing$，或者 $Q$ 含有一条完整直线，令 $a_v=0$。
* 否则 $Q$ 是在 $L_I$ 内满维的尖锥。取其从零面到整个锥的完整面旗数，记作 $a_v$。零维时为一。

给出代价
$$
      \Psi_p=\sum_v\sum_{K}\sum_I
           \frac{2^{|I|}}{(d-|I|)!}\,p^{|I|}\,a_v(K,I).             \tag{2}
$$
在重合支撑上有多个付费标签时，选择其中哪个标签都算一次，不能在同一个 $I$ 中选两个同法向。

**引理 3。** 对每个凸块 $C$ 取 930 §3 的 $U_s(C)$，所用超平面为 $\mathcal A_C$ 中各标签的整支撑。则
$$
       \Psi_p=\sum_C\sum_{s=0}^d
              \frac{2^s}{(d-s)!}\,p^s U_s(C).                     \tag{3}
$$
特别地，在简单排列、每个输入支撑只有一个标签时，(2) 与 946 的角点乘积和**相等**。

**证明。** 对右侧每个独立 $I$，截面 $D=C\cap\bigcap_{i\in I}H_i$ 要求进入 $C^\circ$。若计它的一枚顶点 $v$，则 $v$ 是原排列顶点，因为该处的紧支撑加上所取等式必须张满对偶空间。并且每个 $H_i$ 穿过该点的块锥内部，故在此有被打通的原侧面入射，$i\in A(v,K)$。这也适用于 $s=d$ 时的零维截面，其点必须在块内部。

反之，$L_I$ 遇 $K$ 的内部，等价于过 $v$ 的截面进入 $C^\circ$。一向在切锥内取足够短的步，另一向从 $v$ 连到一个开块内点。若方向为零而零在 $\operatorname{int}K$，则 $v$ 本身在开块中。截面在该点的切锥恰为 $Q$，尖性等价于该点为截面顶点。锥面与该顶点的各关联面保持包含关系一一对应，故所有以该顶点开始的旗恰由 $a_v$ 计数。这给出 (3)。

简单情形若本组有 $s$ 个自由坐标，必须把它们全部选入 $I$ 才能消除直线，而且不能选入固定坐标。若其中有一个免费，则代价为零。否则 $Q$ 为 $(d-s)$ 维正交象限的线性像，$a_v=(d-s)!$，该项为 $2^sp^s$，恰与 946 的 $2^s$ 个原室角相同。$\square$

<a id="both"></a>

## 4　两个方向

对每个 $C$，用 930 §3 的整超平面抽样。它的式 (4) 给出插入后室旗数期望至多该块在 (3) 的费用乘 $d!$。最低点取锥、减半存留和重格细分给出同量级的合格切割。实际访客都在付费表里。各块独立覆盖本块，开内部互不干扰。这证明 $\tau\le C_d\Psi_p$，即使付费表还含额外访客也成立。

反向取一份合格切割，将全部单形侧面支撑、输入支撑和框壁同时画出。只在同一只切割单形内部打通，在各单形内只把实际开访客列入其支撑的表。每个原室内部落在唯一一只切割单形内部。每只切割单形的内部按原室邻接连通，顶点局部锥图也一样。非相合侧面和许多支撑共点均不妨碍第 2 节。每只单形至多 $1/p$ 个实际开访客，每个非空截面至多由 $d+1$ 个半空间在相应仿射包中截出，旗数为 $O_d(1)$。由 (3) 它的费用至多
$$
                        O_d\left(\sum_{s=0}^d p^s(1/p)^s\right)
                        =O_d(1).
$$
若先将全空间切割裁回框内，侧面数至多 $2d+2$，同理。切割有 $t$ 只单形时所需额外支撑至多 $(d+1)t$ 张。这证明 (1)。$\square$

## 5　能用它问什么

固定支撑以后，合法性和价格均由局部入射给出。即使一个凸块经过许多不相邻的原室，也无须把它的访客名单作为一个全局未知量。简单位置下，寻找小费用变为 946 中在局部蕴含约束下选择尽量多的零因子或折价因子。一般位置的输入不保证辅助分割也简单，故需要本篇的反向论证。它没有限制辅助面的候选位置，也没有给出常数因子优化算法。

<a id="english"></a>

## English proof

Use any finite arrangement containing the frame and the input supports. Open selected facets and mark each open facet with paid input labels carried by its support. At every arrangement vertex group adjacent cones across open facets. Require each group to be convex, all interior adjacencies open, and the paid lists on the same support within a group equal. An opening meeting a real input in relative interior must pay for that label.

Local convexity passes from vertices to every face by looking along an interior direction of that face. The shortest-path argument of Note 944 gives global convex blocks. Within a block, a path in a supporting section propagates the paid list. Thus all actual visitors are included.

For a cone group at a vertex, restrict by at most $d$ independent paid supports through the vertex. Count flags only if the section meets the cone interior and its tangent cone has no line. These are precisely the conditions for the corresponding global section to meet the open block and have this vertex. The tangent flags are its flags starting at the vertex. This proves (3), and Note 930 gives the upper bound. Conversely, adding the supports of a valid cutting and opening exactly within each cell gives a feasible labeling. Each cell has bounded facet count and at most $1/p$ paid labels, so its contribution to (3) is bounded. This proves (1) with no simplicity assumption.
