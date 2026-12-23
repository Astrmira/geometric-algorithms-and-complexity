# 1014　同一张竖直图册内自由配角、选高，只按短路附近的洞和原边计费

2026-12-23 UTC · [区域相交图](1011_short_routes_in_region_intersection_graphs_on_a_surface.md#main) · [短闭行](1012_endpoint_prices_with_logarithmic_short_loop_rank.md#main) · [抽样秩](1013_expected_trace_prices_and_sampled_binary_rank.md#rank) · [连续中间面](985_a_priced_continuous_separator_on_the_unpunctured_true_atlases.md#main) · [盘中通道](608_stopped_affine_cores_on_a_disk_have_constant_moments_at_all_contacts.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只要求一张可用的图册

三维用 998 的两份资料。可先从待计输入中去掉任何小资料已知的真面，例如全部 $A,B'$，把这些位的权和观察数同时置零。其余各位的真概率仍记 $q_i$，权为 $\mu_i$。一般位置下每点至多在三张输入支撑上。条件于小资料，给一张紧的可定向分片线性曲面 $F$，允许边界和远处的投影重叠。用局部平面坐标给定两张连续分片仿射图 $l\le u$。记
$$
 \mathcal V(Y)=\{(x,z):x\in Y,\ l(x)\le z\le u(x)\}, \qquad Y\subset F .
$$
这里 $x$ 是图册点，映到空间时才使用平面坐标。零厚度也保留。实际边路的直线性按空间像判断。每个名字 $v$ 给图册上一点及其闭列内的一只代表点 $a_v$。这些数据均由小资料给定。

取全部或任意预定一部分可连接名对。可连接指存在一条投在图册上的直段，在空间中有**仿射直段**提升到 $\mathcal V(F)$，两头在对应闭列内。每对先选一条备用实现。最后实际用的实现可不同。不同名字可以有同一投影。允许同一名字作一条竖边的两端。

**块与局部量。** 在每个名字的底点处，合并所有入射备用段的底弧，形成一只星 $Z_v$。按图册上的实际相交得到 1011 的 $H$，用该篇的 $t_v,D$。选取 $H$ 每条边的一条备用空间折线，方法见第 2 节。再允许上述可连接对的所有实现，从代表点沿闭列接入、接出。以 $F_v$ 表示包含所有从 $v$ 起至多 $2D+1$ 步闭行的底迹的一份紧多面子集。可直接取整个分支，也可只取局部。定义
$$
 h_v^*=\dim H_1(F_v;\mathbb F_2)+
        \sum_{i:\,\partial_{\rm rel}T_i\cap {\rm image}(\mathcal V(F_v))
                                \ne\varnothing}q_i .                 \tag{1}
$$
对 $\mathcal V$ 的凸性、上界的换面数、图册的边界长度均无要求。

给定大资料后，任取满维闭四面体 $\sigma$，开部避开全部真面。每角在其所用名字的闭列上，棱的一棵生成树由允许实现给出。同名的竖边直接沿列走。记 $b_v$ 为实际角到代表点的闭段上遇到的真标签数，以下按角出现计。$I(\sigma)$ 计实际进入开部、但不在树的任何一条边上给出相对内点严格横穿的标签的总权。

**定理 1。** 有价格 $U_v$，每个小表名条件指数矩一致有界。上述四面体同时满足
$$
\begin{split}
 w_\sigma\le C\bigg[1+I(\sigma)
       &+\sum_{v\ {\rm 角}}\big(U_v+b_v+\log(1+t_v)\big)\\
       &+\sum_{vw\ {\rm 树边}}\log(1+\min(h_v^*,h_w^*))\bigg].       \tag{2}
\end{split}
$$
$w_\sigma$ 只计开冲突。$I(\sigma)$ 至多为相对边界进入开部的标签总权加一个绝对常数。若每个角到代表点的闭段都在一只开部避开真面的满维凸体内（允许在其边界），则所有严格相对内点真横穿都消失。此时 (2) **可把 $b_v$ 换成零**，证明用下述开横穿版本。对应凸体可以随角改变。

<a id="proof"></a>

## 2　闭路如何通过换高点

有限份备用弧相遇后按端点、横穿和共线段端点分段，可作 1011 的载体，只有一点的星也保留。两星在底点 $x$ 遇到时，从一端代表点沿列到一条备用段，再沿段到 $x$，沿 $x$ 列到另一段，原路型去另一端，至多五段。开部正厚不是这个接法的必要条件。选定这一条折线作该图边的备用路。每条可连接名对也在 $H$ 内，因其两星含同一条备用弧。该对的任一次实际使用只需至多三段。若只给出没有先后之别的星，以上选择都可用小资料完成。

为处理切触，每个标签先在支撑内朝重心按比例 $\delta$ 收缩，再垂直于支撑平移 $\delta^2$，取固定方向。每段用充分小正 $\delta$ 时的稳定接触位。对固定折线，除支撑经过分段端点的标签外，这位恰好表示原相对内部的严格横穿。确实原交点若在相对边界，收缩在至少一道有效不等式上产生一阶缺口，横穿点只动二阶。支撑内的整段也不会被误计。每个具体折线只有有界多个端点例外，稍后按实际使用收取。所有候选组成的二值类仍有固定 VC 维，因任意有限个迹可取同一个足够小的 $\delta$，用 1012 的符号界。亦可把 $\delta$ 当一个额外变量。

固定 $v$，只看相对边界避开 $\mathcal V(F_v)$ 空间像的坐标。这些闭行的稳定向量经 $H_1(F_v;\mathbb F_2)$ 分解。事实上闭列束竖直收缩到中点图。任何有限个闭行的模二和若在束中为边界，取一份填充二链。可用公共细分或在紧像附近作分片线性逼近。对所看标签，真实相对边界距像有正距离，小扰动后仍避开填充链。每只参数三角形上的横截给出偶数次边界穿越，内部边模二相消。这里可先对有限条折线固定足够小的扰动，使稳定横穿远离端点，再对链内部取一般位置。重合空间像按参数出现次数计。因而一份独立样本 $W$ 所见的秩至多为 (1) 中的同调维数加上实际入选的相对边界坐标数。取平均得 1013 所需的秩界。**没有**要求所有输入原边都避开这张小图册。

<a id="column"></a>

## 3　只按实际用到的列段计真位

对一根固定列上的代表点，从它往任一方向按严格横穿相对内点的位置排序，每个标签至多一次。任意实际列段的这类穿越都是一个前缀，允许端点处删掉常数个标签。对任一前缀记其总权及真数为 $Y,J$。由条件独立性，存在绝对 $c,C>0$ 使每个标签满足
$$
                 \mathbb E e^{c\mu_i-{\bf1}_{i\in R}}\le1 .
$$
确实左侧至多 $1-(1-e^{-1})q_i+C c q_i$。前缀乘积为非负超鞅，首次达到 $e^s$ 即停，得 $\Pr(\sup(cY-J)\ge s)\le e^{-s}$。两方向的超额可并入 $U_v$。于是 $b_v$ 可只计原列段中相对内点的严格真横穿。竖支撑偶合时按 2 节的端点例外处理。

实际树边的稳定接触向量与整条三段路的记录之差，只在两端列段的记录上。若树边给出严格相对内部横穿，向四面体内部稍移两端仍有真实交点，所以不可能是真标签。支撑过端点只另付常数。于是整路所见真数至多 $b_v+b_w+O(1)$。用 1012 与 1013，再把两列段的真实总权加回，得到该树边全部严格横穿的界。同名边只用列段上界。

若输入进入开部而相对边界不进入，原片给出完整支撑截面。没有支撑过顶点时，两侧符号都出现，故至少有一条树边严格横穿。支撑过顶点者至多十二张，按常数项收取。由此 $I(\sigma)$ 至多为相对边界权**加这个常数**。若代表列段在题述的凸体内，严格真横穿亦能稍向其内部移入，故该种真横穿不存在。合并各项得 (2)。$\square$

<a id="scope"></a>

## 4　适用范围

在一只预先给定的盘内，若测试面没有原边进入闭列束，则 $t_v=h_v^*=0$ 可用。此时四角可以从任意长的名表里配对，连线不必从一张已知三角网选择。若投影域有洞但仅很少的随机坐标在短闭行上给出非零值，可直接使用 1013 的抽样秩，可能小于 (1)。

要用于手册第七问，还需在小资料上给出可共同恢复的名字和图册，控制名字负载、局部秩与未被树检测的相对边界项。985 的大图册本身不能自动当成这种小图册。即使所有纯标记原边都被封住，未标记输入仍须计费。

<a id="english"></a>

## English proof

Condition on the small data and omit known real labels. Names specify anchors on closed fibres of a continuous piecewise affine interval bundle over an orientable surface. Use any prescribed pairs admitting straight lifts between their fibres. For each pair choose one lift and take the union of its projected paths at each incident name, as a star in the actual chart. Their intersection graph contains the given pairs. A meeting of stars supplies a route of at most five segments via the common fibre. A later straight lift with independent endpoint heights takes at most three segments including the connectors. Use the blocks of Note 1011.

Record parity with each input first shrunk towards its relative centroid by a fraction $\delta$ and then translated normally by $\delta^2$, taking the stable bit as $\delta$ decreases to zero. Away from supports through segment ends this counts exactly strict crossings in relative interiors. Any finite collection of records uses a common perturbation, preserving the bounded VC estimate. For labels with rim disjoint from the closed local bundle, closed-walk records factor through its mod-two first homology. Indeed the bundle retracts to its middle section. A filling chain for any null sum stays clear of the rims under small perturbation, and transverse crossings cancel on internal edges. The restriction to an independent sample thus has expected rank bounded by (1). Apply Notes 1012 and 1013.

On a fixed fibre, strict relative-interior crossings in either direction are ordered prefixes of independent labels. The exponential process in Section 3 bounds their total weight by a constant times the real count plus one exponentially integrable excess per name. Hence changing heights on the fly costs only the real crossings of the actual connectors, up to bounded endpoint exceptions. Any strict relative-interior crossing of a tetrahedron edge persists on moving its ends slightly inside, so it cannot be real. Compare that edge with the whole route by adding back its two connectors. This yields (2) after summing along a tree. The undetected weight is bounded by the weight of rims entering the open tetrahedron plus a constant for vertex supports. If a connector lies in the closure of a full-dimensional convex body with real-free interior, its strict real count vanishes by the same perturbation argument. The small-data chart and the cost of undetected rims still have to be supplied in applications.
