# 1257　删位置时保留任意指定元组，末列还带一个有界顶点数的多边形

2026-12-24 UTC · 手册第 2 问 · [删位置](278_a_sharp_threshold_for_convex_sections_of_transversals.md#iterate) · [三维删行](277_slicing_spatial_weak_nets_by_a_plane.md#array) · [English proof](#english)

<a id="main"></a>

## 1　保留的是原来指定的关联数

固定 $d\ge3$，$t=d-1$，在 $\mathbb R^d$ 中预给一个仿射二维平面 $H$。用满秩仿射投影 $\pi$ 表示 $H=\pi^{-1}(0)$，投影空间维数为 $t-1$。称 $t$ 元组横截，若投影仿射无关且其单形内部含零。其凸包与 $H$ 的唯一交点记为 $z$。有 $t$ 张非空有限标号表 $S_i$，允许相同。给定 $H$ 上任意凸集 $D$。

**引理 1。** 任意指定密度至少 $\delta>0$ 的一批原元组 $\mathcal A\subseteq\prod_i S_i$，其中每项均横截且 $z\in D$。存在一个末位置、其标号子表 $B$，及其余 $t-1$ 个位置组成的实元组空间中的有界复杂度半代数集 $U$。按末位置写元组为 $(a,b)$，有

1. $\mathcal A\cap(U\times B)$ 在原直积上的密度至少 $c_d\delta^{C_d}$；
2. 每个 $b\in B$ 有一个凸多边形 $D_b\subseteq D$，至多 $C_d$ 个顶点，允许退化，且**每个实元组** $a\in U$ 均与 $b$ 横截并满足 $z(a,b)\in D_b$。

$U$ 的符号个数与次数仅依赖 $d$，与 $\delta$ 无关。$D_b$ 可以逐列不同。第 1 条允许初始标记完全任意，无需其本身可由有界复杂度描述。

<a id="proof"></a>

## 2　证明

沿 [278 第 3 节](278_a_sharp_threshold_for_convex_sections_of_transversals.md#iterate)，维护实变量的半代数条件 $E$ 及剩余离散位置 $J$ 上的关系 $G$。每轮用 $\eta$ 表示**同时满足 $E,G$ 且属于原 $\mathcal A$** 的元组密度。开始时 $J$ 为全部位置，$G=\mathcal A$，$E$ 要求横截。另为每个 $x_J\in G$ 维护一个依赖于 $x_J$ 的至多 $L$ 点表 $V_{x_J}\subset D$。只要 $E(x)$ 成立，就有
$$
                    z(x)\in\operatorname{conv} V_{x_J}
$$
对已放大的变量取任意实值都成立。初始 $L=1$，用原截点。

当 $|J|\ge2$，选其中两位置，各有放回独立抽 $m$ 个标号，其他位置各抽一个。以至少 $\eta^{m^2}$ 的概率，全部 $m^2$ 个组合都满足 $E,G$ **及原标记**，由两次 Jensen 不等式。$m$ 只依赖 $d$，由 [278 引理 3](278_a_sharp_threshold_for_convex_sections_of_transversals.md#deletion) 取到足够大，保证在这样的表内至少一半能删去某个变化位置的当前标号，即原截点在删后余表的截点凸包内。用交换性和两个位置的平均，指定两端末项并固定一个可删位置 $i$，概率仍至少 $\eta^{m^2}/4$。再固定两张表各自的前 $m-1$ 个参考项，保留这个下界。

将 $i$ 从 $J$ 去掉。新离散条件要求删后余表各项的旧离散部分分别在旧 $G$ 中。新实条件要求横截、余表每一项满足旧实条件、当前截点落在余表截点的凸包内。新表 $V$ 取余表每一项的旧 $V$ 的并。因为余表不再用位置 $i$ 的变量，且原先放大的变量都不会出现在旧 $V$ 下标中，新的 $V$ 仍只依赖剩下的离散位置。长度至多乘 $m^2$。新联合条件仍保有至少 $\eta^{m^2}/4$ 的原标记元组。新条件对其他实元组的有效性只用凸性，无须它们也有原标记。上述实条件可用定阶行列式和至多三个截点的凸组合测试给出。

只剩一个离散位置时，用 [278 第 4 节](278_a_sharp_threshold_for_convex_sections_of_transversals.md#cut) 的单项式提升分块。将所有已放大位置一起作行，以当前 $\eta$ 取切割，丢掉测试超平面严格跨过块的列。损失的原标记元组比例至多 $\eta/2$。在 $\eta^{-O_d(1)}$ 个相对开单形中，取保留原标记最多的一块，令 $U$ 为其原像，$B$ 为完全有效的列。把每列的 $V_b$ 取凸包即得 $D_b$。轮数固定，故常数与密度的依赖如所述。$\square$

<a id="english"></a>

## English proof

Fix a two-dimensional affine section $H$ in dimension $d\ge3$, and $t=d-1$ finite nonempty lists. Transversality means that the images in the quotient by $H$ are affinely independent and contain the origin in the interior of their simplex. Let $z$ be the crossing point. Mark any fraction $\delta$ of the full product such that marked tuples are transverse and their crossings lie in a planar convex $D\subset H$.

We can choose a last position with sublist $B$, and a semialgebraic region $U$ on all other positions, such that $U\times B$ contains a fraction at least $c_d\delta^{C_d}$ of the original product in **marked** tuples. For each $b\in B$ there is a polygon $D_b\subseteq D$ of at most $C_d$ vertices, possibly degenerate, containing $z(a,b)$ for every real $a\in U$, with transversality throughout. The complexity of $U$ depends only on $d$.

In [278 §3](278_a_sharp_threshold_for_convex_sections_of_transversals.md#iterate) maintain a semialgebraic test $E$ on the full tuple and a relation $G$ on the remaining discrete positions $J$. Count only the density $\eta$ satisfying both tests **and** the original mark. Additionally associate to each discrete tuple in $G$ a bounded list $V_{x_J}\subset D$ whose hull contains the crossing for all real enlarged positions satisfying $E$. Initially $G$ is the marked relation, $E$ requires transversality and $V$ consists of the crossing.

While at least two positions remain, sample $m$ independent labels with replacement at each of two remaining positions and one label elsewhere. By Jensen the whole square satisfies both tests and the original mark with probability at least $\eta^{m^2}$. By [278 Lemma 3](278_a_sharp_threshold_for_convex_sections_of_transversals.md#deletion) a fixed sufficiently large $m=m(d)$ guarantees deletability in one of those positions for at least half the square. By exchangeability choose the last pair and one deletion position $i$, then fix the earlier $m-1$ references in each list, retaining probability at least $\eta^{m^2}/4$.

Remove $i$ from $J$. Require old $G$ for the discrete parts of all surviving entries. The new real test requires transversality, the old real test on each survivor and membership of the current crossing in their convex hull. Take the union of the corresponding old lists $V$. It has grown by a factor at most $m^2$ and depends only on remaining discrete variables. The new tests retain at least $\eta^{m^2}/4$ marked density. Real validity uses convexity, without requiring a mark for new real values. The complexity is bounded by fixed-order determinants and planar Carathéodory.

With one discrete position left, apply the monomial cutting of [278 §4](278_a_sharp_threshold_for_convex_sections_of_transversals.md#cut) to the joint row variables at the current $\eta$. Dropping crossing columns loses at most $\eta/2$ of the whole product. Choose a relatively open simplex retaining the most marked entries among $\eta^{-O_d(1)}$ pieces. Its preimage gives $U$, the completely accepted columns give $B$, and $D_b=\operatorname{conv}V_b$. The bounded number of rounds gives all asserted dependencies. $\square$
