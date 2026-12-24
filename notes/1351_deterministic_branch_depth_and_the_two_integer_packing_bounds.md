# 1351　确定性分支深度和两种整数装填界

2026-12-24 UTC · 手册第 2 问 · [条件损失](1349_a_single_reweighting_controls_conditional_scale_losses_in_both_coordinates.md#main) · [随机平移](1350_the_shared_mass_in_a_shifted_tree_gives_the_sharp_exponent_for_horizontal_exclusion.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一步都不丢的分支

沿用 1350 的 $M\ge2$ 条标号直线、端点 $z_i=a_i,\ w_i=(y-b_i)/x$、长度 $d_i=w_i-z_i=h_i/x\ge0$ 和档号 $[s]=\lfloor\log_2s\rfloor$。$x>0$。以下对数未标底时为自然对数。

**定理。** 给 $u\ge1$ 和整数 $2\le m\le M$，记
$$
       r=\left\lfloor\frac{\log(2M)}u\right\rfloor,\qquad
       t=\lceil\log_2(256m)\rceil.
$$
每个标号可取横坐标、正高度和正长度三张档号表，满足
$$
   |X_i|\le C e^u(t+1)^6\log^4(2M),\qquad
   |H_i|+|D_i|\le C e^u(t+1)^4\log^2(2M).                         \tag{1}
$$
在任意 $x,y$ 处，考虑至多 $m$ 个标号组成的族。

1. 若各自避开横表，且 $|a_i-a_l|>128\max(d_i,d_l)$ 对每一对成立，族大小至多 $2^r$。这包括在同点相交的不同斜率。
2. 若各自避开全部三表，正长闭区间 $[z_i,w_i]$ 两两不交，族大小至多 $2^{r+1}-1$。

取 $m=M$ 可直接使用。只求阻止 $s+1$ 个区间时取 $m=s+1$ 即够。与 1350 相比，表长可以较大，换来精确的整数分支数。

<a id="lists"></a>

## 2　父矩形中的损失

用 1349 的共同权重及式 (1) 的 $A_i^{(t)},B_i^{(t)}$，略上标。写 $\eta=e^{-u}/16$。取
$$
 \begin{split}
  X_i&=\{k:\exists j,\ A_i(j)B_i(j+k)>\eta\},\\
  D_i&=\{\ell:\exists j,\ |j-\ell|\le t+2,\ A_i(j)>\eta\},\\
  H_i&=\{\ell:\exists j,\ |j-\ell|\le t+2,\ B_i(j)>\eta\}.
 \end{split}                                                       \tag{2}
$$
横表用二重和的乘积，另两表用单和，1349 式 (2) 给出 (1)。

对族的任一非空子族，取其全部 $z$、全部 $w$ 的两个最小闭包围区间，分别将两端外扩 $F/(64m)$，其中 $F$ 是子族从最左端点到最右端点的总跨度。用所得两区间的积作矩形，质量为**全部 $M$ 个标号**中端点对落入矩形者的总权重。子族缩小时矩形嵌套。只在至少两个成员时分支，此时 $F>0$。令 $j=[F], k=[x]$。

条件化在父矩形内，对其中所选的 $i$，第一坐标在 $z_i$ 的半径 $2^{j-t-3}$ 闭球之外的条件概率至多 $A_i(j)$，第二坐标在 $w_i$ 的半径 $2^{j+k-t-3}/x$ 闭球之外的条件概率至多 $B_i(j+k)$。事实上两个小球半径均至多 $F/(2048m)$，各自含于父投影。两个外半径 $2^{j+3},2^{j+k+3}/x$ 均大于 $2F$，足以覆盖父投影。用另一投影作条件区间即可，$w$ 与截距之间的反向仿射变换不影响区间性。

<a id="tree"></a>

## 3　空隙分支与取出中间一项

**空隙。** 若相邻区间间有宽至少 $F/(2m)$ 的空隙，按其中点分左右两个孩子。孩子矩形的两个投影都在各自一侧，孩子成员的两个小球亦然。记父矩形内两个坐标落在第 $b$ 侧的条件概率为 $p_b,q_b$，中点归一侧。任取对侧一个成员，由 (2) 有 $p_b q_b\le\eta$。两侧都有此界，于是
$$
         p_b+q_b=1+p_b q_b-p_{1-b}q_{1-b}\ge1-\eta,\qquad
         \min(p_b,q_b)\le 2\eta/(1-\eta)\le e^{-u}.
$$
故每个孩子矩形的质量至多为父质量的 $e^{-u}$ 倍。第 1 项总能这样分，因为相邻左端点之差大于两长度最大值的 128 倍，长度总和至多 $2F/128$。

**取出一项。** 第 2 项若无上述空隙，必有某个 $i$ 的长度 $d_i\ge F/(2m)$，否则各长度与各空隙之和小于 $F$。此时 $|j-[d_i]|\le t+1$ 且 $|j+k-[h_i]|\le t+2$，故两个损失分别至多 $\eta$。在本节点记下 $i$，以它左、右的非空子族各作孩子。左孩子全部 $w$ 至多 $z_i$（扩边前），故扩边后第二投影仍避开 $w_i$ 的小球。右孩子同理避开 $z_i$ 的小球。每个孩子质量至多为父质量的 $\eta$ 倍，允许只有一个孩子。

每个非空矩形的质量至少 $1/(2M)$。故树的深度至多 $r$。第 1 项只在叶子记成员，第 2 项每个节点至多记一个成员，分别给出两界。$\square$

<a id="english"></a>

## English proof

For $M$ labeled functions $g_i(x)=a_i x+b_i$ and $x>0$, put $z_i=a_i$, $w_i=(y-b_i)/x$, $d_i=w_i-z_i\ge0$, $h_i=xd_i$ and $[v]=\lfloor\log_2v\rfloor$ for positive $v$. Take $2\le m\le M$, $u\ge1$, $r=\lfloor\log(2M)/u\rfloor$ and $t=\lceil\log_2(256m)\rceil$. For subfamilies of size at most $m$ the lists (2) have sizes (1) by 1349. Avoiding the horizontal lists, a family with $|a_i-a_l|>128\max(d_i,d_l)$ has size at most $2^r$. Avoiding all three lists, a family of disjoint positive-length closed intervals $[z_i,w_i]$ has size at most $2^{r+1}-1$.

Use the common weights of 1349. For a subfamily of total span $F$, form the product of its two coordinate hulls padded by $F/(64m)$ on each side. These rectangles are nested under inclusion of subfamilies. Their mass counts all input labels whose pair lies in the rectangle. At a nonsingleton node take $j=[F]$, $k=[x]$. Conditional on this rectangle, for any member $i$ the probabilities of being outside the two respective balls of radii $2^{j-t-3}$ and $2^{j+k-t-3}/x$ centered at its endpoints are bounded by $A_i(j)$ and $B_i(j+k)$. Indeed each inner ball fits inside its projection and the corresponding outer ball covers the projection. The opposite projection supplies the conditioning interval.

At a gap of width at least $F/(2m)$ split at the midpoint. Both projections of each child rectangle and both small balls of each of its members stay on its side. If $p_b,q_b$ are the marginal probabilities of side $b$, a member on the other side gives $p_bq_b\le\eta=e^{-u}/16$. Thus $p_b+q_b\ge1-\eta$ on each side, giving joint child mass at most $e^{-u}$ times the parent mass. Such a gap always exists under separation since the sum of the lengths is at most $2F/128$.

Otherwise in the disjoint case some member has length $d_i\ge F/(2m)$. The two height lists then bound both losses separately by $\eta$. Record $i$ at this node and recurse on the nonempty sides. The left child rectangle misses the small ball about $w_i$ in its second coordinate, and the right one misses that about $z_i$ in its first. Both child ratios are at most $\eta$. All nonempty rectangles have mass at least $1/(2M)$, so depth is at most $r$. Count only leaves for the first result and all vertices for the second. $\square$
