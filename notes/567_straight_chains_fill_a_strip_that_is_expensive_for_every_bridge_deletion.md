# 567　每一种断桥都贵的长带，可以用直链线性填满

2026-12-18 · [English proof](#english) · [断桥函数](562_an_optimized_bridge_cut_bound_for_mixed_triples.md#main) · [弦条件](563_exposing_interior_vertices_on_straight_cuts_with_a_chord_above_the_floor.md#main) · [方向费用](566_the_cost_of_a_fixed_direction_choice_is_a_sum_over_stopped_runs.md#main)

<a id="main"></a>

## 1　比较的是两个局部量

对每个整数 $g\ge8$，有显式的单值平面投影、两张高度图和一条 $g$ 顶点的桥路径。两图规模 $O(g)$，上下界在投影外边界等高，内点没有下层峰，红蓝横穿有 $\Theta(g^2)$ 个。由图内原红格边构造 560 的桥，对所得路径用 562 的 $\Phi$，则
$$
 \min_F\Phi(F)=\Theta\big(g(1+\log^*(2+\log_2 g))\big).
$$
另一方面，整片可以用 $O(g)$ 只四面体填满。这个例子在**局部图册**上比较两种估价。没有声称它在总预算 $N=1+n^2+m$ 下实现了超线性，更没有给三维切割下界。

<a id="model"></a>

## 2　一族有理数直带

写 $\eta=1/(4(g+1))$。投影域和上界为
$$
 0\le y\le g+1,\qquad \eta y\le x\le g+1+\eta y,\qquad u(x,y)=f(x).
$$
在 $i=0,\ldots,g+1$ 取 $f(i)=i(g+1-i)$，相邻整数间线性内插，末段再向右延伸到 $g+1+1/4$。斜率依次为 $g,g-2,\ldots,-g$，真正折棱恰为 $x=1,\ldots,g$。

用水平线 $y=j$，$1\le j\le g$，在域内画出 $g$ 条红弦。在每个 $i=1,\ldots,g-1$ 加一条小竖段
$$
  x=i+1/2,\qquad j_i\le y\le j_i+1,\qquad
                     j_i=2+((i-1)\bmod(g-3)).
$$
这一段两端是 T 形接头，位于第 2 到第 $g-1$ 条水平线上。没有其他内部红顶点。每一格凸。底边和顶边在 $u$ 的折点处加边界分点。

沿外边界令 $b=u$。沿第 $j$ 条红弦用两端的高度内插，得到
$$
       b(x,j)=g\eta j\left(1-\frac{2(x-\eta j)}{g+1}\right).
$$
沿各小竖段也用两端内插。每格内取全部抬起边界顶点的上凸壳。因为格的每条直侧高度凹，对应上壳在边上给出原值，全部能够拼回。由 $u$ 的凹性有 $b\le u$。三角化各上壳，保留格边和分点，不加内部点。每个内部顶点在水平线上直通且高度仿射，没有峰。不同水平线上的斜率不同。现在所有内部点都在两端为外边界的水平红链上，直接用 563 的盘结论，得 $O(g)$ 填充。这里的比较不用把红弦和蓝折棱共同细分后逐小格填充。

<a id="path"></a>

## 3　断桥费用的下界

把全部 $g^2$ 个水平红弦与折棱的交点选为横穿。每条折棱只取横跨 $y=1$ 至 $y=g$ 且两端稍长的标记段。在相邻两条标记段之间，除被竖段打断的两条水平连线以外，所有水平连线都完整。因而 560 取到一座从 $y=1$ 至 $y=g$ 的桥，两条极端连线作外缘，恰有 $g-4$ 条内部受保护连线。各标记段的带宽取小于 $1/4$。每座桥含两个内部红顶点，盘内没有。所用原红图不含格内对角线。

于是 $G$ 是一条路径。任取 $F$，余下长度为 $v$ 个标记段的分支上
$$
          g_U=v,\quad x_U=gv,\quad d_U=2(v-1),\quad\kappa_U=v.
$$
最后一式沿 $y=3/2$ 看即可。它只穿过一只原红格，各保留桥及两端窄带都包含这一行的相应部分。故
$$
       \lambda_U\ge\log_2(4+v/3),\qquad
       \Phi(F)=(g-4)|F|+\sum_U\min\{v\omega_U,2(v-1)\lambda_U\}.
$$
若 $|F|\ge\sqrt g$，第一项已经足够。否则分支数至多 $1+\sqrt g$，取 $v\ge\sqrt g/4$ 的分支，合计至少有 $g/2$ 个顶点。充分大的 $g$ 下，这些分支的每一项都至少为
$$
                 c v(1+\log^*(2+\log_2 g)),
$$
其中 $c>0$ 为绝对常数。这里 $\lambda_U=\Omega(\log_2 g)$，相差固定倍数只会把迭代对数改变常数。取 $F=\varnothing$ 得反向上界。有限的较小 $g$ 调整常数即可。$\square$

<a id="verify"></a>

## 4　有限核验

[复算程序](../experiments/verify_straight_chain_fillings.py)用整数或有理数检验以下项目。

* 559 的 145,815 种分离弧参数及 960 种不分离弧参数。
* 562 的图权版本在路径上用整数向上取整的对数计费。按最后一段起点递推，在 240 条路径上与 24,552 个删桥子集直接比较。
* 564 在非均匀坐标网格上固定每个内点的一个方向，实际解线性方程，比较 1,536 次加入指定点前后的高度。这一步检验单端更新，未用来代替两端次序的证明。
* 566 的 285 张方向图。独立遍历 723,120 个原图边子集，按 1,710 组图与费用的组合比较最优值和两个界。
* 本文的 10 个尺寸，直接核对 29,332 处弦与折棱的高度、752 个 T 形接点以及路径递推的费用。无界因子由第 3 节的一般证明给出。

<a id="english"></a>

## English proof

For each integer $g\ge8$ we give two linear-size surfaces on a single projected disk with equal boundary heights, no lower tilted peaks and $\Theta(g^2)$ ordinary crossings. The bridge graph from the original red cells is a path with
$$
       \min_F\Phi(F)=\Theta(g(1+\log^*(2+\log_2 g))).
$$
The entire region admits an $O(g)$ filling. This compares local estimates. It gives no lower bound relative to the spatial input budget $1+n^2+m$.

Put $\eta=1/(4(g+1))$ and take
$$
        0\le y\le g+1,\qquad \eta y\le x\le g+1+\eta y.
$$
Set $u(x,y)=f(x)$ by linear interpolation of $f(i)=i(g+1-i)$ for $i=0,\ldots,g+1$, extending the last piece to $g+1+1/4$. The slopes are $g,g-2,\ldots,-g$, with genuine folds at $x=1,\ldots,g$. Use horizontal red chords at $y=j$, $1\le j\le g$. In each gap $i=1,\ldots,g-1$ put a short red segment
$$
             x=i+1/2,\quad j_i\le y\le j_i+1,\qquad
                      j_i=2+((i-1)\bmod(g-3)).
$$
Both ends are T junctions between the second and penultimate rows inclusive. There are no other interior red vertices. All cells are convex. Subdivide the top and bottom boundary at the fold endpoints.

Set $b=u$ on the outside. On a horizontal red chord interpolate the endpoint values to get
$$
               b(x,j)=g\eta j\left(1-\frac{2(x-\eta j)}{g+1}\right).
$$
On each short vertical segment also interpolate its endpoints. In each cell take the upper hull of all lifted boundary vertices. The side values are concave on each straight side, so the hulls preserve them and agree. Concavity of $u$ gives $b\le u$. Triangulate retaining all given subdivisions with no new interior vertices. Every interior vertex is on an affine horizontal chord and cannot be a tilted peak. The horizontal slopes are distinct. The disk case of 563 gives linear cost.

Select all $g^2$ crossings of the horizontal chords with the genuine folds. Use one mark per fold extending slightly beyond $1\le y\le g$. Across adjacent marks only two horizontal links are interrupted. Thus 560 uses a bridge extending from $y=1$ to $y=g$, with $g-4$ protected interior links and two extreme links as its sides. Use collars narrower than $1/4$. There are two interior red vertices per bridge and none in the vertex disks. As in 562 use the original red cells without auxiliary diagonals.

After any bridge deletion, a component with $v$ marks has
$$
               g_U=v,\qquad x_U=gv,\qquad d_U=2(v-1),\qquad\kappa_U=v.
$$
Indeed $y=3/2$ stays in one red cell and crosses all its marks through the retained bridges and collars. Hence
$$
 \lambda_U\ge\log_2(4+v/3),\qquad
 \Phi(F)=(g-4)|F|+\sum_U\min\{v\omega_U,2(v-1)\lambda_U\}.
$$
If $|F|\ge\sqrt g$ the first term suffices. Otherwise at most $1+\sqrt g$ components remain, with at least $g/2$ vertices on components of size $v\ge\sqrt g/4$. For sufficiently large $g$ each such term is at least $cv(1+\log^*(2+\log_2 g))$ for an absolute $c>0$, since $\lambda_U=\Omega(\log g)$ and a constant factor changes the iterated logarithm by at most a constant. Use no deletions for the reverse inequality and adjust constants for smaller sizes. $\square$

[Integer and rational checks](../experiments/verify_straight_chain_fillings.py) cover 146,775 parameter cases of 559, compare a last-interval recurrence with 24,552 deletion choices on 240 weighted paths using rounded-up logarithms, solve 1,536 one-end prescription updates on a nonuniform grid, and enumerate 723,120 edge subsets on 285 diagrams to test 566 under six prices. Ten sizes of this strip give 29,332 chord comparisons and 752 T junctions. The divergence is established by the proof above.
