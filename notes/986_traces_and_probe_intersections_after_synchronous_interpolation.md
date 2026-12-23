# 986　连续中间面留下的实际截片、原边和相交对

2026-12-23 · [连续插值](985_a_priced_continuous_separator_on_the_unpunctured_true_atlases.md#main) · [原计数](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#main) · [English proof](#english)

<a id="main"></a>

## 1　把全部中间棱柱作为闭障碍

在 985 中可任意选择是否固定纯标记边的真命中。$M_\Delta$ 即使降维也保留。对每个 $R\subseteq H\subseteq L$，令
$$
  O_H=B_0^\circ\setminus\left(\bigcup_\Delta M_\Delta\ \cup\
                                      \bigcup_{j\in H}T_j\right).
$$
$B_0$ 是外框。按 632 定义 $a_i(H)$，在实际三角形 $T_i$ 上画全部中间体的截片边界、其本身边界和与 $H$ 真面的交段，计平面图规模。线段和点也画，重合部合并。$a_{ij}(H)$ 和 $a_e(H)$ 分别计实际相交段及实际原边在 $O_H$ 内的连通段数。涉及 $H$ 中待测标签的项按零计。写 $W=\sum_i\mu_i$，$M=\sum_{\{i,j,k\}\ {\rm 实交}}\mu_i\mu_j\mu_k$。

**定理 1。** 每份抽样同时有
$$
\begin{aligned}
 \sup_H\left\{\sum_i\mu_i\left(a_i(H)+\sum_{e\subset T_i}a_e(H)\right)
                     +\sum_{i<j}\mu_i\mu_j a_{ij}(H)\right\}
      &\le C\left(1+W^2+M+\sum_\Delta(1+\omega(M_\Delta))^2\right).
                                                               \tag{1}
\end{aligned}
$$
右侧期望 $O(N)$。于是允许再取一份条件独立的实际探测面，逐标签概率至多 $C_0\mu_i$。在整份 $O_H$ 中，新面片、相交段及实际三重交的排列规模期望仍为 $O_{C_0}(N)$。特别可取未固定纯标记边的版本，同时保留 985 中 $O(1+|R|)$ 的内部峰界。

<a id="trace"></a>

## 2　退成片或线的中间体也不造成横穿开销

先在 $T_i$ 上只画中间体截痕。每只截痕是常复杂度凸集。若属于同一只 $Q$，投影后各自包含在其红三角形内，这些三角形内部不交。沿一条共同边的接触可以是点或共线段。两只截痕的边不能在双方的相对内部横穿，否则同一条分隔直线两侧的两个凸集都得沿该分隔线包含穿点两边的短段，排除了横穿。只有共同顶点的情形同样由分离得到。

不同格 $Q$ 的满维开部也有平面分离。若分隔平面不含 $T_i$ 的支撑，限制到 $T_i$ 即得相同结论。两闭格若共享面，该面所在平面只可能是竖墙、真面或框面，不含非真标签的整个支撑。更一般地，在 $T_i$ 支撑面上，两格的截面只要都是二维的，就有不交的平面内部，因为该支撑不同于每个格面支撑。可直接作平面分离。若一只截面不是二维，则为空或点，理由同 632 §2。出现线段而没有二维截面会要求该支撑面包含格棱。两竖支撑形成竖棱，一真面与竖面形成的棱以及两真面形成的棱都由一般位置排除。这里用的是 $Q$ 的棱，对选高后的 $M_\Delta$ 并未作一般性假设。

因此所有分段只需按原有端点与原有线段数计。更明确地说，在各原端点处切开经过的开段，若有两种不同方向的开段通过就有相对内部横穿，已排除。故每个端点至多打断一种方向的合并开段。合并共线段、保留需要的点，再用平面图边数界，规模是
$$
           O(1+\#\{\Delta:T_i\cap M_\Delta\ne\varnothing\}).
$$
不要求一只中间体有三维内部，亦未将其切割后的两侧网格互相叠加。

<a id="count"></a>

## 3　相交对、原边与二次抽样

令 $d_{ij}$ 数实际相交段触及的中间体。一个闭凸体至多去掉一段，第三真面至多去掉一点。所以
$$
\begin{aligned}
 a_{ij}(H)&\le1+d_{ij}+
                     \#\{h\in H:T_i\cap T_j\cap T_h\ne\varnothing\},\\
 \sum_{i<j}\mu_i\mu_j d_{ij}
       &\le \tfrac12\sum_\Delta \omega(M_\Delta)^2 .
\end{aligned}
$$
上式第一行只对 $i,j\notin H$ 使用。每条原边也只须付 $1+|H|$ 加其遇到的中间体数。将 $H$ 的截段加入 §2，彼此相交付一次实际三重交，与中间体截痕的相遇按 $d_{ij}$ 付，沿边重合只需登记重合段的端点。原截痕有界复杂度。$H$ 内每一标签权至少一，故得 (1)。$L$ 的各标签独立以至多 $2p$ 的概率入选，所以 $\mathbb E(W^2+M)=O(N)$。其余用 985 的指数矩。

最后按 [632 §4](632_linear_weighted_trace_complexity_in_the_entire_remaining_domain.md#sample) 额外抽样。新面在叠加前的平面图、实际相交段的截断和各张面上的实际三重交分别用 (1) 的一次权、二次权与 $M$。给定首轮资料后再取期望即可。$\square$

这是**整份余域**的结论。若再把一条没有被任何中间体截断的实际交段切成很多段，(1) 不会自动支付这些新段。这里也未把零厚度的接触点从上下参数曲面中删去。

<a id="english"></a>

## English proof

Remove the closed middle prisms of Note 985, including degenerate ones, and any real set $R\subseteq H\subseteq L$. On a nonreal triangle draw all middle sections, their point and segment degeneracies, and the traces of $H$. Bound the complexity of this drawing and count the components of actual edge and pair segments in the remaining open set as in Note 632.

Within one parent cell the projected middle sections lie in red triangles with disjoint interiors. Their edges cannot cross at two relative interior points, by planar separation. For different parent cells, their planar sections have disjoint interiors because the test plane is distinct from all parent facet planes. A lower-dimensional parent section is at most a point, since the test plane contains no parent edge in general position. This requirement concerns parent cells only. At any old endpoint at most one direction of an open merged segment can pass through it. Hence collinear merging and splitting at old endpoints cost linear size, also for degenerate middle prisms.

Each convex prism removes at most one interval from any actual pair segment, and a third face removes at most a point. The weighted count of pair contacts with prisms is bounded by half the sum of squared prism weights. Edges cost at most one plus the number of faces of $H$ plus the number of prisms met. Inserting the traces of $H$ in the drawing costs actual triples and pair contacts since each prism section has bounded complexity. Each member of $H$ has weight at least one. This proves (1), with expectation $O(N)$ by Note 985 and independence of the first labels. A conditionally independent additional sample at rates at most $C_0\mu_i$ has the claimed expected arrangement size by linearity for single traces, components of pair segments and actual triples. Further artificial cuts can subdivide these same segments repeatedly and are not covered by (1).
