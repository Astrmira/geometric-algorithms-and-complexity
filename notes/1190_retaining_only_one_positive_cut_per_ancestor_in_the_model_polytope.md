# 1190　递归中只把每代的一道正侧约束交给下一代

2026-12-24 UTC · [面计数](1183_counting_vertices_of_a_clipped_simple_polytope_by_old_faces_and_new_constraints.md#main) · [放松顺序](1184_peeling_an_inner_polytope_with_one_order_for_total_size_and_every_line.md#line) · [五维使用的阈值](1185_shrinking_the_vertex_count_to_the_next_lower_power_of_the_facet_count.md#round) · [English proof](#english)

<a id="main"></a>

## 1　模型和实际占用的区域

设 $P$ 是满维有界简单 $d$ 维多胞体，$v$ 个顶点。记 $a=\lfloor d/2\rfloor$，$d\ge4$。令 $2\le t\le v$。按 1170 的顶点抽样在 $P$ 中取 $O_d(t\log(2+t))$ 个顶点，击中每个含超过 $v/t$ 个顶点的开半空间，另补 $d+1$ 个仿射独立顶点。允许再加入 $O_d(t\log(2+t))$ 个任意点，均在 $P$ 中。

令这些点的凸包为 $K$，则面数
$$
                       T\le C_d(t\log(2+t))^a .                 \tag{1}
$$
理由是取极体后至多有这么多点数所对应的原始不等式，即 $O_d(t\log(2+t))$ 道。扰动极体的不等式到简单位置，原有每个顶点都有一个唯一暴露它的线性泛函，扰动充分小时各有一个不同的新顶点趋近它。对简单逼近应用 1183 式 (1)。

<a id="one"></a>

## 2　只用一张平面缩小模型

用 1184 的严格外移及删除次序。在删除 $f_i\le0$ 时还保留其他下标 $S_i$。实际新增侧与一个较大的模型分别为
$$
       D_i=P\cap\{f_i\ge0\}\cap\bigcap_{j\in S_i}\{f_j\le0\},
       \qquad P_i=P\cap\{f_i\ge0\}.
$$
只处理 $D_i$ 有内部的情形。$P_i$ 满维且简单。若正侧有 $m$ 个原顶点，则 $P_i$ 的新顶点均在两侧异号的原棱上。每条这样的棱可由其正端支付，故
$$
                    \boxed{v(P_i)\le (d+1)m\le (d+1)v/t.}         \tag{2}
$$
这里没有任何原面数的附加项。

**引理 1。** 递归可只处理 $P_i$。其输出在返回父结点时才限于 $D_i$。在到达终端以前不对这些限制重新切单形。同一条直线若在本结点有到访输出的孩子，孩子总数至多 $C_d\log(2+T)$。

**证明。** 终端块和中心块沿一条路径限制到其全部祖先所要求的半空间即可。每条路径每代至多添加 $T$ 道负侧约束。返回后实际不同孩子的开部不交，因为它们分别在 $D_i^\circ$ 中。任何到访某个孩子开输出的直线都进入该 $D_i^\circ$。故只在已经限制的结果上使用 1184 的直线界。未限制的 $P_i$ 之间可以有大量重叠，不能对其直接使用直线界。

在每个模型内部由 $K$ 和各个 $D_i$ 的填充作 1184 第 4 节的极限。先把该路径上所有祖先限制固定。对有内点的真实部分，限制后内部稠密，取极限可直接覆盖。空的或只有低维的真实部分不用输出。也可先用有界个数的闭凸交块表示输出，最后统一作单形化。$\square$

<a id="leaf"></a>

## 3　限制的实际代价

若有 $w$ 个顶点的简单模型在终端被额外 $b$ 道半空间限制，则满维交块可用至多
$$
                          C_d w(1+b)^{C_d}                      \tag{3}
$$
只单形填充。每个顶点位于原模型一张最小面 $F$ 的相对开部，原面数合计至多 $2^d w$，包括模型本身。对固定 $F$，取至多 $d$ 道附加紧约束在其仿射包内即可确定顶点。每个顶点处紧的原面至多 $d$，紧的附加面至多 $b$，故旗标数也只乘关于 $1+b$ 的固定次幂。若终端是一只已划好的单形，用同一论证只乘多项式因子。

式 (2) 仅说一条路径上的模型足够小。它不限制所有模型的顶点总数，下一步必须另外支付 (1) 的分支代价。

<a id="english"></a>

## English proof

Take a vertex net in a simple polytope and let $K$ be its hull, possibly enlarged by a comparable number of points. Polarity and Note 1183 give (1). Expand the constraints of $K$ slightly outwards and remove them in the order of Note 1184. At step $i$ recurse only on the model $P_i=P\cap\{f_i\ge0\}$. The positive side has at most $v/t$ original vertices. Every new vertex of this single clip lies on an edge with a positive endpoint. Simplicity gives (2) in every dimension.

Keep the remaining negative constraints as a list to apply only to the final output on a path. Open outputs are contained in the actual gains, so the line bound applies to the actual children even though the models overlap. A terminal model with $w$ vertices clipped by $b$ extra inequalities costs at most (3) by counting original minimal faces and extra tight constraints. The total number of branches must still be paid.
