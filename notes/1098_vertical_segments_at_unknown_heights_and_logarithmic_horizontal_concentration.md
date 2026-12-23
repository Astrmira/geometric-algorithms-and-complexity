# 1098　高度未知的竖段与未命中凸集的横距集中

2026-12-23 UTC · 手册第 2 问 · [三份对数长的表](1097_logarithmically_many_exceptional_ratio_bins_for_a_table_of_affine_functions.md#main) · [有限基线](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#finite) · [English proof](#english)

<a id="shear"></a>

## 1　任意剪切坐标中的一簇竖段

**引理 1。** 给定 $N$ 个带标号的点、一条固定斜率 $q$ 和整数 $1\le D\le N$，可用
$$
                      O((N/D)\log^2(2N/D))                          \tag{1}
$$
个点，击中具有如下性质的全部凸集。存在 $H>0$ 和 $D$ 个标号，它们的 $z=y-qx$ 坐标跨度不超过 $H$，且每个点及其向下长 $H$ 的竖段都在该凸集内。$H$、所选标号和这段 $z$ 区间均可事后选取。网点的横坐标取自输入。

**证明。** $D\le 3$ 取全表。否则按 $z$ 非降次序建平衡二叉树，打破并列，按数目平分，到每叶至多 $\lfloor D/2\rfloor$ 个为止。高度 $h=O(\log(2N/D))$。对每个内部节点，在 $z$ 等于其左孩子最大值的线上，按右孩子所有标号的横序每隔 $\lceil D/(2h)\rceil$ 项取一点。每层右孩子总项数至多 $N$，给出 (1)。

所选标号的第一项通向某叶。其余各叶中至少有 $D/2$ 个所选标号，分属该路径的至多 $h$ 个右兄弟。某一右兄弟至少有 $\lceil D/(2h)\rceil$ 个。相应的水平分割值介于第一项和这些项的 $z$ 之间，竖段均达此线。凸性给出横坐标的整个跨度，必有一个预取点在内。$\square$

<a id="lines"></a>

## 2　只保留横距表，消去高度表和高度比表

设 $P$ 为 $n$ 个标号，$x_u>0$。固定 $M\ge2$ 条基线 $g_i(x)=a_i x+b_i$，$1\le K\le n$。记 $h_{iu}=y_u-g_i(x_u)$，记正数 $x$ 的档号为 $[x]=\lfloor\log_2 x\rfloor$。

**定理 2。** 对每个 $0<\xi<1$，存在每条基线各一份 $O_\xi(\log M)$ 项的横距档表 $X_i^*$，以及一个至多
$$
          O_\xi\big((n/K)M^\xi\log^6(2Mn/K)\big)                   \tag{2}
$$
点的网，满足下述结论。若某个 $i$ 有至少 $K$ 个标号同时满足
$$
             [x_u]\notin X_i^*,\qquad h_{iu}\ge0,\qquad
             [(x_u,g_i(x_u)),(x_u,y_u)]\subseteq Q,               \tag{3}
$$
则凸集 $Q$ 必被命中。表只依赖直线和 $\xi$，无高度条件。

**两份表。** 对原基线和倒数坐标 $(x',y')=(1/x,y/x)$ 下的基线 $g_i'(x')=b_i x'+a_i$ 各用 1097。取原表 $X_i$，并对第二次的 $X_i'$ 中每个 $j$ 加入 $-j,-j-1$ 得 $X_i^*$。因此 (3) 保证两次均避开横距例外。倒数变换在正半平面内双向保线段及凸性，竖段高度成为 $h_{iu}/x_u$。只需在 $Q\cap\{x>0\}$ 上使用它。

**零高度。** 若至少 $K/4$ 项为零高，则它们的连线段在 $Q$ 内。直接用线段的有界 VC 维强网，费用 $O((n/K)\log(2n/K))$。

