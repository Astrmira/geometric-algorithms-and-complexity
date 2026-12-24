# 1150　凸多胞体的线性四面体填充，每条直线只穿过对数只开单元

2026-12-24 UTC · [切割约定](151_handbook47_cuttings_and_exact_subdivisions.md) · [Dobkin–Kirkpatrick 的分层方法](https://dpd.cs.princeton.edu/Papers/DobkinKirkpatrick.pdf) · [English proof](#english)

<a id="main"></a>

## 1　填充要同时满足三条要求

**引理 1。** 每只满维紧凸三维多胞体 $P$，设有 $v$ 个顶点，可用至多 $C v$ 只闭四面体覆盖，内部两两不交，顶点全取自 $P$ 的顶点。每条直线同时满足
$$
       \#\{\Delta:\ell\cap\Delta^\circ\ne\varnothing\}
                                      \le C\log(2+v).             \tag{1}
$$
面数为 $f$ 时，右边可换成 $C'\log(2+f)$。不要求公共面的剖分相匹配。

以下用凸多胞体的低度独立集层次证明，特别说明为什么一条直线在一层只需常数次，不以查询时间代替所穿单元数。

<a id="delete"></a>

## 2　同层删去互不相邻的顶点

记当前顶点表为 $V$，仍记当前体为 $P$。保住四个仿射独立顶点。由平面图边数界，至少一半顶点度不超过 11。当 $|V|\ge16$ 时，除去四个保留点，贪心选一个度至多 11 的独立集 $I$，有 $|I|\ge |V|/48$。令
$$
        P'=\operatorname{conv}(V\setminus I),\qquad
        P_a=\operatorname{conv}(V\setminus\{a\})\quad(a\in I).
$$
有不交并
$$
                 P\setminus P'=\bigsqcup_{a\in I}(P\setminus P_a).
                                                                    \tag{2}
$$

先取 $x\in P\setminus P'$，取严格分开 $x$ 与 $P'$ 的一般线性函数。高于 $P'$ 最大值的顶点非空且在棱图上连通。因为从非最高点总有严格上升的邻点，沿上升棱直达唯一最高点。这个事实也可由在该顶点的切锥由邻边射线生成直接得到。所取顶点都在独立集内，故只有一个 $a$，因而 $x\notin P_a$。

对单独删去的 $a$，有
$$
          P\setminus P_a\subseteq
                    \operatorname{conv}(\{a\}\cup N(a)),
$$
$N(a)$ 为原邻点。确实写 $x-a=\sum_{w\in N(a)}t_w(w-a)$，$t_w\ge0$。取线性函数使 $x$ 严格高于 $P_a$。若 $\sum t_w\ge1$，则 $x$ 的值至多为邻点的最大值，矛盾。因此 $x$ 在所述凸包内。该凸包对每个其他 $b\in I$ 都包含在 $P_b$ 内，给出 (2) 的不交性。

<a id="fill"></a>

## 3　每个角只用常数只四面体

把 $P_a$ 中从 $a$ 严格可见的各面按原顶点三角化，向 $a$ 作锥。这里指面的支撑平面严格分开 $a$ 和 $P_a$ 的开内部。每张这样的面只用 $N(a)$ 的点。事实上在其外法向的线性函数下，面上每个顶点在原体中有更高邻点，而比它高的顶点只有 $a$。故形成的四面体数有绝对常数界。它们的开部不交且位于 $P\setminus P_a$，覆盖该部分的闭包，可沿从 $a$ 射向 $P_a$ 的射线看首次接触。沿支撑平面走的极限点取闭包即可。

继续递归 $P'$，小于 16 个顶点时从一个顶点向不含它的诸面作锥即可。总数线性，所有顶点均来自初始 $P$。对任一直线，$(P\setminus P')\cap\ell$ 至多为两个连通区间。由 (2) 各部分在 $P$ 中相对开且互不交，一个区间只落入一处被删的角。故每层所穿开四面体数有绝对上界，层数为 $O(\log(2+v))$。Euler 公式给 $v\le 2f-4$。$\square$

<a id="english"></a>

## English proof

Use the bounded-degree independent sets of a Dobkin–Kirkpatrick hierarchy. Protect four affinely independent vertices. As long as there are at least sixteen vertices, a greedy independent set of vertices of degree at most eleven removes at least a forty-eighth of them. A strict separator from the retained hull exposes vertices inducing a connected upper part of the edge graph, hence just one removed vertex. Its cap lies in the hull of that vertex and its neighbours. Indeed a positive combination of the incident edge vectors representing a point above the remaining vertices has coefficient sum less than one. Thus the removed caps are disjoint.

Cone to the strictly visible facets following a single removal. Their vertices are all neighbours of the removed vertex, by linear ascent along an edge. This costs constantly many tetrahedra per removal with no new vertices. The difference between two successive nested convex bodies meets a line in at most two intervals. Each interval lies in a single cap because the caps are relatively open and disjoint. This proves (1), with linear total size.
