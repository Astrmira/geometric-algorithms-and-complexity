# 1054　每个标签四个二值读数，同格中任意配对只收端点费

2026-12-23 UTC · [固定原始墙](1053_promotion_after_the_last_batch_fixes_the_entire_wall_set.md) · [单独射入](1049_simultaneous_edge_only_shots_after_all_real_firings.md) · [逐点估价](998_one_price_per_prediction_instead_of_one_price_per_pair.md#main) · [联合抽薄](988_one_thinning_for_real_and_pure_contacts_in_a_moving_prism.md) · [English proof](#english)

<a id="main"></a>

## 1　先看不含末批的格

固定 $A,R_0$ 及全部真出发资料，用 $R_0$ 和它自己的**全部原始墙**作凸格，记为 $\mathcal M_0$。不估计其全部格数。对 $U\in\mathcal M_0$ 和每个 $i\notin R_0$，单独按 1049 放下 $i$ 的墙，不给真面身份。

**引理 1。** $i$ 在 $U^\circ$ 内放下的每个原边竖平面都占满该平面与 $U^\circ$ 的交，或为空。若该边进入 $U^\circ$，必是前者。加入至多三张这样的平面后，在每个开子格中，$T_i$ 也为空或为其支撑平面的完整开截面。

**证明。** 固定 $e$，在 $U^\circ\cap P_e$ 中看。此处已经避开所有旧真面和所有旧墙，$i$ 的另两边不影响其延长。直接条带的侧端若由 $A$ 的端点竖切造成，那里已有旧直接墙。若因 $e$ 结束或实穿 $A$，则朝外每个 $R_0$ 间隙都已出发，直到遇旧墙或收缩。带的其他边在旧真面或框上。故在这个开截面中既无终止线也无孔，形式上在其内所盖部分由闭包相对闭，按上述局部贯穿也相对开。截面凸连通。实际边有直接覆盖，故第一项成立。再用 $T_i$ 相对边界不入开子格和截面连通性即可。$\square$

定义同一 $U$ 中的四个读数 $x_i^a(v)$，$a=1,2,3,4$。前三位按原边号记是否在相应完整竖切的一侧，没有切口给常数零。在这些位指定的开子格中，若 $T_i$ 切过开子格，第四位记其支撑的侧别，否则给零。整个 $U$ 都不切时也给零。边界上的相等位置统一选一个二值结果，第四位对应的开子格若不存在则取零。每一位在 $k$ 个指定标签上的全部型数为 $O((1+k)^3)$，因为只需看至多 $4k$ 张固定平面的符号，含零号。因而四个二值函数族的 VC 维有绝对上界。

<a id="price"></a>

## 2　大表任意使用，小表只列点

从 1053 取 $q=1/2$。$P\in\mathcal M$ 指最终的原始格，未合并条格，故唯一从属一只 $U$。每个名字给一个这样的 $P$ 和其闭包上的一点 $v$。按 988 先降半数 $B$，再删一半当时的纯标记，保留全部 $R_0$ 资料。给定大表，假设每一对同格名字能以概率至少 $\delta>0$ 同时在小表中找回坐标及所属 $U$。在一次删样中每个小名字至多供 $b$ 个大名字。记小表期望长度为 $M'$。仅要求计入费用的名字满足这些条件。定义 $\mu_i=p+{\bf1}_{i\in G}$，只在 $i\notin R$ 时计。

**定理 2。** 有只依赖大资料的价格 $D_v\ge1$，满足
$$
                   \mathbb E\sum_v e^{cD_v}\le C M'.             \tag{1}
$$
任选同格的至多 $h$ 个名字，$h$ 固定，令 $K$ 为这些点的凸包。若 $K$ 满维，则
$$
              \boxed{\sum_{i\notin R:T_i\cap K^\circ\ne\varnothing}\mu_i
                          \le C_h\sum_{v\text{ 所选}}D_v.}        \tag{2}
$$
若投影凸包为二维，另可计有原边进入 $P^\circ$ 且该进入部分投影遇投影凸包开部的全部标签，仍有同一界。这里的常数还可依赖 $\delta,b$。一个点在多次使用时应按使用次数支付。

**证明。** 在每只 $U$ 的四个类分别用 998。条件于 $R_0$ 资料，其他标签的末批概率及真面条件分布正是 988 的 $p/2,p/2,1-p$。对每个小名字，四份小表预测价格之和有统一指数矩。无需同时对所有 $U$ 取最大值。对每个大名字，以它在删样成功时得到的四价和加一，失败时给零，对删样条件于大资料取平均，再加一，得 $D_v$。由 Jensen 和小名字重数得 (1)。

同格两点在所有新增真位 $i\in B$ 上的四读数均相同，除在端点涉及的少量支撑外。因为在开 $P$ 中前三位不变，第四位若非常数读法，真面阻止跨越。一般位置使每点仅在常数张输入平面及原边竖平面上，即使有原顶点强制关联也一样。对一对名字在共同恢复事件上用 998 的同时不等式，再对删样取平均并除以 $\delta$，得两点所有四位的非真差异总权至多 $C(D_v+D_w)$。这一过程对每一固定大资料上的所有对都成立。

若某一原边进入 $P^\circ$ 且该部分的投影遇开投影凸包，完整竖切严格分隔某两个生成点。再看 $T_i$ 进入 $K^\circ$ 的标签。忽略生成点上的有限个关联后，若前三位不分开任何一对，则 $K$ 在同一开子格一侧，开内部在该子格中。第四位于是来自实际支撑，必须严格分开两生成点。各对相加即得 (2)。$\square$

## 3　名字可以取哪些点

若大、小表只列 1053 的非条格，可再照 620 将含真内点事件的条格改作非条格，合计规模仍为 $O(N)$。投影角处的两端、真实上下面内点事件、在墙上由实际接入固定的分点，均只须保住本地常数个支撑和非条格见证。规定每个点使用其邻接格副本。联合删样时原始格只扩大，保留角两侧及端高支撑或接入墙主即可读回，重数由局部扇区数控制。对相距任意远的两点，同时保留两份即可。

此处不能把这些读数直接用到跨多只 $U$ 的长条并集。$U$ 的选择不只决定点的记号，还决定哪些竖切和真截面有效。

<a id="english"></a>

## English proof

Fix all early data and take the raw convex cells $U$ before the last simultaneous batch. An additional label fired separately has, on each of its three vertical edge planes, either a whole section of $U^\circ$ or none. Indeed the ends of initial slits are blocked by older walls, and at the other ends of a direct interval every incident real gap is launched up to an older sheet or closure. There is no internal termination in the convex section. The label's other two extensions do not block this one. The actual edge is covered. In the resulting open subcells the triangle itself is absent or a whole plane section because its rim is excluded.

For every point in this parent read three bits for the sides of the active vertical planes, using constants if absent. On the resulting subcell read the side of the actual triangle plane if present and a constant otherwise. Break ties consistently. On $k$ labels all readings are determined by signs of at most $4k$ planes in three variables. Each of the four binary classes has bounded VC dimension.

Assume simultaneous recovery of any two names in one final raw cell, with their coordinates and initial parent, under the joint thinning of Note 988. Apply Note 998 separately in the four classes in each parent. Average the small prices on successful recovery given the large data. Jensen and bounded multiplicity give (1). True labels have constant readings in the final open cell, apart from bounded endpoint ties on its closure. On joint recovery apply the simultaneous estimate of Note 998 and divide the averaged inequality by the recovery probability. Every pair now has a weighted disagreement bound by the two endpoint prices.

For any fixed number of points an entering projected rim forces differing vertical bits. An actual triangle entering the open hull either separates two points by a vertical cut or uses a whole plane section in one subcell and separates by the fourth bit. Endpoint ties cost a bounded number of labels. Sum over pairs to obtain (2). The statement is specific to a single initial raw parent.
