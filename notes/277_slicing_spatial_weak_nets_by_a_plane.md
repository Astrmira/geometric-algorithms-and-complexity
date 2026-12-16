# 277　截平面上的删行判据与三维弱网的 $O(R^{5/2}\log^3(2R))$ 上界

2026-12-17 · [English proof](#english) · [手册 §47.6 第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [平面上界](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md) · [三维下界](265_projecting_flat_queries_and_quadratic_moments.md)

<a id="main"></a>

## 1　从三维到平面的传递

记 $f_d(R)$ 为任意非空有限点集在 $\mathbb R^d$ 中对所有凸集作弱 $1/R$ 网时所需点数的最坏值。刺点可以任取。

**定理 1。** 有绝对常数 $C$，使所有 $R\ge 1$ 满足
$$
            \boxed{ f_3(R)\le C R\log(2R)\, f_2(CR). }                \tag{1}
$$
特别地，由[平面上界](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#main)有
$$
                  f_3(R)=O\big(R^{5/2}\log^3(2R)\big).               \tag{2}
$$

[Rubin 定理 1.1](https://arxiv.org/pdf/2104.12654#page=4)在三维给出每个固定 $\gamma>0$ 下的 $O_\gamma(R^{2.558+\gamma})$。[期刊版](https://doi.org/10.1007/s00454-026-00878-y)也列出这一指数。即使在 (1) 中只用 [Rubin 的平面定理](https://arxiv.org/pdf/1808.02686#page=4)，也得到 $O_\gamma(R^{5/2+\gamma})$。三维下界 $\Omega(R^{3/2})$ 见 [Bhore、Browne、Zheng](https://arxiv.org/abs/2610.40982)。上下界仍有幂次差距。

设一张平面把一个重凸集的标签分为两批，各占总标签量的 $\Omega(1/R)$。两侧点对在平面上的截点都必须被凸集包含。若只利用截点的数量，在平面上要按 $1/R^2$ 的门槛取网。下面先找到一侧可由单个样本点代表的大块，同时保住另一侧正比例的点。哪边能做代表可以随凸集变化。

<a id="array"></a>

## 2　同时需要其行和列的截点只有线性多个

在三维固定平面 $H$。有限非空标号点列 $A,B$ 严格分居其两侧。记
$$
       p(a,b)=[a,b]\cap H,\qquad
       Q(A,B)=\operatorname{conv}\{p(a,b):a\in A,\ b\in B\},
$$
把单点交与点等同，空表的凸包为空。事实上
$$
                Q(A,B)=H\cap\operatorname{conv}(A\cup B).          \tag{3}
$$
把右边写成凸组合。系数非负，满足总和为一和落在 $H$ 上这两个线性等式。系数多胞体的顶点至多有两个正分量，否则可在正支撑内双向扰动。两个正分量必来自不同侧，恰给一个截点。取像即得 (3)。

**引理 2。** 同时满足
$$
      p(a,b)\notin Q(A\setminus\{a\},B),\qquad
      p(a,b)\notin Q(A,B\setminus\{b\})                              \tag{4}
$$
的有序对，恰好是 $Q(A,B)$ 中由唯一一对标号给出的顶点。这样的对至多 $2(|A|+|B|)$ 个。特别地，任意三行三列中至少有一项，在删去本行或本列后仍在余表凸包中。允许重合点，删除按标号。

**证明。** 令 $p=p(a,b)$，用 $\lambda$ 表示由线段 $[a,b]$ 给出的凸组合系数。若同一 $p$ 还有另一份凸组合系数 $\mu$，令
$$
     s=\min\{\mu_a/\lambda_a,\mu_b/\lambda_b\},\qquad
                         \nu=\frac{\mu-s\lambda}{1-s}.
$$
因 $\mu\ne\lambda$，有 $0\le s<1$。$\nu$ 仍非负、总和为一且表示 $p$，并让两个指定标号中至少一个系数归零。由 (3)，这与 (4) 矛盾。反过来，(4) 有一项失败就有另一份表示。

如果该截点不是顶点，或另有一对标号给出同一个顶点，就有另一份表示。反之，唯一一对标号给出的顶点不能在任一删去所需标号的余表凸包中。这证明了刻画。

当表示唯一时，$[a,b]$ 是 $P=\operatorname{conv}(A\cup B)$ 的一条边，且这两个端点标号唯一。确实，含 $p$ 的最小面含有 $a,b$，因为 $p$ 在两者严格之间。它不可能还含第三个标号 $v$。从相对内部的 $p$ 向背离 $v$ 的方向走一小步仍在该面内，故可给 $v$ 正权表示 $p$。若 $v$ 恰在 $p$，可直接给它全权。因而最小面就是这条段。

这些边组成单二部平面图，取三维凸多胞体的边图中横跨 $H$ 的部分即可。低维凸包的边图也平面，整凸包是一条段时计这一条。因此顶点数 $v\ge3$ 时至多有 $2v-4$ 条边，$v=2$ 时至多一条。可把未用标号作为孤立顶点。取三行三列至多有八条，证毕。$\square$

**为什么要同时检查两种删除。** 只删行时，即使截点在多边形深处，也可能必须使用原行。两侧都不能删时，非负系数的消去把问题降到了实际边图。这一步在截点共线或重合时也成立。

<a id="product"></a>

## 3　一侧放大成单形，另一侧仍保留正比例

这里先给出对稠密子表也适用的陈述。取 $0<\delta\le1$。若平面凸集 $D\subseteq H$ 包含 $A\times B$ 中至少 $\delta |A||B|$ 对的截点，就存在 $c_\delta>0$，使得必要时交换两侧后可以同时选出以下两项。

* 一个闭单形 $T$，完全位于 $A$ 侧的开半空间内，含至少 $c_\delta|A|$ 个 $A$ 标号，允许低维；
* 一批 $B'\subseteq B$，$|B'|\ge c_\delta |B|$，满足
  $$
                      p(x,b)\in D\quad(x\in T,\ b\in B').           \tag{5}
  $$

**证明。** 固定 $t=3$。有放回独立均匀取 $a_1,\ldots,a_t$ 和 $b_1,\ldots,b_t$。以 $E$ 表示全部 $t^2$ 个截点在 $D$ 内的事件。则
$$
                             \Pr(E)\ge\delta^{t^2}.                 \tag{6}
$$
事实上，先取各 $a_i$，它们在 $B$ 中公共邻居的比例记为 $Z$。由凸性，$\mathbb E Z$ 至少为平均邻居比例的 $t$ 次方，$\mathbb E Z^t\ge(\mathbb E Z)^t$。

在 $E$ 上，按引理 2，至少 $1/9$ 比例的表项在删去自己的行或自己的列后仍在相应凸包内。由交换性，可固定考察末项。必要时对调两侧，$E$ 与 $p(a_t,b_t)$ 可删行同时成立的概率至少
$$
                  \gamma=\delta^9/18>0 .
$$
固定前 $t-1$ 行与前 $t-1$ 列的一个实现 $A_0,B_0$，使剩余随机点对仍达到此概率。于是至少 $\gamma|A||B|$ 个原表项满足以下条件。对相应列 $b$，
$$
 Q_b=Q(A_0,B_0\cup\{b\})\subseteq D,\qquad p(a,b)\in Q_b.           \tag{7}
$$
特别地，$Q_b$ 一旦给出便不再依赖变量 $a$。

在 $A$ 侧开半空间内取一个包含 $A$ 的闭盒。对 $Q_b\subseteq D$ 的列，在盒中取 $C_b=\{x:p(x,b)\in Q_b\}$，其余取空集。非空的 $C_b$ 是常数条闭线性不等式的交，因为 $Q_b$ 有至多 $t(t-1)$ 个生成点，在 $H=\{0\}\times\mathbb R^2$ 的坐标下，将
$$
 p((-\alpha,u),(\beta,v))=(0,(\beta u+\alpha v)/(\alpha+\beta)),
                   \qquad\alpha,\beta>0,
$$
代入半平面不等式并乘正分母即可。点和线段也可用常数个半平面表达。所有 $C_b$ 的边界定义平面按重数共至多 $M|B|$ 张，$M$ 为绝对常数。

在盒内分成 $O_\gamma(1)$ 个单形的相对开部，使每个相对开部严格跨过的定义平面至多 $\gamma |B|/2$ 张。为完整起见，在定义平面表上对“单形相对开部在此平面两侧均有点”的范围取 $\gamma/(2M)$ 强网。此条件只看至多四个顶点的线性符号，VC 维有绝对界。故由[有限 VC 维的强网定理](https://arxiv.org/pdf/1702.03676)只须常数张平面。取样本排列的各维面，限制于盒内再三角化即可。若没有定义平面，直接三角化。

将每个 $A$ 标号归入唯一含它的相对开部。一个块若在某个 $C_b$ 内有相对内点，而其闭包不包含于 $C_b$，则至少一张定义平面使该块在平面两侧均有点。确实，仿射不等式在一个相对内点成立却在某个顶点严格违反时，沿同一直线越过内点就严格成立。故这些列合计每块至多损失 $\gamma|B|/2$。由 (7)，余下至少 $\gamma |A||B|/2$ 个关联属于整个闭块都有效的列。在常数个块中取其一，使块内的标号数乘完全有效的列数至少为该总量除以块数。取其闭包为 $T$、那些列为 $B'$，得到 (5)。$\square$

这里用到两种不同的分割。上面的常数分割只证明重单形存在，不作为最终网的输入。下一节真正选点的分割只使用原点集。

<a id="transfer"></a>

## 4　选网与递归

给 $n$ 个标号点，$k=\lceil n/R\rceil$。$n<128$ 时可全取。否则取一条使各点坐标互异的轴，按顺序把点均分到 $128$ 个平行条带，使用避开输入的分界平面。每带至多 $2n/128$ 个点。

在每个条带递归取参数 $R/16$ 的网，处理带内至少有 $k/4$ 个标签的凸集。此门槛足够，因为 $(2n/128)/(R/16)=n/(4R)$。若 $R<16$，没有条带能含 $k/4$ 个标签，这步省略。对余下重凸集任选 $k$ 个标签。按条带累计，首次达到 $k/4$ 时还不足 $k/2$，故某个分界平面两侧各有至少 $k/4$ 个所选标签。

固定任一分界平面 $H$。在两侧分别对闭单形取强网，门槛为 $c_1 k/4$，$c_1$ 取自 (5) 的 $\delta=1$。允许低维单形，仍是有界 VC 维，每侧费用 $O(R\log(2R))$，若本侧总量不足门槛则无须处理。对每个网点 $x$，把整个对侧输入沿 $x$ 投到 $H$，即取 $p(x,b)$ 的表。在这张表上取一个参数 $4R/c_1$ 的平面弱网，纳入最终刺点集。投影点重合时按标号计重同样有效。确实，对固定门槛只需处理有限多个标号子集的凸包，把重复点微扰分开并保持所有原空交，再把每个新刺点换成它所命中各原凸包的一个公共点。

对任意需要该平面的重凸集 $K$，用两侧所选标签作 $A,B$，用 $K\cap H$ 作 $D$。全部截点均在其中。由 (5) 至少一侧有一只符合强网门槛的 $T$。所选强网在 $T$ 内有一点 $x$。即使 $x$ 本身不在 $K$，仍有至少 $c_1 k/4$ 个对侧标号投到 $K\cap H$，相应平面弱网必命中它。两种方向的强网和全部投影网都已预先取好。

由此在 $R\ge16$ 时
$$
 f_3(R)\le 128 f_3(R/16)+O\big(R\log(2R)\,f_2(4R/c_1)\big),          \tag{8}
$$
小参数时只有第二项。把十六份相互远离的同一平面样本放在一起，分别考察每份中的重子集凸包，就有 $f_2(16u)\ge16 f_2(u)$，$u\ge1$。因此 (8) 中按主项归一化后递归系数至多 $128/16^2=1/2$。这给出 (1)、(2)。$\square$

**强网与弱网的分工。** 对每个分界平面，只有锚点 $x$ 从输入中选取。真正命中凸集的点在该平面上，可以不属于输入。常数分割依据单个待命中凸集的标签选择，只在存在性证明中使用。(5) 对一般稠密表也有效，用于三维弱网时只取全表。

<a id="english"></a>

## A reduction from spatial weak nets to planar weak nets

**Theorem.** Write $f_d(R)$ for the worst-case minimum size of a weak $1/R$-net for convex sets on finite point sets in $\mathbb R^d$. For an absolute constant $C$ and all $R\ge1$,
$$
           f_3(R)\le C R\log(2R)\,f_2(CR).
$$
With the [planar estimate](276_a_polylogarithmic_loss_for_general_planar_weak_nets.md#english) this gives $O(R^{5/2}\log^3(2R))$. Even with [Rubin's planar bound](https://arxiv.org/abs/1808.02686) it gives $O_\gamma(R^{5/2+\gamma})$ for every fixed $\gamma>0$. Compare with the exponent $2.558+\gamma$ in [Rubin's higher-dimensional theorem](https://doi.org/10.1007/s00454-026-00878-y). The tight order remains open.

### Deleting a row or a column

Let $A,B$ be nonempty finite labelled lists of points on strictly opposite sides of a plane $H$. Write $p(a,b)$ for the point where $[a,b]$ crosses $H$, and $Q(A,B)$ for the convex hull of all these points, with empty hull allowed.

In fact
$$
               Q(A,B)=H\cap\operatorname{conv}(A\cup B).
$$
The coefficient polytope for convex combinations landing on $H$ has two equality constraints, normalization and membership in $H$. Each vertex has at most two positive entries, since otherwise a two-sided perturbation is possible on its support. They must be on opposite sides, proving the identity by taking the image of the coefficient polytope.

**Lemma.** At most $2(|A|+|B|)$ entries satisfy both
$$
     p(a,b)\notin Q(A\setminus\{a\},B),\qquad
     p(a,b)\notin Q(A,B\setminus\{b\}).
$$
These are exactly the vertices of $Q(A,B)$ represented by a unique label pair. In any three-by-three table at least one entry remains in the convex hull after deleting its row or its column.

**Proof.** Let $\lambda$ be the representation of $p=p(a,b)$ supported on the two labels $a,b$. If $\mu$ is any different representation by the combined list, put
$$
    s=\min\{\mu_a/\lambda_a,\mu_b/\lambda_b\},\qquad
                    \nu=(\mu-s\lambda)/(1-s).
$$
Then $0\le s<1$. The coefficients $\nu$ again represent $p$ as a convex combination and vanish on at least one of the two labels. The section identity contradicts the corresponding noncontainment. Conversely, either containment gives a second representation. A nonvertex or a vertex represented by two distinct pairs has such an alternative. A uniquely labelled vertex cannot be in either smaller hull.

For a unique representation, the minimal face of $\operatorname{conv}(A\cup B)$ containing $p$ contains $a,b$ since $p$ lies strictly between them. A third label on the face could be given positive weight by extending from that label a short distance past the relative interior point $p$, or used alone if located at $p$. Hence $[a,b]$ is an edge with unique endpoint labels. These crossing edges form a simple bipartite planar graph, as a subgraph of a three-dimensional polytope graph. Lower-dimensional hulls also have planar graphs, counting a segment hull as one edge. Include unused labels as isolated vertices. With $v\ge3$ vertices there are at most $2v-4$ edges, and with two at most one. For six labels the bound is eight. This proof allows repeated points. $\square$

### A large simplex on one side

Suppose a convex set $D\subseteq H$ contains at least $\delta |A||B|$ entries, with $0<\delta\le1$. Possibly after interchanging the sides, there are a closed simplex $T$ in the open halfspace of $A$ and a sublist $B'\subseteq B$ such that
$$
 |A\cap T|\ge c_\delta |A|,\qquad |B'|\ge c_\delta |B|,\qquad
                   p(T,B')\subseteq D .
$$
Here $p(T,B')$ uses **every** point of $T$ against every label of $B'$. Lower-dimensional simplices are allowed and $c_\delta>0$ depends only on $\delta$.

Draw $t=3$ labels on each side independently and uniformly with replacement. The probability of a full table in $D$ is at least $\delta^{t^2}$. Indeed, if $Z$ is the fraction of common neighbors of the sampled rows, Jensen's inequality gives $\mathbb E Z\ge\delta^t$ and $\mathbb E Z^t\ge(\mathbb E Z)^t$. On each full table at least a $1/9$ fraction of entries survive deletion of their row or column in the sense of convex containment. By exchangeability and possibly swapping sides, the probability of a full table and survival of the last entry under deletion of its row is at least $\gamma=\delta^9/18$.

Fix the first $t-1$ rows and columns $A_0,B_0$ so that the remaining random pair succeeds with probability at least $\gamma$. Thus at least $\gamma |A||B|$ pairs satisfy
$$
        p(a,b)\in Q_b=Q(A_0,B_0\cup\{b\})\subseteq D .
$$
The polygon $Q_b$ is independent of the variable row $a$. In a closed box containing $A$ strictly on its side of $H$, let $C_b$ be the inverse image of $Q_b$ under $x\mapsto p(x,b)$ if $Q_b\subseteq D$, and empty otherwise. Each $C_b$ has a description by a constant number of closed affine inequalities. For $H=\{0\}\times\mathbb R^2$ we have
$$
 p((-\alpha,u),(\beta,v))=(0,(\beta u+\alpha v)/(\alpha+\beta)),
                   \qquad\alpha,\beta>0 .
$$
The denominator can be cleared with its sign fixed, and $Q_b$ has at most $t(t-1)$ generators. Use a list of at most $M|B|$ defining planes in all, with multiplicities and absolute $M$.

Subdivide the box into $O_\gamma(1)$ relatively open simplices, each having points on both sides of at most $\gamma |B|/2$ defining planes. To do so, take a strong $\gamma/(2M)$-net on the list of planes for the ranges of planes strictly separating some two vertices of a simplex. The ranges have bounded VC dimension by the sign tests at at most four vertices, so a constant-size net exists by the [VC net theorem](https://arxiv.org/pdf/1702.03676). Triangulate all faces of its arrangement inside the box, including lower-dimensional ones. An empty list requires just a triangulation.

Assign each row to its unique relatively open simplex. If a column accepts a row there but fails to contain the closed simplex in $C_b$, one defining inequality holds at a relative interior point and fails strictly at a vertex. It takes both strict signs by extension through the interior point. Discarding such columns in each simplex loses at most $\gamma |A||B|/2$ incidences. Some simplex retains a constant fraction of all pairs, with every retained column valid on its entire closure. This proves the assertion.

### Nets in space

Order $n\ge128$ points along a generic axis and split them into 128 balanced slabs. Each contains at most $2n/128$ points. Put $k=\lceil n/R\rceil$. For $R\ge16$ recurse at parameter $R/16$ in every slab to handle convex sets with at least $k/4$ points there. For $R<16$ no such slab occurs. For any remaining convex set $K$ with $k$ chosen labels, the first slab boundary at which their prefix reaches $k/4$ still has fewer than $k/2$ of them to its left. Both sides have at least $k/4$.

For each boundary plane take strong simplex nets on **both** sides, at absolute threshold $c_1 k/4$ where $c_1$ is the constant above at density one. Closed simplices of all dimensions have bounded VC dimension, so $O(R\log(2R))$ anchors suffice on each side. For each anchor $x$ form the planar list of crossings $p(x,b)$ with all opposite input points. Take a planar weak net at parameter $4R/c_1$ on this list. Multiplicities cause no difficulty. Perturb copies apart, preserving all empty intersections among the finitely many convex hulls of heavy sublists. Each piercing point can then be moved to a common point of the original hulls it served.

Use the large-simplex assertion with the two selected sublists and $D=K\cap H$. All their crossings lie in $D$. On one side a heavy simplex contains a chosen anchor $x$. Even if $x\notin K$, at least $c_1 k/4$ opposite labels project from $x$ into $D$. The corresponding planar net hits $K$. Only the existence argument depends on $K$.

For $n<128$ take the input itself. Otherwise the preceding construction gives
$$
        f_3(R)\le128 f_3(R/16)+O(R\log(2R)\, f_2(4R/c_1)),
$$
omitting the recursive term for $R<16$. Sixteen disjoint separated copies of a planar instance give $f_2(16u)\ge16 f_2(u)$ for $u\ge1$ by considering heavy hulls within each copy. The normalized recurrence therefore contracts by a factor at most $128/16^2=1/2$. This proves the theorem. $\square$
