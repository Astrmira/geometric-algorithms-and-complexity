# 282　用有限组竖直平移刺穿平面凸集

2026-12-17 · [English proof](#english) · [任意维数的体积比定理](283_volume_ratios_and_weak_nets_in_fixed_dimension.md) · [下界需要的坐标精度](284_coordinate_cost_of_the_planar_lower_bound.md) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="main"></a>

## 1　一个带尺度的定理

设 $P$ 为 $[-1,1]^2$ 中的有限非空标号表，允许重合。给定 $R\ge1$、整数 $L\ge4$，写 $\delta=2^{-L}$。对一条直线 $g$ 记
$$
                       U_r(g)=\{z:\operatorname{dist}(z,g)\le r\}.
$$

**定理 1。** 存在大小 $O(RL^2)$ 的点集，命中每一个满足下列条件的凸集 $K$。在 $K$ 内能找到一批标号 $S\subseteq P$，满足
$$
          |S|\ge |P|/R,\qquad
          |S\cap U_{2\delta}(g)|\le |S|/8\quad\text{对每条直线 }g . \tag{1}
$$
刺点都可从输入点出发作竖直平移得到。总共只需 $32(L+2)$ 个预定平移量，与 $|P|$ 无关。

因而若在这个预算之外仍需刺点，每个漏掉的重凸集里，任取一份达到门槛的子表，就有超过八分之一的标号聚集在同一条宽 $4\delta$ 的带内。带的方向随子表而变。这里的结论也适用于任意有限支撑的概率权重，把两处计数条件都换成质量条件即可。

**为何不直接对输入抽样。** 落在凸包上边界的标号即使很多，输入上的迹也可以有很高的复杂度。把标号沿竖直方向推向一条贯穿凸包的弦，可以让它落入较小的区域里。关键是全部这些区域合计只需 $O(L)$ 位描述。两端的水平距离和竖直高度不能按各层独立选择。

<a id="core"></a>

## 2　对凸包内的一批区域作计数

取满足 (1) 的 $S$，写 $Q=\operatorname{conv} S$。在最左、最右竖线上各取一个 $S$ 的标号 $p,q$，横坐标为 $\alpha,\beta$。由 (1) 知 $\alpha<\beta$。写 $\ell$ 为直线 $pq$ 的纵坐标函数。去掉到两条端竖线或 $pq$ 距离至多 $2\delta$ 的标号，至少留下 $5|S|/8$ 个。可选 $\sigma\in\{-1,1\}$，使至少 $5|S|/16$ 个满足
$$
       \alpha+2\delta<x<\beta-2\delta,\qquad
                         h=\sigma(y-\ell(x))>2\delta.                \tag{2}
$$
因为竖直距离至少是到直线的欧氏距离。以下把这些点作为候选，它们满足 $h\le2$。

对 $\alpha\le x\le\beta$ 令
$$
                 H(x)=\max_{(x,y)\in Q}\sigma(y-\ell(x)).
$$
$H$ 非负且凹，对应的整段 $0\le\sigma(y-\ell(x))\le H(x)$ 都在 $Q$ 中。把端点向内舍入到 $\delta$ 的整数倍，得 $a=\delta\lceil\alpha/\delta\rceil$、$b=\delta\lfloor\beta/\delta\rfloor$。候选的横坐标距 $a,b$ 都至少为 $\delta$。

对 $j=-L,\ldots,1$，$H\ge2^j$ 在 $[a,b]$ 中截出空集或闭区间 $[l_j,r_j]$。非空时，把
$$
            \max(\delta,l_j-a),\qquad\max(\delta,b-r_j)
$$
各自向下舍入到二的整数次幂，记为 $d_j,e_j$。记 $I_j=[a+d_j,b-e_j]$，左端大于右端时取空。原层为空时也取空，并记两个距离为 $+\infty$。

**两个性质。**

1. 满足 (2) 且 $h\ge2^j$ 的候选有 $x\in I_j$。
2. 在 $I_j$ 上总有 $H(x)\ge2^{j-1}$。例如若 $x<l_j$，则 $x-a\ge(l_j-a)/2$，由 $H(a)\ge0$ 及凹性得到。右侧对称。

取 $\widetilde\ell$，把 $\ell(-1),\ell(1)$ 分别就近舍入到 $\delta/64$ 的整数倍后线性插值。整个 $[-1,1]$ 上误差至多 $\delta/64$。由 (2) 的横向跨度，$\beta-\alpha>4\delta$，故两端绝对值至多 $O(1/\delta)$。取下面的并集
$$
   B=\bigcup_{j=-L}^1
      \left\{(x,y):x\in I_j,\quad
           2^j/16\le\sigma(y-\widetilde\ell(x))\le 2^j/4\right\}.     \tag{3}
$$
真实高度介于 $0$ 与 $2^{j-1}$ 之间，故 $B\subseteq Q\subseteq K$。

**有多少种 $B$。** 两个舍入端点、舍入弦和符号共有 $2^{O(L)}$ 种可能。非空原层嵌套，故 $d_j$ 和 $e_j$ 均非递减，各自在 $L+3$ 个值中取 $L+2$ 项，含末尾可能出现的 $+\infty$。每列至多有 $\binom{2L+4}{L+2}$ 种。总数仍是 $2^{O(L)}$。如果每层都独立地挑两个水平坐标，这里会出现多余的费用。

<a id="hitting"></a>

## 3　从同一张有限表中抽样

从 $P$ 均匀取一个标号，再独立均匀取一个平移量
$$
                      (0,\pm m 2^j/16),\qquad
          -L\le j\le1,\qquad 14\le m\le29,\quad j,m\in\mathbb Z.
$$
对每个候选，取 $j=\lfloor\log_2 h\rfloor$、$m=\lfloor16h/2^j\rfloor-2$，按 $-\sigma$ 方向移动。真实剩余高度除以 $2^j$ 后在 $[2/16,3/16)$ 中。即使计入舍入弦的误差，点也落在 (3) 的对应区域里。

于是每个这样的 $B$ 被一次试验命中的概率至少
$$
                       \frac{5}{16R\cdot 32(L+2)} .
$$
对至多 $2^{O(L)}$ 个区域取并界，独立重复 $O(R L^2)$ 次有正概率全部命中。构造使用的平移表在选取查询前已定。对有限支撑权重，首步按输入权重抽样，证明不变。$\square$

<a id="inverse"></a>

## 4　近平直与完全共线

若在 (1) 的尺度，任一带内的输入都完全共线，只需另加一个命中质量至少 $1/(8R)$ 的线段的强网。线段由有界个数的半空间条件描述，按[有限 VC 维强网定理](https://arxiv.org/pdf/1702.03676)费用为 $O(R\log(2R))$。对任意重凸集选其中的重子表，若 (1) 失效，该凸集就含有一条这样的线段，允许线段退化成一点。

例如输入为 $[-B,B]^2$ 内的整点，$B\ge2$。统一除以 $B$ 后，非零三角形面积的两倍至少为 $1/B^2$，而在上述带中的点所成三角形面积为 $O(\delta)$。取 $L=O(\log B)$ 足够大即可。$R$ 大于支撑大小时直接取支撑。否则 $\log(2R)=O(\log B)$。所得一般凸集弱网大小为
$$
                              O(R\log^2 B).
$$
若每个坐标为分子绝对值、正分母各不超过 $B$ 的有理数，单个三角形通分只涉及六个分母，结论仍成立。无需对全部输入求公分母。更一般的仿射不变量和各维数的结果见[第 283 篇](283_volume_ratios_and_weak_nets_in_fixed_dimension.md)。

[有理数复算](../experiments/verify_vertical_profiles.py)使用整格子集、随机有理点和多尺度点列。逐个检查 47,316 个内接角点和 5,870 次候选平移，另核对后两篇用到的行列式归一化和长短弦。这些有限检验不代替一般证明。

<a id="english"></a>

## Planar weak nets from finitely many vertical shifts

Let $P$ be a nonempty finite list in $[-1,1]^2$, allowing repeated labels. Let $R\ge1$, $L\ge4$ an integer, $\delta=2^{-L}$ and $U_r(g)$ the closed Euclidean $r$-neighborhood of a line $g$.

**Theorem 1.** A set of $O(RL^2)$ points hits every convex set $K$ containing a sublist $S$ with
$$
       |S|\ge |P|/R,\qquad |S\cap U_{2\delta}(g)|\le |S|/8
                             \quad\text{for all lines }g .
$$
The points can be obtained by using just $32(L+2)$ prescribed vertical shifts of input points. The result also holds for arbitrary finite probability weights with both conditions interpreted in terms of mass.

Thus, for every heavy set missed by such a net, every heavy sublist in it has more than one eighth of its mass within some strip of width $4\delta$. The strip may depend on the sublist.

### Describing inner regions

Take $Q=\operatorname{conv} S$ and choose $p,q$ among its leftmost and rightmost labels with abscissae $\alpha<\beta$. Write $\ell$ for the affine function of the line $pq$. Exclude labels within distance $2\delta$ of either endpoint vertical or the line $pq$. At least $5|S|/8$ remain. Choose $\sigma\in\{-1,1\}$ so that at least $5|S|/16$ candidates satisfy
$$
             \alpha+2\delta<x<\beta-2\delta,\qquad
                    2\ge h=\sigma(y-\ell(x))>2\delta.
$$
Vertical distance dominates Euclidean distance to the line.

For $\alpha\le x\le\beta$ put $H(x)=\max_{(x,y)\in Q}\sigma(y-\ell(x))$. This function is nonnegative and concave and the entire interval between height zero and $H(x)$ lies in $Q$. Round the endpoints inward to $a=\delta\lceil\alpha/\delta\rceil$ and $b=\delta\lfloor\beta/\delta\rfloor$. Candidate abscissae are at least $\delta$ away from both.

For $j=-L,\ldots,1$ the superlevel set $H\ge2^j$ inside $[a,b]$ is empty or a closed interval $[l_j,r_j]$. In the latter case round $\max(\delta,l_j-a)$ and $\max(\delta,b-r_j)$ down to powers of two, giving $d_j,e_j$. Set $I_j=[a+d_j,b-e_j]$, empty if reversed. For empty original levels set $I_j$ empty and both distances infinite.

Every candidate of height at least $2^j$ has $x\in I_j$. Moreover $H(x)\ge2^{j-1}$ everywhere in $I_j$. Indeed if $x<l_j$, we have $x-a\ge(l_j-a)/2$ and use concavity and $H(a)\ge0$. The other end is symmetric.

Round the values of $\ell$ at $-1,1$ to the nearest multiples of $\delta/64$ and interpolate to obtain $\widetilde\ell$ within $\delta/64$ throughout $[-1,1]$. The two end values are $O(1/\delta)$ in absolute value since $\beta-\alpha>4\delta$. Form the region
$$
   B=\bigcup_{j=-L}^1
      \left\{(x,y):x\in I_j,\quad
           2^j/16\le\sigma(y-\widetilde\ell(x))\le 2^j/4\right\}.
$$
True heights here lie between zero and $2^{j-1}$ in each piece, so $B\subseteq Q\subseteq K$.

There are $2^{O(L)}$ possibilities for the rounded endpoints, line and sign. By nesting of the superlevel sets each of the two sequences of distances is nondecreasing, with $L+2$ terms drawn from $L+3$ possible values including infinity. Each sequence has at most $\binom{2L+4}{L+2}$ choices. Thus the total number of regions is still $2^{O(L)}$.

### Sampling

Sample a label uniformly and independently choose a shift uniformly from
$$
            (0,\pm m2^j/16),\qquad -L\le j\le1,\quad
                                   14\le m\le29,\quad j,m\in\mathbb Z.
$$
For each candidate take $j=\lfloor\log_2 h\rfloor$ and $m=\lfloor16h/2^j\rfloor-2$, shifting with sign $-\sigma$. The true residual height divided by $2^j$ lies in $[2/16,3/16)$. Even with the line rounding error this lands in the corresponding piece of $B$. The chance of hitting any such region is at least $5/(16R\cdot32(L+2))$. A union bound over the regions gives a simultaneous hit with positive probability in $O(RL^2)$ independent trials. For weights sample according to input mass. $\square$

### Exact collinearity

If every such strip meets the input in a collinear set, add a strong net for segments of mass at least $1/(8R)$. It costs $O(R\log(2R))$ by the [VC net theorem](https://arxiv.org/pdf/1702.03676) and also covers degenerate segments. If the displayed hypothesis fails for a heavy sublist inside a convex set, its labels in a violating strip span such a segment.

For integer coordinates in $[-B,B]^2$, $B\ge2$, divide by $B$. Nonzero doubled triangle areas are at least $1/B^2$, whereas triangles inside the strip in the normalized box have area $O(\delta)$. Thus $L=O(\log B)$ suffices. Take the entire support for $R$ larger than its size, and otherwise $\log(2R)=O(\log B)$. This yields a weak net of size $O(R\log^2 B)$ for all convex sets. The same holds for rational coordinates with individual absolute numerators and positive denominators at most $B$, since each triangle uses only six denominators. See [Note 283](283_volume_ratios_and_weak_nets_in_fixed_dimension.md#english) for the affine invariant form and higher dimensions.
