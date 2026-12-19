# 870　从第一行读回整组开缝，缺少邻列时只付外露的长度

2026-12-19 · [English proof](#english) · [墙上延续](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [横向查找](800_reading_a_distant_red_wall_by_walking_one_true_fold.md#read) · [端点读法](861_reading_a_distant_column_end_by_the_next_stop_in_a_neighbor.md#main) · [变长费用](862_retention_with_variable_horizontal_and_vertical_search_lengths.md#main) · [原见证](863_external_witnesses_across_one_full_group_in_the_old_surface.md#main) · [按组走](869_walking_whole_groups_from_unaligned_ends_of_original_blue_contacts.md#extend)

<a id="main"></a>

## 1　只在来源墙看最后一步

取 869 的同时开缝和固定 $S$。未对齐端 $e$ 在一只原组的外墙上。沿该墙从 $e$ 向上、向下，分别数开头连续没有原长列红配对的行数，遇本组端点即止，取两数之和 $r_e$。因至少有一行往对岸继续，至多一个方向有正数。对所有未对齐端有
$$
                               \sum_e r_e\le 2P,                  \tag{1}
$$
因为每个连续外露段只从两个端点计入，$P$ 是原周长。

对选中位置 $(G,t)$，记 $W_{G,t}$ 为从指定来源沿该接触走到 $G$ 为止的原宽之和，包含 $G$。对每段 $D$ 置
$$
       a_D=1+d_G+\sum_{t\text{ 为 }D\text{ 的新端}}
                               (W_{G,t}+r_{e(G,t)}).
$$
原端不计。令 $0<\eta\le1$，沿用 $N=r^2+m(r/n)^3$，记
$$
                  M=N+\mathbb E\sum_{(G,t)}(1+W_{G,t})^\eta .
$$
于是 $\mathbb E\sum_D a_D^\eta=O_S(M)$。每组首段的宽度按原宽支付，之后每段的宽度由上一选线支付。每个来源至多给 $S$ 个位置，每个位置至多给两段，故 (1) 足够。

<a id="read"></a>

## 2　没有昂贵的竖向查找

**引理 1。** 给出 $D$ 中的一道真横线 $v$，允许在段端。从 $v$ 指定朝 $D$ 的另一端 $t$ 的第一行，$v\ne t$。在 861 的小表中，给定一只起点到目标组一侧需过 $b$ 条原列，则在 $2+b+a_D\le L$ 时用每起点 $L^{O(1)}$ 份候选，即可列出 $t$ 及所需的组墙。成功只需保留常数份原格、原列和相应入射。

**证明。** 原端直接读原列。设 $t$ 为选线。从 $G$ 朝来源沿原配对继续，由 869 推论 2，$[v,t]$ 内的全部行一起到达来源墙。下文的区间按行进方向取。在这道墙上有两种可能。

* 朝 $t$ 的第一行有原长列邻居。则整段直到 $t$ 在该邻列内，且该列必在 $t$ 停止。
* 第一行没有这样的邻居。则整段均无这种配对，故 $|t-v|\le r_e$。

确实，若从第一行到最后一行出现配对状态变化，或相继配对不能进入同一只邻列，过渡处的蓝线在来源墙停止且至少一行能越过。以此未对齐端往回走，至多 $\lambda(G,t)\le S$ 组就到 $G$，会在 $D$ 里面切开。此处要把来源墙本身计入，距离可以**等于** $\lambda(G,t)$。第一种情形若列过 $t$ 还继续则与原接触在此停止矛盾。

从 $v$ 沿第一行的一侧走到来源墙及可能用到的对岸格，从起点合计至多 $b+d_G+W_{G,t}+1$ 列。不知方向时两向均列出。所走边在同一普通真交段上，见 630 第 4 节。按 799、800 列举这段内侧的小表格和局部侧。若第一种情形，给定邻格及第一行，试至多九只相邻小表列的并，读到原端。若第二种，直接在 $G$ 的最边原列上走 $r_e$ 步以内。用所读真折线的支撑和已列出的组墙取交，试局部方向。无需保住整条路，也不需要从小表判断是哪一种情形。$\square$

<a id="price"></a>

## 3　角和原见证的两种使用

**推论 2。** 862 的全部结论以这里的 $M,a_D$ 成立。对切后段上的矩形，863 的图权、单端原边费和三图分摊也成立。对原组中由连续多段组成的区间，若 869 推论 2 的距离条件成立，则同样有图权界。隐常数可依赖 $S,\eta$。

**证明。** 一份实际角从其来源沿所用真折线走至多 $W_{G,t}$ 条原列即可列出。先列出一角，再用引理 1 就能在一侧列出两角，横向到目标段则从第一行用引理 1。角的入射、实际墙和位置固定后重数有界。小表内每档候选数仍只是搜索范围的多项式。故 862 式 (1)、(2) 及对端短秩的证明适用，包括同墙区间只按开部覆盖重数计的情形。

用端角作几何见证时，按 869 引理 3 延长；在一组内的连续多段区间用该篇推论 2。对每条新增带，从迫使补带的最远原记录出发，按 800 收 $Z_{e}+C\log(2+W_{G,t})$。863 的红拆及 832 的三图证明都只需各侧一条这样的带，宽度用所加原列数。把每角可能使用的固定原记录取并，包括共墙的就近选择。各记录至多用 $O(1+S)$ 次。将 $\log(2+a_D)$ 也计入角价，减小指数即得总指数和 $O_{S,\eta}(M)$。对同一固定起点的穿出仍在原墙上判别，名单不随补带的宽度改变。$\square$

读回用的是没有任何内部分界的单段。多段区间只在两端已经由角指定时使用，不能在它里面无条件用引理 1。

<a id="english"></a>

## English proof

For each unaligned end $e$ count the initial rows without an original long neighbor in each direction along the source wall, within its group. Their sum $r_e$ is positive in at most one direction. Each exposed run is counted from at most two ends, so $\sum_e r_e\le2P$. For a selected level in $G$, let $W_{G,t}$ be the total original width from its fixed source through $G$. Use the displayed $a_D$ and $M$ above. Then $\mathbb E\sum_D a_D^\eta=O_S(M)$: pay the first piece from the original width, each further one from the preceding selection and each exposed run from the perimeter. Each source serves at most $S$ selections.

Given a level $v$ in a piece, including an endpoint, and a first row toward its other end $t$, an original end is read directly. Otherwise the rows between $v,t$ reach the source wall together by 869. There they are either all paired into a single original column ending at $t$, or all unpaired. Indeed at the first change of pairing status or break between neighboring columns, an interior blue level would stop there with one continuing row. Walking back from that unaligned end reaches $G$ in $\lambda(G,t)\le S$ groups, so the piece would have been split. Equality of distances matters here. Continuation of the opposing column past $t$ would contradict the stop. In the unpaired case the vertical distance is at most $r_e$.

If the initial horizontal search to the target group takes $b$ columns, reaching the needed wall or its neighbor along $v$ costs at most $b+d_G+W_{G,t}+1$ columns. Use 799 and 800 in the ordinary true intersection interval along the first row. In the paired case read the opposing column from the union of at most nine consecutive small-table columns containing that first unit. In the unpaired case try the short vertical ranks in the target group. Intersect the recovered support with the requested group wall, trying local incidences. There are polynomially many candidates in $2+b+a_D$ and only constantly many actual cells and columns to retain.

A single corner is read from its source within $W_{G,t}$ original columns. The preceding argument then reads the opposite corner or a target end reached horizontally. This supplies the polynomial candidate counts, bounded incidence multiplicity and moment budget of 862, including the bounded-overlap wall estimate. For geometric prices use 869 to pad the rectangle. For a union of consecutive pieces in one group use its distance condition. Each added band costs $Z_e+C\log(2+W_{G,t})$ in original edges by 800 from the farthest necessary source. Apply the red split and three-graph arguments of 832 and 863. Take the fixed union of possible source lists including the local alternative. Each source occurs $O(1+S)$ times. Including $\log(2+a_D)$ in the price and reducing the exponent gives total expected exponential sum $O_{S,\eta}(M)$. The fixed-start exit test stays on the original wall. Only the geometric price with specified corners is used on unions of pieces, since the reading argument requires an unsplit interior.
