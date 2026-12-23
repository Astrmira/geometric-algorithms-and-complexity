# 968　沿点和直线同时分箱，绝对连续的关联只能带条件原子

2026-12-23 · [一阶变化](757_at_most_one_direction_beyond_infinitesimal_projectivities.md#main) · [真实关联](762_nine_dimensional_rigidity_for_real_point_line_arrangements.md#main) · [English proof](#english)

<a id="main"></a>

## 1　两个方向共用一个数

实点变量为 $P=(x,y,X,Y)$，实直线变量为 $L=(s,b,a,c)$。前两个坐标表示点或直线，后两个坐标表示一阶变化。设有限正 Borel 测度 $\Lambda$ 支承在
$$
               y=sx+b,\qquad Y-sX=ax+c=:f .                         \tag{1}
$$
取两侧的有限正 Borel 测度 $\mu,\nu$，要求存在 $C<\infty$，对所有 Borel 集都有
$$
              \Lambda(A\times B)\le C\big(\mu(A)\nu(B)\big)^{2/3}. \tag{2}
$$
不要求两侧参考测度恰为边缘分布。称 $(x,y,s)$ 为关联坐标，与 $(x,s,b)$ 的换元保持体积。

**定理 1。** 若 $\Lambda$ 在关联坐标上的投影有非零绝对连续部分，则存在正质量的一批关联，其投影绝对连续，且
$$
                (X,Y)=V(x,y),\qquad (a,c)=W(s,b)                 \tag{3}
$$
对两张有界 Borel 表成立。更精确地，在能投影成绝对连续测度的任意子测度上，几乎处处 $(X,Y)$ 是 $\mu$ 给定 $(x,y)$ 的条件原子，$(a,c)$ 是 $\nu$ 给定 $(s,b)$ 的条件原子。

这不从 (2) 单独推出投影绝对连续。下文会用到 (2) 的临界指数，只有 $5/8$ 以上的固定指数尚不够。

<a id="boxes"></a>

## 2　厚度取两次方

先只证点侧。若结论失败，限制到正质量的反例，使关联投影绝对连续，点侧取值不为相应条件原子。作条件分解时，原子是否出现可由缩小闭球的质量读出，故这一限制可测。只在含全部坐标的一个固定有界盒子中保留正质量。

再把两侧参考测度限制到这些条件给出的点集和线集。因为所取边只用相应端点，(2) 对这些限制仍成立。点、线的二维原位置边缘在所取边下都绝对连续，用关联坐标和另一套等体积坐标分别看即可。可在两侧去掉参考位置边缘的奇异支集，再限到密度有统一上界的区域，仍保留正质量。以下 $\mu,\nu$ 表示这样限制后的参考测度，$\mu_{x,y}$ 为其条件概率测度，$\mu_0$ 为位置边缘。$\mu_{x,y}$ 几乎处处无原子，因为限制和重新归一化不能把非原子变为原子。

取 $0<h<1$。将 $x,s$ 各分为长 $h$ 的半开区间，左端点为 $x_i,s_j$。在这一对区间内，再把
$$
                y-s_j(x-x_i),\qquad f
$$
分别按 $h^2,h$ 分箱，左端点为 $kh^2,lh$。前三个指标给一只体积 $h^4$ 的底盒。每只四指标盒的边全落在 $A_{ijkl}\times B_{ijkl}$ 内，其中
$$
\begin{aligned}
 A_{ijkl}:\ &x_i\le x<x_i+h,\quad kh^2\le y-s_j(x-x_i)<(k+1)h^2,\\
             &|Y-s_j X-lh|\le C_0h,\\
 B_{ijkl}:\ &s_j\le s<s_j+h,\quad |b+s x_i-kh^2|\le 2h^2,\\
             &|a x_i+c-lh|\le C_0h .
\end{aligned}                                                       \tag{4}
$$
这是因为第三个坐标在两侧的差正好是 $(s-s_j)(x-x_i)$，而 $X,a$ 有界。只取有界盒子用到的指标。令 $u=\mu(A_{ijkl}),\,v=\nu(B_{ijkl})$，则
$$
           u,v=O(h^3),\qquad \sum u+\sum v=O(h^{-1}).                \tag{5}
$$
第一式只看二维位置。第二式对固定点只枚举 $j$，对固定直线只枚举 $i$，其余选择各有常数重数。

<a id="atoms"></a>

## 3　去掉一侧条件原子之后

记 $U_{ijk}=\max_l \mu(A_{ijkl})$。断言
$$
                        h\sum_{ijk}U_{ijk}=o(1).                   \tag{6}
$$
对几乎每个 $(x,y)$，独立取 $\mu_{x,y}$ 下的两个速度。两者几乎必不相等。它们的 $Y-sX$ 相等至多在一个 $s$ 成立，故由 Fubini，几乎每个 $s$ 下的投影分布无原子。于是该分布在任意长 $O(h)$ 区间上的最大质量趋于零。这里区间中心也可随 $h$ 变化，因速度有界，若最大值不趋零，取中心收敛子列就得到原子。

把 $U_{ijk}$ 界为对其位置平行四边形积分条件分布下的最大区间质量。区间中心可以用有理数放宽一个 $h$，保持可测。对 $i,k$ 求和没有重复。把每个 $h$ 倍的 $j$ 项写成在 $[s_j,s_j+h)$ 上的积分，由有界速度可把 $s_j$ 换成实际 $s$，半径增加 $O(h)$。支配收敛给出 (6)。

固定 $\delta>0$。有 $U_{ijk}>\delta h^3$ 的底盒共 $o_\delta(h^{-4})$ 只，故其并的三维体积趋零。关联投影的绝对连续性使这些盒中的质量趋零。在其余盒上，由 (2)、(5) 及柯西不等式，质量至多
$$
 C\sum (uv)^{2/3}
 \le C'\delta^{1/6} h\sum\sqrt{uv}
 \le C''\delta^{1/6}.
$$
先令 $h$ 趋零，再令 $\delta$ 趋零，矛盾。线侧的论证将 $U$ 换成 $\max_l v$，投影改为 $a x+c$，用 $x\in[x_i,x_i+h)$ 积分。对每个 $i$ 固定线后，$j,k$ 只有常数种选择。于是两侧都必须用原子。

最后，条件原子可以用可数张 Borel 表覆盖。例如在有界盒内用半开二进小格逐级分细，对每个正有理数 $t$ 列出包含条件质量至少 $t$ 的子格。无限延伸的路径至多 $1/t$ 条。子格能否无限延伸等价于任意深度都有这样的后代，是可数个可测条件。按字典序可测地取最左路径，读出极限点，再逐一删除已列原子后重复。路径上递减的集合质量至少 $t$，故极限点确在这些格内。这样在两侧各列可数张表，取一对负担正质量的表即可。$\square$

<a id="english"></a>

## English proof

Consider a finite incidence measure on $y=sx+b$, $Y-sX=ax+c$, with the rectangle bound (2) for two finite reference measures. On any submeasure with absolutely continuous $(x,y,s)$ projection, each velocity is almost surely an atom of its reference conditional law given its own position.

If this fails on the point side, restrict to positive mass using nonatomic velocities there. Restrict both reference laws accordingly. On the edge measure both position marginals are absolutely continuous by the two volume preserving charts. Discard the singular supports of the reference position laws and restrict to bounded densities and bounded variables, retaining positive mass. The point conditional laws are now nonatomic. Restrictions by separate endpoint sets preserve (2).

Partition $x,s$ at mesh $h$, $y-s_j(x-x_i)$ at mesh $h^2$ and the common value $f$ at mesh $h$. The product error $(s-s_j)(x-x_i)$ gives (4), hence (5) by bounded position densities and by summing first over the one free index on each side. A nonatomic conditional law has nonatomic projection $Y-sX$ for almost every $s$, by comparing two independent draws and applying Fubini. Its maximum mass on intervals of length $O(h)$ tends to zero. Bound the maximum over $l$ inside the conditional integral. Sum first over $i,k$, then replace $h$ times the $j$th summand by integration over its slope interval, enlarging the radius by $O(h)$. Dominated convergence gives (6).

The base boxes where this maximum exceeds $\delta h^3$ have total volume $o_\delta(1)$. Elsewhere (2) bounds the mass by $O(\delta^{1/6}h)\sum\sqrt{uv}=O(\delta^{1/6})$. This contradicts absolute continuity and positive mass. For lines use the projection $ax+c$ instead and sum over $j,k$ with bounded overlap. Both conditionals must use atoms. These can be enumerated measurably by following nested dyadic cells with mass above each positive rational threshold. Some pair of choices carries positive mass.
