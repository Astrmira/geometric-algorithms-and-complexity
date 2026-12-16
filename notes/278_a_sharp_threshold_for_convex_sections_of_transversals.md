# 278　凸截面中有多少个位置能同时放大

2026-12-17 · [English proof](#english) · [三维的删行判据](277_slicing_spatial_weak_nets_by_a_plane.md) · [一般弱网的维数传递](279_planar_transfer_for_weak_nets_in_every_dimension.md) · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21)

<a id="threshold"></a>

## 1　问题及精确门槛

固定 $p,t\ge1$，$d=p+t-1$。在 $\mathbb R^d$ 中固定一个 $p$ 维仿射空间 $H$，取满秩仿射映射 $L:\mathbb R^d\to\mathbb R^{t-1}$ 使 $H=L^{-1}(0)$。每个位置 $i$ 有一份有限非空标号表 $P_i$。这些表可以相同。

称 $x=(x_1,\ldots,x_t)$ **横截**，若 $L(x_i)$ 仿射无关且原点在它们张成的单形的相对内部。此时有唯一一组
$$
     \lambda_i>0,\qquad \sum_i\lambda_i=1,\qquad
     \sum_i\lambda_i L(x_i)=0 .
$$
写 $z(x)=\sum_i\lambda_i x_i\in H$。给定任意凸集 $D\subseteq H$，称横截且 $z(x)\in D$ 的元组为好元组。密度按各位置独立均匀取标号计算。

一个复杂度至多 $M$ 的半代数集由至多 $M$ 个次数至多 $M$ 的多项式的符号决定，系数任意。对位置集 $I$，写 $P_I=\prod_{i\in I} P_i$。空积只有一个元素。

**定理 1。** 若好元组密度至少为 $\delta>0$，则可取
$$
       \boxed{\quad |I|=s=\max(0,t-p+1),\qquad J=[t]\setminus I \quad}     \tag{1}
$$
和一个在 $\prod_{i\in I}\mathbb R^d$ 中的半代数集 $U$、一个标号子表 $V\subseteq P_J$，使
$$
  |U\cap P_I|\ge c |P_I|,\qquad |V|\ge c |P_J|,\qquad
  U\times V\ \text{中的每个元组都是好元组}.                         \tag{2}
$$
这里 $U$ 的复杂度至多 $M$，$c>0,M$ 只依赖 $p,t,\delta$。可令 $M$ 只依赖 $p,t$，$c\ge c_{p,t}\delta^{C_{p,t}}$。乘积按原位置还原次序。最后一个条件对 $U$ 中的**所有实点**要求。$U$ 可以把多个位置耦合在一起，$V$ 只是一批元组。

当 $s<t$ 时，即使 $\delta=1$、输入一般位置、$D$ 是 $H$ 中满维多胞体，也不能保证同时多放大一个位置。若取 $s+1$ 个位置，甚至允许 $V$ 只含一个元组，仍然失败。固定 $M$ 后，下文例中 $U$ 的标号密度至多为 $O_{p,t,M}(1/n)$，$n$ 是每个位置的标号数。

例如 $p=2$ 时只需保留一个离散位置，其他所有位置可一起放大。在 $p=3,t=2$ 时，任一侧都可能无法放大。[第 277 篇](277_slicing_spatial_weak_nets_by_a_plane.md#array)的三行三列论证在这里对应 $p=t=2$。本篇还给出[一般的逆向陈述](#inverse)。[第 280 篇](280_transverse_tables_and_projected_products_of_simplices.md#sampling)确定每个变化位置取三个标号就够。

<a id="deletion"></a>

## 2　完整表上的凸包和删除

考虑每个位置有若干标号、**所有**元组横截的一张表。只要每个位置仍非空，就有
$$
 H\cap\operatorname{conv}\left(\bigcup_i P_i\right)
        =\operatorname{conv}\{z(x):x\in P_{[t]}\}.                     \tag{3}
$$
另外，左边任一点的每个凸组合表示都用到每个位置。

**证明。** 在每列上方加一，组成以 $(1,L(x_i))$ 为列的方阵。对右端 $(1,0)$，行列式及全部 Cramer 分子同号且非零。改变一个位置的标号时，该位置的分子不变，所以通过逐个改变标号，知道全表使用同一符号。由按列多线性，把各位置上的点换为本位置任意凸组合，结论仍成立。特别地，任一凸组合落在 $H$ 上时，把系数按位置归组，空组任选一个点。各组总权必为刚才的唯一正解，故没有空组。

对左边的系数多胞体，非负系数满足 $t$ 个等式。顶点的正支撑至多有 $t$ 项，否则可双向扰动。所以每个顶点恰选每个位置一个标号，取像便得 (3)。此证明也适用于全部子表。$\square$

固定 $q$ 个变化位置，各有 $m$ 个标号，其余位置各固定一个标号。若删去某一变化位置中本元组所用的标号，原截点仍在余表截点的凸包中，就称该元组**可在此位置删除**。空表凸包为空。

**引理 2。** 一个元组在所有变化位置都不可删，当且仅当其截点在全部标号的凸包中有唯一一份凸组合表示。此时所用的 $t$ 个标号是一个单形面的全部顶点，面上没有任何其他标号。允许把整个多胞体看作面。

**证明。** 设横截表示为 $\lambda$，视作全表系数向量。若另有表示 $\mu$，则
$$
 a=\min_{\lambda_i>0}\mu_i/\lambda_i<1,\qquad
                        \frac{\mu-a\lambda}{1-a}
$$
仍是一份表示，且删掉了至少一个原标号。固定位置的标号不能删掉，故由 (3) 得到一次允许的删除。反向直接用余表的表示即可。含该点的最小面含全部所用标号。若还有另一标号，从该标号向所考察点连线并延长少许，仍在面内，因而能给新标号正权。两点重合时直接用那个标号。最后，仿射无关性已由 $L$ 下的像保证。$\square$

**引理 3。** 取 $q=p$ 个变化位置，$t\ge p$。所有变化位置都不可删的元组至多有
$$
                              O_{p,t}(m^{p-1})                       \tag{4}
$$
个。

**证明。** 保持所有横截和已经成立的不可删性作一般位置扰动。前者是有限批严格符号条件，后者是有限批点与紧凸包的正距离。因而可先假定全凸包 $P$ 满维且单纯，标号互异。标号总数不超过 $d$ 时直接放大常数。

由引理 2，只须估计包含所有 $t-p$ 个固定标号的刻面数。每个刻面至多负担维数常数个元组。若没有这样的刻面即结束。否则固定标号张成一个面，空名单取空面。把原点移进 $P$ 的内部，转到极多胞体，所数刻面对应于一只简单多胞体 $F$ 的顶点，其中
$$
             \dim F=d-(t-p)=2p-1,\qquad
             f_{2p-2}(F)\le pm+t-p .
$$
这里 $f_{2p-2}$ 数刻面。确实，$F$ 由固定标号对应的那些刻面相交而成。固定名单为空时 $F=P^\circ$。

附上所需的[上界定理](https://graphics.stanford.edu/courses/cs268-13-spring/Notes/upper_bound_theorem.pdf)弱式的计数。给 $F$ 取一般线性高度。每个顶点的 $2p-1$ 条边中，向下或向上至少有一组大小至多 $p-1$。若向下组较小，对每条向下边选该点处唯一不含此边的刻面。它们的交面只剩向上边，故该点是交面上的唯一最低点。向上组较小时相反，取唯一最高点。因此用至多 $p-1$ 个刻面和一个方向就可确定顶点。数目为 $O_{p,t}(m^{p-1})$。$\square$

<a id="iterate"></a>

## 3　把几次选择放进同一组不等式

取当前已放大的位置 $I$，其余位置 $J$ 仍须从自己的原表取值。分开维护两个条件。

* $E(x)$ 是定义在全部实元组上的有界复杂度半代数条件，蕴含横截。
* $G\subseteq P_J$ 是尚未放大的位置上的任意关系，可以依赖 $D$。

要求 $E(x)$ 与 $x_J\in G$ 一起蕴含该元组好，对 $x_I$ 不加任何标号限制。另要求这两个条件在原标号全表上同时成立的密度至少 $\eta>0$。

开始时 $I=\varnothing$，$E$ 只要求横截，$G$ 取全部好元组，$\eta=\delta$。若 (1) 给出 $s=0$，直接取 $U$ 为空积的单点、$V$ 为好元组即可。$p=1$ 时 $D$ 本身是区间，直接用横截及 $z(x)\in D$ 作 $U$，以下设 $p\ge2$。

选 $q$ 个仍在 $J$ 中的位置，记为 $B$。其余位置固定为独立均匀随机标号，在 $B$ 中各自独立有放回抽 $m$ 个标号。要求全部 $m^q$ 个元组满足当前条件，称为满表事件。概率至少为
$$
                                 \eta^{m^q}.                        \tag{5}
$$
每次把一个变量换成 $m$ 个独立副本并要求所有副本成功，给定其他变量的条件成功率变为原值的 $m$ 次幂。每换一个变量取期望并用 Jensen 不等式，即证 (5)。

在 $|J|\ge p$ 时取 $q=p$，$m=m(p,t)$ 足够大。由 (4)，满表中至少一半元组可在 $B$ 中某位置删除。用交换性指定各位置抽到的最后一个标号组成所考察的元组。再固定其中一个删除位置 $i\in B$，使满表且指定元组可删 $i$ 的概率至少为 $\eta^{m^p}/(2p)$。固定 $B$ 的每个位置中前 $m-1$ 个标号的一份实现，仍保持此下界。这些固定标号是常数，以后不再随其他变量变化。

**具体更新。** 令 $I'=I\cup\{i\}$，$J'=J\setminus\{i\}$。对任意变量 $x$，在各位置 $j\in B$ 把 $x_j$ 作为第 $m$ 项，其他各项取固定参考标号。在 $B$ 外只取 $x_j$。去掉位置 $i$ 的第 $m$ 项，得到余表 $\mathcal R(x)$。注意余表完全不使用 $x_i$，即使新的变量以后不再是原标号也一样。

* $G'$ 在 $x_{J'}\in P_{J'}$ 上要求每个余表元组 $y$ 都有 $y_J\in G$。这一步只检查尚未放大的位置及参考标号。
* $E'$ 要求 $x$ 横截，每个余表元组 $y$ 满足 $E(y)$，并且
  $$
                 z(x)\in\operatorname{conv}\{z(y):y\in\mathcal R(x)\}. \tag{6}
  $$

由旧条件，$E'$ 和 $G'$ 共同保证全部余表截点在 $D$ 里，所以 (6) 与凸性给出所需结论。**不再要求 $x$ 自身满足旧 $G$**。既有的 $E$ 在已放大位置的所有实值上都可用，这保证更新能够相继进行。新条件在原表上的联合密度至少为刚才保住的 $\eta^{m^p}/(2p)$。

Cramer 公式使横截条件和截点坐标分别由有界次数符号和有理式给出。(6) 可枚举至多 $p+1$ 个仿射无关点，在一个非奇异坐标子式中求解重心系数，检查非负性及剩余坐标。故 $E'$ 的复杂度只依赖原复杂度和 $p,t,m$。至多 $t$ 轮后，$|J|=p-1$，复杂度仍只依赖 $p,t$，联合密度至少为 $\delta$ 的固定幂乘正常数。

<a id="cut"></a>

## 4　一次提取全部实变量

把 $P_I$ 当作行、$G$ 中的元组当作有效列。对固定列，所有测试行的多项式只需要一个固定次数以内的单项式表 $\Phi(x_I)$。在这个固定维数的特征空间，测试变成仿射符号。标号无效的列一律不接受。所有列一共至多用 $M_0 |P_J|$ 张仿射超平面，按重数计，$M_0$ 只依赖复杂度和维数。

把全部行像装入闭盒，按[第 277 篇 §3](277_slicing_spatial_weak_nets_by_a_plane.md#product)的强网方法把盒子分为 $\eta^{-O_{p,t}(1)}$ 个相对开单形，使每块严格跨过的超平面数至多 $\eta |P_J|/2$。具体地，对严格分开两个单形顶点的超平面范围取 $\eta/(2M_0)$ 强网，取样本排列各维面在盒内的三角剖分。范围由常数次线性符号给出，故强网大小关于 $1/\eta$ 为多项式。固定维中排列和三角剖分的大小也为多项式，例如按全部面旗作重心细分，每维面数可由选取其仿射包后对余平面逐个插入计数。

对每一块，删去有某个测试平面被该块严格跨过的列。未删列的每个测试在相对开块上符号恒定，包括恒零。最多损失原始全部元组的 $\eta/2$ 比例。取一个保住关联数最大的块 $W$，令 $U=\Phi^{-1}(W)$，$V$ 为在这块恒接受的未删有效列。二者密度之积至少是 $\eta/2$ 除以块数，所以各自也达到这个下界。单个相对开单形只需固定个数的仿射符号，故 $U$ 的复杂度与 $\eta$ 无关。这里使用相对开块，不能把测试的严格不等式自动传到闭包。至此 (2) 得证。

<a id="inverse"></a>

## 5　再多放大一个位置时，必须出现什么

**定理 4。** 设 $q=t-s\ge1$，给定整数 $b\ge2$。对任一密度至少为 $\delta$ 的输入，至少有下列一项成立。

1. 某 $s+1$ 个位置满足 (2)，常数可依赖 $p,t,b,\delta$，复杂度只依赖 $p,t,b$。
2. 固定 $s$ 个位置和其余位置中的每位置 $b$ 个标号，可以得到好元组组成的完整 $q$ 维表，其中每个截点都有唯一的凸组合表示。唯一性针对所取标号的并。每个横截单形都是这个并的凸包上的面，且各截点互异，均为截面多胞体顶点。固定位置集后，能产生这种表的随机选择有正比例，比例只依赖 $p,t,b,\delta$。

**证明。** 达到 $s$ 后，把其余 $q$ 个位置全部作为 $B$，取 $m=b$。由 (5)，满表概率至少 $\eta^{b^q}$。若满表且每项均不可删的概率至少为此下界的一半，用引理 2 得第二项。每个截点的唯一性及 (3) 也保证它是截面顶点。否则满表且存在可删项的概率至少是该下界的一半。按交换性及位置求和，指定元组可在某固定位置删除且满表的概率至少 $\eta^{b^q}/(2qb^q)$。再作一次 §3 的更新并用 §4，即得第一项。$\square$

这里的唯一性只在所选的小表中判定。出现这样的小表本身不排除第一项，逆向结论使用的是放大失败推出这些表有正密度。

<a id="sharp"></a>

## 6　离散抛物面给出反方向

设 $s<t$，令 $q=\min(t,p-1)=t-s$。写环境为 $\mathbb R^{t-1}\times\mathbb R^p$，截面是第一分量为零处。取 $w_1,\ldots,w_t$ 为第一空间中重心在零的单形顶点。$t=1$ 时取唯一零点。每位置均取 $n$ 个标号，参数为 $u\in\{1,\ldots,n\}$，给定曲线
$$
   x_i(u)=
   \begin{cases}
     (w_i,u e_i+u^2 e_p), & i\le q,\\
     (w_i,0), & i>q .
   \end{cases}
$$
每个元组都横截，截点的后 $p$ 坐标为
$$
            \frac1t\left(\sum_{i=1}^q u_i e_i+
                               \left(\sum_{i=1}^q u_i^2\right)e_p\right). \tag{7}
$$
取全部这些点的凸包为初始目标。它们在严格凸抛物面的图上。把任何一个活跃位置 $i\le q$ 的整数参数改为两相邻整数的中点，其余不动，所得点必在目标之外。由严格凸性，图上的点若为这些点的凸组合，就只能与某个生成点一致。

可先以足够小的满维立方体作 Minkowski 加厚，仍排除全部半整数测试点。再将各曲线作任意充分小的次数至多 $\max(d,2)$ 的多项式扰动，保留整数入内、半整数在外及横截性。这些都是有限批严格条件。各坐标多项式的一般选择可使所有标号一般位置，因为任意至多 $d+1$ 个指定参数值上的点都可按位置分别插值，相应的仿射相关行列式不恒为零。目标在扰动之前已固定。

现在令 $|I|\ge s+1$。其中必有某个活跃位置 $i$。在 $V$ 中取一项，把 $I$ 中其他位置也任意固定为原标号。沿第 $i$ 条参数曲线，$U$ 的原像是由常数个有界次数一元多项式符号决定的集合。恒零式无须切分，因而该集合至多有 $O_{p,t,M}(1)$ 个连通分支。若 (2) 的最后一项成立，则它不能含任一中间半整数，每分支至多一个输入整数。对其他位置求和，$U$ 的密度为 $O_{p,t,M}(1/n)$。这证明 (1) 的最优性。

**结论的边界。** 这是有界复杂度区域能同时替代多少个位置的精确门槛。它没有给出弱网大小的匹配下界，也没有禁止其他降维方法。

<a id="english"></a>

## A sharp threshold for convex sections of transversals

Let $p,t\ge 1$, $d=p+t-1$ and $H=L^{-1}(0)$ for a surjective affine map from $\mathbb R^d$ onto $\mathbb R^{t-1}$. In each position $i$ we have a nonempty finite list $P_i$ of labeled points. Write $P_I=\prod_{i\in I}P_i$, with the empty product a singleton. A real tuple $x$ is **transverse** if the $L(x_i)$ are affinely independent and their simplex contains the origin in its relative interior. Write
$$
    \sum_i\lambda_i L(x_i)=0,\qquad \sum_i\lambda_i=1,\qquad
    \lambda_i>0,\qquad z(x)=\sum_i\lambda_i x_i\in H .
$$
For any convex $D\subseteq H$, a tuple is **good** if it is transverse and $z(x)\in D$. Use the uniform product measure on the lists. A set of complexity $M$ is defined by the signs of at most $M$ polynomials of degree at most $M$.

**Theorem 1.** Suppose the density of good tuples is at least $\delta>0$. Put $s=\max(0,t-p+1)$. There are $s$ positions $I$, a semialgebraic set $U$ in the product of their ambient spaces and a sublist $V\subseteq P_J$, $J=[t]\setminus I$, satisfying
$$
 |U\cap P_I|\ge c|P_I|,\qquad |V|\ge c |P_J|,\qquad
                       U\times V\text{ consists of good tuples}.
$$
The last condition applies to **all real points** of $U$. Positions in $U$ may be coupled. Its complexity is bounded in terms of $p,t$ alone and $c$ can be taken at least $c_{p,t}\delta^{C_{p,t}}$. If $s<t$, one cannot guarantee this conclusion for $s+1$ positions, even at density one, with labels in general position, a full-dimensional polytope in $H$ and the requirement on $V$ relaxed to nonemptiness.

### The complete table

Suppose every tuple in a product table is transverse. Then
$$
 H\cap\operatorname{conv}\left(\bigcup_iP_i\right)
                   =\operatorname{conv}\{z(x):x\in P_{[t]}\}.
$$
Moreover every convex representation of a point in the section uses every position. To see this, form the matrix with columns $(1,L(x_i))$ and right hand side $(1,0)$. Its determinant and all Cramer numerators have the same nonzero sign. Changing one label leaves the numerator in that position unchanged. Thus the sign is common across the table. Multilinearity preserves it under arbitrary convex averaging within each position. Group the weights of any representation by position, choosing an arbitrary representative for an empty group. Group totals must be the unique positive solution for the averaged columns. Thus there are no empty groups. The coefficient polytope has $t$ equations and nonnegative variables. Every vertex has at most $t$ positive variables by two-sided perturbation, hence exactly one per position. Taking images proves the formula, also for any nonempty product subtable.

Let $q$ positions vary over $m$ labels each and fix one label in each other position. A tuple **survives deletion** at a varying position if its section point belongs to the convex hull of section points remaining after removal of its choice in that position.

**Lemma 2.** A tuple survives no deletion if and only if its section point has a unique convex representation on all labels of the table. In this case its $t$ labels span a simplex face with no other label on it. We allow the whole polytope as a face.

Indeed, extend its weights $\lambda$ by zeros. A different representation $\mu$ gives $a=\min_{\lambda_i>0}\mu_i/\lambda_i<1$. Then $(\mu-a\lambda)/(1-a)$ drops at least one of the chosen labels. A fixed position cannot be dropped. Apply the section formula to the remaining table. The converse follows from the same formula. All chosen labels are on the minimal face containing the section point. Any further label on it could receive positive weight by extending the segment from it through the section point within that face, or by direct substitution in case of coincidence. Affine independence follows by applying $L$.

**Lemma 3.** For $q=p\le t$, at most $O_{p,t}(m^{p-1})$ tuples survive no deletion.

Preserve transversality and all failures of deletion by a sufficiently small perturbation to general position. These conditions are strict by the determinant tests and positive distances from compact convex hulls. If the number of labels is at most $d$, increase the constant. Otherwise the hull is full-dimensional and simplicial. Count facets containing the $t-p$ fixed labels. Each accounts for a bounded number of tuples by Lemma 2. If such facets exist the fixed labels span a face, possibly empty. After centering and polarity the desired count is the number of vertices of a simple face $F$ of dimension $d-(t-p)=2p-1$, with at most $pm+t-p$ facets. For an empty fixed list take the entire polar.

Here is the needed weak form of the [upper bound theorem](https://graphics.stanford.edu/courses/cs268-13-spring/Notes/upper_bound_theorem.pdf). Take a generic linear height on $F$. At each vertex at most $p-1$ incident edges go down, or at most $p-1$ go up. In the former case intersect the incident facets opposite the downward edges, one per edge. All remaining incident edges go up, so the vertex uniquely minimizes height on this intersection. In the other case use the maximum. The choice of at most $p-1$ facets and a direction recovers the vertex, proving the estimate.

The sharper sample size of three per varying position follows by a separate argument in [Note 280](280_transverse_tables_and_projected_products_of_simplices.md#english).

### The iteration

For $s=0$ take all good tuples as $V$. For $p=1$ use the transverse tuples landing in the interval $D$ as $U$. In the remaining cases maintain the following two conditions for a set $I$ of positions already freed from the label restriction and its complement $J$.

* A bounded-complexity predicate $E(x)$ on real tuples implies transversality.
* An arbitrary relation $G\subseteq P_J$ has the property that $E(x)$ and $x_J\in G$ together imply goodness for arbitrary real $x_I$.

Keep joint density at least $\eta$ on the original product. Initially $I$ is empty, $E$ is transversality, $G$ is the good tuples and $\eta=\delta$.

For $q$ positions $B\subseteq J$ draw $m$ independent labels with replacement in each and one label in each other position, independently. The probability that all $m^q$ tuples meet the two conditions is at least $\eta^{m^q}$. Indeed, replacing one variable at a time by $m$ copies and requiring all copies to succeed raises the conditional success probability to its $m$th power. Apply Jensen's inequality at each step.

While $|J|\ge p$, use $q=p$ and a fixed $m=m(p,t)$ large enough in Lemma 3. At least half the tuples of any successful table survive deletion at some position in $B$. By exchangeability and a union bound there is a fixed $i\in B$ such that the table succeeds and the tuple of last choices survives deletion at $i$ with probability at least $\eta^{m^p}/(2p)$. Fix the first $m-1$ reference labels in each position of $B$ preserving this lower bound over the other choices.

Put $I'=I\cup\{i\}$ and $J'=J\setminus\{i\}$. Form a table with the fixed references and a variable last choice $x_j$ for $j\in B$, using just $x_j$ elsewhere. Remove the variable choice at $i$ to obtain $\mathcal R(x)$, independent of $x_i$.

* Require $y_J\in G$ for every $y\in\mathcal R(x)$. This defines $G'$ on $P_{J'}$ because only those labels and fixed references enter these tests.
* Require transversality of $x$, the predicate $E(y)$ for every $y\in\mathcal R(x)$ and
  $$
               z(x)\in\operatorname{conv}\{z(y):y\in\mathcal R(x)\}.
  $$
  These tests define $E'$.

The two conditions force all remaining section points into $D$ by the previous invariant, hence also $z(x)$ by convexity. The old relation on $x_J$ itself is no longer required. This distinction lets the argument iterate. Joint density is at least $\eta^{m^p}/(2p)$. The section coordinates are rational functions on the transverse locus. For the hull test enumerate at most $p+1$ affinely independent generators, solve in an invertible minor and check nonnegativity and the remaining coordinates. The complexity bound depends only on the previous bound and $p,t,m$. In at most $t$ steps $|J|=p-1$, and the joint density is still bounded below by a fixed power of $\delta$ times a positive constant.

### Extracting one real region

Regard $P_I$ as rows and the tuples in $G$ as valid columns. Lift rows to their monomial vectors $\Phi(x_I)$ up to the degree needed by $E$. All tests for fixed columns are now affine signs. Omit constant tests from the list of hyperplanes, retaining their values. At most $M_0|P_J|$ hyperplanes occur with multiplicities, where $M_0\ge1$ depends only on the complexity and dimensions.

Partition a closed box containing the lifted rows into $\eta^{-O_{p,t}(1)}$ relatively open simplices such that at most $\eta |P_J|/2$ hyperplanes take both strict signs on any one simplex. As in [Note 277](277_slicing_spatial_weak_nets_by_a_plane.md#product), take a strong $\eta/(2M_0)$-net on hyperplane labels for ranges of planes strictly separating some two vertices of a simplex. These ranges have bounded VC dimension by the bounded list of linear sign tests. Triangulate all faces of the sample arrangement clipped to the box. The size is polynomial in $1/\eta$ in fixed dimension, for example by counting faces in their affine spans by incremental insertion and then subdividing by flags of faces. The empty list only requires a triangulation.

In each cell discard columns with a test taking both strict signs there. The remaining tests are constant in sign throughout the relatively open cell, including identically zero signs. This loses at most $\eta/2$ of all pairs. Take the cell $W$ retaining the most pairs. Then $U=\Phi^{-1}(W)$ and the valid retained columns accepting this cell give a product of densities at least $\eta/2$ divided by the number of cells. Each density satisfies this lower bound. A single relatively open simplex requires a bounded number of affine signs independently of $\eta$. This proves the positive assertion.

### An inverse assertion

**Theorem 4.** Let $q=t-s\ge1$ and $b\ge2$ be an integer. At least one of the following holds.

1. The conclusion with $s+1$ positions holds with constants also allowed to depend on $b$.
2. For some fixed set of $s$ positions, choosing one label there in each position and $b$ independent labels in each remaining position produces, with probability bounded below in terms of $p,t,b,\delta$, a complete good table with unique representations on the union of the sampled labels for every section point. Each transversal simplex is a face. The section points are distinct vertices of the section of this hull.

After the $s$ steps, take $B=J$ and $m=b$. A complete success has probability at least $\eta^{b^q}$. If at least half this bound is contributed by tables without any surviving deletion, apply Lemma 2 and the section formula. Otherwise a complete success with some surviving deletion has probability at least half the bound. By exchangeability and a union bound the designated last tuple survives at some fixed position on a complete success with probability at least $\eta^{b^q}/(2qb^q)$. Repeat one update and extract the real region. The alternatives need not be exclusive.

### Sharpness

Let $s<t$ and $q=\min(t,p-1)=t-s$. Use $\mathbb R^{t-1}\times\mathbb R^p$ and project onto the first factor, taking vertices $w_i$ of a centered simplex there, with $w_1=0$ for $t=1$. Use $n$ integer parameters $1\le u\le n$ in each position, with curves
$$
 x_i(u)=
 \begin{cases}
   (w_i,u e_i+u^2e_p),& i\le q,\\
   (w_i,0),& i>q.
 \end{cases}
$$
All tuples are transverse. In section coordinates the points are
$$
   t^{-1}\left(\sum_{i=1}^q u_i e_i+\left(\sum_{i=1}^q u_i^2\right)e_p\right).
$$
They lie on the graph of a strictly convex quadratic over the first $q$ coordinates. Changing one active parameter to a half-integer between successive integers gives a point outside their finite hull by strict convexity. Thicken the hull by a small full-dimensional cube in $H$, preserving all these exclusions. Now perturb the curves by sufficiently small polynomials of degree at most $\max(d,2)$, preserving all integer inclusions, half-integer exclusions and transversality. The labels can be in general position. Each list admits interpolation at any at most $d+1$ selected parameters, so affine dependence of a given selection of at most $d+1$ labels is a proper algebraic condition.

Any $s+1$ positions include an active position. Take one tuple in $V$ and fix all other positions of $U$ to arbitrary labels. Along that active curve the preimage of $U$ has $O_{p,t,M}(1)$ components by the root bound for univariate polynomials, ignoring identically zero ones. No intervening half-integer is allowed. Thus each component contains at most one input integer. Summing over the other choices bounds the density of $U$ by $O_{p,t,M}(1/n)$, proving sharpness. This is an obstruction to freeing positions in a bounded-complexity region. It gives no matching lower bound on the size of weak nets. $\square$
