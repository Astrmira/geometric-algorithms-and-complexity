# 907　固定每道墙的负担后，沿同一路能连续配对多少次

2026-12-19 · [English proof](#english) · [连续两路](893_serial_pairs_of_routes_control_the_cost_of_a_planar_feedback_set.md#main) · [实价恰为路径权](896_a_cutting_bound_from_serial_routes_in_the_column_graph.md#main) · [装填](904_a_six_factor_packing_bound_for_deleting_arcs_to_unique_directed_paths.md#main) · [切割预算](905_fractional_lens_packing_at_the_actual_column_prices.md#main)

<a id="main"></a>

## 1　保留每道边的流量

给单调平面有向图和非负边权 $l_e$。定义
$$
    b(v)=\sum_{e\ {\rm 出}\ v}l_e-\sum_{e\ {\rm 入}\ v}l_e,\qquad
        b_+=\max(b,0),\quad b_-=\max(-b,0),\quad W_0=\sum_v b_+(v).
$$
图无有向圈。$l$ 可以写成若干非负权的有向路之和，每条从 $b>0$ 处出发，到 $b<0$ 处结束。直接加总源和总汇，分别用 $b_+,b_-$ 补齐，然后沿正流路一次减掉路上的最小值。路的总权是 $W_0$，不超过任何一份恰好实现 $l$ 的路径表的总权。在 896 中把所有真实路径统一朝右，就有 $W_0\le W$。

允许重新配接到达每点的流，但每道边的总量必须恰为 $l_e$。在所得路径上标若干两两边不交的连续子路。每次所标子路须是一只指定透镜的一整条边界路，且对每只指定透镜，上、下两条路所获总权相同。按所在路的权累加标记数。原路径可以任意分权。

**定理 1。** 最大加权标记数恰为 904 的 $2P$。若只许标层流族，恰为 $2P_{\rm lam}$。两式都可要求重配后的路从正余额到负余额，原来每个顶点的净额保持。

**证明。** 由表取每只透镜单侧的总权为 $y_A$，两侧权相同，每份路流过同一边只记一次，故是可行装填。反向，给定装填，从每只透镜的两路各扣 $y_A$，并从其起点到终点加一条权 $2y_A$ 的临时弧，身份逐盘保留。扣除后各原边非负，每点净额不变，添弧也不造有向圈。将新流按上段分解。将每条有临时弧的路等分为两份。第一份将全部临时弧展开为各自的上路，第二份全用下路，其他边保留。所得是有向路，因为始终严格向右。标记展开的路段，边权恰好还原，所得标记总权为 $2\sum_A y_A$。$\square$

这里的重配路不必是一条物理直线。真实交线和真实行只用来确定最初每道墙的实价及 $W$。

<a id="transport"></a>

## 2　只保留起讫净额的上界

对可达的 $x\preceq y$ 记 $d(x,y)$ 为 893 的最长连续两路数，加上从 $x$ 到第一段起点、从最后一段终点到 $y$ 的可达要求。空表给零。令 $\Gamma$ 遍历行和 $b_+(x)$、列和 $b_-(y)$、仅在 $x\preceq y$ 时可以为正的非负表，则
$$
 \begin{split}
       2P&\le T:=\max_{\Gamma}\sum_{x\preceq y}d(x,y)\Gamma_{xy}\\
          &=\min_h\ \sum_{e=(u,v)} l_e(h(v)-h(u)),             \tag{1}
 \end{split}
$$
其中 $h$ 沿原边不降，且只要 $u\Rightarrow v$ 就有 $h(v)-h(u)\ge1$。可取整数 $h$。

**证明。** 定理 1 中每条重配路的标记数不超过它的 $d(x,y)$。按两端汇集就给第一行。

在原图中给每个 $u\Rightarrow v$ 加一条 $u\to v$ 的弧。原弧收益零，新增弧收益一。只保持顶点净额 $b$，不再限制边流。任一条路的收益不超过 $d(x,y)$，而达到 $d(x,y)$ 的路可由定义逐段拼成。故最大收益流的值就是 $T$。最优流存在，因为扩展图也是有限无环图，每条流量至多 $W_0$。

对任意可行 $h$，将各道弧的收益以端点差上界，逐边相加，由净额相同得到
$$
         T\le-\sum_v b(v)h(v)=\sum_{e=(u,v)}l_e(h(v)-h(u)).
$$
对最优流，在全部弧之外，为每条正流弧加一条收益相反的反向弧。这张图不含正收益圈，否则沿圈送足够小的流即可提高收益。另从新点用零收益弧到达每点，取到各点的最大路收益为 $h$。没有正收益圈保证它有限且为整数。每条正流弧上，正向和反向不等式迫使端点差等于收益。故上式取等，得到 (1)。$\square$

<a id="apply"></a>

## 3　三维中的一个用法与一个限制

同 905，若图已有单调合用画法，则
$$
                B_*\le18T+5W .
$$
只要按端点净额输送时，所有可达配对的加权连续两路数总和有 $O(N)$ 的期望，计费就闭合。这里允许大 $d(x,y)$ 出现在很少量的净额上。也可以对 905 式 (2) 中的余图使用新净额。

(1) 左边的不等式可以很松。串接 $k$ 只由两条平行边形成的透镜，每只两边分别给 $1$ 和 $k^{-2}$ 的流。仅链首、链尾有净额，$T=k(1+k^{-2})$，却有 $P=1/k$。因为每对平行边中都有一条很便宜，原墙容量在此不可忽略。

<a id="english"></a>

## English proof

On a strictly rightward plane graph give each edge nonnegative load $l_e$. Let $b(v)$ be outgoing minus incoming load, with positive and negative parts $b_+,b_-$, and put $W_0=\sum b_+$. Add a source and sink with the prescribed imbalances, then subtract the minimum flow along successive positive paths. This decomposes the loads into paths from positive to negative balances of total weight $W_0$, no more than the weight of any exact path table. Thus $W_0\le W$ in 896.

Allow arbitrary rerouting at vertices preserving all edge loads. Mark edge-disjoint intervals on each resulting path. Each mark must be one whole boundary path of a specified lens, and the weights marked on the two sides of each lens must agree. We may split weights. The largest total weight of marks counted with multiplicity is precisely $2P$ of 904, or $2P_{\rm lam}$ for a laminar family. Indeed either side's marked weight gives a feasible packing. Conversely, from a packing remove $y_A$ from both paths of each lens $A$ and add one temporary arc of weight $2y_A$ from its start to its end. This preserves balances, nonnegativity and acyclicity. Decompose into paths from positive to negative balances. Use two equal copies of each path with temporary arcs. Expand all such arcs along upper routes in one copy and along lower routes in the other, marking the expansions. The result restores every edge load exactly. Rerouted paths need not represent physical lines.

For $x\preceq y$ let $d(x,y)$ count the maximum number of serial double steps between $x$ and $y$ as in 893. Let $\Gamma$ range over nonnegative transportation tables on reachable pairs with row sums $b_+$ and column sums $b_-$. Then
$$
     2P\le T=\max_\Gamma\sum_{x\preceq y}d(x,y)\Gamma_{xy}
              =\min_h\sum_{e=(u,v)}l_e(h(v)-h(u)),
$$
where $h$ is nondecreasing on arcs and increases by at least one whenever $u\Rightarrow v$. It may be integral. The first bound follows by counting the marks on each rerouted path.

For the equality add a reward-one arc for each double step and give the original arcs reward zero. Drop capacities while keeping the same net balances. The maximum reward is $T$ by path decomposition and concatenation. It is attained since the augmented graph is acyclic and every arc carries at most $W_0$. Any feasible potential bounds this reward by $-\sum b(v)h(v)$, the displayed objective. For an optimal flow add a reverse arc with opposite reward for every positive flow arc. A positive reward cycle would permit a small improving augmentation. Hence maximum walk rewards from a new source joined by zero reward arcs to every vertex are finite and integral. They give feasible potentials with equality on every positive flow arc, proving the formula.

In 905 this gives $B_*\le18T+5W$, also applicable with updated balances after preliminary cuts. The relaxation can be loose. On $k$ successive pairs of parallel arcs carrying $1$ and $k^{-2}$ respectively, only the first and last vertices have nonzero balances. Then $T=k(1+k^{-2})$ while $P=1/k$. Capacities retain information lost by the balances. $\square$