**两个高度表均未命中。** 若至少 $K/4$ 项为正高且不在原 $H_i,D_i$ 两表所指的档内，用 1097 第二项，在每个标号上预取 $O_\xi(M^\xi)$ 个数对。按 [两棵搜索树的做法](365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#median) 将斜率和截距的搜索路径配对。每个标号至多登记 $O_\xi(M^\xi\log^2 M)$ 条线。对满足条件的每个关联，至少有一个登记的函数 $f$ 满足 $g_i(x_u)\le f(x_u)\le y_u$，且其两个参数来自 $a_i,b_i$ 的固定路径。因此同一 $i$ 必有同一 $f$ 对 $\Omega(K/\log^2 M)$ 项有效。逐登记线按横坐标每隔相应整数门槛取一点，费用 $O_\xi((n/K)M^\xi\log^4 M)$。

**某一高度档很重。** 否则有 $\Omega_\xi(K/\log M)$ 项在同一 $h_{iu}$ 档或同一 $h_{iu}/x_u$ 档。后一情形在倒数坐标做以下操作。对任意标号，按 $d_i=h_{iu}/x_u$ 非降扫描所有非负高且避开该坐标的 $X_i$ 的基线。若同每个已留斜率的距离均大于 $128d_i$ 则保留。由 1097 第一项，所留斜率数为 $O_\xi(M^\xi)$，每个合格关联均有一个保留斜率距 $a_i$ 不超过 $128d_i$。

在不同斜率上建中位数搜索树，给标号登记每个保留斜率的搜索路径。两条路径的首个分叉或终止键介于两个搜索值之间。故每个合格关联有登记键 $q$ 落在 $a_i$ 的固定路径上且
$$
                      |(y_u-q x_u)-b_i|\le129 h_{iu}.
$$
在重档 $[H,2H)$ 中选共同键，再把 $[b_i-258H,b_i+258H]$ 分成常数份长至多 $H$ 的小段。至少 $D=\lceil c_\xi K/\log^2(2M)\rceil$ 个标号有同一个键、同一小段，且向下竖段长至少 $H$。常数 $c_\xi>0$ 取充分小。对每个键的登记表用引理 1，少于 $D$ 的跳过。所有表的总长至多 $O_\xi(nM^\xi\log(2M))$，各表去重后至多 $n$。由 (1) 合计在 (2) 内。倒数坐标构造的点仍在正半平面内，取逆即可。$\square$

<a id="fixed"></a>

## 3　一个固定原点的横距

**推论 3。** 设 $x$ 是一个非恒定仿射坐标，给定 $n$ 个 $x>0$ 的标号，$1\le K\le n$，$R=\max(2,n/K)$。对每个 $0<\epsilon<1$，有 $O_\epsilon(R^{1+\epsilon})$ 个点组成的网，使每个未命中凸集内，除去少于 $K$ 项，其余标号的横坐标落在至多 $C_\epsilon\log(2R)$ 个二进档内。

**证明。** 实际证明更强的截断和结论。令 $B=\lceil C_\epsilon\log(2R)\rceil$，$q=\lfloor K/B\rfloor$，则可使每个未命中凸集满足
$$
           \sum_j\min(q,\,|\{u\in P\cap Q:[x_u]=j\}|)<K.            \tag{4}
$$
若 $K<2B$，取全表。否则若 (4) 失败，可选 $K$ 项每档至多 $q$ 项。用 [367 第 2 节](367_finitely_many_baselines_and_nets_for_dispersed_rows.md#finite) 的线段网和基线选择。该步只用极端横坐标不同，及触发线段网的情况已排除。对每个未命中选择的凸包，必要时上下反射，同一份至多 $O(R^2\log^2(2R))$ 条直线的表中有一条，对至少 $K/20$ 项给出向下的正长竖段。两种反射分别做。

对每个表用定理 2，必要时重复一条线使 $M\ge2$。取 $\xi$ 充分小，将 (2) 中的幂和对数吸收进 $R^\epsilon$。再取 $C_\epsilon$ 充分大，$X_i^*$ 至多排除 $K/40$ 项。用门槛 $\lceil K/40\rceil$ 即命中该凸包，矛盾。最后若 (4) 成立，则含至少 $q$ 项的档少于 $K/q\le2B$ 个，其余项合计小于 $K$。增大常数即得所称结论。$\square$

<a id="english"></a>

## English proof

For fixed slope $q$ sort labels by $z=y-qx$ and bisect by rank until each leaf has at most $D/2$ labels. At each split project right-child abscissae onto the split line and keep every $\lceil D/(2h)\rceil$-th in sorted order, where $h$ is the height. If $D$ labels span at most $H$ in $z$ and carry downward segments of length $H$, some right sibling on the path to their first label has at least that many selected labels. Their segments reach the split. Convexity gives the whole intervening interval. This proves (1), with no prior choice of $H$.

Apply 1097 to a finite list of lines and to its image under $(x,y)\mapsto(1/x,y/x)$. Use the union of the horizontal exceptions after converting inverse bins. Zero heights are handled by a segment net. Off both height lists use the two median search paths of 365 to record only $O_\xi(M^\xi\log^2 M)$ lines per label. One common line from the two paths of the baseline works for $\Omega(K/\log^2 M)$ labels. Sample along each recorded line.

Otherwise one height bin is heavy, possibly in reciprocal coordinates. Greedily retain slopes in order of increasing interval length, keeping a new slope only beyond 128 times its length from all previous slopes. By 1097 only $O_\xi(M^\xi)$ survive. Register their search paths. Each selected label has a registered key on the baseline path with error at most 129 times its height after shearing. A common key and a constant subdivision of the resulting interval produce the hypotheses of (1) with $D=\lceil c_\xi K/\log^2(2M)\rceil$. The total registration count proves (2).

Finally use the finite baseline lemma of 367 on a selection of $K$ labels with at most $q$ per bin. Choosing the constant in $B$ large enough leaves at least $K/40$ vertically supported labels outside the horizontal exceptions of one baseline. The parameter list has polynomial size in $R$. Choosing $\xi$ sufficiently small gives (4) at cost $O_\epsilon(R^{1+\epsilon})$.
