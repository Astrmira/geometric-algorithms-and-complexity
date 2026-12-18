# 619　任意投影边数的空间格都能分出具有未归一化指数矩的竖列凸包

2026-12-18 · [English proof](#english) · [此前的次数损失](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#scope) · [带格与梯形格](616_compressing_parallel_chords_between_zero_thickness_sides.md#main) · [局部保留](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#main) · [纯标记估计](618_charging_new_projection_cuts_by_thinning_the_real_faces.md#main)

<a id="result"></a>

## 1　去掉按投影边数作除数的限制

给空间中一般位置的 $n$ 张三角形，$m$ 个相交三元组，$1\le r\le n$，$p=r/n$，$N=r^2+mp^3$。在四面体外框中用 612 的分布，取 $q=1/2$。从 611 的凸分割开始，不限各格投影的边数。取 616 的凸细分 $\mathcal Q$。记

* $K_Q$ 为 $Q$ 的全部投影角点上完整闭竖列的凸包；
* $w_Q$ 为与闭集 $K_Q$ 相遇的非真面标签数；
* $u_Q$ 为至少一条原边进入整只 $Q^\circ$ 的输入标签数。

**定理 1。** 有一个绝对常数 $c>0$ 使
$$
 \boxed{\displaystyle
   \mathbb E\sum_{Q\in\mathcal Q}
                     \exp\!\big(cp(w_Q+u_Q)\big)=O(N).}          \tag{1}
$$
每只 $Q$ 的投影至多四边，各 $K_Q$ 开内部不交，$\pi K_Q=\pi Q$。全部满维 $K_Q$ 可按原预算 $n/r$ 切成四面体，期望总数为
$$
                            O(r^2+m(r/n)^3).                    \tag{2}
$$

这里改变了取凸包的单元。在原来的大多边形上，仍按 [615](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#main) 的归一化估计理解。这次填的是子格的角列凸包，它们不必等于原大凸包的剖分。$Q$ 的真实上下沿同 $K_Q$ 之间仍可能留有正体积。

<a id="transfer"></a>

## 2　把纯标记数转成原标签数

给定 $A,B$，余下标签中每个独立以概率 $\theta=p/(2-p)$ 入 $G=S\setminus B$。将 $G$ 减半为 $G'$。给定 $A,B,G'$ 后，每个可补回的标签独立以概率
$$
                     \xi=\theta/(2-\theta)\ge p/4
$$
补回。条件中没有可用标签时以下论证仍成立。

对每只输出格指定一份由它的闭几何和不动资料决定的名单 $I(Q)$，只在非真面标签中取。记 $w=|I(Q)|$，$g=|I(Q)\cap G|$。假定
$$
              \mathbb E\sum_{Q\text{ 大}} e^{c_0 g}=O(N).
$$
则存在 $c_1>0$ 使
$$
              \mathbb E\sum_{Q\text{ 大}} e^{c_1p w}=O(N).      \tag{3}
$$

的确，由 [617 第 4、5 节](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#trap)，给定大样本，一只输出格以至少 $2^{-b}$ 的概率整只保留，$b$ 是绝对常数。在 $g\ge pw/8$ 时直接用假定。只看另一种情形。给定小样本的一只格，它的名单不再变化。补回后的纯标记数随机支配 $\operatorname{Bin}(w,p/4)$，因为已在 $G'$ 的标签必在 $G$ 中。因此即使忽略重现该格的要求，也有
$$
                     \Pr(g<pw/8)\le e^{-pw/32}
$$
的二项下尾界。对大样本中满足此不等式左侧事件的格，按它在小样本也出现的事件计权。两边条件化给出
$$
  2^{-b}\mathbb E\sum_{Q\text{ 大},\,g<pw/8} e^{c_1 p w}
      \le \mathbb E\sum_{Q\text{ 小}} e^{(c_1-1/32)p w}.
$$
小样本仍用同一组真面。给定 $A$，其余每个标签入 $B\cup G'$ 的概率为 $3p/4$，独立。611 的站上计数和 616 的压缩给出小样本格数期望 $O(N)$。取 $c_1\le\min(1/32,c_0/8)$ 得 (3)。这一步没有假设对给定格的出现事件再条件化以后标记仍独立。

<a id="core"></a>

## 3　用在整个角列凸包上

取 $I(Q)$ 为上述两份名单的并。所有真面和纯标记的边都已封住，故 $u_Q$ 所计标签中没有一张在 $G$。纯标记遇 $K_Q$ 的数目也有 [618 式 (1)](618_charging_new_projection_cuts_by_thinning_the_real_faces.md#main) 那样的估计，即使按闭接触计。

说明闭集的细节。$K_Q$ 的生成点只用有界个输入支撑确定。对其余标签取一般位置，如 618 第 3 节。若一张纯标记的三角形遇 $K_Q$，除去这些定义标签外，它在相对内部给出一次横穿并严格分隔生成点。即使 $K_Q$ 只有二维也一样。从异侧点略向 $Q^\circ$ 推得三角形进入 $Q^\circ$。由于其边不进 $Q^\circ$，它在那里给完整平面截面，取闭包后所有截点都在三角形上。故它必遇至少一个相邻列凸包，按 618 式 (2) 计费。一般位置只用到有限种有界支撑构型，可以同时要求。

由 (3) 和 $w_Q+u_Q\le2|I(Q)|$ 得 (1)。满维 $K_Q$ 顶点不超过八个，先作常数规模四面体剖分，再如 [615 第 3 节](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#convex)，按所遇原面的超平面切割逐只支付 $O(1+(p w_Q)^3)$，得到 (2)。$\square$

<a id="cap"></a>

## 4　剩余贡献只需计一种平面

取 $Q$ 中进入开格、既未计入 $u_Q$ 也未计入 $w_Q$ 的一张三角形。它给出完整截面，并在全部角列上一致严格偏高或一致严格偏低。以上方为例，令 $h$ 为其仿射高度，$l_Q,u^+_Q$ 为真实下、上界，$b_Q$ 为 $K_Q$ 的上界。则
$$
  h>b_Q\quad\text{在整个 }\pi Q,\qquad
  V_h=\{s\in(\pi Q)^\circ:h(s)<u^+_Q(s)\}
$$
是非空开凸集。确实，先用连通性和完整截面排除碰到 $K_Q$，再由 $u^+_Q$ 凹得凸性。此片在开格的全部投影恰为 $V_h$，其中 $h>l_Q$ 自动成立。下方对称。因而任何进一步分块都可把原边和触及角列凸包的标签先放在同一份短名单里。若要将 (1) 用在每只细块上，仍须核对重复使用这份名单的次数。

<a id="check"></a>

## 5　几何和删样核对

[有理数程序](../experiments/verify_compressed_spatial_cores.py)在方盒中分别重建启用墙和填满直接墙的分割。它从投影原子求整墙格，按实际缺墙处两岸连接条格，核对内墙两端收缩、邻接无圈、合并面积和各平行切口的端列。另用原子名单及横标区间识别同一只三维输出格，枚举给定可删标签集的所有子集，分别检查少放真面时的两份小表与少放纯标记时的整格保留。

本次 125 份分割有 14,186 只整墙格，18 串发生非平凡合并，最长为七格。共得到 27,238 只输出格。程序做了 13,523 次切口保留核对、46,223 次整格保留核对及 8,066 次对角线真实横穿的边界见证核对。外露内墙用了专门布置真三重交的例子。这里的方盒边界属于常驻支撑，程序只作有限核对，常数见证和指数尾分别依靠 617–619 的论证。

<a id="english"></a>

## English proof

For $n$ triangles in generic position with $m$ intersecting triples, set $1\le r\le n$, $p=r/n$ and $N=r^2+mp^3$. In the frame tetrahedron use the distribution of 612 with $q=1/2$. Start with 611, without a projected size restriction, and take the refinement $\mathcal Q$ of [616](616_compressing_parallel_chords_between_zero_thickness_sides.md#english). Let $K_Q$ be the hull of the full closed fibers at the projected vertices of $Q$. Write $w_Q$ for the number of nonreal labels meeting this closed hull and $u_Q$ for the number of labels with an original edge entering the whole open cell $Q^\circ$.

**Theorem.** For an absolute $c>0$,
$$
              \mathbb E\sum_Q e^{cp(w_Q+u_Q)}=O(N).
$$
Each projection has at most four sides. The hulls have disjoint interiors and $\pi K_Q=\pi Q$. All full-dimensional hulls can be cut into tetrahedra at the original threshold $n/r$ with expected total size $O(r^2+m(r/n)^3)$. The new hulls need not subdivide the earlier hull of a large polygon in [615](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#english). Positive volumes can still remain above and below them.

**From marks to the population.** Given $A,B$, the remaining labels independently belong to $G=S\setminus B$ with probability $\theta=p/(2-p)$. Thin $G$ by half to $G'$. Given $A,B,G'$, each remaining available label is independently restored with probability $\theta/(2-\theta)\ge p/4$.

For each output cell let $I(Q)$ be a list of nonreal labels determined by its closed geometry and the fixed data. Write $w=|I(Q)|$ and $g=|I(Q)\cap G|$. Suppose $\mathbb E\sum_{\rm large}\exp(c_0g)=O(N)$. Then $\mathbb E\sum_{\rm large}\exp(c_1pw)=O(N)$ for some $c_1>0$.

Indeed by [617](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#english), given the large sample any one output cell persists with probability at least $2^{-b}$ for an absolute $b$. When $g\ge pw/8$ use the hypothesis. For the rest, given one small cell its list is fixed. The restored pure-mark count dominates $\operatorname{Bin}(w,p/4)$ since labels in $G'$ are certain to be in $G$. Even ignoring the requirement of recurrence, the probability of $g<pw/8$ is at most $\exp(-pw/32)$ by the binomial lower tail. Counting common cells from both sides gives
$$
  2^{-b}\mathbb E\sum_{\rm large,\ g<pw/8} e^{c_1 pw}
           \le\mathbb E\sum_{\rm small} e^{(c_1-1/32)pw}.
$$
The real faces are fixed. Given $A$, each remaining label independently belongs to $B\cup G'$ with probability $3p/4$. The station count and compression in 611 and 616 still give expected size $O(N)$. Take $c_1\le\min(1/32,c_0/8)$. Independence after conditioning on the appearance of a given output cell was never used.

**Closed hulls.** Take $I(Q)$ to be the union of the two lists in the theorem. No real or pure marked edge enters $Q^\circ$. For pure marks hitting $K_Q$ use the panel estimate in [618](618_charging_new_projection_cuts_by_thinning_the_real_faces.md#english). Apart from the boundedly many labels defining the generators, a contact with the hull in generic position is a relative-interior crossing strictly separating generators, also when the hull is two-dimensional. Perturbing opposite points into $Q^\circ$ shows that the triangle enters this open cell. There its trace is a complete plane section because no edge enters. By closure all points of the section are real contacts. Hence the triangle hits the connected set of consecutive panels. The generic choices can be made simultaneously for all finite choices of the bounded support sets.

The transfer and $w_Q+u_Q\le2|I(Q)|$ give the theorem. Each full-dimensional hull has at most eight vertices. Triangulate at constant cost and apply the local hyperplane cutting of 615 at cost $O(1+(pw_Q)^3)$ to obtain the stated total.

**Residual planes.** Every triangle entering $Q^\circ$ outside both lists is a complete section strictly above or strictly below every corner fiber. In the upper case let $h$ denote its affine height, $b_Q$ the upper hull height and $u^+_Q$ the true ceiling. Then $h>b_Q$ throughout $\pi Q$, and the open section projects precisely to the nonempty convex set
$$
          \{s\in(\pi Q)^\circ:h(s)<u^+_Q(s)\}.
$$
Indeed the plane misses the connected hull, the true ceiling is concave and the floor constraint is automatic. The lower case is symmetric. Reusing the short list in a further subdivision will require a multiplicity bound.

**Checks.** The [rational verifier](../experiments/verify_compressed_spatial_cores.py) reconstructs both wall systems in a box, checks tips, acyclicity and projected areas, identifies output cells by their atoms and slabs and enumerates subfamilies for the two deletion tests. Its 125 subdivisions contain 14,186 full-wall cells, with 18 nonsingleton runs of length up to seven, and give 27,238 output cells. It makes 13,523 shot retention checks, 46,223 whole-cell retention checks and 8,066 checks of boundary witnesses for actual diagonal crossings. A constructed scene uses real triple intersections to expose internal walls. These are finite checks with fixed frame supports. The witness size and tail bounds use the proofs in 617–619.
