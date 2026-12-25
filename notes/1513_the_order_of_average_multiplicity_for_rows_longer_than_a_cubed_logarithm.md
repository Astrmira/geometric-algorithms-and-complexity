# 1513　行长为对数的固定高次幂时，有序仿射提升的平均重数紧阶

2026-12-25 UTC · 手册第 2 问 · [共用短表](1512_a_shared_list_of_unresolved_layers_by_splitting_failed_intervals.md#main) · [此前的二次首项](440_sharp_leading_term_for_ordered_affine_lifts.md#main) · [构造](436_sharp_quadratic_layer_count_for_common_labels.md#lower) · [English proof](#english)

<a id="main"></a>
## 1　紧阶与适用范围

沿用 [1511](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md#main) 的模型，记 $Z=\log_2(2N)$，$X=\log_2 Z$，$H=1+\lceil\log_2 L\rceil$（先去掉空层）。

**定理。** 固定 $\alpha>2$，设 $q=Z^{\alpha+o(1)}$、$B=o(q)$ 且 $q/(Z^2H)\to\infty$。则
$$
              \frac{I}{D_*}\le
                  \left(\frac{1}{2(\alpha-2)^2}+o(1)\right)
                       \left(\frac Z X\right)^2 .                      \tag{1}
$$
对 $\alpha>3$ 不必限制层数，因每个新坐标在自己的某行上不仿射，不属于常数、$x$ 和之前坐标的线性张成，故 $L\le N$。对任意固定 $\alpha>2$，若 $L\le Z^C$，$C$ 固定，也无需另加条件。

下界可取 $B=2$、每层各行不交、$L=O((Z/X)^2)$，并有
$$
                \frac I{D_*}\ge
                    \left(\frac{1}{2\alpha^2}-o(1)\right)
                        \left(\frac Z X\right)^2 .                     \tag{2}
$$
因此在 $\alpha>3$ 时，任意层数下的最大平均重数阶已经确定。式 (1)、(2) 的常数尚有差距。

特别地，在 [1508 的行长尺度](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md) $q\asymp Z^4/X^{1.96725}$，常数介于 $1/32$ 和 $1/8$。如果行长都是 $q$ 且层内不交，任何满足这种有序仿射条件的表至多有 $O(N Z^{-2} X^{-0.03275})$ 行。[1508](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md) 有 $\Omega(N)$ 行，因此不可能把这些行原样改写成这样一张表。此处要求新坐标中的共线数至多 $o(q)$。

## 2　只对未处理的斜率用较高次数

先用 [1512](1512_a_shared_list_of_unresolved_layers_by_splitting_failed_intervals.md)，取
$$
                 A=\min\{X,\sqrt{q/(Z^2 H)}\}.
$$
有 $A\to\infty$，$h=O(Z)$，各标号曲率表及每行之前的共同斜率表长度至多 $K=O(ZX)$。损失的关联数是 $o(I)$，因为每行代价 $O(A Z^2H+B)=o(q)$。

另在原表上作 [438](438_rank_thresholds_and_shared_histories_on_long_rows.md#main) 的秩检验，参数取
$$
       t=\left\lfloor\frac{q}{Z^2 X^3}\right\rfloor,\qquad
       V=t/X^2,\qquad d_j=(j+1)t,\quad\lambda_j=tV^j/2 .
$$
取 $r$ 为最小的正整数使 $\lambda_r\ge NX$，$d'=(r+1)t$。则
$$
              r\sim\frac{Z}{(\alpha-2)X},\qquad
                         d'=O(q/(ZX^4)).                             \tag{3}
$$
仍以 $T_i^j$ 记这次的新集合。非空集若有 $s$ 个横坐标，则秩至少为 $\min(s,t+1)$，质量至多 $\min(1,s/q)$，所以 $T_i^0$ 为空。删掉 $\mu(u)<1/(NX)$ 的标号后历史在 $1,\ldots,r$ 内。再按 [1511 第 3 节](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md) 同步第二份历史，每行至多损失 $rd'$ 项。

在单步 $i$ 上设 $Y=Y_{i-1}$，考虑 $T_i^j$ 上的关系
$$
             P_0(Y)+\sum_{k=1}^t z_i^k P_k(Y)=0,
            \qquad \deg P_0\le d_j,\quad \deg P_k\le d_{j-1}\ (k>0).
$$
在 $T_i^j\setminus T_{i-1}^{j-1}$ 内若所有关系固定 $Y(u)$ 后都恒零，称此处无效。由 [438 式 (3)](438_rank_thresholds_and_shared_histories_on_long_rows.md#fibres)，可同时线性读出 $t$ 份系数在无效集上的求值，故所有 $i,j$ 的无效集的质量之和至多 $rV/t=r/X^2$。去掉被计入超过 $r/X$ 次的标号，代价至多 $1/X$。

固定一条第 $\ell$ 层行。只需在第一轮共同斜率表中小于 $\ell$ 的至多 $K$ 步检验。每步只看第二轮不跳变且有效的项，此时 $j$ 由共同历史唯一确定。取一条关系 $P(Y,W)$，在所有有效处固定 $Y$ 后仍非零。每个有效标号取 $W=z_i(u)$ 的重数 $e$，用 $\partial_W^{e-1}P=0$ 的局部分支定义函数。若该行有相关标号，把 $Y,W$ 限制到本行的仿射参数，令 $k$ 为使 $\partial_W^kP$ 在本行不恒零的首个指标。除至多 $d'$ 个根外，所有相关标号的 $e=k\ge1$。在这些标号处隐函数沿行恰给出所需仿射坐标。这正是 [439 的后续行情形](439_simultaneous_slope_and_curvature_from_one_equation.md#branch)，无需对当前层估算曲率。

每行的这一轮代价至多 $(r+K)d'=o(q)$。对每个剩余标号，在至多 $s=r-1+\lfloor r/X\rfloor$ 个第二轮跳变或无效步之外，所有后续方向都是线性提升。在第一轮已处理的步用第一轮的函数。两轮的局部函数无须相同。

## 3　求和与下界

按 [1511 第 4 节](1511_linear_relations_and_counting_exceptional_steps_in_ordered_affine_lifts.md)，现在每个标号的层数至多为
$$
                      K+\binom{s+2}2 .
$$
$K=O(ZX)=o(r^2)$。全部损失合计 $o(I)$，代入 (3) 即得 (1)。

下界只需 [436](436_sharp_quadratic_layer_count_for_common_labels.md#lower) 的后期二次型。取 $m=\lceil qX\rceil$，$a=\lfloor\log(N/q)/\log m\rfloor\sim Z/(\alpha X)$。用
$$
                 (x,u)\in\{0,\ldots,q-1\}\times\{0,\ldots,m-1\}^a
$$
作标号，不足 $N$ 时补孤立标号。先加 $a$ 个坐标 $u_i$ 作为空层，再在每个方向
$$
              v_b=(1,b),\qquad b\in
       \{0\}\cup\{e_i,2e_i\}\cup\{e_i+e_j:i<j\}
$$
取所有完整行 $u=c+xb$。各 $v_bv_b^\top$ 是对称矩阵空间的一组基，因为依次代入这些点可确定二次多项式的所有系数。第 $b$ 层取对偶的齐次二次式 $Q_b(x,u)$，即 $Q_b(v_{b'})$ 在 $b=b'$ 时为一，其他为零。此前各式沿本行均仿射，当前式二次项系数为一。空层只为写出输入坐标，可直接省去。

每个方向只移动至多两轴，每轴至多移动 $2q$。因此**每一层**的覆盖比例都至少 $1-4q/m=1-o(1)$，无需同一批标号满足全部边界要求。层内不交，方向数 $\binom{a+2}2$，得到 (2)。

<a id="english"></a>
# Average multiplicity for ordered affine lifts with polylogarithmic row lengths

## 1. The order of growth

Use the model of Note 1511. On $N$ labels, rows of layer $i$ have at least $q$ distinct abscissae, one per entry. All preceding coordinates are affine on the row and its own $z_i$ has at most $B$ entries collinear with respect to $x$. Write $I$ for total incidences and $D_*$ for the sum over labels of their maximum degree in a single layer. Put $Z=\log_2(2N)$, $X=\log_2 Z$ and $H=1+\lceil\log_2 L\rceil$ for $L$ nonempty layers.

**Theorem.** Let $\alpha>2$ be fixed, $q=Z^{\alpha+o(1)}$, $B=o(q)$ and $q/(Z^2 H)\to\infty$. Then
$$
            \frac I{D_*}\le
                 \left(\frac1{2(\alpha-2)^2}+o(1)\right)
                       \left(\frac Z X\right)^2 .                      \tag{1}
$$
For $\alpha>3$ there is no restriction on the layer count, since nonaffinity forces each new coordinate to be independent of the constant, $x$ and preceding coordinates, hence $L\le N$. For any fixed $\alpha>2$ the condition holds if $L\le Z^C$ with $C$ fixed.

Conversely $B=2$, disjoint rows within layers and $L=O((Z/X)^2)$ suffice to obtain
$$
             \frac I{D_*}\ge
                 \left(\frac1{2\alpha^2}-o(1)\right)
                       \left(\frac Z X\right)^2 .                      \tag{2}
$$
This determines the order of the largest average multiplicity for unrestricted layer counts when $\alpha>3$. The constants differ.

In particular, at the row length $q\asymp Z^4/X^{1.96725}$ of Note 1508 the constants lie between $1/32$ and $1/8$. With exactly $q$ entries per row and disjointness within layers, this model permits at most $O(N Z^{-2}X^{-0.03275})$ rows. The $\Omega(N)$ rows of Note 1508 therefore admit no such reorganization with $B=o(q)$.

## 2. Using higher degrees only on unresolved slopes

First apply Note 1512 with
$$
                   A=\min\{X,\sqrt{q/(Z^2 H)}\}.
$$
Then $A\to\infty$, $h=O(Z)$, and both the curvature list at any label and the shared list of preceding slope indices on any row have size at most $K=O(ZX)$. The loss is $o(I)$ since $O(A Z^2H+B)=o(q)$.

On the original table run the rank test of Note 438 again with
$$
       t=\left\lfloor\frac{q}{Z^2 X^3}\right\rfloor,\qquad
       V=t/X^2,\qquad d_j=(j+1)t,\quad\lambda_j=tV^j/2 .
$$
Take $r$ least positive with $\lambda_r\ge NX$ and put $d'=(r+1)t$. Then
$$
              r\sim\frac{Z}{(\alpha-2)X},\qquad
                        d'=O(q/(ZX^4)).                              \tag{3}
$$
Write $T_i^j$ for the new largest minimizers of evaluation rank in $Y_i=(x,z_1,\ldots,z_i)$ minus $\lambda_j$ times incidence mass $\mu$. On any nonempty set with $s$ abscissae, rank is at least $\min(s,t+1)$ and mass at most $\min(1,s/q)$. Thus $T_i^0$ is empty. Discard labels of mass below $1/(NX)$. The first index of membership now stays in $1,\ldots,r$. Synchronize this history as in Note 1511, Section 3, losing at most $rd'$ entries per row.

At step $i$ write $Y=Y_{i-1}$ and consider relations on $T_i^j$ of the form
$$
             P_0(Y)+\sum_{k=1}^t z_i^k P_k(Y)=0,
            \qquad \deg P_0\le d_j,\quad \deg P_k\le d_{j-1}\ (k>0).
$$
A label in $T_i^j\setminus T_{i-1}^{j-1}$ fails if every such relation is identically zero after fixing $Y(u)$ and freeing the last variable. By Note 438, equation (3), one can read off the evaluations of all $t$ coefficients on the failure set. Summing the rank increments bounds total failure mass with multiplicity by $rV/t=r/X^2$. Discard labels counted more than $r/X$ times, at cost at most $1/X$.

Fix a row at layer $\ell$. Test only the at most $K$ indices below $\ell$ in the first shared slope list. At each test only successful nonjumps of the second run matter. The common history fixes $j$. Choose a relation $P(Y,W)$ remaining nonzero at all successful labels after fixing $Y$. At each such label use the local branch of $\partial_W^{e-1}P=0$ where $e$ is the multiplicity of $W=z_i(u)$. If any relevant entries occur, restrict $Y,W$ to the affine row and take the first $k$ with $\partial_W^k P$ not identically zero along it. Outside at most $d'$ roots, all relevant entries have $e=k\ge1$. The implicit function along the row is then exactly the affine coordinate. This is the later-row case of Note 439 and requires no curvature test.

This round costs at most $(r+K)d'=o(q)$ per row. At each remaining label all later directions lift linearly except possibly at $s=r-1+\lfloor r/X\rfloor$ jumps or failures of the second run. At steps already resolved in the first run use its functions. The two local functions need not be the same.

## 3. Summation and construction

Tracking the ranks of the directions and their symmetric squares as in Note 1511, Section 4, now bounds the number of layers per label by
$$
                        K+\binom{s+2}2 .
$$
We have $K=O(ZX)=o(r^2)$ and total loss $o(I)$. Substitution of (3) proves (1).

For the lower bound use only the quadratic part of Note 436. Put $m=\lceil q X\rceil$ and $a=\lfloor\log(N/q)/\log m\rfloor\sim Z/(\alpha X)$. Use labels
$$
                 (x,u)\in\{0,\ldots,q-1\}\times\{0,\ldots,m-1\}^a,
$$
padding with isolated labels. For each direction
$$
              v_b=(1,b),\qquad b\in
       \{0\}\cup\{e_i,2e_i\}\cup\{e_i+e_j:i<j\}
$$
use all complete rows $u=c+xb$. The $v_b v_b^\top$ form a basis for symmetric matrices because successive evaluation at these points determines every coefficient of a quadratic polynomial in $b$. Use the dual homogeneous quadratics $Q_b(x,u)$ as the new coordinates, so $Q_b(v_{b'})$ equals one for $b=b'$ and zero otherwise. Earlier coordinates are affine along the row while its own quadratic coefficient equals one.

Each direction moves at most two axes by at most $2q$ each. Thus each layer covers at least a $1-4q/m=1-o(1)$ fraction of the grid. There is no need for the same labels to satisfy all boundary conditions. Rows are disjoint within layers. The $\binom{a+2}2$ directions give (2).
