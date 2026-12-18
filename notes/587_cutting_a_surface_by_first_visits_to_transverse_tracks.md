# 587　沿横截弧第一次遇到的轨道切开曲面

2026-12-18 · [English proof](#english) · [相对链的限制](583_alternating_two_thinnings_and_paying_for_short_relative_curves.md#cut) · [权重来源](585_one_bridge_graph_with_a_summable_tail_for_the_full_cycle_rank.md#main)

<a id="main"></a>

## 1　把一套切口换成两种切口

$S$ 是紧多边形曲面，每个分支都有边界。系数域为 $\mathbb F_2$。设 $\beta=\beta_1(S)$。有 $\beta$ 条互不相交的简单弧 $\gamma_i$，开部在内部，端点在边界，切开后各分支都是盘。另有 $a$ 条轨道，每条是一条简单弧，开部在内部，各轨道只许在端点相接，端点也可在内部。两族只在双方开部横交，每一对至多交一次。写 $q_i$ 为 $\gamma_i$ 所交的轨道数，按 $q_i$ 不减给 $\gamma_i$ 编号。

**定理 1。** 可在原弧上取闭子段 $H$，在轨道上取闭子段 $R$，下列性质同时成立。

1. $H$ 由至多 $\beta$ 段组成，它与全部轨道的相遇点至多 $a+2\beta$ 个。先沿 $H$ 切开，允许有两个端点均在内部的裂缝，称所得曲面为 $S_H$。
2. $R$ 在 $S_H$ 上是至多 $2\beta$ 条开部互不相交的正常弧。这里正常弧只指开部在内部、两端在边界的简单弧。每条的两端都在 $H$ 上，开部不遇 $H$ 和轨道端点。再沿 $R$ 切开就全是盘。
3. 剩下的原弧 $\gamma_i\setminus H$ 的非空开段，取闭包后亦在 $S_H$ 上给出一族正常弧 $\mathcal D$，其类张成 $H_1(S_H,\partial S_H)$。对任一非负不减函数 $f$，
$$
       \sum_{\delta\in\mathcal D} f(|\delta^\circ\cap R|)
                          \le 2\sum_i f(q_i).                     \tag{1}
$$

关键是 $H$ 按**实际横穿次数**计，$R$ 可经过别的任意多条分界，只须由 $\mathcal D$ 给出一个代价低的相对生成系。结论没有要求两套正常弧彼此不交。

<a id="rank"></a>

## 2　切开一条正常弧时的秩

切开后把原相对一链中变成边界的小边略掉，即得相对同调上的限制映射。它是满射。共同细分后，新相对链投回时若在弧内有奇端点，逐个沿此弧接回原边界。这些补边限制后全消失。限制与取面边界相容，见 583 第 2 节。

核恰为所切弧的类所张成的空间。若像为零，减去切开曲面中的填充面链投回的边界，剩余相对闭链只支承在这一条弧上，故只能取整弧或零。因而只要弧的类非零，切开就使秩下降一。每片有边界，$\dim H_1(S,\partial S)=\beta_1(S)$，可由欧拉公式和每个连通片的相对二维基本类得到。全切 $\gamma_i$ 后是盘，故原来的 $\beta$ 条弧给出一组基。同理，任何互不相交的正常弧族若切后全是盘，其类必张成。

<a id="route"></a>

## 3　依次接到已经切开的边界

按编号处理原弧。维护已经选取的切口图，它由挨次切开正常弧所得。称一条轨道已用，若它已经碰到选进 $H$ 的部分。轨道上的旧切口总是若干闭段，每段两端在已有的 $H$ 上。初始均空。

处理 $\gamma_i$ 时先固定此刻的已用轨道。在弧上以两个端点和碰到这些轨道的各点作分点。给每个内部分点选一条接线。若它已在旧切口上，接线为空。否则在该轨道上走到一个最近的旧 $H$ 接点，中途不碰旧切口。确实，旧轨道切口的两端均在旧 $H$ 上。两侧的相邻小段共同使用这一条接线。各非空接线的轨道互异，彼此不交，亦不再碰这条原弧。原弧两端不需接线。

给每个相邻分点间的小段补上两端接线，就在当前切开的曲面上得到一条正常弧。若分点原来就在切口上，取该段所在扇区的边界点。候选弧在相对链中相加恰为 $\gamma_i$ 的限制，因为每条新接线重复两次。

沿 $\gamma_i$ 依次考察这些候选。类为零时跳过。非零时切开，将原弧部分记入 $H$，新用的接线记入 $R$。前一候选若已取走公共接线，下一候选就从新边界出发，用删去公共接线的弧。这正是原候选的限制。除这条接线或一个端点外，它没有任何部分可能被同轮较早的候选碰到。故始终只须考察**一条**正常弧。到这一轮结束时，每个候选的限制都为零，本轮原弧也就被消去。所有新增轨道切口两端分别在旧、新 $H$ 上。并入相邻的 $H$ 段，把轨道切口在全体 $H$ 接点处分开即可。

<a id="cost"></a>

## 4　逐个前缀的费用

令 $n_i$ 为处理 $\gamma_i$ 时取走的候选数。每次秩降一，由第 2、3 节，
$$
          \sum_i n_i=\beta,\qquad \sum_{i\le j}n_i\ge j .
$$
后一式因前 $j$ 个原基向量均已在限制的核里。最终各片相对秩零，故都是盘。每个选中小段的开部只遇轮首未用的轨道。同一轮没有一条轨道能被横穿两次，以后各轮又不会再让该轨道在所选小段的开部被横穿。所以所有开部共至多 $a$ 次，端点另付 $2\beta$。每条新增接线在加入时有两个 $H$ 端点。较晚的原弧若在它开部添加 $H$ 端点，分开接线可能多出一段。更直接地，按每次加入的候选计，两个端点各自或新增一条接线，或把已有接线分开一次，两者不会同时发生。所以最后至多 $2\beta$ 段。沿 $H,R$ 的全部边按扇区切开，结果与次序无关。

在 $S_H$ 上再切开 $\mathcal D$ 等于切开所有原弧，故它的类张成。来自 $\gamma_i$ 的剩余段至多 $1+n_i$ 段，每段至多横穿 $q_i$ 条轨道。由前缀不等式和分部求和，
$$
                    \sum_i n_i f(q_i)\le\sum_i f(q_i).
$$
这就证明了 (1)。$\square$

特别地，取 $f(q)=\log_2(2+q)$，在把原弧改成可按首次遇见次数计费的裂缝以后，剩余生成系的对数费用仍在原费用的两倍以内。

[有限核验](../experiments/verify_track_cuts_and_relative_generators.py)枚举 511 种非空三乘三格形，另取有孔和投影可重叠的格面。在 296 份曲面与轨道表上用两张相对链矩阵重算秩，核对 2,010 条候选弧和 1,460 次前缀秩，含 30 次从旧接线中部接入和 14 条内端裂缝。另对剩余弧逐一核验张成性和各阈值的尾界。它不检验实际三维屋面的全部归约。

<a id="english"></a>

## English proof

Let $S$ be a compact polygonal surface with boundary on each component. Take $\beta=\beta_1(S)$ disjoint properly embedded arcs $\gamma_i$ cutting $S$ into disks. Take $a$ simple tracks, each an arc with interior in the interior of $S$, meeting other tracks only at shared endpoints. Track endpoints can be interior points. The two families meet transversely in their relative interiors, at most once per pair. Write $q_i$ for the number of tracks meeting $\gamma_i$ and order the arcs by nondecreasing $q_i$.

**Theorem.** We can take at most $\beta$ closed subarcs $H$ of the given arcs, with at most $a+2\beta$ contacts with tracks, and cut them open, including any interior slits. On the resulting surface $S_H$ we can take at most $2\beta$ properly embedded subarcs $R$ of tracks, with disjoint interiors and both ends on $H$, missing all track endpoints. Cutting $R$ gives disks. The remaining portions $\mathcal D$ of the original arcs, closed up on $S_H$, span $H_1(S_H,\partial S_H;\mathbb F_2)$ and satisfy
$$
              \sum_{\delta\in\mathcal D} f(|\delta^\circ\cap R|)
                           \le 2\sum_i f(q_i)
$$
for every nonnegative nondecreasing $f$.

Work over $\mathbb F_2$. Cutting a proper arc gives a surjection on relative first homology by discarding edges on the cut. In a common subdivision this respects face boundaries. When projecting a new relative cycle back, correct odd ends in the open cut by following the cut to the old boundary. The correction restricts to zero. The kernel is spanned by the cut arc. Indeed for a class restricting to zero subtract the projected boundary of a filling face chain. Only a relative cycle supported on the arc remains, either the whole arc or zero. Thus cutting a nonzero class drops the rank by one. Relative and absolute first ranks agree by Euler characteristic, since each component has boundary and has a single relative fundamental class. The original arcs form a basis since cutting all of them gives disks. The same reasoning gives spanning for any disjoint proper arcs cutting to disks.

Process $\gamma_i$ in order. At the beginning of a round a track is used if it has met the portions already selected into $H$. Old cuts on tracks are intervals with both ends on old $H$. Subdivide $\gamma_i$ at the used tracks. From each such contact already on a cut take an empty route. Otherwise run along the track to a nearest old $H$ contact. The route misses old cuts until its endpoint since old track intervals end on $H$. Use the same route for both adjacent subarcs. The routes are disjoint and miss the rest of $\gamma_i$ by the single crossing condition. No route is needed at the original endpoints.

Attach the two routes to each subarc. Each candidate is a proper arc in the current cut surface, using the appropriate boundary sector when a contact lies on an old cut. Their relative sum is the restriction of $\gamma_i$ since each added route appears twice. Process these candidates in order. Skip a zero class. For a nonzero class cut it open, adding its original part to $H$ and its new routes to $R$. If a preceding candidate has taken the common route, delete that route from the next candidate, starting it at the new boundary. This represents exactly its restriction. Apart from this route or an endpoint no earlier candidate in the round can meet it. At the end every candidate restricts to zero and so does $\gamma_i$. Each new track interval ends on old and new $H$. Coalesce consecutive selected original intervals and split the track intervals at all contacts with $H$.

Let $n_i$ count selected candidates in round $i$. Each costs one rank, and the first $j$ original basis elements restrict to zero after $j$ rounds. Thus $\sum n_i=\beta$ and $\sum_{i\le j} n_i\ge j$. Each final component is a disk by rank zero. Interiors of selected intervals meet only tracks unused at the start of that round, at most once in the round and never in a selected interior later. This gives $a$ interior and at most $2\beta$ endpoint contacts. At each endpoint a selection either adds a route, splits one old route, or does neither. The total number of resulting track intervals is at most $2\beta$. Opening all cut edges by sectors gives the same surface in either order.

Cutting $\mathcal D$ on $S_H$ amounts to opening all the original arcs, proving spanning. There are at most $1+n_i$ remaining portions of $\gamma_i$, each with at most $q_i$ interior crossings of $R$. The prefix inequalities imply $\sum_i n_i f(q_i)\le\sum_i f(q_i)$ by summation by parts. This proves the assertion, in particular for $f(q)=\log_2(2+q)$.
