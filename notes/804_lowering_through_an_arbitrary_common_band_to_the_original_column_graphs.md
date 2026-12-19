# 804　贯通任意共同带，从最大公共四角图降到原列图

2026-12-19 · [English proof](#english) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [邻排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [见证墙](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#graph) · [红拆](713_crossing_and_short_edge_counts_for_clipped_batches.md#small) · [两极值](802_pricing_a_rectangle_from_both_extremes_near_one_end.md#main) · [取列树](803_peeling_two_nearby_extremes_or_separating_them_by_a_balanced_split.md#main) · [切割](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#cut)

<a id="main"></a>

## 1　只要求有公共行，不要求两边外露

在 782 的输出上选一批 802 的直通列串。允许它们在有分叉或有环的分支内部，每条原列用至多固定次。每串 $X$ 在自己的最大公共行区间 $[s_X,t_X)$ 内，任取非空连续子带 $J_X$，也可取整个公共区间。用 $b_D$ 记原列 $D$ 按**完整两端**取的四角上壳。设 $p=r/n,\ N=r^2+mp^3$。

**定理 1。** 在各 $J_X$ 上，从 $V_X(s_X,t_X)$ 降到每列 $b_D$ 的全部夹层，都能切成四面体。各取出体的开部避开 $L$，每只四面体开部遇到至多 $1/p$ 张原输入，总数的期望为 $O(N)$。同一列上各串实际取出的带若内点不交，则全部开四面体两两不交。实际所用的一批和各自的子带可以看过样本再定。

另有带接口的版本。若从 $V_X(J_X)$ 开始，要求 $J_X$ 与最大公共区间共用一端，或 $J_X$ 至少一端在 $X$ 边缘的紧邻排有 710 的端线见证。后一项只在两端都要改动时需要，见证按有界次使用。此时在 $O(N)$ 之外只需加
$$
               O\left(\mathbb E\sum_X(1+\omega(V_X(J_X)))^3\right).
                                                                    \tag{1}
$$
这里可使用调用处已经支付的临时图接触上界。

<a id="lower"></a>

## 2　每步只改一头

使用 803 的树。所有图及原边检验都对未裁的整个比较矩形作。在同一串中每一步实际取体时限制在 $J_X$ 的竖直投影范围内。写 $P$ 表示母节点，$Y$ 表示其任一孩子。

1. 按孩子的列区间一次红拆。孩子先收到 $V_Y(s_P,t_P)$。拆成三段时直接在三段上各取子图。新图四角全在母图上，故只下降。
2. 若孩子与母区间有一个相同的端点，直接改到 $V_Y(s_Y,t_Y)$。两个相同时无需操作。
3. 两端皆变时，按 803 第 1 节有相邻 $u$ 给出其中一个母端点。比如 $b_u=t_P$，先改到
$$
                  W_Y=V_Y(s_Y,t_P),
$$
再改到 $V_Y(s_Y,t_Y)$。下端由 $u$ 给出时反向。

每个改端都只把行区间扩大。在旧图外补上真屋面，原来的蓝边取到真高度，得到的上界仍凹，见 629、712。故在旧区间上只下降。特别地，在包含 $J_X$ 的公共范围内，没有一次操作需要同时放开两个端点。到了叶子，两端都是原列端点，图就是 $b_D$。沿每条一般竖线，诸步取出连续相接的高度区间，除零体积处外恰覆盖所需部分。每步只用常数个仿射片和半空间，按新图仿射片分开即得常数只常面数凸体。

<a id="cost"></a>

## 3　消除悬在新旧图之间的完整截面

原边费记为 $x_Y=x(Y_Y(s_Y,t_Y))$。在 $Y$ 的宽度上，凡只取 $[s_Y,t_Y]$ 的子区间，其闭层都包含在这份完整闭层里。

* 红拆时按 629 式 (3) 追到母图。确切地，在收到的子图的一张仿射三角片上，接触夹层或子图的平面高度至少在该片一个角不低于子图。向这一角走，到角以前必碰母图或实际原边，允许在角上第一次碰母图。沿途在 $Y$ 的完整闭层中。因此这一部分含收到的子图只收 $\omega(V_P)+x_Y$。三个孩子的情形逐片成立。
* 改一端时，若有实际接触，沿该平面走向两图共用的端线。旧投影凸，至迟在那里碰一张图或原边。故只收两图接触权与 $x_Y$。若走出了裁定子带，仍在未裁的完整比较内。若一次改掉两端，两图可能处处严格分离，不能作此推理。
* 临时图 $W_Y$ 的下端由 $Y$ 中指定的达到 $s_Y$ 的列作证。上端用 $u$，它所在的排在共享红侧上覆盖相邻长列的整个区间，见 641 第 3 节。即使 $a_u>s_Y$，整排仍满足 710 的见证要求。因此
$$
                 \omega(W_Y)\le x_Y+D_{i(Y)}+D_u.
$$
这里按 802 的定义把实际端价计入 $D$。下端由 $u$ 作证时用 $D_{j(Y)}$。

每份节点价只服务有界个孩子及到达本节点的步骤。由 803 式 (1)，全部接触界加一后的立方和期望为 $O(N)$。真实面不进入所取开层，纯标记和其余标签按 635 第 4 节加副本后切割，得到定理。边界按 629 取闭覆盖且不增加开冲突。

对带接口版本，先从 $V_X(J_X)$ 改到 $V_X(s_X,t_X)$ 在带上的限制。共用一端时用一次改端。其余用紧邻见证先保留一端，改另一端到本串的极值位置，再改保留端。和上面一样，临时图只收 $x_X$、本串极值价及该见证价。按 710、803 求和，初始图另加 (1)。$\square$

<a id="scope"></a>

## 4　结论的范围

本定理解决的是共同带的**下部**。在整条路径以外也可用，且不要求两头为被删单格。要得到整个三维切割，还须从真实上沿降到入口图，控制这些图的接触，并把全部余层组织成合格的带。单凭本定理不能把带的两条人为蓝边当作原列端点。

<a id="english"></a>

## English proof

### 1. Only a common row is required

In the output of 782 take any family of straight-through sequences as in 802, with bounded reuse of original columns, including sequences within branching or cyclic components. In the maximal common interval $[s_X,t_X)$ of each sequence $X$ take any nonempty contiguous band $J_X$, possibly the full interval. Write $b_D$ for the four-corner upper hull using both original ends of column $D$. Set $p=r/n$ and $N=r^2+mp^3$.

**Theorem 1.** Over the bands $J_X$, the layers between $V_X(s_X,t_X)$ and the respective $b_D$ admit a cutting into an expected $O(N)$ tetrahedra. Each open tetrahedron avoids $L$ and meets at most $1/p$ original inputs. The interiors are pairwise disjoint if the bands used in each column are interior-disjoint. The family and bands may depend on the sample.

One may start instead at $V_X(J_X)$ if the band shares an endpoint with the maximal common interval or at least one of its endpoints has an immediately adjacent run witness at an outer wall of $X$ as in 710. This witness is needed only when both ends change. Use each such witness boundedly often. The additional cost is at most
$$
 O\left(\mathbb E\sum_X(1+\omega(V_X(J_X)))^3\right).
$$
An already paid contact estimate for the initial graph can be used here.

### 2. Changing one end at a time

Use the tree of 803. Test entire comparison rectangles throughout. Restrict the actual bodies taken in a sequence to the vertical projection range of $J_X$. Write $P$ for a parent and $Y$ for a child.

1. Split along the red lines between the children, producing $V_Y(s_P,t_P)$ on each child. With three pieces do this directly on each. All four new corners lie on the parent graph, so the step only lowers heights.
2. When an endpoint agrees, change directly to $V_Y(s_Y,t_Y)$, omitting the step if both agree.
3. When both change, Section 1 of 803 gives an adjacent removed column $u$ attaining one old endpoint. For $b_u=t_P$, change first to $W_Y=V_Y(s_Y,t_P)$, then to $V_Y(s_Y,t_Y)$. Reverse ends if $u$ supplies the lower endpoint.

Each change extends the interval. Appending the true roof to the previous graph along an end at true height gives a concave majorant as in 629 and 712. Heights on the old interval can only decrease. Every comparison above the prescribed band thus retains an endpoint. At a leaf the graph is precisely $b_D$. On each generic vertical line successive height intervals abut and cover the required layer up to zero-volume pieces. Splitting by the affine pieces of the new graph gives boundedly many convex bodies of bounded facet count, also after clipping.

### 3. Excluding complete sections between disjoint graphs

Write $x_Y=x(Y_Y(s_Y,t_Y))$. At this same width every subinterval uses a closed layer contained in the full one.

* For the red split use (3) of 629. On an affine triangular piece of the received graph, an input plane contacting the layer or that graph is at least as high at some corner of the piece as the graph there. Follow the plane to this corner until meeting the parent graph or an actual original edge, possibly first at the corner. The route stays in the full layer on $Y$. Thus $\omega(V_P)+x_Y$ covers this part including the received graph. The argument works piece by piece for three children.
* For a change of one end follow the contacting plane to the shared end. The old projection is convex. The plane must meet one graph or an original edge by then. Charge the two graph weights and $x_Y$. The route can leave the clipped band inside the full comparison. With both ends changed simultaneously the two graphs could be strictly separated everywhere.
* For $W_Y$ use the assigned column attaining $s_Y$ in $Y$. For $t_P$ use $u$. Its run covers the entire interval of the neighboring long column on the common red side by Section 3 of 641. Even when $a_u>s_Y$ the run meets the requirement in 710. Hence $\omega(W_Y)\le x_Y+D_{i(Y)}+D_u$ with the terminal prices included as in 802. Use $D_{j(Y)}$ when $u$ supplies the lower endpoint.

Each node price is used boundedly often on entry and for its children. Equation (1) of 803 bounds the expected sum of the cubes of one plus these contact estimates by $O(N)$. Real sample faces miss the open layers. Apply the copies and cuttings of Section 4 of 635 for pure marks and the other labels. Take closed coverage as in 629 without increasing open conflicts.

For the additional starting option first pass from $V_X(J_X)$ to the restriction of $V_X(s_X,t_X)$. With a common end use one change. Otherwise keep the end with the adjacent witness until moving the other to its extremal position, then change the retained end. The intermediate graph costs $x_X$, an extremal price and that witness price. Sum by 710 and 803 and add the stated initial graph cost. $\square$

### 4. Scope

This treats the lower part over a common band, even outside whole path components and without exposed outer sides. A full three-dimensional cutting still needs the descent from the true roof to the entry graphs, estimates on those graphs and a covering by eligible bands. Artificial blue ends do not become original terminals.
