# 376　三点匹配在固定横向窗口内已能达到平方级

2026-12-17 · [English proof](#english) · [多点归约](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main) · [同时抽样](374_sampling_matchings_whose_every_triple_has_controlled_error.md#main)

<a id="main"></a>

## 1　精确阶

对每个固定 $0<\delta<1/10$，
$$
                          Q_{3,\delta}(n)=\Theta(n^2).
$$
这里用的是 [375 第 1 节](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main) 的定义，包括斜率要求。同一个标号可以在不同误差区间反复出场。

**构造。** 取 $k=\lfloor n/3\rfloor$，$a_i=8^{-i}$，$b_j=\delta\,8^{-j}$，$1\le i,j\le k$。三个窗口中心为 $0,1/2,1$，放置
$$
            u_i=(0,a_i),\qquad z_i=(1/2,a_i/2),\qquad
            v_j=(1+b_j,0).
$$
对每个 $i,j$ 取 $(u_i,z_i,v_j)$。误差为
$$
                    e_{u_i z_i v_j}
                       = \frac{a_i b_j}{2(1+b_j)}.
$$
故固定 $h=i+j$ 时全部误差落在
$$
             \left[\frac{\delta 8^{-h}}{4},
                   \frac{\delta 8^{-h}}{2}\right].
$$
此时 $i$ 及 $j$ 各自互异，三元组构成匹配。按 $h$ 递减排列，下一下端为上一上端的四倍。取首尾连线的斜率为 $s$。另外两条边的斜率与它相差至多两倍插值误差，因为相邻横距至少为 $1/2$。横向跨度小于二，所以满足 375 的斜率约束。总计 $k^2$ 个三元组。

**上界。** 固定第一窗口的一个标号 $u$，记第一、二窗口的中心距为 $d$。每个区间至多有一份含 $u$ 的三元组。对其中的 $(u,z,v)$，若 $s_{uz},s_{uv}$ 为相应斜率，则
$$
            e_{uzv}=(x_z-x_u)|s_{uz}-s_{uv}|,\qquad
                      0.8d\le x_z-x_u\le1.2d .
$$
因此按使用的区间排序，相邻斜率差的绝对值之比至少为 $4/3$。将它们每隔三项取一项，分成三份，每份依次相差大于两倍。

在一份内，把从 $u$ 出发的各个不同斜率看成实轴上的顶点，每个差给一条边。图无环。否则环上最长边长度大于所有较短边长度之和，违反三角不等式。全图顶点最多 $n-1$ 个，故 $u$ 总计只参与 $O(n)$ 个区间。对第一窗口的标号求和即得上界。$\square$

<a id="limits"></a>

## 2　对归约的含义

例子中固定的点对 $(u_i,z_i)$ 与所有第三列标号配合。把同一元组扩成四点并要求所有三点偏差非零时，不能只复制第一、二列中这对点所在直线上的第三点。若还要求不同元组至多共享一个标号，这个构造也立刻失效。以上只排除三点条件本身。尚不能从例子推出四点或更多点版的上界。

更直接地，不加固定窗口条件的 [373](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) 中总匹配数也可至少为平方级。因此单凭误差区间分离和区间内不交，不能得到接近线性的估计。

<a id="english"></a>

## English proof

For each fixed $0<\delta<1/10$, the quantity in [375](375_reduction_to_matchings_in_fixed_horizontal_windows.md#main) with three entries satisfies $Q_{3,\delta}(n)=\Theta(n^2)$, including the slope condition.

**Construction.** Take $k=\lfloor n/3\rfloor$, $a_i=8^{-i}$ and $b_j=\delta\,8^{-j}$ for $1\le i,j\le k$. Use window centers $0,1/2,1$ and place
$$
           u_i=(0,a_i),\quad z_i=(1/2,a_i/2),\quad v_j=(1+b_j,0).
$$
Use every triple $(u_i,z_i,v_j)$. Its error is $a_i b_j/(2(1+b_j))$. At fixed $h=i+j$ all errors are in $[\delta8^{-h}/4,\delta8^{-h}/2]$ and the triples form a matching since each index occurs at most once. In decreasing order of $h$, the next lower endpoint is four times the preceding upper endpoint. Relative to the slope of the endpoint chord, the other slopes differ by at most twice the error, since adjacent horizontal distances are at least $1/2$. The span is less than two. Thus all $k^2$ triples qualify.

**Upper bound.** Fix a label $u$ in the first window. Let $d$ be the first two centers' separation. Each interval contributes at most one triple $(u,z,v)$ with this label. For pair slopes $s_{uz},s_{uv}$ we have $e_{uzv}=(x_z-x_u)|s_{uz}-s_{uv}|$ and $0.8d\le x_z-x_u\le1.2d$. Consecutive absolute slope differences grow by a factor at least $4/3$. Grouping indices modulo three gives three lists with growth greater than two in each.

Within a list regard the distinct slopes from $u$ as vertices on the real line and join the two slopes of each difference by an edge. No cycle is possible since its longest edge would exceed the sum of all shorter edges, violating the triangle inequality. With at most $n-1$ vertices this gives $O(n)$ intervals per $u$. Sum over the first window. $\square$

The construction pairs $(u_i,z_i)$ with every third-column label. It fails if distinct tuples may share at most one label. Simply adding another point on the line through this pair would also violate the positive error condition for all triples of a four-tuple. Neither observation proves an upper bound for larger tuples. The construction already gives a quadratic lower bound for the unrestricted matching quantity of [373](373_multiple_matchings_at_separated_scales_of_affine_error.md#main).
