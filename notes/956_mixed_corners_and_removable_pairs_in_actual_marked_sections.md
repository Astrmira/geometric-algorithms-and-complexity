# 956　任意冲突门槛下，逐张真实截面只检查失配角与可合并的邻块对

2026-12-23 · [完整虚交点的扫描](955_full_crossings_charged_to_interfaces_with_an_unmatched_corner.md#scan) · [真实截面旗数](930_cuttings_from_rim_budgets_and_actual_section_flags.md#main) · [English proof](#english)

<a id="main"></a>

## 1　有权的截面判据

手册第 7 问，固定 $d\ge3$。用 $W,T_i,H_i,m,p=r/n,q=1/p$ 及 $\tau$ 表示 930 的外框、输入、支撑、公共交计数、采样率、冲突门槛及最优切割数。先取支撑一般位置。给外框一份凸多胞体分割 $\mathcal C$，其侧面由 $h=O_d(r)$ 张内部支撑和外框支撑提供，开块最多遇 $Aq$ 张原片的相对边界。$A$ 为常数。整个支撑表与输入支撑在删去同名项后简单。

选 $B\subseteq[n]$，要求每个 $i\in B$ 的支撑在内部支撑表中。给该支撑标记 $T_i$，其余内部支撑的标记为空。设
$$
 M_B=\sum_{\substack{|D|=d\\\cap_{i\in D}T_i\ne\varnothing}}
                                  p^{|D\setminus B|}.
$$
即使一张标记没有被分割完全挡住也允许计数。取 $B=\varnothing$ 时 $M_B=mp^d$。若 $B$ 为入样率不超过 $cp$ 的独立样本，则 $\mathbb E M_B\le(1+c)^dmp^d$。

对 $I\subset[n]$，$s=|I|\le d-1$，取
$$
 L_I=\bigcap_{i\in I} H_i,\qquad
 P_I=W\cap\bigcap_{i\in I}T_i .
$$
只用 $\dim P_I=d-s$ 的组，空组取 $P_\varnothing=W$。在这只真实多胞体的仿射包里，把 $\mathcal C$ 限制到 $P_I$。遇到整张重合的支撑时依 §2 平移读数。其余内部支撑保留原标记在此截面内的限制。记

* $b_I$ 为开窗内至少有一个方向有角、又有一个方向没有角的顶点数。
* $g_I$ 为沿同一张完整共同侧面相邻，且该共同侧面不遇本支撑所带标记的块对数。闭窗的壁不算共同侧面。

当截面是一维时 $b_I=0$，$g_I$ 恰是开区间内落在所用标记外的分点数。每对相邻小区间共享一个点。

**定理 1。** 有
$$
 \boxed{\displaystyle \tau\le O_{d,A}\left(
  r^{d-1}+M_B+
       \sum_{s=0}^{d-1}p^s\!\sum_{|I|=s}(b_I+g_I)\right).}       \tag{1}
$$
常数还允许依赖 $h/r$ 的固定上界。求和不看不相交的原片组，也不把整张仿射包上窗外的分割计入。最上层 $s=0$ 中，任意多道完整虚墙穿越都只可能通过 955 的两类相邻关系增加代价。**不能在不同的截面上各自随意合并**。全部数据必须来自同一个 $\mathcal C$。

<a id="shift"></a>

## 2　截面侧别与边界

为避免一般性歧义，使用以下读数。$s>0$ 时用同一平移量 $z$ 将 $P_I,L_I$ 一起平移，分割和标记固定。在 $L_I+z$ 内只取 $P_I+z$。每个 $H_i$，$i\in I$，本来包含 $L_I$，平移后与新截面平行且不交。其余内部支撑限制如下。

* 取 $z$ 足够小且通用，新窗内不产生需要计入的新真实相交组。确切说，若 $J\subseteq B\setminus I$，$|J|=d-s$，并且 $P_I\cap\bigcap_{j\in J} T_j=\varnothing$，则 $(P_I+z)\cap\bigcap_{j\in J}T_j$ 仍为空。这是有限多份紧集间的严格分离。
* 任一标记在新截面上的限制由至多 $d$ 个半空间给出，允许空集。955 中的标记可直接改为这样的闭凸多胞体，因为证明只用常数道分离不等式。相对窗外的部分不会产生计数。
* 可以要求窗壁与内部支撑限制一起简单。比如把原片的各相对侧面用通用辅助支撑在原片内截出，假定这些辅助支撑合入全部支撑后仍简单，且不把它们直接当成同名的内部支撑。更一般地，也可在 $L_I+z$ 内对窗的常数道不等式作任意小的通用外扰，使新窗包含平移后的旧窗。第一项的严格分离仍保持。这时以稍扩的窗定义读数。

最后一点中 $s>0$ 的全部原片在外框内部，故有足够外扰空间。$s=0$ 直接沿原框读。每个 $I$ 可以用不同方向的足够小平移。也可对合格方向的读数取最小值。

以下说明原来的旗数不会被漏掉。固定 $C$ 与 $I$ 使 $P_I\cap C$ 满截面维数且遇 $C^\circ$。有一点同时在 $P_I$ 的相对内部与 $C^\circ$。平移后以平移量拉回，$C$ 在截面上的约束只变常数项。原来在 $C$ 内部严格可行的截面点保证这些多胞体收敛到 $P_I\cap C$。具体地，外极限由闭性给出，内逼近可先把任意旧点向该严格内点移动任意小的正比例，再取足够小扰动。

在 $P_I\cap C$ 上，紧约束来自窗壁与原支撑。令 $k=d-s$。每枚旧顶点有一个唯一极大化于它的线性式。由刚才的收敛，扰动后在其邻域至少有一枚顶点。各旧顶点可用互不相交的邻域，且简单 $k$ 维多胞体每枚顶点恰贡献 $k!$ 面旗。即使窗与某些内部支撑重合或形成非简单角，旧顶点的旗数仍有一个只依赖 $d$ 的上界。过点的内部支撑数至多 $d$，窗壁至多 $d|I|$，所以只需在常数条紧约束的子集中枚举各级面。因而一律得到
$$
           f(P_I\cap C)\le O_d(1)\,|\operatorname{vert}(P'_I\cap C)|,
                                                               \tag{2}
$$
其中 $P'_I$ 为新窗。有限多组可同时选得足够小。这才是后面所需的结论。

<a id="proof"></a>

## 3　各维度如何相加

对 $k=d-s\ge2$，将 955 定理 1 用于 $P'_I$ 内的分割。外框换成常数面数的凸窗时，每枚窗边顶点仍只涉及至多 $k-1$ 张内部支撑，证明不变。由 (2)，930 的第 $s$ 项按 $I$ 计，至多
$$
                  O_d((1+h)^{d-s-1}+M_I+b_I+g_I),               \tag{3}
$$
其中 $M_I$ 为截面内相交的 $k$ 元标记组数。$k=1$ 时，分点由遇标记与不遇标记两类给出，同样有 (3)。

第一项加权后为
$$
  O_d\left(\sum_{s=0}^{d-1}(np)^s(1+h)^{d-s-1}\right)=O_d(r^{d-1}).
$$
第二项对应一组真实 $d$ 重交 $D=I\sqcup J$，且 $J\subseteq B$，故 $p^s\le p^{|D\setminus B|}$。每个 $D$ 只需枚举至多 $2^d$ 种 $I$。930 单列的 $mp^d$ 亦由 $M_B$ 覆盖。应用该篇定理 1 就得 (1)。$\square$

## 4　具体到三维

三维只剩下一次空间读数、一批三角形及一批实际交段。令 $u_{ij}$ 为三角形 $i,j$ 的真实交段内部、落在相应标记外的分点数，用第 2 节的平移约定。式 (1) 成为
$$
   O_A\left(r^2+M_B+b_\varnothing+g_\varnothing+
           p\sum_i(b_i+g_i)+p^2\sum_{i<j}u_{ij}\right).
$$
平面里的 $b_i$ 是一端停在另一条贯通线上的点数，$g_i$ 只数两边完全匹配且没有标记挡住的整条公共边。支撑全开的位置不产生分点。这里没有把大平面窗内每个交点当作虚十字。一般问题仍需同时控制三层费用。

<a id="english"></a>

## English proof

Intersect the same convex partition with each actual intersection polytope of $s<d$ input simplices. Translate each nonempty window by a sufficiently small generic vector, leaving the marks fixed. A supporting plane containing the entire old section then misses the new one. Generic outward perturbations of the window are harmless. No disjoint combination of the old window and $d-s$ other marks becomes incident, by compactness. Every old section meeting an open cell in full relative dimension has a strict interior point, so the perturbed polytopes converge to it. Each old vertex persists nearby and has bounded flag count since the original support arrangement is simple and the window has bounded complexity.

Apply Note 955 in dimension $d-s$, or count subdivision points directly in dimension one. The total frame cost is $O_d(r^{d-1})$. The marked terms have $D=I\sqcup J$ with $J\subseteq B$, so each weight $p^{|I|}$ is at most $p^{|D\setminus B|}$ with bounded multiplicity. The actual-section bound of Note 930 gives (1). This controls all sampling rates conditionally on one common partition with the stated rim quota and small total mixed-corner and removable-pair counts.
