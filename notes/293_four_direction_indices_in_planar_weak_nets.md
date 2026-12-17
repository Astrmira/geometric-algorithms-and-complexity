# 293　四个方向指标给出的平面一般凸集弱网下界

2026-12-17 · [English proof](#english) · [手册第 47 章第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [三指标构造](272_two_quadratic_coordinates_for_planar_weak_nets.md) · [格线模型与坐标位数](294_optimal_grid_growth_and_bits_for_four_indices.md)

<a id="main"></a>

## 1　结论

对实数 $R\ge2$，令 $f_2(R)$ 为在平面非空有限点集上取最坏情形时，所有凸集的最小弱 $1/R$ 网大小。点集不带权，刺点可取在平面任意位置。

**定理 1。** 对充分大的 $R$，
$$
 \boxed{\displaystyle f_2(R)=\Omega\!\left(
                  R\,\frac{(\log R)^4}{(\log\log R)^3}\right).}
 \tag{1}
$$
可以取与右边同阶的整数点集，无三点共线，且只使用有限多个凸多边形查询。全体凸集的紧阶仍开放。

[Bukh、Matoušek 和 Nivasch](https://arxiv.org/abs/0812.5039) 给出了伸展格的下界。本文沿用 [272](272_two_quadratic_coordinates_for_planar_weak_nets.md) 中沿等差列取半数子集凸包的办法。新构造让平面曲线的切向速度在不同方向之间也有许多尺度。其关键是
$$
     a^2-b^2-c^2-(a+b+c)(a-b-c)=2bc .
 \tag{2}
$$
行列式里消失的 $a$ 仍出现在横向速度里。让 $a$ 同时携带一个很大的尺度和一个给其他三指标编号的小整数，使同一大尺度内不同编号的斜率也彼此分开。只分开曲率的大小还不够，因为刺点可以沿着一批近乎平行的切线移动。

<a id="directions"></a>

## 2　有很多长列的格盒

取整数 $h\ge4$，置
$$
 L=1+\lfloor\log_2 h\rfloor,\qquad
 D=h^4L,\qquad q=2D,\quad M_0=32qh^2.
$$
写 $[s]_0=\{0,\ldots,s-1\}$。取任意整数 $M\ge M_0$，令
$$
          G=[q]_0\times[M]_0^{11h},\qquad N=qM^{11h}.
$$
第一个坐标为 $x_0$。其余坐标分为以下几组，每行的指标独立取 $[h]_0$ 中的值。

| 坐标 | 一个方向上使用的分量 |
|---|---|
| $u_{\ell,d}$，$0\le d<2$ | $n$ 的第 $d$ 个数字 |
| $u'_{\ell,d}$，$0\le d<4$ | $n^2$ 的第 $d$ 个数字 |
| $x_i,x'_i$ | $t,t^2$ |
| $y_j,y'_j$ | $t,t^2$ |
| $z_k$ | $t$ |

方向 $v=v_{\ell i j k t}$ 由 $\ell,i,j,k\in[h]_0$ 和 $t\in\{2^u:0\le u<L,\ u\in\mathbb Z\}$ 指定。令
$$
                e=i+hj+h^2k,\qquad n=e+1.
$$
数字以 $h^2$ 为底，从最低位开始，补足前导零。因 $1\le n\le h^3$，两位和四位分别足够。第零分量为一，表中未选中的分量为零。诸方向互异且不平行。固定四指标后，方向向量是 $t$ 的至多二次多项式。

每个方向取所有 $p+sv\in G$，$s\in[q]_0$，$p_0=0$ 的完整列。不同的起点在同一方向上给不同平行线。每个方向至多使十一条非零编号坐标变化，每步至多 $h^2$，故完整列数至少
$$
                 (1-1/32)^{11} N/q\ge N/(2q).
 \tag{3}
$$

<a id="map"></a>

## 3　把速度和弯曲分开

取 $H=2^{64\lceil\log_2 h\rceil}$，写
$$
 A_\ell=H^{(\ell+1)h^3},\qquad B_i=H^{-i},\qquad
 C_j=H^{-hj},\qquad G_k=H^{-h^2k}.
$$
定义线性形式
$$
\begin{aligned}
 A&=\sum_{\ell,d} A_\ell h^{2d}u_{\ell,d},&
 A'&=\sum_{\ell,d} A_\ell^2 h^{2d}u'_{\ell,d},\\
 B&=\sum_i B_i x_i,& B'&=\sum_i B_i^2 x'_i,\\
 C&=\sum_j C_j y_j,& C'&=\sum_j C_j^2 y'_j,\qquad
 Z=\sum_k G_k z_k .
\end{aligned}
$$
撇号是第二组线性形式。对一个方向 $v$ 置 $a=n A_\ell,\ b=t B_i,\ c=t C_j$，则
$$
 (A,A',B,B',C,C',Z)(v)=(a,a^2,b,b^2,c,c^2,tG_k).
$$
定义两线性形式和两齐次二次式
$$
 S_0=A+B+C,\quad W_0=A'-B'-C',\qquad
 Q_1=-x_0 Z,\quad Q_2=-(A-B-C)Z .
$$
由 (2)，
$$
 S_0(v)Q_2(v)-W_0(v)Q_1(v)=2t^3H^{-e}.                \tag{4}
$$
取附近的一般线性映射 $(S,W)$，再令
$$
                 F=(S+\rho Q_1,\ W+\rho Q_2),
                 \qquad \rho>0 .
$$
在格盒的整个实凸包内，对任意 $p$ 记
$$
 s_v=dF_1(p)v,\quad w_v=dF_2(p)v,\quad
 m_v=w_v/s_v,\qquad
 \Delta_v=s_v Q_2(v)-w_v Q_1(v),\quad E_v=\Delta_v/s_v .
$$
先将线性形式取足够近，再将 $\rho$ 取足够小，可同时保证
$$
 \frac a2\le s_v\le 2a,\qquad
 |m_v-a|\le A_\ell/8,\qquad
 t^3 H^{-e}\le\Delta_v\le 3t^3 H^{-e}.                  \tag{5}
$$
事实上初始速度为 $a+b+c$，斜率为 $a-b-c+2bc/(a+b+c)$，距 $a$ 至多 $2h$，(4) 也留有严格余量。方向有限，实盒紧。因而
$$
      \frac{t^3 H^{-e}}{2n A_\ell}\le E_v
                       \le\frac{6 t^3 H^{-e}}{n A_\ell}.
 \tag{6}
$$

<a id="concurrence"></a>

## 4　同一刺点所遇的原列

可同时要求在**线性阶段**格点的像互异，同方向异列的像线不重合，不同方向的像线不平行，三条不同方向的像线若共点则原线已共点。前三项只需避开有限多个非零多项式的零集。最后一项可由 [265 引理 2](265_projecting_flat_queries_and_quadratic_moments.md#transfer) 得到，也可直接证明如下。

若三条不同方向的原线在某个投影开集内总投到共点的三线，避开平行情形，记交点为 $y$，三个原像为 $p_b$，各像线法向量为 $u_b$。沿投影 $T+\epsilon U$ 微分，交点及各原像参数都可微，因为只需解非奇异的两线相交方程和各线的单参数方程。于是
$$
                      u_b^\top y'=u_b^\top U p_b .
$$
取法向量的一个非零关系 $\sum_b\lambda_b u_b=0$，三个系数均非零。因 $U$ 任意，$\sum_b\lambda_b u_b p_b^\top=0$。关系空间一维，逐坐标得三个 $p_b$ 相同。故对原本不共点的三线，像线的共点行列式并非零多项式。

对每列取全列像点的闭凸包。线性阶段这些是线段。线性时为空的任何二重、三重交在足够小的 $\rho$ 下仍为空，由有限性与紧性可知。还保留点的互异性。因此若 $z$ 落在至少三个全列像凸包中，则这些原列的**实线段**全都经过同一个实点 $p$。确实，线性阶段每个三元组已有公共点，且每条线上的投影单射。固定其中两条原线，它们的唯一交点对所有三元组共同适用。特别地，此处各列的方向互异。两列及以下无需此结论。

<a id="mark"></a>

## 5　每个刺点总共只需标记 $O(q)$ 项

每列的每一个 $q/2$ 元子集的像凸包都作为查询。给定任意刺点 $z$，在各列上标记一些项，使命中 $z$ 的每个查询所选的项中都有标记。只在全列像凸包含 $z$ 时标记。这样的列若至多两条，全标即可。否则使用 §4 中公共的 $p$，并写
$$
                         (U,V)=(z-F(p))/\rho .
$$
对经过 $p$ 的一列，用 $p+\lambda v$ 表示列上各项。$\lambda$ 间距为一、绝对值至多 $q$，不要求为整数。任意表示 $z$ 的凸组合中，$\lambda^2$ 的加权平均值必为
$$
                  T_v=\frac{s_v V-w_v U}{\Delta_v}
                      =\frac{V-m_v U}{E_v}\in[0,q^2].           \tag{7}
$$
这是因为二次展开的一阶项正好在该行列式中抵消。因此标记 $|\lambda|\le\sqrt{T_v}$ 的项就够，至多 $1+2\sqrt{T_v}$ 项。

**第一轮，按 $\ell$。** 保留出现过的最大两个 $\ell$ 值，不足两个时全保留。**第二轮，在各保留的 $\ell$ 中按 $e$。** 分别保留出现过的最大两个 $e$ 值，不足两个时全保留。每次需要丢弃时，从本轮所保留的两个不同取值各任选一条列作参考。

在任一轮，对被丢弃的 $v$ 和任一参考 $v'$，有
$$
                        E_{v'}/E_v\le 12 h^6/H .                 \tag{8}
$$
由 (6)，除去系数 $12h^6$ 后的比至多为 $H^{e-e'}A_\ell/A_{\ell'}$。第一轮用 $e-e'\le h^3-1$，第二轮用 $e-e'\le-1$。两者都至多 $H^{-1}$。

将 $V-m_v U$ 按 $m_v$ 用两参考残差作仿射插值或外推。两个系数的绝对值均至多 $8h^3$。第一轮，最大 $\ell'$ 对应的参考斜率至少为 $7A_{\ell'}/8$，所有更低层的斜率至多 $(h^3+1)A_{\ell'}/H^{h^3}$，故系数甚至有常数界。第二轮，两个不同 $e'$ 的整数 $n'$ 相差至少一，由 (5) 斜率差至少 $3A_\ell/4$，所有斜率介于零和 $(h^3+1)A_\ell$ 之间。由 (7)–(8)，两轮被舍弃的列都满足
$$
               T_v\le 192 q^2 h^9/H<1/4 .
$$
最后用了 $q\le 2h^5$。每条这样的列至多有一个标记。

**剩余至多四组。** 固定 $\ell,e$ 就固定了四个指标。由方向的定义和微分的线性性，
$$
                     P(t)=s_v V-w_v U=c_0+c_1t+c_2t^2 .
$$
若恒为零则无须估计。否则把有两项非零且绝对值之比在 $[1/4,4]$ 中的二进 $t$ 单列。每对项至多五个值，合计至多十五个，各付 $\sqrt{T_v}\le q$。若还有其余 $t$，令 $t_0$ 为其中最小者。最大一项的绝对值超过其余各项绝对值的四倍，故
$$
 \sum_{d=0}^2 |c_d|t_0^d
       \le 3|P(t_0)|\le 9q^2t_0^3 H^{-e}.
$$
其余 $t$ 均有 $|P(t)|\le(t/t_0)^2\sum_d|c_d|t_0^d$，从而由 (5)
$$
 T_v\le 9q^2 t_0/t,\qquad
 \sum_{\text{本组}}\sqrt{T_v}\le
          \left(15+\frac{3}{1-2^{-1/2}}\right)q<26q .
$$
总标记数至多 $D+2\cdot4\cdot26q<256q$。这里计入每条列一次基础费用，舍弃列即使恰有一个标记也已经计入。

<a id="count"></a>

## 6　对所有门槛计数

对一个横截集 $Y$，每列上所有刺点的标记合起来至少覆盖 $q/2$ 项，否则其补集中有一个未被刺中的 $q/2$ 元子集。由 (3)，
$$
            256q|Y|\ge\frac{DN}{2q}\frac q2 ,
            \qquad |Y|\ge N/2048.                                \tag{9}
$$
这批查询的质量至少为 $q/(2N)$，给每个样本点 $2/q$ 的权重也得到总量 $2N/q$ 的分数横截。

令 $R_h=2M_0^{11h}$，这里 $M_0=32q h^2$ 随 $h$ 变化。给定充分大的 $R$，取 $R_h\le R<R_{h+1}$，再取
$$
                         M=\left\lfloor(R/2)^{1/(11h)}\right\rfloor .
$$
则 $M_0\le M=O(M_0)$，因为 $M_0(h+1)/M_0(h)$ 有界且 $M_0(h+1)^{1/h}$ 有界。又 $2M^{11h}\le R$ 且 $2M^{11h}/R\ge(1+1/M)^{-11h}=1-o(1)$。由 $\log R=\Theta(h\log h)$ 和 $q=\Theta(h^4\log h)$ 得
$$
        q=\Theta\!\left(\frac{(\log R)^4}{(\log\log R)^3}\right),
        \qquad N=\Theta(Rq).
$$
于是 (9) 证明 (1)。有限多个空的凸包交在充分小的扰动下保持，取一般位置有理扰动再统一缩放即可得到整点。更强的位数控制和保留二次映射的选择见[下一篇](294_optimal_grid_growth_and_bits_for_four_indices.md#bits)。$\square$

[整数与有理数复算](../experiments/verify_four_index_bending.py)检查了 2,643 个完整方向、41,668 组参考编号或尺度、140,576 个多项式步长对和 1,200 次凸组合反算。有限复算只用于检查公式。

**附带结论。** 对分数刺穿最优值至多 $R$ 的有限平面凸多边形族，整分间隙可达到 $\Omega((\log R)^4/(\log\log R)^3)$。这由上述分数横截和 (9) 直接得到。

<a id="english"></a>

## 7　Four indices in a lower bound for planar weak epsilon-nets

**Theorem.** For all sufficiently large real $R$, some set of $\Theta(R(\log R)^4/(\log\log R)^3)$ integer points in general position in the plane requires a weak $1/R$-net of size
$$
               \Omega\!\left(R\,\frac{(\log R)^4}
                                        {(\log\log R)^3}\right).
$$
The net points may be anywhere in the plane. A finite family of convex polygons suffices. This leaves a gap to the upper bound for general convex sets. For background see [Bukh, Matoušek and Nivasch](https://arxiv.org/abs/0812.5039). We use the half-subset queries of [Note 272](272_two_quadratic_coordinates_for_planar_weak_nets.md). Here an additional direction index varies the horizontal speed while canceling out of a determinant. An integer encoded together with its square separates the slopes within each speed range.

**Directions.** Fix $h\ge4$, $L=1+\lfloor\log_2 h\rfloor$, $D=h^4L$, $q=2D$, $M\ge M_0=32qh^2$ integral. Use $[s]_0=\{0,\ldots,s-1\}$ and $G=[q]_0\times[M]_0^{11h}$ of size $N=qM^{11h}$. The first coordinate is $x_0$. Directions are indexed by $\ell,i,j,k\in[h]_0$ and $t=2^u$ for $0\le u<L$. Write $e=i+hj+h^2k$ and $n=e+1$. A direction $v$ has first component one. Its other entries are as follows, all unused coordinates being zero.

* In positions $u_{\ell,d}$ for $d=0,1$ put the digits of $n$ in base $h^2$, starting with the least significant digit. In $u'_{\ell,d}$ for $0\le d<4$ put those of $n^2$. Leading zeros are allowed.
* Put $t$ in $x_i,y_j,z_k$ and $t^2$ in $x'_i,y'_j$.

All $D$ directions are distinct and pairwise nonparallel. For fixed $\ell,e$ they are vector polynomials of degree at most two in $t$. Take every full progression of $q$ points in direction $v$ starting at first coordinate zero. There are at least $(31/32)^{11}N/q\ge N/(2q)$ per direction since at most eleven other positions change, each by at most $h^2$ per step. Different progressions in the same direction are on distinct parallel lines.

**Quadratic map.** Set $H=2^{64\lceil\log_2 h\rceil}$, $A_\ell=H^{(\ell+1)h^3}$, $B_i=H^{-i}$, $C_j=H^{-hj}$, $G_k=H^{-h^2k}$. Use linear forms $A,A'$ decoding the digit blocks with coefficients $A_\ell h^{2d}$ and $A_\ell^2 h^{2d}$ respectively. Use $B,B'$ on $x_i,x'_i$ with coefficients $B_i,B_i^2$, similarly $C,C'$ on $y_j,y'_j$, and $Z=\sum_kG_kz_k$. Thus on $v$ their values are $a,a^2,b,b^2,c,c^2,tG_k$ where $a=nA_\ell$, $b=tB_i$, $c=tC_j$. Take
$$
 S_0=A+B+C,\quad W_0=A'-B'-C',\quad
 Q_1=-x_0 Z,\quad Q_2=-(A-B-C)Z.
$$
The identity $a^2-b^2-c^2-(a+b+c)(a-b-c)=2bc$ gives
$$
          S_0(v)Q_2(v)-W_0(v)Q_1(v)=2t^3H^{-e}.
$$
Choose a general linear map $(S,W)$ near $(S_0,W_0)$, then $\rho>0$ small, and let $F=(S+\rho Q_1,W+\rho Q_2)$. At any real $p$ in the box set
$$
 (s_v,w_v)=dF(p)v,\quad m_v=w_v/s_v,\quad
 \Delta_v=s_vQ_2(v)-w_vQ_1(v),\quad E_v=\Delta_v/s_v.
$$
Uniformly in $p,v$ require
$$
   a/2\le s_v\le2a,\qquad |m_v-a|\le A_\ell/8,\qquad
   t^3H^{-e}\le\Delta_v\le3t^3H^{-e}.
$$
There is strict slack initially since the slope is $a-b-c+2bc/(a+b+c)$, within $2h$ of $a$. Use compactness and the finite direction set. In particular
$$
                  \frac{t^3 H^{-e}}{2n A_\ell}
                 \le E_v\le\frac{6t^3 H^{-e}}{n A_\ell}.
$$

**Concurrences.** At the linear stage require distinct images of the grid points, distinct lines for parallel progressions, nonparallel images for distinct directions, and no new concurrence of three lines of distinct directions. Only the last condition needs justification. If three image lines concurred throughout an open set of projections $T$, denote the common point by $y$, its three preimages by $p_b$ and the image normals by $u_b$. Differentiating under $T+\epsilon U$ gives $u_b^\top y'=u_b^\top U p_b$. All intersection parameters are differentiable since the projected directions are pairwise nonparallel. Take a relation $\sum_b\lambda_b u_b=0$ with all coefficients nonzero. For arbitrary $U$ this gives $\sum_b\lambda_b u_b p_b^\top=0$. The relation space is one-dimensional, so all three preimages agree coordinate by coordinate. Thus for nonconcurrent lines the concurrence determinant is a nonzero polynomial. These finitely many exclusions can all be made at once.

At the linear stage, full progression hulls are segments. Keep all empty pair and triple intersections of these hulls empty when bending, possible by compactness and finiteness. Retain injectivity on the grid. If a point $z$ now belongs to at least three full hulls, all corresponding source segments contain a common real point $p$. Indeed every three had intersecting linear images, and by injectivity on each line their preimages meet. Fix two lines to obtain the same $p$ throughout. All directions at $z$ are distinct in this case.

**Marking.** Use the hulls of all $q/2$-subsets of each image progression as queries. Given $z$, mark entries on the progressions so every such subset whose hull contains $z$ includes a mark. Only progressions whose full hull contains $z$ matter. If at most two matter, mark them entirely. Otherwise take $p$ as above and write $(U,V)=(z-F(p))/\rho$. The points of each relevant progression are $p+\lambda v$, with $\lambda$ spaced by one and $|\lambda|\le q$. In any representation of $z$ by a convex combination on this progression the mean of $\lambda^2$ equals
$$
                 T_v=\frac{s_vV-w_vU}{\Delta_v}
                     =\frac{V-m_v U}{E_v}\in[0,q^2].
$$
This follows by canceling the first-order term in the exact quadratic expansion. Mark the at most $1+2\sqrt{T_v}$ entries with $|\lambda|\le\sqrt{T_v}$.

Retain only the largest two distinct values of $\ell$ present, then separately within each of these retain only the largest two distinct values of $e$ present. At a step discarding anything, choose one reference from each of the two retained values. For any discarded $v$ and either reference $v'$ at that step,
$$
                E_{v'}/E_v\le12h^6/H .
$$
Indeed after the factor $12h^6$ the ratio is at most $H^{e-e'} A_\ell/A_{\ell'}$. In the first step $e-e'\le h^3-1$ and $\ell'>\ell$. In the second $e'\ge e+1$ at the same $\ell$. Express $V-m_vU$ by affine interpolation or extrapolation from the two reference slopes. Both coefficients have absolute value at most $8h^3$. In the first step the largest reference slope is at least $7A_{\ell'}/8$ for the largest $\ell'$, with all lower slopes at most $(h^3+1)A_{\ell'}/H^{h^3}$. In the second the two reference slopes differ by at least $3A_\ell/4$ because their integer codes differ. All slopes there lie in $[0,(h^3+1)A_\ell]$. Thus $T_v\le192q^2h^9/H<1/4$ since $q\le2h^5$. Each discarded progression costs at most one mark.

At most four groups remain. In each, $\ell,e$ are fixed, so $P(t)=s_vV-w_vU=\sum_{d=0}^2 c_d t^d$. The zero polynomial costs no square-root term. Otherwise set aside all dyadic $t$ for which the absolute values of two nonzero terms are within a factor of four. There are at most five per pair, at most fifteen altogether, each costing $\sqrt{T_v}\le q$. If any other values remain let $t_0$ be their minimum. By dominance of the largest term,
$$
            \sum_d |c_d|t_0^d\le 3|P(t_0)|
                            \le 9q^2 t_0^3 H^{-e}.
$$
For $t\ge t_0$ the left side with $t$ in place of $t_0$ grows by at most $(t/t_0)^2$, hence $T_v\le9q^2t_0/t$. Summing the geometric series gives $\sum\sqrt{T_v}\le(15+3/(1-2^{-1/2}))q<26q$ per retained group. The total mark count is less than $256q$, including the base cost of one per progression.

**Counting.** The union of marks over a transversal $Y$ must cover at least $q/2$ entries in each progression. Otherwise some half-subset would be missed. Hence $256q|Y|\ge (DN/(2q))(q/2)$, or $|Y|\ge N/2048$. Fractional weights $2/q$ per point suffice, also giving an integrality gap of order at least $(\log R)^4/(\log\log R)^3$.

Choose $h$ with $R_h=2M_0(h)^{11h}\le R<R_{h+1}$ and $M=\lfloor(R/2)^{1/(11h)}\rfloor$. Then $M_0\le M=O(M_0)$ since $M_0(h+1)/M_0(h)$ and $M_0(h+1)^{1/h}$ are bounded. Also $2N/q\le R$ and $(2N/q)/R\ge(1+1/M)^{-11h}=1-o(1)$. Thus $\log R=\Theta(h\log h)$ and $N=\Theta(Rq)$ with $q=\Theta((\log R)^4/(\log\log R)^3)$. A sufficiently small generic rational perturbation preserves all empty subfamily intersections of these finitely many hulls, so every transversal after perturbation yields one before it by replacing each piercing point by a common point of the corresponding original hulls. Scale to integers. [Note 294](294_optimal_grid_growth_and_bits_for_four_indices.md#english) gives a quantitative version retaining the quadratic model. $\square$
