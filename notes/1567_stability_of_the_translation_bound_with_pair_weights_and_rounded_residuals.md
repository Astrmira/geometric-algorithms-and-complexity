# 1567　平移表可以逐对改权，允许取整和小比例失真

2026-12-25 UTC · 手册第 2 问 · [局部秩](1564_translated_powers_mixed_derivatives_and_rectangles_without_linear_terms.md#english) · [一致划分](1565_a_uniform_partition_bound_from_the_rank_of_translated_powers.md#english) · [平移弱网](1566_sharp_weak_net_exponents_for_translates_with_low_rank_power_tables.md#english) · [English proof](#english)

<a id="main"></a>
## 1　对误差大小的要求

固定 $m,r,C\ge1$，前两者为整数，$r\ge m+1$。设 $|F_{ij}|\le T$，每行有一批平移量 $b$，每列有一批平移量 $t$，各批在 $[-8T,8T]$ 内无大于常数的覆盖半径。实矩阵 $A$ 用 $(i,b)$ 和 $(j,t)$ 编号。记 $D=F_{ij}+b+t$。给定固定 $\xi>0$，存在 $\delta>0$，使下列条件足以保持 [上一结论](1566_sharp_weak_net_exponents_for_translates_with_low_rank_power_tables.md#english) 的上界主幂和 $\xi$ 的余量：
$$
   \operatorname{rank} A\le r,\quad 1/C\le|c_{ij}|\le C,\qquad
   |A_{ib,jt}-c_{ij}D^m|\le \delta |D|^m+C(1+|D|)^{m-1}.            \tag{1}
$$
权 $c_{ij}$ 无须分解，符号任意，但同一对 $i,j$ 的各次平移共用它。特别地，在取幂前把误差逐项取整或加入任意固定有界扰动，取 $\delta=0$ 已经足够。

这里所需的平移量可在一张辅助表上提供，不必把所有这些行列用于测试或加入点表。固定小比例失真的上限可以依赖 $\xi$。不能据此对任意给定比例直接让 $\xi$ 趋零。

## 2　分母从何而来

在混合差大的子表上把平移量对准基行和基列，再按混合差重标。次数 $m$ 与 $m-1$ 的两个系数表各自接近有界秩矩阵。它们的比给出重标后的生成表。极限局部函数变为两个内积之商，分母远离零。平移幂表中乘在外面的权在局部缩放时趋于非零常数，因此混合秩的同一个三角数限制仍然成立。

<a id="english"></a>
# Stability of the translation bound under pair weights and rounding

**Abstract.** In the translated power criterion, each row and column pair can have its own multiplier, without any factorization assumption on the multipliers. A fixed bounded perturbation before taking the power is allowed. For each exponent allowance one can also tolerate a sufficiently small fixed relative error. At large oscillation the limiting local functions are quotients of two inner products.

## 1. Hypotheses and conclusion

Fix integers $m\ge1$, $r\ge m+1$, constants $C,h\ge1$ and $T\ge2$. Let $F$ be as in [Note 1566](1566_sharp_weak_net_exponents_for_translates_with_low_rank_power_tables.md#english). For each row $i$ take a finite set of shifts $b$ and for each column $j$ a finite set of shifts $t$, each within distance $h$ of every requested value in $[-8T,8T]$ in the sense that each requested value has some such approximation. Suppose there is a real matrix $A$ of rank at most $r$ on the extended indices and real numbers $c_{ij}$ with
$$
 \begin{gathered}
     C^{-1}\le |c_{ij}|\le C,\qquad D=F_{ij}+b+t,\\
     |A_{ib,jt}-c_{ij}D^m|
                     \le\delta |D|^m+C(1+|D|)^{m-1}.                \tag{1}
 \end{gathered}
$$
The shifts here are auxiliary probes. The point list need not include the probes.

**Theorem 1.** Write $s=\max\{j\ge0:\binom{j+m+1}{m}\le r\}$. For each $\xi>0$ there exists $\delta>0$, depending only on $\xi,m,r,C,h$, for which the following hold.

1. [The partition estimate (2) of Note 1565](1565_a_uniform_partition_bound_from_the_rank_of_translated_powers.md#english) holds with a constant final tolerance depending on the fixed parameters.
2. Under the other hypotheses on the tests in [Note 1566, Section 1](1566_sharp_weak_net_exponents_for_translates_with_low_rank_power_tables.md#english), their piercing number is $O(T^{1+s+\xi})$.

One may take $\delta=0$ for arbitrary uniformly bounded perturbations of the residual before taking the power, enlarging $C$ as needed. This follows from the binomial theorem.

## 2. Limiting quotients

We prove the uniform step in Section 4 of Note 1565 with $p=s+\xi/2$. If there were no positive relative tolerance and uniform bound $K$ giving that step, take failures with $\delta$ tending to zero, $K$ tending to infinity and submatrix oscillations $W\ge K$. Use base row and column $0$ within each submatrix and write
$$
          G_{ij}=(F_{ij}-F_{i0}-F_{0j}+F_{00})/W.
$$
For each of $m+1$ distinct fixed values $u$ and $v$ in $[-1,1]$, including zero in both lists, use shifts within $h$ of
$$
                  -F_{i0}+Wu,\qquad -F_{0j}+F_{00}+Wv .
$$
These targets have magnitude at most $6T$. Repeated probes cause no problem. Dividing by $W^m$ gives a matrix of rank at most $r$ within $O_{m,C,h}(\delta+1/W)$ entrywise of
$$
                          c_{ij}(G_{ij}+u+v)^m .                     \tag{2}
$$
Indeed $|G_{ij}|\le1$ and the perturbation in the normalized argument is at most $2h/W$.

Extract by interpolation at $v=0$ the coefficient of $u^m$ and $1/m$ times that of $u^{m-1}$. The resulting two matrices each have rank at most $r$, and approach $c_{ij}$ and $c_{ij}G_{ij}$ uniformly. Factor each with bounded coordinates by the largest-minor argument of Note 1565. For two pairs of $r$-vectors on the rows and columns, write
$$
            D_0(x,y)=x_1\cdot y_1,\quad N_0(x,y)=x_2\cdot y_2 .
$$
The row and column coordinates are in fixed compact boxes. In particular $|D_0|\ge1/(2C)$ on all actual pairs for late tables and $G_{ij}=N_0/D_0+o(1)$ there.

Pass to weak limits of the two measures. On the product of the supports $|D_0|\ge1/C$, and with $f=N_0/D_0$ the kernel
$$
                D_0(x,y)(f(x,y)+u+v)^m                             \tag{3}
$$
has rank at most $r$ for all shifts, by (2), finite determinants and interpolation. Choose analytic patches of least dimension with positive mass as in Note 1565, Section 3. Restrict them if necessary to a product around a pair of support points where $|D_0|>1/(2C)$. The zero-set argument on these patches extends the rank constraint to the whole product.

The proof of [Proposition 1 of Note 1564](1564_translated_powers_mixed_derivatives_and_rectangles_without_linear_terms.md#english) applies also to (3). Subtracting the two axial restrictions of $f$ only reindexes the shifts. After scaling around a chosen point, the exterior multiplier tends to the nonzero value of $D_0$ there, so the limiting rank lower bound is unchanged. Hence the mixed rank of $f$ is at most $s$. At a pair of maximal mixed rank in the support use Theorem 3 of that note with exponent allowance $\xi/8$. The quotient is uniformly continuous near compact subsets of these patches. Thus replacing each vector in a sufficiently small open thickening by a nearby vector on its patch changes $f$ by less than $1/(16H)$ for any fixed $H$. Together with the uniform error for $G_{ij}$ this transfers the rectangle partition just as in Section 3 of Note 1565.

The product probability of the selected rectangle has a lower bound independent of the fixed $H$. Its child count is at most $C_*H^{s+\xi/8}$, so for sufficiently large fixed $H$ the entropy difference in (4) of Note 1565 is less than $-1$. This contradicts the failures. We may decrease the resulting $\delta$ to at most $1/(2C)$.

## 3. Terminal rectangles and the row count

At any submatrix of oscillation $W$ let
$$
                B_{ij}=F_{ij}-F_{i0}-F_{0j}+F_{00}.
$$
Use one row probe near $-F_{i0}$ for each row and column probes near
$$
                       -F_{0j}+F_{00}+v,\qquad -W\le v\le W,
$$
with integer $v$ and both endpoints allowed. The target magnitude is at most $6T$. For fixed $i,j$ one can take $v$ within one of $-B_{ij}$. Then $|D|\le1+2h$ and the corresponding $|A_{ib,jt}|$ is at most a constant $C'$. If $|B_{ij}-B_{i'j}|$ exceeds a sufficiently large constant $L_0$, the row probe for $i'$ at that same column has absolute value greater than $C'+1$. In fact
$$
            |A_{i'b',jt}|\ge (2C)^{-1}|D'|^m-C(1+|D'|)^{m-1}
$$
with $|D'|\ge|B_{ij}-B_{i'j}|-1-2h$.

All probe rows have maximum norm $O((1+W)^m)$ and lie in a space of dimension at most $r$. A maximal unit-separated set of probe rows has size $O((1+W)^{mr})$ by volume comparison. Two rows assigned to one center of a unit net need not be at distance one from each other, but their $B$ rows are each within $L_0$ of the center's $B$ row. Thus a part has mixed oscillation at most $4L_0$. At $W<K$ this uses a bounded number of parts and gives the terminal step of the partition proof. The summation of Note 1565, Sections 4 and 5, now proves assertion 1 with allowance $\xi/2$.

For the initial row reduction of the piercing proof use a probe within $h$ of zero per row and column probes near every integer in $[-\lceil T\rceil,\lceil T\rceil]$. The same separation argument now applies directly to $F$ and gives at most $O(T^{mr})$ representative rows within constant error. Use assertion 1 in the removal rounds of Note 1566. The number of rounds is $O(\log(2T))$, and the constant tolerance merely increases the width of the lists on a rectangle. This proves assertion 2. $\square$

The weight may vary freely with $i,j$ but is fixed over the translates of that pair. The permitted relative error may depend on the exponent allowance. The proof does not allow arbitrary fixed two-sided distortion at every translated entry.
