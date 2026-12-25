# 1504　树上矩形的密度界与平面单端熵界等价

2026-12-25 UTC · 手册第 2 问 · [树上匹配](1503_a_sharp_local_matching_bound_for_upward_paths_times_intervals.md#main) · [平面重复](1451_a_coordinate_entropy_bound_for_rectangle_selection.md#main) · [单端熵界](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#main) · [English proof](#english)

<a id="main"></a>
## 1　两条命题

两端各有一份有限概率表 $\mu,\nu$。点对权 $w_{pz}$ 在零和 $\mu_p\nu_z$ 之间，总权 $\alpha>0$。对应区域的最大覆盖权记为 $D$。对数为二进。考虑以下两条有绝对常数的全称命题。

* **平面。** 对角为 $p,z$ 的闭轴平行矩形满足
  $$
                        \alpha^2\le C D(1+H(\mu_x)).
  $$
  $H$ 是第一端横坐标的 Shannon 熵。允许不同的点有相同的横坐标。
* **树。** 第一端放在有限有根树的叶，第二端放在其祖先，逐对要求祖先关系，只对有正权的对提出要求。各标号另有一个实数。闭路径乘两实数间的闭区间满足
  $$
                         \alpha^2\le C' D\log(4/\alpha).
  $$

**定理 1。** 两条命题等价。目前无条件可以证明树命题的右端再乘 $1+\log^{(3)}(16/\alpha)$，其中上标括号表示迭代。树情形的 $\log(4/\alpha)$ 不能整体去掉。

若等价命题成立，[前缀、树分割与平面计算](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main)中可取 $g=1$，一般平面凸集弱网的上界即为 $O(R^{3/2}\log R\sqrt{\log\log R})$，$R=1/\varepsilon$。下文没有假设排列耦合，也没有证明这条条件性改进。

## 2　把树拆回平面

删去子树起点质量小于 $\alpha/2$ 的终点，损失至多 $\alpha/2$。其余结点按子树起点质量的二进数量级分组，每个连通分量是一条路径。对每条路径把其顶部下方的起点移到沿树向上首次进入该路径的结点。相同进入位置算作一批，质量记为 $u$，路径顶部质量记为 $M$。把边按其终点所在路径分配。区域只会缩小。

在每条路径上按 $u<\alpha/2$ 和其余分成两份。每一份起点质量 $a$，该路径终点质量 $b$，边权 $e$。舍去 $e\le \alpha ab/4$ 的份额，因为 $\sum ab\le1$。小批次的份额用[矩形密度界](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#main)，得 $e^2\lesssim Dab\log(16/\alpha)$。每个起点只可能在一条路径的小批次中，因为再往下出现的路径顶部质量至多为该批质量。于是小批次的 $a$ 合计至多一。

大批次在平面命题下有
$$
              e^2\lesssim Db\sum_{u\ge\alpha/2}u(1+\log(M/u)).
$$
按一个起点从上向下看，它至多在 $O(\log(4/\alpha))$ 条路径中出现。下一条路径的顶部在本批之内，所以各次 $\log(M/u)$ 之和至多 $\log(2/\alpha)$。以原始起点权积分，再对各份用柯西不等式，注意 $\sum b\le2$，即得树命题。若改用 [现有单端界](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#main)，因保留份额的归一化密度大于 $\alpha/4$，只增加定理中写明的因子。

## 3　每轮多分一位

反向先保留一个横坐标方向，必要时反射，令 $p_x\le z_x$，至少保留一半的总权。以下 $\alpha$ 表示保留后的总权。令 $H=H(\mu_x)$，固定 $\eta>0$，取
$$
                   M=\lceil 2^{k(H+1+2\eta)}\rceil .
$$
有 $M$ 质量的起点材料，按一条竖直线的顺序放好。每轮在每个仍活动的分支内从下向上切成单位组，余数退出后续轮，但仍保留在起点表中。每组按原表纵序分给起点 $p$ 质量 $\mu_p$，另放一份新终点表，质量为 $\nu_z$。纵序只需保留严格先后。当前分支用一条新路径，按从下向上的顺序排原表横坐标。终点放在自己的位置，起点材料将接在相应的起点横坐标处。各单位组共用这条路径，但纵向范围不交。

关键是**每组的每一份起点材料都平分成两份**。若一份材料由以往分块留下的多个碎片组成，必须在与所有旧分块的共同细分中将每个碎片分别平分。各轮只须保留原有纵序，最终可用互异的纵坐标实现。按起点横坐标和这一位把材料分到下一轮的分支。每一条下一轮路径只从其对应的横坐标处接入父路径，父路径内的各终点保留原位。退出及最后一轮的起点碎片各自在分支下接叶。对单位组内的原点对，将权 $w_{pz}$ 按起点最终碎片质量同比例分摊。每个原点对只在其单位组内使用，跨轮的终点是不同标号。

若一处在某轮路径上，本轮的覆盖权至多 $D$。上溯 $j$ 轮的祖先单位组，其每一份原起点材料至多有 $2^{-j}$ 能进入该处下方，因为每次指定的一位至多留下每一份的一半。覆盖这里的祖先边在原平面上还都覆盖该祖先分支接出时的横坐标及当前纵坐标对应的位置。每轮只有一个相关分支，其中至多一个单位组的纵向范围含有该纵坐标。因此总覆盖权至多 $2D$。这里不要求下一轮横坐标在旧组内独立。

分支字母的理想分布是 $\mu_x$ 与公平位的乘积，熵为 $H+1$。各前缀的实际质量至多为其理想概率乘 $M$。由独立字母的弱大数律，直到第 $k$ 轮前缀概率曾小于 $2^{-k(H+1+\eta)}$ 的理想总概率为 $o(1)$。未达到该条件的前缀各层至多 $2^{k(H+1+\eta)}$ 个，每个余数小于一。故全程损失 $o(M)$ 的活动质量，单位组数 $G=(1-o(1))kM$。

以起点总质量 $M$ 和终点总质量 $G$ 归一化。树表的密度是 $\alpha/M$，覆盖权至多 $2D/(MG)$。代入树命题，得到
$$
            \alpha^2\le 2C'D\frac{M}{G}\log(4M/\alpha).
$$
先令 $k$ 趋于无穷，再令 $\eta$ 趋于零即得平面命题。放回删去的方向只损失常数。仅用一轮、一个单位组并将起点接在叶上，就能实现定向平面矩形的例子，所以[位逆序的密度例子](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#main)给出树情形所需的对数因子。

<a id="english"></a>
# Tree rectangle density and one coordinate entropy are equivalent

**Abstract.** We compare two inequalities for weighted pairs. One concerns rectangles on a tree times a line, with the tree paths going from leaves towards the root. The other concerns planar rectangles and charges the entropy of a single coordinate at just one end. We prove equivalence by a decomposition into paths and a repetition in which every piece of source mass is split into equal halves in each round. The resulting unconditional estimate for the tree has a triply logarithmic loss.

## 1. Two assertions

Give the two lists of labels finite probability measures $\mu,\nu$. Pair weights satisfy $0\le w_{pz}\le\mu_p\nu_z$ and have total $\alpha>0$. Denote the largest weight covering a common point by $D$. All logarithms are binary. Consider two universal assertions with absolute constants.

* **Plane.** For closed axis-parallel rectangles with opposite corners $p,z$,
  $$
                        \alpha^2\le C D(1+H(\mu_x)).
  $$
  The Shannon entropy groups equal first coordinates of the source.
* **Tree.** Sources lie at leaves and targets at nodes of a finite rooted tree. Every positive pair has its target at an ancestor of its source. Each label also has a real coordinate. For regions given by the closed tree path times the closed interval of real coordinates,
  $$
                         \alpha^2\le C' D\log(4/\alpha).
  $$

**Theorem 1.** The two assertions are equivalent. The tree assertion holds unconditionally with an additional factor $1+\log^{(3)}(16/\alpha)$ on the right, with parentheses denoting iteration. The logarithmic factor in the tree assertion is necessary.

If the equivalent assertions hold, the [prefix, tree and planar calculation](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#english) works with $g=1$ and gives $O(R^{3/2}\log R\sqrt{\log\log R})$ for general planar convex sets, where $R=1/\varepsilon$. This improvement remains conditional.

## 2. Decomposing the tree

Remove targets with descendant source mass below $\alpha/2$, losing at most $\alpha/2$ in total pair weight. Group the remaining nodes by the floor of the binary logarithm of their descendant source mass. Each component is a path. On a path project every source below its top to the node at which it first enters the path on the way up. Sources with the same entry node form a batch of mass $u$. Denote the top mass by $M$. Assign pairs according to the path of their target. Projection only shrinks the regions.

On each path make two pieces according as $u<\alpha/2$ or $u\ge\alpha/2$. For one piece let $a$ be its source mass, $b$ the target mass of the path and $e$ its pair weight. Discard pieces with $e\le\alpha ab/4$. This costs at most $\alpha/4$ since $\sum ab\le1$. On the small batches the [planar density estimate](1474_an_elementary_density_bound_and_endpoint_moments_for_rectangle_selection.md#english) gives $e^2\lesssim Dab\log(16/\alpha)$ after normalizing. Each source occurs in small batches on at most one path, since the next path down has top mass at most the current batch mass. Thus the sum of the corresponding $a$ is at most one.

On large batches the plane assertion gives
$$
             e^2\lesssim Db\sum_{u\ge\alpha/2}u(1+\log(M/u)).
$$
For an individual source, at most $O(\log(4/\alpha))$ paths occur. Since the next top lies in the current batch, the sum of $\log(M/u)$ for large batches along its route is at most $\log(2/\alpha)$. Integrate with respect to the original source weights. Now Cauchy--Schwarz over the pieces, with $\sum b\le2$, gives the tree assertion. Substituting the [available entropy bound](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#english) instead gives the extra factor in the theorem, since every retained piece has normalized density greater than $\alpha/4$.

## 3. Splitting each source piece into two

Retain the horizontal orientation of larger weight and reflect if necessary so that $p_x\le z_x$. Write $\alpha$ for this retained weight, at least half the original one. Let $H=H(\mu_x)$, fix $\eta>0$ and put
$$
                    M=\lceil2^{k(H+1+2\eta)}\rceil .
$$
Start with mass $M$ of source material ordered along a vertical interval. In each of $k$ rounds and in each active branch, divide the material in its vertical order into groups of mass one, retiring the remainder from later rounds but keeping it on the source list. The material of a group can be a union of intervals. Give its parts to the original source labels $p$ with masses $\mu_p$ and insert a fresh target list with masses $\nu_z$ in that same vertical order. More precisely, order all labels by their real coordinate, breaking ties arbitrarily. Give each source its indicated length and use a position of zero length for each target. All subdivisions preserve this order. Distinct groups in a branch have disjoint vertical spans, using strict order refinement at endpoints.

Use a fresh path in each active branch with the original horizontal positions ordered from bottom to top. All its unit groups use this path. Place each target at its horizontal position. Divide **each source part of each group** into equal halves. Allocate them to the next branches by source abscissa and this extra bit. Each next path attaches to its parent path only at the corresponding source abscissa. Attach retired pieces and the final source pieces as leaves below their entry positions. All choices can be made by finite order refinement and realized by distinct vertical coordinates at the end. A source piece broken by earlier subdivisions retains its internal order. For each original pair in a group give every final fragment of that group's source part weight $w_{pz}$ times the fragment mass divided by $\mu_p$, omitting zero masses. Targets in different groups are distinct labels, so the product capacities hold before normalization.

At a point on a path the current round contributes at most $D$. Consider a round $j$ steps earlier. Of each original source part in that ancestor branch at most $2^{-j}$ of its mass can follow the specified branches. Indeed the first prescribed bit keeps half. At each later division split separately within every fragment inherited from older source parts, sending half of each fragment to each bit. The horizontal letter may discard additional mass. This convention does not change any group mass or order. Ancestor pairs covering the test point cover the attachment abscissa on the ancestor path at the same ordinate. In that branch at most one unit group has vertical span containing the ordinate, and all strict comparisons from the original group are preserved. Thus its contribution is at most $2^{-j}D$. Summing gives $2D$, also valid at the terminal leaves by projection to their attachment nodes. Independence of the new abscissa within an old part is unnecessary.

The ideal letter law is $\mu_x$ times a fair bit, of entropy $H+1$. The mass of each prefix is at most $M$ times its ideal probability by induction. Under independent ideal letters, the probability that some prefix through round $k$ has probability below $2^{-k(H+1+\eta)}$ is $o(1)$ by the weak law for the sum of the negative log probabilities. The full sum dominates every prefix sum. At first passage these prefixes are disjoint. The other prefixes number at most $2^{k(H+1+\eta)}$ in each round and each loses less than one. Thus total retirement costs $o(M)$ and the number of unit groups is $G=(1-o(1))kM$.

Normalize by source mass $M$ and target mass $G$. The density is $\alpha/M$ and the depth is at most $2D/(MG)$. The tree assertion yields
$$
            \alpha^2\le 2C'D\frac{M}{G}\log(4M/\alpha).
$$
Let $k$ tend to infinity and then $\eta$ to zero. Restoring the original orientation costs only a constant factor. In just one group on one path, attaching sources by leaf edges realizes oriented planar examples with no greater depth. Thus the [bit reversal example](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#english) requires the logarithmic factor in the tree assertion.
