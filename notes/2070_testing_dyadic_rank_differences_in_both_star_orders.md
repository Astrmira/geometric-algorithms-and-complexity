# 2070　只查排名差为二的幂的邻居对，两侧合计至多三分之一通过

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [关系图](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#main) · [双线性步](2069_additive_degree_cost_for_bilinear_steps_in_mixed_paths.md#paths) · [窗口判据](2063_short_rank_windows_and_polynomial_tests_at_local_precision.md#main) · [有限核验](../experiments/handbook_20261223/symbolic_chains_and_dyadic_ranks.py) · [English proof](#english)

<a id="main"></a>

## 1　每面旗只查对数个位置

假设平面弱网的上极限主幂为 $3/2$。用 [2068](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#main) 的固定早图，$I$ 是旗数，$N,J$ 是点、行数。取两种有序列表。

* 点上按邻行斜率排，在每个点的整个列表中检验排名之差为 $1,2,4,\ldots<w$ 的无序对。
* 行内按邻点横坐标排，以同样的排名差检验。

通过指该对可在给定限制下满足 [2068 式 (1)](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#main)，允许逐对任选整式，中心的两个真实坐标为 $U$，另两个变量为本对参数。固定 $0\le\rho<\theta<1$。在点上、行内分别以 $A_P,A_J$ 记通过对数。每对只计一次。以下两种情形均有
$$
              \boxed{\quad\max(2A_P+A_J,A_P+2A_J)
                            \le (1+o(1)) I\log_2 w.\quad}           \tag{1}
$$

1. **全尺度，双线性。** $w=m$，整式对两个邻居变量的次数分别至多一，总次数允许 $m^{o(1)}$，包括对中心的依赖。可以把所有二的幂排名差都计入。
2. **短尺度，任意固定次数。** $w\to\infty,\ w=m^{o(1)}$，$I=m^4w^{o(1)},\ N+J\le m^3w^{o(1)}$。整式总次数有任意固定上界。也可用次数上界 $d\ge2$ 满足 $\log(2d)\log w=o(\log m)$。

两个方向各有 $(1+o(1)) I\log_2 w$ 个受检对。因此每个方向分别至多 $1/2+o(1)$ 通过，两个方向合计至多 $1/3+o(1)$ 通过。比如在情形 1，即使每对自选分子分母各有 $m^\rho$ 位的有理数，参数差能逼近该有理数至 $e^{-m^\theta}$ 的对数仍有这些上界。见 [2069](2069_additive_degree_cost_for_bilinear_steps_in_mixed_paths.md#paths)。

第二种情形的尺度总能选到，只须令 $\log w$ 比 $\log(2+m^4/I+(N+J)/m^3+I/m^4)$ 大无界倍，同时保持为 $o(\log m)$，先固定次数。例如可取上述损失对数与 $\log m$ 的几何平均。

<a id="rank"></a>

## 2　整数位置与小直径分组

对任意 $s$ 个整数，差为二的幂的无序对至多
$$
                                  s\log_2 s.                       \tag{2}
$$
取 $0\log_2 0=0$。若 $s\ge2$ 且全同奇偶，先平移和反复除二，直至奇偶数目 $u,v$ 都非零。不同奇偶之间只可能相差一，至多 $2\min(u,v)$ 对。相同奇偶内除二后用归纳。由二元熵的凹性，
$$
 s\log_2 s-u\log_2 u-v\log_2 v
                  \ge 2\min(u,v),
$$
得 (2)。

另给至多 $Cw$ 个顶点、最大度至多 $D$ 的图，固定 $0<\epsilon<1$。可以分组，使各组内任意两点间都有图中长度 $O_\epsilon(\log w)$ 的路，组间边合计至多 $\epsilon D$ 乘顶点数。确实，在余图中从任一点逐层取球，首次遇到 $|B_{j+1}|\le(1+\epsilon)|B_j|$ 时取出 $B_j$。此前球大小逐次乘 $1+\epsilon$，所需层数有上述界。此时外界邻点至多 $\epsilon|B_j|$ 个，付给它们的边至多 $\epsilon D|B_j|$。重复即得。

<a id="density"></a>

## 3　逐旗比较两个组的大小

情形 1 每个中心只用一段。各度数为 $m^{1+o(1)}$，且由原间距至多 $C m$。每个长 $q$ 的列表有 $q\log_2 q+O(q)$ 对，故计入所有排名差时每侧有 $(1+o(1))I\log_2 m$ 对，略去超过 $m$ 的差只损失 $O(I)$ 对。

情形 2 在每中心每 $\lfloor w\rfloor$ 项一段，末段可短，总段数每侧至多 $I/\lfloor w\rfloor+N+J\le m^4 w^{-1+o(1)}$。每个完整段内有 $w\log_2 w+O(w)$ 个受检对。各末段合计至多 $w(N+J)=o(I)$ 项。每处分界若有排名差 $2^j$ 的跨界对，则这样的对至多 $2^j$ 个，故跨界对合计 $O(I)$。两侧总测试数如述。以下只计段内。

固定 $\epsilon>0$，先对 $[0,1]^2$ 取网格宽度小于 $\epsilon/20$ 的固定有限网格，含两条坐标轴。对其中满足 [2068 式 (2)](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#main) 的全部网格点应用该篇或 [2069](2069_additive_degree_cost_for_bilinear_steps_in_mixed_paths.md#paths)。取全部预删旗的并集，大小为 $o(I)$，失去的受检对至多 $o(I\log w)$。取各自允许的最小路径参数。在每一段内对余旗间的通过边用第 2 节分组，最大度 $D\le C'\log w$。所有丢掉的组间边合计 $O(\epsilon I\log w)$。每组在通过图中的直径为 $O_\epsilon(\log w)$。情形 1 满足 2069 的总次数和步数条件。情形 2 的路径费用为 $O_\epsilon(\log w\log(2d))=o(\log m)$。因此组中每个顶点的允许球都含全组。

对每面余旗 $f$，令
$$
             s_f=\log_w |\text{点上组}(f)|,\qquad
             t_f=\log_w |\text{行内组}(f)|.
$$
各量至多 $1+o(1)$。若 $\max(2s_f+t_f,s_f+2t_f)>1+\epsilon$，截至一后向下取网格点，仍满足 2068 式 (2)。由 [2068 式 (3)](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#main)，这样的旗合计 $o(I)$ 面。各球在取预删集的并后只会缩小。其余各旗逐项满足两个线性上界。

组内的排名仍用原来的整数，故由 (2)，除前述误差外，点上、行内通过对数分别至多
$$
                    (\log_2 w)\sum_f s_f,\qquad
                    (\log_2 w)\sum_f t_f .
$$
将逐旗界求和，再令 $\epsilon\downarrow0$ 得 (1)。$\square$

**与全体配对的区别。** 每个方向的样本只用约 $I\log_2 w$ 对，允许每个中心独立改式。全体近邻配对中的幂次损失不能直接给出这里的比例。这也没有证明只查排名相差一的单层时有同样的上界。

---

<a id="english"></a>

# At most one third of dyadic rank pairs pass across the two directions

## 1　Logarithmically many tests per flag

Assume the upper limiting planar exponent is $3/2$. Use the fixed early graph of [2068](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#english), with $I$ flags, $N$ points and $J$ lines. Use the two orders below.

* At each point order incident lines by slope. In each full list test unordered pairs whose ranks differ by $1,2,4,\ldots<w$.
* On each line order incident points by abscissa and use the same rank differences.

A pair passes if some integer polynomial meets Eq. (1) of [2068](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#english) under the restrictions below. Choose independently for each pair. The center coordinates are $U$ and the other two variables are the two neighboring parameters. Fix $0\le\rho<\theta<1$. Denote the numbers passing at points and on lines by $A_P,A_J$. Count a pair once. In each of the following regimes,
$$
              \boxed{\quad\max(2A_P+A_J,A_P+2A_J)
                            \le (1+o(1)) I\log_2 w.\quad}           \tag{1}
$$

1. **Full scale, bilinear.** Take $w=m$. The degree in each neighbor variable is at most one and total degree up to $m^{o(1)}$ is allowed, including dependence on the center. All power-of-two rank differences can be counted.
2. **Short scales, arbitrary fixed degrees.** Take $w\to\infty,\ w=m^{o(1)}$, $I=m^4w^{o(1)},\ N+J\le m^3w^{o(1)}$. Allow any fixed degree bound. One may also take a degree bound $d\ge2$ with $\log(2d)\log w=o(\log m)$.

Each side has $(1+o(1)) I\log_2 w$ tested pairs. Each side separately has passing fraction at most $1/2+o(1)$ and the two together have passing fraction at most $1/3+o(1)$. For example in regime 1 these bounds apply to differences of parameters within $e^{-m^\theta}$ of a rational with numerator and denominator of at most $m^\rho$ bits, chosen separately per pair. See [2069](2069_additive_degree_cost_for_bilinear_steps_in_mixed_paths.md#english).

For fixed degree the scale in the second regime always exists. It suffices to choose $\log w$ much larger than $\log(2+m^4/I+(N+J)/m^3+I/m^4)$ while still $o(\log m)$, for instance taking the geometric mean of this loss logarithm and $\log m$.

## 2　Integer positions and groups of small diameter

For any $s$ integers at most
$$
                              s\log_2 s                             \tag{2}
$$
unordered pairs have power-of-two differences. Use $0\log_2 0=0$. If $s\ge2$ and all have the same parity, translate and repeatedly divide by two until the parity counts $u,v$ are both nonzero. Different parities can differ only by one among the tested pairs, giving at most $2\min(u,v)$ pairs. Within each parity divide by two and use induction. Concavity of binary entropy gives
$$
 s\log_2 s-u\log_2 u-v\log_2 v\ge2\min(u,v),
$$
proving (2).

For a graph on at most $Cw$ vertices of maximum degree at most $D$, fix $0<\epsilon<1$. Partition into groups with paths of length $O_\epsilon(\log w)$ between any two members, losing at most $\epsilon D$ times the number of vertices in edges across groups. In the remaining graph grow a ball from any vertex. At the first step with $|B_{j+1}|\le(1+\epsilon)|B_j|$ remove $B_j$. Before this step sizes increase by factors of $1+\epsilon$, giving the radius bound. There are at most $\epsilon|B_j|$ outside neighbors so the cost is at most $\epsilon D|B_j|$. Repeat.

## 3　Comparing two group sizes flag by flag

In regime 1 use one piece per center. All degrees are $m^{1+o(1)}$ and at most $C m$ by the original gaps. Each list of length $q$ gives $q\log_2 q+O(q)$ pairs, yielding $(1+o(1)) I\log_2 m$ pairs per side for the full range. Omitting differences above $m$ costs $O(I)$ pairs.

In regime 2 use pieces of $\lfloor w\rfloor$ entries at each center and allow a shorter last piece. The number of pieces per side is at most $I/\lfloor w\rfloor+N+J\le m^4 w^{-1+o(1)}$. Each complete piece contributes $w\log_2 w+O(w)$ pairs. Last pieces total at most $w(N+J)=o(I)$ entries. At each boundary at most $2^j$ pairs of rank difference $2^j$ cross. The total cost of crossing pairs is $O(I)$. This proves the stated test counts. Now count inside pieces.

Fix $\epsilon>0$. On $[0,1]^2$ use a fixed finite grid with spacing below $\epsilon/20$, including the axes. Apply [2068](2068_logarithmic_paths_in_local_relation_graphs_with_joint_thresholds.md#english) or [2069](2069_additive_degree_cost_for_bilinear_steps_in_mixed_paths.md#english) to every grid point satisfying Eq. (2) of 2068. Remove the union of their preliminary exceptions, of size $o(I)$, losing $o(I\log w)$ tested pairs. Use the minimum permitted path parameter. In each piece partition the graph of passing pairs on the remaining flags as in Section 2, with maximum degree $D\le C'\log w$. At most $O(\epsilon I\log w)$ passing edges cross groups. Each group has diameter $O_\epsilon(\log w)$ in the passing graph. In regime 1 the degree and length requirements of 2069 hold. In regime 2 the path cost is $O_\epsilon(\log w\log(2d))=o(\log m)$. Thus the allowed ball about each member contains its whole group.

At each remaining flag $f$ put
$$
             s_f=\log_w |\text{point group}(f)|,\qquad
             t_f=\log_w |\text{line group}(f)|.
$$
Both quantities are at most $1+o(1)$. If $\max(2s_f+t_f,s_f+2t_f)>1+\epsilon$, cap at one and round down to the grid. The result still satisfies Eq. (2) of 2068. Its Eq. (3) bounds the total number of such flags by $o(I)$. Removing the union of preliminary exclusions only shrinks the balls. All other flags satisfy both linear bounds individually.

Ranks inside a group retain their original integer values. By (2), up to the indicated errors the numbers passing at points and on lines are at most
$$
                    (\log_2 w)\sum_f s_f,\qquad
                    (\log_2 w)\sum_f t_f ,
$$
respectively. Sum the flagwise estimates and let $\epsilon\downarrow0$ to get (1). $\square$

**Scope.** Each direction uses only about $I\log_2 w$ pairs with formulas chosen independently. A power saving among all nearby pairs does not directly give these fractions. The bound also leaves open testing just the layer of consecutive ranks.
