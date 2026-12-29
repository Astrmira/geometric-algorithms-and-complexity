# 1995　用两次选基控制锚点方程的二阶变化

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [投影代表](1976_reading_one_of_two_affine_forms_or_their_quotient.md#common) · [仿射情形](1994_affine_anchor_equations_for_adjacent_unread_rows.md#select) · [曲率乘积](1996_a_dimension_bound_for_products_from_the_curvature.md#main) · [有限核验](../experiments/handbook_20261223/curvature_products_and_anchor_budgets.py) · [English proof](#english)

<a id="main"></a>

## 1　第一方向也作为待微分的函数

以下都在 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 的有序组内进行。写 $a$ 为 $t$ 维投影的齐次列，$m=t+1$，$U_i(a)$ 为预选的可逆线性坐标，在各组上为正，按下标逐行强分离。记组间要求的倍率为 $H$，可预定得任意大。允许从足够长的序列中选任意预定固定长度，及在每组舍去给定小比例。工作表若有投影部达递归门槛，则按原办法递归。

$L$ 是未知的二行 $m$ 列矩阵。每个标号有 $g_1=g>0,g_2=h>0$ 及一个正数 $b$，选定有限表中一份定次多项式
$$
                         F=F(a,Y;\theta),\qquad Y=La .
$$
允许系数按预选的定复杂度公式依赖公共参数 $\theta$，不以 $L$ 为参数。固定 $0<\delta<1$。以下偏导均对 $Y$ 取，数值在 $Y=La$ 处，假设
$$
   |F|\le\delta b,\qquad
   C^{-1}b/g_i\le|F_i|\le C b/g_i,\qquad
   |F_{ij}|\le C b/(g_i g_j).                                       \tag{1}
$$
写
$$
      \rho=-F_1/F_2,\qquad
      \kappa=(F_{11}+2\rho F_{12}+\rho^2 F_{22})/F_2 .
$$
$\rho,\kappa$ 可以逐标号不同。隐常数只依赖维数、$C$ 与固定复杂度。特别是与 $\delta$、多项式表长及分割分辨率无关。

**定理。** 在保留的组上可取 $L$ 的变化体
$$
       \mathcal K=\{X:\ |d_L\Phi_\nu(X)|\le w_\nu,\ 1\le\nu\le2m\},
             \qquad |\Phi_\nu|\lesssim w_\nu,\quad w_\nu>0.          \tag{2}
$$
$\Phi_\nu$ 是以投影代表和有限选项预先给出的关于 $L$ 的有理式，在实际处有定义，另只用 $\theta$。分母界 $w_\nu$ **不**用于给出这些函数。$\mathcal K$ 有界。对于 $X\in\mathcal K$，记 $(A,B)^\top=Xa$，则
$$
    |B-\rho A|\lesssim\delta h,\qquad
               |F_{i1} A+F_{i2} B|\lesssim b/g_i.                   \tag{3}
$$

还存在两批各 $m$ 个矩阵，在 $a$ 上的两行值分别记为 $(A_i,B_i)$ 及 $(P_j,Q_j)$。两批都满足 (3)，允许不同的固定常数。每个 $X\in\mathcal K$ 的第一行是 $P_j$ 的有界系数组合。任给预定小常数 $\eta>0$，可要求 $A_i,P_i$ 在 $U_i$ 上的主项一致占优。即展开式 $A_i=\sum_l a_{il}U_l$ 满足 $a_{ii}\ne0$ 且
$$
                 \sum_{l\ne i}|a_{il}|U_l\le\eta |a_{ii}|U_i,       \tag{4}
$$
$P_i$ 亦同。取 $\eta<1/(100m)$ 时 $|P_i|\lesssim |A_i|$。存在另两批线性形式 $C_{ij},D_{ij}$，对全部保留标号同时有
$$
 \boxed{\quad |C_{ij}|\lesssim |A_i|,\qquad
       |D_{ij}-\rho C_{ij}+\kappa A_i P_j|\lesssim\delta h .\quad}    \tag{5}
$$
这些线性形式的系数可以未知。新增的子表只用 $t$ 维投影分割，费用指数任取 $p>t$。

<a id="basis"></a>

## 2　选基和消元的两个细节

对一批约束 $|dG(X)|\le w$，要求 $|G|\lesssim w$，$w>0$。假设归一化行 $dG/w$ 的集合紧且张满。取行列式模最大的 $2m$ 行。记未归一化的选中行的对偶基为 $Z_\nu$，则归一化行的对偶基为 $w_\nu Z_\nu$。每个这样的方向都满足全部约束，因为替换一行不能增大行列式模。只满足选中约束的 $X$ 是这些方向以模至多一的系数所作的组合。可加上各坐标函数及其足够大分母保证张满。

把任一这样的对偶基当作 $2m$ 行，每行包含一个变化矩阵的两个线性形式。只看第一形式在 $U_l$ 上的系数表，秩为 $m$。在余下的行列中，取模乘 $U_l$ 最大的条目，作为主元，从其余未用行消去这列，**同时**对第二形式作相同行运算。可以让同一主元在所留序列上始终适用。先在每列选绝对系数最大的行。不同列的竞争由 $U_l/U_{l'}$ 的组间分离决定。舍去有界个组并切成有界段，可在一长段上固定胜列且使其他列的加权值之和至多胜项的 $\eta$ 倍。具体地，每一非零比较比值在 $[\eta/m,m/\eta]$ 内至多遇一组，跨过此区间的分界也至多一次。逐步重复，所需初始长度只依赖 $m,\eta$ 和所需余长。

行运算系数模至多一，变换与逆变换的系数都有维数界。$m$ 个主元行给出 (4)，余下各行第一形式为零。若最初某行为 $w_\nu Z_\nu(L)$，每步它仍是 $w_\nu$ 乘按**未缩放**各行作同样消元的结果。消元系数中的两个倍率约掉被减行的倍率。这在固定下标的有理式上成立。求导时把每个 $w_\nu$ 视为固定的数，最终需要预选的表达式均可去掉它。

<a id="twice"></a>

## 3　两次取行

在投影代表上，对各个 $F$ 允许取满足 (1) 的任何 $g,h,b$，将它们限制在包含所有实际值的共同紧正区间内。先取
$$
                    |dF|\le\delta b,\qquad |dF_i|\le b/g_i ,
$$
以及坐标约束。代表数有限，故可按第 2 节取基。对偶方向在全部所留实际标号上也满足这些约束。确实，对一个给定方向和测试，询问在给定 $a$ 上是否存在区间内满足 (1) 的证人使一条约束失败。这是只关于 $a$ 的定复杂度半代数检验，在每个代表上均为假。按 [1994 第 2 节](1994_affine_anchor_equations_for_adjacent_unread_rows.md#select) 可去掉少量例外。作第 2 节消元即得第一批 $(A_i,B_i)$。第一类约束除以 $|F_2|$ 即给 (3) 首项，第二类给余项。

保留第一次选中的 $2m$ 条约束。再在投影代表上按 (1) 取证人，并对每个 $i$ 在 $A_i(a)\ne0$ 时加入
$$
     |d_L(F_1 A_i+F_2 B_i)|\le\delta b,\qquad |d_L A_i|\le|A_i|.   \tag{6}
$$
这里使用第 2 节的有理表达式。$F_1 A_i+F_2 B_i$ 在这些代表处有模 $O(\delta b)$，因为第一批方向是第一次对偶基的有界组合。$A_i$ 自身的值当然满足相应界。为使函数不含未知的行倍率，将 (6) 两边同除该正倍率。每个代表和指标处是否跳过 $A_i=0$ 与证人无关，行集仍紧。取第二次最大子式。其选中的函数与分母给出 (2)。对第二次对偶基重复转移检验和消元，得到 $(P_j,Q_j)$。在实际处 (4) 保证 (6) 的 $A_i$ 从不为零。可沿用同一批代表。若另选分辨率，第二次的证人须再满足第一批方向的 (3)，以及 $|F_1 A_i+F_2 B_i|\lesssim\delta b$，取上一步已得的固定常数。这些限制在实际标号上成立，保证新代表处的函数值界。

$\mathcal K$ 中的变化及第二批方向都满足第一次选中约束的常数倍，故有 (3)，且第一行均为 $A_i$ 的有界系数组合。由第二次消元也有定理所称的 $P_j$ 表示。写 $P_i=\sum t_l A_l$。在一个固定标号上取 $|t_l a_{ll}|U_l$ 的最大值。其他各行在这一列上的总干扰至多为最大值的 $m\eta$ 倍。(4) 对 $P_i$ 也成立，故达到最大值的列必为 $i$。于是 $|P_i|\lesssim|A_i|$。

<a id="curvature"></a>

## 4　混合二阶导数

以第 $j$ 个第二批方向为 $X_j$，令
$$
                   C_{ij}=d_L A_i(X_j),\qquad D_{ij}=d_L B_i(X_j).
$$
投影坐标不随 $L$ 变化，故它们仍是关于 $a$ 的线性形式。由 (6)，$|C_{ij}|\lesssim|A_i|$ 且
$$
        |F_1 C_{ij}+F_2 D_{ij}+(A_i,B_i)D_Y^2F(P_j,Q_j)^\top|
                      \lesssim\delta b .
$$
将两行向量分别换成 $A_i(1,\rho)$ 和 $P_j(1,\rho)$。只换一个所产生的误差由 (3) 控制在 $O(\delta h\cdot b/h)$。同时换两个还需加上至多 $O(\delta^2 h^2 |F_{22}|)$ 的误差。除以 $F_2$ 即得 (5)。

两次转移检验各对有限表、固定个方向逐项进行。分辨率 $v$ 时坏部至多 $O(v^{t-1})$ 个，常数可依赖此前的表长。先取部门槛 $\lceil \xi K/v^{t-1}\rceil$ 中的 $\xi$ 足够小，再令 $v$ 充分大，子比值均至多 $R/2$，其 $p$ 次幂和占 $R^p$ 的比例可任意小。每个选中函数只涉及固定个离散选择及固定次求逆、微分，故其复杂度不随分辨率增长。$\square$

---

<a id="english"></a>

## Two basis choices control second variations of anchor equations

Work with the separated ordered groups of Note 1978, homogeneous projection column $a$ in $m=t+1$ coordinates, and preselected positive invertible coordinates $U_i$ growing in order. Starting with sufficiently many groups and separation, keep any prescribed fixed number and discard a prescribed small fraction per group. If a projection part reaches its threshold, use the original recursion.

Let $L$ be an unknown two-row matrix. Each label chooses $g_1=g>0,g_2=h>0,b>0$ and a bounded-degree polynomial $F(a,Y;\theta)$ from a finite list. Its coefficients can depend on common parameters $\theta$ by preselected formulas, independently of $L$. At $Y=La$ assume (1), with partial derivatives taken in $Y$. Put $\rho=-F_1/F_2$ and $\kappa=(F_{11}+2\rho F_{12}+\rho^2F_{22})/F_2$. Constants below depend on dimension, $C$ and fixed complexity, independently of $\delta$, resolution and list length.

**Theorem.** There is a bounded variation body (2) with $2m$ functions rational in $L$, defined there, given by preselected projection representatives, discrete choices and $\theta$ alone. The positive weights do not enter these formulas. Every $X$ in this body satisfies (3) for $(A,B)^\top=Xa$. There are two families of $m$ matrices taking values $(A_i,B_i)$ and $(P_j,Q_j)$ at $a$, both satisfying (3) up to fixed constants. Every first row in the body is a bounded linear combination of the $P_j$. For any prescribed $\eta<1/(100m)$, each of $A_i,P_i$ satisfies (4) with leading index $i$, and $|P_i|\lesssim|A_i|$. There are common linear forms $C_{ij},D_{ij}$ satisfying (5). Additional sublists use only projection partitions at any power $p>t$.

**Proof.** For a compact spanning set of normalized constraints $dG/w$, $w>0$, $|G|\lesssim w$, choose a maximum absolute determinant basis. Allow coordinate forms with large weights to ensure spanning. If $Z_\nu$ are dual to the unscaled selected rows, the normalized dual directions are $w_\nu Z_\nu$. Each obeys all the constraints by determinant replacement. The body defined by the selected rows consists of their combinations with coefficients of modulus at most one.

In the table of first forms of these $2m$ directions, written in the $U_l$ basis, choose the largest remaining absolute entry weighted by $U_l$. Pivot on it and eliminate that column from the other unused rows, applying the same operations to the second forms. A column winner is independent of the label. For different columns each nonzero comparison ratio meets $[\eta/m,m/\eta]$ in at most one group and changes sides at most once, by sufficiently strong separation. Thus one may retain a long interval of groups with the same pivot and all other weighted columns together bounded by $\eta$ times the pivot. Repeating gives $m$ forms with (4), the remaining first forms zero, since the first projection has rank $m$. The operations and their inverses have bounded entries. Every row retains its own multiplier $w_\nu$ times the result of doing the same eliminations on the unscaled rows. This is a rational identity for fixed pivot choices. Hold each weight constant during differentiation.

At projection representatives use every test and every witness $g,h,b$ to (1) in a common compact positive interval containing all actual values. First use $|dF|\le\delta b,\ |dF_i|\le b/g_i$ and coordinate constraints. Transfer the dual bounds to actual labels by checking whether a witness exists violating one bound at $a$. This bounded-complexity test with all actual coefficients fixed is false at every representative. As in Note 1994 the exceptions can be discarded. Elimination gives $(A_i,B_i)$ and the two bounds in (3).

Keep the first $2m$ selected constraints. At projection representatives with witnesses to (1), wherever $A_i\ne0$ add (6). The first expression inside the differential has value $O(\delta b)$ there by the first dual bounds. Use representatives from the same partition, or require these first value bounds explicitly in the witness tests if using a fresh partition. The actual labels satisfy them. Divide both sides by the positive row multiplier to remove it from the functions. The choice to skip $A_i=0$ is independent of the witnesses, so the normalized row set is compact. Take a second maximum determinant basis, obtaining (2). Transfer as before and eliminate, producing $(P_j,Q_j)$. At actual labels $A_i\ne0$ by (4). Every second direction and every element of the new body satisfies the first selected constraints within fixed factors. Their first forms are bounded combinations of the $A_i$ and also of the $P_i$. In $P_i=\sum t_l A_l$ take the largest $|t_l a_{ll}|U_l$ at a given label. Interference from other rows in this column is at most $m\eta$ times this maximum. Since $P_i$ itself satisfies (4), the maximizing column must be $i$. Hence $|P_i|\lesssim|A_i|$.

For the second direction $X_j$ put $C_{ij}=d_L A_i(X_j),D_{ij}=d_L B_i(X_j)$. They are linear forms of $a$. By (6), $|C_{ij}|\lesssim |A_i|$ and
$$
          |F_1 C_{ij}+F_2 D_{ij}+(A_i,B_i)D_Y^2 F(P_j,Q_j)^\top|
                    \lesssim\delta b .
$$
Replace both vectors by their first entries times $(1,\rho)$. Each single replacement error is $O(\delta h\cdot b/h)$ by (3) and the double error is $O(\delta^2 h^2 |F_{22}|)$. Division by $F_2$ proves (5).

At resolution $v$ each transfer costs $O(v^{t-1})$ exceptional parts with constants allowed to depend on the preceding list length. Choose a small threshold factor $\xi$ in $\lceil\xi K/v^{t-1}\rceil$, then $v$ large. Subratios are at most $R/2$ and their $p$-th powers sum to an arbitrarily small fraction of $R^p$. Every selected function uses boundedly many choices, inversions and differentiations, so its complexity is independent of resolution. $\square$
