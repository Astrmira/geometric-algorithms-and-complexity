# 714　用相反一端的极值复用次数替代两向退回高度

2026-12-19 · [English proof](#english) · [退回量](692_replacing_the_positive_end_by_either_extreme_of_the_column.md#main) · [任意路径旧界](709_no_extra_cost_for_group_crossings_or_repeated_rows_on_any_path.md#consequence) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [两树](711_clipping_two_independent_sweeps_at_a_shared_fold.md#order) · [原边](712_reading_one_moving_end_and_batching_backwards_by_powers_of_two.md#main) · [余项](713_crossing_and_short_edge_counts_for_clipped_batches.md#main)

<a id="main"></a>

## 1　只用整数端点的判据

取 633 的完整路径分支，允许 653 的初次有界截短。合并相邻同端列为块，$I_i=[a_i,b_i)$。先要求每条所取路径都有
$$
                         \min_i b_i-\max_i a_i\ge2.
$$
作 711 两树。上树节点 $X$ 取一个达到 $\max_{i\in X}a_i$ 的块 $j(X)$，下树取一个达到 $\min_{i\in X}b_i$ 的块。称为反端见证。它与本节点取走的中位块可以不同。两个方向分别计块，令
$$
 \begin{aligned}
 m_j&=\#\{X:j(X)=j\},\\
 Q_j&=\sum_{X:j(X)=j}\big(1+\log(1+\ell_X)\big),\\
 \mathcal U&=\sum_j Q_j\log^3(2+Q_j).
 \end{aligned}                                                     \tag{1}
$$
$\ell_X$ 为本节点加入的新行数，根按 713 的中点计算。可在并列极值中任选指派，包括事后取最小的 $\mathcal U$。$P$ 是所有所取分支的边界小边总数。

**定理 1。** 各路径的余层连同中间部分有期望规模
$$
              \boxed{\displaystyle O(r^2+mp^3+\mathbb E\mathcal U)}       \tag{2}
$$
的三维切割，$p=r/n$，$m$ 是实际三重交数。开内部不交、避开 $L$，每只至多遇到 $n/r$ 张原输入。特别地，只要对某个固定 $\delta>0$ 有
$$
                         \sum_j m_j^{1+\delta}=O(P),              \tag{3}
$$
就达到 $O(r^2+mp^3)$。无需限制退回行数、行通过的块数、两端跳幅或原块宽度。不同分支仍可分别用本篇或 709。

<a id="proof"></a>

## 2　证明

对 713 的每张完整图用 710 式 (1)。批末图的原边项用 712，非根改端图由 $Y_X(s_X,d)\subseteq Y_X(s_X,t_X)$ 也用 712。原边项的立方和期望为 $O(N)$，$N=r^2+mp^3$。

沿增长方向，每批末行端用该行的外露单位所对的已删单格。每条新行仅有一次。非根的进入端用紧邻的父中位块在该侧的端线，每个取走的块只有两侧。故这些端价按有界重数计入 710。

反向则用块 $j(X)$ 的一个端线记录，固定取它最左原列的一侧。由 711，其整列覆盖所需行区间。即使作图时的实际降面只占 $f$ 的另一侧，710 的估计仍可用于完整图。每节点所列图数至多 $C(1+\log(1+\ell_X))$。设所用端价为 $C_j$，则
$$
      \mathbb E\sum_{V\in\mathcal V}\omega(V)^3
                 \le C N+C\,\mathbb E\sum_j Q_j C_j^3.
$$
在 $C_j=(2/c)\log(2+Q_j)$ 处分开，上半用 $Q_j\le e^{c C_j/2}$，下半直接取界。端价的指数和由 710 支付，代入 713 即得 (2)。

若 $m_j>0$，令 $L_j=\sum_{X:j(X)=j}\ell_X$。凹性给
$$
             Q_j\le m_j\big(1+\log(1+L_j/m_j)\big).
$$
记 $u=1+\log(1+L_j/m_j)$，于是
$$
  Q_j\log^3(2+Q_j)\le C m_j (u^2+\log^6(2+m_j))
                      \le C_\delta (L_j+m_j^{1+\delta}).
$$
第一步用 $\log(2+m_j u)\le\log(2+m_j)+\log u$、
$u\log^3 u=O(u^2)$ 和平方和。由 711，$\sum_j L_j=O(P)$ 且 $\mathbb E P=O(N)$。得 (3) 的结论。$\square$

<a id="examples"></a>

## 3　区间模型中的两个方向

取 $s\ge2$，从左到右五块为
$$
    [0,4s),\quad [-2s,5s),\quad [-3s,7s),\quad [-s,6s),
                                           \quad [0,4s).
$$
中块宽 $s$ 条原列，余块各一条。$P=\Theta(s)$，每端最多作五个节点的反端见证，故 (3) 成立。对每个 $0<f<4s$，中块上下两条相邻行都能走到整条路径两端，692 的两向退回量都是 $3s$。所以 709 式 (3) 中的逐块均匀退回项至少为 $\Omega(s^3)$。而且第二、四块之间有 657 式 (1) 的两缺角阵，高度参数 $6s$，中间宽度 $s$。任意预定的两向固定截短都不能在全族中去掉它。

反过来，$I_i=[i,4s+i)$，$0\le i\le s$，原列各一条。上树每次取走最左块，反端见证总是最右块。于是 $\mathcal U=\Omega(s\log^3 s)$，而 692 的 $\eta$ 恒零，$D_\rho\le(s+1)/(4s)$，709 已有目标阶。

这两个比较只涉及区间条件。没有断言所有这些表都在某次抽样中出现。一般路径未必有公共线。即使有，若同一个反端见证持续很久且向两边的退回量又都很大，(2) 与 709 仍不能推出一般目标阶。

<a id="check"></a>

## 4　有限复算

[有理数及整数复算](../experiments/verify_clipped_extremal_sweeps.py)枚举 23,436 条路径的双向树，检查 269,532 个节点，含 79,680 个空批和 95,934 次严格改变反端。再对 20 份有理屋面取公共细分，在 14,892 个顶点逐点比较新旧图，并核对裁开两半后的体积。位置表另查 25,936 份，长度取到 $2^{50}+1$。这些检验涉及有限的次序及几何恒等式。

<a id="english"></a>

## English proof

Consider whole path components after the optional bounded trim and coalescing equal consecutive intervals $[a_i,b_i)$. Assume $\min b_i-\max a_i\ge2$ on each path. Use the trees of Note 711 and midpoint of Note 713. At each upper node choose a block $j(X)$ attaining the maximum lower end. At each lower node choose a minimizer of the upper end. Count blocks separately by direction and let
$$
 m_j=\#\{X:j(X)=j\},\quad
 Q_j=\sum_{X:j(X)=j}(1+\log(1+\ell_X)),\qquad
 \mathcal U=\sum_j Q_j\log^3(2+Q_j).
$$
Ties may be optimized. For $p=r/n$, $N=r^2+mp^3$ with $m$ the actual triple count, the expected cost of the residual layers and middle parts is $O(N+\mathbb E\mathcal U)$. Open interiors are disjoint, avoid $L$, and meet at most $1/p$ inputs. In particular the target bound holds whenever $\sum_j m_j^{1+\delta}=O(P)$ for a fixed $\delta>0$, where $P$ counts boundary units.

Apply Note 710 to all full graphs in Note 713. Their edge costs have total expected cubes $O(N)$ by Note 712 and containment of each entrance layer in its terminal layer. In the growing direction each batch end uses the opposing singleton of its last row. Every new row is used once. An entrance uses the adjacent parent stop on that side, at most twice per removed block. In the opposite direction use a fixed end record of the leftmost column of $j(X)$. The full graph is available even on the other side of the clip. Each node produces $O(1+\log(1+\ell_X))$ graphs. Thus, with the prices of Note 710, the remaining expected sum of cubes is at most $O(N+\mathbb E\sum_j Q_j C_j^3)$. Split at $C_j=(2/c)\log(2+Q_j)$ and use the summable exponential moments. Note 713 proves the stated bound.

For $m_j>0$ write $L_j=\sum_{j(X)=j}\ell_X$, $u=1+\log(1+L_j/m_j)$. Concavity gives $Q_j\le m_j u$. Since $u\log^3 u=O(u^2)$,
$$
 Q_j\log^3(2+Q_j)\le C m_j(u^2+\log^6(2+m_j))
                           \le C_\delta(L_j+m_j^{1+\delta}).
$$
Sum using $\sum L_j=O(P)$ from Note 711.

For the five intervals $[0,4s),[-2s,5s),[-3s,7s),[-s,6s),[0,4s)$ give the middle block width $s$ and all others width one. Then $P=\Theta(s)$ and every multiplicity is at most five. Both escape losses at the middle block equal $3s$ on all $0<f<4s$, giving a uniform averaged cubic term of order at least $s^3$ in Note 709. The second and fourth blocks also bound a two-missing-corner array of Note 657 with parameters $6s,s$. Conversely, for the width-one intervals $[i,4s+i)$, $0\le i\le s$, the rightmost block witnesses every upper node, giving $\mathcal U=\Omega(s\log^3 s)$, whereas Note 709 applies with zero escape loss and bounded row density. These are comparisons of integer criteria. Realizability of arbitrary interval tables is not assumed. Long reuse together with large escape losses remains outside this conclusion.

### 4. Finite checks

[The exact check](../experiments/verify_clipped_extremal_sweeps.py) traverses both trees on 23,436 paths and tests 269,532 nodes, including 79,680 empty batches and 95,934 strict changes of the opposite end. It compares the old and new graphs at 14,892 vertices of common subdivisions of 20 rational roofs and checks volumes after clipping. It also tests 25,936 position lists at lengths up to $2^{50}+1$. These checks concern finite order and geometric identities.
