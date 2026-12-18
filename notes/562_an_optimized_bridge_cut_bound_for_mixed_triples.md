# 562　混合三重交的费用可以在带权图上选择

2026-12-18 · [English proof](#english) · [桥图](560_a_straight_subsurface_with_no_internal_fold_vertices_and_few_branches.md#graph) · [局部填充](561_local_fillings_by_the_shorter_of_chord_length_and_switch_density.md#main) · [原上界](558_fixed_degree_linear_zones_and_a_smaller_spatial_subdivision_bound.md#spatial)

<a id="main"></a>

## 1　把切断一座桥的代价保留下来

取 540 任一深度 $k$ 的选择，两端合计，用 559 的 $D=B_k+v_*$，遗漏数 $E$，$N=1+n^2+m$，$X$ 为普通横穿总数，$L=\log_2(4+X/N)$。取 560 的图 $G$，其 $g$ 个顶点各为一条标记段。令 $x_v$ 为标记段 $v$ 上选定横穿数，$z_e$ 为桥 $e$ 内通过的受保护连线数，桥两条外缘的连线不计。只有那两条外缘的桥可取 $z_e=0$。

给任一边集 $F$，去掉其中的桥，仅保留标记段的窄带和其余桥。对 $G-F$ 的连通分支以及对应区域同记 $U$。令 $g_U$ 为其图顶点数，$x_U=\sum_{v\in U}x_v$，$d_U,\kappa_U$ 如 561。取
$$
 \lambda_U=\log_2\left(4+\min\left\{\kappa_U,\frac{x_U}{g_U+d_U}\right\}\right),
 \qquad \omega_U=1+\log^*(2+\lambda_U).
$$
定义
$$
 \Phi(F)=\sum_{e\in F}z_e+
     \sum_{U\in\pi_0(G-F)}\min\{g_U\omega_U,\ d_U\lambda_U\}.
$$

**定理 1。** 对三维一般位置输入有
$$
       \boxed{\displaystyle
       \tau_0=O\left(N+E+D L+\min_{F\subseteq E(G)}\Phi(F)\right).}     \tag{1}
$$
其中 $E(G)$ 仅表图边集。允许把 $\kappa_U$ 换成 $g_U$，所得界只需图、各标记段和桥的权。事实上每条真折棱只横穿至多一次。内点权 $d_U$ 可预先分配给各顶点盘和保留桥，见下一节。

<a id="boundary"></a>

## 2　接触边界的次数也受控

每座保留桥在一张真面开部，其两条横边为两条完整的原红小段，直达两岸。横边开部不碰其他原红边。把每只端盘缩得足够窄，盘内只遇到**确实到达该标记段**的原红边。沿标记段接触处的局部图仅为有限条直射线，在折棱两侧分别看即可。标记段端点选在所有事件外。可以让碰到盘的红边只从接点向外走到盘的长边，途中不遇其他红顶点。若一个接点就是原红顶点，保留其各自的短射线。每条射线在盘和桥相接时也只产生常数次局部边界接触。这里还可用到原格图的方向与横截条件，真折棱开段上没有沿它走的墙边。

不同桥在同一岸上附着区间分离。盘内接点沿射线若有对应的受保护连线并且所在桥保留，它在整个开连线及两端都有完整内邻域，不给边界接触。其余可能的接触、重合端点及角次数逐项列出。

* 桥的外缘和未用的连线，合计 $O(g+D)$。
* 特殊角、遗漏横穿以及 540 的例外红小段，合计 $O(N+E)$。
* 去掉的桥中原来受保护的连线，合计 $Z_F=\sum_{e\in F}z_e$。

这里不需把每条连线和非关联窄带逐对计费。确实不碰标记段的闭边与该段距离为正。若碰到标记段的一个接点，充分小的邻域内只有该接点的入射边。旧红小段在非例外开部位于一张面内，不会在中途再穿另一条标记段。由有限性可为所有 $F$ 同时选一次带宽。桥连入时按盘内长边截平，只在各自两端的附着处改变边界。于是
$$
             J+V+\sum_U c_U=O(N+E+Z_F).                            \tag{2}
$$
特别是桥外缘沿一条红边重合也只收其端点。除标记段上可能的原红顶点外，盘内没有原红顶点。桥横边的开部没有这类顶点，盘的截平线也可避开它们。因此每个 $d_U$ 是事先分到顶点盘和未删除桥开部的权之和。内点属于原图册的内部，不能是轮廓角。由 [309 第 2 节](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact) 的墙端及同步分点数，
$$
                 \sum_U d_U=O(n^2),\qquad \sum_U p_U=O(n+1).       \tag{3}
$$
后一项也直接来自 335 的原顶点固定数。

<a id="proof"></a>

## 3　按局部代价取小

写 $b'_U=\sum_{v\in U}(\deg_{G-F}(v)-2)_+$。由 560，
$$
   \sum b'_U=O(D),\quad j_U\le b'_U/2,\quad
   g_U\le P_U=O(g_U+b'_U).
$$
最后一式由折棱端点和盘桥数直接得到。令 $R_U,\ell_U,w_U$ 如 561。于是 $\sum R_U=O(N+E+Z_F)$。把式 (1) 的局部代价与 561 比较，需要两次截断。

* $\sum(p_U+j_U+b'_U)\ell_U=O(N+D L)$。确实 $p_U$ 合计 $O(n+1)$，$\ell_U=O(\log(2+g))=O(\log(2+n))$。又 $b'_U=O(P_U)$，因为每座桥在端盘外有两条不同的外露横边，每条给一条边界段，必要时按这些端点分段。故 $b'_U=O(R_U)$。由 $\log_2(1+y)\le y/\ln 2$ 得
$$
             \sum_U R_U(\ell_U-L)_+
                   \le \frac{\sum_U X_U}{(\ln 2)(4+X/N)}
                   =O(N).
$$
* $X_U$ 中除 $x_U$ 外只有遗漏横穿，合计至多 $E$。而 $R_U\ge g_U+d_U$，故 $\sum R_U(\ell_U-\lambda_U)_+=O(E)$。迭代对数的相邻跳点在此范围相距至少一，所以 $w_U\le\omega_U+O(1+(\ell_U-\lambda_U)_+)$。

代入 561。在 $P_Uw_U$ 内先分出 $O(b'_U\ell_U)$，再对两种局部费用取小。以上截断分别吸收超出 $L$ 和 $\lambda_U$ 的部分，得 (1)。$\square$

<a id="limits"></a>

## 4　哪些输入可以直接获益

用 [543 的平衡深度](543_an_unrestricted_triple_count_in_the_reduction_to_fixed_degree_inner_zones.md#balance) 和 558，有 $DL=O(N)$、$E=O(n^2\mathcal A(L))$，其中 $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$。混合三重交项现在只要控制 $\min_F\Phi(F)$。例如以 $O(N)$ 总权切桥后，对每一分支，只要下列三项中任一项有统一常数界，就没有额外的混合三重交损失。

1. 一只原格内的最大横穿数 $\kappa_U$。
2. 选定横穿密度 $x_U/(g_U+d_U)$。
3. 内部顶点量与标记段数的加权比 $d_U\lambda_U/g_U$。

可在不同分支使用不同项。取 $F=\varnothing$ 并只用 $g_U\omega_U$，按上节截断也可恢复 $O(N+E+DL+t(1+\log^*(2+L)))$，这里 $g=O(D+t)$。所以新式在带有很多短分支、少数内部红顶点或廉价断点的输入上才需要细算。

这仍是充分上界。图上分叉少本身不能控制它。若存在几何输入使所有选择都很贵，还须另证不可用别的填充分割。

<a id="english"></a>

## English proof

Use any depth $k$ in 540, $D=B_k+v_*$ from 559, $E$ omitted switches, $N=1+n^2+m$, $X$ ordinary switches and $L=\log_2(4+X/N)$. In the graph $G$ of 560 on $g$ marks let $x_v$ count selected switches at mark $v$. Let $z_e$ count protected links through the interior of bridge $e$, excluding its two extreme links.

Remove any set $F$ of bridges, keeping all mark collars. Identify each component $U$ of $G-F$ with its corresponding region. Let $g_U$ count its graph vertices, $x_U=\sum_{v\in U}x_v$, and use $d_U,\kappa_U$ of 561. Set
$$
 \lambda_U=\log_2\left(4+\min\left\{\kappa_U,\frac{x_U}{g_U+d_U}\right\}\right),
 \qquad \omega_U=1+\log^*(2+\lambda_U),
$$
$$
 \Phi(F)=\sum_{e\in F}z_e+
     \sum_{U\in\pi_0(G-F)}\min\{g_U\omega_U,\ d_U\lambda_U\}.
$$

**Theorem.** In spatial general position,
$$
                \tau_0=O\left(N+E+D L+\min_{F\subseteq E(G)}\Phi(F)\right).
$$
One may replace $\kappa_U$ by $g_U$ since a straight segment crosses each fold at most once. This version uses only graph weights.

**Boundary contacts.** Each bridge has two extreme sides that are original elementary red edges up to their contacts with the banks. Their open parts contain no other red vertices or crossings with red edges. Make every collar so thin that it meets only red edges actually incident to the corresponding mark. Each contact has a neighborhood consisting of short straight rays on each side separately, ending on the long sides of the collar, with no intervening red vertices. A red vertex on a mark contributes its incident rays. The mark ends avoid all events. No wall edge runs along an open marked fold by the transversality conditions. Finiteness allows a single choice for all $F$.

The bridge attachments on a given bank are separated. Each ray has only constantly many possible local boundary contacts. A protected link on a retained bridge has full interior neighborhoods all the way through, including both contacts. The remaining incidences come from the extreme and unused links of 560, totaling $O(g+D)$, the special corners, omitted switches and exceptional red edges of 540, totaling $O(N+E)$, and the $Z_F=\sum_{e\in F}z_e$ formerly protected links on removed bridges. A nonincident closed red edge stays away from a sufficiently thin collar, and a nonexceptional open elementary edge cannot cross another mark partway along it. Trim each bridge along the inner long sides of the two collars. Contacts where an entire side lies on a red edge count by endpoints. This proves
$$
                       J+V+\sum_U c_U=O(N+E+Z_F).
$$
The trim lines avoid original red vertices. Apart from vertices on the marks the collars contain none, and the extreme open links contain none either. Thus $d_U$ adds preassigned weights on vertex disks and on open retained bridges. Interior original vertices cannot be silhouette corners. By the wall ends and synchronized subdivisions of 309 §2 and the fixed input vertices of 335,
$$
                        \sum d_U=O(n^2),\qquad \sum p_U=O(n+1).
$$

**Local costs.** Put $b'_U=\sum_{v\in U}(\deg_{G-F}(v)-2)_+$. By 560,
$$
 \sum b'_U=O(D),\qquad j_U\le b'_U/2,\qquad
 g_U\le P_U=O(g_U+b'_U).
$$
Here we count sides at fold ends and at bridge attachments. In particular $b'_U=O(P_U)$ since each retained bridge has two separately counted exposed extreme sides between its collars. Thus with the notation of 561 we have $\sum R_U=O(N+E+Z_F)$. Further,
$$
 \sum R_U(\ell_U-L)_+
 \le \frac{\sum X_U}{(\ln 2)(4+X/N)}=O(N).
$$
Since $\ell_U=O(\log(2+g))=O(\log(2+n))$, we obtain $\sum(p_U+j_U+b'_U)\ell_U=O(N+D L)$. Also $R_U\ge g_U+d_U$ and the sum of $X_U-x_U$ is at most $E$. Hence $\sum R_U(\ell_U-\lambda_U)_+=O(E)$. Consecutive thresholds of the iterated logarithm are at least one apart in this range, giving $w_U\le\omega_U+O(1+(\ell_U-\lambda_U)_+)$. Apply 561, first separating the $O(b'_U\ell_U)$ term from the boundary estimate, then taking the better of the two local costs. The two truncations absorb the increases above $L$ and $\lambda_U$, proving the bound. $\square$

At the balanced depth of 543 we have $DL=O(N)$ and $E=O(n^2\mathcal A(L))$ by 558, with $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$. The mixed-triple loss disappears whenever cutting bridges of total weight $O(N)$ leaves components on each of which at least one of $\kappa_U$, $x_U/(g_U+d_U)$ or $d_U\lambda_U/g_U$ is uniformly bounded. The choice can vary from component to component. Taking no cuts and using just the boundary estimate with the same global truncation recovers the bound with $t(1+\log^*(2+L))$ since $g=O(D+t)$. This is a sufficient criterion. A large minimum in this model would not be a lower bound for unrestricted subdivisions.
