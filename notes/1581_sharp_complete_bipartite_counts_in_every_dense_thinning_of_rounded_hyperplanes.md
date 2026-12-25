# 1581　任意保留固定比例真关联后，完全二分图计数的主幂和对数

2026-12-25 UTC · 手册第 2 问 · [一般计数定理](1580_all_fixed_subgraph_counts_survive_thinning_and_are_given_by_real_sublevel_volumes.md#main) · [最大矩形与轮廓](1520_a_rectangle_bound_for_nonnegative_affine_losses_and_a_sharp_profile_gap.md#main) · [English proof](#english)

<a id="main"></a>
## 1　每一对边长的公式

取整超平面表中任意保留至少 $\delta M^{2s+1}$ 条真关联。固定 $p,q\ge1$，令 $u=p-1,\ v=q-1,\ m=\min(s,u)$。定义
$$
 \begin{aligned}
 a_i&=s+u+1-2i\quad(1\le i\le m),\\
 \gamma&=\sum_{i=1}^m\min(v,a_i)
          =\min_{0\le j\le m}\{jv+(u-j)(s-j)\},\\
 \ell&=\#\{1\le i\le m:a_i=v\}.
 \end{aligned}
$$
这里 $j$ 为整数，$\ell$ 只能取 $0,1$。

**定理。** 在所有上述保留方式下，$K_{p,q}$ 的保侧带标号单射数与同态数都为
$$
                     \Theta_{s,p,q,\delta}\big(M^{1+s(p+q)-\gamma}(\log M)^\ell\big).
$$
例如 $s=1$ 时，$p=q\ge2$ 得到 $M^{p+2}\log M$，$p\ne q$ 得到 $M^{2+\max(p,q)}$。四环的对数项经任意正比例删选仍在。$s\ge2$ 时四环已无对数项。

## 2　直接算体积

把第一行与第一列的 $p+q-1$ 个高度残差取作变量，余下的是两个矩阵相乘后所有元素都小的条件。这个矩阵乘积的指数在降秩回归中已知。这里给出一个只用逐行正交化、按长度分组的证明。对数出现的充要条件是恰有一个方向上行数与列数产生相同的尺度代价。将体积转回任意删选后的单射数，使用的是[一般计数定理](1580_all_fixed_subgraph_counts_survive_thinning_and_are_given_by_real_sublevel_volumes.md#main)。

<a id="english"></a>
# Sharp counts of complete bipartite graphs after arbitrary thinning

**Abstract.** We compute the order of the number of copies of each fixed complete bipartite graph in every subgraph retaining a positive fraction of the rounded hyperplane incidences. The answer includes a single logarithm at certain integer parameters. We derive the volume estimate for a product of two matrices directly by orthogonalization and use the counting theorem for arbitrary thinning.

## 1. Statement

Fix positive integers $s,p,q$ and a real $0<\delta\le1$. Use the integer graph of [Note 1580](1580_all_fixed_subgraph_counts_survive_thinning_and_are_given_by_real_sublevel_volumes.md#english) with edges $y=b+\lfloor a\cdot x/M\rfloor$, and take any subgraph $G$ retaining at least $\delta M^{2s+1}$ edges. Put
$$
 \begin{aligned}
 u&=p-1,\qquad v=q-1,\qquad m=\min(u,s),\\
 a_i&=s+u+1-2i\quad(1\le i\le m),\\
 \gamma&=\sum_{i=1}^m\min(v,a_i)
          =\min_{0\le j\le m}\big(jv+(u-j)(s-j)\big),\\
 \ell&=\#\{i:1\le i\le m,\ a_i=v\}.
 \end{aligned}
$$
The minimum is over integers. The two expressions for $\gamma$ agree by taking the first $j$ summands at cost $v$ and summing the remaining $a_i$. Since the $a_i$ decrease strictly, $\ell\in\{0,1\}$.

**Theorem 1.** Counting labeled maps with the $p$ vertices on the row side,
$$
  \operatorname{inj}(K_{p,q},G)\asymp\operatorname{hom}(K_{p,q},G)
                   \asymp M^{1+s(p+q)-\gamma}(\log M)^\ell .        \tag{1}
$$
The constants are uniform in $G$ for the stated fixed data. For $s=1$ the power is $2+\max(p,q)$ and the logarithm occurs exactly for $p=q\ge2$. For $p=q=2$ and $s\ge2$ the order is $M^{4s}$.

## 2. Removing the heights

Write $t=1/M$. In the volume of Note 1580 replace the bound on the Euclidean norm of the $pq$ residuals $d_{ij}=Y_j-B_i-A_i\cdot X_j$ by a bound on their largest absolute value. These bounds differ by a fixed factor. Keep $B_1$, and use the $p+q-1$ residuals on the first row and first column as the remaining height variables. The absolute Jacobian is one. Put $U_i=A_{i+1}-A_1$ and $V_j=X_{j+1}-X_1$. The identity
$$
 d_{i+1,j+1}-d_{i+1,1}-d_{1,j+1}+d_{11}=-U_i\cdot V_j
$$
shows that the volume is comparable to
$$
                 t^{p+q-1} W(t),
$$
where $W(t)$ is the volume of pairs of matrices $U$ of size $u\times s$ and $V$ of size $s\times v$, in fixed unit boxes, with all entries of $UV$ of magnitude at most $t$.

Indeed, for the upper bound all differences are bounded by two and the product entries by $4t$. For the lower bound restrict $B_1,A_1,X_1$ and all differences to sufficiently small fixed boxes about zero. Restrict the chosen residuals and each product entry to magnitude at most $c t$ for small fixed $c>0$. All recovered heights lie in the original box and the required Euclidean bound holds. Changing any of these box sizes or thresholds by fixed factors is harmless by simultaneous constant scaling of both matrices.

## 3. The product estimate

The exponent and multiplicity for the matrix product are familiar from reduced-rank regression. See [Aoyagi and Watanabe](https://www.sciencedirect.com/science/article/abs/pii/S0893608005000559) and [Treisman, Theorem A and Section 4.4](https://arxiv.org/pdf/2612.21638#page=2). We include an elementary argument for the precise estimate used here,
$$
                         W(t)\asymp t^\gamma(1+\log(1/t))^\ell
                       \qquad(0<t\le1/2).                          \tag{2}
$$

For the upper bound order the rows of $U$ greedily. At each step choose a remaining row of maximum distance from the span of previous rows. There are at most $u!$ orders. Discard the null set of matrices of less than maximal rank. Write $e_i$ for the unit direction of the perpendicular component of the $i$-th chosen row, and $r_i$ for its length, $1\le i\le m$. Use dyadic scales $\rho_i/2<r_i\le\rho_i$, bounded above by a fixed constant. Every later row has component along $e_i$ of absolute value at most $\rho_i$.

Integrate rows in their chosen order. The perpendicular part at step $i$ has volume $O(\rho_i^{s-i+1})$, and $u-i$ later rows each pay a factor $O(\rho_i)$ for their component along $e_i$. These bounds hold conditionally on previously chosen rows. The total cost in $U$ is $O(\prod_i \rho_i^{a_i})$. Given $U$, for a column $w$ of $V$ the product bounds imply
$$
                        |e_i\cdot w|\le C_i\min(1,t/\rho_i).
$$
Indeed the earlier components contribute at most $\sum_{j<i} C_j t$ to the $i$-th dot product by the preceding row bounds. Divide by $r_i>\rho_i/2$ and also use the fixed norm bound on $w$. The $v$ columns therefore contribute at most a constant times $\prod_i\min(1,t/\rho_i)^v$.

Dropping the order restrictions on the dyadic scales, sum separately in each coordinate. The sum of $\rho^{a_i}\min(1,t/\rho)^v$ is comparable to $t^{\min(a_i,v)}$, with one extra factor $1+\log(1/t)$ exactly when $a_i=v$. This proves the upper bound in (2).

For the lower bound take the rows in a fixed order, without greedy comparisons. Prescribe perpendicular lengths in $[\rho_i,3\rho_i/2]$ and require every component along an earlier $e_j$ to be at most $\rho_j$ in absolute value. If $u>s$, rows after step $s$ have only these components. Take all scales sufficiently small depending on the dimensions. The volume in the unit box is at least a constant times $\prod_i\rho_i^{a_i}$. For every column of $V$ allow components of size at most $c\min(1,t/\rho_i)$ along $e_i$ and at most $c$ in each remaining orthonormal direction. A small fixed $c$ ensures all product bounds.

For $a_i>v$ choose $\rho_i$ a fixed small constant. For $a_i<v$ choose $\rho_i$ of order $t$. When $a_i=v$, let $\rho_i$ run over all dyadic scales between $t$ and the fixed small constant. Each choice gives volume at least a constant times $t^\gamma$ and these sets are disjoint by the prescribed perpendicular lengths. This proves (2) for small $t$, which suffices. Empty matrices contribute the factor one.

Finally multiply $t^{p+q-1}W(t)$ by $M^{(s+1)(p+q)}$ and apply [Theorem 1 of Note 1580](1580_all_fixed_subgraph_counts_survive_thinning_and_are_given_by_real_sublevel_volumes.md#english). This proves (1). $\square$
