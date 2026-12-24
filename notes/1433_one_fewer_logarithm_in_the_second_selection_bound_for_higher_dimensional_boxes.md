# 1433　高维点对张成的盒子，第二选择下界节省一重对数

2026-12-24 UTC · 手册第 2 问研究中的选择问题 · [平面紧阶](1429_the_second_selection_lemma_for_axis_parallel_rectangles_at_every_density.md#main) · [分数边](1430_a_weighted_rectangle_selection_inequality_and_weak_nets_for_staircases.md#main) · [English proof](#english)

<a id="main"></a>

## 1　任意维数的下界

对两份有限点表上的概率 $\mu,\nu$，给每对点权 $0\le w_{ij}\le\mu_i\nu_j$，总权 $\alpha>0$。取两点为对角的闭轴平行盒。固定 $d\ge2$，存在一点被权重至少
$$
                      c_d{\alpha^2\over\log^{2d-3}(8/\alpha)}         \tag{1}
$$
的盒子覆盖。各轴可有坐标重合。

因此在 $n$ 点和 $m$ 个不同无序点对情形，某点的深度至少为
$$
         \Omega_d\left(1+{m\over n}
                     + {m^2\over n^2\log^{2d-3}(2n^2/m)}\right).    \tag{2}
$$
每个以这两点连线为直径的闭球都包含相应盒子，故 (2) 一并适用。这里与 [Ashok、Rajgopal 和 Govindarajan 第 3 页综述](https://arxiv.org/pdf/1401.0443#page=3) 所列 $2d-2$ 次对数比较，没有断言 (2) 给出 $d\ge3$ 时的精确阶。

## 2　每多一个坐标的代价

$d=2$ 用 1430。通常只需考虑两边各有 $N$ 个等权标号、边权 $1/N^2$ 或零的情形，并可假定 $N$ 充分大、坐标无重合。理由为 1430 的两侧复制与取整，及 1429 的顺序微扰。两侧都补到 $N$，极限回到任意分数边。取对数底二。

按最后一个坐标把合并的 $2N$ 个标号平分，递归到深度 $h=\lceil\log(32/\alpha)\rceil$。叶内的边权总和至多最大叶大小除以 $N$，故小于 $\alpha/4$。其余每边只交给首次分开的结点。某层的边权和至少 $\alpha/(2h)$。

在该层，令 $e_J$ 为某结点收到的边权，两边落在结点内的概率分别为 $a_J,b_J$。若 $a_J b_J=0$ 则 $e_J=0$。因 $\sum_J\sqrt{a_Jb_J}\le1$，可取一个正权结点使得
$$
                    {e_J\over\sqrt{a_J b_J}}\ge{\alpha\over2h}.
$$
其全部所收盒子横跨同一截面。对余下坐标用归纳假设，把当前两侧各自归一化，边权除以 $a_J b_J$。新总权 $\alpha'=e_J/(a_J b_J)\ge\alpha/(2h)$。还原权重后，所得深度至少
$$
          c_{d-1}\,{e_J^2\over a_J b_J\log^{2d-5}(8/\alpha')}
                  \ge c_d{\alpha^2\over\log^{2d-3}(8/\alpha)} .
$$
这给出 (1)。对无序点对任取定向，每侧均用全体点的均匀概率，取 $\alpha=m/n^2$。乘回 $n^2$ 即得 (2) 的最后一项。取最大度点给出线性项。直径球的包含关系来自盒中每个点 $z$ 都满足 $\sum_j(z_j-p_j)(z_j-q_j)\le0$。$\square$

<a id="english"></a>

## English proof

In dimension $d\ge2$, two probability lists and edge weights dominated by the product of the marginal weights, of total mass $\alpha>0$, have a point of box depth at least
$$
                  c_d\alpha^2/\log^{2d-3}(8/\alpha).
$$
Here a box is spanned by a pair as opposite corners. Use Note 1430 in dimension two. For the inductive step the replication and perturbation of Notes 1429 and 1430 reduce to equal lists of arbitrarily large length $N$ with edge weights zero or $1/N^2$ and distinct last coordinates.

Bisect the combined list by the last coordinate to depth $h=\lceil\log_2(32/\alpha)\rceil$. Edges within terminal blocks have total mass at most the largest block size divided by $N$, below $\alpha/4$ for large $N$. Charge the remaining edges to the first separating node. Some depth has mass at least $\alpha/(2h)$. On this depth write $e_J$ for the mass charged to a node and $a_J,b_J$ for the fractions of the two lists in it. Since $\sum\sqrt{a_Jb_J}\le1$, a positive node satisfies $e_J/\sqrt{a_J b_J}\ge\alpha/(2h)$. Its boxes meet a common cut.

Project to the remaining coordinates, normalize the two lists within the node and divide the charged weights by $a_Jb_J$. The new total is $\alpha'=e_J/(a_Jb_J)\ge\alpha/(2h)$. By induction the depth after restoring weights is at least $c_{d-1}e_J^2/(a_Jb_J\log^{2d-5}(8/\alpha'))$, which gives the assertion. Replicating arbitrary weighted inputs uses sequences with total tending to $\alpha$, as in Note 1430.

For $m$ unordered pairs on $n$ points orient each once and take both lists uniform on all points. Multiplication by $n^2$ gives the lower bound $\Omega_d(m^2/(n^2\log^{2d-3}(2n^2/m)))$. One also has the maximum degree bound for closed boxes. The same estimates hold for the diametral balls containing the boxes. Only the planar case has been shown sharp here.
