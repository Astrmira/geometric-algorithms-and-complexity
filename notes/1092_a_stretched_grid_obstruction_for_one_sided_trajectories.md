# 1092　只有单向轨迹时，线性刺穿即使在水平情形也不成立

2026-12-23 UTC · 手册第 2 问 · [轨迹问题](1091_piercing_initial_segments_of_moving_points_and_the_planar_weak_net.md#problem) · [English proof](#english)

<a id="main"></a>

## 1　两个反例尺度

**定理 1。** 采用 1091 的记号，对充分大的 $s$ 有
$$
                  G(s)=\Omega(\log s),\qquad
                  G_*(s)=\Omega(\log\log s).                        \tag{1}
$$
所有行都可等权、水平，因而这些下界并不依赖轨迹换序。对于第二项，所有贡献行的出现下标到目标下标的距离还可相差至多两倍。允许在平面任意位置刺穿。

方法来自 [Bukh、Matoušek、Nivasch 的阶梯凸集下界，特别是 §2](https://arxiv.org/pdf/0812.5039#page=6)。下面保留一个共同的终点横坐标，直接验证整个水平初始段都在真实凸包中，再处理有下标限制的时刻表。

<a id="grid"></a>

## 2　把刺点向右投到一个整数表项

置 $m=2^h$，$h\ge 6$，$L=4m$，$x_i=L^i$，$1\le i\le m$。输入为 $m^2$ 条单位权重的水平轨迹，从 $(x_i,y)$ 出发，其中 $1\le i,y\le m$ 为整数。先把所有 $x_i$ 用作截止时刻。

任选至多 $m/16$ 个平面点。在 $[x_1,x_m]\times[1,m]$ 外的全部忽略。把余下 $(x,y)$ 映成整数表项 $(i,\lfloor y\rfloor)$，$i$ 是首个使 $x_i\ge x$ 的下标。

选择公共角 $(e,b)$，其中 $m/2<e\le m$、$1\le b\le m/2$，两个坐标独立均匀取整。对 $2\le t\le h-1$ 考虑整数矩形
$$
      B_t=[e-2^t+1,e]\ \times\ [b,b+2^{h-t}-1].
$$
任一表项对于给定 $t$ 至多属于 $m$ 个角对应的矩形。角有 $m^2/4$ 个，故 $B_t$ 含映射后刺点的概率至多 $1/4$。于是存在一个角，至少 $3(h-2)/4$ 个矩形为空。记它们的并为 $U$。

取所有 $(x_i,y)$、$(i,y)\in U$ 的真实平面凸包 $K$。其内任一点 $(x,y)$ 按上面的规则映回 $U$。确实，写成这些网格点的凸组合。来自列号大于 $i$ 的总系数至多 $x_i/x_{i+1}=1/L$，末列视为零。其余点均在不晚于 $i$ 的列，因此同样的高度在第 $i$ 列也出现，且该列为从 $b$ 起的整数区间。后面列对上端的超出量至多 $m/L<1$，所有点的高度都至少为 $b$。故下取整后的高度仍在该列。于是 $K$ 没有命中任何预给刺点。

每个空矩形只看距离 $e$ 为 $2^{t-1},\ldots,2^t-1$ 的那些列，贡献恰好 $m/2$ 项，这些项互不重复且都早于 $e$。从每一项到第 $e$ 列同高点的整段都在 $K$ 内。取门槛 $q=3m(h-2)/8$，所需刺点数大于 $m/16$，而总质量除以门槛仅为 $8m/(3(h-2))$。这给出第一项下界，任意大 $s$ 取最大的不超过它的二次幂即可。

<a id="schedule"></a>

## 3　加上出现下标限制

保留真实横坐标和全部轨迹，增加截止时刻，使 $x_i$ 成为第 $2^i$ 个时刻。增加的时刻可在相邻两列之间任意插入，第一列前再放一个。每条轨迹的附着下标恰为 $2^i$。若 $i<e$，则
$$
                  2^{e-1}+1\le 2^e-2^i+1\le 2^e-1 .
$$
第 2 节贡献的全部整段仍可同时收取，这次用 1091 的 $a=2^{e-1}$。时刻数为 $2^m$。取不超过 $\log_2 s$ 的最大二次幂为 $m$ 即得 (1)。$\square$

插入的空时刻可以换成仅有极小正权重轨迹出现的时刻，总质量增量任意小。若坚持等权，同时把原轨迹各复制足够多份即可。第二项没有给出 $\Omega(\log s)$。特别地，本例只排除 1091 中通用的单向常数界，没有给出一般平面弱网在 $R^{3/2}$ 附近的下界。

<a id="english"></a>

## English proof

Use the stretched grid idea of [Bukh, Matoušek and Nivasch, Section 2](https://arxiv.org/pdf/0812.5039#page=6). Start a horizontal trajectory at every grid point $((4m)^i,y)$, $1\le i,y\le m=2^h$. Round any guard inside the bounding box up to a column and down to an integral height. For an anchor $(e,b)$ uniform in the bottom right quarter of the index square, form the $h-2$ rectangles displayed in Section 2. For each type a fixed rounded guard belongs to at most $m$ of the $m^2/4$ possible rectangles. With at most $m/16$ guards, some anchor gives at least $3(h-2)/4$ empty rectangles.

The convex hull of the corresponding physical points misses all guards. In a convex combination rounding up to column $i$, the weight on strictly later columns is at most $1/(4m)$. Every earlier height occurs in column $i$, whose heights form an integer interval with common bottom $b$. The excess above its top is less than one. Rounding a hull point therefore lands in the empty union.

The left half of each empty rectangle contributes $m/2$ distinct trajectories strictly before $e$, all contained through the common deadline $x_e$. This gives $G(m)\gtrsim h$. Make $x_i$ the deadline of index $2^i$ by inserting additional times. All the charged indices now satisfy the restricted condition with $a=2^{e-1}$. This gives $G_*(2^m)\gtrsim h$. Monotonicity proves (1).
