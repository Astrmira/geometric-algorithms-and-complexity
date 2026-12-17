# 300　两种横向尺度下的稳定插值

2026-12-17 · [English proof](#english) · [三个位置的组合引理](299_three_roles_in_bounded_depth_recovery.md#main) · [平面弱网应用](301_planar_weak_nets_without_horizontal_spread.md#main)

<a id="main"></a>

## 1　斜率误差如何控制高度误差

沿用 [299 定理 1](299_three_roles_in_bounded_depth_recovery.md#main) 的 $a,p,r,m,N,J,D$ 及稀疏性 (1)，暂不指定三个位置。每行恰有 $m$ 个标号，标号 $u$ 的坐标为 $(x_u,y_u)$，各行内横坐标互异。全体非零横距的绝对值占至多 $r^{o(1)}$ 个二进区间 $[2^j,2^{j+1})$。没有对区间之间的距离作限制。

假设 $\tau>0$，对每行 $L$ 存在斜率 $s_L$，使
$$
 \left|\frac{y_u-y_v}{x_u-x_v}-s_L\right|
           \le \frac{\tau}{w_L}\quad(u,v\in L,\ u\ne v),\qquad
                 w_L=\max_{u,v\in L}|x_u-x_v|.
 \tag{1}
$$
**定理 1。** 存在固定 $\nu>0,T'$，用至多 $r^{a-\nu}$ 个标号的真实高度作为种子，通过深度至多 $T'$ 的二点插值或外推，能为一批标号 $U$ 各给出一个估计 $\widehat y_u$，满足
$$
   |\widehat y_u-y_u|\le O(\tau),\qquad
   |U\cap L|\ge (1-o(1))m\quad\text{除 }o(J)\text{ 行外}.
 \tag{2}
$$
每步使用实际标号的横坐标。一个估计涉及的横坐标和种子高度个数有固定上界。种子及推导的选择只要求存在。常数不依赖横距的最大最小比。

单纯把两点间的竖向误差控制在 $\tau$ 内，再从横距 $d$ 外推到横距 $W$，可能付出 $W/d$。这里先给靠近的两个位置保留 $\tau d/W$ 的精度。证明要保证同一推导在不同行之间传递时始终维持这种精度。

<a id="patch"></a>

## 2　给一行选择三个位置

令 $\gamma=1/\log(2r)$。按横坐标排序，去掉两端各 $\lfloor\gamma m\rfloor$ 个标号，留下的标号称为中段，跨度为 $w_*$。我们证明每行可选出二进数 $d,W$、三个大小至少 $m r^{-o(1)}$ 的互不相交子集 $L_1,L_2,L_3$，使

* $0<d\le W\le w_L$，$w_*\le 2W$；
* 第一个、第二个位置的并的横向直径至多 $4d$，不同位置的两点若分别来自这两个位置，横距至少 $d/2$；
* 第三个位置到前两个位置中任意一点的横距均在 $[W/4,4W]$；
* 中段和三个位置的并的横向直径至多 $8W$。

**证明。** 从左右删去部分各取一个标号，再任取一个中段标号，共有 $m^3 r^{-o(1)}$ 种三元组。将三个标号按横坐标排序，选相邻横距较小的一对为 $u,v$，另一点为 $z$，次序相同时先取左对。按较近一对的位置、较小横距的二进尺度 $d$、三点总跨度的二进尺度 $W$ 分组。某组仍有至少 $\alpha m^3$ 个三元组，$\alpha=r^{-o(1)}$。反射后可设 $x_u<x_v<x_z$，$x_v-x_u\in[d,2d)$，$x_z-x_u\in[W,2W)$，$x_z-x_v\ge W/2$。

按长度 $d/8$ 的半开区间把所有 $u$ 分盒。若一个盒内的 $u$ 不到 $\alpha m/100$ 个，固定 $(v,z)$ 时，$u$ 只能出自与 $[x_v-2d,x_v-d]$ 相遇的至多十个盒。故这类小盒合计至多贡献 $\alpha m^3/10$ 个三元组。可在其余盒中选择 $u_0$，要求它至少有 $\alpha m^2/2$ 次出现。

取所在盒中所有实际出现的 $u$ 为 $L_1$，与 $u_0$ 配对过的 $v$ 和 $z$ 分别作 $L_2,L_3$。为了保证任意 $v,z$ 间的距离，再将两批各按长度 $W/16$ 的半开区间分盒。各只占常数个盒。保留有 $\Omega(\alpha m^2)$ 个实际配对的一对盒。盒内任意交叉配对的距离至少为 $W/2-2W/16$。第一位置各点到 $u_0$ 不足 $d/8$。这些估计给出要求的距离和大小。$u_0$ 与配对的某个 $z$ 之间包含中段，故中段跨度及并集直径也满足要求。$\square$

<a id="precision"></a>

## 3　按位置传递估计

全表按 $(d,W)$ 分成至多 $r^{o(1)}$ 组。固定一组。每行只把中段与三个位置的并作为该行的新标号集。行长至多 $m$，稀疏性继承，因为删标号不会增加 [299 式 (1)](299_three_roles_in_bounded_depth_recovery.md#main) 左侧的行数。三个位置按上节选定，应用该篇定理 1。

对于按位置的标号，设
$$
                       e_1=e_2=d/W,\qquad e_3=1.
$$
一个在位置 $i$ 可用的估计应有误差至多 $C\tau e_i$。每个种子行支付第一、第二位置各一个标号的真高度。由 (1)，通过两点的直线斜率误差至多 $\tau/W$。用第一点作基准，估计同一行任一点的误差至多 $2\tau$ 乘横距除以 $W$。故达到要求，中段各项误差也为 $O(\tau)$。

假设前一轮的两个估计属于不同位置，误差常数为 $C$。如果它们在前两个位置，横距至少 $d/2$，故两点估计决定的直线斜率距 $s_L$ 至多
$$
                     \tau/W+2C\tau(d/W)/(d/2).
$$
如果其中一个在第三位置，横距至少 $W/4$，相应上界为 $\tau/W+2C\tau/(W/4)$。总有一个已知标号在前两个位置，以它为基准。估计前两个位置时横距至多 $4d$，估计第三位置或中段时至多 $8W$。由 (1)，下一轮的误差常数可取 $100(1+C)$。这就证明按位置恢复的固定轮数内，所有激活行在中段都能得到 (2) 中的误差界。不同的行必须在同一组，才能对共用标号使用相同的 $d/W$。

## 4　短路只输出普通精度

若两新行共用两个标号，由 (1) 它们的 $s_L$ 相差至多 $2\tau/W$，不论两个共用标号彼此有多近。对于距种子行至多 $H$ 的行，用**起始种子的原直线**估计全行。沿途斜率与这条线相差至多 $(2H+1)\tau/W$。每次转到另一行，先在共用标号上沿用已有的普通精度，再以该点为基准，在横距至多 $8W$ 内应用 (1)。经过至多 $H$ 次转移，误差仍然是 $O_H(\tau)$。此路没有声称能给出前两个位置此后所需的高精度。

取各组的并。为同时控制例外量，可在各组使用原上界 $J$，[299 的证明](299_three_roles_in_bounded_depth_recovery.md#clean) 中每组例外至多 $O(J r^{-\sigma})+O(Nd_0/m_*)$，其中 $d_0=\lfloor D r^{-4\sigma}\rfloor$ 是该篇的度数门槛，$m_*\ge m r^{-o(1)}$。因此求和仍为 $o(J)$。组数及每种子的两份高度费用可由略缩小 $\nu$ 吸收。每个中段标号若有多份普通估计，只固定其中一份。内部高精度推导保持各自原来的选择，无须用最终的普通估计替换。所有推导深度有界，证毕。$\square$

<a id="english"></a>

## Stable interpolation at two horizontal scales

Use $a,p,r,m,N,J,D$ and the sparsity hypothesis of [299](299_three_roles_in_bounded_depth_recovery.md#english), initially without roles. Each row has exactly $m$ labels with distinct abscissae in that row. Assume the nonzero absolute horizontal distances in the table occupy $r^{o(1)}$ dyadic bins. Their spread is unrestricted. Suppose that for each row $L$ a slope $s_L$ satisfies
$$
      \left|\frac{y_u-y_v}{x_u-x_v}-s_L\right|\le\tau/w_L
      \quad (u,v\in L,\ u\ne v),
      \qquad w_L=\max_{u,v\in L}|x_u-x_v|,
$$
where $\tau>0$ is common to the table.

**Theorem.** From at most $r^{a-\nu}$ true heights for a fixed $\nu>0$, one can estimate heights on a set $U$ with error $O(\tau)$ by bounded-depth two-point interpolation or extrapolation using actual label abscissae. All but $o(J)$ rows have $(1-o(1))m$ labels in $U$. Each final estimate can be fixed once and uses only a bounded number of abscissae and seed heights. The constants are independent of the distance spread.

**Choosing roles.** Remove the first and last $\lfloor m/\log(2r)\rfloor$ labels of a row in horizontal order, calling the rest its middle. Take triples with one label from each removed part and one from the middle. Group by which adjacent pair is closer, the dyadic scale $d$ of its distance and the dyadic scale $W$ of the full span. Some group contains at least $\alpha m^3$ triples with $\alpha=r^{-o(1)}$. After reflection write $x_u<x_v<x_z$ with $x_v-x_u\in[d,2d)$, $x_z-x_u\in[W,2W)$ and $x_z-x_v\ge W/2$.

Partition the possible $u$ into half-open intervals of length $d/8$. For fixed $(v,z)$ at most ten such intervals can contribute. Those with fewer than $\alpha m/100$ possible first labels account in total for at most $\alpha m^3/10$ triples. In a remaining interval choose $u_0$ participating in at least $\alpha m^2/2$ triples. Take all possible first labels of this interval for role one. Partition the second and third labels paired with $u_0$ into intervals of length $W/16$. Each occupies a bounded number of intervals. Retain two intervals supporting $\Omega(\alpha m^2)$ actual pairs and take their labels for roles two and three.

Each role has $m r^{-o(1)}$ or more labels. The first two roles together have horizontal diameter at most $4d$ and their cross distances are at least $d/2$. Every point of the third role is at distance between $W/4$ and $4W$ from every point of either other role, since actual second-to-third distances are at least $W/2$ and the intervals cost at most $2W/16$. The first-label interval costs at most $d/8$. We have $0<d\le W\le w_L$. The middle lies between $u_0$ and an associated $z$. The union of the middle and all roles has diameter at most $8W$.

**Precision in the activation process.** Group the rows by $(d,W)$, giving $r^{o(1)}$ groups. In each group retain in each row the union of the middle and the three roles. Deletion preserves sparsity. Apply [299](299_three_roles_in_bounded_depth_recovery.md#english) in each group. The error allowances on its three types of tokens are $C\tau d/W,C\tau d/W,C\tau$. For a seed row use the true heights of one label in each of roles one and two. Their line has slope within $\tau/W$ of $s_L$, so the error is bounded by twice the horizontal distance from the first label times $\tau/W$. This meets the role allowances for constant $C$ and gives $O(\tau)$ on the middle.

For a newly activated row with two input estimates, the slope discrepancy from $s_L$ is at most $\tau/W+2C\tau(d/W)/(d/2)$ if both inputs are from the close roles, or $\tau/W+2C\tau/(W/4)$ if one is from the third. At least one input is from a close role. Measuring from this input, travel at most $4d$ for the two close roles and at most $8W$ for the third and the middle. The slope hypothesis shows that $100(1+C)$ suffices in the next round. The number of rounds is bounded.

**Graph paths.** Two retained rows sharing two labels have slopes within $2\tau/W$ of one another by the hypothesis, regardless of how close the shared labels are. Use the original seed line along a path of length at most $H$. Its slope differs from each successive slope by at most $(2H+1)\tau/W$. Carry the ordinary error bound across a shared label and use the diameter bound $8W$ within each row. The final error is $O_H(\tau)$. This argument supplies ordinary accuracy only.

Each group may use the original upper bound $J$. The proof of 299 gives at most $O(Jr^{-\sigma})+O(Nd_0/m_*)$ exceptions per group with $d_0=\lfloor Dr^{-4\sigma}\rfloor$ and $m_*\ge m r^{-o(1)}$. Summing over the groups still gives $o(J)$ exceptions. The number of groups and the two heights per seed are absorbed by reducing $\nu$ slightly. Choose one final ordinary estimate for each label obtained on a middle, leaving all internal higher-precision derivations intact. This proves the theorem. $\square$
