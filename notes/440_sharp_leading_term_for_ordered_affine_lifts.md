# 440　有序仿射提升的最大平均重数，二次首项为一半

2026-12-18 · [English proof](#english) · [秩的分段](438_rank_thresholds_and_shared_histories_on_long_rows.md#main) · [斜率与曲率](439_simultaneous_slope_and_curvature_from_one_equation.md#main) · [格盒下界](436_sharp_quadratic_layer_count_for_common_labels.md#lower)

<a id="main"></a>

## 1　从共同出现到平均重数

沿用 [433](433_long_rows_in_ordered_affine_lifts.md#main)。$N$ 个标号有实函数 $x,z_1,\ldots,z_L$。第 $\ell$ 层每行至少 $q$ 项，$x$ 互异，先前各坐标在行上均为 $x$ 的仿射函数，行在 $(x,z_\ell)$ 中每条直线至多有 $B$ 项。行数 $M$，总关联数 $I>0$，
$$
          D_*=\sum_u\max_i d_i(u),\qquad
          d_i(u)=\#\{\text{第 }i\text{ 层经过 }u\text{ 的行}\}.
$$
如果层内各行不交，$D_*$ 就是出现过的标号数。

**定理 1。** 对固定实数 $C\ge1$，令 $A(C,q)$ 为 $N\le q^C$ 且 $B=2$ 时 $I/D_*$ 的上确界。记 $s=\max(0,\lceil C\rceil-2)$。则
$$
 s+\binom{s+2}2\ \le\ \liminf_{q\to\infty} A(C,q)
 \ \le\ \limsup_{q\to\infty} A(C,q)
 \ \le\ \binom{\lfloor C\rfloor+1}2+\lfloor2C\rfloor-1 .          \tag{1}
$$
因此先令 $q$ 趋于无穷再令 $C$ 增长，上下极限的首项同为 $C^2/2$。下界已可在层内不交、异行至多交于一点的情形达到。上界允许不同标号在完全不同的层出现，也允许任意层内重数。

下面的定量版本还适用于只有对数幂长度的行。写 $Z_0=\log_2(2N)$。

**定理 2。** 当 $N$ 充分大、$q\ge Z_0^{20}$、$2\le B\le q/Z_0^{10}$ 时，置
$$
 t_f=\left\lfloor\frac{\min(\sqrt q,q/B)}{Z_0^4}\right\rfloor,
           \qquad t_c=\lfloor q/Z_0^4\rfloor .
$$
对 $p=f,c$，令 $V_p=t_p/Z_0^4$，$h_p$ 为使 $t_p V_p^{h_p}/2\ge N Z_0^2$ 的最小正整数。则
$$
              \frac I{D_*}\le (1+O(1/Z_0))
                      \left(\binom{h_c+1}2+h_f-1\right).           \tag{2}
$$
特别地，右端为
$$
   O\left(\left(\frac{\log N}{\log q}\right)^2+
                  \frac{\log N}{\log\min(\sqrt q,q/B)}\right)
$$
且隐常数绝对。这里 $f$ 用于同时检验斜率和曲率，$c$ 只检验斜率。

<a id="first"></a>

## 2　第一次分段，把可能失效的时刻压到一张同行共用的短表

去掉空层后 $L\le N$，因为在每层取一行，$z_i$ 不可能属于常数、$x$ 及之前各坐标的线性张成。用 [438](438_rank_thresholds_and_shared_histories_on_long_rows.md#main) 的概率权重 $\mu$ 和二叉树，$H=1+\lceil\log_2 L\rceil$。令 $d_p=(h_p+1)t_p$。

丢掉 $\mu(u)<1/(N Z_0^2)$ 的标号，损失权重至多 $1/Z_0^2$。用 $t_f,V_f,h_f$ 在**原表**上作 438 的分段，删去其引理 2 所有区间的例外标号，权重至多 $h_f H/Z_0^4$。对剩余标号，每个非跳变步属于一段 $[a,b]$，有 [439 引理 1](439_simultaneous_slope_and_curvature_from_one_equation.md#main) 的局部函数。对每条行按 [438 第 2 节](438_rank_thresholds_and_shared_histories_on_long_rows.md#history) 先删去至多 $h_f d_f$ 项以使历史一致。同行只需考虑 $2h_f H$ 段，每段的 $j$ 已固定。再按 439 删除例外，每行总损失至多
$$
                 E_f=h_f d_f+2h_f H(8d_f^2+Bd_f).                 \tag{3}
$$

固定标号，在仍有本标号的每一层任选一条保留行。考察第 $i$ 步，把这些行中层号 $\ell\ge i$ 的行在 $Y_{i-1}$ 中的方向记为 $v_\ell$，首坐标为一。若 $i$ 是非跳变步，设所在段为 $[a,b]$，记 $w_\ell$ 为 $v_\ell$ 到 $Y_{a-1}$ 的投影。由 439，同一个 $g_{u,i}$ 满足

* 对 $\ell>i$，新坐标的斜率等于 $\nabla g_{u,i}\cdot w_\ell$，且 $w_\ell^\top(\nabla^2 g_{u,i})w_\ell=0$；
* 若第 $i$ 层有保留行，则 $w_i^\top(\nabla^2 g_{u,i})w_i\ne0$。

所有导数在 $Y_{a-1}(u)$ 处取值。于是以后各方向加入 $z_i$ 时只是一次线性提升。若本步有保留行，删除它使对称平方秩至少下降一，因为这个二次型将其与后来所有方向分开。这对标号没有出现在当前层的步也给出所需的线性提升结论。

<a id="second"></a>

## 3　第二次只在短表上检验斜率

仍在原表上用 $t_c,V_c,h_c$ 作 438 的分段，这一次只删去引理 2 中单叶区间的例外标号，权重至多 $h_c/Z_0^4$。在第一轮跳变、第二轮不跳变的时刻 $i$，取单叶段 $[i,i]$ 的方程。在每条第 $\ell>i$ 层的行上，439 的代价至多 $d_c$，因为这一行在新增坐标中也仿射。第一轮中同行在 $\ell$ 以前共用至多 $h_f-1$ 个跳变时刻，每个时刻第二轮至多有 $h_c$ 个可能的 $j$。故每条行至多再删
$$
                            E_c=h_f h_c d_c                          \tag{4}
$$
项。此处没有对第 $i$ 层自己的行作第二次曲率检验。正因此 $t_c$ 可以接近 $q$。

所有删除均按预先固定的函数和原始的秩执行。对每个剩余标号，在最终保留的各层重新任选一条经过它的保留行。除至多 $h_c-1$ 个时刻外，余下方向的提升都是线性的。除至多 $h_f-1$ 个时刻外，有当前行时删除都使平方秩下降。

<a id="finish"></a>

## 4　相加并比较构造

跟踪 [432 第 2 节](432_quadratic_directions_in_successive_affine_lifts.md#directions) 的线性秩和对称平方秩。开始各至多一。先删除本步指定方向（若有），再加入本步坐标。第 $k$ 个可能非线性提升之前，余下方向的线性秩至多 $k$，故这一步平方秩至多增加 $k+1$。因此导致平方秩下降的删除次数至多
$$
                         1+\sum_{k=1}^{h_c-1}(k+1)=\binom{h_c+1}2 .
$$
加上第一次分段的跳变时刻，每个剩余标号出现的层数至多 $K=\binom{h_c+1}2+h_f-1$。所以
$$
  I\left(1-Z_0^{-2}-(h_fH+h_c)/Z_0^4\right)
                  \le K D_*+M(E_f+E_c).
$$
由 $h_f,h_c,H=O(Z_0)$，有 $d_f=O(\min(\sqrt q,q/B)/Z_0^3)$、$d_c=O(q/Z_0^3)$，(3)、(4) 之和为 $O(q/Z_0)$。用 $Mq\le I$ 即得 (2)。给定的对数幂门槛保证 $\log V_p$ 与相应的 $\log\min(\sqrt q,q/B)$ 或 $\log q$ 同阶。$\square$

在定理 1 的条件下，$h_c\le\lfloor C\rfloor$ 且 $h_f\le\lfloor2C\rfloor$ 对充分大的 $q$ 成立，因相应的 $q$ 幂指数分别为 $\lfloor C\rfloor+1>C$ 和 $(\lfloor2C\rfloor+1)/2>C$，足以吸收全部对数幂。

下界在 $s=0$ 时用一行抛物线。若 $s\ge1$，取 [436 的构造](436_sharp_quadratic_layer_count_for_common_labels.md#lower)，把素数取在 $4q<p<8q$ 内（伯特兰定理），横向层坐标仍取 $0,\ldots,q-1$，其余每轴盒长改为 $\lceil q\log q\rceil$。模素数的割线检验原样成立。所有平移量各分量在 $[0,8q]$ 内，故 $1-o(1)$ 比例的标号出现在全部 $s+\binom{s+2}2$ 层。固定 $s$ 后 $s+1<C$，标号数满足限制。这证明 (1)。$\square$

本篇确定的是精确仿射条件下随 $C$ 增长的首项。固定 $C$ 的逐点最优值仍可能在 (1) 的区间内变化。换成很薄的仿射带时，438 的求值秩及 439 的方程恒等式都需要另外处理。

<a id="english"></a>

## English proof

### 1. Average multiplicity

In the setting of [433](433_long_rows_in_ordered_affine_lifts.md#english), $N$ labels carry coordinates $x,z_1,\ldots,z_L$. Each row of layer $\ell$ has at least $q$ distinct abscissae, one per entry. All preceding coordinates are affine on that row, and at most $B$ entries are collinear in $(x,z_\ell)$. Let $M$ count rows, $I>0$ count incidences and $D_*=\sum_u\max_i d_i(u)$, where $d_i(u)$ is the number of rows at layer $i$ through $u$.

**Theorem 1.** Fix $C\ge1$. For $N\le q^C$ and $B=2$ let $A(C,q)$ be the supremum of $I/D_*$. Put $s=\max(0,\lceil C\rceil-2)$. Then
$$
 s+\binom{s+2}2\le\liminf_{q\to\infty} A(C,q)
 \le\limsup_{q\to\infty} A(C,q)
 \le \binom{\lfloor C\rfloor+1}2+\lfloor2C\rfloor-1 .             \tag{1}
$$
Both outer bounds have leading term $C^2/2$ as $C$ grows. The lower bound holds for disjoint rows within layers and pairwise intersections of size at most one. The upper bound allows arbitrary within-layer multiplicities and different layer sets at different labels.

**Theorem 2.** Write $Z_0=\log_2(2N)$. For sufficiently large $N$, $q\ge Z_0^{20}$ and $2\le B\le q/Z_0^{10}$ put
$$
 t_f=\left\lfloor\frac{\min(\sqrt q,q/B)}{Z_0^4}\right\rfloor,
             \qquad t_c=\lfloor q/Z_0^4\rfloor .
$$
For $p=f,c$ let $V_p=t_p/Z_0^4$ and let $h_p$ be the least positive integer with $t_pV_p^{h_p}/2\ge NZ_0^2$. Then
$$
             I/D_*\le (1+O(1/Z_0))\left(\binom{h_c+1}2+h_f-1\right).
                                                                    \tag{2}
$$
In particular the bound is $O((\log N/\log q)^2+\log N/\log\min(\sqrt q,q/B))$ with an absolute constant.

### 2. The first partition tests both derivatives

Removing empty layers gives $L\le N$, since no $z_i$ is in the span of the constant, $x$ and preceding coordinates. Use the weights and tree of [438](438_rank_thresholds_and_shared_histories_on_long_rows.md#english) with $H=1+\lceil\log_2 L\rceil$. Write $d_p=(h_p+1)t_p$ for $p=f,c$.

Discard labels of mass below $1/(NZ_0^2)$, at cost at most $1/Z_0^2$. Apply 438 to the original table with $t_f,V_f,h_f$, discarding the union in Lemma 2 for all tree intervals at cost at most $h_f H/Z_0^4$. At each remaining label, every nonjump step lies in an interval $[a,b]$ admitting the functions of [439, Lemma 1](439_simultaneous_slope_and_curvature_from_one_equation.md#english). On each row discard at most $h_f d_f$ entries to synchronize the histories. At most $2h_fH$ intervals matter per row, each with a fixed index $j$. Including the exceptions of 439, the row loses at most
$$
                   E_f=h_f d_f+2h_fH(8d_f^2+Bd_f)                   \tag{3}
$$
entries in addition to label deletions.

At a label choose one retained row from every layer still incident to it. For step $i$, let $v_\ell$ be the direction of a chosen row of layer $\ell\ge i$ in $Y_{i-1}$, normalized to first coordinate one. At a nonjump step of interval $[a,b]$ project to $Y_{a-1}$, obtaining $w_\ell$. The same function $g_{u,i}$ works for all these rows. For $\ell>i$ their new slope equals $\nabla g_{u,i}\cdot w_\ell$ and the Hessian quadratic form vanishes at $w_\ell$. When there is a row at $i$ the form is nonzero at $w_i$. All derivatives are taken at $Y_{a-1}(u)$. Thus adding the coordinate is a linear lift on the later directions, even at a step missing the label. Removing a chosen row at this step strictly lowers the rank of the symmetric squares, by the separating quadratic form.

### 3. The second partition tests slopes only

Use $t_c,V_c,h_c$ on the original table. Discard the exceptional labels of 438, Lemma 2 for leaf intervals alone, at cost at most $h_c/Z_0^4$. At a jump $i$ of the first partition that is a nonjump of the second, use the singleton interval $[i,i]$. Each row at $\ell>i$ loses at most $d_c$ entries per equation by 439, since the new coordinate is affine on this later row. Its first history before $\ell$ is shared, so at most $h_f-1$ candidate times and $h_c$ choices of the second index per time matter. The additional loss per row is at most
$$
                              E_c=h_f h_c d_c .                     \tag{4}
$$
This use of $t_c$ close to $q$ requires no curvature test on the current row.

All ranks and functions were fixed before deletion. Reselect one surviving row per incident layer. At each label the lift is linear except at most $h_c-1$ times. Removing a current row lowers square rank except at most $h_f-1$ times.

### 4. Counting

Track linear rank and symmetric-square rank as in [432](432_quadratic_directions_in_successive_affine_lifts.md#english). Each starts at most one. First remove the current direction if present, then append the coordinate. Before the $k$-th potentially nonlinear lift, linear rank is at most $k$, so square rank can increase by at most $k+1$. There are at most $1+\sum_{k=1}^{h_c-1}(k+1)=\binom{h_c+1}2$ rank-decreasing deletions. Adding the first jumps gives $K=\binom{h_c+1}2+h_f-1$ layers per remaining label. Therefore
$$
 I\left(1-Z_0^{-2}-(h_fH+h_c)/Z_0^4\right)
                    \le K D_*+M(E_f+E_c).
$$
Since $h_f,h_c,H=O(Z_0)$, we have $d_f=O(\min(\sqrt q,q/B)/Z_0^3)$ and $d_c=O(q/Z_0^3)$. The sum of (3) and (4) is $O(q/Z_0)$, so $Mq\le I$ proves (2). The stated size assumptions make $\log V_f$ comparable to $\log\min(\sqrt q,q/B)$ and $\log V_c$ comparable to $\log q$. $\square$

For Theorem 1, eventually $h_c\le\lfloor C\rfloor$ and $h_f\le\lfloor2C\rfloor$ since $\lfloor C\rfloor+1>C$ and $(\lfloor2C\rfloor+1)/2>C$. For $s=0$ use one parabola. Otherwise use [436](436_sharp_quadratic_layer_count_for_common_labels.md#english) with a prime $4q<p<8q$ by Bertrand's postulate, abscissae $0,\ldots,q-1$ and other side lengths $\lceil q\log q\rceil$. The secant test modulo $p$ is unchanged. All shifts lie coordinatewise in $[0,8q]$, so a $1-o(1)$ fraction of labels occur in every one of the $s+\binom{s+2}2$ layers. Now $s+1<C$ for this positive $s$, giving the required size bound. $\square$

The leading term is for exact affine restrictions. The evaluation ranks and identities in 438 and 439 still require new arguments for thin strips.
