# 2079　同一行的多份速度在一个尺度读出，例外项至多为二的幂

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [坐标盒](2078_charging_reciprocal_mass_in_coordinate_boxes_up_to_three_projections.md#main) · [逐点斜率差](1827_slope_scales_about_arbitrary_site_centres_on_approximately_straight_rows.md#main) · [原来的分支](494_a_common_scale_or_a_prescribed_order_of_projected_gaps.md#main) · [有限核验](../experiments/handbook_20261223/boxes_binary_depth_and_hyperbolic_orbits.py) · [English proof](#english)

<a id="main"></a>

给定有限标号、正质量 $\mu_p$ 和 $b\ge2$ 个实坐标 $Z_j(p)$，总质量至多一。给定 $0<\sigma<1$，每项质量至多 $\sigma$，写
$$
      L=\log_2(2/\sigma),\qquad r=\min(b,3),\qquad
                       s=\binom{b-1}{r-1}.
$$
固定 $C\ge1$。一行内参数 $t_p$ 互异，全部坐标在行上分别严格单调。对每一坐标有 $\lambda_j>0$ 使行上
$$
            \lambda_j|\Delta t|\le|\Delta Z_j|
                          \le C\lambda_j|\Delta t| .                 \tag{1}
$$
行、参数和速度都可以事后指定。

**定理。** 取正整数 $a$，置 $H=(2/\sigma)^{b/(ra)}$。每个标号可预列一张整数向量表 $\mathcal T_p$，使每行除去质量至多 $2^{a-1}\sigma$ 后，每个余项有一个 $D_p>0$ 满足
$$
     \boxed{\quad
              (\lfloor\log_2(\lambda_j D_p)\rfloor)_{j=1}^b
                          \in\mathcal T_p .\quad}                    \tag{2}
$$
表长满足
$$
             \sum_p\mu_p |\mathcal T_p|^{r/b}
                   \ll_{b,C} H^{r/b} L^r .                         \tag{3}
$$
特别地，两份或三份坐标时，平均表长至多 $O_C(\sigma^{-1/a} L^b)$。精确直行可取 $C=1$。

## 1　按每组三个坐标给一份权

对每个大小为 $r$ 的下标集 $J$，只在这些坐标中作 [2078](2078_charging_reciprocal_mass_in_coordinate_boxes_up_to_three_projections.md#main) 的盒 $B_J(p,q)$，取 $\gamma=1/(64C)$。对 $\nu\in\mathbb Z^J$ 定义
$$
   w_{p,J}(\nu)=
    \sum_q\frac{\mu_q}{\max\{\sigma,\mu(B_J(p,q))\}},
$$
只加满足
$$
           2^{\nu_j-2}\le |Z_j(q)-Z_j(p)|
                          \le 4C\,2^{\nu_j}\quad(j\in J)
$$
的项。每对计入有界次，所以
$$
                    \sum_p \mu_p \|w_{p,J}\|_1\ll_C L^r .         \tag{4}
$$
在 $\mathcal T_p$ 中列入恰好满足
$$
              \prod_{|J|=r}w_{p,J}(\nu|_J)^{1/s}\ge H^{-1}         \tag{5}
$$
的全向量 $\nu$。对所有 $\nu$ 求和，有
$$
         |\mathcal T_p|\le H\prod_{|J|=r}\|w_{p,J}\|_1^{1/s}.
$$
确实，每个坐标下标恰好在 $s$ 个因子里。逐坐标求和时对含该下标的 $s$ 个因子用 Hölder 不等式，即把这 $s$ 份权各自对该坐标求和。只有有限支撑，零权情形直接成立。两边取 $r/b$ 次幂后右侧的乘积变成几何平均。用算术平均和 (4) 得 (3)。

<a id="halves"></a>

## 2　对未读出的项每次只分成两份

取任一行，只对找不到 (2) 的项建树。质量至多 $\sigma$ 时停止，否则参数跨度 $D>0$。把当前的参数区间等分成两半，中点只分给一边。每个孩子均非空，跨度 $D'\le D/2$。

在节点 $A$ 和坐标组 $J$，用 $M_J(A)$ 记当前各坐标极值区间向两端各放宽 $\lambda_j D/8$ 后所得盒的**全表**质量。定义
$$
                      W(A)=\prod_{|J|=r}M_J(A)^{1/s}.
$$
对一个孩子 $A'$，取另一半外端的父节点标号 $p$，离孩子全部参数至少 $D/2$。令 $\nu_j=\lfloor\log_2(\lambda_jD)\rfloor$。由单调性和 (1)，凡在孩子的 $J$ 组放宽盒内的 $q$，都有
$$
         (1/2-1/16)\lambda_j D\le |Z_j(q)-Z_j(p)|
                  \le (C+1/16)\lambda_j D \quad (j\in J).
$$
因此它计入 $w_{p,J}(\nu|_J)$。$B_J(p,q)$ 还在父放宽盒内，因为孩子用了至多 $1/16$ 的余量，另有 $\gamma(C+1/16)<1/16$。父质量大于 $\sigma$，所以
$$
            \frac{M_J(A')}{M_J(A)}\le w_{p,J}(\nu|_J).
$$
对所有 $J$ 用的是**同一端点**。该端点未能读出 (2)，故 (5) 失败，给出 $W(A')<W(A)/H$。

<a id="cutoff"></a>

## 3　末层的质量

根的 $W$ 至多一，质量为 $u$ 的节点有 $W\ge u^{b/r}$。若深度达到 $a$，该节点 $W<H^{-a}=(\sigma/2)^{b/r}$，质量严格小于 $\sigma/2$。因此它是叶子，与兄弟合计质量小于 $\sigma$。实际上这和父亲仍在分裂相矛盾。于是深度至多 $a-1$，至多 $2^{a-1}$ 个叶子，每个至多有 $\sigma$ 的质量，得证。$\square$

---

<a id="english"></a>

# Reading several speeds at one scale with a binary bound on exceptions

Let a finite set of labels have positive masses $\mu_p$ of total at most one, and $b\ge2$ real coordinates $Z_j(p)$. Assume each mass is at most $\sigma$, with $0<\sigma<1$, and put
$$
      L=\log_2(2/\sigma),\qquad r=\min(b,3),\qquad
                        s=\binom{b-1}{r-1}.
$$
Fix $C\ge1$. On each row there are distinct parameters $t_p$. Each coordinate is strictly monotone on the row, with some $\lambda_j>0$ satisfying
$$
            \lambda_j|\Delta t|\le|\Delta Z_j|
                           \le C\lambda_j|\Delta t| .                \tag{1}
$$
Rows, parameters and speeds may all be chosen afterwards.

**Theorem.** For a positive integer $a$ write $H=(2/\sigma)^{b/(ra)}$. Each label can be given a predetermined list $\mathcal T_p$ of integer vectors. On every row, after discarding mass at most $2^{a-1}\sigma$, every remaining label admits a $D_p>0$ with
$$
     \boxed{\quad
              (\lfloor\log_2(\lambda_j D_p)\rfloor)_{j=1}^b
                          \in\mathcal T_p .\quad}                    \tag{2}
$$
The sizes satisfy
$$
             \sum_p\mu_p |\mathcal T_p|^{r/b}
                   \ll_{b,C} H^{r/b} L^r .                         \tag{3}
$$
In particular for two or three coordinates the mean size is $O_C(\sigma^{-1/a} L^b)$. Exact straight rows have $C=1$.

## 1　Weights on groups of at most three coordinates

For every $r$-element index set $J$ take the box $B_J(p,q)$ of [2078](2078_charging_reciprocal_mass_in_coordinate_boxes_up_to_three_projections.md#english) in just those coordinates, with $\gamma=1/(64C)$. For $\nu\in\mathbb Z^J$ set
$$
          w_{p,J}(\nu)=
        \sum_q\frac{\mu_q}{\max\{\sigma,\mu(B_J(p,q))\}},
$$
where the sum uses only
$$
           2^{\nu_j-2}\le |Z_j(q)-Z_j(p)|
                          \le 4C\,2^{\nu_j}\quad(j\in J).
$$
Every pair contributes boundedly many times. Thus
$$
                    \sum_p \mu_p \|w_{p,J}\|_1\ll_C L^r .         \tag{4}
$$
List precisely the full vectors satisfying
$$
              \prod_{|J|=r}w_{p,J}(\nu|_J)^{1/s}\ge H^{-1} .       \tag{5}
$$
Summing over all $\nu$ gives
$$
         |\mathcal T_p|\le H\prod_{|J|=r}\|w_{p,J}\|_1^{1/s}.
$$
Indeed each coordinate index occurs in $s$ factors. Sum over coordinates in turn, applying Hölder to the $s$ factors containing the current index. This replaces each affected weight by its sum over that coordinate. Supports are finite and zero weights cause no problem. Raising to power $r/b$ makes the product a geometric mean. Bound it by the arithmetic mean and use (4) to obtain (3).

## 2　Only two children at each split

Fix a row. Build a tree on just the labels failing (2). Stop at mass at most $\sigma$. Otherwise the parameter span $D$ is positive. Bisect the parameter interval, assigning a midpoint to just one side. Each child is nonempty and has span $D'\le D/2$.

For node $A$ and group $J$, write $M_J(A)$ for the mass in the **full table** inside the coordinate ranges of $A$ expanded at both ends by $\lambda_j D/8$. Put
$$
                      W(A)=\prod_{|J|=r}M_J(A)^{1/s}.
$$
For a child $A'$ take the parent endpoint $p$ in the other half, at parameter distance at least $D/2$ from the whole child. Let $\nu_j=\lfloor\log_2(\lambda_jD)\rfloor$. By monotonicity and (1), each $q$ in the expanded child box on $J$ has
$$
         (1/2-1/16)\lambda_j D\le |Z_j(q)-Z_j(p)|
                    \le (C+1/16)\lambda_j D \quad (j\in J).
$$
It contributes to $w_{p,J}(\nu|_J)$. Also $B_J(p,q)$ is in the expanded parent box, since the child uses at most $1/16$ of the margin in units of $\lambda_j D$, and $\gamma(C+1/16)<1/16$. The parent mass exceeds $\sigma$, so
$$
                   M_J(A')/M_J(A)\le w_{p,J}(\nu|_J).
$$
All groups use the **same endpoint**. It fails (2), so (5) fails and $W(A')<W(A)/H$.

## 3　The last split with arbitrary masses

At the root $W\le1$. A node of mass $u$ has $W\ge u^{b/r}$. If a node has depth $a$, then $W<H^{-a}=(\sigma/2)^{b/r}$. Its mass and that of its sibling are each less than $\sigma/2$. Their parent should have stopped. Thus the depth is at most $a-1$, giving at most $2^{a-1}$ leaves of mass at most $\sigma$ each, as required. $\square$
