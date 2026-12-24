# 1187　五维的二维截面抽样，先对任意权重作划分，再取有限混合

2026-12-24 UTC · [所需截面](1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md#main) · [放松内体](1184_peeling_an_inner_polytope_with_one_order_for_total_size_and_every_line.md#main) · [直线界](1186_a_near_linear_size_filling_with_sublinear_line_cost_in_the_number_of_facets_in_dimension_five.md#main) · [English proof](#english)

<a id="main"></a>

## 1　区分逐份上界和逐平面期望

设五维简单有界满维多胞体 $P$ 有 $v$ 个顶点、$h$ 张面，指定其中 $g$ 张为旧面。若二维仿射平面 $L$ 遇 $P^\circ$，而 $P\cap L$ 不遇任何新面，称它为所需平面。记 $b_{\mathcal D}(L)$ 为 $L$ 进入的开单形数。

**定理 1。** 取 $\theta=1/100$。对任意 $0<\eta<\theta/8$，存在 $\delta>0$ 和一个有限支撑的划分分布。每份划分 $\mathcal D$ 都满足
$$
          |\mathcal D|\le C_\eta v h^\eta,\qquad
       \sup_{\dim L=1} b_{\mathcal D}(L)\le C_\eta h^{1-\delta}.
                                                                    \tag{1}
$$
此外，对每一所需平面 $L$ 有
$$
          \boxed{\mathbb E b_{\mathcal D}(L)
                      \le C_\eta (1+g)^2 h^{2-\theta/2}.}         \tag{2}
$$
不要求同一次选出的划分对所有平面都满足 (2)。任意三维截面则逐份由 $C_\eta h^{2+\eta}$ 控制，因为 1183 式 (1) 给 $v\le 2\binom h2$。

<a id="weights"></a>

## 2　任意有限份测试和权重

小 $h$ 可增大常数。若 $v\le h^{3/2}$，用 1186，全部大小已满足 (2)。下设 $v>h^{3/2}$。在任意有限组所需平面上给总质量为一的权重 $\mu$。

对每张平面 $L$，凸多边形 $P\cap L$ 的每个顶点至少有两个旧面在平面中给出独立紧约束，故至多有 $\binom g2$ 个顶点。把每个顶点用 $P$ 的至多六个原顶点作凸组合。记全部所用原顶点的并为 $U_L$，则
$$
             P\cap L\subseteq\operatorname{conv}U_L,\qquad
                       |U_L|\le6\binom g2 .
$$
在原顶点上放概率 $\nu$，即每份 $\mu(L)$ 均匀分到 $U_L$。于是对任何开半空间 $A$，
$$
       \mu\{L:P\cap L\cap A\ne\varnothing\}
                  \le 6(1+g)^2\nu(A).                           \tag{3}
$$
开半空间若遇凸组合，必含一位参与点。

按 1170 的半空间抽样，取 $t=h^\theta$，用 $O(t\log(2+t))$ 个原顶点击中 $\nu(A)>1/t$ 的每个开半空间。加权版可把有理权重按比例复制，应用无权存在性，再取逼近。原顶点集有限，可用同一子集的子列，严格超阈值在逼近中保持。补入六个仿射独立的原顶点，取凸包为 $K$。

这个 $K$ 所需的支撑数 $T$ 至多为 $h^{1/10}$，直接按旗标填充的单形数至多为 $h^{1/2}$。确实每张真面可取至多五个仿射独立点确定，旗标只取五个真面，故两项至多是所选点数的五次和二十五次幂的常数倍。对充分大 $h$ 足够。

<a id="shell"></a>

## 3　每个外层单形只对少量平面有贡献

对 $K$ 用 1184 的任意充分小严格外移和放松。从 1184 式 (1)，这批新增侧 $D_i$ 满足
$$
        \sum_i v(D_i)\le C(v+hT+T^2)\log(2+T)
                       \le C'v\log(2+h).
$$
在每只新增侧用 1186，取其中的额外指数为 $\eta/2$。因每块面数不超过 $h+T\le 2h$，外层单形总数至多 $C_\eta v h^\eta$。任一直线只遇 $O(\log(2+T))$ 只开新增侧，故在把直线指数的节省缩小一半后，连同 $K$ 的填充仍满足 (1)。

每只新增侧的开部都在一个漏掉样本的开半空间内。由 (3)，进入它的所需平面总权至多 $6(1+g)^2/t$。因此全外层的加权穿越数和内体的费用合计至多
$$
        C_\eta(1+g)^2 v h^{\eta-\theta}+h^{1/2}
                    \le C'_\eta(1+g)^2h^{2-\theta/2}.           \tag{4}
$$
按 1184 第 4 节取极限。对固定的 $K$，可以事先固定一份这样的划分，完全不需要知道 $\mu$。确实只要 $K$ 由某份合格样本生成，所有严格外移的开正侧均漏掉该样本。式 (4) 对每一份这样的外移成立，任意有限组测试的开命中在极限中只能减少。$K$ 的填充也预先固定。

<a id="finite"></a>

## 4　有限极小极大

只用原顶点子集生成 $K$，故固定 $P$ 只有有限份候选划分。对每份可行的 $K$ 按第 3 节固定一份，中心单形也计入。若没有所需平面，可直接用 1186。

把每张所需平面的开穿越数按候选划分列成向量。坐标数有限，且每一坐标为一致有界的整数，故只有有限种向量。各取一张代表平面，和候选划分组成有限矩阵。第 2–3 节对任意行权重给出一列，均值不超过 (4)。由有限极小极大定理，存在一个列分布，使每行的均值都不超过同一界。相同向量的全部平面自动继承此界。各列都逐份满足 (1)，证毕。$\square$

<a id="english"></a>

## English proof

Each eligible plane section is the convex hull of at most $\binom g2$ points. By Carathéodory it lies in the hull of a set $U_L$ of at most $6\binom g2$ original vertices. For a finite distribution on the planes, spread the mass of each row uniformly over $U_L$. Any open halfspace meeting its section contains a representative vertex. This proves (3).

Take a net of original vertices for this distribution at threshold $h^{-\theta}$ and complete it to full dimension. Its hull $K$ has at most $h^{1/10}$ facets and admits a direct filling of size at most $h^{1/2}$. When $v>h^{3/2}$ the outer gains of Note 1184 have total vertex count $O(v\log h)$. Fill each gain by Note 1186 with exponent $\eta/2$. All lines obey (1) because only logarithmically many gains are entered. The open positive side of each gain misses the net, hence the plane mass entering any of its simplices is at most $6(1+g)^2 h^{-\theta}$. This proves (4). Smaller chambers need only Note 1186.

For each possible core fix a limiting filling independently of the plane weights. There are finitely many cores and only finitely many integer vectors of visit counts across these fillings. Apply finite minimax on representative rows. The resulting distribution has the claimed pointwise expectation for every eligible plane, while size and line bounds hold for each outcome.
