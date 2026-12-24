# 1160　四维中两张三维面的凸包可由每线只穿过对数平方只的单形覆盖

2026-12-24 UTC · [独立集删角](1150_linear_size_tetrahedra_with_logarithmic_line_stabbing_inside_a_convex_polytope.md#delete) · [旧面间的弦](1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md#main) · [English proof](#english)

<a id="main"></a>

## 1　先分清覆盖与划分

**定理 1。** 设 $A,B$ 是四维空间中两只紧三维凸多胞体，分别有 $a,b$ 个顶点，$K=\operatorname{conv}(A\cup B)$ 满维。$K$ 可用 $O(ab)$ 只闭四维单形覆盖，所有单形包含在 $K$ 内，且对每条直线，同时有
$$
       \#\{\Delta:L\cap\Delta^\circ\ne\varnothing\}
                     \le C\log(2+a)\log(2+b).                    \tag{1}
$$
不同层对给出的单形可以有内部重叠。每个固定层对的单形内部两两不交。两承载平面不必平行，两体可共点。

这里的对数是两个普通对数相乘。这个结论给出覆盖，还不能作为手册需要的划分。

<a id="layers"></a>

## 2　两个独立层次

在各自的三维空间用 1150 的删角层次
$$
      A=A_0\supset A_1\supset\cdots\supset A_p\supset A_{p+1}=\varnothing
$$
及 $B=B_0\supset\cdots\supset B_q\supset B_{q+1}=\varnothing$。最后至多十五个顶点的整只体算一次删除。各层数为 $O(\log(2+a))$、$O(\log(2+b))$。

在一层中 $A_i\setminus A_{i+1}$ 是互不交、相对 $A_i$ 开的角 $U$ 的并。每个 $\bar U$ 及 $D_U=\bar U\cap A_{i+1}$ 都是常数只常复杂度闭凸多胞体的并。确实单独删点的可见锥只用被删顶点与其至多十一位邻点，前沿可见面只用邻点，且邻点全部保留。故闭角落在该顶点与邻点的凸包内，碰到单独删除后体的部分正是其前沿。用 1150 的不交性及邻点保留，前沿也在同时删除后的体中，闭角除前沿外不在其中。末层取 $U=A_p,D_U=\varnothing$。$B$ 岸的角 $V$ 和前沿 $D_V$ 同理。每岸所有层的角数分别为 $O(a),O(b)$。

记 $J(P,Q)=\operatorname{conv}(P\cup Q)$，允许一方为空。写
$$
 K_{ij}=J(A_i,B_j),\qquad
 R_{ij}=K_{ij}\setminus(K_{i+1,j}\cup K_{i,j+1}),
             \quad 0\le i\le p,\quad 0\le j\le q.               \tag{2}
$$
每个不在 $A\cup B$ 的 $x\in K$，在所有 $x\in K_{ij}$ 的有限格点中任选一处使 $i+j$ 最大，它就在对应的 $R_{ij}$。$A\cup B$ 无四维内部，末尾取闭包即可。

<a id="fiber"></a>

## 3　实际分解的所有选择在同一对角中

对 $x\in R_{ij}$，考虑全部表示
$$
              x=t u+(1-t)v,\quad u\in A_i,\quad v\in B_j .
$$
必有 $0<t<1$，且 $u\notin A_{i+1}, v\notin B_{j+1}$。它们一定位于**同一对** $U,V$。因为把两种表示的 $(t,tu,(1-t)v)$ 作线性插值，仍为表示。两岸的点沿连续路径变化而不进入保留体，故不能改换闭角以外的另一只角。

闭角未必凸。给定一对角 $U,V$，只取跨岸线段，定义
$$
       [P,Q]=P\cup Q\cup\{t u+(1-t)v:0<t<1,\ u\in P,\ v\in Q\}.
$$
则所用的式子为
$$
        [\bar U,\bar V]\setminus
       \big([D_U,\bar V]\cup[\bar U,D_V]\big).                  \tag{3}
$$
确实直接排除了只用一岸及遇前沿的表示。反过来，如果存在另一种表示可使 $u$ 或 $v$ 进入保留体，沿上述插值第一次退出原来的一对角时，至少一岸在前沿而另一岸仍在闭角，或系数在极限为零。任一情形都已被式 (3) 排除。

(3) 是常数个常复杂度多胞体的布尔组合。只须把每岸的有限个闭凸块两两相连，对一对凸块此运算就是取凸包。用全部支撑的有限排列再作单形划分。每对角保留常数只满维开单形，最后取闭包。所有遗漏的低维集合是有限并，故这些闭单形仍覆盖 $K$。同一层对中角对唯一，所以开部不交。

<a id="line"></a>

## 4　一条线只在常数对角中出现

固定 $i,j$。在任一直线上，(2) 是一个闭区间减去两个闭区间，至多剩三个连通段。沿任何一段，角对不变。为验证这一点，取段内两点的表示，作同步插值。线段上的每一点都还在 (2)，没有一岸可进入保留体或把系数变成零，故仍在同一对角。每对角只用常数只单形，其开部都在对应的 (3) 中。因此每层对给常数次开单形穿越。层数相乘得 (1)，两岸的总角数相乘给大小界。$\square$

<a id="scope"></a>

## 5　为什么还差去重

如果 $x$ 同在 $R_{ij}$ 和 $R_{i'j'}$，两对格点必不可比较。例如 $i<i'$ 时须有 $j>j'$。沿每一条坐标单调链，以上已经给出开部不交的单形族。不同链的重叠可能有正体积。把某一对角的常数只单形按其他所有单形的支撑切开，未证明还能保留 (1)。

<a id="english"></a>

## English proof

Independently peel the two three-dimensional polytopes by Note 1150. For a pair of levels use the region (2). Every point off the two bases admits a maximal pair. At a fixed pair, the fiber of all representations is convex in the perspective coordinates $(t,tu,(1-t)v)$. Neither shore can enter its retained polytope. Thus all representations stay in just one pair of caps. Formula (3) describes the portion of this pair by taking cross segments of the two closed caps and removing those using either front. The first exit along an interpolation proves the converse inclusion. Each such portion has bounded complexity.

On a line (2) has at most three intervals. Interpolating the two endpoint representations of any subinterval keeps both caps unchanged. This proves the logarithmic product bound and disjointness at a fixed pair of levels. Incomparable pairs can still overlap in positive volume.
