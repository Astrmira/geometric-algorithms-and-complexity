# 802　极值列都靠近同一端时，只须读到其中较远的一条

2026-12-19 · [English proof](#english) · [实际端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [保住原列](781_exponential_prices_and_terminal_selection_after_transverse_refinement.md#keep) · [同排九列](782_two_independent_reserves_and_direct_signals_at_corners.md#direct) · [走真折线](800_reading_a_distant_red_wall_by_walking_one_true_fold.md#read) · [一端检验](801_no_transverse_crossing_of_an_old_column_seam_by_a_small_table_side.md#test)

<a id="main"></a>

## 1　两个可以交换的长度

在 782 的空间分割上，取任意一串 $X$，共 $n_X$ 条原长列，两两相邻的列沿同一方向直通，且有共同的一行。行号按此行对齐。每列的完整行区间是 $[a_i,b_i)$。取
$$
        s_X=\max_{i\in X}a_i,\quad t_X=\min_{i\in X}b_i,\quad
        V_X=V_X(s_X,t_X),\quad x_X=x(Y_X(s_X,t_X)).
$$
列相接处在两岸都还延续时，沿普通折线自动继续相配，见 653 第 2 节。因此这确是一只矩形。可任取一列 $i$ 达到 $s_X$，一列 $j$ 达到 $t_X$，允许相同。指定从左或右起，令 $h$ 为从这一头到两者中较远者的列数，含该列。

**定理 1。** 每条长列 $i$ 有一份非负价格 $D_i$，对绝对常数 $c,C>0$ 满足
$$
 \boxed{\displaystyle
       \mathbb E\sum_i e^{cD_i}=O(N),\qquad
       x_X+\omega(V_X)\le D_i+D_j+C\log(2+h).}                 \tag{1}
$$
所有选择同时成立，$h$ 可以在两端取小。若两列相距很远，可直接用 $h=n_X$。若两列都在同一头的短段中，费用与其余的长段有多少列无关。

<a id="second"></a>

## 2　如何找到另一条端线

取 $i$ 的 $s_X$ 端线在一条红侧上的记录 $q$。固定真面和余量，只将纯标记减半。给定一次使用，要求保住 $q$、两条极值原列以及 $X$ 两头的原列。同一列可兼职。由 781、782，每条指定原列是同排至多九列之并，联合成功概率有统一的正下界。

假定 $2^l\le h<2^{l+1}$，所选短段在左。依 800 第 2 节从 $q$ 沿真实 $s_X$ 折线向两侧各读 $11\cdot2^{l+1}+2$ 个正长区间。这会经过最左列与 $j$ 所在格。读左墙只试该段各格的至多六条侧线。为读 $t_X$，对每个所遇格取其在这条折线上紧接指定行的一片。在每只原样保留的 $j$ 所在格，这条折线就是同排的普通换面，或这一排的端。只考虑包含该处朝 $t_X$ 的第一行的列。每只候选格有常数排，每排内包含所指单位的列唯一。至多九条相邻列的并要含该单位，首尾各只有常数种可能。由这些并的另一端试 $t_X$。

这里使用了 $X$ 的**最大共同区间**。在 $j$ 的全高区间内，$s_X$ 也许不是选线，但它肯定在 $j$ 内或在其起端。故保留 $j$ 就足以列出 $t_X$，不必试从 $s_X$ 到 $t_X$ 的所有秩。只须给出真折线的定义对和方向，沿真实交段到左墙即可。总计每份起点至多 $C_1 2^{2l}$ 种左墙与蓝端对的资料。另试常数种方向，右端原列只用于保证成功时实际右墙在 801 的候选中。

<a id="tail"></a>

## 3　不枚举长段上的墙数

给定小表，每份资料由 801 推论 2 一次检验，成功且 $x_X\ge u$ 的条件概率至多 $e^{-u/4}$。左、右互换也成立。依 800 第 3 节，按大表每个 $q$ 和每档预选一份达到阈值者，再作保持试验。得到
$$
 \mathbb E\#\{q:\exists X\text{ 在第 }l\text{ 档},\ x_X\ge u\}
                 \le C_2 N\,2^{2l}e^{-u/4}.
$$
扣去 $C_3(l+1)$ 后取正部和逐起点最大值，指数和期望为 $O(N)$。再用 710 的
$\omega(V_X)\le x_X+C_{s_X}+C_{t_X}$，两端各用本列的记录。把原列两端的记录、上述超额及端价的所需常数倍加起来作为 $D_i$，用凸性即得 (1)。$\square$

长列见证都属于 $X$。若先把所有列截到一条人为共同带，再把人为截口当作列端，本证明的第二节不适用。

<a id="english"></a>

## English proof

### 1. Two possible lengths

In the spatial partition of 782, let $X$ be a straight-through sequence of $n_X$ original long columns sharing a row. Align their row numbers there, writing the full intervals as $[a_i,b_i)$. Put
$$
 s_X=\max_{i\in X}a_i,\quad t_X=\min_{i\in X}b_i,\quad
 V_X=V_X(s_X,t_X),\quad x_X=x(Y_X(s_X,t_X)).
$$
Adjacent columns continue to pair as long as both continue by Section 2 of 653. This gives a rectangle. Choose $i,j$ attaining $s_X,t_X$ respectively, possibly equal. From a specified end of the sequence let $h$ count columns up to and including the farther of them.

**Theorem 1.** There are nonnegative prices $D_i$ on original columns and absolute $c,C>0$ with
$$
 \mathbb E\sum_i e^{cD_i}=O(N),\qquad
 x_X+\omega(V_X)\le D_i+D_j+C\log(2+h)
$$
simultaneously for all choices. Take the smaller of the two lengths if desired. The full width works without any proximity assumption.

### 2. Reading the second terminal

Take the record $q$ of the $s_X$ terminal of $i$ on one red side. Fix true faces and reserves and halve the pure marks. Retain $q$, both attaining columns and both extreme columns of $X$. Roles may coincide. Each prescribed column becomes a union of at most nine consecutive columns in the same run, with joint success probability bounded below by 781 and 782.

Let $2^l\le h<2^{l+1}$ with the short part on the left. From $q$ follow the true $s_X$ fold for $11\cdot2^{l+1}+2$ positive intervals in each direction as in Section 2 of 800. The cells of the first column and of $j$ occur on this walk. Try their possible roles among the visited cells. For the left wall each cell supplies at most six sides. For the second terminal, consider the panel immediately adjacent to this fold in the inward row direction in each visited cell. In the retained cell of $j$ the fold is an ordinary switch in the run or its end. Each cell has boundedly many runs and only one column of a given run contains the indicated first row. Only boundedly many unions of at most nine consecutive columns contain that unit. Try their far terminals as $t_X$.

This uses maximality of the common interval. The fold $s_X$ can be unselected in $j$, but is inside that column or at its starting end. Retention of $j$ lists $t_X$ without enumerating ranks across the common interval. Follow the resulting true segment to the left wall using its defining pair and orientation. There are at most $C_1 2^{2l}$ data sets per start, including the bounded choices of orientation. Retention of the rightmost column ensures that the actual right wall is eligible in 801.

### 3. No factor for the longer part

Conditional on the small table each data set costs a single test by Corollary 2 of 801, giving probability at most $e^{-u/4}$ for success with $x_X\ge u$. Also reverse left and right. As in Section 3 of 800 preselect one qualifying use per large record and bin before thinning. Thus
$$
 \mathbb E\#\{q:\exists X\text{ in bin }l,\ x_X\ge u\}
        \le C_2N\,2^{2l}e^{-u/4}.
$$
The positive excess over $C_3(l+1)$ maximized per record has summable exponential moments for large enough $C_3$. Apply $\omega(V_X)\le x_X+C_{s_X}+C_{t_X}$ from 710 with the two chosen column witnesses. Add the required constant multiples of these record excesses and terminal prices to form $D_i$. Convexity proves the theorem. $\square$

Both witnesses are actual columns of $X$. Artificial endpoints obtained by clipping the columns first need separate treatment.
