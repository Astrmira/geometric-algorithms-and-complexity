# 1370　投影少两维，从离开平直子空间得到每个锚点的一条平面曲线

2026-12-24 UTC · 手册第 2 问 · [有序坐标](1367_weak_epsilon_nets_with_a_polylogarithmic_loss_at_exponent_d_minus_one.md#english) · [English proof](#english)

<a id="main"></a>

## 1　两种分割的费用

令 $D=d+1$，$m=d-1$，$t=d-2$，本篇假设 $d>4$。在仿射空间中写点的齐次列为
$$
                v=(a,y),\qquad a=(1,x)\in\mathbb R^m,\quad
                y\in\mathbb R^2.
$$
输入有 $n$ 个标号，所选子表 $S$ 有 $k$ 项。可以先将输入取在一般位置，要求在全空间及投影中，对下文所用有限次数的多项式，每批不超过单项式数的标号在单项式提升后线性无关。这些都是有限个非零多项式不为零的条件，可同时通过任意小扰动实现。这里的分割参数先给定，最后用 1367 第 7 节的紧性转移。

**分割事实。** 在维数 $p$，用总次数 $O_p(b)$ 的若干非零多项式给出至多 $C_p b^p$ 个严格符号类，每类至多 $\lceil n/b^p\rceil$ 项，输入上没有零值。可以再按补集的连通分量细分，总数仍为 $O_p(b^p)$。任一固定次数的非零多项式的零集遇到至多 $O_p(b^{p-1})$ 个开分量，常数可依赖其次数。任一 $t$ 维仿射平面遇到的严格符号类数至多 $C_p b^t$。

这是[多项式分割](https://arxiv.org/abs/1102.5391)的常用形式。连续二分 $\lceil\log_2 b^p\rceil$ 次。第 $j$ 步从零计，在单项式数大于 $2^j$ 的最小次数下，以多项式火腿三明治定理同时平分至多 $2^j$ 份子表。每步次数 $O_p(2^{j/p})$。落在零集的提升向量线性无关，故可用微扰逐项指定其符号，让两侧均不超过各自表长的一半向上取整。以全部多项式的乘积应用[Barone–Basu 的分量计数](https://arxiv.org/abs/1104.0636)，分别限制到整个空间、测试零集和仿射平面，得到所述次数界。若乘积在该平面上恒零，平面不遇任何严格符号类。

**全维分割。** 取
$$
              t/d<\beta<1-1/t .
$$
取充分大的固定整数 $b$ 使 $C_d b^t<b^{d\beta}$。对每个非空严格符号类重新分割，共 $j$ 层。常数 $b$ 只依赖 $d,\beta$，所用每份多项式的次数都不超过同一个 $B=O_d(b)$。总叶数至多 $(C_d b^d)^j$，每叶至多 $n/b^{dj}+1$ 项。任一仿射 $t$ 维平面 $Z$ 的严格符号路径至多 $(C_d b^t)^j$ 条。假设各叶中 $S$ 项数均小于 $k/b^{d\beta j}$。则在其叶的全部判定中，与 $Z$ 上某点取得一模一样的严格符号的 $S$ 项数不超过
$$
                         (C_d b^t/b^{d\beta})^j k.                   \tag{1}
$$
该比例可在 $B$ 不变的前提下任意压小。按 $R^t$ 计，若取 $k=\lceil n/R\rceil$ 且 $n\ge b^{dj}$，每叶递归以此门槛取网的总费用比例上界为
$$
                  2^t(C_d b^{d-dt(1-\beta)})^j .
$$
这里按幂函数比较，子问题比值可统一放到 $2R/b^{dj(1-\beta)}$。先把 $b$ 取得充分大，括号内严格小于一。

**投影分割。** 在 $t$ 维的 $x$ 上独立分割一次，用参数 $r$，取连通开分量并各留一代表。若每份中 $S$ 项数均小于 $\lambda k/r^{t-1}$，则对任意固定数量的定复杂度半代数测试，除了 $O(\lambda k)$ 项，所有 $S$ 项都与本分量代表有相同结果。这里复杂度包括多项式个数与次数。事实上相异必须穿过某个非恒零测试的零集。允许有界个实量词，由[实闭域量词消去](https://www.math.uni-konstanz.de/algebra/WS0910/Notes11.pdf#page=3)可先改写为定复杂度无量词测试。只使用定性定理，按固定公式把系数也当自由变量，改写之后界即为常数。

<a id="chart"></a>

## 2　可见坐标与缺失坐标

给定足够大的分离倍率 $H$ 和需要保留的固定组数。对充分大的 $k$，按 1367 引理 1 同时取全维可逆线性坐标 $f$ 及投影可逆线性坐标 $u$，在固定正比例的有序组上为正，各相邻行的比值在组间增加超过 $H$ 倍。引理的证明只把向量抽取先后用两次，适用于这里的两个维数。投影坐标、各组比值区间用第 1 节投影代表上的全部符号记录预选。记录有 $r^{O(1)}$ 种。取 $\lambda$ 充分小，原组损失至多一小部分。按 1367 引理 2，在足够长的连续段上有
$$
              U_i=u_i/c_i=(1+\delta_i)F_i,\qquad |\delta_i|\le.01, \tag{2}
$$
$F_i$ 为严格按序的 $m$ 项全维坐标，$c_i>0$。这里 $i=0,\ldots,m-1$。其余全维坐标记作 $g,h$。预选给出了 $u$ 和比值界，$U,F,g,h$ 只用于证明。

在子空间 $g=h=0$ 上，$u$ 的限制可逆。由 1367 引理 2 的最大项证明，在任一保留列的各个 $F_i$ 值下作列缩放，矩阵每行的对角项绝对值严格超过本行非对角项绝对值之和。故 $g=h=0$ 的仿射部分是 $t$ 维平面 $Z$，有线性映射 $\Lambda$ 和两个无关平面向量 $p,q$ 使
$$
                     y=\Lambda a+p\,g(v)+q\,h(v).                    \tag{3}
$$
整个证明只需一个这样的 $Z$，它依赖 $S$。

<a id="curves"></a>

## 3　已知锚点及其未知曲线参数

在保留段中为每个可见位置 $i$ 指定一组 $A_i$，依次排列。组间可留出别的工作组。假设 $g,h$ 按此顺序且相邻。取 $j$ 充分大使 (1) 远小于每个组的质量。每个 $A_i$ 中至少固定正比例的标号共用一个全维分割多项式 $P_i$，满足
$$
                  P_i(a,y)\ne0,\qquad
                  P_i(a,\Lambda a)P_i(a,y)\le0 .
$$
因为路径上若所有严格符号在同投影的平面点仍相同，就已计入 (1)。这里只需在有限的树上选一个多项式，比例可依赖 $b,j$。

下文可把每份全维多项式在 $a_0=1$ 上理解，次数至多 $B$。记
$$
      G_i=\max_{v\in A_i}g(v)/u_i(a),\qquad
      J_i=\max_{v\in A_i}h(v)/u_i(a).
$$
对这些标号的投影，除预选组条件外，还有
$$
 \begin{gathered}
      P_i(a,\cdot)\text{ 在平面上不恒零},\\
      P_i(a,\Lambda a+p\alpha+q\gamma)=0\quad\text{对某些}\\
         |\alpha|\le G_i u_i(a),\qquad |\gamma|\le J_i u_i(a).
 \end{gathered}                                                     \tag{4}
$$
取从平面上该点走向原标号的线段，连续性即得 (4)。该测试只用投影变量，系数允许依赖 $S$。取 $\lambda$ 充分小，投影代表中必有一列 $a_i$ 同时满足该组预选条件与 (4)。所得 $m$ 列依然有序分离。事先只需列举代表编号和多项式编号，无需列举 $\Lambda,p,q,G_i,J_i$。

于是可预先列出的锚点位置 $a_i$ 各附一条平面代数曲线
$$
                    \mathcal C_i=\{\zeta:P_i(a_i,\zeta)=0\}.
$$
其上有一点 $\zeta_i=\Lambda a_i+p\alpha_i+q\gamma_i$ 满足 (4)。曲线可退化或只有孤立实点。**未知的是每条曲线上的一点**。整个选单至多 $r^{O(1)}$ 种，常数只取决于已固定的参数。

选择顺序如下。先定 $d,\beta,b,B$，再定需要的组数和分离倍率、相应抽样密度，再定全维树的深度 $j$，最后定 $\lambda$。这避免了用增加的分割次数反过来要求更大组数。$\square$

<a id="english"></a>

## English proof

Write homogeneous inputs as $v=(a,y)$, $a=(1,x)\in\mathbb R^m$, $y\in\mathbb R^2$, where $d>4$, $m=d-1$ and $t=d-2$. Assume generic position also for the finitely many monomial lifts in use. This is a dense condition for the finite list.

In dimension $p$ a polynomial partition of total degree $O_p(b)$ gives at most $C_p b^p$ strict sign classes of size at most $\lceil n/b^p\rceil$, with no input zeros. Indeed at step $i$ starting with zero bisect at most $2^i$ lists by polynomial ham sandwich at the least degree with more than $2^i$ monomials. The degree is $O_p(2^{i/p})$. Genericity gives independence of the zero input lifts, so perturb to assign their signs individually. Stop after $\lceil\log_2 b^p\rceil$ steps. The component bound of Barone and Basu on the product polynomial gives $O_p(b^p)$ open components and $O_p(b^t)$ strict signs on any affine $t$-flat. A fixed-degree hypersurface meets at most $O(b^{p-1})$ open components.

Choose $t/d<\beta<1-1/t$ and large fixed $b$. Iterate the full partition on strict sign classes for $j$ levels. The degrees at the individual nodes stay bounded by $B=O_d(b)$. If each leaf has fewer than $k/b^{d\beta j}$ labels from a selected $k$-list $S$, the fraction whose sign paths are realized by a fixed affine $t$-flat is at most $(C_d b^t/b^{d\beta})^j$. This tends to zero. At exponent $t$ the cost ratio of all leaf recursions is at most $2^t(C_d b^{d-dt(1-\beta)})^j$ for $n\ge b^{dj}$, $k=\lceil n/R\rceil$ and large $R$. Both bases can be made less than one.

Partition separately in $x$ at parameter $r$ using connected open components. Keep a representative per occupied component. If each contains fewer than $\lambda k/r^{t-1}$ selected labels, any fixed number of bounded-complexity semialgebraic tests disagree with their representative on only $O(\lambda k)$ selected labels. Fixed real quantifiers are allowed by quantifier elimination, treating the coefficients as variables.

Apply Lemmas 1 and 2 of 1367 with the indicated dimensions. Retain positive-mass ordered groups in full coordinates $f$ and a preselected projected chart $u$ with interval bounds. The admissible records of positivity and interval tests on representatives give at most $r^{O(1)}$ charts. Both coordinate systems have successive ratios increasing by factors greater than a prescribed $H$ between groups. By the proof of Lemma 2 each projected row has a distinct dominant full row in increasing order, as in (2). The visible submatrix of $u$ is invertible by strict diagonal dominance after scaling columns by the visible entries of any retained label. Denote the two other full rows by $g,h$. Thus $g=h=0$ gives the affine $t$-flat $Z$ and (3) holds with independent $p,q$.

Assign one ordered anchor group $A_i$ per visible index. Take $j$ large enough for the fraction in (1) to be negligible compared with each group. For a constant fraction of each group one common polynomial $P_i$ is nonzero at the label and zero or of opposite sign at the point of $Z$ with the same projection. Otherwise the sign path would be realized there. The segment to that point proves (4) with the maxima in Section 3. This is a test on the projection only. Choose $\lambda$ sufficiently small to retain at least one representative $a_i$ in the prescribed interval bounds satisfying (4). In particular the known nonzero plane polynomial $P_i(a_i,\cdot)$ has a root $\zeta_i=\Lambda a_i+p\alpha_i+q\gamma_i$ within the stated bounds. Enumerating representatives and polynomials costs only $r^{O(1)}$. The anchor positions and curves are thus known candidates, while the point on each curve is unknown. Degrees are fixed before the required length and density of the groups, then $j$ and finally $\lambda$ are chosen. $\square$
