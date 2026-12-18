# 564　两端指定高度后仍可保住预选的一条直通方向

2026-12-18 · [English proof](#english) · [对向点对](343_straight_pairs_in_the_actual_wall_graph.md#line) · [独立抬高](340_independent_cuts_on_the_two_endpoint_surfaces.md#raise) · [沿直链打开](563_exposing_interior_vertices_on_straight_cuts_with_a_chord_above_the_floor.md#main)

<a id="main"></a>

## 1　先选择方向，后指定新点

在 343 的完整原格图上工作。每一端都以翻转后的符号说，即真实上界为 $u$。每个原边界点以及 343 为输入或外框顶点固定的点都取真高度。每个未固定内部顶点 $p$ 选一对相反的格边射线，称为所选方向。可以这样选。

* 先取 343 定理 1 的两端解。上端在最大式中选一对取等的射线，下端在最小式中选一对取等的射线。各点独立破同。额外选择见第 3 节。
* 任意时刻可以在原格内、原格边上或旧点处指定更多点取 $u$ 的值。两端独立。若要在格边上指定，按本端配对同步。允许同一批中加任意多点。只对最终一批的规模计费。

**定理 1。** 有 [340](340_independent_cuts_on_the_two_endpoint_surfaces.md#hull) 那样的两端插值，在每个原格内向上凹，朝真高度移动，在原坐标下上下仍然有序，且

1. 所有指定点达到真高度。每个未被指定的原自由内点在所选方向上仍然取等，以加入全部新点后的相邻点计算。
2. 在同一条直格边链上，只要开链中每个旧内点都未固定、未指定且选该链的方向，并且没有新增指定点，插值在整条链上仿射。链的两端可以是指定点。
3. 未指定的自由内点不会成为峰。各格高度三角剖分和两端之间中间体积的填充总费用，至多是原格边数、原分点数和指定次数之和的常数倍。

直通的 X 形交点可任选一个原本取等的方向。另一方向在抬高后允许出现折点。T 形接点只有一个可选方向。

<a id="proof"></a>

## 2　一个方向的方程为何足够

在各自的原始解中，先把新的格边点按所在小边的旧高度内插。忽略格内新增点直到取壳。在原、新指定点取 $u$，在其余每个原自由内点要求
$$
                   v(p)=T_{p;xy}(v),
$$
其中 $x,y$ 为所选方向的新相邻点，$T$ 是 343 的线性插值。设原解及其新增边点内插为 $v_0$。在未指定的旧点，$v_0$ 在所选方向有等式，细分邻边后仍然如此。在全部指定点，$v_0\le u$。从 $v_0$ 起反复更新，指定点置 $u$，其他点用上式右端。第一次不降，随后由正权平均保持单调。沿每个内点的两条反向小边，$u$ 为凹函数，所以迭代不越过 $u$。极限满足方程。若有两个解，在正最大差的点集中取一个一般线性函数最大的点。它在所选方向的两个邻点都必须保持相同最大差，矛盾。这里在各自的扇区用投影坐标，线性函数只须沿每条小边都不恒定。

现在考察某只原格的一条完整直边。一个位于这条边相对内部的自由点，若是本格的一处平直分点，本格在它的一侧占满半圈。一般位置下这里至多有两条竖直墙支撑线，另一条线不可能再有两条相反射线，否则必有射线进入本格。故此点的所选方向就是这条直边。相邻插值条件取等。若是指定点，则由 $v\le u$ 及 $u$ 沿格边凹得到同向不等式。于是整条格边的高度是凹的。即使另一方向的一条直线在四岔路口有不受控制的折点，也没有一只格需要它在此跨过两个扇区继续作同一条直边。

逐格取全部抬起的格边点及格内指定点的上凸壳。沿边不改变上述值。格内原上壳只会升高，因为原格的全部旧顶点值都未降低。每个指定点从上方受 $u$ 约束，从下方由自身保证取等。回到原高度符号，上端只升、下端只降，故原有序关系不变。中间体积凸，照 340 逐格取锥。连续多个直通等式令链上各小边斜率相等，得到第 2 项。任意仿射倾斜后，取等点也不能严格高于两个对向邻点。其余规模结论同 340。$\square$

<a id="choose"></a>

## 3　在解出高度前就选方向的充分检验

可对每个原自由内点先指定一对相反射线。这里用未翻转的原符号及 335 的障碍量，上端 $I$ 是所有关联格下界的最大值，下端 $J$ 是所有关联格上界的最小值。下列条件足够。

1. 上端所选对满足 $T_{p;xy}(I)\ge I(p)$，下端所选对满足 $T_{p;xy}(J)\le J(p)$。
2. 若同一格角的两端都是自由内点，且两端的开竖直间隙内没有真面，则在 [343 第 3 节](343_straight_pairs_in_the_actual_wall_graph.md#order) 的一一对应下，两端选择同一对。

**证明。** 在 343 的原始同步迭代中用这两个指定平均代替极值。第 1 条保持各端的障碍界。任一端已固定或开间隙中有真面时，由 [335 第 4 节](335_simultaneous_interpolation_in_actual_vertical_gaps.md#joint) 只用障碍界的比较可知仍有序。否则由第 2 条，两端在对应的两个邻点使用同一组权，前一步的次序传到下一步。单调极限及唯一性同上节。格边逐段凹性也由同一半圈论证给出。于是得到定理 1 所需的旧解和取等方向。$\square$

这个检验只给出一种更换初始解的办法。定理 1 的默认选法总是存在，无需它通过第 3 节的额外检验。

<a id="english"></a>

## English proof

Use the complete cell graphs of 343, separately reversing the lower end so that the true bound at either end is denoted by $u$. Fix the original boundary and the input or frame exceptions of 343 at true height. At each free interior vertex choose one pair of opposite cell-edge rays attaining equality in the solution of 343 Theorem 1. Break ties independently. Additional choices are described below.

Prescribe true height at any further finite set of points, independently at the two ends, synchronizing points on paired edges of the same end. These may be original vertices, new edge points or points inside cells.

**Theorem.** The lifts of 340 can preserve equality in the selected direction at every original free vertex that receives no prescription, using its new immediate neighbors. In particular the lifted height is affine along any straight chain of cell edges all of whose intermediate vertices are unprescribed free vertices choosing this direction. The ends may be prescribed. No such free vertex is a tilted peak. The two heights remain ordered, and the meshes and filling of the middle volume cost only linear size in the original cell diagram plus the incidences of prescriptions.

**Proof.** Extend the initial solution to new edge points by interpolation on their old edges. Defer points in open cells until taking the hull. Keep the prescribed values on the edge diagram and impose
$$
                   v(p)=T_{p;xy}(v)
$$
at every unprescribed free vertex, with $x,y$ its new neighbors along the selected direction and $T$ the affine interpolation of 343. The initial function still has equality at these points after subdivision. Update all prescriptions to $u$ and all free values by the averages, starting from the initial function. The first step is nondecreasing and so are all subsequent steps by monotonicity. Concavity of $u$ along each opposite pair bounds all values from above. The limit solves the system. Uniqueness follows by taking a maximum positive difference and maximizing a generic linear function of the projection among the maximizers. Both opposite neighbors must have the same difference, a contradiction.

On any full straight side of an original cell, an unprescribed subdivision point has the half-plane sector of this cell on one side. At most two vertical wall lines occur there. A second opposite pair would have a ray entering the cell, which is impossible. Thus the chosen direction is necessarily along this side. At prescribed points the same concavity inequality follows from $v\le u$ and equality at that point. This proves concavity along every cell side. At an X junction where two choices were possible no single cell needs its side to run straight through the junction in the other direction.

Take the upper hull in each cell with all lifted edge points and the interior prescriptions. This preserves the edge values. The old hull can only rise since all old vertex values have weakly increased. Every prescribed value is attained by comparison with $u$ and by including the point itself. Returning to the original signs, the upper height only rises and the lower one only falls. Fill the convex middle region cell by cell as in 340. Consecutive equalities imply constant slope along a chain. No affine tilt gives a strict maximum at an equality point. This proves the theorem. $\square$

**Optional test for choosing directions in advance.** Use the original signs and obstacles $I$ and $J$ of 335, respectively the maximum incident lower bound at an upper vertex and the minimum incident upper bound at a lower vertex. It suffices that the selected pair satisfy $T_{p;xy}(I)\ge I(p)$ above and $T_{p;xy}(J)\le J(p)$ below, and that whenever the two copies of a cell corner are free and the open gap between them contains no true face, they choose corresponding pairs as in 343 §3.

Indeed replace the two extrema in the initial simultaneous iteration of 343 by these chosen averages. The first test preserves both obstacle bounds. At a fixed end or with an intervening true face, the obstacle comparison of 335 §4 suffices. In the remaining case the same two weights are used at corresponding neighbors, so order passes to the next step. Monotonicity, uniqueness and the half-plane argument above give the required starting solution. The default choices from 343 always exist and need not pass this additional test.
