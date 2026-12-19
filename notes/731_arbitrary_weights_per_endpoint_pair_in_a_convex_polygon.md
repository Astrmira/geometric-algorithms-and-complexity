# 731　凸多边形上互不穿插的三角形允许每对端点自选权重

2026-12-19 · [English proof](#english) · [顶点预测](607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#main) · [斜率权](726_two_unpaired_end_lists_normalize_the_objective_on_each_interval.md#main) · [长度分档](728_paying_for_two_end_records_when_the_lookup_length_varies.md#main)

<a id="main"></a>

## 1　固定每一对的备选分布，再作观察

取一只凸多边形上链的一批真顶点，按从左到右排序，其中标记 $n$ 个。真顶点处严格转向。各标签在多边形内至多给一条完整弦，弦不经过所用顶点。独立以概率 $\theta>0$ 观察每个标签。记 $c_{pq}$ 为分开顶点 $p,q$ 的标签集。

对每对标记 $a<b$ **分别**预给非负数
$$
                     \pi_{ab}(q)\quad(a<q<b),\qquad
                        \sum_q\pi_{ab}(q)\le 1 .
$$
$q$ 无须带标记。分布可以使用整个多边形、弦及这一对的位置，不能使用观察结果。

观察后可选若干段 $(a,b)$，每段再选若干内部顶点 $q$。每对端点预先至多登记 $d$ 个带编号的副本，各副本算不同的段，权表可各自指定。要求

1. 每个标记顶点作为所选段的端点至多 $d$ 次。
2. 所选 $(a,q,b)$ 的三个顶点不被任何观察到的弦分开。
3. 来自**不同段**的所选三角形 $\operatorname{conv}(a,q,b)$ 的开内部不交。同一段所选的各个 $q$ 之间没有不交要求。

**定理 1。** 存在 $c>0$ 和 $C<\infty$，只依赖于 $\theta,d$，使
$$
    \boxed{\displaystyle
      \mathbb E\sup\sum_{a,b}\sum_{q\ {\rm 所选}}
          \pi_{ab}(q)e^{c|c_{aq}|}\le Cn .}                       \tag{1}
$$
可对各凸多边形相加，允许跨多边形共享标签及其观察结果。与 726 相比，增加的是第 3 项的平面条件。这里不计独立附在 $q$ 上的一般附加价格。

<a id="private"></a>

## 2　分开两个端点的标签与只隔开内部顶点的标签

用 $K(a,q,b)$ 记把 $q$ 与 $a,b$ 同时隔开的弦。则
$$
                c_{aq}\subseteq c_{ab}\cup K(a,q,b).
$$
按 607 对上链符号表定价。任取 $k$ 条弦，沿上链最多 $2k$ 次变号，VC 维有常数界。故每个标记有统一指数矩的价格，能支付所有观测差为空的端点对中 $|c_{ab}|$ 的常数倍。按第 1 项和每段总权，端点部分有 (1) 型上界。

关键是下列事实。取若干段，各取一个被选中的 $q$，并假定各段的端点互异。可先排除 $q$ 也是另一段端点的情形，下一节给出选法。对于全部顶点互异的这些三角形，集合 $K(a,q,b)$ **两两不交**。

事实上真顶点在严格凸位置，若端点交错，两条端点弦有横穿，两只三角形开部也会相遇。因而投影到上链次序上的段或者不交，或者嵌套。属于 $K(a,q,b)$ 的标签的两个变号都在开弧 $(a,b)$，各在 $q$ 的一侧。因此分离的段不能共有这类标签。若 $a<a'<b'<b$，由不交，外三角形的 $q$ 不能在 $(a',b')$，否则 $aq$ 与 $a'b'$ 横穿。内段的两次变号便不可能夹住外段的 $q$。得证。

<a id="tail"></a>

## 3　只数端点配对，不数所有折点

先在观察前为每个可能的端点对及副本各独立抽一个 $q$，分布如上，剩余概率抽一个空符。固定这些抽取。对于整数 $t\ge1$，考虑其中能同时入选、$|K|\ge t$ 的最多三角形数 $M_t$。空符不用。对任一满足三项的选择，其非空抽取的有效个数不超过 $M_t$。给定观察先选使原来加权尾和最大的一族，再对抽取取平均，可知
$$
   \mathbb E_{\rm 观察}\sup\sum_{a,b}
      \sum_{q\ {\rm 所选},\ |K|\ge t}\pi_{ab}(q)
                       \le \mathbb E M_t .                        \tag{2}
$$

这里无需另加 $q$ 的重数假设。若两只不同段的三角形用同一个内部点 $q$，从 $q$ 看向其他顶点的射线在小于 $\pi$ 的内角中按边界次序排列。看向所有左端的射线与看向所有右端的射线分成前后两批。两只三角形的开角都包含两批射线之间的方向，故在 $q$ 旁开部相交。于是对 $M_t$ 的任何一族，每个顶点作为内部点至多一次，作为端点至多 $d$ 次。贪心每次取一只、移去共顶点者，得到至少 $M_t/(6d)$ 只顶点全异的三角形。

若能取得 $k$ 只这样的三角形，从标记顶点中选出 $2k$ 个配成无交叉的 $k$ 对。给定这些端点，配对数至多 $4^k$。确实顺次记开、闭括号，在无交叉配对中每个右端必须闭合最后一个未闭合的左端。每对的副本数至多 $d$，内部点已由抽取固定。第 2 节给出至少 $kt$ 个**不同**未观察标签。因此
$$
  \Pr(M_t\ge6dk)
      \le {n\choose 2k}(4d)^k(1-\theta)^{kt}
      \le \left[C_d\left(\frac nk\right)^2 e^{-\theta t}\right]^k . \tag{3}
$$
置 $A=C_d' n e^{-\theta t/2}$。整数 $k\ge 2A$ 时用 $(A/k)^{2k}$ 求和。若 $A<1/2$，从 $k=1$ 起的和已经是 $O(A^2)$。连同较小 $k$，得 $\mathbb E M_t=O_d(n e^{-\theta t/2})$。为此在 $M_t>0$ 时即有至少一只可用，严格地可对最大顶点全异子族大小求尾和再乘 $6d$。

由 (2) 求和得到 $K$ 的小指数矩估计。再用
$$
            e^{c(u+v)}\le (e^{2cu}+e^{2cv})/2
$$
合并端点部分。$\square$

<a id="range"></a>

## 4　为什么要保留三角形不交

仅要求端点不穿插时，外段的 $q$ 仍可落在内段中。此时同一条弦可能被记入很多个 $K$，(3) 的指数就不再由不同的未观察标签给出。在 722 的固定平面格中，三个恢复点的凸包位于原列的竖直截面内。不同原列的这些开三角形天然不交。这使 (1) 可用于依两端而变的抽取规则，例如只取相对于端点弦高差最大的内顶点。

<a id="english"></a>

## English proof

On a convex polygon's upper chain use genuine vertices with strict turns. Mark $n$ of them. Each label gives at most one complete chord avoiding the vertices used. Observe labels independently at rate $\theta>0$. Write $c_{pq}$ for the separating labels. For every marked pair $a<b$, fix arbitrary weights $\pi_{ab}(q)\ge0$ on the intermediate vertices of sum at most one, before observation.

After observation select intervals and any subsets of their intermediate vertices. Allow up to $d$ indexed copies per marked pair, fixed in advance. They count as distinct intervals and may carry different weight tables. Each mark is used as an end at most $d$ times. Each selected triple $a<q<b$ is on one side of every observed chord. Open triangles from distinct intervals must be disjoint. Triangles from one interval may overlap.

**Theorem.** For constants depending only on $\theta,d$,
$$
       \mathbb E\sup\sum_{a,b}\sum_{q\ {\rm selected}}
                      \pi_{ab}(q)e^{c|c_{aq}|}\le Cn .
$$
Sum separately for different polygons, even with shared observations. There is no arbitrary auxiliary price on the intermediate vertex in this assertion.

Let $K(a,q,b)$ separate $q$ from both ends. Then $c_{aq}\subseteq c_{ab}\cup K(a,q,b)$. The sign table of the vertices has bounded VC dimension since $k$ chords give at most $2k$ sign changes. Use 607 on observed-equal endpoints, with bounded degree and unit mass per interval. This pays for the exponential of $|c_{ab}|$.

For vertex-disjoint selected triangles the sets $K$ are pairwise disjoint. The end intervals cannot interlace because transverse crossings of their chords imply overlapping triangular interiors. Both sign changes of a label in $K$ are strictly between the ends, one on either side of $q$. This excludes sharing between separated intervals. In a nested pair the outer $q$ cannot lie between the inner ends, since the side from the outer left end to $q$ would cross the inner end chord. The two sign changes inside the inner interval cannot straddle the outer $q$.

Independently draw one vertex per potential pair and copy using its fixed weights, with the remaining probability assigned to a null symbol. For integer $t\ge1$ let $M_t$ be the maximum number of simultaneously admissible drawn triangles with $|K|\ge t$. Given observations first choose a family maximizing the weighted tail. Its expected number of selected draws with $|K|\ge t$ is precisely that tail, and hence the expected supremum of the weighted tail is at most $\mathbb E M_t$.

Two triangles of distinct intervals cannot share the same intermediate vertex. At that vertex the directions to all earlier ends and the directions to all later ends form two separate ordered groups inside the angle of the polygon. Both open triangular angles contain the directions between the groups. The triangles would overlap. Thus each vertex occurs at most $d+1$ times among the chosen draws. Greedy deletion leaves at least $M_t/(6d)$ triangles with disjoint vertex sets.

Fix the draws. The probability of finding $k$ admissible vertex-disjoint triangles with $|K|\ge t$ is at most
$$
     {n\choose 2k}(4d)^k(1-\theta)^{kt}
          \le [C_d(n/k)^2e^{-\theta t}]^k.
$$
Indeed a noncrossing matching of the chosen ends is specified by the open and close bits of the endpoints, closing the last unmatched opening each time. Choose a copy per pair. The draws fix the intermediate vertices and at least $kt$ distinct labels have to remain unobserved. With $A=C'_d n e^{-\theta t/2}$, sum the tail $(A/k)^{2k}$ from $k\ge 2A$ and use one below that threshold. If $A<1/2$ the entire series is $O(A^2)$. The maximum disjoint subfamily thus has expectation $O_d(A)$, as does $M_t$. Sum this tail for a small exponential moment, then use $2e^{c(u+v)}\le e^{2cu}+e^{2cv}$ for the endpoint and interior parts. $\square$
