# 1523　共用半代数编码的凸集弱网，参数维数给出可达到的上界主幂

2026-12-25 UTC · 手册第 2 问 · [中心候选](1521_dual_trace_growth_and_weak_nets_with_guaranteed_halfspace_depth.md#main) · [带质量的逆向结果](1522_a_robust_inverse_theorem_for_weak_nets_from_populated_sign_patterns.md#main) · [下界](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main) · [English proof](#english)

<a id="main"></a>
## 1　不要求知道映射的公式

固定环境维数 $d$ 和正整数 $e,h$。每个标号给出一个点 $p\in\mathbb R^d$ 及一个编码 $u_p\in\mathbb R^e$。假定每个闭半空间在点表上的迹，在编码上可以用至多 $h$ 个次数至多 $h$ 的多项式符号的布尔组合给出。编码固定，公式及任意实系数可以逐半空间更换。

**定理 1。** 在这个条件下，全部凸集有大小
$$
                         O_{d,e,h}(R^e\log^{C_{d,e,h}}(2R))
$$
的弱 $1/R$ 网。还可以要求对任意固定 $\eta>0$，每个重子表都能在网里找到在该表上半空间深度至少 $c n/R^{e+\eta}$ 的点，此时常数也可依赖 $\eta$。同一有界次数有理映射在任意参数点上的像满足条件，无须位数或条件数界。

**定理 2。** 对每个 $e\ge2$，当
$$
                    d\ge\binom{e+2}2-2
$$
时，仅用同一个二次多项式映射和整数输入就能迫使 $\Omega_e(R^e)$ 个弱网点。可以另选一个次数有界的有理映射，使像落在同一球面上。两边给出相同的主幂。上界仍有多对数因子，充分环境维数也没有证明必要。

特别地，四维或五维的同一个二参数有界次数有理像上，最坏主幂已经是二。五维的三个参数给出上界主幂三。前提是所有相关测试能在同一批编码上低复杂度地表达。允许每个标号独立换任意一张曲面时，这个前提未必满足。逐点换曲线并控制系数位数的五维结论见 [1495](1495_nearly_cubic_weak_nets_in_five_dimensions_with_a_free_parameter_at_each_label.md#main)。

<a id="english"></a>
# Weak nets on a common parameter space

**Abstract.** Suppose each halfspace trace on a list in $\mathbb R^d$ can be read on a common encoding by $e$ real parameters per label using a Boolean combination of boundedly many bounded-degree polynomial signs. The list admits a weak net for convex sets of size $O(R^e\log^C(2R))$. For $d\ge\binom{e+2}2-2$, $e\ge2$, a single quadratic map already gives a matching lower exponent. We also give a spherical version. The exponent uses the dimension of the encoding, with no bound on numerical precision.

## 1. A partition of the labels

Fix positive integers $d,e,h$. For each label $p$ of a finite input in $\mathbb R^d$ let $u_p\in\mathbb R^e$ be given. Assume that for each closed halfspace its membership on the labels is expressible by a Boolean combination of at most $h$ signs of real polynomials in $u_p$ of degree at most $h$. The formula may depend on the halfspace. The list of codes is common to all tests. For example a fixed polynomial or rational parametrization of bounded degree has this property. For a rational coordinate one can clear denominators using a positive common square on the finite domain of definition.

**Partition lemma.** On every sublist of $N$ labels and for every $2\le v\le N^{1/e}$ there is a partition into $O_{d,e,h}(v^e)$ parts of size at most $2N/v^e$. Every halfspace cuts at most $C_1 v^{e-1}$ parts, where a cut means that both membership bits occur in the part.

For each of the finitely many halfspace traces choose one formula. Replace three-way signs by pairs of strict tests using small shifts of each polynomial, so that all test values at the codes are nonzero and the memberships do not change. Perturb the codes independently into general position while preserving these finitely many signs. This changes no physical input point. In particular for each needed degree $j$, any collection of at most $\binom{e+j}{e}$ vectors of all monomials of degree at most $j$ may be taken independent. The monomials are independent functions, so one obtains a nonsingular evaluation matrix by successively choosing points, and the genericity assertions follow by avoiding finitely many polynomial zero sets.

Apply [polynomial ham sandwich as in Kaplan, Matoušek and Sharir](https://arxiv.org/abs/1102.5391) for $\lceil\log_2 v^e\rceil$ steps. At step $i$ starting at zero bisect all current sign classes at once using the least degree with more than $2^i$ monomials. The zero labels have independent evaluation vectors, since they all lie in a proper hyperplane of the lifted space. Thus a small perturbation of the coefficients assigns their signs individually to make both children of every class of size at most the ceiling of half its size. The product of the partition polynomials has degree $O_e(v)$. No code is on its zero set.

Use the connected components of the complement of this zero set. The number of components is $O_e(v^e)$ and the size bound follows from the sign classes. A test changing sign in a component has a zero there. The [component bound of Barone and Basu](https://arxiv.org/abs/1104.0636) applied to its fixed-degree zero set and the partition product bounds the number of such components by $O_{e,h}(v^{e-1})$. Constant tests cause no cuts. Taking the union over the shifted tests in a formula gives the lemma.

## 2. Weak nets and depth

**Theorem 1.** Fix any $b>e$. For $R\ge2$ one can list $O(R^e\log^C(2R))$ points so that for every assignment of weights in $[0,1]$ of total at least $n/R$, one point has halfspace depth at least $c n/R^b$ for these weights. Constants may depend on $d,e,h,b$.

At a node of size $N$ and ratio $r$, choose $v=r^\gamma$ for a small fixed $\gamma>0$. When $v^e>N$ use every label as a singleton part. Otherwise use the partition lemma. Choose one representative per part. Include the center candidates of Note 1521, Section 1, whose size is $O(v^{e a_d})$ for a constant $a_d$. Choose $\gamma<1/a_d$. When $r$ is bounded take a sufficiently large constant $v$ instead.

Assign to each representative the entire mass of its part. Suppose some halfspace containing a selected center with representative depth at least $N/((d+1)r)$ has original mass less than $N/(2(d+1)r)$. The cut parts must carry at least $N/(2(d+1)r)$ mass. Some part thus has mass at least $N/(2(d+1)C_1 r v^{e-1})$. This cannot occur for singleton parts. In general the ratio needed on that part is at most
$$
                          r'=4(d+1) C_1 r/v .
$$
Use this as an upper bound for the ratios passed to the children. At bounded $r$ choose the fixed $v$ so $r'<1$.

To keep the depth guarantee even on a smaller part, use its actual size $N'$ and ratio
$$
                 r''=2(d+1)C_1 r v^{e-1} N'/N\le r'
$$
and skip ratios below one. Then for $b>e$,
$$
 \frac{N'}{(r'')^b}\ \ge\
       \frac{N}{r^b}\frac{2 v^{b-e}}{(4(d+1)C_1)^b}
                   \ \ge\ \frac{N}{r^b}
$$
when $r$ is large, using $N'/N\le 2/v^e$ and $b>1$. This proves the depth claim by induction. At each nonterminal node the sum of the child ratios to power $e$ is $O(r^e)$ and $r'\le r^{1-\gamma/2}$ for large $r$. There are $O(1+\log\log(3R))$ levels of recursion. The resulting cost is $O(R^e\log^C(2R))$. Positive depth on indicators implies the weak-net claim by separation. $\square$

## 3. A matching exponent

**Theorem 2.** For every integer $e\ge2$ and $d\ge d_e=\binom{e+2}2-2$, the worst minimum weak-net size for images of a single quadratic map from $\mathbb R^e$ to $\mathbb R^d$ is at least $\Omega_e(R^e)$. The same lower bound holds for a single rational map of bounded degree with image on the unit sphere.

Put $s=e-1$. Use the coordinates
$$
             \Phi(x,y)=(x,y,(x_i x_j)_{i\le j},(x_i y)_i),
                            \qquad x\in\mathbb R^s .
$$
There are $d_e$ coordinates. On the integer grids in Note 1520, Section 2, the common height $y^2$ minus an affine reading of $\Phi$ gives the squared error from each affine graph. That section gives the required $\Omega_e(R^e)$ lower bound on the images of integer parameter points. Appending zero coordinates preserves the bound since every useful piercing point lies in the embedded affine subspace.

For the spherical variant use the fixed stereographic domain vector
$$
           u=(x,y,Q(x),xy,0)/2,
$$
where $Q$ lists all quadratic $x_i x_j$ except $x_1^2$ and the zero block has the padding length. Use the single rational map $(2u,1-\|u\|^2)/(1+\|u\|^2)$ on $(\delta x,\delta^2 y)$. Divide the respective initial coordinate blocks of the output by $\delta,\delta^2,\delta^2,\delta^3,1$, and replace the last output coordinate $z$ by $2(1-z)/\delta^2$. These operations define an invertible affine map. Its limit on the grid is exactly $(x,y,Q(x),xy,0,\|x\|^2)$, an invertible linear change of the original embedding. The same lower bound persists for all sufficiently small $\delta>0$ on that grid. Indeed if a smaller fixed number of points sufficed along a sequence tending to zero, move any unused points to the origin. Used points lie in a common compact ball. Pass to a subsequence on which the points converge and the assignment of the finitely many subset hulls to these points is fixed. Limits preserve each convex-hull membership by compactness of the coefficient simplex. This contradicts the original lower bound. The normalization uses the sphere construction of Note 1275 with different scalings for the linear and mixed coordinates. $\square$

No common chart is required in the trace hypothesis of Note 1522. In Theorem 1 here the fixed codes are essential, even though the polynomial tests may vary with the halfspace. The arguments prove the exponent and leave open removal of the polylogarithmic factor in this general class.
