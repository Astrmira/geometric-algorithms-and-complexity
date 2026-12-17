# 346　任意组权重下线段单面叠加的紧界

2026-12-17 · [English proof](#english) · [单侧计数](345_counting_old_sides_after_new_segments_are_added.md#main) · [原权重估计](291_weighting_the_layers_of_a_single_face.md#overlay) · [同一直线起步](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main)

<a id="main"></a>

## 1　每组只需一次反 Ackermann 函数

把一般位置的平面直线段分为 $g$ 组 $S_j$，固定同一个参考点。$c_j$ 是每组在自己排列中的参考面有向边侧数，$c$ 是合并后参考面的有向边侧数。边界游走全部计入。记
$$
                 \mathcal A(x)=1+\alpha(\lceil x\rceil+2).
$$
同 [326](326_balanced_groups_and_unavoidable_envelope_switches.md#main) 选反 Ackermann 函数。只需单调性和 $\mathcal A(x^2)=O(\mathcal A(x))$。后一条也可由 $A_{i+1}(3)=A_i(A_i(3))$ 及 $A_i(t)\ge t^2$ 对 $i\ge2,t\ge4$ 直接验证。

**定理 1。** 对任意编号、任意正权 $w_j$ 满足 $\sum_j w_j\le1$，有
$$
 \boxed{\displaystyle
      c\le C\sum_j c_j\mathcal A(j),\qquad
      c\le C\sum_j c_j\mathcal A(1/w_j).}                       \tag{1}
$$
两式允许分别选编号和权重。特别地，将 $c_j$ 降序排为 $c_{(j)}$，令 $C_0=\sum_j c_j>0$，可用
$$
            \sum_j c_{(j)}\mathcal A(j)
                 \asymp \sum_{j:c_j>0} c_j\mathcal A(C_0/c_j).     \tag{2}
$$
下文证明按组给预算时这个量是紧的。组数统一的因子来自 [Har-Peled 定理 2.1](https://arxiv.org/pdf/2512.11445#page=4)。这里在不同组的规模相差很大时改用 (1)，去掉 [291](291_weighting_the_layers_of_a_single_face.md#overlay) 的迭代损失。

<a id="merge"></a>

## 2　合并时按段付费

先在每组只保留对本组参考面贡献开边的整条线段。原面边界仍被覆盖，连通性给出原面不变。确实边界上的顶点也是边界开边的端点。全体参考面是各组参考面之交中包含参考点的连通分支，也不变。删掉的线段不可能只在其边界上添加分点，因为一般位置的每个真交点在邻接面的边界上都有两段参与。因此每组至多剩 $c_j$ 条原段。以下不再截短它们。

按
$$
          2^v\le\mathcal A(j)<2^{v+1},\qquad v\ge0
$$
分批。每批中的组数至多为该批最大编号，由单面叠加定理，这批单独的参考面复杂度为 $O(2^v\sum_{j\text{ 在此批}} c_j)$。在一般位置下组合复杂度与有向边侧数差常数倍。若有同线且有正间隔的段，可略扰动，保持所有交点次序、各分支的嵌套及参考点所在面。

从最大 $v$ 开始，逐一同下一非空批合并。第 $v$ 批进入合并树的深度至多 $v+1$。由 [345 式 (3)](345_counting_old_sides_after_new_segments_are_added.md#mixed)，在各批面复杂度之和外只多付
$$
                  6\sum_v (v+1)\sum_{j\text{ 在此批}}c_j .
$$
因 $v+1\le2^v$，得第一式。按 $w_j$ 递减编号后有 $j\le1/w_j$，得第二式。这里不要求组内线段互不相交。

对 (2)，一边用 $j\le C_0/c_{(j)}$。另一边，在 $c_{(j)}\ge C_0/j^2$ 的位置用 $\mathcal A(j^2)=O(\mathcal A(j))$。其余位置由 $\mathcal A(x)=O(x^{1/4})$ 得
$$
            c_{(j)}\mathcal A(C_0/c_{(j)})
                \le C C_0^{1/4}c_{(j)}^{3/4}
                \le C C_0 j^{-3/2}.
$$
合计 $O(C_0)$ 即可。$\square$

<a id="profile"></a>

## 3　对每个指定的组规模取到

**定理 2。** 给任意正整数 $n_1\ge\cdots\ge n_g$，记 $N=\sum n_j$。要求每组内有 $n_j$ 条两两不交的段。则最坏单面费用为
$$
 \boxed{\displaystyle
       \Theta\left(\sum_{j=1}^g n_j\mathcal A(j)\right)
         =\Theta\left(\sum_{j=1}^g n_j\mathcal A(N/n_j)\right).}  \tag{3}
$$
下界可用无界面，甚至所有段的左端点都在同一条直线上。等价地，只要求每组的参考面费用至多 $2n_j$，不限制原段数，答案同阶。

**证明。** 上界因 $c_j=2n_j$ 或 $c_j\le2n_j$ 已得。对每个 $1\le k\le n_1$，令 $a_k=\#\{j:n_j\ge k\}$。在各自互不相交的竖直开条带内，独立放一个由 $a_k$ 条段构成的 [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main) 例子。沿水平方向平移和等比缩放即可保持同一条起点直线。每只条带给 $1,\ldots,a_k$ 各一条段。组内不交，段数正确。可作保持起点共线的小扰动去掉其他偶合，所选严格换线均保留。

每个条带的真下包络换线点都从正下方通到全体的无界面。为使小规模条带也统一计数，每只再数一个暴露的最左端点。各条带相加得到
$$
       \Omega\left(\sum_k a_k\mathcal A(a_k)\right)
               \ \ge\ c_*\sum_k\sum_{j\le a_k}\mathcal A(j)
               \ =\ c_*\sum_j n_j\mathcal A(j)
$$
其中 $c_*>0$ 为绝对常数。这给出 (3)。$\square$

此下界只对给定每组规模的平面叠加成立。用到三维切割时，各张截面之间仍有共同几何约束。

<a id="english"></a>

## English proof

Partition segments in general position into groups. At one common reference point let $c_j$ count directed boundary sides in group $j$ and let $c$ be this count after overlay. Put $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$ as in 326. For every numbering,
$$
                      c=O\left(\sum_j c_j\mathcal A(j)\right).
$$
In particular any positive weights summing to at most one give the bound $O(\sum_j c_j\mathcal A(1/w_j))$ by ordering weights from largest to smallest.

First retain only whole segments contributing open sides to their own group face. Its entire boundary stays covered, so its open face at the reference point stays unchanged. The combined face is the component of the intersection of those faces containing the reference point. No subdivision point on it can disappear, since both segments at any incident crossing contribute. At most $c_j$ original segments remain per group.

Batch the indices by $2^v\le\mathcal A(j)<2^{v+1}$. The number in a batch is at most its largest index. [Har-Peled, Theorem 2.1](https://arxiv.org/pdf/2512.11445#page=4) bounds the batch face by $O(2^v\sum_{j\text{ in batch}}c_j)$. Merge batches from largest $v$ downwards. The additive inequality (3) of [345](345_counting_old_sides_after_new_segments_are_added.md#mixed) charges at most $6(v+1)$ per retained segment of batch $v$ in addition to the sum of the batch costs. This proves the claim. Positively separated pieces on a common line can be perturbed preserving all incidences, crossing orders and face nesting.

If $b_1\ge\cdots\ge b_g>0$ and $B=\sum b_j$, then $\sum b_j\mathcal A(j)\asymp\sum b_j\mathcal A(B/b_j)$. Indeed $j\le B/b_j$. When $b_j\ge B/j^2$, use $\mathcal A(j^2)=O(\mathcal A(j))$, immediate from the Ackermann recursion in 326. At the remaining positions use $\mathcal A(x)=O(x^{1/4})$ to bound the summands on the right by $O(B j^{-3/2})$.

For any positive integer profile $n_1\ge\cdots\ge n_g$, the worst case with $n_j$ pairwise disjoint segments in each group is $\Theta(\sum_j n_j\mathcal A(j))$. This also holds if one merely caps the individual face costs at $2n_j$. For $k=1,\ldots,n_1$, put $a_k=\#\{j:n_j\ge k\}$. In disjoint vertical strips install independent copies of [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main) with $a_k$ segments, one for each of the first $a_k$ groups. Translation and uniform scaling preserve a common line for all left endpoints. Generic small perturbations preserving that line keep the strict switches. All switches are accessible from below in the unbounded face. Count one exposed leftmost endpoint per strip as well to cover small sizes. The resulting lower bound is a constant times at least $\sum_k\sum_{j\le a_k}\mathcal A(j)=\sum_j n_j\mathcal A(j)$. This establishes sharpness for individual group budgets in the plane.
