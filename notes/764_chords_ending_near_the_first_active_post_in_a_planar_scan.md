# 764　单条扫描中，首个生效截点附近的弦有指数尾

2026-12-19 · [English proof](#english) · [余量](763_a_geometric_reserve_for_the_first_observed_stop.md#main) · [凸格](739_common_scans_with_finite_segments_and_persistent_endpoint_cuts.md#clip) · [按换面次序选择的反例](625_linear_depth_even_at_a_prescribed_rank_on_a_sampled_roof.md#main)

<a id="main"></a>

## 1　提前、落后或恰在换面处

在 739 的一张图中从固定上点向右读，起点横标记为 $0$。取 763 的独立状态。标签转为真面时加入实际线段和它的自由端竖切，原有竖切不撤，还可以带来其他预定竖切。假设起点向右的入射保持，且读到的格始终在真段及常驻边围成的开间隙内。终止横标为 $r$，上沿为 $U$。所有普通换面都在 $(0,r)$ 内。

固定任意多个有名字的截点。每个名字 $v$ 指定一个横标 $x_v>0$，可有一份至多 $a$ 个标号的来源表 $P_v$。它给出随状态变化的门槛 $h_v(T)$。当 $x_v\in(0,r)$ 时才列入。允许门槛为无穷，等价于暂不列入。按横标递增，同处按名字排。要求放回任意非空 $J$ 后，只要该横标仍在两次读取的开部，就有

1. 旧门槛有限时，新门槛至多为原门槛加 $b|J|$。
2. 若 $U(x_v)$ 未变且 $J\cap P_v=\varnothing$，门槛不会降低。

以 763 的余量取首个生效的截点，横标记 $x$。称普通换面横标 $s$ 在其 $k$ 步之内，若严格介于 $s,x$ 之间的普通换面至多 $k$ 个，$k\ge0$。在所有这样的 $s$ 中，取实际横穿开弦 $(0,U(0))(s,U(s))$ 的非真面最大总权 $W_k$。无生效点或无可取换面时计零。按 739 只计段的相对内部，采用该篇的一般位置和固定竖切约定。

**定理 1。** 不论截点数、空白区间长度、首点的换面次序和沿线换面总数如何，
$$
            \boxed{\displaystyle
      \mathbb E\exp\!\left(\frac{W_k}{2+2(4k+16+a)D\lambda^{-b}}\right)
                         \le2 .}                                  \tag{1}
$$
特别地，截点只须落在靠近目标的某一片上。它可以在目标前方，也可以在后方。

<a id="read"></a>

## 2　如何从新格读出一个放回者

取最重的一条弦，放回其名单的任意非空子集 $J$，假定原首点有 763 式 (2) 的余量。写 $r',U'$ 为新读数。由 739 第 2 节，新格缩小，旧上片若还出现，它的新区间包含在旧区间内。若 $s<r'$，则 $U'(s)<U(s)$。所以此处必在新增上片上。若 $r'\le s$，扫描提前终止。

列以下候选，凡遇上下封口就列最后下片，遇新增或旧有竖切就列终止竖切的来源标号。固定终止可不列。

* 最后 $k+3$ 张上片及上述终止来源。
* 若新表有生效点，取其中首个。列其来源表、在它处取等的至多两张上片以及之前、之后各紧邻的 $k+3$ 张上片。

无需判断哪一类候选有效。合计至多 $4k+16+a$ 个。

若 $r'\le s$，旧格尚有正厚度，终止只能由新竖切或有新支撑参与的上下封口引起，故第一组足够。若 $s<r'\le x$，从 $s$ 到停止处最多经过 $k+1$ 张原上片的开部。$s$ 处有新上片，故最后 $k+3$ 张里必有一张新片。同一片的区间连续，这里不限制新增上片的数目。

余下 $x<r'$。按条件 1，原首点仍生效。若新首点在原首点之前，且它的上高未变，条件 2 迫使其来源表含 $J$ 的成员。若上高改变，则取等的上片中有新增者。若新首点就是原首点，从 $x$ 沿新上沿走向 $s$。在首次遇到新增上片以前，至多经过 $k+2$ 张旧上片，故第二组足够。即使 $x$ 和 $s$ 重合，或首点恰是新换面，列两张取等片也已覆盖。代入 763 定理 1 即得 (1)。$\square$

<a id="rank"></a>

## 3　具体门槛

固定空间点在此图中的坐标 $(x_v,z_v)$。在该竖列上，数从 $z_v$ 到 $U(x_v)$ 的**闭**区间中的全部真段高度，按标号计，亦可计常驻高度。取此数为门槛。放回以后若仍读到该横标开部，新上高在旧开间隙内或等于旧上高。在新、旧上高之间没有其他旧真段。用闭区间计时，旧上高本来就已计入，所以门槛最多增加 $|J|$。在上高不变处计数不减。

还可要求 $P_v$ 中的若干标号已经成为真面，另一些已经入样，条件不满足时记无穷。并可加一个删除代价。在真面子集上固定任一**向下封闭**的允许族 $\mathcal H_v$，只检查 $P_v$ 以外的坐标。令
$$
              c_v(T)=\min\{|F|: (R(T)\setminus P_v)\setminus F
                                                \in\mathcal H_v\},
$$
其中 $R(T)$ 是真面集。若来源全部满足，则门槛取竖列计数加 $c_v(T)$。这个代价在放回时不减，且至多增加 $|J|$，合计可用 $b=2$。同理可在已入样标号集上再加一个这样的代价。截点若由新加入的来源才出现，第 2 节会检查其来源表。

<a id="english"></a>

## English proof

### The first active post can be on either side of the desired switch

Use one planar chart from Note 739. Start on the upper boundary at a fixed incidence of abscissa zero. The observed segments, fixed boundaries and vertical cuts give the chosen cell with upper boundary $U$ and forward endpoint $r$. Inserting labels adds their segments and cuts without removing cuts. Use the general position, free endpoint cuts and fixed stopping convention of that note. The states and weights are as in Note 763.

Each of finitely many names $v$ has a fixed abscissa $x_v>0$ and a fixed source list $P_v$ of size at most $a$. List the names with $0<x_v<r$ by abscissa, breaking ties by name. An infinite threshold means the record is omitted. Require the following properties whenever $x_v$ is interior to both scans before and after inserting $J$.

1. A finite threshold increases by at most $b|J|$.
2. If the upper height at $x_v$ is unchanged and $P_v$ misses $J$, the threshold cannot decrease.

Use the reserves of Note 763. Let $x$ be the abscissa of the first active post. Among the ordinary switches $s$ with at most $k$ switches strictly between $x$ and $s$, let $W_k$ be the largest total weight of unobserved segments properly crossing the open chord from $(0,U(0))$ to $(s,U(s))$. Count only actual relative interior crossings. Empty choices give zero.

**Theorem 1.** For every integer $k\ge0$,
$$
          \mathbb E\exp\!\left(\frac{W_k}{2+2(4k+16+a)D\lambda^{-b}}\right)
                         \le2 .
$$

**Proof.** Fix a maximizing switch, insert any nonempty subset $J$ of its crossing list and give the old first post the additional reserve in Note 763, formula (2). Write $r',U'$ for the new data. The new cell is contained in the old one, so any surviving old upper piece occupies a subinterval of its old interval. By Note 739, Section 2, if $s<r'$, then $U'(s)<U(s)$ and an inserted segment attains $U'(s)$.

Report the final $k+3$ upper pieces, the last lower support at a closure or the label causing the final vertical cut. At the new first active post, if any, report its sources, both incident upper pieces if at a switch, the unique piece otherwise, and the nearest $k+3$ pieces on each side. The total is at most $4k+16+a$.

If $r'\le s$, the old cell still had positive thickness there. The earlier termination requires an inserted cut or an inserted support at the closure. If $s<r'\le x$, at most $k+1$ old pieces occur with positive length after $s$, so the suffix contains an inserted piece.

If $x<r'$, the old first post is still active by property 1. A strictly earlier record that is now first either lies on an inserted piece or has unchanged height and an inserted source by property 2. If the first record is unchanged, walk toward $s$. At most $k+2$ old pieces occur before the first inserted one in this direction. These arguments include ties at a switch. Theorem 1 of Note 763 now applies. $\square$

### A vertical rank and a deletion cost

For a fixed point $(x_v,z_v)$ count observed segment heights on the **closed** interval from $z_v$ to $U(x_v)$, with multiplicities. Fixed heights of the arrangement may be counted too. The new upper height, when interior to the scan, is in the old gap or at the old upper height. No old height intervenes, and the old upper height was already counted. Thus the count rises by at most $|J|$ and cannot decrease at an unchanged height.

One may require some of the sources to be observed and others to be sampled, setting the threshold to infinity when the requirements fail. For any fixed downward closed family $\mathcal H_v$ on the nonsource labels add the cost
$$
          c_v(T)=\min\{|F|:(R(T)\setminus P_v)\setminus F
                                            \in\mathcal H_v\},
$$
where $R(T)$ is the observed set. This cost is nondecreasing and rises by at most $|J|$, giving $b=2$ for the combined test. One may similarly charge deletions from the sampled set. When a new source first makes a record eligible, the rule checks that source list.
