# 489　一份或两份秩序估计弦的高度

2026-12-18 · [English proof](#english) · [秩分解](488_chord_records_from_rank_intervals_for_a_common_convex_bend.md#rank) · [二次映射](490_quadratic_bends_with_no_grid_or_step_assumptions.md#main)

<a id="main"></a>

## 1　在有限标号上直接提出条件

给定 $n$ 个标号 $u$ 及平面像点 $Z_u$，允许重合。对任意指定的一族 $k$ 元标号集 $S$，查询为 $\operatorname{conv}\{Z_u:u\in S\}$。写 $R=n/k,\ L=\log(2R)$。给固定 $C\ge1$、$0<\theta,\delta\le1$。

可以随机选取对**全表**同时定义的两项实值函数 $A,B$ 和一个非零平面向量 $e$。假定对每个 $S$，或者有一条线段在其查询内含至少 $\theta k$ 个像点，或者可以为它预先固定一份 $T$ 和参数次序，使上述随机选择以至少 $\delta$ 的概率满足以下条件。

* 固定的 $T\subseteq S$ 有 $|T|\ge\theta k$，带实参数 $t_u$。同参项有相同的 $A,B,Z$。$A,B$ 沿参数各自严格单调，允许反向。将 $e$ 作为纵向，像点的横坐标也严格单调。
* 存在 $\alpha,\beta>0$，对 $T$ 内任两项有
  $$
    C^{-1}\alpha|\Delta t|\le|\Delta A|\le C\alpha|\Delta t|,
    \qquad C^{-1}\beta|\Delta t|\le|\Delta B|\le C\beta|\Delta t|.
  $$
* 若 $t_i<t_u<t_j$，连结 $Z_i,Z_j$ 的线段在 $Z_u$ 的横坐标处等于 $Z_u+E_{iuj}e$。这些 $E_{iuj}$ 同号，且
  $$
  C^{-1}\alpha\beta(t_u-t_i)(t_j-t_u)
     \le |E_{iuj}|\le C\alpha\beta(t_u-t_i)(t_j-t_u).              \tag{1}
  $$
  横坐标可用任何核为 $\mathbb Re$ 的非零线性函数。

**定理 1。** 令 $b=2$。若 $A=B$ 且可取 $\alpha=\beta$，可令 $b=1$。则横截数至多
$$
                       \boxed{O_{C,\theta,\delta}(R L^{b+2})}.    \tag{2}
$$
只需对有限族随机选择同时有意义。确定性选择对应 $\delta=1$。

<a id="records"></a>

## 2　候选点的选择

先对全部像点作门槛 $\theta k/4$ 的闭线段强网，费用 $O_\theta(RL)$。以下固定一份函数与方向。用 $A,B$ 各自的正负两序建 [488 §2–4](488_chord_records_from_rank_intervals_for_a_common_convex_bend.md#rank) 的秩树。给 $A,B$ 分别选正负号后，用 $A',B'$ 表示排序键。对每个标号 $u$，取各自路径上的任一对节点，令 $U$ 是第一节点的最小 $A'$，$V$ 是第二节点的最大 $B'$。记录
$$
         Z_u\ \pm\ 2C^3(A'(u)-U)(V-B'(u))e .                     \tag{3}
$$
若 $b=1$，只用同号同节点。再计入每个 $Z_u$ 本身，每次选择共 $O_{C,\theta}(n L^b)$ 份记录。

取常数整数 $K\ge 100 C^6$。秩树的末层深度选为 $\lceil\log_2(1000KR/\theta)\rceil$，若 $k<1000K/\theta$ 则直接取全表。这样每份分解的两片边界残余合计不到 $\theta k/(100K)$。

<a id="sandwich"></a>

## 3　让许多记录处在同一个四边形里

固定一次对 $S$ 成功的选择，取相应的 $T$。若同参项已有 $\theta k/4$ 份，查询已被击中。否则记全参数区间为 $[a,d]$，$D=d-a>0$。将其分成 $K$ 个等长小段，取含至少 $\theta k/K$ 个指定项的一段 $J$，并列按参数整批分配到一边。将 $A',B'$ 的符号均选到随参数递增。

在两份秩树中，分别对 $T$ 中落在 $J$ 的那些项的最小至最大键值作分解。删掉边界残余后，仍有至少 $\theta k/(2K)$ 份。两树在指定项上只产生 $O_{C,\theta}(L)$ 个共同段，故有一个共同段 $G$ 至少含 $c k/L$ 份，$c>0$ 只依赖固定参数。记其极端参数为 $a',d'$。

若 $G$ 的参数都相同，式 (3) 的两个因子未必为零。这时用 $Z_u$ 本身的记录，取单点即可。其余情形对 $u\in G$，式 (3) 中的非负系数 $s_u$ 满足
$$
      s_u\ge 2C\alpha\beta(t_u-a')(d'-t_u).
$$
这是因为节点含有 $G$ 的两端。另一方面，若 $J$ 内所取 $T$ 的最小、最大参数为 $l,r$，由于两节点都完全位于各自的键值范围内，
$$
      s_u\le 2C^5\alpha\beta(t_u-l)(r-t_u)
          \le (4C^5/K)\alpha\beta(t_u-a)(d-t_u).
$$
最后一步使用 $t_u-a,d-t_u$ 至少一个不小于 $D/2$，对应的小段距离至多 $D/K$，另一个距离不增。故按 (1)，选对符号后，所有记录均落在 $G$ 两端的弦与 $T$ 两端的弦之间，横坐标在前一弦的两端之间。端点处按零高度解释。该闭梯形是至多四个闭半平面之交，可退化，且由两条弦和凸性知它包含在查询中。

<a id="sampling"></a>

## 4　平均各次选择，不引入 $\log n$

有限查询族有一份有限长的选择序列，使每个需要第二种处理的 $S$ 在其中至少 $\delta/2$ 比例上成功。独立重复和大数定律即可，序列长度不计入最终代价。将坐标为 $Z_u$ 的原始记录也按次重复。**同一查询在不同次选择中可能用不同梯形**，不能将每次的重量直接加在一个梯形上。

固定一份查询。把 §3 的所有共同段都留下，合计至少 $\theta k/(2K)$ 项，共至多 $C_0L$ 段。按 $T$ 上的固定参数次序预先每
$$
                q=\max(1,\lfloor \theta k/(16K C_0L)\rfloor)
$$
项分一小组，末尾不足的组略过。每个成功的选择至少有 $c_1 k$ 项属于完全落在某个共同段内的小组。确实 $q=1$ 时不损失，$q>1$ 时每段损失少于 $2q$ 项。各段沿 $T$ 连续，这里用到 §2 的同序平局规则。

对每个完整小组用它自己的端点代替 $a',d'$，原下界仍然足够。只取该小组内的记录，它们全在**固定四点**的凸包里，即该小组两端和 $T$ 两端的像点。因为当前纵向下从小组端点弦到外弦的每段均在此凸包内。单一参数的小组使用原始记录。这个四点凸包只取决于小组和查询，允许纵向 $e$ 随选择改变。

若共重复 $N$ 次，对每个查询合计至少 $c_1\delta Nk/2$ 份记录落入相应的小组凸包中，按小组分别计。有 $O_{C,\theta}(L)$ 个固定小组，故其中一个凸包至少含 $c_2 Nk/L$ 份记录。记录总数为 $O_{C,\theta}(Nn L^b)$。对四点凸包作强网，门槛取 $c_2 Nk/L$，费用 $O_{C,\theta,\delta}(RL^{b+2})$，与 $N$ 无关。所有这些凸包都在对应查询内。$\square$

<a id="english"></a>

## English proof

Give $n$ labels image points $Z_u$ in the plane and consider the hulls of a prescribed family of $k$-subsets $S$. Put $R=n/k$, $L=\log(2R)$. Fix $C\ge1$ and $\theta,\delta>0$. A random choice gives two real-valued functions $A,B$ on all labels and a nonzero vector $e$. Each query either contains a segment with at least $\theta k$ images or admits a fixed subset $T\subseteq S$ of at least $\theta k$ labels with fixed real parameters $t_u$, for which the following hold with probability at least $\delta$.

Equal parameters give identical $A,B,Z$. In parameter order both functions and the image abscissa measured transverse to $e$ are strictly monotone, with either orientation. For some $\alpha,\beta>0$ the ratios of $|\Delta A|,|\Delta B|$ to $|\Delta t|$ on distinct parameters are within factors $C$ of $\alpha,\beta$ respectively. For any $t_i<t_u<t_j$, the chord between $Z_i,Z_j$ at the abscissa of $Z_u$ is $Z_u+E_{iuj}e$. These displacements have common sign and
$$
 C^{-1}\alpha\beta(t_u-t_i)(t_j-t_u)\le |E_{iuj}|
                 \le C\alpha\beta(t_u-t_i)(t_j-t_u).
$$
There is a transversal of size $O_{C,\theta,\delta}(RL^{b+2})$ with $b=2$, or $b=1$ when $A=B$ and $\alpha=\beta$.

First use a segment net at threshold $\theta k/4$. Choose a fixed integer $K\ge100 C^6$. Take all images for $k<1000K/\theta$. Otherwise use the rank trees in [488](488_chord_records_from_rank_intervals_for_a_common_convex_bend.md#english) for both signs of both functions, depth $\lceil\log_2(1000KR/\theta)\rceil$. For signed keys $A',B'$ and any two nodes on the respective paths of $u$, take the minimum $U$ in the first node and maximum $V$ in the second. Record
$$
              Z_u\pm 2C^3(A'(u)-U)(V-B'(u))e
$$
as well as $Z_u$ itself. When $b=1$ take the same signed coordinate and node twice. Each choice contributes $O_{C,\theta}(nL^b)$ records.

In a successful choice for the row let $[a,d]$ be the parameter span of $T$ and $D=d-a>0$, as repetitions of size $\theta k/4$ were covered. One of $K$ equal subintervals contains at least $\theta k/K$ labels, assigning ties consistently. Choose signs making both keys increasing. In each tree decompose the range of the selected keys between their extremes. The two partial leaves in each tree lose fewer than $\theta k/(100K)$ labels. At least $\theta k/(2K)$ labels remain in at most $C_0 L$ common contiguous runs on $T$, using the consistent tie order of 488.

For any nonempty subrun let its extreme parameters be $a',d'$ and let $l,r$ be the original extremes selected in this subinterval of length $D/K$. For every label of the subrun the nonnegative record coefficient $s_u$ satisfies
$$
 2C\alpha\beta(t_u-a')(d'-t_u)\le s_u
 \le 2C^5\alpha\beta(t_u-l)(r-t_u)
 \le (4C^5/K)\alpha\beta(t_u-a)(d-t_u).
$$
The nodes contain the subrun and lie entirely in the selected key ranges. One outer distance is at least $D/2$ while its inner counterpart is at most $D/K$. Choosing the correct sign therefore puts the record between the subrun chord and the outer chord. Zero endpoint distances are interpreted literally. The record lies in the hull of the four extreme images. For a constant parameter subrun use the original records.

For averaging, fix finitely many choices succeeding on at least a $\delta/2$ fraction for each required query, possible by independent repetition since there are finitely many queries. Runs can change between choices. In the fixed order on each $T$ group consecutive labels into packets of $q=\max(1,\lfloor\theta k/(16K C_0L)\rfloor)$, omitting the last partial packet. There are $O_{C,\theta}(L)$ packets. In each success at least $c_1 k$ labels lie in full packets contained in a run, since at most $2q$ labels per run are lost and none when $q=1$. The four-point hull for each packet is fixed, even if $e$ changes. For $N$ choices, one such hull thus contains at least $c_2 Nk/L$ records among $O_{C,\theta}(NnL^b)$ records. A strong net for four-point hulls at this threshold costs $O_{C,\theta,\delta}(RL^{b+2})$, independent of $N$. $\square$
