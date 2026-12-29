# 1890　横向的两组线和同格碰撞，把同型分离画法数压到次幂

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [设定](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#main) · [碰撞界](1889_a_strict_cubic_saving_for_joint_cell_collisions_of_separated_drawings.md#main) · [原计数](1870_subpower_counts_of_complex_drawings_throughout_the_previous_polynomial_range.md#main) · [实复合并](1891_subpower_complex_drawing_counts_field_degrees_and_approximate_covers_at_all_critical_densities.md#main) · [有限核验](../experiments/handbook_20261223/transverse_line_matrices_and_real_frames.py) · [English proof](#english)

<a id="main"></a>

## 1　主张与参数

在 [1887 第 1 节](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#main) 的同型表中，设还有如下共同邻居条件。点对分为两类，第一类每对有至多 $m^{o(1)}$ 条共同邻线。第二类包括对角，每条线上对每个点，至多 $m^{o(1)}$ 个本行点与它成第二类点对。两类都按无序对。精确单射画法直接满足，近似情形见第 5 节。

**定理。** 表的大小至多为 $m^{o(1)}$。共同图上的每份画法可以有自己的合格集，使用第 1887 篇的选择即可。

按一份画法的点格分组，并在每格内考察条件平均，这个思路受 [Tidor 网站所载结构稿第 7 节](https://hexagonmath.org/pdf/2612.06239v1#page=25) 启发。这里需要在密度 $m^{-o(1)}$ 下计数。下面在两组方向分开的线上比较同格次数，用 [1889](1889_a_strict_cubic_saving_for_joint_cell_collisions_of_separated_drawings.md#main) 的幂次节省抵消格内有限度数的代价。证明不使用该结构稿的定理。

反设能取一份基准画法和另外 $n\ge m^\gamma$ 份画法，$\gamma>0$ 固定。基准份记作上标 $0$，其余记作 $\alpha=1,\ldots,n$。选
$$
 \begin{gathered}
  0<a<\min(1/8,\gamma/4),\qquad
  0<\epsilon\le a,\qquad
  a<b<a+\epsilon/2,\qquad c=1-b,\\
           4\delta<b-a,\qquad 10\delta<a+\epsilon-b,\qquad
                                    \delta>0 .
 \end{gathered}                                                     \tag{1}
$$
这里 $\epsilon$ 取第 1889 篇在 $a$ 的节省，必要时减小。所有量都固定。取以下三种普通格。

* 基准点格 $C$ 的半径为 $m^{-c/e}$。
* 基准线格的半径为 $m^{-\delta/e}/10$。
* 每份 $\alpha$ 的线格 $w_\alpha(i)$ 的半径为 $m^{-a/e}$。

<a id="lower"></a>

## 2　同点的两条线要在别处同格

在 $E_*$ 上只取基准份合格旗，每面旗记入副本 $(C,i)$，其中 $p\in C$。每线至多接触 $O(m^{c})$ 个格，来自直线的实维数 $e$ 及指定关联误差。每副本至多有 $m^{b+o(1)}$ 面旗，来自星上的球界和最大度。可以丢掉少于 $m^{b-o(1)}$ 面旗的副本，损失 $o(1)$ 的原旗概率。确实副本数至多 $m^{3+c+o(1)}$，选下端的次幂余量足够大即可。称留下来的为公共旗。

对每个 $\alpha$，在公共旗中只计 $\alpha$ 的最高层合格线。可暂时再略去 $o(1)$ 质量的旗，使给定每个点 $p$，每对基准线格和 $\alpha$ 线格所计的邻线数至多
$$
                            m^{1-a-\delta+o(1)} .
$$
这是 [1887 第 1 节](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#main) 的条件熵应用于两份，略去过大的条件格即可。误差对 $\alpha$ 一致。这一步只为给出下界。

给定 $p$，其邻线至多占用 $O(m^a)$ 个 $\alpha$ 线格，因为法向都靠近同一条射影直线。对所有 $p$ 及这些格作 Cauchy，由所计旗仍有 $m^{4+o(1)}$ 面，得到至少 $m^{5-a-o(1)}$ 个有序三元组 $(p,i,i')$，两旗均计且 $w_\alpha(i)=w_\alpha(i')$。其中基准线距离小于 $m^{-\delta/e}$ 的至多有 $m^{5-a-\delta+o(1)}$ 个，由上一个格界及有界覆盖得到。

将剩余计数对 $\alpha$ 相加，再按基准线格对分组。格对数至多 $O(m^{4\delta})$。故有两个基准线格，取其中的线集 $I,J$，跨组每对基准线的距离至少为 $m^{-\delta/e}/2$，并有
$$
 \sum_{\alpha=1}^n
    \#\{(p,i,i'): i\in I,\ i'\in J,\ w_\alpha(i)=w_\alpha(i'),\
           \text{两条公共旗的线均在 }\alpha\text{ 合格}\}
                        \ge n m^{5-a-4\delta-o(1)} .                \tag{2}
$$
已恢复临时略去的旗。两线所属的副本使用同一基准点格。

<a id="operator"></a>

## 3　邻接矩阵的两种费用

用副本 $(C,i),i\in I$ 为行，点 $p$ 为列，矩阵 $K_I$ 在公共旗处取 $m^{-(1+b)/2}$，其余取零。类似定义 $K_J$。则
$$
           K_I K_J^*=U+V,\quad
              \|U\|_{\rm op}\le m^{-b+o(1)},\qquad
              \|V\|_{\rm HS}^2\le m^{2c+b+o(1)}.                  \tag{3}
$$

先证 $K_I^*K_I$ 有此分解。第二类点对的矩阵每行和至多 $m^{-1-b}m^{1+o(1)}$，对称非负，算子范数至多 $m^{-b+o(1)}$。对第一类点对，未归一的重数至多 $m^{o(1)}$，重数之和至多 $m^{4+b+o(1)}$，因为每面旗在其副本中可再配至多 $m^{b+o(1)}$ 面旗。故归一后的平方和至多 $m^{2-b+o(1)}$，正是 (3) 的第二个界。对 $J$ 相同。

按降序记奇异值为 $s_j$，不足补零。上述分解给
$$
    s_j(K_I)^2\le m^{-b+o(1)}+s_j(V_I),\qquad
                          \|V_I\|_{\rm HS}^2\le m^{2c+b+o(1)}
$$
及 $J$ 的版本。又 $s_{2j-1}(K_I K_J^*)\le s_j(K_I)s_j(K_J)$，因为两因子各去秩 $j-1$ 的首段，乘积变化的秩至多 $2j-2$。用算术几何平均，将交叉乘积的每个奇异值在 $m^{-b+o(1)}$ 处截断，超出部分的平方和即有 (3) 所需上界。

<a id="cross"></a>

## 4　跨组的格记录矩阵

取与 $K_I$ 相同的行，另以 $(C,\alpha,w)$ 为列。若线 $i$ 在 $\alpha$ 最高层合格，在与行同格 $C$ 且 $w=w_\alpha(i)$ 的位置填入
$$
                         m^{-(3+c)/2} n^{-1/2} .
$$
其余位置为零，所得矩阵记为 $Y_I$。同样取 $Y_J$。因全部副本数至多 $m^{3+c+o(1)}$，两矩阵的 Hilbert–Schmidt 范数至多 $m^{o(1)}$。令 $A=Y_IY_J^*$，核范数 $\|A\|_1\le m^{o(1)}$，由迹对偶和 Cauchy 即得。以矩阵逐项内积记配对，由 (2) 有
$$
              \langle K_I K_J^*,A\rangle\ge
                 \frac{n m^{5-a-4\delta-o(1)}}{n m^{1+b}m^{3+c}}
                           =m^{-a-4\delta-o(1)}.                   \tag{4}
$$

关键在于对 $A$ 求平方和时，$i,i'$ 在基准份中**必定分开**。它们同时接触的点格 $C$ 至多有 $m^{2\delta+o(1)}$ 个。事实上由 [1887 式 (2) 的几何计算](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#strips)，这样的格中心都在两线交点的 $O(m^{-(c-\delta)/e})$ 球内，按整个点平面的实维数 $2e$ 覆盖已足够。

展开 $A$ 的平方，用 $\alpha,\beta$ 记两次取用的画法。若两份不同，在两份中线 $i,i'$ 都合格且都同格的有序标号对数至多 $m^{6-3a-\epsilon+o(1)}$，由 [1889 式 (1)](1889_a_strict_cubic_saving_for_joint_cell_collisions_of_separated_drawings.md#main) 以及原边缘质量下界得到。若相同，用单份得 $m^{6-2a+o(1)}$。因此
$$
 \begin{aligned}
        \|A\|_{\rm HS}^2
          &\le m^{-2c+2\delta+o(1)}
                      (m^{-2a}/n+m^{-3a-\epsilon})\\
          &\le m^{-2c+2\delta-3a-\epsilon+o(1)} .
 \end{aligned}                                                      \tag{5}
$$
这里没有要求给定 $C$ 后的两份线格保持独立。横向选择使格的重复次数可以从全部同格对计数中单独取出。

结合 (3)、(5)，(4) 左端至多
$$
     \|U\|_{\rm op}\|A\|_1+\|V\|_{\rm HS}\|A\|_{\rm HS}
             \le m^{-b+o(1)}+m^{(b-3a-\epsilon)/2+\delta+o(1)} .
$$
由 (1) 两项都是 $o(m^{-a-4\delta})$。这与 (4) 矛盾。$\square$

## 5　近似画法中的第二类点对

在任一份原始仿射画法中，若所有边的 $|y-sx-b|\le\tau$，星上横坐标和斜率在半径 $\omega$ 的盘内至多有 $g=m^{o(1)}$ 项，且 $4\tau\le\omega^2$，取横距至多 $\omega$ 的点对为第二类。其余点对若有两条共同邻线，斜率之差至多 $4\tau/\omega\le\omega$。因此第一类重数和第二类逐行个数均至多 $g$。定义两类时不需要使用基准点分格的标架。

---

<a id="english"></a>
# Counting separated drawings of one type by transverse line classes and cell collisions

## 1. Statement and parameters

In the list of one type from [Note 1887, Section 1](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#english), assume the following common-neighbor property. Split unordered point pairs into two classes. In the first class each pair has at most $m^{o(1)}$ common neighboring lines. The second class contains the diagonal, and on each line at most $m^{o(1)}$ points there form second-class pairs with any given point on the line. Exact injective drawings have the property. See Section 5 for approximate drawings.

**Theorem.** The list has size at most $m^{o(1)}$. Each drawing on the common graph can use its own good sets as chosen in Note 1887.

Grouping by point cells in one drawing and considering conditional averages within each cell is motivated by [Section 7 of the structural manuscript on Tidor's page](https://hexagonmath.org/pdf/2612.06239v1#page=25). Here we need to count at density $m^{-o(1)}$. We compare collisions across two separated classes of lines, using the power saving of [Note 1889](1889_a_strict_cubic_saving_for_joint_cell_collisions_of_separated_drawings.md#english) to pay for finite degrees inside cells. No theorem of that manuscript is assumed.

Suppose we have a reference drawing and $n\ge m^\gamma$ others for fixed $\gamma>0$. Use superscript $0$ for the reference and $\alpha=1,\ldots,n$ for the others. Choose constants
$$
 \begin{gathered}
  0<a<\min(1/8,\gamma/4),\qquad
  0<\epsilon\le a,\qquad
  a<b<a+\epsilon/2,\qquad c=1-b,\\
           4\delta<b-a,\qquad 10\delta<a+\epsilon-b,\qquad
                                    \delta>0 .
 \end{gathered}                                                     \tag{1}
$$
Here $\epsilon$ is the saving from Note 1889 at $a$, decreased if necessary. Use the following ordinary cells.

* Reference point cells $C$ of radius $m^{-c/e}$.
* Reference line cells of radius $m^{-\delta/e}/10$.
* Line cells $w_\alpha(i)$ of radius $m^{-a/e}$ in each drawing $\alpha$.

## 2. Two lines at a point with a common cell elsewhere

In $E_*$ take only flags good in the reference drawing. Assign each flag to a copy $(C,i)$ where $p\in C$. Each line touches at most $O(m^c)$ cells by real dimension $e$ of a line and the incidence error. Each copy has at most $m^{b+o(1)}$ flags by the star cap and maximum degree. Copies with fewer than $m^{b-o(1)}$ flags can be dropped at cost $o(1)$ of the original flag mass. Indeed, there are at most $m^{3+c+o(1)}$ copies, so allow a sufficiently large subpower slack in the lower cutoff. Call the remaining flags common.

For each $\alpha$ count only common flags whose lines are good at the last level in $\alpha$. We may temporarily omit another $o(1)$ mass so that at each given point $p$, every combination of a reference line cell and an $\alpha$ line cell has at most
$$
                            m^{1-a-\delta+o(1)}
$$
counted neighbors. This follows by conditional entropy for the two drawings in [Note 1887, Section 1](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#english), omitting overloaded conditional cells. Errors are uniform in $\alpha$. The omission is used only for a lower bound.

At fixed $p$ the neighboring lines use at most $O(m^a)$ cells in $\alpha$ since their normals are near one projective line. Apply Cauchy over points and these cells to the $m^{4+o(1)}$ counted flags. There are at least $m^{5-a-o(1)}$ ordered triples $(p,i,i')$ counted on both flags and with $w_\alpha(i)=w_\alpha(i')$. At most $m^{5-a-\delta+o(1)}$ have reference line distance smaller than $m^{-\delta/e}$, by the previous bound and bounded covering.

Sum the remainder over $\alpha$ and group by pairs of reference line cells, of which there are $O(m^{4\delta})$. Thus for two such cells with line sets $I,J$, every cross pair at reference distance at least $m^{-\delta/e}/2$, we have
$$
 \sum_{\alpha=1}^n
    \#\{(p,i,i'): i\in I,\ i'\in J,\ w_\alpha(i)=w_\alpha(i'),\
           \text{both flags common and both lines good in }\alpha\}
                        \ge n m^{5-a-4\delta-o(1)} .                \tag{2}
$$
The temporary omissions have been restored. The two line copies use the same reference point cell.

## 3. Two costs in the adjacency matrix

Use copies $(C,i),i\in I$ as rows and points $p$ as columns of $K_I$. Put $m^{-(1+b)/2}$ at common flags and zero elsewhere. Define $K_J$ likewise. Then
$$
           K_I K_J^*=U+V,\quad
              \|U\|_{\rm op}\le m^{-b+o(1)},\qquad
              \|V\|_{\rm HS}^2\le m^{2c+b+o(1)}.                  \tag{3}
$$

First prove the decomposition for $K_I^*K_I$. The matrix on second-class pairs has row sums at most $m^{-1-b}m^{1+o(1)}$. By symmetry and nonnegativity the operator norm is at most $m^{-b+o(1)}$. On first-class pairs the unnormalized multiplicities are at most $m^{o(1)}$, summing to at most $m^{4+b+o(1)}$ as every flag has at most $m^{b+o(1)}$ choices of another in its copy. The normalized squared sum is at most $m^{2-b+o(1)}$, the second bound in (3). The same holds for $J$.

Write singular values in decreasing order as $s_j$, padding with zeros. The decomposition gives
$$
    s_j(K_I)^2\le m^{-b+o(1)}+s_j(V_I),\qquad
                          \|V_I\|_{\rm HS}^2\le m^{2c+b+o(1)}
$$
and similarly for $J$. Also $s_{2j-1}(K_I K_J^*)\le s_j(K_I)s_j(K_J)$ since removing the first rank $j-1$ part in each factor changes the product by rank at most $2j-2$. Apply arithmetic-geometric mean and cap each singular value of the cross product at $m^{-b+o(1)}$. The squared sum of the excesses satisfies (3).

## 4. Recording cells across the two classes

Use the same rows as $K_I$ and columns $(C,\alpha,w)$. If $i$ is good at the last level in $\alpha$, put
$$
                         m^{-(3+c)/2} n^{-1/2}
$$
in the column with matching $C$ and $w=w_\alpha(i)$. Use zeros elsewhere and call the matrix $Y_I$. Form $Y_J$ similarly. Since there are at most $m^{3+c+o(1)}$ copies, the two Hilbert–Schmidt norms are at most $m^{o(1)}$. Put $A=Y_IY_J^*$. Its nuclear norm satisfies $\|A\|_1\le m^{o(1)}$ by trace duality and Cauchy. In the entrywise matrix pairing, (2) gives
$$
              \langle K_I K_J^*,A\rangle\ge
                 \frac{n m^{5-a-4\delta-o(1)}}{n m^{1+b}m^{3+c}}
                           =m^{-a-4\delta-o(1)}.                   \tag{4}
$$

For the squared sum of $A$ it is crucial that $i,i'$ are **separated** in the reference drawing. They touch at most $m^{2\delta+o(1)}$ common point cells $C$. Indeed by the geometry in [Note 1887, (2)](1887_projecting_pairs_of_nearly_full_strips_onto_another_incident_line.md#english), such cell centers lie in a ball of radius $O(m^{-(c-\delta)/e})$ about the intersection. Covering in the full real dimension $2e$ of the point plane suffices.

Expand the squared sum, writing $\alpha,\beta$ for the two drawings used. For distinct drawings there are at most $m^{6-3a-\epsilon+o(1)}$ ordered line pairs $i,i'$ good in both drawings and sharing a cell in each. This follows from [Note 1889, (1)](1889_a_strict_cubic_saving_for_joint_cell_collisions_of_separated_drawings.md#english) and the original marginal lower bound. For equal drawings the single cap gives $m^{6-2a+o(1)}$. Hence
$$
 \begin{aligned}
        \|A\|_{\rm HS}^2
          &\le m^{-2c+2\delta+o(1)}
                      (m^{-2a}/n+m^{-3a-\epsilon})\\
          &\le m^{-2c+2\delta-3a-\epsilon+o(1)} .
 \end{aligned}                                                      \tag{5}
$$
No independence of the line cells conditional on $C$ is needed. The transverse choice controls the multiplicity from $C$ separately from the full collision count.

By (3) and (5), the left side of (4) is at most
$$
     \|U\|_{\rm op}\|A\|_1+\|V\|_{\rm HS}\|A\|_{\rm HS}
             \le m^{-b+o(1)}+m^{(b-3a-\epsilon)/2+\delta+o(1)} .
$$
Both terms are $o(m^{-a-4\delta})$ by (1), contradicting (4). $\square$

## 5. Second-class pairs in approximate drawings

In any original affine drawing suppose $|y-sx-b|\le\tau$ on edges, with at most $g=m^{o(1)}$ abscissae or slopes per radius $\omega$ disk in the corresponding stars and $4\tau\le\omega^2$. Use horizontal gap at most $\omega$ for the second class. Any two common neighboring lines of a remaining pair have slope difference at most $4\tau/\omega\le\omega$. Thus the first-class multiplicities and the second-class counts per line are at most $g$. This definition of the classes need not use the frame of the reference point cells.
