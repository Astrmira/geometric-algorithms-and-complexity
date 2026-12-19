# 711　两棵树可以在同一真折线处裁开，分界高度各自下降

2026-12-19 · [English proof](#english) · [四角比较](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [归还原列](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#main) · [原两树](693_only_one_turning_charge_per_stopping_block.md#main) · [实际端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main)

<a id="main"></a>

## 1　把作图的区间与真正取体的区间分开

取 673 路径的一段。相同两端的相邻原列已合成块，行区间 $I_i=[a_i,b_i)$。设各块有一道共同的严格内部折线 $f$。本篇的几何结论也可用在 673 的每个组里。

对连续块段 $X$ 和它能通过的整段行 $[s,t)$，记 $V_X(s,t)$ 为用**全宽、全高**四个真角点作出的上壳。$Y_X(s,t)=[V_X(s,t),U]$。把通过 $f$ 的竖直平面作为分界。上树只取投影在 $f$ 以上各行的部分，下树只取以下部分。以上、以下指行序，均与空间高度坐标无关。

**定理 1。** 存在下述分割。两棵树中每次把新行降下去的目标图都能用所在块段的两个真实端点作见证。进入下一次添行以前，可以换掉与增长方向相反的那个端点。全程无须以 $f$ 本身为负号端作证。

<a id="order"></a>

## 2　上树

根用整段。节点 $X$ 令
$$
 s_X=\max_{j\in X}a_j,\qquad t_X=\min_{j\in X} b_j.
$$
从满足 $b_i=t_X$ 的块中按左右次序取一个中位块 $i$。把它取走，左右非空余段递归。进入位置 $d$ 在根为 $f$，在子节点为父节点的 $t$。$s_X$ 沿下降路径不增，$t_X$ 不减。记 $\ell_X=t_X-d$。以下每一步都只保留 $f$ 以上的行。

1. 非根收到 $V_X(s_{\rm parent},d)$。把它降到 $V_X(s_X,d)$。允许 $s_X=s_{\rm parent}$。
2. 将新行 $[d,t_X)$ 分成连续批，各批右端依次递增到 $t_X$。对一批 $[v,w)$，在 $[f,v)$ 取 $V_X(s_X,v)$，在 $[v,w)$ 取 $U$，拼为 $H$。一次降到 $V_X(s_X,w)$。根第一批没有旧图。若 $\ell_X=0$，没有这一步。
3. 在 $V_X(s_X,t_X)$ 上按中位块两侧作至多两次红拆，子段得到第 1 步所写的图。止块上再由 $V_{\{i\}}(s_X,t_X)$ 降到 $V_{\{i\}}(a_i,b_i)$。

下树对调两端，另取自己的中位块和各次分批。两树完成后，整块全高正好得到同一张 $V_{\{i\}}(a_i,b_i)$，由 635 还原原列。

**证明。** 只在第 1 步的比较中，把旧图的定义区间向下补到 $s_X$，在补出的部分取真高度。拼成的函数凹，在新区间四角取真高度，故不低于新图。第 2 步在 $[s_X,w)$ 用同样的拼合比较，根第一批直接用 $U$。第 3 步先用 629 的红拆比较，再用第 1 步的端点比较。每一次实际降面取全图比较在所需投影半边的限制。所有被用到的全图都在对应整列闭层内。

在每一次降面中，按新图的至多两张仿射片分开，再用 $f$ 的竖直半空间裁剪。每部分是凸父体。第 1、3 步每节点只产生常数只常面数父体。第 2 步每批产生至多两只满维父体，总面数 $O(1+w-v)$。非根只在 $[f,d)$ 继承已降的图，$d$ 外还是真屋面。按竖线逐步取尽所有区间。两棵树从未在同一开投影上取体，在分界上中途保留的高度可不同，有限闭覆盖由稠密性给出。两边最后的图按同一四角定义，无须沿 $f$ 再作一次高冲突归并。$\square$

<a id="count"></a>

## 3　行数与见证

若在整条有公共折线的路径上做，每条实际极大行只作为新行加入一次。以上树为例，任一 $y\in[d,t_X)$ 通过整个 $X$，紧邻 $X$ 的每个已取走块都在不高于 $d$ 处结束。故这就是该行的整个极大段。反之，依树的递归，首次遇到 $t_X>y$ 时该行一次加入。允许同高节点，只有第一个覆盖相应行的节点添加。因而总行数和节点数都是 $O(P)$，$P$ 为边界小边数。若只处理一组，换成截到组内的行段计。

以下仍在整条路径上看。$s_X$ 用本节点中达到最大下端的一块作证，不要求与中位块相同。$t_X$ 用中位块作证。正长度新批的 $w$ 在第 $w-1$ 行外侧正对一只已删单格，可用那一侧作证。非根的进入线 $d$ 有一侧紧邻它的父中位块，父块在此终止。即使 $s_X$ 比父块下端更远，也能按 641 第 3 节用该墙对岸的**原排**覆盖全段。故 $V_X(s_X,d)$ 也有两个见证。根没有这张图。

新构造与先用 $[f,t)$ 真角再在终块归并有实质区别。即使所有数据给定，$V_X(s_X,t)$ 在 $f$ 上也常严格低于真高度。这个降低使 710 能使用所选下端 $s_X$。一个下端仍可能服务许多不同节点，后面须计这项重数。

<a id="english"></a>

## English proof

Take a contiguous portion of a path of Note 673, with equal consecutive column intervals coalesced into blocks $I_i=[a_i,b_i)$. Fix a common strictly internal fold $f$. On a contiguous subpath $X$ write $V_X(s,t)$ for the upper hull of the four true corners of its full rectangle on $[s,t)$. Only after computing the full hull, clip the parts removed by the upper sweep to the rows above $f$, using the vertical plane through the fold. The lower sweep uses the opposite half-space. Row order is separate from spatial height.

At an upper node set $s_X=\max_X a_i$, $t_X=\min_X b_i$. Remove a median occurrence $i$ of the minimum in column order and recurse on the remaining left and right subpaths. The entrance $d$ is $f$ at the root and the parent's $t$ elsewhere. Along descent $s_X$ is nonincreasing and $t_X$ nondecreasing.

* At a nonroot lower the inherited $V_X(s_{\rm parent},d)$ to $V_X(s_X,d)$.
* Partition the new rows $[d,t_X)$ into consecutive batches. On a batch $[v,w)$ take $V_X(s_X,v)$ on $[f,v)$ and $U$ on $[v,w)$, and lower the concatenation to $V_X(s_X,w)$. At the first root batch the old part is absent. An empty run adds nothing.
* Split $V_X(s_X,t_X)$ at the two sides of the removed block when present. Pass the resulting graphs to the two children and on the removed block lower to its full graph $V_{\{i\}}(a_i,b_i)$.

To justify a change of the opposite end, extend the old graph by the true roof on the added interval for the comparison only. This gives a concave function agreeing with the true heights at the new four corners. It dominates their upper hull. The batch comparison uses the same argument before clipping, and red splits use Note 629. Thus the full comparison graphs stay in the original closed layers. Split each lowering by the at most two affine pieces of its new lower graph and intersect with the chosen half-space. This costs a constant number of constant-facet convex bodies outside the batches and at most two full-dimensional convex parents with $O(1+w-v)$ facets per batch.

Run the reflected tree independently. Each open projection is handled on its own side, with the successive vertical intervals covering the required layer. The two running heights at the dividing plane may disagree. Density gives the closed cover, and both final graphs come from exactly the same four corners on each block. Restore the original columns by Note 635.

On a whole path every newly attached row occupies its entire maximal run. All removed blocks immediately adjacent to the current node ended at or before $d$. Every cell is attached once, so the total number of new runs and nodes is $O(P)$. On a group use runs clipped to it. On a whole path the lower maximizer and upper median supply the two final witnesses of Note 710. A positive batch end $w$ also has the opposing singleton of the exposed unit in row $w-1$. The entrance of each nonroot has a parent stop on an exterior wall. The entire opposing strip before selection covers the needed side even if the stop does not, by Note 641. Thus neither sweep needs the shared fold itself as a negative witness. The multiplicity of the opposite maximizer remains to be counted.
