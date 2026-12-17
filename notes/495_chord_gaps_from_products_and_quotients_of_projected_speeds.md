# 495　弦高的系数含有投影速度的商时，仍有多对数上界

2026-12-18 · [English proof](#english) · [指定次序](494_a_common_scale_or_a_prescribed_order_of_projected_gaps.md#main) · [共同弦](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#main)

<a id="main"></a>

## 1　允许负的次数

沿用 494 的标号、$b$ 份全表坐标及速度 $\alpha_j$。另给每个标号一个平面像点 $Z_u$。每份所求 $k$ 元标号集都有一份至少 $\theta k$ 项的子表 $T$ 满足 494 式 (1)。同参项像点相同。给定 $e\ne0$，以此为纵向，像点横坐标在本行沿参数严格单调。沿用 489 的有符号弦高 $E_{iup}$，其中 $t_i<t_u<t_p$。要求在 $T$ 上同号，且
$$
   C^{-1} B_u H (t_u-t_i)(t_p-t_u)\le |E_{iup}|
            \le C B_u H (t_u-t_i)(t_p-t_u),\qquad
      H=\prod_{l=1}^{r}\alpha_{j_l}^{\nu_l}.                      \tag{1}
$$
$B_u>0$ 在知道查询前给定。固定实数 $\nu_l$ 满足
$$
                0\le s_i=\sum_{l\le i}\nu_l\le2,\qquad s_r=2 .     \tag{2}
$$
可只保留用到的键，使 $b\le r$。允许常数套这样的参数、函数和方向选择。若有 $\theta k$ 项像点共线，可直接用线段网处理。

**定理 1。** 在这些假设下，全部查询有大小至多
$$
                             \boxed{O(R L^{2r+2})}                 \tag{3}
$$
的横截集，其中 $R=n/k,\ L=\log(2R)$，常数只依赖固定参数。特别地，三个速度的乘积除以第四个时，依次用 $+1,-1,+1,+1$，得 $O(RL^{10})$。这里只求统一的多对数界。当只有两项正的一次幂时 489 更好。

<a id="ordered"></a>

## 2　在相邻尺度差距没有上限时比较乘积

若 $k<C_* L^{r+3}$，取全表，已满足 (3)。用 494，$K$ 为足够大的常数。先处理其第三种结论。记 $M_0=2^{\sum_l|\nu_l|}$。在每个标号 $u$ 上，对每步从相应清单中任取一个 $w_{u,l}$。加入记录
$$
                    Z_u\pm B_u\prod_l w_{u,l}^{\nu_l} e ,
$$
总记录数 $O(n L^r)$。对所选子表 $G$，每步都有 $w_{u,l}\in[\alpha_{j_l}D_l,2\alpha_{j_l}D_l]$。因 $D_1\ge\cdots\ge D_r$，(2) 给出
$$
         D_r^2\ \le\ \prod_l D_l^{\nu_l}
            = D_r^2\prod_{i<r}(D_i/D_{i+1})^{s_i}
                   \ \le\ D_1^2 .                                 \tag{4}
$$
故相应记录的纵移绝对值介于 $B_u H D_r^2/M_0$ 与 $M_0 B_u H D_1^2$ 之间。取 $K^2>2CM_0$，这个数至少是 $G$ 端点弦的位移，至多是 $T$ 端点弦的位移，因为前一跨度至多 $D_r/K$，而到外端的两段距离各至少 $KD_1$。选对符号的记录均在固定四点的凸包内。以 $c k/L^{r+1}$ 为门槛作四点凸包强网，费用 $O(R L^{2r+2})$。同参的第二种结论用原始记录同样处理。

<a id="same"></a>

## 3　每个标号自己有一份共同尺度

在 494 第一种结论中，留下能同时读出的项，至少 $\theta k/2$ 个。对每个标号和每个键从清单中取一个值 $w_{u,j}$。列出所有
$$
                         V_u=\prod_l w_{u,j_l}^{\nu_l}/w_{u,1}^2 .
$$
每项有 $O(L^b)$ 种选择，正确的一份在常数倍内等于 $H/\alpha_1^2$，因为总次数为二，$D_u$ 消掉了。

沿 [489 §2–3](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#records) 的单键计算，用第一键的正负秩树。对每个节点，在单调增加的读法下取标号到左右极端键值的差的乘积，乘 $B_u V_u$ 及足够大的固定常数作为纵移，加上两种符号。对所有标号和选择共 $O(nL^{b+1})$ 份记录。具体地，正确 $V_u$ 在 $H/\alpha_1^2$ 的 $4M_0$ 倍内，可取纵移常数 $8M_0 C^3$，按参数把区间分成至少 $1000 M_0^2 C^6$ 份等长小段，秩树用 489 对应的深度。对正确的记录，最密小段内的完整节点给出的纵移至少盖住小组端点弦高，至多到达整段外弦，正如该篇的两个乘积估计。故以 $c'k/L$ 为门槛作四点凸包强网即可，代价 $O(RL^{b+3})$，满足 (3)。$\square$

若固定若干实数指数的和为二，也可先将各指数拆成有限多个同号的小份，再重排成 (2)。例如将每项拆成绝对值不超过一的份额，从零出发，当前和至多一时用正份，超过一时优先用负份。若负份耗尽，正份只会加到二。正份不能在还有负份时提前耗尽。这样可能加大 (3) 中的固定幂。

<a id="english"></a>

## English proof

Take the keys and speed comparison of [494](494_a_common_scale_or_a_prescribed_order_of_projected_gaps.md#english). Each $k$-subset has a subtable $T$ of size at least $\theta k$ with these comparisons. Equal parameters have identical images. As in 489 the abscissa transverse to a fixed nonzero $e$ is strictly monotone in the parameter. For a fixed word of keys and fixed real powers let
$$
 H=\prod_{l=1}^r\alpha_{j_l}^{\nu_l},\qquad
 s_i=\sum_{l\le i}\nu_l\in[0,2],\qquad s_r=2.
$$
Discard unused keys so $b\le r$. At every triple $t_i<t_u<t_p$ suppose the chord displacements have common sign and absolute values within a fixed factor $C$ of $B_u H(t_u-t_i)(t_p-t_u)$, with positive $B_u$ prescribed on the labels. Constantly many possible systems are allowed, and queries with $\theta k$ collinear images may be treated separately. The hulls have a transversal of size $O(RL^{2r+2})$, $R=n/k,\ L=\log(2R)$. A product of three speeds divided by a fourth uses powers $+1,-1,+1,+1$ and costs $O(RL^{10})$.

Take all labels for $k<C_* L^{r+3}$. Otherwise apply 494 with a sufficiently large constant $K$. Put $M_0=2^{\sum|\nu_l|}$. In the ordered outcome, for each label and choice of one listed $w_{u,l}$ per step record $Z_u\pm B_u\prod_l w_{u,l}^{\nu_l}e$, at total cost $O(nL^r)$ records. For the correct choices in the resulting subtable $G$,
$$
 D_r^2\le \prod_l D_l^{\nu_l}
     =D_r^2\prod_{i<r}(D_i/D_{i+1})^{s_i}\le D_1^2 .
$$
Thus the absolute shift is between $B_u H D_r^2/M_0$ and $M_0 B_u H D_1^2$. With $K^2>2CM_0$ it lies between the absolute displacements to the chords of $G$ and $T$, by the span and margins in 494. Choosing signs puts these records in the four-point hull of both pairs of extremes. A strong net at threshold $ck/L^{r+1}$ costs $O(RL^{2r+2})$. Constant-parameter groups are handled by including original records.

In the simultaneous outcome retain at least $\theta k/2$ qualifying entries. List the $O(L^b)$ numbers $V_u=\prod_l w_{u,j_l}^{\nu_l}/w_{u,1}^2$ with one choice per key. The correct value is within a factor $4M_0$ of $H/\alpha_1^2$ because the common $D_u$ cancels. Use the first key alone in the rank construction of [489](489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#english). Multiply the two distances to the key extremes in a node by $8M_0 C^3 B_u V_u$ for the displacement along either sign of $e$. Use at least $1000M_0^2 C^6$ equal parameter subintervals and the corresponding rank depth. As in 489 the shift for the correct choices dominates the inner chord displacement and stays below the outer one. There are $O(nL^{b+1})$ records and one four-point hull in the query contains at least $c'k/L$ records. The resulting $O(RL^{b+3})$ cost suffices.

Any fixed powers summing to two can first be split into pieces of absolute size at most one, keeping signs. Starting at zero use a positive piece when the sum is at most one, otherwise use a negative one when available. After the negative pieces run out the total can only increase to two. The positive pieces cannot run out first with a negative piece still unused. This gives the asserted partial-sum order at the expense of a possibly larger fixed exponent. $\square$
