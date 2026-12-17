# 449　把查询时刻改作高度，递归表仍有逐行的相对分离

2026-12-18 · [English proof](#english) · [同线起步表](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#induction) · [三点弦比较](444_relative_clearance_above_many_parallel_floor_segments.md#three) · [实穿通道](450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#main)

<a id="main"></a>

## 1　要保留哪一个方向上的误差

从同一条竖线 $X=0$ 向右发出有限条正斜率线段。把它们写成随高度 $Y$ 变化的横坐标
$$
           X=A_v+B_v Y,\qquad A_v,B_v>0,\qquad
              -A_v/B_v\le Y\le e_v<0 .
$$
取两两分离的水平闭带 $[l_g,h_g]\subset(-\infty,0)$。没有端点高度属于这些带。每带有非空、固定的在场表 $S_g$，其中每段都跨过全带。在带内指定若干点
$$
 Y_1<\cdots<Y_f,\qquad
 X_i=\min_{v\in S_g}(A_v+B_vY_i),\qquad l_g<Y_1,\quad Y_f<h_g .
$$
下标只在一带内使用。每一点都要求严格的唯一胜者。因各支撑递增，$0<X_1<\cdots<X_f$。

**定理 1。** 对任何 $0<c,\theta<1$ 和充分大的 $n$，可取至多 $n$ 条段、至多 $n/4$ 个带，共有 $\Omega(n\alpha(n))$ 个指定点。所有数据可取有理数。写 $w_i=h_g-Y_i$。则
$$
 \begin{split}
       0<w_i&<\theta(h_g-l_g),\\
 \frac{X_k-X_j}{X_k-X_i}w_i+
 \frac{X_j-X_i}{X_k-X_i}w_k &<c\,w_j \qquad (i<j<k).
 \end{split}                                                       \tag{1}
$$
常数和规模门槛都可独立于 $c,\theta$。每个带可要求至少有三个指定点。带与带的横投影允许重叠。

这里先在固定高度选最左的点，再在**固定横坐标**看离带顶的距离。等价地，在 $X_i$ 处，所有在场段的逆函数
$$
                     Y=(X-A_v)/B_v
$$
取最大值恰为 $Y_i$，用的是直线延拓。在有界带内，延拓落在带中的部分一定来自真实段。这个次序使 450 中的间隙可以一直通向参考段。

<a id="table"></a>

## 2　保留同一行到整行查询结束

使用 [321 §§2–4](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#induction) 的表 $T(d,m)$ 和参数次序。原时刻、原高度记为 $t,z$，作变换
$$
               Y=-1/t,\qquad X=z/t .
$$
从时刻 $s$ 发出的 $z=a(t-s)$ 变成 $X=a+asY$。时刻顺序和每一时刻的严格胜者不变。

作两处加强。把每个冻结行的全部查询看作一个事件，所有最后一次出现落在这一行的字母都留到整行之后才退出。每行在 $Y$ 坐标有一个闭带，内部含全部查询，与其他事件分开，满足 (1)。只要一行一个查询，选择上下端使上端充分靠近该查询即可。端口用单点事件。每个端口同其他事件中所有时刻的大数比小数仍可要求超过任给的 $G>1$。端点可统一在事件间选取。

这里给出加强所需的归纳检验。$d=1$ 只有端口。$m=1$ 有两个依次独立的单字母组，依次拉开时刻后取窄带即可。其余情形先做内表 $T(d,m-1)$，设有 $f$ 枚端口。写 $L$ 为第 $m$ 个目标斜率。内表斜率都小于 $L'<L$，其间距 $G_A$ 取到
$$
             G_A>\max(4G,8Q),\qquad Q>4/c,\qquad L(1-2/G_A)>L' .
$$
正比例缩放 $(t,z)$ 到全部事件时刻至多一。记内端口时刻为 $u_1<\cdots<u_f$。微动各端口而不动查询时刻，只要 $u_i$ 的相对改变量小于充分小的 $\varepsilon<1/4$，严格胜者、带的分离以及 (1) 都保留。这里重算被移动的字母在原查询时刻的值。严格条件只有有限项。

如 321，取外表 $T(d-1,f)$，目标斜率为这些 $u_i$。取 $\delta>0$ 和外表误差足够小。每枚外端口 $g$ 的时刻记作 $t_g$，其实际斜率 $a_i$ 满足
$$
     0<a_i<2,\quad a_{i+1}>Q a_i,\qquad
        \left|\frac{a_i}{1+\delta a_i/L}-u_i\right|<\varepsilon u_i/2 .
$$
同时令 $\delta a_i$ 小于目标允许误差，$\delta/L<1/(8G)$，外表间距 $G_O>100GL/(\delta u_1)$。这些条件都在取外表的具体时刻前给定。

<a id="square"></a>

## 3　同一个二次扰动给出倒向平方根

直接用 321 的支撑和新行取样
$$
 f_i(t)=Lt+\delta\big(a_i(t-t_g)+\xi t_g a_i^2\big),\qquad
                   q_i=t_g(1-2\xi a_i).                         \tag{2}
$$
先固定整份外表，最后取充分小的 $\xi>0$。取 $r_g=\delta t_g/L$。新零点
$$
       s_i=r_g\,\frac{a_i(1-\xi a_i)}{1+\delta a_i/L}
$$
使内端口可移到 $s_i/r_g$，再把内副本横纵同乘 $r_g$。把第 $i$ 个外字母加到该端口末尾。新冻结行紧随整个副本，按 $a_i$ **递减**的次序读。

在新行，本组全部字母都保留。在 $q_i$ 处，$f_j-f_i=\delta\xi t_g(a_j-a_i)^2$。更早在场的外字母高于 $Lt$，指定胜者低于 $Lt$。后组尚未发射，内副本字母已退场。取本行带顶 $h_g=-1/t_g$，带底 $l_g=-2/t_g$。在 $(X,Y)$ 中有
$$
       L-X_i=\frac{\delta\xi a_i^2}{1-2\xi a_i},\qquad
       h_g-Y_i=\frac{2\xi a_i}{t_g(1-2\xi a_i)} .                \tag{3}
$$
将两式分别除以 $\delta\xi$ 和 $2\xi/t_g$，极限点为 $(a_i^2,a_i)$。横轴反射不改变弦比较。对 $a<b<d'$ 三个这样的参数，平方根弦在 $b^2$ 处的值为
$$
             \frac{a d'+b^2}{a+d'}\le a+b^2/d'<2b/Q .
$$
因此充分小的正 $\xi$ 同时给出 (1) 的全部严格不等式，包括宽度比例。没有在退化为同一点后直接比较弦。

<a id="inherit"></a>

## 4　两类旧行的检验

- 在旧外带中只留下原外表在场的字母。$\xi=0$ 时 $(X,Y)$ 变成 $(L+\delta X,Y)$。原带、严格比较和全部弦比保留。对小正 $\xi$ 用有限严格性。
- 在内带中，内副本变换为 $(X,Y/r_g)$，上下带端也同倍缩放。新加入的同组外字母若已开始，则 $s_i\le 2t/G_A$，故 $f_i(t)\ge L(1-2/G_A)t>L't$。更早的在场外字母高于 $Lt$。因此内带的指定胜者不变。
- 新带在时刻 $[t_g/2,t_g]$ 内，内副本时刻至多 $2r_g$。替换包落在 $[r_g u_1/2,t_g]$ 内。由 $\delta/L$ 和 $G_O$ 的选择，带、端口和不同替换包保持所需间距，内副本内用 $G_A$ 及端口移动量。每个事件的在场表只在事件之间改变。特别地，同一行内没有提前截掉较早胜出的段。

归纳中每个新端口的前 $m-1$ 个斜率来自内表，末个斜率为 $L+\delta a_i$。因此 321 的任意斜率目标条件也保留。所有选参均可在严格范围内取有理数。

最后按 [321 §5](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#count) 取 $m=4d^2$。字母数 $n_d=ms_d(m)$，冻结行数最多 $n_d/4$，查询数 $(d-1)n_d$。删去少于三个查询的行只损失至多 $n_d/2$ 个查询。取 $n_d\le n$ 的最大 $d$，用 $\alpha(n)\le d+3$ 和 $\lfloor n/n_d\rfloor$ 份副本。把各副本的全部 $Y$ 坐标同乘适当的正因子，使高度范围两两分离。无需分离横坐标。可再微动支撑斜率及起高，保持事件顺序、各带名单和所有有限严格关系。$\square$

<a id="english"></a>

## English proof

### A row separation in the other coordinate

For any $0<c,\theta<1$ and all large $n$, use at most $n$ increasing segments
$$
        X=A_v+B_vY,\qquad A_v,B_v>0,\qquad -A_v/B_v\le Y\le e_v<0.
$$
They start on $X=0$. There are at most $n/4$ pairwise disjoint closed horizontal strips $l_g\le Y\le h_g<0$, free of segment endpoints. Each has a fixed nonempty list $S_g$ of segments spanning it. They admit $\Omega(n\alpha(n))$ queries in total, at least three per strip. Within a strip take increasing ordinates $Y_i$ in its interior. The leftmost
$$
                     X_i=\min_{v\in S_g}(A_v+B_vY_i)
$$
have unique winners and increase strictly. For $w_i=h_g-Y_i$,
$$
    0<w_i<\theta(h_g-l_g),\qquad
    \frac{(X_k-X_j)w_i+(X_j-X_i)w_k}{X_k-X_i}<c w_j
                             \quad (i<j<k).                       \tag{4}
$$
The size constants are independent of $c,\theta$. We allow different strips to overlap in horizontal projection. Inverting the lines, at abscissa $X_i$ the maximum of $(X_i-A_v)/B_v$ over $S_g$ is exactly $Y_i$. All portions of these extended lines inside the strip belong to the actual segments.

### Recursion and separation

Use the table from [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#induction). In its time and value coordinates $(t,z)$ put $Y=-1/t$, $X=z/t$. A letter starting at $s$ on $z=a(t-s)$ becomes $X=a+asY$. Keep every letter ending in a frozen row alive until the end of that **whole row**. Regard a port as one time and a row as an interval of times given by a closed strip in $Y$. Require these events to be disjoint and ordered, with each port separated from every time of every other event by a factor exceeding any prescribed $G>1$. Pick final endpoints between events. Keep the arbitrary increasing positive port slope targets of 321 with arbitrarily small positive tolerance.

For $d=1$ there are two ports. For $m=1$ use two successive single-letter groups with $d-1$ singleton rows each. Space times far apart and place each strip top close enough to its query. Otherwise first realize the inner table $T(d,m-1)$ with $f$ ports, then the outer $T(d-1,f)$. In each outer port insert one inner copy, append outer letter $i$ to inner port $i$, and place the new frozen row of these outer letters in reverse order after the copy.

Let $L$ be the last target slope. Keep inner slopes below $L'<L$. Use
$$
        Q>4/c,\qquad G_A>\max(4G,8Q),\qquad L(1-2/G_A)>L'.
$$
Scale both inner coordinates by the same factor to make all event times at most one. Write $u_1<\cdots<u_f$ for the port times. They tolerate relative changes below some $\varepsilon<1/4$ at fixed query times, by finiteness and strictness of all winner, strip and chord comparisons, recomputing the winners' values. Use $u_i$ as outer targets. Take $\delta>0$ small and the outer slope tolerance small enough that at each outer port the slopes $a_i$ satisfy
$$
 0<a_i<2,\qquad a_{i+1}>Q a_i,\qquad
     |a_i/(1+\delta a_i/L)-u_i|<\varepsilon u_i/2 .
$$
Also require $\delta a_i$ below the final slope tolerance, $\delta/L<1/(8G)$ and outer separation $G_O>100GL/(\delta u_1)$. These choices precede the realization of the outer times.

At an outer port $t_g$ use formula (2), choosing $\xi>0$ sufficiently small **after** fixing the outer table. The zeros are $s_i=r_g a_i(1-\xi a_i)/(1+\delta a_i/L)$ for $r_g=\delta t_g/L$. Move the inner ports to $s_i/r_g$ and scale both inner coordinates by $r_g$. The appended letters have slopes $L+\delta a_i$. Their new row uses $[l_g,h_g]=[-2/t_g,-1/t_g]$. At $q_i=t_g(1-2\xi a_i)$ the difference $f_j-f_i$ is $\delta\xi t_g(a_j-a_i)^2$. Earlier live groups are above $Lt$, the chosen letter below $Lt$, later groups absent and the inner letters retired. The normalized pairs
$$
       \left(\frac{L-X_i}{\delta\xi},\,\frac{t_g(h_g-Y_i)}{2\xi}\right)
       =\left(\frac{a_i^2}{1-2\xi a_i},\,\frac{a_i}{1-2\xi a_i}\right)
$$
approach $(a_i^2,a_i)$. Reflection preserves the chord weights. For $a<b<d'$ in the parameter list the square-root chord at $b^2$ equals $(ad'+b^2)/(a+d')<2b/Q$. This proves both strict comparisons in (4) for all sufficiently small positive $\xi$.

In old outer rows the live list is unchanged. At $\xi=0$ the coordinate change on that list is $(X,Y)\mapsto(L+\delta X,Y)$, preserving (4) and the strict winners. Use continuity. Inner strips scale by $(X,Y)\mapsto(X,Y/r_g)$ including their boundaries. In an inner strip every already born appended letter of this group satisfies $s_i\le2t/G_A$, hence $f_i(t)\ge L(1-2/G_A)t>L't$. Earlier live groups are above $Lt$. Thus the inner winners persist. The inner events end by $2r_g$, the new row occupies $[t_g/2,t_g]$, and the entire replacement is within $[r_gu_1/2,t_g]$. The stated bounds on $G_A,G_O,\delta$ and port motions keep all event and port separations. This proves the strengthened induction, with rational choices available throughout.

Take $m=4d^2$. By [321 §5](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#count), there are $n_d=ms_d(m)$ letters, at most $n_d/4$ rows and $(d-1)n_d$ queries. Drop rows of length below three, losing at most $n_d/2$ queries. For the largest $d$ with $n_d\le n$, one has $\alpha(n)\le d+3$. Take $\lfloor n/n_d\rfloor$ copies scaling $Y$ positively to separate their full height ranges. Small perturbations can preserve all the finite strict conditions. $\square$
