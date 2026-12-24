# 1228　第一种放大，允许多项式开销，把真实边界量压低一个固定正幂

2026-12-24 UTC · [配额抽样](1157_paying_for_all_local_arrangement_vertices_before_the_final_simplicial_fill.md#quota) · [固定壁估计](1226_two_elementary_arrangement_estimates_for_the_two_scale_cutting_argument.md#main) · [截面顶点](1227_one_rim_measure_and_two_contact_counts_in_a_single_old_simplex.md#inner) · [English proof](#english)

<a id="main"></a>

## 1　允许这一轮的总数增长

采用 1227 第 1 节的记号，放大率本篇改记 $t$，$p=tq$，$r=np$。一轮的输入和输出都只记录旧单形数及真实边界面到访质量。仍记 $U=r^{d-1}+mp^d$。

**定理 1。** 有只依赖 $d$ 的 $C>0,\alpha>0$。对充分大的固定 $t$ 和充分小的 $p$，有开配额 $1/p$ 的随机输出和共同的充分近下一输入，使
$$
  \boxed{\displaystyle
    \frac{\mathbb EF'}{t^{d-1}}\le t^C F,\qquad
    \frac{\mathbb EY'}{t^{d-1}}\le t^{-\alpha} F+B_t U .}         \tag{1}
$$
第一行不要求节省。第二行没有把任何旧截面量乘以未知的大常数。

<a id="hull"></a>

## 2　把所有框壁顶点的凸包单独留下

每只旧单形独立按 1157 第 2 节取率 $\rho=c_d p\log(2t)$ 的样本，名单为 $A_P$，只保留通过该文两个条件的样本。每只完整排列室 $C$ 为简单体。室内任何开单形在当前输入上已满足 $1/(2p)$ 配额。设 $v_o$ 如 1227 式 (5)。

固定一个仅依赖 $d$ 的整数 $D_0$，使 $w\ge1$ 个点的满维凸包有至多 $C_d w^{D_0}$ 只旗标单形。例如每张真面由其上的至多 $d$ 个仿射独立点确定，故 $D_0=d^2$ 足够。取 $\delta=1/(4D_0)$。

* 若 $v_o>t^\delta$，按旗标划分 $C$，费用 $O_d(v)$。
* 若 $v_o\le t^\delta$，取 1227 式 (5) 的 $K(C)$。为空时直接划分。若非空而低维，沿任意包含它的超平面切 $C$，各侧再作单形化，使所有开输出避开它。若满维，单独对 $K(C)$ 作旗标划分。在 $C$ 内逐道实施 $K(C)$ 的面不等式，每次只取当前体违反这一道的闭侧块的满维部分作单形化，再保留满足的一侧。全体闭包盖住 $C$，各开部不交，外侧开输出均避开 $K(C)$。

因此当 $v_o\le t^\delta$ 时，每个没有框内截面顶点的边界面到访至多使用 $C_d t^{1/4}$ 只开单形。满维凸包的内部划分不必与外壳共形。整个构造只需 $t^{O_d(1)}$ 只单形每旧格。确实成功样本大小 $O_d(t\log(2t))$，室数、室顶点数和凸包面数均为 $t$ 的固定次幂以内，每个外侧块的旗标数也由其不等式数的固定次幂控制。

<a id="estimate"></a>

## 3　两类室分开估价

先列出全部有限候选，再取共同的下一输入。按 1158 第 4 节恢复开配额，每只输出单形的边界到访质量不超过 $d$。

对 $v_o>t^\delta$ 的室，用 $v\le t^{-\delta}v v_o$。由 1226 第一式，每只旧格中对 $v v_o$ 求和的期望至多 $C_d t^{d-1}\log^{C_d}(2t)$。总费用因而是
$$
                     O_d(t^{d-1-\delta}\log^{C_d}(2t)) F.
$$
对其余室，内顶点情形由 1227 式 (4) 乘统一的多项式上界支付。没有内顶点时，按第 2 节及 1227 式 (3) 只付
$$
              C_d t^{d-2+1/4}\log^d(2t)Y+B_t r^{d-1}.
$$
用 $Y\le dF$ 即可。取 $\alpha=\delta/2$，增大 $t$ 并选足够大的 $C$，得到 (1)。$\square$

<a id="role"></a>

## 4　这一轮为何有用

这里的两种支付都用旧格总数 $F$。若同一轮还要求第一行中 $F$ 的系数小于一，就不能这样任意切开外壳。后续要用另一种放大，其总数系数严格收缩，且其边界量不能重新出现来自 $F$ 的一般项。

<a id="english"></a>

## English proof

Take one quota sample in each old simplex. For a chamber with more than $t^\delta$ wall vertices, triangulate by flags and pay per simplex using the restored quota. The mixed fixed-wall estimate of Note 1226 saves $t^{-\delta}$ up to logarithms.

For every other chamber isolate the hull of its wall vertices. If lower dimensional, put it in a separating wall. If full dimensional, triangulate it separately and peel off its exterior by its facet inequalities. The exterior may cost a fixed polynomial in $t$. Every section without an interior vertex lies in the hull, so only $O_d(t^{1/4})$ open simplices per such visit matter. Equations (3) and (4) of Note 1227 bound the two sorts of visits. Together with $Y\le dF$ this proves (1).
