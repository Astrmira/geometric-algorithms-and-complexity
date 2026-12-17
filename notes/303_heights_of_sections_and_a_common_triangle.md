# 303　截面高度与许多锚元组共用的一个三角形

2026-12-17 · [English proof](#english) · [第 2 问的体积比判据](304_weak_nets_from_occupied_simplex_volume_ratios.md#main) · [凸截面放大](278_a_sharp_threshold_for_convex_sections_of_transversals.md#threshold) · [平移网](282_planar_weak_nets_from_a_finite_list_of_vertical_shifts.md#main) · [有理数复算](../experiments/verify_section_volume_records.py)

<a id="ratios"></a>

## 1　原表上两组互补的比值

设 $P$ 为 $\mathbb R^d$ 中满仿射维数的有限标号表，$d\ge2$。写 $a=d-2$，$V(x_0,\ldots,x_d)$ 为点差行列式的绝对值。对长度为 $j\le d+1$ 的子元组 $X$，定义
$$
       B(X)=\max_{Y\in P^{d+1-j}} V(X,Y).
$$
允许重复标号。固定 $a$ 个有序锚标号 $A$，平面时 $A$ 为空。下式只在 $V(A,p,q,r)>0$ 时使用，$[u]=\lfloor\log_2 u\rfloor$。
$$
 b(r;p,q)=\left[\frac{V(A,p,q,r)}{B(A,p,q)}\right],\qquad
 c(p,q;r)=\left[\frac{V(A,p,q,r)}{B(A,r)}\right].                 \tag{1}
$$
设 $M_A$ 为固定 $r$、改变 $(p,q)$ 时 $b$ 的不同值数的最大值，$L_A$ 为固定 $(p,q)$、改变 $r$ 时 $c$ 的不同值数的最大值。空表计零。两者在任意可逆仿射变换下保持不变。$B$ 在全篇取自原表，包括只考察原表的一部分时。

第一组比值决定从每个标号出发要尝试哪些位移。第二组控制一条弦上方的高度能分成多少组。下面允许各个位移有不同的权。

<a id="weights"></a>

**容许权。** 对出现的每个 $(r,b)$ 赋正权 $w(r,b)$，要求对每一列 $(p,q)$ 都有
$$
  \sum_{j}\ \max_{r:\ c(p,q;r)=j}\ \frac{1}{w(r,b(r;p,q))}\le1 .       \tag{2}
$$
只对非空组求和。取 $w=L_A$ 总可行。每个出现的权至少为一。

## 2　从原单形算出截面高度

将原表最大体积单形送到 $0,e_1,\ldots,e_d$。每个点的坐标绝对值至多一，由替换单形顶点即得。对 $k+1$ 个点 $X$，令 $W_k(X)$ 为 $k$ 个点差的外积范数，$W_0=1$。有
$$
                   B(X)\asymp_d W_k(X).                            \tag{3}
$$
上界由点差有界。下界取绝对值最大的 $k$ 阶坐标子式，其绝对值至少为 $W_k/\sqrt{\binom dk}$。用其余坐标方向补齐行列式。若基点为 $x_0$，把每个补入的 $e_j$ 写成 $(e_j-x_0)-(0-x_0)$。展开至多 $2^{d-k}$ 项，每项绝对值至多 $B(X)$。这也涵盖退化情形。

取一组正交归一坐标 $(\pi,x,y)$，其中 $\pi$ 有 $a$ 个分量。在平面 $H=\pi^{-1}(v)$ 内，记录 $A$ 与单个标号 $r$ 给出的截点 $z_r$。要求 $\pi(A,r)$ 仿射无关，$v$ 在其单形相对内部，且对固定 $\gamma>0$ 有
$$
       \Delta_r=|\det_a \pi(A,r)|\ge\gamma W_a(A,r).                 \tag{4}
$$
这里 $\det_j$ 表示 $j+1$ 个点的点差行列式。$z_r$ 是唯一的重心组合，$r$ 的系数为
$$
       \lambda_r=C/\Delta_r,\qquad C=|\det_a(\pi A,v)|>0 .
$$
在 $d=2$ 时取 $C=\Delta_r=\lambda_r=1$，$z_r=r$。可交换 $x,y$ 的次序。

对不同截点 $z_p,z_q$，选满足 $|x_q-x_p|\ge |y_q-y_p|$ 的次序，这里坐标下标指截点。用 $\ell$ 表示弦所在直线的纵坐标函数。写
$$
      D_{pq}=|\det_{a+1}(\pi,x)(A,p,q)| .
$$
则
$$
 D_{pq}\asymp_{d,\gamma} B(A,p,q),\qquad
 h_r=|y_r-\ell(x_r)|=\frac{\lambda_r V(A,p,q,r)}{D_{pq}} .          \tag{5}
$$

**证明。** 令 $u$ 是 $\operatorname{aff}(A,p)$ 中满足 $\pi u=\pi q$ 的唯一点，$w_0=q-u$。用 $u$ 替换 $q$ 后同一重心组合给出 $z_p$，所以 $z_q-z_p=\lambda_q w_0$，且
$$
       D_{pq}=\Delta_p |x(w_0)|
          \ge \gamma W_a(A,p)\operatorname{dist}(q,\operatorname{aff}(A,p))/\sqrt2 .
$$
这里 $x$ 在向量上取线性部分。用 (3) 得下界，投影不增体积给上界。对 $D_{pq}$ 和 $V$ 分别把锚以外各点换为截点，行列式就乘上相应的 $\lambda$ 之积。用截点之间的差展开，得到
$$
 D_{pq}\lambda_p\lambda_q=C|x_q-x_p|,\quad
 V(A,p,q,r)\lambda_p\lambda_q\lambda_r=C|\det_2(z_p,z_q,z_r)|.
$$
两式相除即得 (5)。$\square$

因而固定 $r$ 后，$[h_r]$ 与 $b(r;p,q)+[\lambda_r]$ 的差为 $O_{d,\gamma}(1)$。固定 $(p,q)$ 后，同一 $c$ 组的正高度只占 $O_{d,\gamma}(1)$ 个二进区间，因为 $\Delta_r\asymp_{d,\gamma} B(A,r)$。这两个结论都不限制 $C$ 多小。

<a id="triangle"></a>

## 3　随机三角形同时接住许多平移点

为每个已记录的 $r$ 保留 $z_r$ 本身，权一。对每个 $b$，在 $b+[\lambda_r]$ 的一个足够大的固定整数邻域内遍历 $j$。在两种坐标次序中加入
$$
               (x_r,y_r\pm m\,2^j/16),\quad 14\le m\le29,\quad m\in\mathbb Z ,
$$
每项的权为 $w(r,b)$。重复的记录分开计。总权至多
$$
             C_{d,\gamma}\sum_r\left(1+\sum_b w(r,b)\right).       \tag{6}
$$

**引理。** 任取 $s\ge1$ 个已记录标号组成的子表 $S$。独立均匀有放回取 $p,q,u\in S$。则
$$
 \mathbb E\big[\text{落在 }\operatorname{conv}(z_p,z_q,z_u)
                  \text{ 内的 }S\text{ 平移记录总权，含原点记录}\big]
                       \ \ge\ \kappa_{d,\gamma}s .                 \tag{7}
$$
此处原点记录指未平移的一份。若三角形退化，仍取闭凸包。

**证明。** 对每对 $(p,q)$，在上面选定的次序中，把横坐标在两端之间的 $r$ 计为可用。若 $z_p=z_q$，只把截点也相同的 $r$ 计为可用。设数目为 $n_{pq}$。每三个标号总能排成可用的 $(p,q,r)$，只需在跨度较大的坐标上取两端。故 $\sum_{p,q} n_{pq}\ge s^3/6$。

对固定 $(p,q)$，在弦上的可用点单列一组，权下界为一。对其余可用点，按 $c$、真实高度档 $[h_r]$、所在弦侧以及在弦中点左边还是右边分组。中点任分一侧。组 $i$ 有 $n_i$ 项，$m_i$ 为本组 $w(r,b(r;p,q))$ 的最小值。由 (2)、(5) 和每个 $c$ 只有常数个细组，
$$
                         \sum_i 1/m_i=O_{d,\gamma}(1).
$$

在同一非零组内，若 $u$ 比 $r$ 更靠近本侧的弦端，以横坐标计且允许取等，则三角形在 $x_r$ 处从弦向该侧的高度至少为 $h_u/2$。这是从 $z_u$ 向另一个弦端线性插值得到的。令 $H_0=2^{[h_r]}$，把 $r$ 向弦移动 $\big(\lfloor16h_r/H_0\rfloor-2\big)H_0/16$，剩余高度在 $[H_0/8,3H_0/16)$，所以本次记录在三角形内。每组至少有 $n_i^2/2$ 对这样的 $(u,r)$。弦上组用未移动的记录，对该组内的所有对都成立。

于是固定弦、对 $u$ 求和所得权至少为
$$
            \frac12\sum_i m_i n_i^2
                  \ge\frac{n_{pq}^2}{2\sum_i1/m_i}.
$$
再对 $(p,q)$ 求和，用 Cauchy 不等式得到 $\Omega_{d,\gamma}(s^4)$。除以 $s^3$ 得 (7)。$\square$

**共用的含义。** 若许多锚元组都允许同一批 $S$，就对所有锚求和再取期望。存在**同三个标号** $p,q,u$，使各锚对应的三角形接住的总权达到 (7) 的总和。各平面三角形的顶点坐标可以依赖锚元组。这个依赖由重心有理式给出，下一篇用它把两次抽网合为一次。

<a id="english"></a>

## Heights of sections and three labels shared by many anchor tuples

Let $P$ be a finite labelled table spanning $\mathbb R^d$, $a=d-2\ge0$. Write $V$ for absolute affine determinant in dimension $d$ and $B(X)$ for the largest $V$ obtained by extending the tuple $X$ to $d+1$ entries from $P$. Always use the full support for $B$. For an ordered $a$-tuple $A$ use (1) whenever $V>0$, with $[z]=\lfloor\log_2 z\rfloor$. Let $M_A$ be the maximum number of $b$ values in a row $r$, and $L_A$ the maximum number of $c$ values in a column $(p,q)$. An empty table has counts zero. These are affine invariants. Give each occurring $(r,b)$ a positive weight $w(r,b)$ satisfying (2) in each column, summing over nonempty groups. Constant weights $L_A$ suffice.

**Geometry.** Send a maximum simplex of $P$ to $0,e_1,\ldots,e_d$. Replacing a vertex bounds each input coordinate by one in absolute value. For $k+1$ entries $X$ let $W_k(X)$ be the exterior norm of the differences, $W_0=1$. Boundedness gives the upper bound in (3). For the other direction complete a largest absolute coordinate minor by complementary coordinate vectors. Its absolute value is at least $W_k/\sqrt{\binom dk}$. Expand every added $e_j$ as $(e_j-x_0)-(0-x_0)$ at the chosen basepoint. Each of at most $2^{d-k}$ terms has absolute value at most $B(X)$.

Use orthonormal coordinates $(\pi,x,y)$ with $\pi$ of dimension $a$. Fix $H=\pi^{-1}(v)$. Record $z_r=\operatorname{conv}(A,r)\cap H$ as a point when the projected tuple is affinely independent, its relative interior contains $v$, and (4) holds for a fixed $\gamma>0$. Here $\det_j$ denotes an affine determinant in dimension $j$. The coefficient of $r$ is $\lambda_r=C/\Delta_r$ with $C=|\det_a(\pi A,v)|$. For $a=0$ put $C=\Delta_r=\lambda_r=1$ and $z_r=r$.

For distinct $z_p,z_q$ order the last two coordinates so the horizontal span dominates. Subscripts on coordinates refer to section points. Write $\ell$ for the affine function of the chord, $D_{pq}=|\det_{a+1}(\pi,x)(A,p,q)|$. We prove (5). Take the unique $u\in\operatorname{aff}(A,p)$ with $\pi u=\pi q$. Replacing $q$ by $u$ in the barycentric expression for $z_q$ gives $z_p$, so $z_q-z_p=\lambda_q(q-u)$. Thus
$$
 D_{pq}=\Delta_p |x(q-u)|\ge
      \gamma W_a(A,p)\operatorname{dist}(q,\operatorname{aff}(A,p))/\sqrt2 .
$$
Use (3) and contraction under orthogonal projection for comparability. Replacing the nonanchors in $D_{pq}$ and $V$ by their sections multiplies each determinant by the product of the corresponding coefficients. Expanding along differences of section points gives the two identities following (5), whose quotient gives the height formula.

For fixed $r$, the bin $[h_r]$ of every positive vertical height is within $O_{d,\gamma}(1)$ of $b(r;p,q)+[\lambda_r]$. For fixed $(p,q)$, the positive heights in any one $c$ group occupy only $O_{d,\gamma}(1)$ bins by $\Delta_r\asymp_{d,\gamma} B(A,r)$.

**Sampling lemma.** Keep one copy of $z_r$ of weight one. For each $b$ use all integers $j$ within a sufficiently large constant of $b+[\lambda_r]$ and add vertical displacements $\pm m2^j/16$, $14\le m\le29$ integral, in either coordinate order, with weight $w(r,b)$ per copy. This gives (6). For every subtable $S$ of $s$ recorded labels, three independent uniform draws $p,q,u$ from $S$ give a closed triangle containing expected weight at least $\kappa_{d,\gamma}s$ of these records from $S$, including unmoved copies.

Indeed, call $r$ eligible for $(p,q)$ when its horizontal coordinate lies between the endpoints in the dominant chart. For coincident endpoints require $z_r=z_p$. Each triple admits an eligible ordering by taking extremes in a coordinate of largest span. Thus the counts satisfy $\sum n_{pq}\ge s^3/6$. Group eligible points on the segment together with minimum weight one. Split the others by $c$, actual height bin, side of the chord and half of the horizontal span. For group sizes $n_i$ and minimum relevant weights $m_i$ we have $\sum_i 1/m_i=O_{d,\gamma}(1)$ by (2) and (5).

For at least half the ordered pairs $(u,r)$ in a positive-height group, $u$ is weakly closer horizontally to the adjacent endpoint. At $x_r$ the triangle extends at least $h_u/2$ from the chord by interpolation to the opposite endpoint. Put $H_0=2^{[h_r]}$. Moving $r$ towards the chord by $(\lfloor16h_r/H_0\rfloor-2)H_0/16$ leaves a height in $[H_0/8,3H_0/16)$, inside the triangle. On the segment every ordered pair works with the unmoved copy. Summing over $u$ gives weight at least $\sum m_i n_i^2/2\ge n_{pq}^2/(2\sum_i1/m_i)$. Summing over $p,q$ again by Cauchy gives $\Omega_{d,\gamma}(s^4)$. Dividing by $s^3$ proves (7) including degenerate triangles.

If many anchor tuples admit the same $S$, linearity of expectation gives **the same three labels** achieving the summed bound. Their three section points can depend rationally on the anchors. This permits a single sampling step in the [next proof](304_weak_nets_from_occupied_simplex_volume_ratios.md#english).
