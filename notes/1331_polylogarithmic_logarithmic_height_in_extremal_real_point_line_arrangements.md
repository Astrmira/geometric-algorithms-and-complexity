# 1331　极值实点线构型的正比例子表只需多对数位的代数坐标

2026-12-24 UTC · 手册第 2 问 · [双向换图](1316_a_common_number_field_for_extremal_real_point_line_configurations.md#first) · [高度放大](1330_polylogarithmic_height_amplification_from_a_single_orientation_of_cross_ratios.md#main) · [实微分刚性](982_eight_dimensional_rigidity_in_real_extremal_point_line_arrangements.md#main) · [正则根高度](1306_an_elementary_height_bound_at_regular_roots_of_sparse_chart_equations.md#main) · [English proof](#english)

<a id="main"></a>

## 1　数域和高度同时控制

一张表有 $N$ 点和 $J$ 线，设存在两侧单射的实射影实现。记
$$
       I=(NJ)^{2/3},\qquad a=\min(I/N,I/J),\qquad m=\max(I/N,I/J).
$$
给定固定 $\Delta>0$，假定有至少 $\Delta I$ 条指定关联。以下取 $m$ 充分大且
$$
                             a\ge(\log(2m))^{2500}.               \tag{1}
$$

**定理 1。** 可以只按图选一个诱导子图 $G$，保留至少 $c_\Delta N$ 个点、$c_\Delta J$ 条线和 $c_\Delta I$ 条指定关联。有一个只依赖 $\Delta$ 的实数域 $K_\Delta$，次数有限。$G$ 的**每个**实单射实现都存在一次共同射影换图，使全部点线可用 $K_\Delta$ 坐标，并满足
$$
     \mathcal H(G)=
         \frac{\sum_v d_v h(P_v)+\sum_i d_i h(L_i)}{|E(G)|}
                         \le(\log(2m))^{59000}.                    \tag{2}
$$
此处 $h$ 是 1324 的绝对对数高度。若还满足 $a\ge m^\kappa$，其中 $\kappa>0$ 固定，则可在同一个标架中使**每个点与每条线**的高度均不超过
$$
                              (\log(2m))^{60000}.                 \tag{3}
$$
各指数仅给出一个方便核对的绝对值，没有优化。

仅有 (1) 时，在目标实实现中去掉高度超过 $4(\log(2m))^{59000}$ 的顶点，至少保留原 $G$ 的四分之三关联，仍有正比例两侧。因数域次数固定，归一化坐标各自的整系数定义多项式次数有固定界，系数的**位数**是多对数。高度受控的表示保留原实现本身的全部关联与非关联。删去的子集可以随实现变化。

这里的上界适用于精确实点线构型。在原始平面弱网的早期构型里，直线关联允许非零误差，密度也未必有固定正下界。

<a id="select"></a>

## 2　选图、固定全局域、另行换图控制高度

按 1325 第 1 节的固定密度版本，先截去大度数，再选指数为 $3/5$ 的最优矩形作 $G$。在原母数下，两侧规模、两个方向度数和关联数都有依赖 $\Delta$ 的固定上下倍数，并满足该篇式 (1)。未删所选顶点之间的任何指定关联。取 $G$ 的任意实单射实现。按其自己的规模，密度仍有固定正下界，较小度标度至少 $c_\Delta a$。用 1316 在此实现里取正比例固定域子表，再由 1330 引理 2 的域传播（或 1317 第 4 节）得到**整个** $G$ 可用同一 $K_\Delta$ 表示。此步只需 $a$ 充分大。

以下先固定这样一份 $K_\Delta$ 表示，所有后续换图可选为 $K_\Delta$ 上的变换。在子表上找到其他域中的低高度标架时，只需其交比的绝对高度界。因为原图已在 $K_\Delta$ 中，这些交比也属于 $K_\Delta$。绝对高度不随计算它的数域改变。若需要把一组低高度点换回 $K_\Delta$，用其中四个一般位置点定标架。新的坐标只经常数次有理运算，且在原 $K_\Delta$ 表示上由同四点给出。

<a id="recur"></a>

## 3　一次降规模的成本

令 $U=\lceil(\log(2m))^{2400}\rceil$。用 1316 的两次切分，均以 $U$ 作局部度。在这一步以实际 $G$ 的较大侧作点，若实际两侧顺序与母表相反，则交换。实际两标度与 $m,a$ 各在常数倍内，其中较大者记为 $M$、较小者为 $b$。由 (1)，充分大时 $b\ge U$。相对密度有只依赖 $\Delta$ 的下界，冲突常数可选为只依赖 $\Delta$ 的常数。

与 1316 第 2 节相同，保留小表中至少固定比例的总关联，各张保留小表两侧数在 $c_\Delta U^3$ 与 $C_\Delta U^3$ 之间、关联数至少 $c_\Delta U^4$。对每张小表应用第 2 节的图选择。小表密度下界可统一取 $\Delta'>0$，只依赖 $\Delta$。每个所选小图的母尺度 $m'$ 满足
$$
                  c_\Delta U\le m'\le C_\Delta U,\qquad
                  a'\ge c_\Delta U.                               \tag{4}
$$
故小图再次满足 (1)。对每个小图假设已有 $\mathcal H\le W$ 的某一共同标架，$W\ge1$ 可取全部小图所需上界中的最大值。删去所有高度超过 $4W$ 的顶点，每张至少保留四分之三的关联。该步骤仅取每张小表的**一份**子表。所留关联在同行上的任意交比高度至多 $C W$，因为交比为四个二阶子式的比积，任选一对在本行独立的坐标分量即可。

接下来第一次合并。按 1316 第 4 节舍去边少的原块而仍保留固定正比例的关联。每个剩余原块用两侧上界 $\lceil C_\Delta U^2 b\rceil,\lceil C_\Delta U b^2\rceil$ 填充，点侧较小，相对密度有固定正下界。每条行的全部现存关联只来自一张小表，故该行的交比高度均至多 $C W$。再按 1325 第 1 节选一份临界子图。其母标度分别与 $U,b$ 相差常数倍。取
$$
                              S=U^{9/10}.
$$
它至少为该块较大标度的 $\log(2\,\cdot)$ 的 $2048$ 次幂，因为 $2400\cdot 9/10=2160>2048$，又小于其较小标度。用 1330 定理 1，得到每块同一标架，$\mathcal H\le C_\Delta U^{12}W$。再次删除超过这个上界四倍的高顶点，仍有固定比例的总关联。这里每个达标块原本至多 $O_\Delta(U^2 b^2)$ 条关联，所以在每个块内各取 $\Omega_\Delta(U^2 b^2)$ 条已足够。

现在每个原点只归一个原块。它的全部存活线束交比高度至多 $C_\Delta U^{12}W$。把这些关联组成一张转置表，以原 $G$ 两侧数为上界。按 1325 再取临界子图，较小侧为点，使用同一个 $S$ 再用 1330。得到一份共同标架，$\mathcal H\le C_\Delta U^{24}W$。按高度删去至多四分之一的关联，剩下顶点皆在此预算的四倍内。换回原平面采用逆转置，交换点和线不改其齐次向量的高度。由于保留了正比例的关联，所得低高度对象在原 $G$ 上的度数质量有固定正下界。按 1330 引理 2 把高度传回全图，得到
$$
                        \mathcal H(G)\le C_\Delta U^{24}W.        \tag{5}
$$
每次使用同一符号 $C_\Delta$ 允许放大只依赖密度的常数。所有临界表在两次调用中都有固定密度，且 $S$ 趋于无穷。需要的一致性也可用逐项选取例外块证明。

<a id="base"></a>

## 4　三次降规模后直接估计实刚性方程

用 (5) 共三次。每次的密度下界只依赖前一次的密度下界，次数固定。记 $m_0=m$，各层用到的 $U_j=\lceil(\log(2m_j))^{2400}\rceil$ 及 $m_{j+1}=\Theta_\Delta(U_j)$，$0\le j\le2$。允许每层按最坏子表计。最后 $m_3=O_\Delta((\log\log\log m)^{2400})$，最小标度亦趋于无穷。

在末层的临界图上用 982 定理 1，取一个正比例实刚性子表。固定一般位置四点标架，选满秩正方关联方程组，变量数至多 $O_\Delta(m_3^3)$，各式的次数及系数和有绝对上界。方阵的选择和标架存在性见 1323 第 7 节。由 1306，归一坐标的次数及整系数定义式对数高度至多 $\exp(O_\Delta(m_3^3))$。这也控制其绝对对数高度，允许放大指数中的常数。直接地，若整系数多项式的系数绝对值至多 $H$，任一根在每个无穷处模至多 $1+H$，有限处模至多首项系数绝对值的倒数，故根的 $h_0\le2\log(2H)$。向量高度由各分量高度之和加固定常数控制。再用 1330 引理 2 的固定比例版本，将该估计传回末层整图。由此 (5) 三次给
$$
       \mathcal H(G)
           \le C_\Delta(U_0U_1U_2)^{24}
                         \exp(C_\Delta m_3^3)
           \le (\log(2m))^{57600+o(1)}.
$$
最后一步用 $m_3^3=O_\Delta((\log\log\log m)^{7200})=o(\log\log m)$。因此 (2) 成立。末层的真实输入已可用 $K_\Delta$ 表示，用它自身四点定标架的坐标也在该域内，故回传高度与第 2 节的域保证一致。

<a id="maximum"></a>

## 5　把平均高度传到每个顶点

在 (2) 的标架中，设 $x(t),y(t)$ 为两侧高度高于 $t$ 的顶点占各自母侧数的比例。每个高于 $2t$ 的顶点最多有一个邻居高度不超过 $t$。由固定倍数下界的最小度与绝对关联上界，写 $z(t)=\max(x(t),y(t))$，有
$$
                      z(2t)\le C_\Delta(z(t)^2+z(t)/a).           \tag{6}
$$
例如点侧，邻边数至少 $c_\Delta x(2t) I$（略去每点至多一条）。上界为 $C I((x(2t)y(t))^{2/3}+x(2t)/a+y(t)/a)$，吸收第一侧的线性项，再分别解其余两项即可。

以足够大的固定倍数 $t_0=C_\Delta(\log(2m))^{59000}$ 起步，(2) 给 $z(t_0)\le1/(4C_\Delta)$，这里右侧用 (6) 的常数。只要 $z\ge1/a$，$2C_\Delta z$ 在每轮后至多为此前的平方。因此至多 $\log_2\log(2m)+O_\Delta(1)$ 轮就低于 $1/a$。后来每轮至多乘 $2C_\Delta/a$。若 $a\ge m^\kappa$，再经 $O_\kappa(1)$ 轮即小于 $1/(2m^3)$，所有顶点均已计入。阈值总共至多多乘 $O_{\Delta,\kappa}(\log(2m))$，故有 (3)。

一般情形也得到最大高度上界 $(\log(2m))^{59002}\exp(O_\Delta(\log(2m)/\log a))$。若只取正比例对象则不需这项额外损失。

最后，在 $K_\Delta$ 中给定 $h_0(z)\le W$。取其首项正的本原整系数最小多项式，记次数为 $d$。乘积公式和各处多项式的 Gauss 范数给出系数绝对值至多 $2^d\exp(dW)$。确实无穷处用根的基本对称式，有限处由本原性和 Gauss 范数乘法知首项系数的对数由全部共轭根的有限处正对数给出。Gauss 范数乘法只需将两个多项式分别除以最大模的系数后在剩余域中相乘，不会得到零多项式。归一坐标的标量高度至多相应射影高度，$d\le[K_\Delta:\mathbb Q]$。这证明位数说法。$\square$

<a id="english"></a>

## English proof

Put $I=(NJ)^{2/3}$ and write $a,m$ for the smaller and larger of $I/N,I/J$. For fixed $\Delta>0$ assume at least $\Delta I$ prescribed real point-line incidences and $a\ge(\log(2m))^{2500}$. A graph-selected induced subtable retaining positive fractions of both sides and of the incidence scale has the following property. Every real realization normalizes over a fixed number field depending only on $\Delta$, with total degree-weighted mean logarithmic height at most $(\log(2m))^{59000}$ as in (2). If $a\ge m^\kappa$ for fixed $\kappa>0$, the maximum height is at most $(\log(2m))^{60000}$ in the same frame. All exponents are deliberately loose.

Use the fixed-density trimming and maximizing rectangle of 1325. For any real realization of this graph $G$, apply 1316 inside it and propagate field membership by 1330. Thus $G$ is representable over $K_\Delta$. Take this representation throughout. Cross-ratios have intrinsic absolute heights, so a low-height frame on a subtable bounds their heights in every frame. If needed, reframe using four of its actual points to return to the original field at constant height cost.

Take $U=\lceil(\log(2m))^{2400}\rceil$. Cut as in 1316 with local degree $U$ in both directions, orienting the larger class of $G$ as points. The actual scales $M,b$ of $G$ are within fixed factors of $m,a$. After the two cuts and the small-table threshold, a positive fraction of all edges is in tables of both sizes comparable to $U^3$ and counts at least $c_\Delta U^4$. Select a critical graph by 1325 in each. The new parent scales are comparable to $U$ and satisfy (1) anew. Suppose each selected graph admits a frame with mean height at most $W\ge1$. Dropping vertices above $4W$ retains at least three quarters of the edges. Each surviving row cross-ratio has height $O(W)$ by minors.

In each first block retaining at least $c_\Delta U^2 b^2$ edges, pad to $\lceil C_\Delta U^2 b\rceil,\lceil C_\Delta U b^2\rceil$ as in 1316. The entire surviving row belongs to one small table. Select by 1325, then use 1330 with $S=U^{9/10}$, since $2160>2048$. This gives mean height at most $C_\Delta U^{12}W$ per block. Remove vertices above four times that bound. A positive fraction of all edges remains, since the original count of each block was $O_\Delta(U^2 b^2)$. Each point belongs to one first block, so all surviving pencil cross-ratios have height at most $C_\Delta U^{12}W$. Transpose, select by 1325 and apply 1330 again with the same $S$. This gives mean height at most $C_\Delta U^{24}W$. Retain a positive fraction below four times this bound. Dualize back and propagate by Lemma 2 of 1330 with fixed starting fraction, obtaining (5) on all of $G$.

Iterate (5) three times. Density constants remain fixed. With $m_{j+1}=\Theta_\Delta(U_j)$ where $U_j=\lceil(\log(2m_j))^{2400}\rceil$, one ends at $m_3=O_\Delta((\log\log\log m)^{2400})$. Apply the real rigidity input 982 there to get a positive fraction forming a regular system after fixing a frame, as in Section 7 of 1323. There are $O_\Delta(m_3^3)$ variables. By 1306 the log coefficient heights of defining polynomials are at most $\exp(O_\Delta(m_3^3))$, which also bounds the absolute logarithmic heights up to a constant by the local root bounds. Use 1330 to propagate to the entire terminal graph. Thus the starting mean is at most $C_\Delta(U_0U_1U_2)^{24}\exp(C_\Delta m_3^3)=(\log(2m))^{57600+o(1)}$ as an upper bound. This proves (2).

Each vertex above $2t$ has at most one neighbor of height at most $t$. The incidence theorem and the minimum degrees give (6) for the maximum of the two tail fractions. Start above a sufficiently large multiple of the mean bound so the fraction is at most $1/(4C_\Delta)$. The normalized fraction then squares until below $1/a$, after at most $\log_2\log(2m)+O_\Delta(1)$ rounds. Each further round costs a factor at most $2C_\Delta/a$ in tail size. If $a\ge m^\kappa$ another $O_\kappa(1)$ rounds exhaust both sides. Otherwise retain the positive fraction of bounded height by the mean bound. The degree of every normalized coordinate is bounded by the field degree. Its primitive minimal polynomial has coefficients bounded by $2^d\exp(dh_0(z))$ in degree $d$, by the elementary symmetric functions at infinity and multiplicativity of the Gauss norm at finite places. Hence the bit lengths are polylogarithmic. $\square$
