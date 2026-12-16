# 263　平面一般凸集弱网的方向分离下界

2026-12-17 · [English statement and proof](#english) · [手册 §47.6 第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [研究计划](../docs/monograph-plan.md)

<a id="main"></a>

## 1　结论与比较

对实数 $R\ge1$，记 $f_2(R)$ 为平面有限非空点集 $P$ 的最坏弱网大小。弱网可在整个平面选点，须刺中每个至少含 $|P|/R$ 个输入点的凸集。

**定理 1。** 对所有充分大的 $R$，
$$
 f_2(R)=\Omega\left(R\left(\frac{\log R}{\log\log R}\right)^2\right).
$$
样本量也只有这个阶。可以要求样本整数、无三点共线。即使查询族只包含下面指定的有限批凸多边形，下界仍成立。

比较基准为 [Bukh–Matoušek–Nivasch](https://arxiv.org/abs/0812.5039) 的 $\Omega(R\log R)$ 和 [Rubin](https://arxiv.org/abs/1808.02686) 的 $O_\xi(R^{3/2+\xi})$。这里推进下界，未确定紧阶。[Bhore–Browne–Zheng，§2](https://arxiv.org/pdf/2610.40982#page=6) 将一条富直线的许多子集取凸包，并限制外部点可同时服务的直线数。我们在高维网格上指定方向，先线性投影到平面，再用不同的二次系数弯曲。投影到平面后，一个外部点可以落在许多方向的凸包中。关键是证明在至多两条线之外，能用**同一个**输入点替代它。

## 2　网格与平面投影

取整数 $h\ge3$，$q\ge12$ 为四的倍数。网格 $G=\{0,\ldots,q-1\}^h$ 有 $n=q^h$ 个点。方向为
$$
 {\cal D}=\{e_i+e_j:1\le i<j\le h\},\qquad D=\binom h2 .
$$
取各方向上至少含 $q/2$ 个格点的全部仿射直线，记为 $\mathcal L$。固定方向 $e_i+e_j$，除 $i,j$ 外的坐标可任取，差 $x_i-x_j$ 可从 $-q/2$ 取到 $q/2$。故
$$
 |\mathcal L|=D(q+1)q^{h-2},\qquad
 \#\{L\in\mathcal L:x\in L\}\le D. \tag{1}
$$

**投影引理。** 可以选一个实向量 $w$，使平面投影
$$
 \pi(x)=(s(x),w\cdot x),\qquad s(x)=\sum_i x_i
$$
在 $G$ 上单射，方向斜率互异，同向不同直线的像互异，且任意三条投影闭线段 $\pi(\operatorname{conv}(L\cap G))$ 有公共点时，它们来自经过同一格点的三条直线。

**证明。** 对每条线写 $x=b_L+t u_L$，其中 $s(b_L)=0$，$u_L$ 是其方向向量的一半，$t=s(x)$。单射性、斜率和同向直线条件只需避开有限个真超平面。三条不同方向的线对应的 $u_1,u_2,u_3$ 线性无关。将三个坐标对看成三条边，有度一顶点即可依次消去相应边，否则是三角形，三个列向量组成的非零子式的绝对值为 $2/2^3$。

写 $U_j=w\cdot(u_j-u_1)$，$B_j=w\cdot(b_j-b_1)$，$j=2,3$。若三条投影线共点，则 $B_2 U_3-B_3 U_2=0$。非零多项式的零集可以避开。若多项式恒为零，两个线性式 $U_2,U_3$ 线性无关，所以 $B_j=cU_j$，常数 $c$ 对两式相同，包含 $c=0$ 的情形。原三线即在 $t=-c$ 共点。这个点是整点，因为两个不同方向各有对方不改变的一个活动坐标，而两条线各过整点。若投影线段也共点，参数 $t$ 在各自的参数区间内，故此整点在 $G$。证毕。

## 3　独立弯曲与替换

给方向任意编号 $1,\ldots,D$，写成 $a(i,j)$。取足够小的 $\delta>0$，令
$$
 F(x)=\left(s(x), w\cdot x+\sum_{i<j}\delta^{a(i,j)}x_i x_j\right),
 \qquad P=F(G).
$$
以 $P_L=F(L\cap G)$，$C_L=\operatorname{conv}(P_L)$ 记一条线的点和整凸包。有限性及紧性保证 $\delta$ 足够小时仍有下列性质。

1. 样本无重合。平行的不同原线所给的两个整凸包不相交。
2. 任意三个整凸包若相交，原三线过同一个格点。因为在 $\delta=0$ 时不交的任意三个紧线段，充分小扰动后仍无公共点。
3. 每个格点处各条曲线的斜率有统一上界，且不同方向间的斜率差的绝对值一致远离零。这里的常数可以依赖 $h,q,w$。

过格点 $p$ 的一条线有方向 $e_i+e_j$。写 $x=p+t(e_i+e_j)$。曲线 $F(x)$ 的横坐标增量为 $2t$，纵坐标增量恰为
$$
                  2m_L t+\delta^{a(i,j)}t^2,                       \tag{2}
$$
其中 $m_L$ 是它在 $p$ 处的斜率。只有乘积 $x_i x_j$ 给出二次项，其余乘积均为仿射函数。

**替换引理。** 对每个平面点 $z$，可例外标记至多两条原线，并选一个格点 $p$，使任何未标记的线 $L$ 和任意 $S\subseteq L\cap G$ 满足
$$
                  z\in \operatorname{conv} F(S)\quad\Longrightarrow\quad p\in S. \tag{3}
$$

**证明。** 若包含 $z$ 的整凸包至多两个，全标记即可。否则所涉各线方向不同，且都经过同一格点 $p$，因为先固定两条线，其唯一交点对所有三元组相同。写 $z-F(p)=(u,v)$ 并令 $b_L=v-m_Lu$。由 (2) 对任意凸组合都有
$$
 0\le b_L\le q^2\delta^{a(L)},\qquad
 z\in\operatorname{conv} F(S),\ p\notin S\ \Longrightarrow\
 b_L\ge\delta^{a(L)} .                                               \tag{4}
$$
第二式用到了 $t$ 为非零整数。仅在包含 $z$ 的整凸包中，选编号最大的两条线 $L',L''$ 标记，即弯曲最小的两条。任意其余线 $L$ 满足
$$
 b_L=\frac{m_L-m_{L''}}{m_{L'}-m_{L''}}b_{L'}
      +\frac{m_{L'}-m_L}{m_{L'}-m_{L''}}b_{L''}.
$$
两系数绝对值之和至多为常数 $C$，故 $b_L\le Cq^2\delta^{a(L)+1}<\delta^{a(L)}$。先固定 $h,q,w$ 再统一取小 $\delta$，无需依赖刺点。由 (4) 得 (3)。证毕。

<a id="count"></a>

## 4　计数与实参数

取 $k=q/4$。每条线用所有 $k$ 元子集的像的凸包作查询。设 $X$ 刺中所有这些查询。按 (3) 从每个 $z\in X$ 取一个格点，合为 $Y\subseteq G$，另将所有例外线取并得到 $\mathcal E$。则 $|Y|\le |X|$，$|\mathcal E|\le2|X|$。每条 $L\notin\mathcal E$ 必有 $|Y\cap L|\ge |G\cap L|-k+1\ge q/4$，否则可以选出避开 $Y$ 的 $k$ 个点。由 (1)，
$$
 D|X|\ge D|Y|\ge (|\mathcal L|-2|X|)\frac q4,\qquad
 |X|\ge \frac{D(q+1)q^{h-1}}{4D+2q}.                               \tag{5}
$$
特别地，$q\ge2D$ 时 $|X|\ge D q^{h-1}/4$。这些查询的质量至少 $k/q^h=1/(4q^{h-1})$。

对任意充分大的 $R$，取 $h=\lfloor(\log R)/(2\log\log R)\rfloor$，$Q=(R/4)^{1/(h-1)}$，$q=4\lfloor Q/4\rfloor$。这里 $\log Q\ge 2\log\log R$ 对充分大的 $R$ 成立，故 $q\ge 2D$，且 $4q^{h-1}/R\to1$。代入 (5) 即得下界。

若要同时控制样本量，单独取 $q_h=4\lceil h^2/4\rceil$，$R_h=4q_h^{h-1}$。对 $R_h\le R<R_{h+1}$，取 $\lfloor R/R_h\rfloor$ 份互相分离的平移拷贝。每份的查询都仍重，任何刺点至多服务一份。这样样本量为 $\Theta(Rh^2)$，所需点数仍为 $\Omega(Rh^2)$，且 $h\sim \log R/(2\log\log R)$。

最后，固定分离拷贝中的全部指定查询。任意没有公共点的查询子族在样本充分小扰动后仍然没有公共点，有限个子族可同时保证。若扰动后存在更小网，按其每点所刺的子族在扰动前分别选一个公共点，即得到原来更小的网，矛盾。因此可以取有理一般位置并统一缩放成整数。每条查询始终包含其指定的 $k$ 点。证毕。

## 5　适用边界

这条论证允许每个门槛单独选样本。在平面中它没有给出 $R^{1+c}$ 的下界，也没有把八分块方法要求的代价压低。直接把辅助点集的预算定为 $O(R\log R)$ 来刺穿**所有**重凸集已经不够，仍可以询问能否用该预算只处理在每块中都分散的凸集。

## 6　整数复算

在总仓运行 `python -B -X utf8 experiments/verify_separated_bending.py`。[复算程序](../experiments/verify_separated_bending.py)取两个小网格及两种方向次序。用上弦和下弦把每个整凸包写成线性不等式，先消去纵坐标，再用整数交叉相乘比较所有横坐标界。只要三个整凸包相交，就直接删去其中最弯的那条线上的公共格点，检查剩下的三个凸包无公共点。若有更多整凸包同时相交，只须让其余每条线分别与最平的两条线做这项检查。两个网格的边长均小于定理的参数范围，用来检验替换引理。一般结论由上面的证明给出。

<a id="english"></a>

## A lower bound for planar weak nets via separated bending

**Theorem.** For all sufficiently large real $R$ there are $N=\Theta(R(\log R/\log\log R)^2)$ planar points in general position such that any set in the plane meeting every convex set containing at least $N/R$ of them has size $\Omega(N)$.

**Proof.** We adapt the rich-line subset construction of [Bhore, Browne and Zheng](https://arxiv.org/abs/2610.40982). Many full hulls can meet at a point in the plane. We show that all but two of the incident lines admit a common replacement for that point, simultaneously for all subsets it hits.

Let $G=\{0,\ldots,q-1\}^h$, with $4\mid q$, and let $D=\binom h2$. Use the directions $e_i+e_j$, $i<j$. In each direction take every line with at least $q/2$ grid points. There are $(q+1)q^{h-2}$ such lines per direction by counting differences $x_i-x_j$.

First project by $(s(x),w\cdot x)$, where $s(x)=\sum x_i$ and $w$ is generic. Distinct directions have distinct projected slopes and parallel lines have disjoint images. Three projected grid segments can meet only if the original segments share a grid point. To see this, write the three lines as $b_i+t u_i$, with $s(b_i)=0$ and $s(u_i)=1$. The three distinct direction vectors are independent, by eliminating a leaf of the graph of the three coordinate pairs or taking the determinant for a triangle. The linear forms $U_j=w\cdot(u_j-u_1)$, $j=2,3$, are therefore independent. Putting $B_j=w\cdot(b_j-b_1)$, concurrence requires $B_2U_3=B_3U_2$. For generic $w$ this must be a polynomial identity, so $B_j=cU_j$ with the same constant $c$. The original lines meet at $t=-c$. The parameter belongs to each segment, and the intersection is integral since each of two distinct directions has a moving coordinate fixed by the other.

Give the directions distinct indices $a(i,j)=1,\ldots,D$. Use the planar points
$$
 F(x)=\left(s(x),\,w\cdot x+\sum_{i<j}\delta^{a(i,j)}x_i x_j\right),
 \quad x\in G.
$$
For sufficiently small $\delta>0$, compactness and finiteness preserve disjointness of parallel pairs and emptiness of triple intersections of full hulls whenever empty at $\delta=0$.

Consider any point $z$ in at least three full hulls. Their original grid lines all pass through the same $p$, by fixing two lines and using the triple property. Write $(u,v)=z-F(p)$. On a line $L$ of index $a$ through $p$ the displacement for an integer step $t$ is $(2t,2m_Lt+\delta^a t^2)$. Only one product contributes to the quadratic term. In particular
$$
 0\le v-m_Lu\le q^2\delta^a.
$$
If a subset of the line omits $p$ and its image hull contains $z$, the left side is at least $\delta^a$ since every step used is a nonzero integer. Exempt the two incident lines with the largest indices. Their slopes remain bounded and uniformly separated as $\delta$ tends to zero. For every other incident line of index $a$, its residual $v-m_Lu$ is a bounded linear combination of the two exempt residuals, hence is $O_{h,q,w}(q^2\delta^{a+1})<\delta^a$. Every subset hit on that line must contain $p$. A point incident to at most two full hulls simply exempts those lines.

Take as queries the hulls of the images of all $q/4$-subsets on each line. An arbitrary hitting set of size $T$ marks at most $T$ grid points and exempts at most $2T$ lines. Every other line must contain at least $q/4$ marked points. Since each point belongs to at most $D$ lines,
$$
 DT\ \ge\ (D(q+1)q^{h-2}-2T)q/4 .
$$
For $q=4\lceil h^2/4\rceil$ this gives $T=\Omega(q^h)$ at $R_h=4q^{h-1}$. For $R_h\le R<R_{h+1}$ use $\lfloor R/R_h\rfloor$ disjoint translated copies, separated even at the level of their full convex hulls. All queries remain heavy, and $h\sim\log R/(2\log\log R)$. Finally, perturb into general position while preserving every empty intersection of a subfamily of the finite query family. A smaller hitting set after perturbation would give one before perturbation by replacing each point by a common point of the corresponding original subfamily. This proves the theorem.
