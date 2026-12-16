# 276　平面一般凸集弱网的 $R^{3/2}\log^2(2R)$ 上界

2026-12-17 · [English proof](#english) · [手册 §47.6 第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [平面下界](272_two_quadratic_coordinates_for_planar_weak_nets.md)

<a id="main"></a>

## 1　结论与方法

**定理。** 对每个 $R\ge 2$，平面有限点集对任意凸集有大小
$$
                     \boxed{O\big(R^{3/2}\log^2(2R)\big)}             \tag{1}
$$
的弱 $1/R$ 网。刺点可在整个平面选取。

[Rubin 的定理 1.1](https://arxiv.org/pdf/1808.02686#page=4) 给出每个固定 $\xi>0$ 下的 $O_\xi(R^{3/2+\xi})$。沿用该文的竖条、三角形网、近切线方向与短边思想。这里先在固定竖线上选出截段两两不交的凸集，再为这批凸集选分割。于是只需控制它们的平均穿越数。截段不交还允许逐点计入凸集内的分割顶点。方向按秩分组，所用的楔在构造分割之前已确定。最后对不同宽度的竖条使用不同的分割参数。这些步骤不需要在边密度上递归。

### 约定

写 $n=|P|$，$k=\lceil n/R\rceil$。只需刺中所有 $k$ 元子集 $S\subseteq P$ 的凸包 $K$，同一凸包可以有不同的标签集。可假设横坐标互异、无三点共线，且对固定 $R$，$n$ 任意充分大。确实，将每个点复制相同倍数再作充分小的一般位置扰动，每个原 $S$ 的全部副本仍重。原来空交的任一批指定凸包保持空交，这由紧性和族有限得出。对新网的每个点，将它命中的这些副本凸包同时换回一个原公共点。这个办法也允许忽略下列分割中相对于 $k$ 有界的取整误差。所用常数依次固定，与 $n$ 无关。

记 $T=\lceil\log_2(2R)\rceil$。先对一个大常数 $B$ 将 $P$ 按横坐标均分进 $B$ 个粗竖条。每个再均分为
$$
             s=2^{\lceil\log_2(M T^3)\rceil}
$$
个细竖条，$M$ 是另一个大常数。各分界线避开输入。先用递归处理在某个粗条有至少 $k/100$ 个标签、或在某个细条有至少 $k/(C T)$ 个标签的 $S$。$C$ 将依赖 $B$，$M$ 将依赖 $B,C$。递推见第 6 节。

取足够小的常数 $\eta>0$，置
$$
                  h=\eta k/(T\sqrt R).
$$
对三角形使用强 $h/n$ 网，费用 $O((n/h)\log(2n/h))=O(R^{3/2}T^2)$，见 [Rubin 定理 2.1](https://arxiv.org/pdf/1808.02686#page=10)。于是未命中的 $K$ 中，每个三角形含少于 $h$ 个输入点。后文允许退化三角形，一般位置和 $h>2$ 足够。

<a id="wedge"></a>

## 2　预先确定的楔

对每个余下的 $S$，取其横坐标次序中居中的一半。某个粗条 $\tau$ 含其中至少 $k/(3B)$ 个标签。由粗条上限，$\tau$ 两侧各有至少 $k/8$ 个 $S$ 中标签。选左、右两侧的标签 $p,q$ 各一。条内至少有 $k/(6B)$ 个标签在 $pq$ 的同一侧。以下按上侧处理，另一侧将纵坐标取反。记 $Q$ 为 $\tau$ 中在基边 $pq$ 上方的全部 $S$ 中标签。以下讨论固定粗条、固定上下侧，定义斜率 $m(u,v)=(y_v-y_u)/(x_v-x_u)$。

对 $u\in Q$，令 $E_u$ 为 $p$ 和严格在 $u$ 所在细条之前的 $Q$ 点，$G_u$ 为 $q$ 和严格在其后细条内的 $Q$ 点。保留位于每条 $ab$（$a\in E_u,b\in G_u$）上方的 $u$，称它合格。**每个细条至多损失 $2h$ 个标签。** 确实，$E_u\cup G_u$ 在条内固定，其凸包的上边界跨越此条的部分在一条边上。每个失去的标签都在基边与这条上边之间，从而包含在这条边的两端与 $p,q$ 张成的四边形内。两三角形足够。

对合格的 $u$ 定义
$$
 \theta_u=\min_{a\in E_u}m(a,u),\qquad
 W_u=\{w\in P\cap\tau:x_w>x_u,\ m(u,q)\le m(u,w)\le\theta_u\},
 \qquad D_u=|W_u| .                                                  \tag{2}
$$
特别注意 $W_u$ 的计数范围是固定的 $P\cap\tau$。对较早、较晚两个不同细条中的合格点 $u,z$，有
$$
       z\in W_u,\qquad W_z\subseteq W_u.                            \tag{3}
$$
事实上，$m(u,q)<m(u,z)<\theta_u$，且 $\theta_z\le m(u,z)$。对 $w\in W_z$，因 $x_z<x_w<x_q$，$w$ 在直线 $zq$ 之上或线上，也在直线 $uz$ 之下或线上。这给出 $m(u,q)\le m(u,w)\le m(u,z)$。于是对任意分开 $u,z$ 的竖线 $L$，
$$
                  uw\cap L\ \subseteq\ K\cap L\quad(w\in W_z),     \tag{4}
$$
交点夹在 $uq$ 与 $uz$ 的截点之间。这里 $w$ 本身无须属于 $K$。

**同一细条内的计数。** 设 $A$ 是任一批合格点，考虑 $u,v\in A$ 在同一细条、$x_u<x_v$ 的有序点对。其中 $v\notin W_u$ 的至多有 $3h|A|$ 对。若斜率小于 $m(u,q)$，则固定 $u$ 时 $v$ 落在三角形 $puq$ 内。若斜率大于 $\theta_u$，则固定 $v$，$u$ 在某个从该条左侧 $E_u$ 中一点连到 $v$ 的弦下方。取在条内最高的这种弦，亦即使到 $v$ 的斜率最小者。所有这些 $u$ 都落在弦端点与 $p,q$ 张成的四边形中。分别用 $h$ 与 $2h$ 计数。

## 3　一个左侧区间和一个右侧标签

合格点共有 $\Omega_B(k)$ 个，因为 $s h=o(k)$。从最右端舍去其中约四分之一，保留部分的每个点右侧在严格较晚细条中仍有 $\Omega_B(k)$ 个合格点。这里用细条上限。由 (3)，保留部分的 $D_u$ 介于 $c_B k$ 与 $n$ 之间，$c_B>0$。按 $[2^j,2^{j+1})$ 分型，类型数为 $O_B(T)$。由 (3)，各型的细条指标跨度内部不相交，跨度按“最后指标减最先指标”计，总和至多 $s$。每型的最后细条任选一个该型标签 $z$。丢弃各型在各自最后细条中的所有点作为左端候选，损失 $O_B(T)k/(CT)$，先取 $C$ 足够大。剩下至少 $c'_B k$ 个左端候选。

把 $\tau$ 的细条按标准二进区间编组，包含 $b$ 个连续细条的组宽记为 $w=b/s$，$b$ 为二的幂。对候选 $u$，其到同型 $z$ 的细条指标差为 $d_u\ge1$，取 $b\le d_u<2b$，让 $I$ 是包含 $u$ 的该层二进组，$L$ 为 $I$ 的右界。因此 $z$ 严格在 $L$ 右侧。每型每层至多使用两个 $I$，因为可能的左端指标是连续的 $b$ 个整数。

令
$$
 \xi(w)=a_0\begin{cases}
         w,& w\ge 1/T,\\
         (wT)^{1/8}/T,& w<1/T ,
         \end{cases}                                                \tag{5}
$$
其中 $a_0>0$ 为足够小的常数。必有某一型、某一个 $I$，其中分配到了至少 $\xi(w)k$ 个候选。确实，若全都更少，对每型把 $w\ge1/T$ 的 $w$ 相加，至多是该型归一化跨度的两倍。小尺度的 $(wT)^{1/8}/T$ 每型求和为 $O(1/T)$。全部计入共 $O_B(a_0 k)$ 个候选，矛盾。

每个 $K$ 固定这样的 $I$，相应左端集合记作 $A_K$，右侧点记作 $z_K$。对 $u\in A_K$ 有 $D_{z_K}\ge D_u/2$。只按 $\tau$、上侧或下侧、$I$ 分配凸集，不按类型另分。以下记 $n_I=|P\cap I|\le2wn$，$\xi=\xi(w)$。

<a id="partition"></a>

## 4　为不交截段族选择分割

对固定分组，在 $L$ 上用区间刺穿等于最大不交数。具体地，重复选最小右端点并删去包含它的所有闭区间，即得到横截与同样多的两两不交区间。令 $\mathcal K$ 是任一截段两两不交的子族，$m=|\mathcal K|$。有两个简单事实。

* 任意平面点至多属于 $8R$ 个这样的 $K$。若该点在 $L$ 左侧，则这些 $K$ 的右侧标签必须两两不交，否则连向共同标签的线段在 $L$ 上给出公共截点。每个 $K$ 的右侧至少有 $k/8$ 个标签。右侧的点对称，在 $L$ 上更直接。
* 各 $K$ 的基边支撑线互异，因为它们的截点属于各自的截段。每条基边横穿整个 $\tau$。

取整数 $r\ge s$。下文只在 $n$ 足够大以使 $n_I\ge r^2$ 时使用。若 $m\le R r$ 已够。否则有一种分割，分开所有细条、每个开格内至多 $2n_I/r^2$ 个点，至多 $2r$ 个 $P\cap I$ 中的点在格界上，且
$$
          \sum_{K\in\mathcal K}\#\{\text{内有 }K\cap P\cap I
                 \text{ 中标签的开格}\}=O(m r+Rr^2).                 \tag{6}
$$

**证明。** 从 $m$ 条基边支撑线中等概率无放回选 $r$ 条。在 $I$ 内作这些整线与细条边界的排列。可用包含所有凸包于内部的大方框截断。除至多 $2r$ 个落在所选直线上的标签，所有标签均在开格内。为给格子均衡负载，先对每个标签 $u$ 预定一个稍大于其横坐标的 $x'_u$，保留所有横向次序和细条，避开所有两基线交点的横坐标。对不通过 $u$ 的任一基线，$(x'_u,y_u)$ 和 $u$ 位于同侧。有限性保证可以做到。

每个开格内依横坐标排序，以 $b_0=\lceil n_I/r^2\rceil$ 为步长、随机均匀相位选取标签。过所选标签的 $x'_u$ 作该开格从底至顶的竖墙。共 $O(r^2)$ 面墙，每个新格至多有 $b_0$ 个标签。固定一个候选 $u$，在 $x'_u$ 处按高度排列全部 $m$ 条基线。在 $y_u$ 的每一侧，最靠近它的样本线之前的未选线数期望至多 $m/(r+1)$，可由均匀子集的间隙期望或直接对尾概率求和得到。故即使计两条边界线，预定墙与全部基线的预期相交数为 $O(m/r)$。若 $u$ 落在所选线上则不作此墙，只会降低代价。给定排列后，每个候选的相位选中概率至多 $1/b_0$。所以所有实际竖墙的基线相交总数期望是 $O((n_I/b_0)m/r)=O(mr)$。取不超过该期望的实现。

最后核对凸集访问量。插入 $O(r)$ 条整线（含细条边界）时，每条线在一个 $K$ 内只给出一段。该段被先前直线截出的段数至多为一加落在 $K$ 内的相应线对交点数。故初始开格访问数至多 $1+O(r)$ 加 $K$ 中的线对交点数，重交点按线对计。若一面竖墙新增访问，则墙上有一点属于 $K$。墙的横坐标在 $\tau$ 内，故同一竖线上还有该凸集的基边点。由凸性，要么墙遇基边，要么墙端点在 $K$ 中。线对交点及墙端点合计 $O(r^2)$，每个至多由 $8R$ 个凸集使用。合并上述三笔费用即得 (6)。证毕。

## 5　计数短点对

取
$$
    r=\left\lceil \sqrt R\,\min\{1,\sqrt{wT}\}\right\rceil .         \tag{7}
$$
此时 $r\ge s$ 对充分大的 $R$ 成立，因为 $w\ge 1/s$，$s=O_M(T^3)$。由 (5)、(7)，$r/\xi=O_{a_0}(T\sqrt R)$。于是取足够小的 $\eta$ 可使 $h\le c\,\xi k/r$，其中 $c$ 可取任意预定的小正常数。

假设 $m>Rr$。由 (6)，至少一半的 $K$ 只访问 $O(r)$ 个开格。对每个这样的 $K$，写 $a=|A_K|\ge\xi k$。至多 $2r$ 个点在格界上，其余按所在开格分组。同格的从左到右的点对由 Cauchy–Schwarz 至少有 $\Omega(a^2/r)$ 个，因 $n$ 可以充分大。它们均在同一细条内。由第 2 节，扣掉 $v\notin W_u$ 的至多 $3ha$ 对后，选小上面的 $c$，至少还有 $\Omega(\xi^2 k^2/r)$ 个可用点对 $(u,v)$。

固定一对 $(u,v)$ 和一个类型 $D_u\in[J,2J)$。即使 $W_u$ 随 $K$ 改变，每次计入该点对时，$W_u$ 都是 $P\cap\tau$ 中在 $u$ 右方的点按从 $u$ 看的斜率排成的表中，含 $v$、长度小于 $2J$ 的连续段。所有可能的这类连续段的并只需不到 $4J$ 个表项。其中 $W_{z_K}$ 至少有 $J/2$ 个表项。每个这样的表项 $w'$ 都使 $uw'$ 在 $L$ 上截中 $K$，由 (4) 可知不同 $K$ 的这些表项不交。故同一有序点对每型只计入 $O(1)$ 次，总共 $O_B(T)$ 次。

全部开格中的有序点对合计 $O(n_I^2/r^2)$。两向计数并计入 $m\le Rr$ 的情形得
$$
                 m=O_B\left(R r+\frac{T R^2}{r}
                                         (w/\xi)^2\right).          \tag{8}
$$
因而对当前分组有此规模的区间刺穿集。构造分割之前必须已经选定所计数的 $A_K,z_K$ 与竖线 $L$，否则这一步不能由区间的最大不交数推出。

## 6　求和与递归

每个宽度 $w$ 每条 $\tau$ 有 $1/w$ 组，粗条数和上、下侧只贡献固定倍数。

* 对 $w\ge1/T$，$r\asymp\sqrt R$，$w/\xi=1/a_0$。把 (8) 乘 $1/w$ 作二进求和，得 $O(R^{3/2}T^2)$。
* 对 $w<1/T$，置 $x=wT$，$r\asymp\sqrt{Rx}$，$w/\xi=x^{7/8}/a_0$。(8) 乘 $1/w$ 后两项分别为
  $$
          O(R^{3/2}T x^{-1/2}),\qquad O(R^{3/2}T^2 x^{1/4}).
  $$
  最小 $x=T/s\ge1/(2M T^2)$，故两列二进和均为 $O_M(R^{3/2}T^2)$。

记 $f(R)$ 为所求最坏最小网大小。计入开头两种拥挤情形与三角形网，得到
$$
 f(R)\le B f(200R/B)+ B s f(2CT R/(B s))
                   +O_{B,C,M,a_0,\eta}(R^{3/2}T^2).                \tag{9}
$$
确实，粗条、细条的样本量分别至多 $2n/B$、$2n/(Bs)$。若一条内有足够多标签，条内的弱网即刺中原凸集。用 $R^{3/2}T^2$ 作归纳主项，两递归项的系数分别至多
$$
              \frac{200^{3/2}}{\sqrt B},\qquad
              \frac{(2C)^{3/2}}{\sqrt{B M}}.
$$
先选 $B$ 使第一项小于 $1/4$，按第 3 节选 $C$，再选 $M$ 使第二项小于 $1/4$。按第 3、5 节选 $a_0,\eta$。充分大的 $R$ 下，两个递归参数都介于 $1$ 与 $R/2$。有界 $R$ 可用经典弱网界，或直接将样本按小于 $k/4$ 个点一块分为 $O(R)$ 个竖条，对各分界线的全体点对截点每隔 $\lfloor k^2/32\rfloor$ 项取一点。任一 $k$ 元子集在某条分界线两侧各有至少 $k/4$ 点，其凸包包含全部相应截点。取足够大的归纳常数，(9) 即给出 (1)。证毕。

**范围。** 这是一般凸集的上界。与[笔记 272](272_two_quadratic_coordinates_for_planar_weak_nets.md)的 $\Omega(R\log^3 R/(\log\log R)^2)$ 下界间仍有幂次差距。

<a id="english"></a>

## A planar weak-net bound with a polylogarithmic loss

**Theorem.** Every finite nonempty planar point set admits a weak $1/R$-net for convex sets of size $O(R^{3/2}\log^2(2R))$ for $R\ge2$.

We use the slabs, triangular nets, near-tangent directions and short edges of [Rubin](https://arxiv.org/abs/1808.02686), who proved $O_\xi(R^{3/2+\xi})$ for each fixed $\xi>0$. The order of choices will matter. We fix a vertical cut and a family of pairwise disjoint intercepts before choosing a partition. This gives both a bound on the number of sets using any partition vertex and the option to control crossings on average. The angular windows will already have been fixed independently of this partition. We vary the partition parameter with the width of the part charged to the left of the cut.

**Setup.** Put $n=|P|$, $k=\lceil n/R\rceil$, $T=\lceil\log_2(2R)\rceil$. It suffices to hit every $K=\operatorname{conv} S$ for $S\subseteq P$ of size $k$. We may assume distinct horizontal coordinates, no three points collinear, and $n$ arbitrarily large for each fixed $R$. To see this, replace each point by equally many nearby generic copies. The set of all copies of an original $S$ is still heavy. For sufficiently small perturbations every originally empty intersection of the finitely many designated hulls remains empty, by compactness. Each new piercing point can therefore be replaced by a common point of the corresponding original hulls.

Split the points in horizontal order into $B$ balanced coarse slabs, each divided into $s=2^{\lceil\log_2(M T^3)\rceil}$ balanced fine slabs. Use vertical boundaries avoiding $P$. The constants $B,C,M$ are large and chosen in that order. Recursively handle every $S$ with at least $k/100$ labels in a coarse slab or at least $k/(CT)$ in a fine slab. Take a strong $h/n$-net for triangles with $h=\eta k/(T\sqrt R)$ for a small constant $\eta>0$. Its size is $O((n/h)\log(2n/h))=O(R^{3/2}T^2)$ by [the triangle net theorem](https://arxiv.org/pdf/1808.02686#page=10). Every triangle contained in a remaining $K$ contains fewer than $h$ sample points. Take $n$ sufficiently large to have $h>2$.

**Angular windows.** For any remaining $S$, a coarse slab $\tau$ contains at least $k/(3B)$ of its middle half in horizontal order. The coarse crowding bound leaves at least $k/8$ labels on either side of $\tau$. Pick labels $p,q$ on the left and right, respectively. At least $k/(6B)$ labels in $\tau$ lie on one side of $pq$, say above, reflecting the vertical coordinate for the other case. Let $Q$ be all labels of $S$ in $\tau$ above $pq$.

For $u\in Q$ let $E_u$ consist of $p$ and the points of $Q$ in strictly earlier fine slabs, and $G_u$ of $q$ and the points of $Q$ in strictly later fine slabs. Call $u$ eligible if it is above every segment joining $E_u$ to $G_u$. At most $2h$ labels per fine slab fail this test. Indeed, $E_u,G_u$ are fixed within the slab. The upper hull of their union spans it with one edge. All failing labels are between that edge and $pq$, hence in the convex hull of its endpoints and $p,q$, covered by two triangles inside $K$.

Writing $m(u,v)$ for slope, define for eligible $u$
$$
 \theta_u=\min_{a\in E_u}m(a,u),\qquad
 W_u=\{w\in P\cap\tau:x_w>x_u,\ m(u,q)\le m(u,w)\le\theta_u\},
                 \qquad D_u=|W_u|.
$$
The ground set in the window is the full sample in the fixed coarse slab. For eligible $u,z$ in strictly increasing fine slabs, $m(u,q)<m(u,z)<\theta_u$ and $\theta_z\le m(u,z)$. Hence $z\in W_u$ and $W_z\subset W_u$. More precisely, each $w\in W_z$ lies above or on $zq$ and below or on the extension of $uz$, with $x_z<x_w<x_q$. It satisfies $m(u,q)\le m(u,w)\le m(u,z)$. For any vertical line $L$ between $u,z$ this implies
$$
                         uw\cap L\subseteq K\cap L,                 \tag{10}
$$
since the crossing lies between those of $uq$ and $uz$. We do not require $w\in K$.

For any set $A$ of eligible points, consider ordered pairs $u,v\in A$ in the same fine slab with $x_u<x_v$. At most $3h|A|$ pairs have $v\notin W_u$. Indeed, for $m(u,v)<m(u,q)$ and fixed $u$, all such $v$ are in triangle $puq$. For $m(u,v)>\theta_u$ and fixed $v$, each such $u$ is below a chord from $E_u$ to $v$. Use the highest of these chords in the slab, namely the one of smallest slope to $v$. All those $u$ are in the hull of the two chord endpoints and $p,q$. The bounds are respectively $h$ per $u$ and $2h$ per $v$.

**Choosing the cut.** There are $\Omega_B(k)$ eligible labels since $s h=o(k)$ as $R\to\infty$. Withhold the rightmost quarter. For every retained $u$ there are still $\Omega_B(k)$ eligible labels strictly later in fine-slab order, by the fine crowding bound. Therefore $c_B k\le D_u\le n$ for a constant $c_B>0$. Group the retained labels by $D_u\in[2^j,2^{j+1})$, into $O_B(T)$ types. The spans in fine-slab indices of distinct types have disjoint interiors since the windows are nested across strictly ordered slabs. Their lengths sum to at most $s$. For each type choose a label $z$ in its last occupied fine slab. Remove all labels in that final slab of this type from consideration as left endpoints. This costs at most $O_B(T)k/(CT)$ labels in total. Choose $C$ large enough that at least $c'_B k$ candidates remain.

Use the dyadic tree on the $s$ fine slabs in $\tau$. For each candidate $u$ write $d_u\ge1$ for the fine-slab index difference from $u$ to its chosen $z$. Take the power of two $b\le d_u<2b$ and assign $u$ to the dyadic block $I$ of $b$ slabs containing it. The right boundary $L$ of $I$ separates $u$ from $z$. At each scale each type uses at most two blocks because the possible indices of $u$ occupy $b$ consecutive positions.

Write $w=b/s$ and fix a sufficiently small constant $a_0>0$. Define
$$
       \xi(w)=a_0\begin{cases}w,&w\ge1/T,\\
                              (wT)^{1/8}/T,&w<1/T.\end{cases}
$$
Some type and block receive at least $\xi(w)k$ candidates. Otherwise sum the thresholds. At $w\ge1/T$ the sum of used widths per type is bounded by a constant times its span divided by $s$, by geometric summation. At smaller widths the sum of $(wT)^{1/8}/T$ per type is $O(1/T)$. Accounting for both possible blocks per type and scale gives $O_B(a_0 k)$ labels overall, a contradiction.

For each $K$ fix such a block and type. Let $A_K$ be its assigned candidates and $z_K$ the later label of this type. For all $u\in A_K$ we have $D_{z_K}\ge D_u/2$. Group the hulls only by $\tau$, reflection choice and $I$, keeping all types together. Put $n_I=|P\cap I|\le2wn$.

**Partitioning for disjoint intercepts.** For one such group let $\mathcal K$ be any subfamily with pairwise disjoint intercepts on $L$, of size $m$. The maximum such size is the piercing number on $L$, by the greedy algorithm repeatedly taking the smallest upper endpoint of a remaining closed interval. Every point belongs to at most $8R$ members of $\mathcal K$. Indeed, for a point to the left of $L$, the right-hand label sets of all members containing it are disjoint, since a common label would give a common crossing on $L$. Each has at least $k/8$ such labels. The other side is symmetric, and a point on $L$ belongs to at most one member. The $m$ supporting lines of the base edges $pq$ are distinct since their crossings on $L$ belong to the intercepts.

For integer $r\ge s$ with $n_I\ge r^2$, suppose $m>Rr$. We claim there is a partition of $I$ refining the fine slabs, with at most $2n_I/r^2$ sample points per open cell and at most $2r$ sample points on the boundaries, such that
$$
 \sum_{K\in\mathcal K}
  \#\{\text{open cells containing points of }P\cap K\cap I\}
                      =O(mr+Rr^2).                                 \tag{11}
$$
Choose $r$ of the base lines uniformly without replacement. Use their arrangement with the fine boundaries inside $I$, clipping in a large box enclosing all hulls in its interior. At most $2r$ labels lie on sampled lines. For each $u\in P\cap I$ prescribe a slightly larger horizontal coordinate $x'_u$ preserving the order and slab, avoiding abscissas of pair intersections of base lines. Also require $(x'_u,y_u)$ to stay on the same side of each base line not through $u$ as $u$ itself. These choices are possible by finiteness.

In each open cell sort labels horizontally. Select every $b_0=\lceil n_I/r^2\rceil$-th label with a uniformly random phase, and at each selected $x'_u$ run a vertical wall from the floor to the roof of the cell. There are $O(r^2)$ walls and at most $b_0$ labels per resulting open cell. For fixed $u$, in the order of heights of all $m$ base lines at $x'_u$, the expected number of unselected lines up to the nearest sampled line on either side of $y_u$ is at most $m/(r+1)$ on each side. Indeed the probability of missing the first $j$ positions of a fixed list is $\binom{m-j}r/\binom mr$, and one can truncate the list at the boundary. Thus including the two possible boundary lines gives $O(m/r)$ expected crossings for the potential wall. Skipping $u$ on a sampled line only decreases this estimate. Given the arrangement, each potential wall occurs with probability at most $1/b_0$. Overall the expected wall-line crossings are $O((n_I/b_0)m/r)=O(mr)$. Fix a realization at most this large.

When the $O(r)$ full lines including fine boundaries are inserted, the trace of a new line in any given $K$ is an interval. The number of pieces cut out of it is at most one plus its intersections with preceding lines inside $K$. Thus initial cell visits are bounded by $1+O(r)$ plus the number of line-pair intersections in $K$, counted with multiplicity. Each added vertical wall increasing the number of visits meets $K$. The base edge of $K$ spans every abscissa in $I$. Convexity on the vertical through the wall implies that the wall either meets this base edge or has an endpoint in $K$. There are $O(r^2)$ line-pair intersections and wall endpoints, each used by at most $8R$ members. Together with the wall-line bound this proves (11).

**Counting pairs.** Take
$$
                 r=\left\lceil\sqrt R\min\{1,\sqrt{wT}\}\right\rceil .
$$
Since $w\ge1/s$ and $s=O_M(T^3)$, we have $r\ge s$ for all sufficiently large $R$. Also $r/\xi(w)=O_{a_0}(T\sqrt R)$, so $\eta$ may be fixed small enough to have $h\le c\,\xi(w) k/r$ for any required absolute small constant $c>0$.

When $m>Rr$, by (11) at least half the members visit $O(r)$ open cells. For each, let $a=|A_K|\ge \xi(w)k$. At most $2r$ of its candidates are on boundaries. By Cauchy–Schwarz there are $\Omega(a^2/r)$ ordered left-to-right pairs in common open cells, since $n$ may be taken arbitrarily large for fixed $R$. They lie in common fine slabs. Deleting the at most $3ha$ pairs with $v\notin W_u$ leaves $\Omega(\xi(w)^2 k^2/r)$ usable pairs.

Fix a pair $(u,v)$ and a type $J\le D_u<2J$. Each time it is counted, $W_u$ is a consecutive segment of length below $2J$ containing $v$ in the fixed angular order at $u$ of the sample points of $\tau$ to its right. All these segments use fewer than $4J$ possible entries altogether. Each contains $W_{z_K}$ of size at least $J/2$. By (10) every entry of the latter set gives an edge from $u$ crossing the corresponding intercept on $L$. These sets of entries are disjoint for distinct members. Thus a pair is charged only $O(1)$ times per type and $O_B(T)$ times altogether. All cells together have $O(n_I^2/r^2)$ pairs. Including the case $m\le Rr$, we obtain
$$
               m=O_B\left(Rr+\frac{T R^2}{r}(w/\xi(w))^2\right).
$$

**Summation.** There are $1/w$ blocks per width for each fixed coarse slab and reflection. Over $w\ge1/T$ the bound sums to $O(R^{3/2}T^2)$, using $r\asymp\sqrt R$ and $w/\xi(w)=1/a_0$. Over $w<1/T$ put $x=wT$. Then $r\asymp\sqrt{Rx}$ and $w/\xi(w)=x^{7/8}/a_0$. After multiplying by $1/w$ the two terms are $O(R^{3/2}T x^{-1/2})$ and $O(R^{3/2}T^2 x^{1/4})$. Since $x\ge T/s\ge1/(2MT^2)$ the geometric sums are $O_M(R^{3/2}T^2)$.

Let $f(R)$ be the worst-case minimum size. Accounting for the two crowding cases and the triangle net gives
$$
       f(R)\le B f(200R/B)+Bs f(2CT R/(Bs))+O(R^{3/2}T^2).
$$
The coarse and fine slab sample sizes are at most $2n/B$ and $2n/(Bs)$ respectively. Against the induction bound proportional to $R^{3/2}T^2$, the two recursive coefficients are at most $200^{3/2}/\sqrt B$ and $(2C)^{3/2}/\sqrt{BM}$. First choose $B$ to make the first below $1/4$, then $C$ for the type selection and $M$ to make the second below $1/4$. Fix $a_0$ and finally $\eta$. Both recursive arguments are between $1$ and $R/2$ for large enough $R$. Bounded $R$ needs only a bounded net. For example, use $O(R)$ vertical slabs of size below $k/4$ and take every $\lfloor k^2/32\rfloor$-th crossing of sample segments along each boundary, counted with multiplicity. Some boundary has at least $k/4$ labels of $S$ on each side, so at least $k^2/16$ crossings lie in its intercept. This proves the theorem by induction.
