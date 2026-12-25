# 1550　复射影平面上的稳定性与统一比较半径

2026-12-25 UTC · 手册第 2 问 · [实坐标变分](1413_constant_stability_for_flag_errors_and_comparison_with_exact_labels.md#main) · [原子的排除](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#main) · [逐点传播](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) · [同一份权重](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md#main) · [English proof](#english)

<a id="main"></a>
## 1　复坐标与数域

一个实点线表定义在数域上时，每个域嵌入都给出同一张图的复实现。要用实现数控制数域次数，须同时处理没有实像的嵌入。本篇使用 Hermite 投影和实二次型，无须复关联律的完整分类。

在 [图的假设](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md#main) 上任取边权，保留其中的单边、单点上限和有界测试的 $3/2$ 不等式。再假定图是临界的，即顶点比例 $u,v$ 之间的边比例至多 $(uv)^{11/20}$。用 [选图法](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) 可以先取出这样的诱导子图，保留各规模的幂次。

复点、复线的仿射坐标是 $(x,z)$ 和 $(s,q)$，模至多 $B$。沿指定边有 $|z-sx-q|\le\tau$。每行横坐标、每点斜率在任意半径 $\omega\in(0,1]$ 的复圆盘中至多有 $g=m^{o(1)}$ 个标号。设
$$
 B\ge 2(N+J)/\omega,\qquad L=1+\log\log(4m),\qquad
                 \tau\le B^{-L h_m},\quad h_m\to\infty ,
$$
$N,J$ 为两侧大小。取单位列 $u,v$ 表示点和线的 Hermite 法向，分别来自 $(x,z,1)$、$\overline{(-s,1,-q)}$。记 $X=uu^*,Y=vv^*$。射影距离为 $d(u,u')=(1-|u^*u'|^2)^{1/2}$，两侧均方距离之和开根为 $D$。矩阵 $A$ 在点侧作用，在法向侧用 $(A^{-1})^*$，再归一化。

**定理 1。** 每份实现可用范数及逆范数至多 $B^C$ 的矩阵使点侧 $\mathbb E X=I/3$。存在绝对 $\delta>0,C_0$，两份平衡后的实现若 $D<\delta$，则对充分大的 $m$，在原图上有共同射影变换把第一份对到第二份，矩阵范数及逆范数至多 $B^{C_0}$，**每个标号**误差至多 $B^{C_0 L}\tau$。两份精确时得到精确对应。结论对同一列图上的坐标选择一致。

每一份平衡实现还满足
$$
 \|\mathbb E[Y\mid\text{点标号}]-(I-X)/2\|_2+
 \|\mathbb E[X\mid\text{线标号}]-(I-Y)/2\|_2=o(1).                      \tag{1}
$$
矩阵用 Frobenius 范数。这里按标号取条件期望，允许不同标号几乎重合。

## 2　复数情形的关键检验

平衡法及小球质量界见下文第 2 节。二阶变分作用于投影矩阵的实部、虚部分量，给出 (1)。在极限里把点、线切向量写为 $a\perp u,b\perp v$，则
$$
             v^*a+b^*u=0,\qquad F=a u^*,\qquad G=-v b^* .
$$
投影掉无迹复矩阵产生的运动后，若余项非零就归一为单位向量对。与所有矩阵运动在实内积下正交给出 $\mathbb E F+\mathbb E G=0$。由 (1)，
$$
          \mathbb E\operatorname{Re}{\rm tr}(G^*F)
              =\mathbb E|v^*a|^2=1/4.
$$
二阶变分迫使两均值皆为零，所有对应实分量均取等。极化三阶变分并消掉二阶等矩项，得到
$$
       \mathbb E\operatorname{Re}{\rm tr}(F^*XF)
          =\mathbb E\operatorname{Re}{\rm tr}(G^*YG).
$$
但 $XF=0$ 而 $YG=G$，两边分别为零和 $1/2$。这排除了额外切向量。

先与精确坐标比较，可以排除平衡极限中的原子。若矩阵运动没有统一下界，一份极限的点向量几乎处处都是同一个非零无迹矩阵的特征向量。其特征空间在射影平面上只涉及有限个点和至多一条线，这与无原子和 $\mathbb E X=I/3$ 矛盾。这样得到第二份也带误差时所需的有界修正。完整证明如下。

<a id="english"></a>
# Complex stability and a common comparison radius for projective point-line drawings

**Abstract.** We give a uniform comparison radius for two complex drawings of a critical incidence graph, permitting small incidence errors in both. This allows all field embeddings of an exact real drawing to be counted together. Hermitian projections suffice. We require no classification of diffuse complex flag laws.

## 1. Statement

Assume both parts of a bipartite graph have sizes $N,J=m^{3+o(1)}$, there are $m^{4+o(1)}$ edges and the maximum degree is at most $m^{1+o(1)}$. Call the graph critical if vertex fractions $a,b$ on the two sides carry edge fraction at most $(ab)^{11/20}$. This condition is available on an induced subgraph retaining the exponents under the [rectangle hypotheses and selection argument](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main). Fix a law on the edges of a critical graph, with masses at most $m^{-4+o(1)}$ per edge and $m^{-3+o(1)}$ per vertex, satisfying uniformly
$$
              \mathbb E fg\le\|f\|_{3/2}\|g\|_{3/2}+o(1)
                              \qquad(0\le f,g\le1).                 \tag{1}
$$
The norms use the respective marginals. For the spectral application use [the mixed norm law](1549_a_mixed_norm_gives_exact_hypercontractivity_and_polylogarithmic_spectral_counts.md#main).

Complex coordinates $(x,z)$ for points and $(s,q)$ for lines have moduli at most $B$ and satisfy $|z-sx-q|\le\tau$ on the edges. In each row or pencil any complex disk of radius $\omega\in(0,1]$ contains at most $g=m^{o(1)}$ designated abscissae or slopes, respectively. Assume
$$
 B\ge2(N+J)/\omega,\qquad L=1+\log\log(4m),\qquad
                  \tau\le B^{-L h_m},\qquad h_m\longrightarrow\infty.
$$
Use unit columns $u,v$ for the point and Hermitian normal, obtained from $(x,z,1)$ and $\overline{(-s,1,-q)}$. Set $X=uu^*,Y=vv^*$. A projectivity acts by $A$ on points and $(A^{-1})^*$ on normals, followed by normalization. Use distance $d(u,u')=(1-|u^*u'|^2)^{1/2}$, and let $D$ be the square root of the sum of the two mean squared distances.

**Theorem 1.** Each drawing can be balanced to satisfy $\mathbb E X=I/3$ with matrix and inverse of norm at most $B^C$ for an absolute $C$. There are absolute constants $\delta>0,C_0$ such that eventually two drawings of balanced distance $D<\delta$ agree in the original charts under one projectivity with matrix and inverse of norm at most $B^{C_0}$, to error at most $B^{C_0 L}\tau$ at every label. All balanced drawings satisfy
$$
  \|\mathbb E[Y\mid\text{point label}]-(I-X)/2\|_2+
  \|\mathbb E[X\mid\text{line label}]-(I-Y)/2\|_2=o(1).             \tag{2}
$$
These norms use Frobenius length. All assertions are uniform over the drawings.

We adapt the [real variations and trimming proof](1413_constant_stability_for_flag_errors_and_comparison_with_exact_labels.md#main) and [atomic argument](1414_balanced_approximate_incidence_tables_have_uniform_limits_and_separated_realizations.md#main). Those arguments build on the [structural proof hosted by Tidor](https://hexagonmath.org/2612.06239v1). We give the details, including the comparison needed when both drawings have errors.

## 2. Balancing and conditional means

Every projective strip $|w^*u|\le B^{-20}$ for a unit $w$ has marginal mass at most $m^{-1+o(1)}$. Rows with at most $g$ points there contribute at most $gJ$ incidences. Every other row has two such neighbors with abscissa gap at least $\omega$, hence unit wedge norm at least $\omega/(4B^2)$. Both $w$ and the row normal have components in their span of norm $O(B^2(B^{-20}+\tau)/\omega)$ by solving the two linear readings. Thus these row normals have this order of distance to $w$. Reading slopes from unit directions costs $O(B^2)$, so all these rows lie in one slope disk and contribute at most $gN$ further incidences. Use the edge mass bound. The same argument applies on the other side by interchanging $z=sx+q$ with $q=-xs+z$.

Minimize $\mathbb E\log|A u|$ over complex matrices of determinant one. If $\|A\|=M$, then $|Au|\ge M^{-2}$ everywhere and $\ge M B^{-20}$ outside one strip. Comparison with the identity gives a minimizer with $M\le B^{40}$ eventually and $\|A^{-1}\|\le M^2$. Vary on the left by exponentials of traceless Hermitian matrices to get isotropy. After balancing we have $|v^*u|\le\epsilon=B^{O(1)}\tau$ on edges. Applying the inverse maps, every ball of radius $B^{-C_*}$ in either balanced plane has marginal mass at most $m^{-1+o(1)}$ for an absolute $C_*$. Indeed projective distance expands by at most the condition number, and a sufficiently small original ball fits in a strip.

In any joint weak limit, allowing extra records attached to each endpoint, (1) holds without error for bounded nonnegative tests by approximation. For centered real variables $f,g$ with finite third moments use $|1+tf|,|1+tg|$ and bound their product below by the signed product. The coefficients of the norm at orders two and three are $\mathbb E f^2/4,-\mathbb E f^3/24$ on the first side and likewise on the second. This follows by dominated convergence after subtracting terms of lower order. Thus
$$
                  \mathbb E fg\le(\mathbb E f^2+\mathbb E g^2)/4 .  \tag{3}
$$
It extends by truncation to second moments. At equality, varying the positive semidefinite form gives $\mathbb E[g\mid\text{point records}]=f/2$ and its reverse. Paired equality functions have matching second moments on the two sides, also after polarization. The cubic identity is $\mathbb E f^3+\mathbb E g^3=0$.

Apply (3) to the real components of $X-I/3$ and $-(Y-\mathbb E Y)$ in the Hermitian space. The left sides sum to $1/3$ by orthogonality. The right sides sum to at most $1/3$, with equality only for $\mathbb E Y=I/3$. Hence every component gives equality. Including finite conditional means as side records shows (2), since their limiting values are the conditional means given those records.

## 3. Two nearby drawings

Retain subsets of the sides of mass $1-o(1)$ as follows, using the reference drawing. Initially remove zero masses, arbitrary exceptions of vanishing total mass, and vertices whose conditional mean errors in (2) exceed $1/100$. Take $\theta=2^{-28}$ and a sufficiently small fixed $\rho>0$. Remove vertices that have lost at least $1/100$ of their conditional mass and pairs of remaining subsets violating
$$
                  \lambda(A,B)\le\theta(\mu(A)+\nu(B)),
                     \qquad \mu(A)+\nu(B)\le\rho.                   \tag{4}
$$
Each removal after the initial one charges disjoint internal edges of the deleted part. At combined deleted mass $z\le2\rho$ their total mass is at least $\theta(z-o(1))$, and at most $(z/2)^{4/3}+o(1)$ by (1). Hence $z=o(1)$. A batch adds at most $\rho$, and a single addition is of mass $o(1)$, so this range cannot be crossed.

Compute distances on the retained sides with the original weights. Suppose their distance to a second set of labels is $t>0$ tending to zero and the sum of the two edge residual norms on retained edges is $o(t)$. Align phases and write
$$
        \hat u=\alpha u+t a,\quad \hat v=\beta v+t b,\qquad
          \alpha,\beta\ge0,\quad u^*a=v^*b=0.
$$
The pair $(a,b)$ has total squared norm one. Extend by zero on deleted vertices. On retained edges $|v^*a|\le |b|+e$ and $|b^*u|\le|a|+e$, where $e=(|v^*u|+|\hat v^*\hat u|)/t$. This uses $|v^*\hat u|\le d(v,\hat v)+|\hat v^*\hat u|$ and its reverse.

For nonzero $a$, the retained conditional second moment of $|v^*a|$ is at least $0.48|a|^2$ under the original conditional measure, by (2) and pruning. Thus neighbors detecting at least half its length have conditional mass at least $1/5$. With $Q(R)$ the sum of marginal tail probabilities for the two lengths, (4) gives for large $R$
$$
           Q(R)\le 10\theta Q(R/4)+10\Pr(e>R/4)
$$
using $Q(R/4)\le16/R^2$ and setting $e=0$ on deleted edges. Integration against $2R\,dR$ gives uniform integrability of the squares, since $160\theta<1$ and $\mathbb E e^2=o(1)$. More explicitly take the upper limit of the tail integral along the sequence, then send its lower endpoint to infinity in the resulting recursion. The limiting tail satisfies the recursion without $e$ by continuity from the right, giving finite sixth moments since $10\theta\,4^6<1$.

Take a joint limit including the velocities. It has unit squared norm, $v^*a+b^*u=0$ by expansion, and the conditional identities of (2) given all side records. Subtract the orthogonal projection onto motions
$$
       ((I-X)A u,-(I-Y)A^*v),\qquad {\rm tr}\,A=0,
$$
in the real Hilbert space. Such motions preserve the linear equation. If a remainder survives, renormalize and again write $a,b$ for it. Put $F=a u^*,G=-v b^*$. Orthogonality to all complex matrix motions gives $\mathbb E F+\mathbb E G=0$, using the zero traces. Moreover
$$
 \mathbb E\operatorname{Re}{\rm tr}(G^*F)
       =\mathbb E|v^*a|^2
       =\tfrac12\mathbb E|a|^2=\tfrac12\mathbb E|b|^2=1/4.
$$
Apply (3) to the centered real and imaginary parts of $F,G$. Writing $M=\mathbb EF$ yields
$1/4+\|M\|_{\rm F}^2\le (1-2\|M\|_{\rm F}^2)/4$.
Hence both means vanish and each pair gives equality. Polarize the cubic identity with one projector entry and two velocity matrix entries. The matched second moments cancel the $I/3$ terms. Contracting the real tensor identity by the trilinear form $\operatorname{Re}{\rm tr}(C^* A B)$ gives
$$
             \mathbb E\operatorname{Re}{\rm tr}(F^*XF)
                  =\mathbb E\operatorname{Re}{\rm tr}(G^*YG).
$$
The left side is zero and the right side is $1/2$. This is impossible. Consequently the original limiting velocities come from a fixed traceless matrix $A$. By uniform integrability this approximation holds in mean square on the finite sets along the subsequence. The radial terms $(1-\alpha)/t,(1-\beta)/t$ tend to zero in squared norm as well, being bounded by the corresponding lengths and converging in probability to zero. Applying $\exp(-tA)$ to the comparison reduces its distance to $o(t)$.

## 4. Exact comparisons first

If the comparison is exact, it stays exact under every projectivity. For sufficiently small initial distance the infimum over such changes on the retained table is at most a constant times the reference edge error norm. Otherwise take a sequence with initial distance tending to zero, positive infimum and error little-oh of the infimum. Start within twice the infimum and apply Section 3, a contradiction.

Every weak limit of the balanced labels is diffuse on both sides. Indeed fix a point atom. On its pencil remove the line atoms, then partition the remaining pencil into sets of mass at most $b$. Other points are partitioned according to their unique joins with the atom. Their total contribution there is at most $b^{1/3}$ by (1) in the limit and Hölder. A line in this remaining pencil would thus have a deterministic conditional point, contradicting the rank two conditional mean. The dual argument is the same. The two atomic parts therefore have equal mass $a$ and joint mass $a$, so $a\le a^{4/3}$.

If $a=1$, approximate each limiting marginal by longer finite lists of its atoms. Use disjoint shrinking continuity neighborhoods on each side. At every fixed stage nonincident centers have absolute inner product bounded below by a positive number if any such pairs exist. The neighborhoods can be made small enough that the edge error excludes these pairs eventually. Take stages tending to infinity slowly enough to omit mass $o(1)$ and use at most $m^{1/4}$ centers per side. Remove the omitted vertices in the initial pruning. Replacing labels by their centers gives exact comparison labels at distance $o(1)$. After a projectivity their distance can be made at most $O(\epsilon)+B^{-2C_*}$ by the infimum bound. This is impossible since the balls of radius $B^{-C_*}$ around all transformed point centers together carry mass at most $m^{-3/4+o(1)}$. This excludes the atomic case.

There is now an absolute lower bound $c>0$ for the norm of the matrix motion on the retained sides when $\|A\|_{\rm F}=1$ and $\operatorname{tr}A=0$. Failure would give a limiting matrix whose eigendirections carry the whole point law. There are only finitely many eigenvalues and the eigendirections lie in at most one projective line and finitely many points. Diffuseness and isotropy exclude this.

## 5. Returning to every label

By Section 3 and this lower bound there are absolute $K$ and small $\delta>0$ such that whenever $0<t<\delta$ and the sum of the two current retained residual norms is at most $t/K$, a correction $\exp(-tA)$ with $\|A\|_{\rm F}\le 2/c$ halves the distance. Otherwise take failures with $K\to\infty,\delta\to0$ and use the limiting motion, of norm at most $1/c$ in matrix coordinates. Iterate until the error condition fails. The sum of step lengths is at most twice the initial distance, so the product and inverse are bounded by $\exp(4\delta/c)$. The normalized residuals grow by at most the condition number. If iteration continues forever the transformations converge to an invertible one with zero retained distance. In either case the retained distance is $O(\epsilon)$.

Initially exclude also all vertices of mass below $m^{-6}$. This loses vanishing mass. Thus on both retained sets individual distances are $O(m^3\epsilon)$, and each set has at least $m^{3-o(1)}$ labels. Undo balancing at a cost of $B^{O(1)}$ in both errors and matrix norms. Invert the comparison if necessary. On a critical graph the [propagation lemma](1416_projective_agreement_on_any_dense_subtable_propagates_to_every_label.md#main) gives all labels in $O(L)$ rounds from these sets. The combinatorial proof there uses only the neighbor count $g$. A new endpoint has two known neighbors with coordinate gap at least $\omega$. Their unit wedge norm in the reference drawing is at least $\omega/(4B^2)$, changing by at most a fixed power of $B$ under the projectivity. A unit endpoint with small readings on both lies within the sum of their errors times $B^{O(1)}$ of the orthogonal direction to their span, by the same two-column estimate as in Section 2. The new distance thus grows by at most a fixed power of $B$ per round, including the original residuals. The assumption on $\tau$ keeps these errors below the needed separation throughout and proves Theorem 1. $\square$
