# 534　两种分割次数的零冲突上界不再有全局边界乘子

2026-12-18 · [English proof](#english) · [四边形合并](533_contracting_the_quadrilateral_faces_between_marked_seams.md#main) · [永久切口](463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#main) · [两种次数](521_two_polynomial_partitions_and_permanent_cuts_through_slits.md#main) · [名单外计数](524_inner_zone_bounds_for_lateral_switches_and_a_two_degree_cutting_criterion.md#cut)

<a id="main"></a>

## 1　少数拼合与不通外框的分支

沿用 463 的三维一般位置、上端与翻转后的下端、普通横穿和红小段。对 $n$ 张真三角形、$m$ 个有公共点的三元组、$X$ 个普通横穿，写
$$
                 N=1+n^2+m,\qquad L=\log_2(4+X/N).
$$
在两端分别取要保留的一批普通横穿，其余合计 $E$ 个。对每端和每张三角形 $T$，画含三边及全部真交段的有限平面直线图 $B_T$，可加额外直线切口。在真交段上取闭拼合区间。每条区间在两张真面使用同一段，开部含要保留的相应横穿，整条区间都远离三重交、交段端点和其他切口。区间两两分离，允许在原线的直行分点上通过。按 337 的原有配对确定每侧使用的岸。写

* $g$ 为两端的拼合区间数，每条区间在两张真面上合计一次；
* $h$ 为各 $B_T$ 不通各自外框的分支数之和；
* $Z$ 为两端都是保留横穿、但开部遇到额外切口的红小段数。

假设每个保留横穿都在拼合区间的相对内部。则自由零冲突四面体分割数满足
$$
             \boxed{\tau_0=O\big(N+E+Z+(g+h)L\big).}              \tag{1}
$$
图 $B_T$ 只用于作证，费用中没有其边数，更没有按未选的真交段切开后形成的全体面周长收费。特别是允许 $g+h=o(N)$ 而图的边数为 $\Omega(N)$。

<a id="red"></a>

## 2　证明

**先确定连线。** 对同一端，在每张 $T$ 内只画两端都是保留横穿、开部又不遇额外切口的红小段。这里和 463 一样，只用原格边，尚未画格内对角线。按 464 第 4 节，每条这样的开段只在一张真面上，沿一条 $P_e\cap T$ 走，不遇任何真实交段。两个端点必在两条不同的拼合区间上，因为直线不能横穿同一支撑两次。

同一真面同一端的这些开段彼此不交。真面开片上每点只有一个紧邻的相应间隙，红图已经在所有格边顶点处断开。取几何图边一次，沿边的两格不另画一份。每个普通横穿是红线穿过一条两岸已配对的真折棱，故在一张真面上只有一条红小段从这里离开，且从指定岸离开。这样端点也不共用。若按两格的旗标计数，重数有绝对上界。

**缩小保留区域。** 在每张真面上应用 533，以拼合区间为标记段，以上述红小段为连线。无标记段的真面不留任何区域。合计标记段数是 $2g$。沿各区间原来的两岸接回矩形窄带，端点处分开必要的扇区。所得多边形子曲面 $Q$ 满足 463 的要求。所用二维片位于真实面内且无重叠，区间开部有完整内邻域，其余所有外露边都作为切口。每条拼合区间两岸各是一条完整直边，无须为中间的红横穿加入剖分顶点。

由 533，$Q$ 的边界直段数 $P$ 和与真实高度相容的剖分规模 $H$ 都是 $O(g+h)$。在各平面片中剖分即可，跨接缝保持所指定的边。第一同调秩 $\beta$ 由三角剖分边数控制，也是 $O(g+h)$。所有保留横穿都在 $Q^\circ$ 中。即便某个端点不再有连线保证，这一点仍由窄带保证。

**未覆盖的次数。** 463 的内部以外的原交叠顶点角次数 $V=O(N+E)$。有特殊端点或遗漏横穿作端点的红小段合计 $O(N+E)$，这里用 190 的特殊角预算。其余红小段除已付的 $Z$ 外，由 533 至多再失去 $20g+2h$ 条的保证。因此 463 的
$$
                        J=O(N+E+Z+g+h).
$$
代入 463 式 (1)，用 $1+\log^*(2+L)=O(L)$ 以及该篇的对数与这里的 $L$ 相差常数因子，得 (1)。这一步仍可使用原来的通用填充定理。改变的是必须交给它的边界规模。$\square$

<a id="two"></a>

## 3　代入粗、细两张名单

完全采用 521 的保留条件及 $d,D,M_{\rm sep}$。取该篇第 2 节的拼合区间及第 3 节连接尖端后的图作 $B_T$。由该篇式 (3)、(4)，
$$
            g=O(n^2(d+1)/D+M_{\rm sep}),\qquad
            h=O(n(d+1)^3+n^2/d).
$$
新增切口不会遇到受保护的路径。两端保留的红小段若分给同一原端点，则整段受保护。若分给不同端点，每张 $e,T$ 表至多有一次，故 $Z=O(n^2)$。于是
$$
 \tau_0=O\left(N+E+
       \left(n(d+1)^3+n^2/d+n^2(d+1)/D+M_{\rm sep}\right)L\right). \tag{2}
$$
取 $d=\lceil L\rceil,\ D=d^2$，由 $X=O(n^3)$ 得到
$$
                  \boxed{\tau_0=O(N+E+M_{\rm sep}L).}             \tag{3}
$$
这一步取消了 521 式 (2) 乘在 $N$ 上的 $W$，对任意给定的保留表成立。无需先证内区线性。

<a id="scope"></a>

## 4　一般输入还需付什么

用 $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$。按 524 同时检查两种次数下的就近性，$Y$ 为普通横穿中不能从原边沿竖线直接看见的数量。结合 516 和 524 得
$$
      \tau_0=O\left(
        N+n^2\mathcal A(\min\{n,d^2\})
        +\min\{Y,n^2\Psi(n)\}+M_{\rm sep}L\right).                 \tag{4}
$$
若某个次数大于 $n$，可用一般三阶界。式 (3) 中的 $E$ 也可由具体几何直接估计。例如 $E=O(N)$ 且 $M_{\rm sep}=O(N/L)$ 就足以得到零冲突端的目标。

$\mathcal A(d^2)$ 仍可能无界。这一项来自按有限个弧段合并时遗漏的横穿，与通用填充定理的边界项来源不同。即使 $m=0$ 且 $\Psi=O(1)$，单由 (4) 还不能得到精确二次上界。一般分隔三重交和任意冲突门槛也没有在此解决。

<a id="english"></a>

## English proof

Use both endpoint atlases, ordinary crossings and elementary red segments of Note 463. Write $N=1+n^2+m$, with $m$ the number of intersecting triples, and $L=\log_2(4+X/N)$ for $X$ ordinary crossings. Retain some crossings, missing $E$ in all. On each triangle $T$ in each atlas draw a finite plane straight-line graph $B_T$ containing the frame and all true intersection segments, with optional extra cuts. Select disjoint closed gluing intervals on true intersection segments, using the same interval in both triangles. They avoid triple points, intersection endpoints and extra cuts. Every retained crossing is in the relative interior of a selected interval. The banks are prescribed by the true pairing of Note 337.

Count $g$ intervals over the two atlases, once for both incident triangles together. Sum the numbers of components of $B_T$ disjoint from their frames to obtain $h$. Let $Z$ count elementary red segments with both ends retained whose open parts meet extra cuts.

**Theorem.** The free zero-conflict tetrahedral subdivision number satisfies
$$
                     \tau_0=O\big(N+E+Z+(g+h)L\big).
$$
The graphs serve as certificates. Their total edge count does not enter this estimate.

**Proof.** In each triangle and each atlas take the elementary red segments with both ends retained and with open parts missing the extra cuts. Use the original cell edges before adding interpolation diagonals. By §4 of Note 464, each open segment lies in a single true triangle, follows a section line and misses all true intersections. It connects two distinct marks because a line cannot cross the same support twice.

These segments are disjoint on this sheet. An interior point of a true face has a unique immediately adjacent gap on the indicated side, and red edges are already split at all vertices. Use each geometric edge once. At an ordinary crossing the red line passes from one paired bank to the other, so just one elementary edge leaves the crossing on the given triangle, on the designated bank. Counting flags instead only introduces constant multiplicity.

Apply Note 533 with these connectors and the $2g$ copies of the gluing intervals. Keep nothing on unmarked triangles. Reattach the narrow collars using the prescribed pairing, separating endpoint sectors where needed. The resulting polygonal subsurface $Q$ has disjoint open patches and complete interior neighbourhoods along the open seams. Its exposed sides are cuts. Each bank is a full straight interval, requiring no subdivision at the designated red crossings. Thus the boundary size $P$ and height-compatible triangulation size $H$ are $O(g+h)$. The triangulation also bounds the first Betti number $\beta$ by $O(g+h)$.

All retained crossings are interior, whether or not their incident connectors were guaranteed. Hence $V=O(N+E)$ in Note 463. At most $O(N+E)$ red segments have special or missed endpoints, by the special-angle budget of Note 190. Beyond the $Z$ exceptions at most $20g+2h$ further connectors lack an interior guarantee, giving $J=O(N+E+Z+g+h)$. Substitute in (1) of Note 463 and use $1+\log^*(2+L)=O(L)$, with comparable logarithms. The improvement is in the boundary size supplied to the general filling theorem. $\square$

**Two partitions.** Under the retention conditions of Note 521, use its intervals and its graphs after connecting the tips. Equations (3) and (4) there give
$$
          g=O(n^2(d+1)/D+M_{\rm sep}),\qquad h=O(n(d+1)^3+n^2/d).
$$
The extra cuts avoid the protected paths. If both ends of a retained red segment are assigned the same original endpoint, the whole segment is protected. At most one change of assignment per section and triangle gives $Z=O(n^2)$. Thus
$$
 \tau_0=O\left(N+E+
       \left(n(d+1)^3+n^2/d+n^2(d+1)/D+M_{\rm sep}\right)L\right).
$$
Taking $d=\lceil L\rceil$, $D=d^2$ and using $X=O(n^3)$ yields
$$
                      \boxed{\tau_0=O(N+E+M_{\rm sep}L).}
$$
This removes the factor multiplying $N$ in (2) of Note 521 for any such retained table, independently of the inner-zone question.

With both proximity tests as in Note 524, let $Y$ count ordinary crossings lacking direct vertical visibility from the original edge. Notes 516 and 524, with the general third-order bound for degrees above $n$, give
$$
      \tau_0=O\left(
        N+n^2\mathcal A(\min\{n,d^2\})
        +\min\{Y,n^2\Psi(n)\}+M_{\rm sep}L\right).
$$
Here $\mathcal A(x)=1+\alpha(\lceil x\rceil+2)$. The degree term from combining arc pieces may still be unbounded even if there are no triple intersections and $\Psi=O(1)$. Separating triples and general conflict budgets also remain open. A direct estimate $E=O(N)$ together with $M_{\rm sep}=O(N/L)$ would suffice at the zero-conflict endpoint.
