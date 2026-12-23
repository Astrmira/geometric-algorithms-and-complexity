# 940　只保留从一堵红墙横穿到另一堵的实际交段

2026-12-23 · [整批归并](936_counting_actual_pairs_once_in_a_whole_blue_merge.md#cost) · [逐档估计](937_a_nearly_second_log_moment_for_unrestricted_spatial_cycles.md#main) · [插入的两个方向](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#bank) · [English proof](#english)

<a id="main"></a>

## 1　一次出的交段

仍用 935–937 的抽样、红缝次序、归并树和权。$K[B]$ 为一棵子树的实际四边形，$V_B$ 为四角上壳，$F_B$ 为所有叶图的拼接。计实际非真标签，$\mu_i=p+{\bf1}_{i\in G}$。本篇只用一般位置。非真面与外加对角面或顶点的偶然退化可按 631 先用开内部再收缩。真三重相交数仍为 $m$。

对于 $Z_B=[V_B,F_B]$，称一对是**贯穿对**，若两实际三角片的交段在该区域中有一段，从一条红侧的开部直达另一条红侧的开部，全程严格高于 $V_B$ 且严格低于 $F_B$，两端也是如此。记其权积和为 $T_B$。记 $r_B$ 为实际原边进入 $Y_{K[B]}$ 的标签权，即原来的 $x_B$。

**引理 1。** 只计进入开父体的实际交段，每对仍只收一次。则
$$
  I_{B,\mathrm{open}}^\mu
     \le T_B+\tfrac12\omega(V_B)^2
       +\tfrac12\sum_{J\in\mathcal F(B)}\omega(V_J)^2
       +r_B\left(r_B+\sum_{J\in\mathcal F(B)}\omega(V_J)\right).       \tag{1}
$$
若改为允许两只父体各计一次，右端乘二即可。

**证明。** 先收去具有原边例外的对。936 引理 2 的追角法给出第二因子的上界。其余相交对选在开区的一个实际交点，沿实际交线向两端走。先碰上下图者，由相碰的那一张图的名单平方支付，叶图在此处逐张计，不平方整个叶表。蓝侧两图相同，不能作别的出口。没有原端点在区内，故剩下的只能从两道红侧穿出。投影是一条真直线，在凸四边形中不能从同一侧出入。$V_B$ 的内对角线不作边界。由此得 (1)。$\square$

936 的 (4) 可用开父体中的收费。对内缩的凸父体，实际成对接触一定在原开父体内。随后选用通用位置的内框及足够小的扰动，有限个原本不存在的交段不会在固定紧内框中出现。最后取极限保持开部要求。若只在红侧边界接触且不进入开部，不必计作一次贯穿。

<a id="budget"></a>

## 2　除贯穿外，把每步余费降到二重对数的三次方

记
$$
   i_o=\lfloor\log_2 w_o\rfloor,\qquad a_i=1+\log(2+i),\qquad
   E_0=N+\mathbb E\sum_o a_{i_o}^3,\qquad N=r^2+mp^3.
$$
$w_o$ 与 937 一致，蓝并取 $D+\delta_z$。沿每棵树下降。若节点 $B$ 的本步为 $o$，且 $x_B\le A a_{i_o}$，一次处理该整棵子树。否则只处理这一步，继续向下。$A$ 为足够大的绝对常数。把所有成批选定的根记作 $\mathcal B$。

**定理 2。** 在三维有普通四面体切割，开部满足 $1/p$ 冲突预算，规模为
$$
                  O\left(E_0+\mathbb E\sum_{B\in\mathcal B}T_B\right).
                                                                  \tag{2}
$$
其中，写 $L(w)=1+\log(1+w)$、$J(w)=1+\log L(w)$，
$$
              E_0=O\left(N+\mathbb E\sum_b L(w_b)J(w_b)^3\right).    \tag{3}
$$
这里的 $b$ 是原来的单条蓝接触，并非定义该段的无序标签对。

**证明。** 对每份只登记一次的价格、或 937 式 (4) 的 $u_o$，用该式与 (3) 的指数尾。按其登记档或所在步的档 $i$，在 $A a_i$ 以下的二、三次方付 $O(a_i^3)$。超限记录就算乘 $(1+i)^4$ 再取固定三次矩，选大 $A$ 后每档总期望也至多 $C N/(2+i)^2$。这里把指数分半，一半吸收三次方，另一半吸收 $i$ 的幂。登记项可向不小于该档的本步或母步收费，重数有绝对界。特别是
$$
     \mathbb E\sum_o\left[u_o^2+
                  {\bf1}_{u_o>A a_{i_o}}(u_o^3+(1+i_o)^3)\right]
                  =O(E_0).                                      \tag{4}
$$

红拆的闭接触权为 $O(u_o)$，直接以常面数父体的立方费用支付。对未成批的蓝并，$u_o\ge x_B>Aa_{i_o}$。用 937 式 (5) 的旧端超额、839 的同距树和 (4)，即使按立方估也可合计 $O(E_0)$。

对成批子树，936 的 $h_B(1+x_B+x_B^2)$ 由 $C h_B a_{i_o}^3$ 支付，因为下行的档不减。登记的两端、$x'_B$ 及各叶的平方由 (4) 的同一截尾估计支付。互不为祖先的根端重数至多二，外端至多一。由 (1) 及 $2r_B\sum_J\omega(V_J)\le h_B r_B^2+\sum_J\omega(V_J)^2$，剩下的是 $T_B$。936 式 (4) 中的 $x_B^3$ 直接由相应登记的三次方支付。

最后按 937 §5 的原蓝接触求和。在第 $j$ 个横穿成为纪录的条件下，紧邻旧宽 $W'$ 满足 $\mathbb E L(W')\le C L(j)$。因 $t\mapsto(2+\log t)^3$ 在 $t\ge1$ 凹，用 Jensen 得 $\mathbb E J(W')^3\le C J(j)^3$。乘 $1/j$ 求和给 (3)。首块和红接触数按原证处理。$\square$

<a id="route"></a>

## 3　交段在向一端行走途中终止

固定几何大表，先不看红次序。对每对非真标签，把实际公共线段在每个实际真三重交点处截断，记所得开段为 $\chi$，标签乘权记为 $\mu_\chi$。无实际交段则不计。由 631 的 $W_0,M$，
$$
                  \mathbb E\sum_\chi\mu_\chi=O(N).
$$
在 $\chi$ 上按先后列出它穿过的原红接触。只列实际高度在相配两格闭高度中的穿过，取正厚处和普通行内点。上、下端分开列，长度记为 $\ell_\chi$。每份红接触至多出现一次，因为它沿一条直线，偶然共线可排除。令
$$
            E_1=\mathbb E\sum_\chi\mu_\chi L(\ell_\chi).            \tag{5}
$$
这里固定真面的实际端点也可作停点。只有沿一条直接边发生的强制端点重合时才需取单侧极限。下面仅对开三角形内部的出发点计红墙名次。

若某次贯穿经过新红缝 $e$，沿 $\chi$ 向一端走到端点，且途中的表里至多 $b$ 道红缝先于 $e$ 加入，称这次行走成功，$b$ 为绝对常数。每对在同一批只按成功一次计。于是
$$
 \mathbb E\sum_{\text{成功贯穿}}\mu_\chi=O_b(E_1).                    \tag{6}
$$
确实从该端数第 $j$ 个位置的先后秩在 $[j]$ 中均匀，所需事件概率至多 $\min(1,(b+1)/j)$。同一实际交段在给定的 $e$ 处只遇一个投影点，给定岸、上下方向和配对单位后，至多有一批归并。所选子树开行区间不交。即使出发方向由整份次序决定，也可把两端相加。取期望即证。

还没有把 (5) 中的对数用线性总数消掉。一个没有碰到端点的交段，也不能仅由相交次序计入 (6)。

<a id="english"></a>

## English proof

Consider the intersection of two actual nontrue triangles inside the layer of a selected subtree. Charge a rim by the weighted visitor bound, and either graph by the square of its visitor weight. On the upper graph charge the particular leaf met. Otherwise the actual intersection continues to both lateral red sides, since the two graphs coincide on the blue sides. The artificial diagonal inside the lower graph is immaterial. This gives (1).

Select full subtrees at the first nodes with $x_B\le A(1+\log(2+i_o))$. The exponential bounds of Note 937 absorb the cubic cost on the remaining exceptional steps, including the repeated endpoint by the excess estimate there. For selected roots, the rim times visitor term in (1) is paid by the root rim squared times the number of leaves and by the sum of the leaf squares. The tree widths do not decrease on descent. Each ordinary price now costs at most the cube of a double logarithm in its width. Apply the prefix-record estimate with the concave majorant $(2+\log t)^3$ to obtain (2) and (3).

Finally split each actual pair segment at true triple intersections. From a fixed end of each remaining interval, the chance that its $j$-th red contact is among the first $b+1$ insertions on that prefix is at most $(b+1)/j$. This proves (6) for traversals that actually reach one of these ends with bounded earlier rank.
