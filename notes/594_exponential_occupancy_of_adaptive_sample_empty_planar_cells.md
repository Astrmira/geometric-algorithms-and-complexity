# 594　样本选完以后任意画互不相交的空三角形，仍有总量指数尾

2026-12-18 · [English proof](#english) · [分组压缩](593_compressing_disjoint_planar_polygons_by_boundary_witnesses.md#main) · [有次序的切割](591_ordered_endpoint_lists_under_random_edge_cuts.md#main)

<a id="main"></a>

## 1　不需要为给定单元找到删样见证

平面上 $N$ 个有标号的点，各以概率 $p\in(0,1]$ 独立选入 $R$。可有重合位置。令 $\mu=Np$。对一个开集 $D$ 记 $c(D)$ 为其中原点数。选取任意有限族 $\mathcal D$ 的两两不交开三角形，要求每只都避开 $R$。整份选择可以依赖 $R$ 和任意其他资料。

**定理 1。** 存在绝对常数 $\lambda>0$，使
$$
             \mathbb E\sup_{\mathcal D}
              \sum_{D\in\mathcal D}c(D)\exp(\lambda p c(D))=O(N).        \tag{1}
$$
对边数各为 $s_D$ 的开凸多边形也有
$$
             \mathbb E\sup_{\mathcal D}
              \sum_{D\in\mathcal D}c(D)
                \exp\left(\lambda p c(D)/(s_D-2)\right)=O(N).           \tag{2}
$$
对有限点集所有上确界均可按有限个非空迹的记录处理。第一式尤其允许每块至多固定边数，只须相应缩小 $\lambda$。

<a id="pack"></a>

## 2　同时空掉的许多重块

令 $K_z$ 为满足 $p c(D)\ge z$ 的样本空三角形能两两不交地放下的最大个数。对 $z\ge8$，若 $K_z\ge k\ge1$，依 $R$ 选一份确定的 $k$ 块见证。另取独立同率样本 $R'$。见证并集中 $R'$ 的点数均值至少 $kz$。以至少一半概率有至少 $kz/2$ 个，方差不超过均值即可。

只看对称差 $V=R\triangle R'$。给定 $V$，其上的纯 $R$ 与纯 $R'$ 标记为独立公平位。上述事件给出至多 $k$ 块的并在 $V$ 上截出至少 $kz/2$ 个点，而且全为纯 $R'$。按 593 和并集界，
$$
 \begin{aligned}
  \Pr(K_z\ge k)
    &\le 2^{1-kz/2}\sum_{j=0}^{9k} A^j\mathbb E\binom{|V|}{j}\\
    &\le 2^{1-kz/2}\sum_{j=0}^{9k}(2A\mu)^j/j!
     \le 2^{1-kz/2}\left(C(1+\mu/k)\right)^{9k}.              \tag{3}
 \end{aligned}
$$
此处不要求另一样本保住所选三角形。最后一步给各项乘 $x^j$，$x=\min(1,k/\mu)$，再以 $x^{-9k}\exp(2A\mu x)$ 控制，$\mu=0$ 可略去。

取足够小的常数 $b>0$。当 $z$ 大于绝对常数且 $k\ge\mu\exp(-bz)$ 时，(3) 至多 $2\exp(-bkz)$。例如先使 $10b<(\log 2)/2$，再把 $9\log(2C)$ 吸收到余量中。前面的整数 $k$ 至多有 $\mu\exp(-bz)$ 个。若 $\mu<1$ 则 $K_z=0$。求和并对有界 $z\ge1$ 用 $K_z\le\mu/z$，得到
$$
                         \mathbb E K_z=O(\mu e^{-bz})\qquad(z\ge1).     \tag{4}
$$

<a id="moments"></a>

## 3　求矩与可变边数

不论见证如何选，$pc<1$ 的部分合计至多 $e^\lambda N$。对 $j\le pc<j+1$ 且 $j\ge1$，总和至多 $(j+1)e^{\lambda(j+1)}K_j/p$。取 $\lambda<b$ 后求和得 (1)。

每只非空凸多边形略缩并微动，保留原开迹，仍在原开部内，使一份三角剖分的内部对角线避开所有点。此时 $s_D-2$ 只小三角形里的点数之和为 $c(D)$。对凸函数 $x\exp(\lambda px)$ 用 Jensen 不等式，逐块得到 (2)。特别地对任意固定实数 $a\ge1$，
$$
 \boxed{\displaystyle
       \mathbb E\sup_{\mathcal D}\sum_D
       \frac{(p c(D))^a}{(s_D-2)^{a-1}}=O_a(Np).}                    \tag{5}
$$
$\square$

一份标签带至多 $d$ 个点、同标签一同入样时，分成每标签至多一点的 $d$ 张表。在表之间再用一次凸性即可，(1)–(2) 可取原来的 $\lambda/d$，(5) 的常数依赖 $a,d$。各表之间无需独立。

只拿单个最大空三角形作界，可能付出 $\log(2+\mu)$。式 (4) 同时使用了大块的数量与互不相交性，并在取上确界后才求期望。

<a id="english"></a>

## English proof

Sample $N$ labeled planar points independently with probability $p>0$ and put $\mu=Np$. Write $c(D)$ for the number of original points in an open cell. For an absolute $\lambda>0$,
$$
       \mathbb E\sup_{\mathcal D}\sum_{D\in\mathcal D}
               c(D)\exp\left(\lambda p\,c(D)/(s_D-2)\right)=O(N),
$$
where the supremum is over all finite families of pairwise disjoint open convex polygons of respective side counts $s_D$ missing the sample. The family can be chosen after seeing the entire sample.

Let $K_z$ be the maximum number of disjoint sample-empty open triangles with $pc\ge z$. For $z\ge8$, on $K_z\ge k$ choose $k$ such triangles from the sample $R$ alone. There are only finitely many traces. An independent sample $R'$ of the same rate hits their union at least $kz/2$ times with probability at least $1/2$ by the variance bound. Conditional on $V=R\triangle R'$, the colors on $V$ are independent fair bits. Some union of $k$ disjoint triangles thus has a trace of size at least $kz/2$ on $V$ entirely of the second color. By 593,
$$
  \Pr(K_z\ge k)\le 2^{1-kz/2}\sum_{j\le9k}A^j\mathbb E\binom{|V|}j
      \le 2^{1-kz/2}\sum_{j\le9k}(2A\mu)^j/j!
      \le 2^{1-kz/2}(C(1+\mu/k))^{9k}.
$$
For the last bound insert the powers of $x=\min(1,k/\mu)$ and multiply the exponential series by $x^{-9k}$. The empty input is immediate. Take $10b<(\log 2)/2$ with $b>0$. For large enough $z$ and $k\ge \mu e^{-bz}$ the bound is at most $2e^{-bkz}$. Summing in $k$, and using $K_z=0$ if $\mu<1$ and $K_z\le\mu/z$ for bounded $z\ge1$, gives $\mathbb E K_z=O(\mu e^{-bz})$.

For triangles with $pc<1$ the sum costs at most $e^\lambda N$, and those with $j\le pc<j+1$, $j\ge1$, cost at most $(j+1)e^{\lambda(j+1)}K_j/p$. Sum with $\lambda<b$. Shrink each polygon slightly, retaining all its open points, and perturb it inside the original so that a triangulation avoids all points on its diagonals. Apply convexity of $x e^{\lambda px}$ to the $s_D-2$ counts. This proves the claim, hence also (5) for any fixed real $a\ge1$.

For at most $d$ points per independently sampled label, split them into $d$ lists with at most one point per label. Convexity between lists gives the same conclusion with $\lambda/d$ and constants depending on $d$. Independence between the lists is unnecessary.
