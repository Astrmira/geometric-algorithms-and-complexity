# 536　任意凸多边形板及指定腔室的三重交衰减

2026-12-18 · [English proof](#english) · [截面微分](177_partial_cuttings_from_chamber_derivatives.md#derivative) · [旧壁停止](186_covering_almost_all_true_vertices_by_stopping_chambers.md#conditional) · [按实际相交计](338_stopping_chambers_by_actual_lower_multiplicities.md#main)

<a id="main"></a>

## 1　允许把许多三角形裁在同一个凸室中

在三维空间中有 $s$ 张闭凸多边形板，均为平面内的二维紧凸多边形。支撑平面一般位置，三重交点在三张板的相对内部。两板的交集为空或非退化直段，交段开部在两板的相对内部。**允许一条交段的同一端点同时在两板的相对边界上。** 这正是用同一只开凸多面体裁三角形、取有面积部分的闭包时会发生的情形。裁剪位置一般，避开真三重交及原交段端点。

记 $I$ 为相交对数，$v$ 为三重交数。腔室指全空间去掉各板之并后的开连通分支。数下列腔室的闭包所遇的不同三重交点，合计 $v_*$。

* 全部无界腔室及闭包遇任一板相对边界的腔室；
* 另行任意指定的 $b$ 只腔室。

**定理 1。** 有绝对常数 $0<\eta<1$，使
$$
          v_*\le C v^{1-\eta}(s+I+b)^\eta.                      \tag{1}
$$
$v=0$ 时右侧为零。没有按多边形边数或裁剪平面数收取因子。特别地，在每只指定腔室中任选一点即可，无须覆盖该腔室。

<a id="count"></a>

## 2　与样本无关的误差

记 $B=s+I+b$。在每只另行指定的腔室里选一个标记点。对任意子样本，若其开腔室有界、闭包避开**全部原板**的相对边界和全部标记点，就称它为好腔室。每只好腔室均为简单凸多胞体的内部，每张板向内若进入就给出完整平面截面，见 177 第 2 节。好腔室在插板后所得孩子仍好。

若样本中有 $v'$ 个真三重交，则好腔室至少有
$$
                              v'-O(B).                           \tag{2}
$$
先按 [177 第 3 节](177_partial_cuttings_from_chamber_derivatives.md#top) 对有限族紧凸集使用神经定理和 Alexander 对偶。样本神经没有四元面，二维边界算子的秩至多 $I$，故有界腔室数至少 $v'-I$。

对每张原板 $T$，沿其相对边界走一周。每张别板实际遇它的边界至多两次，因交段开部在两板内部。设其中入样者给出 $k$ 个不同接触点。余下开弧至多 $k+1$ 条。沿同一开弧不会遇到别的样本板，局部邻接腔室不变。在角上也如此，单张板的边缘可绕过，沿连通弧逐点接续即可。每个接触点至多有两张样本板，局部腔室数至多四。可在小球内先补成整平面取扇区，再去掉多补部分，分支数不会增加。这样全部相对边界排除的腔室至多 $O(s+I)$。标记点在全部板外，每个至多排除一只。得到 (2)。

<a id="stop"></a>

## 3　旧壁停止的参数

给出应用 186 时的具体改动。旧样本为 $R$，尚未处理的开集 $U$ 是若干旧腔室的并。用 $V_i$ 数闭包 $\overline U$ 中恰有 $i$ 个生成标签在 $R$ 里的真三重交。以 $q\le Q\le1/2$ 独立加入其余标签。对 $0\le\ell\le3$，在旧样本外指定 $3-\ell$ 个标签 $J$ 而不抽它们，数 $U$ 中与这些平面的公共截面开交、且各指定板都贯穿的好腔室，期望对 $J$ 相加后除以 $\binom3\ell q^\ell$ 得 $H_\ell(q)$。写 $W(q)=\sum_{i=1}^3 V_i q^{-i}$。则
$$
 \begin{aligned}
 0\le H_\ell(q)&\le V_0+W(q),\\
 H_3(q)&\ge V_0-O(B/q^3),\\
 qH_\ell'(q)&\ge \tfrac12 H_\ell(q)-\ell H_{\ell-1}(q)-O(W(q))
                                   \qquad(1\le\ell\le3).
 \end{aligned}                                                    \tag{3}
$$
首式按截面唯一最低点计。第二式用 (2)，扣除 $U$ 外好腔室各不相同的最低真交点，它们都不是 $V_0$ 所数的点。第三式是 [186 式 (4)](186_covering_almost_all_true_vertices_by_stopping_chambers.md#conditional)。确实，旧好腔室内切一张新板时只可能是整截面，不损失好性，新增标记限制只按闭包缩小而遗传。插入前未计入的父腔室没有负项。微分时漏掉的旧侧面仍逐个记给带有旧标签的最低维截面顶点，故受 $O(W(q))$ 控制。这里甚至没有插入未选板时的边界扣项。

如 186 第 3、4 节，按对数均匀选取 $Qe^{-T}\le q\le Q$，$T$ 为绝对大常数。积分 (3) 并从 $H_3$ 逐层回代到 $H_0$，得到本轮好腔室开部中的新三重交期望至少
$$
                c V_0-C\big(W(Q)+B/Q^3\big).
$$
零维排除的三个标签同时未选的因子至少 $1/8$，故 $c>0$。取走全部好腔室，在余下开腔室继续。按 [186 式 (6)](186_covering_almost_all_true_vertices_by_stopping_chambers.md#contract)，存在绝对 $\theta>0,\ A>1,\ 0<\lambda<1$，$A\lambda>1$，使
$$
 \mathbb E\left[\sum_{i=0}^3(\theta/Q)^i V_i'\mid R,U\right]
 \le \lambda\sum_{i=0}^3(\theta A/Q)^i V_i+ C B/Q^3.            \tag{4}
$$
该步只用每个指定的 $j$ 标签同时新增的概率至多 $Q^j$，以及 $V_0$ 的下降量，不涉及板的边数。

$v\le8B$ 用平凡界。否则取 $Q_1=(B/v)^{1/3}$，$Q_j=A^{j-1}Q_1$，在 $Q_j\le1/2$ 的所有轮次执行。起初样本空，势为 $v$。相邻两轮的权恰好相接，误差 $C v A^{-3(j-1)}$ 几何下降，故末轮 $J$ 之后的势期望为 $O(v\lambda^J)$。各点权有绝对正常数下界。所问腔室在各轮整只留在未处理部分，因为包含它的样本腔室无界、闭包碰到被禁边界、或含标记点。故其闭包三重交一直留在势中。由 $J>\log_A((v/B)^{1/3}/2)$ 即得 (1)，可取 $\eta=\min(1/2,-\log\lambda/(3\log A))$。$\square$

<a id="tail"></a>

## 4　面数大的腔室

以 $t(C)$ 记腔室闭包所遇真三重交数。每点至多属于八只腔室的闭包，所以 $t(C)\ge z$ 的腔室至多 $8v/z$ 只。全选作附加腔室，从 (1) 得
$$
      \sum_{C:\ t(C)\ge z}t(C)
        =O\big(v^{1-\eta}(s+I)^\eta+v z^{-\eta}\big),\qquad z\ge1. \tag{5}
$$
这里统计闭包上的真三重交。仅由裁剪形成的多边形角点不在其中。

<a id="english"></a>

## English proof

**Triples incident to selected chambers of convex plates.** Let $s$ compact convex polygons in three-space have supporting planes in general position. Triple intersections are in the relative interiors. Pair intersections are empty or segments of positive length with open part in both relative interiors. An endpoint may lie on both polygon boundaries, as happens after common convex clipping. Write $I,v$ for the pair and triple counts. Consider chambers of the complement of the union. Count the distinct triples on the closures of unbounded chambers, chambers whose closures meet a relative boundary, and any $b$ additional designated chambers. For absolute $0<\eta<1$ their number satisfies
$$
                 v_*\le C v^{1-\eta}(s+I+b)^\eta .                 \tag{1}
$$
There is no dependence on the number of polygon sides.

Put $B=s+I+b$ and mark a point in each designated chamber. A sample chamber is good if bounded with closure avoiding every original plate boundary and all marks. The convexity and full-section argument of [177](177_partial_cuttings_from_chamber_derivatives.md#good) applies. A plate entering such a chamber cuts it by a full plane section. Good chambers have good children.

Any sample with $v'$ triples has at least $v'-O(B)$ good chambers. Indeed the nerve and Alexander duality argument of 177 gives at least $v'-I$ bounded chambers. On each original polygon boundary another plate has at most two contacts. Between contacts with the other sampled plates the local incident chambers continue unchanged, including around polygon corners. The edge of a single sampled plate can be bypassed. At a contact at most two plates occur, hence at most four sectors are needed, as seen by extending the plates to planes in a small ball. The total loss is $O(s+I)$. Each mark rules out at most one chamber.

Here are the details of the stopping argument. Fix old labels $R$ and a union $U$ of remaining open sample chambers. Let $V_i$ count triples in $\overline U$ with exactly $i$ defining labels in $R$. Sample the remaining labels independently at rate $q\le Q\le1/2$. For $0\le\ell\le3$ exclude a fixed set $J$ of $3-\ell$ new labels. Count good chambers in $U$ meeting the common supporting flat in their interior and cut by all the specified plates in full sections. Sum the expectations over $J$ and divide by $\binom3\ell q^\ell$ to obtain $H_\ell(q)$. Write $W(q)=\sum_{i=1}^3V_i q^{-i}$. Then
$$
 \begin{aligned}
 0\le H_\ell(q)&\le V_0+W(q),\\
 H_3(q)&\ge V_0-O(B/q^3),\\
 qH_\ell'(q)&\ge \tfrac12 H_\ell(q)-\ell H_{\ell-1}(q)-O(W(q))
                                      \quad (1\le\ell\le3).
 \end{aligned}
$$
Use a unique lowest vertex of each section for the first line. For the second apply the sample chamber bound and subtract the distinct lowest triples of good chambers outside $U$, none counted in $V_0$. In the old-wall derivative of [186, §3](186_covering_almost_all_true_vertices_by_stopping_chambers.md#conditional), the new restriction on marks is inherited by smaller closures. A previously uncounted parent contributes no negative term and a good parent can only be cut by a full plane. Old facets are charged to section vertices with old labels exactly as there. Thus the same third line holds, even without a penalty for boundary labels on insertion.

Choose $q$ log-uniformly on $[Qe^{-T},Q]$ for a large absolute $T$. Integrating down to dimension zero as in 186 gives an expected count of triples inside open good chambers at least $c V_0-C(W(Q)+B/Q^3)$, with $c>0$. Restoring the three excluded labels costs a factor at most eight. Remove all good chambers. For the new counts $V_i'$ the contraction of [186, (6)](186_covering_almost_all_true_vertices_by_stopping_chambers.md#contract) gives absolute $\theta>0$, $A>1$, $0<\lambda<1$, $A\lambda>1$ with
$$
 \mathbb E\left[\sum_{i=0}^3(\theta/Q)^i V_i'\mid R,U\right]
 \le\lambda\sum_{i=0}^3(\theta A/Q)^iV_i+CB/Q^3.
$$
This uses only the decrease of the zeroth term and a probability at most $Q^j$ for the addition of any specified $j$ labels.

If $v>8B$, start with the empty sample and use $Q_j=A^{j-1}(B/v)^{1/3}$ up to the last $J$ with $Q_J\le1/2$. The weights match between rounds. The errors are at most $C v A^{-3(j-1)}$, giving final expected potential $O(v\lambda^J)$. Each final weight is bounded below by a positive absolute constant. Every chamber of interest stays in the remaining open set, since its containing sample chamber is unbounded, meets a forbidden boundary in its closure, or contains a mark. Its closure triples thus persist. Now $J>\log_A((v/B)^{1/3}/2)$ proves (1), with $\eta=\min(1/2,-\log\lambda/(3\log A))$. For $v\le8B$ use the trivial bound.

Finally let $t(C)$ be the triple count on a chamber closure. Any triple has at most eight incident chambers. Designate the at most $8v/z$ chambers with $t(C)\ge z$ in (1). Counting incidences gives
$$
 \sum_{C:\ t(C)\ge z} t(C)
   =O\big(v^{1-\eta}(s+I)^\eta+v z^{-\eta}\big),\qquad z\ge1 .
$$
Only true triple vertices enter this estimate. $\square$
