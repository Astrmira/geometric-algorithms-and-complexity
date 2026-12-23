# 978　同一份点律上同时可用的三个极限方向

2026-12-23 · [可用换图](976_one_diffuse_projection_suffices_for_the_real_flag_limit.md#setup) · [秩与乘法尺度](977_rank_intervals_and_multiplicative_scales_in_an_incidence_table.md#product) · [English proof](#english)

<a id="triple"></a>

## 1　两次分开方向

仍用 976 的几何条件及 977 的极限约定。假设在任何可用换图中都找不到 976 引理 1 的一维无原子部分。

**引理 1。** 可在正质量点集 $D$ 上选出三组线 $B_1,B_2,B_3$ 和一次可用换图，使每个点通往每组的原条件质量都至少为固定的 $\eta>0$。在新坐标 $(t,z)$ 下三组线的斜率分别一致趋于三个不同的有限实数 $c_1,c_2,c_3$。对这些线，新横向因子的绝对值至少为固定正常数。

**证明。** 在全表使用 977 引理 2 及其后的窄化。在正质量点集上保持通往两组的条件质量下界。记窄组中心为 $s_*$，宽度 $o(g)$，另一组到 $s_*$ 的距离至少 $g\ge\omega$。

只在这些点通往窄组的关联上，再用一次 977 引理 2 及窄化。保留的点仍可通往原来的远组。记第二次窄化中心为 $s_0$，新间距为 $g'\ge\omega$，第二次得到的远组为 $B'$，其斜率满足 $|s-s_0|\ge g'$，并全在第一次窄组内。把 $B'$ 限制到那些有正的所选点邻接的线。还可先删掉所选点条件质量小于 $\xi$ 的线，取 $\xi$ 足够小，只损失任意小固定量的边。这里用线的原条件概率，所选点指第二次操作保留的点。剩余线集有正质量。

由 977 第 4 节的对偶结论，在上述线集上有一份正质量使
$$
                   h\le |s-s_0|\le2h,\qquad
                     h\ge g'/2,\qquad h=o(g).
$$
因每条这样的线仍有至少 $\xi$ 条件质量到所选点，这些边也有正质量。以 $h$ 为单位看 $(s-s_0)/h$，由 976 推论 2，极限有原子 $a$，$1\le |a|\le2$。只保留其中趋于 $a$ 的正质量部分，再按点的条件概率下限删点。各次所用阈值都是先前正质量常数的函数。最后在同一批点上同时有三组条件概率下界，各组在
$$
                        x'=x,\qquad y'=(y-s_0x)/h
$$
中的斜率分别一致趋于 $0,a,\infty$，最后一项指绝对值趋于无穷。

再作一次固定的实旋转，避开这三条极限方向的竖直情形。斜率极限变成三个不同的有限实数。横向因子为某个 $d_1+d_2(s-s_0)/h$，前两组有固定正的绝对值下界，最后一组绝对值趋于无穷。矩阵、逆和所有坐标均有幂界。$\square$

<a id="projection"></a>

## 2　任一正质量点集能分出两团

记点的新位置为 $Z=(t,z)$，用 $\pi=\mu|_D/\mu(D)$。一条新直线记为 $z=u t+v$，原边在此图中的最大纵向误差仍可忽略。选两个线性无关的固定线性形式 $T_1,T_2$，都不在 $(1,c_i)$ 上取零值。可以取 $T_1=t,\ T_2=t+\alpha z$，其中 $\alpha\ne0$ 充分小。

**引理 2。** 对 $T=T_1,T_2$ 中的任何一个，下面三项成立。

1. 在 $D$ 中，长 $c\omega$ 的任一 $T$ 区间都有 $\pi$ 质量 $o(1)$，其中 $c>0$ 充分小且固定。
2. 对任何正 $\pi$ 质量子集及任一移动中心 $a$，有尺度 $r\ge c'\omega$ 使 $r\le|T-a|\le2r$ 在此子集中有正质量。
3. 对任何中心 $a$、尺度 $r$，若它们和 $1/r$ 都有幂界，则在有界窗口内 $(T-a)/r$ 对任意正质量点子集的极限只有原子。

**证明。** 以 $T$ 作新横坐标，另取一个独立形式为纵坐标。仍是可用换图，三组斜率有不同的有限极限，横向因子仍至少为固定正常数。每行上的 $T$ 是原 $x$ 乘横向因子再加常数和可忽略误差。第一项由原行的短区间条件得到，先数 $B_1$ 的边，再用 $D$ 中每点到 $B_1$ 的条件质量下界。

第二项中先去掉 $|T-a|<c\omega/2$。将第一组的极限斜率从斜率中减去，以 $T-a$ 为横参数。与 977 第 4 节同样改写两侧常数项后，前两组直接满足 977 式 (4)，$g$ 可取固定正常数。由该篇引理 3 即得。第三项只需在 $B_1$ 的边上应用 976 推论 2。点上的边缘以固定正常数支配 $\pi$，故结论传给所述点子集。$\square$

**引理 3。** 每一正 $\pi$ 质量子集 $U$ 都含两份正质量部分，分别落在两只半径 $o(r)$ 的球内，两球心相距 $r\ge c''\omega$，其中 $c''>0$ 为固定常数。球心及半径尺度有幂界。此处的正质量可以依赖 $U$。

**证明。** 在 $U$ 内取独立两点 $P,Q$，分布为 $\pi$ 在 $U$ 上的条件律。断言有 $d\ge c_0\omega$ 使
$$
                     d\le\|Z(P)-Z(Q)\|\le2d                        \tag{1}
$$
有正概率。否则由引理 2 第一项及范数等价，所有倍率二的距离段概率一致趋零，包括小于 $c_0\omega$ 的段，$c_0$ 取充分小。对正概率的一批有序点对，可固定 $T$ 和常数 $c_1>0$ 使
$$
            T(P)-T(Q)\ge c_1\|Z(P)-Z(Q)\| .
$$
再要求两者之间有一个固定分位分界 $a$，仍有正概率。确实按 $U$ 内的 $T$ 作足够多但固定个数的等质量分位组，同组概率任意小，原子误差由引理 2 第一项控制。可以同时要求
$$
                T(P)-a\ge (T(P)-T(Q))/2
$$
或对 $Q$ 的对称式，固定其中概率为正的一种。取前一种。选出一批 $P$，使在给定它时上述点对事件的概率有正常数下界，且这些 $P$ 自身有正质量。由引理 2 第二项，$T(P)-a$ 落在某一倍率二的区间中仍有正质量。对这些点对，两点距离与 $T(P)-a$ 相差至多固定倍率，矛盾。

用边长 $d/100$ 的方格覆盖平面。对 (1) 中的格对，每格只有有界个可能的搭档。含有一个质量不足 $\gamma$ 的格的这些格对总概率至多 $C\gamma$，由独立性和有界搭档数。因此可选两只各有正质量且相距至少 $0.9d$ 的格。在每格内以 $d$ 为单位看 $T_1,T_2$，由引理 2 第三项，两边缘极限都集中在可数集上，故位置极限有原子。分别缩到围住一只原子的 $o(d)$ 球仍有正质量。取两球心间距离为 $r$ 即可。$\square$

<a id="english"></a>

## English proof

Suppose no admissible chart has a diffuse horizontal component. Apply Lemma 977.2 with its narrowing twice, the second time only to edges from the retained points into the first narrow group. All surviving points still have a fixed proportion of incident lines in the original far group. In the new far group discard lines with too few of the retained points. By the dual of Section 977.4 a positive set of the remaining lines lies at one multiplicative distance scale $h$ from the second narrow center $s_0$. This scale is at least half the second gap and negligible compared with the first gap. The scaled slope has an atom bounded away from zero there. Narrow to it and trim points by conditional mass once more. Under $(x,y)\mapsto(x,(y-s_0x)/h)$ the three limiting directions are zero, a fixed nonzero slope, and vertical. Rotate to three distinct finite directions. Horizontal factors are bounded away from zero.

For two independent linear forms transverse to those directions, the corresponding scalar has negligible mass in every interval of sufficiently small fixed multiple of $\omega$ by the row condition and the pointwise lower bounds into each group. Its distance to any moving center on any positive subset has mass in a factor-two interval by Lemma 977.3 with the first two groups. Every bounded rescaling with the stated power bounds has only atoms in the limit by 976.

In each positive subset take two independent points. If their distance had negligible mass in every dyadic annulus, choose one of the forms detecting a fixed fraction of the distance on a positive set of pairs. Separate their ranks by one of finitely many quantile cuts. One endpoint is at least half the scalar gap from this cut. Keep endpoints with a positive conditional chance of the event and apply the preceding distance-to-center conclusion. This contradicts the assumed absence of a distance scale. At a positive distance scale, use grid squares of one hundredth that side. Each square has boundedly many partners, so some pair of well-separated squares has both masses bounded below. In the scale of a square both scalar projections have purely atomic limits, hence the joint limit has an atom. Narrow around one in each square. This yields Lemma 3.
