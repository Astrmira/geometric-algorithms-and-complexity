# 321　所有左端点都在同一直线上的线段下包络紧阶

2026-12-17 · [English proof](#english) · [椭圆递归表](38jl_recursive_realization_by_full_cubics.md) · [规模递推](38jm_superlinear_strong_nets_in_every_ellipse_bucket.md) · [射线与三维切片](322_rays_and_slice_channels_with_an_actual_transversal.md#main)

<a id="main"></a>

## 1　限制可以同时加在哪里

取 $n$ 条部分仿射函数
$$
                   y=a_i(x-s_i),\qquad 0<s_i\le x\le b_i .
$$
各 $a_i$ 落在预先给定的任意非空正开区间内。对每个 $x$，取在场函数中的最小值。称两条线段在各自相对内部横穿、其余在场函数严格更高的点为真换线。要求所有端点横坐标互异，横穿不在任何端点横坐标上，支撑不三线共点。

**定理 1。** 真换线数的最大值为
$$
                          \boxed{\Theta(n\alpha(n))}.              \tag{1}
$$
下界可取有理数数据。左端点均在同一水平线上，右端点自由。**没有**将两端同时置于凸曲线。本结论也没有要求正的相对胜出间隔，见 [247](247_relative_clearance_along_input_edges.md#plane)。

上界用三阶 Davenport–Schinzel 界，记号取 [Nivasch](https://arxiv.org/abs/0807.0484) 及 38jm §5 的约定。可在无段处先放一条足够高的全程线，读最低段并合并连续重复。两段若交替五次，在两个内侧共同出现的时段间将至少反转两次次序，不可能。对普通线段的经典下界见 [Wiernik–Sharir](https://doi.org/10.1007/BF02187894)。下面给出在共同左端直线限制下的直接证明，不以此判断文献优先次序。

## 2　只在将来指定胜者

使用 38jl 的未切表 $T(d,m)$，在此重述。活动行称为端口，列称为字母。每个端口有 $m$ 个有序字母，每个字母恰在一枚端口中出现，另在其后的 $d-1$ 个冻结行中各出现一次。

- $d=1$ 时有两个端口，各用全新的字母，没有冻结行。
- $m=1$ 时有两个单字母端口，各端口之后立即放 $d-1$ 个只含本字母的冻结行。
- 其余情形令 $A=T(d,m-1)$ 有 $f$ 个端口，取 $O=T(d-1,f)$。将 $O$ 的每枚端口 $g=(v_{g1},\ldots,v_{gf})$ 换成一份 $A$ 的新副本，把 $v_{gi}$ 加到该副本第 $i$ 个端口的末位。在整个副本之后放一个新冻结行 $(v_{g1},\ldots,v_{gf})$，所有原冻结行照旧。

每个冻结行**按从后向前**的次序展开成逐个指定胜者的查询。端口只记共同起点时刻，不在这里指定唯一胜者。一个字母从端口开始到它的最后一次查询为止处于在场状态。无查询时只在端口本身在场。几何右端点可以选在最后所需时刻与下一时刻之间，最后一项可任取稍后的时刻。这样在所有查询时刻，在场名单完全由表决定。端口内起点暂时允许相同。

<a id="induction"></a>

## 3　归纳命题

给定任意严格递增的正数 $\lambda_1<\cdots<\lambda_m$、任意 $\eta>0$ 和 $G>1$。存在严格依表序排列的正时刻，使每个字母的直线从自己端口的横轴点出发，在每个指定它的查询时刻严格低于其余所有在场字母。还满足

1. 端口中第 $j$ 个字母的斜率为正且与 $\lambda_j$ 之差小于 $\eta$。
2. 每个端口时刻同任意别的时刻的比（大除小）超过 $G$。不要求两个查询时刻彼此分离到此程度。

有理输入时可全取有理数。注意可以给非常接近的斜率，且端口间距在实现前就可任意指定下限。

**基例。** 没有查询时直接取给定斜率。单字母端口的各查询只有本字母在场。逐次将时刻放大超过 $G$ 倍即可。

**内表。** 先按 $d$ 再按 $m$ 归纳。写 $L=\lambda_m$。内表用前 $m-1$ 个斜率，以充分小误差实现，使所有斜率小于某个 $L'<L$。选择 $G_A$ 使
$$
        G_A>4G,\qquad L(1-2/G_A)>L' .
$$
可将整个内表横标归一化，所有时刻在 $(0,1]$，按相同倍数缩放纵坐标。记端口时刻为 $0<X_1<\cdots<X_f\le1$。

只改动这些端口的起点，保持查询时刻、字母斜率和表中在场关系不动。因所有查询比较严格且有限，可以先固定 $0<\epsilon<1/4$，使各 $X_i$ 换为 $(1\pm\epsilon)X_i$ 范围内任意值时，次序和所有查询严格比较保留。这里同一端口的字母一起移动。

**外表。** 选充分小的 $\delta>0$，再选充分小的外表斜率误差，目标斜率依次取 $X_1,\ldots,X_f$。将实际斜率记为 $a_{gi}$，要求它们在各端口内严格递增且
$$
       0<a_{gi}<2,\qquad \delta a_{gi}<\eta,\qquad
 \left|\frac{a_{gi}}{1+\delta a_{gi}/L}-X_i\right|
                                       <\epsilon X_i/2.           \tag{2}
$$
还要求 $\delta/L<1/(8G)$。这些条件可在调用外表归纳前确定。外表端口时刻记作 $t_g$，间距参数选择
$$
                   G_O> 100G L/(\delta X_1) .
$$
先实现整张外表。随后只用对这份有限实现充分小的改动。

## 4　一条共同直线移动全部起点

对每个外字母，把原来的 $a_{gi}(x-t_g)$ 换成
$$
       f_{gi}(x)=Lx+\delta\big(a_{gi}(x-t_g)+\xi t_g a_{gi}^2\big)
                   \qquad(\xi>0).                               \tag{3}
$$
用这条线的零点作**新**的端口时刻。写 $h_g=\delta t_g/L$。该零点为
$$
          s_{gi}=h_g\frac{a_{gi}(1-\xi a_{gi})}
                                   {1+\delta a_{gi}/L}.           \tag{4}
$$
取充分小的 $\xi$，由 (2)，$s_{gi}/h_g$ 在内表允许的 $\epsilon X_i$ 范围内。于是可将内表第 $i$ 个端口改到 $s_{gi}/h_g$，再把这份副本的全部横纵坐标同乘 $h_g$。两套起点精确相同。新加的末位斜率是 $L+\delta a_{gi}$，满足要求。

在每个副本之后对新冻结行的第 $i$ 名使用时刻
$$
                         q_{gi}=t_g(1-2\xi a_{gi}).              \tag{5}
$$
它们在 $[t_g/2,t_g)$ 内，随 $i$ 递减而递增。内表副本的时刻均不超过 $2h_g$，内部端口与新的这些查询相隔超过 $G$ 倍。整个替换区间在 $[h_g X_1/2,t_g]$ 内，故不同替换包及未移的旧查询均按外表次序排列，涉及端口的跨包间隔也超过 $G$。包内原来的间隔由 $G_A$ 和 $\epsilon<1/4$ 保证。几何右端点统一在最后按 §2 设置。

**检查所有查询。**

- 旧外查询。内副本均未开始或已经结束，外字母的在场名单与旧表相同。若 $\xi=0$，旧比较在 (3) 中只加同一个 $Lx$ 并乘正比例。严格比较有限，故可取 $\xi>0$ 同时保留。
- 新冻结行。内字母已全部退场，本组外字母只需逐一比较。对每个 $j\ne i$，
$$
 f_{gj}(q_{gi})-f_{gi}(q_{gi})=\delta\xi t_g(a_{gj}-a_{gi})^2>0 .
$$
更早组的在场字母有值严格大于 $Lq_{gi}$，指定字母小于 $Lq_{gi}$。更晚组尚未开始。
- 内表查询。设时刻为 $x$，指定内字母的值小于 $L'x$。同组已开始的外字母有 $s_{gi}\le 2x/G_A$，故其值至少 $L(1-2/G_A)x>L'x$。更早组仍在场的外字母值大于 $Lx$，更晚组尚未开始。内字母之间的比较已由 $\epsilon$ 保住。

以上全部选参均有正余量。这证明归纳命题。尤其没有把外字母的整条直线用于其新起点之前的比较，也没有在保留旧行时让内字母延续到副本之外。$\square$

<a id="count"></a>

## 5　由严格胜者得到真横穿

设端口数为 $s=s_d(m)$，未展开的冻结行数为 $N=N_d(m)$，字母总数 $n_d=ms$。由 [38jm §2](38jm_superlinear_strong_nets_in_every_ellipse_bucket.md) 或直接按 §2 的替换，$N\le d^2s$。具体地，写 $B_d(m)=N_d(m)/s_d(m)$。有
$$
 B_d(1)=d-1,\quad B_1(m)=0,\quad
 B_d(m)=B_d(m-1)+(1+B_{d-1}(f))/f .
$$
因为 $s_d(j)\ge 2^j$ 对 $d\ge2$ 成立，逐层用 $\sum_{j\ge1}2^{-j}=1$ 即得。每个冻结行内字母不同，故各冻结行内部相邻查询的胜者改变合计至少
$$
                     (d-1)n_d-N .
$$
在指定正开区间内选全部目标斜率，误差小到不离开该区间。把同端口的各起点在横轴上略微分开，同时对斜率、右端点作充分小的一般扰动。所有查询的在场关系和严格胜者保留。每次胜者改变的开区间内，若无真横穿，则至少含一个起止端点。每个端点只支付一次。因此真横穿至少 $(d-3)n_d-N$ 个。

取 $m=4d^2$。此时 $N\le n_d/4$，对充分大的 $d$ 得 $\Omega(d n_d)$ 个真横穿。按 38jm §5 的
$$
 A_1(j)=2j,\quad A_k(1)=2,\quad A_k(j+1)=A_{k-1}(A_k(j)),\quad
 \alpha(t)=\min\{k\ge1:A_k(3)\ge t\}
$$
及该节对相同端口数的计算，$s_d(m)\le A_d(2m)$，从而 $n_d\le A_{d+2}(3)$ 对充分大 $d$ 成立。给充分大 $n$，取 $n_d\le n$ 的最大 $d$，则 $n<n_{d+1}$，$\alpha(n)\le d+3$。沿横轴放 $\lfloor n/n_d\rfloor$ 份互相分开的平移副本，必要时加孤立短段凑齐 $n$，最后微扰以保持一般位置。得到 (1)。$\square$

[有理数核验](../experiments/verify_grounded_envelope.py)另带 `--deep` 选项。含深度五的运行逐一检查 72 张递归表、372 个端口、1,496 个冻结查询。给 416 条线段错开起点后，逐对检出 148 个真换线，另由射线方程复核无遮挡半射线。最大坐标位数为 277,689。小表只检验实现中的严格不等式。

<a id="english"></a>

# Sharp lower envelopes with all left endpoints on one line

For $n$ segments of the form $a_i(x-s_i)$, $0<s_i\le x\le b_i$, with slopes in any prescribed open interval of positive numbers, the maximum number of proper transverse switches of the lower envelope is $\Theta(n\alpha(n))$. A proper switch is in the relative interiors of two segments, with all other active segments strictly above. End abscissae can be distinct and avoid crossings, with no concurrent triples. The right endpoints are free. This is a one-endpoint restriction only. The upper bound is the order-three Davenport–Schinzel bound. For the lower bound we use the one-sided table of [38jl](38jl_recursive_realization_by_full_cubics.md).

**Table.** In $T(d,m)$ every letter starts at one ordered port of width $m$ and occurs in $d-1$ later frozen rows. For $d=1$ take two disjoint ports. For $m=1$ take two singleton ports, each immediately followed by $d-1$ singleton copies as frozen rows. Otherwise let $A=T(d,m-1)$ have $f$ ports and $O=T(d-1,f)$. Replace each port $g=(v_{g1},\ldots,v_{gf})$ of $O$ by a fresh copy of $A$, appending $v_{gi}$ to port $i$ of the copy. Immediately after the copy put one frozen row $(v_{g1},\ldots,v_{gf})$. Preserve all old frozen rows. Expand each frozen row into individual winner queries in reverse order. Each letter is active from its port through its final query, or just at its port if there are no queries. Right endpoints can be placed strictly between the last required event and the next event, or slightly later for the last event.

**Induction.** Given positive strictly increasing $\lambda_1,\ldots,\lambda_m$, tolerance $\eta>0$ and $G>1$, realize the events in order at positive times. At a port all letters start on the axis at that time, with positive slopes within $\eta$ of their respective $\lambda_j$. At each query the specified letter is strictly lower than every other active letter. Every port time is separated from every other event time by a factor greater than $G$. Only comparisons at queries are specified. The base cases are immediate.

Write $L=\lambda_m$. Realize $A$ at the first $m-1$ slopes with all actual slopes below some $L'<L$, taking $G_A>4G$ such that $L(1-2/G_A)>L'$. Scale both coordinates equally so all events have times in $(0,1]$. Write $X_i$ for these port times. Choose $0<\epsilon<1/4$ such that changing each port time by at most $\epsilon X_i$ preserves order and every strict winner while keeping query times and slopes fixed. This is possible by finiteness.

Choose $\delta>0$ small enough, then choose the slope tolerance for $O$ small enough, so target slopes $X_i$ give strictly increasing actual slopes $a_{gi}$ at each port satisfying (2) and $\delta/L<1/(8G)$. Use $G_O>100GL/(\delta X_1)$. This completes the recursive calls in lexicographic order on $(d,m)$.

For an old port at time $t_g$ change the outer line to (3), namely
$$
                   Lx+\delta(a_{gi}(x-t_g)+\xi t_g a_{gi}^2).
$$
Set $h_g=\delta t_g/L$. At sufficiently small positive $\xi$, its new root (4) divided by $h_g$ is within $\epsilon X_i$ of $X_i$. Adjust each inner port to the corresponding normalized root before scaling the copy by $h_g$ in both coordinates. This gives precisely common starts, with appended slope $L+\delta a_{gi}$. Put the new queries at $q_{gi}=t_g(1-2\xi a_{gi})$, in reverse order. They lie in $[t_g/2,t_g)$, whereas all inner times are at most $2h_g$. The replacement occupies $[h_g X_1/2,t_g]$. The choices of $G_O,G_A$ and $\delta$ give the required spacing both within and between replacements.

At old outer queries no inner letters are present. The old comparisons are unchanged at $\xi=0$ by the common affine addition and positive scaling, and survive for small positive $\xi$. At $q_{gi}$ the difference of another line $j$ of the same group from line $i$ is $\delta\xi t_g(a_{gj}-a_{gi})^2>0$. The winner is below $Lq_{gi}$, older active groups are above it and later groups have not started. At an inner query $x$ the winner is below $L'x$. Each already launched outer letter of this group started by $2x/G_A$ and has value at least $L(1-2/G_A)x>L'x$. Older outer groups are above $Lx$, later ones are absent. The inner comparisons survive by the choice of $\epsilon$. This completes the induction. Strict inequalities allow rational choices throughout.

**Counting.** With $s=s_d(m)$ ports there are $n_d=ms$ letters. The number $N$ of unexpanded frozen rows is at most $d^2 s$ by the recurrence in §5. Within-row changes of specified winners total $(d-1)n_d-N$. Choose the target slopes and errors inside the desired interval, separate the coincident starts on the axis and perturb slopes and ends to generic position while preserving all strict queries and active lists there. Each change forces either a proper switch or an endpoint in its open time interval. There are at most $2n_d$ endpoints. For $m=4d^2$ this gives $\Omega(d n_d)$ proper switches.

Using the same port counts as [38jm §5](38jm_superlinear_strong_nets_in_every_ellipse_bucket.md), $s_d(m)\le A_d(2m)$ and $n_d\le A_{d+2}(3)$ for large $d$ with the convention above. For arbitrary large $n$ take the largest $d$ with $n_d\le n$. Then $\alpha(n)\le d+3$. Use $\lfloor n/n_d\rfloor$ disjoint translates along the axis and add isolated segments as needed, perturbing generically. This gives (1). $\square$
