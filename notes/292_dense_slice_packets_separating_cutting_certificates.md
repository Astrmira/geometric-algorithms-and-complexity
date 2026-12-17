# 292　稠密截线的三维实现，分组与局部度数判据的严格差别

2026-12-17 · [English proof](#english) · [原分组价格](167_colored_slice_criterion_and_local_sums.md#local) · [原中等次数](185_sharp_average_cuttings_and_intermediate_degrees.md#window) · [局部度数](290_degree_profiles_and_peeling_for_spatial_cuttings.md#one)

<a id="result"></a>

## 1　比较的量

在容纳全部输入的大四面体上，固定一个竖直方向。令 $\Phi$ 为 167 式 (3) 的单父格费用，允许对**每条原边**独立选择任意组数及最优分组。令 $P(S_e)$ 为 290 式 (1) 在每个切片只用一组时的费用。

**定理。** 存在有理一般位置输入的序列，三角形数 $n\to\infty$，真实三重交数 $m=0$，同一方向满足

- 对全部 $1/n\le p\le1$，$\sum_e P(S_e)=O(n^2)$，可取 $i=1$。故各尺度 $r=np$ 均有 $O(r^2)$ 大小的切割，$p=1$ 时可要求避开全部输入。
- 存在 $h\to\infty$，对 $1/h\le p\le1$ 一致有 $\Phi/n^2\to\infty$。对 185 式 (3) 的固定层次及常数，连同其中删低度点后的版本，也可使其额外项除以 $r^2$ 趋向无穷。

最后一项包括允许每个单形内部遇到 $h$ 个标签的情形。比较限制在同一方向、同一个大框和指定的计数式，不包括另换方向、预切父格或直接数实际通道的办法。

<a id="coordinates"></a>

## 2　模板坐标

取整数 $h\ge4$，$b=h^2$，再取整数 $M\ge b$。在投影平面上以 $(20c,0)$ 为原点放置第 $c$ 包，$0\le c<M$。包内用局部横坐标 $X=x-20c$。令投影三角形为
$$
       \operatorname{conv}\{(-1,-1),(1,-2),(0,1)\}
$$
（坐标为 $X,y$）。在它上面放 $b$ 张三角形，$0\le u,v<h$，
$$
       a=100hu+v,\qquad \epsilon=(256h^2)^{-4},
       \qquad z=4v-aX+\epsilon a^2 .                     \tag{1}
$$

同 $u$ 两张在 $-1\le X\le1$ 严格分离，因为相减后提出 $v-v'$ 所余系数为 $4-X+\epsilon(a+a')>0$。不同 $u$ 的两张有唯一相交横坐标
$$
               X=\frac{4(v-v')}{a-a'}+\epsilon(a+a'),
              \qquad |X|<1/10 .
$$
没有三张共点。在 $(a,4v+\epsilon a^2)$ 平面上，任意三点的共线行列式是整数加 $\epsilon$ 乘一个非零 Vandermonde 行列式，后一项绝对值小于 $1/2$。不同包投影不交。每条投影边的整条支撑线避开其余各包，因为其斜率绝对值至少 $1/2$，而横向间隔至少 $18$。

另放 $Mb$ 张细三角形，令 $x_-=-3,\ x_+=20(M-1)+3$。各在高度 $-1000h^2$，其投影顶点为
$$
             (x_-,y_-),\quad (x_+,y_-),\quad (x_+,y_+).
$$
为不同细三角形在 $(0,1/64)$ 内选两两不交的闭区间 $[y_-,y_+]$。长边所过的两张竖直平面在全部包的横坐标范围内都保持 $0<y<1/64$。因此在每包都穿过所有 $|X|\le1/10$ 的内部交线。短边的竖直平面不碰模板。细三角形与模板在高度上分离，彼此在投影上分离。

总共 $n=2Mb$ 张。全部要求都可保留到足够小的有理一般位置扰动后。特别地，长边切片穿过的是两张模板片的相对内部，交线和切片平面横穿。各包远离其他包的边支撑，原来不交的有限个紧集及无公共点的三元组都有正余量。对长边所在直线的倾斜量只需在固定的有限横区间内控制。竖直方向保持不变。

<a id="charge"></a>

## 3　所有原边的计算

每条细三角形长边 $e$ 上的截线与参考边在高度上分离，不需要开缝。每包的交图是 $h$ 部完全多部图，每部 $h$ 个点，不同包之间没有边。切片上即使还出现别的细三角形，它们也没有相交。因此可以把所有段放在一起。令 $d=b-h$，模板截线的度全为 $d$，其他段度为零。$D(S_e)\le2+pd$。因为
$$
          x\exp\!\left(-\frac{x}{2L_1(2+x)}\right)=O(1)
                 \quad(x\ge0),
$$
有 $P(S_e)=O(n)$。短边的费用也线性。对模板三角形自身的任意边，真交只来自同一包。开缝后仍有 $J(S_e)\le b^2$，故 $P(S_e)\le |S_e|+2p b^2=O(n)$。三类相加并用 290 定理 1 即得第一项。

现在只看 $2Mb=n$ 条细三角形长边。在一个大框内所有模板截段都是短段，$b_e\ge Mb$。设某一分组有 $t$ 类。若 $t\ge\sqrt h$，则 $\mathcal A(t)b_e/n\to\infty$ 一致成立。否则每包内所有按两两相交免费处理的类合计至多取走 $th$ 张。余下至少 $b/2$ 张分给至多 $t$ 个付费类。每类在此包内有 $s$ 张时，至少产生 $(s^2-hs)/2$ 个交点。故每包付费交点数至少
$$
                    \frac{b^2}{8t}-\frac{hb}{2}
                          =\Omega(b^2/t)
$$
对充分大 $h$ 一致成立。$p\ge1/h$ 给 $pJ_e/n=\Omega(h/t)$。167 式 (3) 的另一选择满足 $pb_e\ge Mb/h$，其归一化因子也趋向无穷。于是最优分组仍有 $\Phi/n^2\to\infty$。

对第二个比较，在选 $M$ 时再要求 $L_i(\lceil 2+2Mh\rceil)\ge h^2$ 对 $1\le i\le h$ 成立。每个固定层次无界，有限多个条件能同时满足。在 $p\ge1/h$ 时 $r\ge2Mh$。对每个固定 $i,A,a_0$，所有模板段都在 185 的中等次数集合中，因 $h-1\le pd\le h^2$。其诱导图已经有最小度 $d>a_0/p$，不会被删去。每条长边在 185 式 (3) 中的两种计数除以 $n$，分别至少为常数倍的 $pd$ 和 $\mathcal A(r)$，均一致趋向无穷。$\square$

<a id="english"></a>

## 4　A spatial separation of two sufficient criteria

Take the whole input in one large tetrahedron and fix a common vertical direction. Write $\Phi$ for [Note 167, (3)](167_colored_slice_criterion_and_local_sums.md#local), optimized over all partitions with any number of groups separately on every slice. Use the one-group price $P(S_e)$ from [Note 290](290_degree_profiles_and_peeling_for_spatial_cuttings.md#one).

**Theorem.** There are rational general-position inputs of $n$ triangles with no triple intersections, and integers $h\to\infty$, for which $\sum_eP(S_e)=O(n^2)$ at all $p\in[1/n,1]$ with $i=1$, whereas $\Phi/n^2\to\infty$ uniformly for $1/h\le p\le1$. One may also make the extra term of [Note 185, (3)](185_sharp_average_cuttings_and_intermediate_degrees.md#window) divided by $r^2$ diverge on that interval, for every fixed choice of its parameters, even after the low-degree deletions there. These comparisons concern the stated bounds before subdivision, with a fixed direction. The actual cutting size is $O(r^2)$ throughout, including exact avoidance at $r=n$.

**Construction.** Put $b=h^2$, $M\ge b$. For $0\le c<M$ use $X=x-20c$ and take $b$ triangles with common projection having vertices $(-1,-1),(1,-2),(0,1)$ in $(X,y)$. Use the heights in (1) for $0\le u,v<h$. Equal-$u$ sheets are disjoint, since the coefficient of $v-v'$ in their difference is $4-X+\epsilon(a+a')>0$. For different $u$ the crossing has $|X|<1/10$. In the dual plane of slope and intercept the three-point determinant is an integer plus $\epsilon$ times a nonzero Vandermonde determinant of absolute value below $1/(2\epsilon)$. Thus there are no triple contacts. The projected side lines have absolute slope at least $1/2$ and miss all other packets.

Add $Mb$ thin triangles at height $-1000h^2$, with projected vertices $(x_-,y_-),(x_+,y_-),(x_+,y_+)$, where $x_-=-3$, $x_+=20(M-1)+3$ and the closed intervals $[y_-,y_+]$ are disjoint inside $(0,1/64)$. The vertical planes of both long sides cross every packet through all its interior pair intersections, while the short side misses the packets. The thin triangles are disjoint from each other and from the packets. All required crossings are transverse at relative interior points, and all required separations have positive slack on the finite domains involved. They persist under sufficiently small rational perturbations to general position with the same vertical direction.

**Prices.** We have $n=2Mb$. Each long-side slice contains $M$ disjoint copies of the complete $h$-partite graph with parts of size $h$, away from the test edge. Any further segments are isolated. Nonzero degrees are $d=b-h$, so $D(S_e)\le2+pd$ and the bounded function $x e^{-x/(2L_1(2+x))}$ gives $P(S_e)=O(n)$. The short-side slices have no crossings. A side of a packet triangle can see crossings only from its own packet. Thus $J(S_e)\le b^2\le n$ even after slitting, which again suffices.

There are $n$ long sides, each with $b_e\ge Mb$ short segments in the enclosing frame. With $t\ge\sqrt h$ groups the factor $\mathcal A(t)$ diverges. Otherwise the free cliques together remove at most $th$ members of each packet. At least $b/2$ remain, with each paid group of size $s$ in that packet contributing at least $(s^2-hs)/2$ crossings. Summing gives at least $b^2/(8t)-hb/2=\Omega(b^2/t)$ per packet for large $h$. Hence $pJ_e/n=\Omega(h/t)$ uniformly. The alternative factor $\mathcal A(1+pb_e)$ also diverges, proving the assertion for $\Phi$.

Finally choose $M$ so large that $L_i(\lceil2+2Mh\rceil)\ge h^2$ for all $1\le i\le h$. This is a finite list of conditions on unbounded nondecreasing functions. Since $r\ge2Mh$ and $h-1\le pd\le h^2$, all packet segments lie in the intermediate range of Note 185 for each fixed choice of parameters eventually. They survive low-degree deletion. Its two counts per long side divided by $n$ are bounded below by constant multiples of $pd$ and $\mathcal A(r)$, respectively. Both diverge. $\square$
