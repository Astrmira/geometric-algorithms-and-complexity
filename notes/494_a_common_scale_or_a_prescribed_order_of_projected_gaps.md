# 494　多份投影的距离，要么能在同一尺度读出，要么能指定读出顺序

2026-12-18 · [English proof](#english) · [端点活跃性](364_disjoint_intervals_with_two_endpoint_measures.md#main) · [按需排列乘积和商](495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#main)

<a id="main"></a>

## 1　命题只用一维计数和共同参数

在 $n$ 个标号上给定固定 $b$ 个实坐标 $A_1,\ldots,A_b$。给定 $1\le k\le n$，$R=n/k,\ L=\log(2R)$，常数 $C\ge1$、$0<\theta\le1$。固定一个长度 $r\ge1$ 的序列 $j_1,\ldots,j_r\in\{1,\ldots,b\}$，允许重复。

一份子表 $T$ 含至少 $\theta k$ 项，有实参数 $t_u$，各坐标沿参数分别严格单调，且有 $\alpha_j>0$ 满足
$$
         \alpha_j|\Delta t|/C\le |\Delta A_j|
                       \le C\alpha_j|\Delta t| \qquad(1\le j\le b). \tag{1}
$$
同参项有相同坐标。$\alpha_j$、次序和子表可以在看过全表后任意选择。

**定理 1。** 给定任意固定的 $K\ge2$。若 $k\ge C_* L^{r+3}$，可以仅凭全表给每个 $u,j$ 预定一份至多 $O(L)$ 个正数的清单。对任一 $T$，下列至少一项成立。常数允许依赖 $b,r,C,\theta,K$。

1. $T$ 中至少 $\theta k/2$ 项各自有一个 $D_u>0$，使每份清单都有一个值在 $[\alpha_j D_u,2\alpha_j D_u]$ 内。
2. $T$ 有至少 $c k/L^{r+1}$ 项同参。
3. 存在一个至少 $c k/L^{r+1}$ 项的子表 $G$ 和一串正数 $D_1\ge\cdots\ge D_r$，使 $G$ 中各项离 $T$ 参数区间的两个端点都至少 $KD_1$，$G$ 的参数跨度至多 $D_r/K$。对每个 $u\in G$ 和每步 $i$，该项第 $j_i$ 份清单有一个数在 $[\alpha_{j_i}D_i,2\alpha_{j_i}D_i]$ 内。

在第三项中，用于估计各份投影速度的尺度可以差得任意远。次序可由应用预先规定。

<a id="active"></a>

## 2　不把 $n$ 的对数带进来

取 $L_0=L+B_*$，其中 $B_*$ 为最后再定的充分大常数。令 $\sigma=k/L_0^{r+3}\ge1$，这只需相应加大 $C_*$。取很小的常数 $\xi>0$，令
$$
       \zeta=100b\xi,\qquad
       \zeta<\min(1/(100K),1/1000,1/(100C^2)),\qquad
       \zeta^2<\xi/(100K).
$$
每个坐标上用全体标号的计数测度。对 $u,j$，将 $a=2^l$ 列入清单，当且仅当以 $A_j(u)$ 为中心的外区间半径 $4Ca$、内区间半径 $\xi a/(4C)$ 满足
$$
               m_{\rm out}\ge\sigma,\qquad
               m_{\rm in}\le 3m_{\rm out}/4 .
$$
把 $l$ 按一个足够大的固定整数取模，同组前一外区间包含在后一内区间中。每组至多 $1+O(\log(n/\sigma))=O(L_0)$ 次，因 $n/\sigma=R L_0^{r+3}$。

若第一项失败，删除其中所有能在同一尺度读出全部坐标的项，余下多于 $\theta k/2$ 项。对这些余项建树。节点少于 $\sigma$ 项或参数跨度为零时停止。设当前节点的参数区间为 $[u_0,u_1]$，$D=u_1-u_0>0$。每个 $j$ 考察满足 $\alpha_j D\le a_j<2\alpha_j D$ 的二进数。对每个项，外区间都覆盖全部当前同坐标值。若某项清单漏掉 $a_j$，其内区间必有超过外区间 $3/4$ 的标号。

固定 $j$，两处漏掉 $a_j$ 的内区间必相交。否则每个外区间都含对方内区间，由 (1) 和内外半径可知，故两个不交内区间各自都应持有二者合计的 $3/4$ 以上，矛盾。因此这些漏项在参数上跨度至多 $\xi D$。每项至少漏掉一个坐标，故全部落在至多 $b$ 个跨度 $\xi D$ 的参数区间内。

<a id="depth"></a>

## 3　树深和分支数

把上述非空区间以实际漏项的端点截紧。合并间距不超过 $2\xi D$ 的相邻区间，得到至少两个、至多 $b$ 个有序孩子，跨度均至多 $\zeta D$，孩子间距大于 $2\xi D$。同参项不拆开。固定 $j$ 的漏项都在同一个孩子中，故其余孩子的每一项都能读出 $a_j$。

对每个节点和每个 $j$，计入全表中 $A_j$ 落在本节点坐标范围向两端各扩 $10C\alpha_jD$ 后的项数。各项数向下不增。固定一个孩子，父节点有一端距整份孩子至少 $D/3$。此端在某坐标 $j$ 漏掉 $a_j$。它的外区间完全在父扩张范围内。孩子扩张范围仍在该端外区间内，却与内区间不交，因为 $10C\zeta<1/(10C)$，父端点和所有孩子项之间的坐标差至少 $\alpha_j D/(3C)$。因此该坐标的计数至多是父计数的 $1/4$。其余坐标不增。内节点的计数乘积至少 $\sigma^b$，最初至多 $n^b$，故深度 $O_b(1+\log(n/\sigma))=O(L_0)$。

<a id="word"></a>

## 4　选择路径

若有足够大的同参群，直接用第二项。否则沿最左、最右两条边界路径剥掉端点。除最末两个叶子外，剩余项被至多 $O(L_0)$ 棵离开两条边界路径的子树覆盖。故能取一棵至少含 $c_0 k/L_0$ 项的子树。离开每侧边界路径时，孩子间距至少为当时跨度的 $2\xi$ 倍。再向下走两次，每次选项数最多的孩子。所得节点与两端的距离至少为其跨度的 $K$ 倍，因为 $\zeta^2<\xi/(100K)$。若提前停止，已得到足够大的同参群。

现按序列依次处理。要求读出 $j_i$ 时，在当前子树根检查该坐标。凡没有漏项的孩子均作为可选节点，记录当前根的跨度。仅沿唯一可能含漏项的孩子继续检查。若没有漏项则所有孩子均可选。这样除至多一个叶子外，当前子树由 $O(L_0)$ 个可选节点覆盖。若该叶子占当前项数一半以上，则它是足够大的同参群。否则取最大的可选节点，保留至少 $c_1/L_0$ 比例，所记跨度为 $D_i$。所选节点及其所有后代均可读出这一尺度。做完 $r$ 步后项数至少 $c k/L_0^{r+1}$，末节点跨度至多 $\zeta D_r$。

各步按最大孩子和子树平均数给出的下界，均至少为固定常数乘 $k/L_0^{r+1}$，常数与 $B_*$ 无关，因为 $\log(n/\sigma)=\log R+(r+3)\log L_0=O_r(L_0)$。先取 $B_*$ 足够大，使这些下界的一半也大于 $\sigma$。于是凡按项数需提前停止的地方，所遇大叶子都只能是同参叶。最后 $L_0=O_{B_*}(L)$，得到定理。$\square$

<a id="english"></a>

## English proof

On $n$ labels fix $b$ real keys $A_j$, a word $j_1,\ldots,j_r$ in these keys, constants $C\ge1,\ \theta>0,\ K\ge2$, and $R=n/k,\ L=\log(2R)$. A subtable $T$ has at least $\theta k$ entries, each with a parameter $t$. The keys are strictly monotone in this parameter with either orientation and $|\Delta A_j|$ is within a factor $C$ of $\alpha_j|\Delta t|$ for some $\alpha_j>0$, also respecting ties. For $k\ge C_*L^{r+3}$ one can prescribe $O(L)$ positive numbers per label and key, using the whole input alone, so that every such $T$ has at least one of the following properties.

* At least $\theta k/2$ entries $u$ have a scale $D_u>0$ for which each list contains a value in $[\alpha_j D_u,2\alpha_j D_u]$.
* At least $ck/L^{r+1}$ entries have equal parameters.
* A subtable $G$ of at least $ck/L^{r+1}$ entries has scales $D_1\ge\cdots\ge D_r>0$ with each entry having a value in $[\alpha_{j_i}D_i,2\alpha_{j_i}D_i]$ in its $j_i$ list at every step. The subtable is at distance at least $KD_1$ from both ends of the parameter span of $T$ and has span at most $D_r/K$.

Constants may depend on the fixed data. Put $L_0=L+B_*$ with $B_*$ a large constant to be chosen and $\sigma=k/L_0^{r+3}\ge1$ by increasing $C_*$. Choose $\xi>0$ with $\zeta=100b\xi<\min(1/(100K),1/1000,1/(100C^2))$ and $\zeta^2<\xi/(100K)$. For each key and label list dyadic $a$ when the ball of radius $4Ca$ about its value contains at least $\sigma$ labels and the ball of radius $\xi a/(4C)$ has at most three quarters of this count. Splitting the exponents into constantly many residue classes gives list length $O(1+\log(n/\sigma))=O(L_0)$.

If the first outcome fails, discard all entries with such a simultaneous scale. More than $\theta k/2$ remain. Recursively split until fewer than $\sigma$ entries remain or the span vanishes. At a node of positive span $D$ take $\alpha_jD\le a_j<2\alpha_jD$ dyadic. The outer balls contain the node. Each entry misses a key, whose inner ball then contains over three quarters of the corresponding outer count. For a fixed key, two such inner balls must intersect since both are contained in both outer balls. The missing entries for that key span at most $\xi D$ in parameter. Take the at most $b$ intervals spanned by these sets and merge neighbors separated by at most $2\xi D$. There are between two and $b$ children, each of span at most $\zeta D$, separated by more than $2\xi D$. For each key at most one child can have an entry missing $a_j$.

For each key count all labels in the node's key range enlarged at both ends by $10C\alpha_jD$. These counts are nonincreasing down paths. For any child choose a parent endpoint at distance at least $D/3$ from it. For a key missing there, the outer ball lies in the parent enlargement and contains the child enlargement. The child enlargement misses the inner ball since $10C\zeta<1/(10C)$ and the key separation is at least $\alpha_jD/(3C)$. Thus that count drops by at least a factor four. The product starts at most $n^b$ and stays at least $\sigma^b$ at internal nodes, so depth is $O(1+\log(n/\sigma))=O(L_0)$.

Apart from the two extreme leaves, the subtrees leaving the two extreme paths cover the remainder with $O(L_0)$ nodes. Either there is a large constant-parameter leaf or one such subtree has at least $c_0 k/L_0$ entries. Descend twice through a largest child, unless already at a large leaf. On leaving each extreme path the gap was greater than $2\xi$ times the span there, so the new span is at most $1/K$ of both distances to the extremes by $\zeta^2<\xi/(100K)$.

For each prescribed key in turn, keep as options all children with the required scale at every entry, recording the span of their parent. Continue down the unique possible child with a missing entry. This covers the current subtree except at most one leaf with $O(L_0)$ options. If the leaf has more than half the entries, use the second outcome. Otherwise take a largest option, retaining at least a $c_1/L_0$ fraction. Its descendants retain the chosen scale. After $r$ steps the spans recorded are nonincreasing and the final span is at most $\zeta D_r$. All required large sizes are at least a fixed constant times $k/L_0^{r+1}$ with constants independent of $B_*$ since $\log(n/\sigma)=\log R+(r+3)\log L_0=O_r(L_0)$. Taking $B_*$ sufficiently large makes even half these bounds exceed $\sigma$, so any large stopping leaf has constant parameter. As $L_0=O_{B_*}(L)$, the assertions follow. $\square$
