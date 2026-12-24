# 1163　三维先数切中的棱，再在四维把平面穿越数压到严格次二次

2026-12-24 UTC · [删角](1150_linear_size_tetrahedra_with_logarithmic_line_stabbing_inside_a_convex_polytope.md#delete) · [四维从内点取锥](1162_a_polynomial_partition_for_all_chords_between_designated_facets_in_dimension_four.md#cone) · [English proof](#english)

<a id="main"></a>

## 1　三维的一份填充同时处理直线和平面

**引理 1。** 给一只有 $v$ 个顶点的三维紧凸多胞体。1150 的同一份四面体划分满足以下各项。

* 总数为 $O(v)$，每条直线至多进入 $O(\log(2+v))$ 只开四面体。
* 若平面 $\Pi$ 避开全部原顶点，设它切过 $e$ 条原棱，则进入的开四面体数至多
$$
                    C\big(v^{1-\delta_0}+v^{1/2} e\big),        \tag{1}
$$
其中 $\delta_0>0$ 是绝对常数。

**证明。** 记某层的凸体为 $P$，下一层为 $P'$，删去度不超过 11 的独立集 $I$。$\Pi$ 避开每一层的顶点。若在顶点 $a$ 处删的角内有开四面体遇 $\Pi$，则在 $\{a\}\cup N(a)$ 中有两侧的点，故从 $a$ 发出至少一条被切中的棱。每角仅有常数只四面体。

现看 $P'$ 新出现的一条棱 $uv$。取一个线性函数在 $P'$ 上恰在该棱最大。若原体没有比这个最大值更高的点，则最大面中至少还有一位被删顶点，否则该棱原已存在。可改取在 $P'$ 上仍恰暴露这条棱，且不与任何被删顶点同值的函数。因为暴露这条棱的法向在 $(u-v)^\perp$ 内有相对开集，而任何另一个原顶点都不在 $uv$ 的直线上。故必有旧顶点更高。所有更高的点构成连通的上部顶点集，在 $I$ 内只能有一位 $a$。从 $u$ 和 $v$ 在旧体上各走一步严格上升，只能走到 $a$。于是新棱的两个端点都在 $N(a)$ 内。

因此每条被 $\Pi$ 切过的新棱也能由某个在本层具有被切棱的被删顶点支付。一位至多支付 $\binom{11}2=55$ 条。独立性使一条旧棱至多有一端被删。写 $e_i$ 为第 $i$ 层的被切棱数，则
$$
                        e_{i+1}\le 56 e_i.
$$
前 $t=\lfloor\log v/(2\log 56)\rfloor$ 层所穿开四面体至多 $C 56^t e\le C v^{1/2}e$。余下的顶点数至多 $v(47/48)^t$，从这里起全部四面体都计入也至多 $C v^{1-\delta_0}$，取
$$
                 \delta_0=\frac{\log(48/47)}{2\log 56}>0 .
$$
若提前到达常数规模，直接付末层的常数费用。第一项由 1150。$\square$

<a id="plane"></a>

## 2　四维投影的所有截面共用一份线性预算

**定理 2。** 设紧满维四维凸多胞体 $C$ 有 $h$ 张面。选内部点 $o$，将各三维面用引理 1 作四面体划分，再向 $o$ 作锥。所得划分满足
$$
 \begin{aligned}
 \#\{\Delta:\Delta^\circ\cap L\ne\varnothing\}
             &\le C_1 h\log(2+h)  &&(\dim L=1),\\
 \boxed{\displaystyle
 \#\{\Delta:\Delta^\circ\cap L\ne\varnothing\}
             \le C_1 h^{2-\delta_0}} &&&(\dim L=2).              \tag{2}
 \end{aligned}
$$
这里对所有直线或仿射平面同时成立，不需要指定旧面。总单形数至多所有三维面顶点数之和的常数倍。

**证明。** 直线界见 1162 第 3 节。对二维 $L$，先取一般位置，不经过 $o$。令 $M=\operatorname{aff}(L\cup\{o\})$，这是过内点的一张三维超平面。可令它避开 $C$ 的所有顶点。每张被切过的三维面 $B$ 上，径向投影必在平面 $\Pi_B=M\cap\operatorname{aff} B$ 内。若相应开锥遇 $L$，其底部开四面体必遇 $\Pi_B$。

记 $\Pi_B$ 切过 $B$ 的 $e_B$ 条棱。它们给出 $M\cap B$ 的全部顶点，恰好也是该多边形的边数。各 $M\cap B$ 是三维体 $C\cap M$ 的不同面。由于这个三维体至多有 $h$ 张面，所有多边形的边数之和至多 $6h$。每张 $B$ 本身至多有 $h-1$ 张二维面、至多 $2h$ 个顶点。由 (1)，所穿的四维单形总数至多
$$
       C'\left(h(2h)^{1-\delta_0}
                      +(2h)^{1/2}\sum_B e_B\right)
                           \le C_1 h^{2-\delta_0}.
$$
若 $L$ 位置特殊，在每只命中的开单形中取一点，充分小的一般位置扰动仍保留全部命中。对这份已经固定的划分取上界即可。$\square$

<a id="combine"></a>

## 3　与旧面间的直线估计同时使用

在 1162 第 2 节的外体单形与 $P$ 相交后，每只裁剪格本来就使用上述取锥。故 1162 的同一份最终划分除式 (2)、(3) 外，另有
$$
   \#\{\Delta:\Delta^\circ\cap L\ne\varnothing\}
           \le C\big((2+g)t\big)^C (1+h/t)^{2-\delta_0}
                                   \quad(\dim L=2).              \tag{3}
$$
这里粗算外体单形的全部多项式个数。只要 $t$ 和 $2+g$ 是 $h$ 的足够小正幂，仍有严格次二次界。用的是截面棱数的**总和**，若先对每张面把 $e_B$ 换成 $O(h)$，就失去这项节省。

<a id="english"></a>

## English proof

In the three-dimensional deletion hierarchy a cap met by a generic plane has a cut edge at its deleted vertex. Every new edge joins two old neighbours of a single deleted vertex. To see this, expose that edge in the retained hull by a functional avoiding ties with the deleted points. The higher vertices form a connected independent set, hence a singleton. An increasing edge from each endpoint reaches that vertex. Consequently the number of cut edges grows by at most a factor of 56 per level. Count only the first $\lfloor\log v/(2\log 56)\rfloor$ levels this way. The rest have at most $O(v^{1-\delta_0})$ tetrahedra in total.

For a plane in four dimensions project from the cone center. All the resulting planar sections of the three-dimensional facets are faces of a single three-dimensional convex section. Their total edge count is at most $6h$. Summing the first estimate proves (2). Generic perturbation preserves any finite list of open hits. The same filling works for the clipped pieces in Note 1162.
