# 1058　去掉全部辅助横墙，仍保留中间体切割与两端的指数矩

2026-12-23 UTC · [空间标记](1057_synchronizing_the_original_sides_by_spatial_marks.md#recovery) · [四个读数](1054_four_plane_tests_price_any_choice_of_corners_in_a_raw_cell.md#price) · [单端计费](626_cost_of_any_number_of_additional_crossbars_with_one_priced_end.md#pairs) · [极大行](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#rows) · [加权切割](631_the_middle_cutting_can_avoid_all_marked_triangles.md#copies) · [English proof](#english)

<a id="main"></a>

## 1　无横墙的版本

取 1057 的 $P_Q$、极大行 $\mathcal K_0$ 和长列 $\mathcal K_1$。把所有删去的单格列也记入 $\mathcal K_1$。用
$$
  p=r/n,\quad N=r^2+mp^3,\quad
  \mu_i=p+{\bf1}_{i\in L},\quad
  \omega(X)=\sum_{i\notin R:T_i\cap X\ne\varnothing}\mu_i .
$$
对名单也写 $\omega$。对一个行或列 $K$，$V_K$ 是其四角的上凸壳图，行上就是所在真面。

**定理 1。** 1057 全部满维 $P_Q$ 可以切成开内部避开每个 $L$ 里实际三角形、且开内部冲突数至多 $1/p$ 的四面体，期望总数 $O(N)$。此外，有绝对常数 $c>0$ 使
$$
 \boxed{\displaystyle
     \mathbb E\sum_{K\in\mathcal K_0\sqcup\mathcal K_1}
                      e^{c\omega(V_K)}=O(N).}                   \tag{1}
$$
每条长列的两条红侧都出自输入边，使用的原始墙片位于初始 $A$ 通道闭包中，该通道与墙主的实际原边有开接触。这里尚未支付从极大行到长列的内部操作。

<a id="many"></a>

## 2　非条格不重复付整格价格

在同一只非条格上用 1057 引理 2 和 1054。所有新入选端和原特殊角都有价格 $D_v$，总指数矩为 $O(N)$。每端的入选弦次序不交。故 1055 的凸包替换、面三角化和向最便宜点取锥仍成立，新增角点仅把常规排拆成几列，角度数仍有绝对上界。这给出非条格的中间体切割。

对一列，$V_K$ 在四角凸包内，故
$$
              \omega(V_K)\le C\sum_{v\text{ 为列角}}D_v.      \tag{2}
$$
说明闭接触处的应用。每个角的坐标由常数个原支撑决定。对这几份支撑以外的标签，一般位置使接触该凸包必在其相对内部有三角形相对内部的横穿。若有一条有效的竖切分开生成点，已由 1054 的前三位支付。否则生成点均在对应子格同侧，除去落在生成点上的有限个支撑。横穿处略向 $Q^\circ$ 移动两异侧点，连线仍遇实际三角形。故在初始原始格的这个子格中该三角形有完整平面截面，第四位分开两点。这也覆盖共面四角和只取到一张三角片时的情形。各角最多只给常数列使用，(2) 给出所需指数矩。

<a id="band"></a>

## 3　带格只查一个端点的整列

对一只带格，$I_Q$ 为 1056 式 (2) 的名单，$u_Q$ 为原边进入 $Q^\circ$ 的非真标签数。对入选横线 $f$ 的每个可选端 $a$，令 $D_{f,a}$ 为接触该端所在的**整根闭竖列**、有三角形进入 $Q^\circ$ 而无原边进入的非真标签。令 $T(f)$ 为实际接触闭横线的非真标签。则
$$
 \mathbb E\left[
    \sum_Q e^{c\omega(I_Q)}+
    \sum_{Q,f,a}
       e^{c(pu_Q+\omega(D_{f,a})+\omega(T(f)))}
           \right]=O(N).                                     \tag{3}
$$
只在本节对带格求和。第一项已证。真交段用 615 式 (3)，$R$ 独立、概率在 $p$ 与 $3p$ 之间，纯标记概率不超过 $p$。一条段中没有第三张真实面横穿。沿同一交线落在同一位置的横线只有常数重数，分给多段时使用指数减一的超可加性。端点和定义支撑按记录数另付。

对 $D_{f,a}$，只降半数 $B$，按 1057 引理 2 在新表保住空间整列。它在外侧的旧原始条格闭包中。除定义支撑外，纯标记接触此列即在相对内部有实际横穿。若它恢复为真面，向原始条格开部略移异侧点即矛盾。由 618 第 3 节的补回概率，纯标记数的逐项指数矩之和为 $O(N)$。

再只删半数 $G$。由 1057 引理 2 保住整个带格和指定的入选端，记录仍可用。给定小样本，该格、该端及固定 $R$ 确定 $D_{f,a}$ 和入边名单。后者无纯标记，二者不交。对其并集按 619 第 2 节的二项下尾转移。确切地，给定 $R_0,B$，候选纯标记率为 $p/(2-p)$，删半后可补回率至少 $p/4$。小表中已在的纯标记确定计入；未在的每项独立检验。原数乘 $p$ 大而大表纯标记数小于其八分之一的情形费用，由小表长度支付。其余情形由前一段的指数矩支付。不同来源在同一端按同一岸去重，因而没有按全格横线数重复乘。合并得 (3)。

带格的两个原始终端都是零边，1056 四点凸包即 623 的原角列凸包。每端只有一排，所以 626 第 2–4 节和 631 第 3–4 节逐格可用。具体地，对每道入选横线任取一个可选端，令 $z_f=\omega(D_{f,a})+\omega(T(f))$。旧名单的加权总数为 $\omega(I_Q)$。未列入而穿入新凸包的完整平面，必在一条入选横线上不高于上沿，或在下端翻转后满足同一性质。在该端未过整列就得过横线。新旧对用 626 的区间端点法，真实三重交截停的对用 $\sum\mu_i\mu_j\mu_k$。总局部预算由
$$
 \sum_Q\left[
   (1+\omega(I_Q))^3+
   \sum_{f\text{ 入选}}\big((1+pu_Q)^2+(1+z_f)^2\big)
       \right]+1+\left(\sum_i\mu_i\right)^2+
       \sum_{\{i,j,k\}\text{ 实交}}\mu_i\mu_j\mu_k
$$
乘绝对常数控制。用 (3)、独立标记率至多 $3p$ 和 631 的副本切割即得中间体结论。

带格的列图按 630 第 3 节计。旧项中有原边进入者对每列重复，用 (3) 中随横线计的 $pu_Q$。其余旧项若不遇列的蓝端而遇列图，就在某一红侧的相邻两角间变号。每侧凹，严格变号至多两次，故所有这类权的和为 $O(\omega(I_Q))$，用指数减一的超可加性。蓝端用真交段，原终端还可用 $I_Q$。新项只给邻接其见证横线的列计费，按 (3) 每根至多两次。闭接触的例外按 (2) 中的一般位置计。于是两种格的全部列均已支付。

<a id="row"></a>

## 4　极大行

未配对的红小边都在删掉的单格列上，故余下极大行的两条红端都能用单格列的闭图支付，重数有常数界。蓝边为直通的真交段，用 615 式 (3)。它的开部没有第三张真面横穿。若穿过接头，会有开正侧上的三面事件，或标点。

只在行内相遇而未遇四边者必在该行的真面上留有原边交点。在同一真面同一侧，各行是内点不交的凸四边形，且闭层避开 $L$ 原边。条件于本面入 $R$，其他每张标签独立以至少 $p$ 的概率入 $L$。在本面用 594 的同标签估计，如 630 第 4 节，按每标签至多三点，指数减一的总期望为 $O(np)$。乘本面入样率再求和得 $O(r^2)$。这证明 (1)。最后，原始墙在 1047 中只从与实际边有开接触的初始通道产生，选留、压缩和取凸包都没有为曲面另造红墙。$\square$

<a id="english"></a>

## English proof

Use Note 1057. Every middle hull has a cutting of total expected cost $O(N)$, avoiding all marked triangles in open interiors, and the two extremal states satisfy (1), including discarded singletons. All red sides lie on input edge planes in the closures of initial channels having open contact with the generating edge.

For a nonband, joint recovery supplies prices for every new selected endpoint and every special vertex. The bounded-degree hull argument of Note 1055 still works. To price a closed four-corner graph, a nondefining contact forces a transverse crossing of its relative hull in general position. Either an active vertical bit separates generators or they lie on one side of every active cut. In the latter case move opposite points slightly into the open cell. The triangle still meets their segment and the fourth bit separates them. Each corner serves boundedly many columns.

For a band use the initial four-point list of Note 1056. At each eligible end of a selected crease consider its entire vertical fibre. Under demotion it survives on an outer raw side, possibly in a new nonband. A pure transverse hit would enter the old cell if promoted. Restoring real labels gives a summed exponential bound for the pure count. Under pure deletion the whole band and the chosen endpoint survive. Apply binomial transfer to the union of entering rims and rim-free hits of the fibre. Crease contacts use actual pair gaps. This proves (3), with no need to preserve consecutive selections.

There is one run at each end of a band. Apply the weighted local estimate of Notes 626 and 631 with the fibre plus the crease as the list for each selection. The weighted triple sum and squared total weight have expectation $O(N)$. For column graphs, entering rims can be repeated using (3). Old full sections missing both terminal creases but hitting a graph must change signs on a red bank, at most twice per bank. New sections use one of the two terminal lists. This gives (1) for columns by Note 630. Row ends use deleted singletons and actual pair gaps. Short interior traces use the disjoint empty quadrilateral estimate on each supporting triangle. The interior of a sweep between the two states is not priced here.
