# 625　即使预先指定换面的次序，未抽截点数也可随次序线性增长

2026-12-18 · [English proof](#english) · [固定横标](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#target) · [自选横标](606_the_sharp_cost_of_one_adaptive_column_per_crossed_channel.md#main) · [整排](624_transverse_sections_left_after_raising_the_outer_chords.md#main)

<a id="main"></a>

## 1　排序不能代替固定位置

在一条固定闭区间上给有限张仿射高度，允许常驻高度，其余标签独立以概率 $q$ 入选。用 $U$ 记所选及常驻高度的逐点最小值。每条线在全区间都存在，取一般位置。沿横标递增列 $U$ 的内部折点 $x_1,\ldots,x_s$。用
$$
       D(x)=\#\{h\text{ 未选}:h(x)<U(x)\},\qquad
       D_i=D(x_i)\ (i\le s),\qquad D_i=0\ (i>s).
$$
可加一个低于一切的底面，将 $D$ 看成开竖列中的未选截点数。允许无任何真面时令所有 $D_i=0$。

**定理 1。** 对每个固定 $a\ge1$，
$$
       \mathbb E\max_{1\le i\le t}(1+qD_i)^a=O_a((1+t)^a).
                                                                    \tag{1}
$$
反过来有绝对 $c>0$，对每个充分大的整数 $t$ 和 $0<q\le1/2$，可取一份输入使
$$
               \Pr\!\left\{\min_{t\le i\le2t}qD_i\ge ct\right\}
                        \ge c .                                  \tag{2}
$$
下界可不用常驻高度。特别是第 $t$ 个位置单独也不能把右侧幂的底数改成 $O(\log(2+t))$。构造规模随 $t$ 指数增长。它只限制一种局部估计，不给手册切割数的下界。

<a id="scan"></a>

## 2　上界

先在左端按高度递增查到首个成功。已读的所有结果保留。沿当前上界直线向右，将其后会从上方穿到它下方的高度按相遇横标排列。只读到第一张在场的高度，就得到下一折点及新上界；没有就到右端。已知的线不再试验。旧折点上方的线若后来低于上界，必曾在某个上界小段中从上方进入，故在到达所问折点以前已查过。所问的 $D_i$ 只用已查的未选项。

每一步新失败项数条件尾至多 $(1-q)^k$，一共有至多 $t+1$ 步，包含初次查找。将各步失败项数乘 $q$ 后的任意固定阶矩有统一上界。用凸性或 $L^a$ 三角不等式即得 (1)。

<a id="tree"></a>

## 3　每个节点用一条割线

先用常驻折面。取十叉有序树，每条根叶路径有 $d=\lfloor t/80\rfloor$ 个节点。给每片叶依从左到右的次序分配 $2t$ 个不同的内部横标。在每个节点 $v$ 取一条闭区间 $I_v$，恰含其后代叶的全部指定横标。父区间严格包含子区间，兄弟区间两两分离。所有端点在指定横标以外。另在根的左、右各加两处常驻折点，均在所有节点区间外。令 $F$ 为以这些点为全部折点的严格变坡凹折线，常驻其所有仿射支撑。

对每个节点作 $F$ 在 $I_v$ 两端的割线，延长成整条直线 $h_v$。其在区间开部严格低于 $F$，在区间外严格高于 $F$。后代割线在自己的区间上严格高于祖先割线，这由两个端点的严格比较得到。在该节点用
$$
                 k=\left\lfloor\frac{\log 2}{-\log(1-q)}
                                         \right\rfloor
$$
个独立副本。称节点开放，若全部未选。开放概率 $\rho=(1-q)^k$ 满足
$$
                   1/2\le\rho\le 1/\sqrt{2},\qquad
                           q k\ge(\log 2)/4 .
$$
这用到取整前的数至少一，取整后不低于其一半，以及 $-\log(1-q)\le 2q$。

暂按副本完全重合读高度。抽样后，$U$ 由 $F$ 在无闭祖先的闭节点区间上各换成一条割线得到，这里的闭指不开放。换掉一整棵子树只在它的两个区间端点产生折点，不论里面有多少片叶、多少个已选节点。

<a id="prob"></a>

## 4　第一条全开放路径以前有多少折点

写 $s_l$ 为从一棵 $l$ 层树中找到全开放根叶路径的概率，$f_l=1-s_l$。则 $s_1=\rho$，
$$
           s_l=\rho(1-f_{l-1}^{10}),\qquad s_l\ge 2/5 .
$$
末式由归纳，故 $f_l\le3/5$。条件于找不到这样的路径，记无闭祖先的闭节点数的期望为 $A_l$。有 $A_1=1$，
$$
 f_l A_l=1-\rho+\rho f_{l-1}^{10}\,10 A_{l-1}.
$$
用 $f_l\ge 1-\rho$、$\rho/(1-\rho)<3$ 得
$A_l\le1+30(3/5)^{10} A_{l-1}\le2$。

条件于找到路径，取最左一条。逐层经过它以前的兄弟子树均失败。给定路径索引，各失败子树只有自身失败这个条件。故在目标叶以前，无闭祖先的闭节点个数 $B$ 满足条件均值至多 $9\cdot2d=18d$。以至少一半的条件概率 $B\le36d$。此时在目标叶的第一处指定折点以前恰有 $2+2B$ 个折点，对充分大的 $t$ 小于 $t$。目标叶内 $2t$ 个连续折点全部保留。因此第 $t$ 至第 $2t$ 个折点都在目标叶，在每一处从根到本叶共 $d$ 个节点的 $dk$ 条路径割线副本严格在下。成功概率至少 $1/5$。这证明 (2)。

<a id="generic"></a>

## 5　一般位置和全抽样

每一族重复割线用彼此严格有序、在全区间不交的极近直线替换。对任一非空选择只会有一张最低者起作用。收缩和保留位置的顺序及祖先割线的严格不等式对有限多个状态同时稳定。常驻支撑若也要抽样，将每张换成足够多的极近有序副本，使每组都有选择的概率至少 $9/10$，与节点独立。再同时取一般位置。变坡点处是两张在场直线的横穿，未遮挡的各横穿及其顺序在充分小的扰动中保留。

将高度作成与第二个水平坐标无关的仿射函数，铺在一只矩形上。可再作充分小的有理扰动，全部严格比较在矩形两条侧边同时成立，折线从一侧直达另一侧。对成功叶，路径割线低于所列的整条真实横线。它们高于两端常驻边缘的高度，不与这些端部接触。因此这种现象也能发生在单排中。这一嵌入只要求固定矩形上的局部构型。

<a id="english"></a>

## English proof

Take a finite family of affine heights on a fixed interval, some possibly permanent, the others sampled independently with probability $q$. Let $U$ be the lower envelope of the present heights. In increasing order of the interior folds $x_i$ set $D_i$ equal to the number of absent labels strictly below $U(x_i)$, using zero for a missing rank. A fixed lower height can be taken below all lines.

**Theorem.** For each fixed $a\ge1$,
$$
                  \mathbb E\max_{1\le i\le t}(1+qD_i)^a
                                =O_a((1+t)^a).
$$
For an absolute $c>0$, all sufficiently large integers $t$ and every $0<q\le1/2$ some family has
$$
                   \Pr\{\min_{t\le i\le 2t}qD_i\ge ct\}\ge c .
$$
This works without permanent heights. The size is exponential in the rank parameter. The result concerns a local estimate, with no lower bound asserted for the cutting size.

**Proof of the upper bound.** Scan at the left endpoint by increasing height to the first present label. On the current supporting line inspect future crossings from above to below in their order until a present label is found, and continue from that fold. Keep all answers already read. A line strictly below the roof at a queried fold was below at the start or entered from above along an earlier piece. It has already been inspected. At each of at most $t+1$ steps, the conditional tail of the number of fresh failures is bounded by $(1-q)^k$ at $k$. Its $q$-scaled moments are bounded. Apply the $L^a$ triangle inequality.

**Construction.** Take an ordered ten-ary tree with $d=\lfloor t/80\rfloor$ nodes on each root-to-leaf path. Give each leaf $2t$ consecutive bend positions in the leaf order. Assign each node $v$ a closed interval $I_v$ strictly containing precisely the bend positions of its descendant leaves. Siblings are separated and children strictly inside parents. Add two bends on each side outside the root interval. Use a permanent concave polygonal graph $F$ with strict slope drops at exactly these bends, by including all its supporting lines.

The secant through the ends of $I_v$ is strictly below $F$ inside and strictly above outside the closed interval. A descendant secant lies strictly above an ancestor secant throughout the descendant interval by comparison at the two ends. Give each node
$$
                 k=\left\lfloor \log 2/(-\log(1-q))\right\rfloor
$$
independent copies of its line. Call a node open if all are absent. The probability $\rho=(1-q)^k$ lies in $[1/2,1/\sqrt2]$ and $qk\ge(\log 2)/4$ by the floor bound and $-\log(1-q)\le2q$. With coincident copies, precisely the closed nodes without closed ancestors replace their entire intervals by one secant each, producing just two bends per replacement.

Write $s_l$ for the probability of an open root-to-leaf path in $l$ levels, $f_l=1-s_l$. We have $s_1=\rho$ and $s_l=\rho(1-f_{l-1}^{10})\ge2/5$ by induction. Conditional on failure let $A_l$ be the expected number of closed nodes with no closed ancestor. Then $A_1=1$ and
$$
            f_l A_l=1-\rho+\rho f_{l-1}^{10}\,10 A_{l-1}.
$$
Since $f_l\ge 1-\rho$ and $\rho/(1-\rho)<3$, induction gives $A_l\le1+30(3/5)^{10} A_{l-1}\le2$.

On success take the leftmost open path. Conditional on its indices, earlier sibling subtrees each have their failure law. Thus the number $B$ of replacements before its leaf has conditional expectation at most $18d$. With conditional probability at least a half, $B\le36d$. There are now $2+2B<t$ folds before the chosen leaf for all large $t$. All its $2t$ bends survive. At ranks $t$ through $2t$ the $dk$ absent copies along this path are strictly below the envelope. The event has probability at least $1/5$.

Replace repeated lines by sufficiently close strictly ordered copies with no mutual crossing on the interval. Only the lowest present copy of each group matters. Orders and strict inequalities persist simultaneously for finitely many cases. If all lines must be sampled, replace every permanent support by enough independent ordered copies that all such groups are represented with probability at least $9/10$, independently of the nodes. Perturb to generic position. The visible folds are transverse and their order persists. $\square$

Extending the heights constantly in a second horizontal coordinate, then perturbing slightly on a fixed rectangle, gives straight folds crossing from side to side. The missed secants lie below the entire indicated crossbars and above the end buffers. This realizes the local obstruction within a single chain.
