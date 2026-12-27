# 1827　每个点另选中心，近似直行的斜率差仍只有短清单

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [共同间距](494_a_common_scale_or_a_prescribed_order_of_projected_gaps.md#main) · [逐点曲率规则](1828_piercing_with_local_algebraic_curvature_rules_and_no_common_curve_family.md#main) · [核验](../experiments/handbook_20261223/slope_scales_and_local_curvature.py) · [English proof](#english)

<a id="main"></a>

有限标号有正质量 $\mu_p$，总质量至多一。每个标号任给三个实数 $X_p,Y_p,c_p$，最后一个为本点的中心。对任意一行 $S$，要求行内 $X$ 互异，存在 $s\in\mathbb R,\ e\ge0$ 使所有割线斜率满足
$$
                \left|\frac{Y_p-Y_q}{X_p-X_q}-s\right|\le e
                    \qquad(p,q\in S,\ p\ne q).                    \tag{1}
$$
$s,e$ 均可逐行指定。写 $[z]_2=\lfloor\log_2 |z|\rfloor$，只对非零数使用。

**定理 1。** 给定 $0<\rho\le1/2$，令
$$
   h=\lceil\log_2(4/\rho)\rceil,\quad \tau=\rho/(4h),\quad
             0<\sigma<1,\quad H\ge2 .
$$
若 $\max_p\mu_p\le\sigma$ 且
$$
                 \sigma\,2^{12\log_2(1/\sigma)/\log_2 H}\le\tau,       \tag{2}
$$
可以事先给每个标号一张整数表 $J_p$，满足
$$
                |J_p|\ll h H^2\log^2(2/\sigma).
$$
对每一行均能略去至多 $\rho$ 的质量，剩余每个满足 $s\ne c_p,\ |s-c_p|\ge8e$ 的标号都有
$$
                                 [s-c_p]_2\in J_p .                 \tag{3}
$$
表同时适用于任意多行，行数和斜率跨度均不入界。行在平面上可以近似为直线。$e=0$ 时只跳过零差值。

例如令 $l=\log_2(2/\tau)$，取
$$
                 H=2^{48\sqrt l},\qquad
                    \sigma=\tau\,2^{-4\sqrt l}.                    \tag{4}
$$
则 (2) 成立，表长及 $\rho/\sigma$ 均为 $\exp O(\sqrt{\log(2/\rho)})$。若 $\max_p\mu_p\le\rho^{1+\eta}$，$\eta>0$ 固定，$\rho$ 充分小，可取 $\sigma=\rho^{1+\eta}$ 及仅依赖 $\eta$ 的大常数 $H$，表长 $O_\eta(\log^3(2/\rho))$。

## 1　两坐标同时可读，例外质量可指定

固定两个实坐标 $Z_1,Z_2$。给每个 $p,j$ 记下如下二进半径 $r=2^i$。写 $B(r)$ 为全表中 $|Z_j-Z_j(p)|\le r$ 的标号，要求
$$
    \mu(B(4r))\ge\sigma,\qquad
    \mu(B(4r))\ge (1+1/H)\mu(B(r/8)).                              \tag{5}
$$
按 $i$ 模五分类，同类先后两个半径的外、内球嵌套。每类从首次记录起只能再增长 $\log_{1+1/H}(1/\sigma)$ 次。每份表长 $O(H\log(2/\sigma))$。

考虑任一子表，各项有互异实参数 $t$，且对于 $j=1,2$ 及行内任意一对，
$$
          \lambda_j|\Delta t|\le|\Delta Z_j|\le 2\lambda_j|\Delta t|,
                        \qquad\lambda_j>0.                          \tag{6}
$$
除去至多 $\tau$ 的质量，每项都有一个 $D>0$，使两份表中分别有
$$
                         r_j\in[\lambda_jD,2\lambda_jD).             \tag{7}
$$
$D$ 随项而变。这里加强了 [494](494_a_common_scale_or_a_prescribed_order_of_projected_gaps.md#main) 中同时读取的分支，代价是放宽表长。

**证明。** 只在找不到 (7) 的项上建树。质量至多 $\sigma$ 时停止，否则至少有两项，记当前参数跨度为 $D$。等分参数区间为 64 段，边界只分给一个孩子，不取空孩子。对每一坐标，附上全表中落在当前坐标极值区间向两侧各放宽 $8\lambda_jD$ 后的质量 $M_j$。两项质量沿树均不增。

对任一孩子，取距其参数区间较远的父参数端点 $p$，距离至少 $(1-1/64)D/2$。取 (7) 的两个唯一二进值。因 $p$ 在坏表，至少一个坐标 $j$ 未记这个值。半径 $4r_j$ 的球含当前整张子表，质量大于 $\sigma$，故是 (5) 后一条件失败。此球包含孩子的整个放宽区间，因为 $2\lambda_j D+8\lambda_jD/64<4r_j$。它本身也落在父亲的放宽区间内。孩子在该坐标上的跨度至多 $2\lambda_j D/64$，不可能分居 $Z_j(p)$ 两侧。孩子放宽后仍与半径 $r_j/8$ 的球不交，因为
$$
                       (1-1/64)/2-8/64>1/4 .
$$
于是孩子的 $M_j$ 至多为父亲的 $1/H$。

取 $u=6/\log_2 H$，由 (2) 有 $0<2u<1$。每个孩子的 $(M_1M_2)^u$ 至多为父亲的 $1/64$，故全体叶子的该量之和至多一。叶子自身的质量 $w$ 同时不超过 $\sigma,M_1,M_2$，于是
$$
                  w\le \sigma^{1-2u}(M_1M_2)^u .
$$
对所有叶子求和即得 (2) 左侧的界。$\square$

## 2　把每点自己的中心换成整组共用的中心

按 $c_p$ 作加权中位数树。节点中位数为 $a$，等于 $a$ 的标号留在节点，另两侧分别递归，每个孩子质量至多一半。只做 $h$ 层。在每个节点对**全表**选坐标
$$
                              X,\quad Y-a X .
$$
该节点下每个 $p$ 收入下列整数并各向两边扩三档。

* 若 $a\ne c_p$，收入 $[a-c_p]_2$。
* 对该点在这两个坐标的 (5) 清单中的每对半径，收入 $\log_2(r_2/r_1)$。

这给出所述表长。固定一行，只沿 $s$ 的一条路径走。每层处理那些使 $a$ 位于 $s$ 和 $c_p$ 之间（含端点）的项。若 $s=a$，本层处理全部余项。处理后余下的项都在同一个孩子内，走完 $h$ 层最多余 $2^{-h}$ 的质量。对需要证明 (3) 的项，
$$
                  |s-c_p|=|s-a|+|a-c_p|.
$$
若第二项不小于第一项，用第一种记录。否则 $|s-a|\ge |s-c_p|/2\ge4e$，且 $s\ne a$。此时用 $t=X$，两个坐标在整行满足 (6)，可取 $\lambda_1=1,\ \lambda_2=3|s-a|/4$。由 (7)，除去至多 $\tau$ 的质量，半径之比落在 $[3|s-a|/8,3|s-a|/2]$ 内，扩三档足够。每层至多付一次 $\tau$，总共 $2^{-h}+h\tau\le\rho$。$\square$

## 3　逐点一元多项式的任意根支

在精确直行上，每点可另给一个总次数至多 $d\ge1$ 的实多项式 $P_p(S,W)$。若在本次关联上某非零 $w$ 满足
$$
                 P_p(s,w)=0,\qquad P_p(s,W)\not\equiv0,            \tag{8}
$$
则事先可在 $p$ 登记
$$
                         O(d^4 h H^2\log^2(2/\sigma))              \tag{9}
$$
个档。这里定理 1 的参数按 $\rho/(2d^2)$ 代替 $\rho$ 选取。每行略去至多 $\rho$ 的质量后，在每个余点**所有**满足 (8) 的 $w$ 均有 $[w]_2$ 在清单中。系数表可以完全独立，也可在一行中逐次选择根。

将 $P_p$ 按 $W$ 展开，对各非零系数多项式在复数上分解。所有根的实部合计至多 $d(d+1)/2\le d^2$ 个，记为中心，空缺补零。逐序号使用定理 1 并取例外并集。若 $s$ 就是某个中心，直接记录该处非恒零方程的非零实根档，至多 $d^3$ 个。无中心时只需直接解常系数方程。

其余情形取离 $s$ 最近的中心 $a$，令 $r=|s-a|$。对任一复根 $b+ic$，
$$
       \tfrac12\max(r,|a-b|,|c|)
          \le |s-b-ic|\le 3\max(r,|a-b|,|c|).
$$
给定 $a,[r]_2$ 后，每个非零系数绝对值都能估到 $2^{O(d)}$ 倍以内。(8) 中最大项和次大项的绝对值比至多 $d$。枚举这一对不同的 $W$ 次数，取绝对值比并按次数差开方，只需 $O(d)$ 个相邻档。每对只须用这两项的系数来定义最近中心，至多 $2d$ 个，距离估计对这两项的根仍成立。若两系数均为常数则直接取其比。用 $O(d^2)$ 对次数、每对至多 $2d$ 个中心、每中心定理 1 的表长及每次 $O(d)$ 档，便得 (9)。$\square$

允许所求正数与 $|w|$ 相差 $K\ge1$ 倍以内，只须把表长再乘 $O(1+\log K)$。若采用 (1) 的近似行而非精确行，同一证明适用于 $s$ 与每个不同于它的实部相距至少 $8e$ 的关联。若有实部更近，定理 1 对这种差值没有断言。

---

<a id="english"></a>

# 1827　Slope scales about arbitrary site centres on approximately straight rows

A finite set of labels has positive masses $\mu_p$ of sum at most one and arbitrary real data $X_p,Y_p,c_p$. Each row $S$ has distinct $X$ and its own real $s$ and $e\ge0$ satisfying
$$
        |(Y_p-Y_q)/(X_p-X_q)-s|\le e\quad(p,q\in S,\ p\ne q).        \tag{1}
$$
For nonzero $z$ put $[z]_2=\lfloor\log_2|z|\rfloor$.

**Theorem 1.** Given $0<\rho\le1/2$, let $h=\lceil\log_2(4/\rho)\rceil,\ \tau=\rho/(4h)$. Take $0<\sigma<1,\ H\ge2$ with
$$
   \max_p\mu_p\le\sigma,\qquad
                \sigma\,2^{12\log_2(1/\sigma)/\log_2 H}\le\tau .      \tag{2}
$$
Each label can be assigned an integer list $J_p$ of size $O(hH^2\log^2(2/\sigma))$. After ignoring mass at most $\rho$ per row, all remaining labels with $s\ne c_p,\ |s-c_p|\ge8e$ satisfy
$$
                               [s-c_p]_2\in J_p .                    \tag{3}
$$
There is no bound on the number of rows or the spread of slopes. With $l=\log_2(2/\tau)$ one can take
$$
                 H=2^{48\sqrt l},\qquad\sigma=\tau\,2^{-4\sqrt l},     \tag{4}
$$
so the list length and $\rho/\sigma$ are both $\exp O(\sqrt{\log(2/\rho)})$. If all masses are at most $\rho^{1+\eta}$ for fixed $\eta>0$ and sufficiently small $\rho$, take $\sigma=\rho^{1+\eta}$ and a sufficiently large constant $H$ depending only on $\eta$. The list length becomes $O_\eta(\log^3(2/\rho))$.

**Two coordinates at one scale.** Fix two real coordinates $Z_1,Z_2$. For each $p,j$ record dyadic radii $r$ such that, with $B(r)$ denoting the labels of the full set within distance $r$ of $Z_j(p)$ in coordinate $j$,
$$
    \mu(B(4r))\ge\sigma,\qquad
    \mu(B(4r))\ge(1+1/H)\mu(B(r/8)).                                 \tag{5}
$$
Group exponents modulo five. In a group the outer ball at one recorded radius lies in the inner ball at the next. Each list has size $O(H\log(2/\sigma))$.

Consider any subset with distinct parameters $t$ and
$$
        \lambda_j|\Delta t|\le|\Delta Z_j|\le2\lambda_j|\Delta t|,
                              \qquad \lambda_j>0                     \tag{6}
$$
on all pairs, for $j=1,2$. Except for mass at most $\tau$, each label has some $D>0$ such that both lists contain radii
$$
                        r_j\in[\lambda_jD,2\lambda_jD).              \tag{7}
$$
This refines the simultaneous case of [494](494_a_common_scale_or_a_prescribed_order_of_projected_gaps.md#english) at the expense of list length.

Build a tree on the labels for which (7) fails. Stop at mass at most $\sigma$. Otherwise the parameter span $D$ is positive. Divide into 64 equal intervals, assigning boundaries uniquely. For each coordinate let $M_j$ be the mass of all labels in the coordinate range of the node extended by $8\lambda_jD$ in both directions. These masses are nonincreasing down the tree.

For each nonempty child take the farther parameter endpoint $p$ of the parent, at distance at least $(1-1/64)D/2$ from the child's parameter range. At least one of the two unique dyadic radii in (7) was missed there. The ball of radius $4r_j$ contains the parent labels, so the second inequality in (5) fails. This ball lies in the parent's extended interval and contains the child's extended interval since $2+8/64<4$. The child lies to one side of $Z_j(p)$ by (6) and its coordinate diameter bound $2\lambda_jD/64$. Its extended interval misses the ball of radius $r_j/8$ since $(1-1/64)/2-8/64>1/4$. Thus the child's $M_j$ is at most $1/H$ times the parent's.

Put $u=6/\log_2 H$. By (2), $0<2u<1$. Each child has at most $1/64$ of the parent's $(M_1M_2)^u$, so the leaf sum of this quantity is at most one. The mass $w$ of each leaf is bounded by all of $\sigma,M_1,M_2$ and hence by $\sigma^{1-2u}(M_1M_2)^u$. Summing gives (2)'s left side as claimed.

**A common centre at each step.** Build a weighted median tree on $c_p$. Keep the labels equal to the median $a$ at the node and recurse separately on both strict sides, each of at most half the mass. Use $h$ levels. At each node form (5) on the full set with coordinates $X,Y-aX$. For all labels of the node put $[a-c_p]_2$ when defined and $\log_2(r_2/r_1)$ for all pairs of recorded radii into $J_p$, in both cases also including the three neighbouring integers on either side.

Follow just the path of $s$ for a given row. At each node handle the labels for which $a$ lies between $s$ and $c_p$, endpoints included. When $a=s$ this handles all remaining labels. Otherwise any unhandled label continues in the same child as $s$. Here $|s-c_p|=|s-a|+|a-c_p|$. If the second term is at least the first use the first record. Otherwise $s\ne a,\ |s-a|\ge4e$ and (6) holds on the full row with $t=X,\ \lambda_1=1,\ \lambda_2=3|s-a|/4$. By (7), except for mass at most $\tau$, the ratio $r_2/r_1$ lies between $3|s-a|/8$ and $3|s-a|/2$. Three extra bins on either side suffice. Only one loss per level is needed, giving at most $2^{-h}+h\tau\le\rho$ in all. $\square$

**Algebraic branches at individual labels.** On exact rows give every label its own real polynomial $P_p(S,W)$ of total degree at most $d\ge1$. For each incidence allow any nonzero $w$ satisfying
$$
                   P_p(s,w)=0,\qquad P_p(s,W)\not\equiv0 .          \tag{8}
$$
With the parameters of Theorem 1 taken at $\rho/(2d^2)$ in place of $\rho$, each label has a list of
$$
                          O(d^4 hH^2\log^2(2/\sigma))                 \tag{9}
$$
bins. Outside mass $\rho$ per row, the list contains $[w]_2$ for **every** choice in (8).

Expand in $W$. Factor the nonzero coefficient polynomials over the complex numbers. Take the real parts of the roots as centres, at most $d(d+1)/2\le d^2$ per label. Pad unused slots by zero and apply Theorem 1 to each slot. Take the union of the exceptional sets. For $s$ equal to a centre, just solve the specialized equation if nonzero, at a cost of at most $d^3$ bins overall.

At any other $s$ take the two terms of greatest absolute value at the root in (8). Their magnitude ratio is at most $d$. For each candidate pair, use only the centres of these two coefficients, at most $2d$. If none exist, the coefficients are constant. Otherwise choose the nearest of these centres $a$ and put $r=|s-a|$. For any root $b+ic$ of the two coefficients,
$$
          \tfrac12\max(r,|a-b|,|c|)\le|s-b-ic|\le3\max(r,|a-b|,|c|).
$$
Knowing $a,[r]_2$ thus determines both coefficient magnitudes within factors $2^{O(d)}$. Comparing the two terms and taking the root of order the exponent difference costs $O(d)$ bins. There are $O(d^2)$ pairs, at most $2d$ candidate centres per pair and the list of Theorem 1 per centre. This proves (9). $\square$

A multiplicative slack $K\ge1$ in $|w|$ costs a factor $O(1+\log K)$ in list length. For approximate rows the same argument works when the distance from $s$ to every different real part is at least $8e$. There is no claim for smaller nonzero differences.
