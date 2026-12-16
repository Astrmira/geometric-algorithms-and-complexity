# 264　平面弱网下界再提高一个双对数因子

2026-12-17 · [English proof](#english) · [初始构造](263_planar_weak_nets_by_separated_bending.md) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　加强下界

**定理。** 对一般平面凸集，记 $f_2(R)$ 为弱 $1/R$ 网的最坏最小大小。则对充分大的实数 $R$，
$$
                       f_2(R)=\Omega\left(R\,\frac{(\log R)^2}{\log\log R}\right).
$$
可取整数一般位置，样本总量与右侧同阶。只要求刺中指定的有限批子集凸包即足够，刺点任意。

[笔记 263](263_planar_weak_nets_by_separated_bending.md) 的每个坐标对只提供一个方向。现在让同一对提供一批斜率。两条相邻曲线的弯曲程度只差常数倍。同一刺点可使许多方向都难以用一个格点替代。我们给每条线分别指定可替代它的格点集合，控制的是这些集合大小之和。

## 2　格线的规模和投影

取 $h\ge4$，记
$$
 L=1+\lfloor\log_2 h\rfloor,\quad D=\binom h2 L,\quad
 q=2D,\quad B=2h+1,\quad M=Bq,\quad G=\{0,\ldots,M-1\}^{h+1},\quad N=M^{h+1}.
$$
坐标编号从 $0$ 至 $h$。每对 $1\le i<j\le h$ 用方向
$$
              d_{ij,a}=B e_0+a(e_i+e_j),\qquad a=1,2,4,\ldots,2^{L-1}.
$$
取起点 $b\in G$ 满足 $b_0<B$，$b_i,b_j<M-(q-1)a$。在对应直线上取 $b+td_{ij,a}$，$t=0,\ldots,q-1$，记此点集为 $P_\ell$。因 $B$ 为奇数且 $a$ 为二的幂，方向是本原的。由第零坐标范围可知直线上全部格点恰为所取的 $q$ 点，起点唯一。每方向的线数至少为
$$
 B(M/2)^2 M^{h-2}=N/(4q).
$$

先投影为 $(s\cdot x,w\cdot x)$，$s$ 的每个分量在 $(1,2)$ 内，$s,w$ 联合一般。样本无重合，投影的平行线仍不交，不同方向给不同斜率。另有

**引理 1。** 任意三个投影线段若有公共点，则对应的原线段有公共点。此处允许公共点不在格上。

**证明。** 各投影线共点的必要条件是三个线方程的三阶行列式为零。线方程可直接由投影后的起点和方向写出，系数是 $s,w$ 的多项式。若三条原线方向线性无关，固定 $s$ 后，[笔记 263 的投影证明](263_planar_weak_nets_by_separated_bending.md)原样适用。具体地，把线参数化为 $b'_i+t u_i$，$s\cdot b'_i=0$，$s\cdot u_i=1$。若行列式恒为零，则对 $j=2,3$ 有
$$
 w\cdot(b'_j-b'_1)=c\,w\cdot(u_j-u_1)
$$
且两式共用一个与 $w$ 无关的常数 $c$。这由交叉相乘后两个独立线性形式互素得出。故原线共点。

还需检查三个两两不平行的方向张成一个二维空间 $U$ 的情形。若原线在同一仿射平面内，投影限制为仿射同构，结论直接成立。否则，取一组把 $U$ 同构到平面的投影，任一这样的投影都可在一个固定补空间上自由变化。设平面像方向为 $v_i$，线的起点在补空间的分量为 $c_i$。给补空间上的投影增加 $x\mapsto \lambda(x)z$，三条平面线分别平移 $\lambda(c_i)z$。若始终共点，取 $z=v_1$，第一条线不变，交点在第一条线上。由另两线各自算出交点位移为 $\lambda(c_2)v_1$ 与 $\lambda(c_3)v_1$，故 $c_2=c_3$。再取 $z=v_2$ 得三者相同，矛盾。此处仅为证明多项式不恒零，可以在 $(1,2)^{h+1}$ 之外试取 $s$。有限多个非零多项式的零集在指定开集内均可同时避开。由于每条线上的投影单射，投影线段的共点确实来自原线段内。证毕。

## 3　一个刺点在全部线上的代价

将坐标对任意编号 $r(i,j)=1,\ldots,\binom h2$，取
$$
 g(x)=\sum_{i<j,\ i\ge1}\delta^{r(i,j)}x_i x_j,\qquad
 F(x)=(s\cdot x,w\cdot x+g(x)).
$$
记 $C_\ell=\operatorname{conv}F(P_\ell)$。如前，由有限紧集的不交性，充分小的 $\delta>0$ 保持平行线整凸包不交，并使任何含有同一 $z$ 的三个整凸包来自共点的原线段。

**引理 2。** 对每个 $z\in\mathbb R^2$，存在 $Y_{z,\ell}\subseteq P_\ell$，满足
$$
 \sum_\ell |Y_{z,\ell}|\le 100q,\qquad
 S\subseteq P_\ell,\ z\in\operatorname{conv}F(S)\ \Longrightarrow\
 Y_{z,\ell}\cap S\ne\varnothing .                                    \tag{1}
$$

**证明。** 不含 $z$ 的整凸包用空集。若至多两个整凸包含 $z$，各用整条线即可。否则所有相关原线有同一交点 $p$，由引理 1 对固定两条线和每条其余线应用即可。以 $p$ 为原点计步，线上参数 $t$ 间距为一，未必是整数，但均满足 $|t|\le q$。写
$$
 (u,v)=z-F(p),\qquad w'=w+\nabla g(p),\qquad
 m_\ell=(w'\cdot d_{ij,a})/(s\cdot d_{ij,a}).
$$
非线性项仍只有一项。故
$$
       F(p+td_{ij,a})-F(p)=
       \big((s\cdot d_{ij,a})t,\ (w'\cdot d_{ij,a})t+\delta^{r(i,j)}a^2t^2\big).
$$
所需的任何凸组合对 $t^2$ 的均值都相同，等于
$$
               T_\ell=\frac{v-m_\ell u}{\delta^{r(i,j)}a^2}\in[0,q^2].
$$
令 $Y_{z,\ell}$ 由 $|t|\le\sqrt{T_\ell}$ 的点组成，则满足 (1) 的命中要求，且大小不超过 $1+2\sqrt{T_\ell}$。

**较早的组每条线最多记一个点。** 按坐标对分组。若所涉坐标对至少有三组，从编号最大的两组各取一条线。其斜率差在 $\delta\to0$ 时趋于非零值。其余较早的组中，每条线的 $v-m_\ell u$ 是这两个残差的有界系数线性组合。因此 $T_\ell\le C_{h,q,s,w}\delta$，统一选小 $\delta$ 后小于 $1/4$。这些线每条最多记一个点，总计至多 $D$。若只有一两组则无需此步。

**单组内的求和。** 固定一个坐标对，令 $A$ 为在该组内出现的二次幂 $a$ 的集合。同一 $a$ 至多有一条相关直线。存在实数 $c,b$ 使
$$
       T_a=\frac{c+ba}{a^2\, s\cdot d_{ij,a}},\qquad
       B\le s\cdot d_{ij,a}\le4B.                                    \tag{2}
$$
第一式只需将 $v(s\cdot d)-u(w'\cdot d)$ 展开并除以共同的 $\delta^{r(i,j)}$。若 $c=b=0$ 则无需估计。去掉满足 $|c|/2\le |b|a\le2|c|$ 的至多三个值，每个只付 $\sqrt{T_a}\le q$。若有其余值，令 $a_0$ 为其最小者，则
$$
 |c|+|b|a_0\le3|c+ba_0|\le12B a_0^2 q^2 .
$$
在余下的每个 $a$ 上，$|c|+|b|a\le(a/a_0)(|c|+|b|a_0)$，从而
$$
 \sum_{a\in A}\sqrt{T_a}\ \le\
 3q+\sqrt{12}\,q\sum_{j=0}^{\infty}2^{-j/2}<15q .
$$
包含常数项在内，所有线合计至多 $D+60q$，这证明了 (1)。证毕。

## 4　结论

在每条线取所有 $q/2$ 元子集像的凸包作为查询。设 $X$ 命中全部查询，则每条线上的替换集并集有至少 $q/2$ 个点。引理 2 给出
$$
        100 q |X|\ge \sum_\ell \left|\bigcup_{z\in X}Y_{z,\ell}\right|
        \ge \frac{DN}{4q}\cdot\frac q2 ,
        \qquad |X|\ge \frac{N}{1600}.
$$
令 $R_h=2N/q$，则 $\log R_h\sim3h\log h$，且
$$
     q=\Theta(h^2\log h)
       =\Theta\left(\frac{(\log R_h)^2}{\log\log R_h}\right).
$$
对 $R_h\le R<R_{h+1}$ 取 $\lfloor R/R_h\rfloor$ 份彼此分离的拷贝。每个指定查询的质量至少 $1/R$，而 $h\sim\log R/(3\log\log R)$。一般位置与整点化同[笔记 263 §4](263_planar_weak_nets_by_separated_bending.md#count)。证毕。

**推论。** 给上述样本每点分配 $2/q$ 的权重，在单份构造上得到分数刺穿数不超过 $R_h$，整数刺穿数至少 $N/1600$。一般 $R$ 的拷贝构造同理。于是平面凸多边形刺穿的积分间隙至少可达 $\Omega((\log R)^2/\log\log R)$，其中 $R$ 是允许的分数预算上限。

<a id="english"></a>

## A planar lower bound of order at least $R(\log R)^2/\log\log R$

**Theorem.** For every sufficiently large real $R$, a planar set of $N=\Theta(R(\log R)^2/\log\log R)$ points can require $\Omega(N)$ points in a weak $1/R$-net for convex sets. The conclusion allows arbitrary piercing points and integer samples in general position.

We use the rich-line subset method of [Bhore, Browne and Zheng](https://arxiv.org/abs/2610.40982). The [first bending construction](263_planar_weak_nets_by_separated_bending.md#english) used one direction per coordinate pair. To obtain the extra factor, allow a geometric progression of directions per pair and bound their combined replacement cost.

**Grid.** Take $h\ge4$, $L=1+\lfloor\log_2 h\rfloor$, $D=\binom h2 L$, $q=2D$, $B=2h+1$, $M=Bq$ and $G=\{0,\ldots,M-1\}^{h+1}$ of size $N$. For each $1\le i<j\le h$ use directions
$$
                 d_{ij,a}=Be_0+a(e_i+e_j),\qquad a=1,2,4,\ldots,2^{L-1}.
$$
In each direction take the $q$-term progressions with initial point $b\in G$ satisfying $b_0<B$ and $b_i,b_j<M-(q-1)a$. Their supporting lines are distinct within a direction since $\gcd(B,a)=1$. There are at least $B(M/2)^2M^{h-2}=N/(4q)$ per direction.

**Projection.** Choose a generic linear projection $(s\cdot x,w\cdot x)$ with $1<s_i<2$. The sample is injective, different directions have distinct slopes, and distinct parallel lines project to distinct parallel lines. Whenever three projected segments meet, the original segments have a common point. Indeed, the [projection lemma](265_projecting_flat_queries_and_quadratic_moments.md#english) applied to the supporting lines in dimension two leaves at most two distinct preimages, so two coincide at an original line intersection. Include the finitely many such intersection points as zero-dimensional spaces in that lemma. Their codimension two rules out a second preimage at the same image. This argument also covers coplanar directions and nonintegral intersections.

**Bending.** Give the coordinate pairs distinct ranks $r(i,j)$ starting at one. Put
$$
 g(x)=\sum_{1\le i<j\le h}\delta^{r(i,j)}x_i x_j,\qquad
 F(x)=(s\cdot x,w\cdot x+g(x)).
$$
Take $\delta>0$ sufficiently small after fixing all other data. Since the family is finite and its hulls are compact, empty intersections of triples and disjointness of parallel pairs persist when segments are replaced by the hulls of their bent progressions.

For each piercing point $z$ we mark at most $100q$ labels counted with their lines, so every subset on a line whose image hull contains $z$ contains a mark on that line. Ignore full hulls missing $z$. If at most two remain, mark them in full. Otherwise all remaining original lines pass through one point $p$, by taking triples through a fixed pair. Put $(u,v)=z-F(p)$ and $w'=w+\nabla g(p)$. In step coordinates from $p$, the parameters $t$ on one progression are spaced by one, with $|t|\le q$. Only one product has a quadratic term, so every convex representation of $z$ on this line has the same mean of $t^2$, namely
$$
 T_a=\frac{v-m_a u}{\delta^{r(i,j)}a^2},\qquad
 m_a=\frac{w'\cdot d_{ij,a}}{s\cdot d_{ij,a}}.
$$
Mark the labels with $|t|\le\sqrt{T_a}$. There are at most $1+2\sqrt{T_a}$, and every representation uses one.

Group the incident lines by coordinate pair. Except in the last two occupied ranks, every residual $v-m_a u$ is a bounded linear combination of residuals from two higher ranks. Indeed their slopes stay separated for small $\delta$. These two residuals are $O_{h,s,w}(\delta^{r(i,j)+1})$ since $T_a\le q^2$. Thus in each earlier rank $T_a<1/4$ and at most one label per line is marked.

In either remaining rank there is at most one line per $a$, and
$$
 T_a=\frac{c+ba}{a^2(s\cdot d_{ij,a})},\qquad B\le s\cdot d_{ij,a}\le4B
$$
for fixed real $b,c$. If both vanish we are done. At most three powers satisfy $|c|/2\le |b|a\le 2|c|$. For the smallest remaining incident value $a_0$, if any,
$$
 |c|+|b|a_0\le3|c+ba_0|\le12 B a_0^2 q^2 .
$$
Hence the sum of the square roots over that rank is at most
$3q+\sqrt{12}\,q\sum_{j\ge0}2^{-j/2}<15q$. In total there are at most $D+60q<100q$ marks.

**Counting.** Take the hulls of all half-subsets on each progression. Any hitting set $X$ must produce at least $q/2$ marks per line. Consequently $100q|X|\ge DN/8$, so $|X|\ge N/1600$. At $R_h=2N/q$ all queries are heavy and $\log R_h\sim3h\log h$. For $R_h\le R<R_{h+1}$ take $\lfloor R/R_h\rfloor$ separated copies, as in [the first construction](263_planar_weak_nets_by_separated_bending.md#count). The copies give the required size and bound. A small rational perturbation preserving all empty intersections of the finite family of designated hulls, followed by scaling, gives integer general position.
