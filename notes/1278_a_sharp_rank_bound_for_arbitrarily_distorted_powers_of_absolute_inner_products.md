# 1278　内积绝对值的幂允许逐项任意常数倍失真，秩仍至少为三角数

2026-12-24 UTC · 手册第 2 问 · [光滑接触与取等](1277_the_minimum_dimension_of_smooth_contact_lifts_and_the_veronese_equality_case.md#main) · [平方损失](1276_a_common_squared_loss_and_a_finite_fourier_proof_for_the_rounded_rows.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个不用可微性、连续性或可测性的秩下界

设 $\mathbb F=\mathbb R$ 或 $\mathbb Q$，在 $\mathbb F^n$ 中用通常的相对拓扑。给两个非空开集 $P,X\subset\mathbb F^n$。当 $n\ge2$ 时，要求有非零 $p_0\in P,x_0\in X$ 满足 $p_0\cdot x_0=0$。设实矩阵 $A$ 按 $p\in P,x\in X$ 编号，固定 $\beta>0$ 和 $0<c\le C<\infty$，
$$
                 c|p\cdot x|^\beta\le A(p,x)
                                      \le C|p\cdot x|^\beta.        \tag{1}
$$
无穷表的秩为有限子矩阵实秩的上确界。

**定理 1。** 必有
$$
                              \operatorname{rank}A\ge\binom{n+1}2 .
$$
系数比可以逐项任取。平方情形的精确内积平方在任何这样的开集上都取等，因为它是对称二次项的配对。对其他幂次这里只给同一个下界。

<a id="subspace"></a>

## 2　消失到给定阶的行至少占去前一个三角数

对 $n$ 归纳。$n=1$ 取非零乘积即可。以下假设秩有限。行函数的线性包 $V$ 维数等于表的秩，理由是有限个线性无关函数在某个有限列集上仍独立。可用固定的有限个评价给 $V$ 赋范数。在 $V$ 中记
$$
              V_0=\{f: |f(x)|=O_f(\|x-x_0\|^\beta)
                                      \text{ 当 }x\to x_0,\ f(x_0)=0\}.
$$
这是线性空间。每个与 $x_0$ 正交的参数行都在 $V_0$ 里。

在超平面 $x_0^\perp$ 内取一组 $\mathbb F$ 基，把这一组基写为矩阵 $B$ 的列。取 $\mathbb F$ 上的矩阵 $T$ 使 $B^\top T=I$。令 $p=Bu\in P$，$x=x_0+Tv\in X$，其中 $u$ 在非零向量 $u_0$ 的开邻域内，$Bu_0=p_0$，$v$ 在原点的开邻域内。此时 $p\cdot x=u\cdot v$。当 $n-1\ge2$，可选非零且充分小的 $v$ 正交于 $u_0$。所以低一维的假设成立。归纳得
$$
                              \dim V_0\ge\binom n2.                  \tag{2}
$$

<a id="sign"></a>

## 3　商空间还需要 $n$ 个方向

固定一份直和 $V=V_0\oplus W$，以 $\pi$ 投影到 $W$。对 $f\in V_0$，由固定有限基的定义，有公用的邻域和常数 $C_0$ 使
$$
                         |f(x)|\le C_0\|f\|_V\|x-x_0\|^\beta .       \tag{3}
$$
取 $n-1$ 个线性无关的 $p_i\in P\cap x_0^\perp$，取 $r\in\mathbb F^n$ 使 $r\cdot x_0=1$。令 $t\downarrow0$ 沿 $\mathbb F$ 中的正数取值，$F_{it}=A(p_i+tr,\cdot)$。它们在有限个定范评价下有界，故沿同一子列在 $V$ 中收敛到 $F_i$。每个固定位置的评价都是连续线性泛函，故 (1) 给出
$$
               c|p_i\cdot x|^\beta\le F_i(x)\le C|p_i\cdot x|^\beta .
$$
特别 $F_i\in V_0$。这里**无需** $F_i$ 等于原来编号 $p_i$ 的行。

对每个二进向量 $\epsilon\in\{0,1\}^{n-1}$ 固定一个 $v_\epsilon\in\mathbb F^n$，使
$$
                              p_i\cdot v_\epsilon=-\epsilon_i .
$$
在 $x=x_0+t v_\epsilon$ 处，$p_i\cdot x=-t\epsilon_i$，$(p_i+tr)\cdot x=t(1-\epsilon_i)+t^2 r\cdot v_\epsilon$。因此

* $\epsilon_i=0$ 时，$F_{it}-F_i$ 至少为 $c(t/2)^\beta$；
* $\epsilon_i=1$ 时，$F_{it}-F_i$ 至多为 $O(t^{2\beta})-ct^\beta$。

按 (3)，$(1-\pi)(F_{it}-F_i)$ 在这些位置的值为 $o(t^\beta)$，因为其 $V$ 范数趋零。对同一个充分小的 $t$，向量 $\pi(F_{it}-F_i)$ 在这些位置上实现全部 $2^{n-1}$ 种严格符号模式。它们线性无关，因为任何非零系数组合都有一个位置使每个非零项都正，另有一个位置使每个非零项都负。

另取 $p_*\in P$ 使 $p_*\cdot x_0\ne0$。$\pi A(p_*,\cdot)$ 在上述全部位置严格为正，由 (1) 的常数下界和 (3) 即知。它不可能由前 $n-1$ 个方向张成。所以 $\dim W\ge n$。加上 (2) 即得结论。$\square$

<a id="finite"></a>

## 4　有限见证

对 $\mathbb Q$ 上的同一双开集和固定 $c,C,\beta$，存在一对有限有理点表，使任何满足 (1) 的矩阵都达到定理的秩下界。否则穷尽可数的行列，逐次取秩较小的有限矩阵。由各项的有界性作对角子列，得到无限矩阵。每个固定阶数的子式都是有限个数的连续函数，故小秩限制保留，矛盾。

对取到的两份有限表，(1) 的上下两端还可统一加入充分小的加性容差，结论不变。否则令容差趋零抽同样的极限即可。本节未给出见证大小的定量估计。

<a id="english"></a>

## English proof

Let $\mathbb F$ be $\mathbb R$ or $\mathbb Q$ with its usual topology. Take nonempty open sets $P,X\subset\mathbb F^n$, containing a pair of nonzero orthogonal vectors $p_0,x_0$ when $n\ge2$. Suppose the real matrix indexed by $p\in P,x\in X$ satisfies (1) with fixed $0<c\le C$ and $\beta>0$. Then its rank, the supremum of finite submatrix ranks, is at least $\binom{n+1}2$. No regularity of the entries is assumed. For $\beta=2$ the undistorted square attains equality by symmetric quadratic expansion.

Induct on $n$, starting with a nonzero product in dimension one. Assume finite rank and let $V$ be the span of the rows as functions. Its dimension equals the rank since finitely many independent functions stay independent on some finite evaluation set. Use a norm given by finitely many such evaluations. Let $V_0$ consist of the functions vanishing at $x_0$ and bounded by a constant times $\|x-x_0\|^\beta$ near it. All rows for $p\perp x_0$ belong to $V_0$. Choose a basis matrix $B$ of $x_0^\perp$ and $T$ with $B^\top T=I$. For $p=Bu$ near $p_0$ and $x=x_0+Tv$ near $x_0$, the pairing is $u\cdot v$. In dimension $n-1\ge2$ we can choose a nonzero small $v$ orthogonal to the coordinate of $p_0$. Induction gives $\dim V_0\ge\binom n2$.

Fix a complement $W$ with projection $\pi$ onto it. A finite basis of $V_0$ gives the uniform estimate (3). Choose independent $p_1,\ldots,p_{n-1}$ in $P\cap x_0^\perp$ and $r$ with $r\cdot x_0=1$. For positive $t\to0$ in $\mathbb F$, the rows $F_{it}=A(p_i+tr,\cdot)$ are bounded in the evaluation norm. Along a common subsequence they converge in $V$ to $F_i$. At each fixed column (1) passes to the limit with $p_i$. Thus $F_i\in V_0$, without any need to identify it with row $p_i$.

For each binary vector $\epsilon$ of length $n-1$, choose $v_\epsilon$ with $p_i\cdot v_\epsilon=-\epsilon_i$. At $x=x_0+t v_\epsilon$ the two pairings are $-t\epsilon_i$ and $t(1-\epsilon_i)+t^2 r\cdot v_\epsilon$. Thus $F_{it}-F_i$ is at least $c(t/2)^\beta$ if $\epsilon_i=0$ and at most $O(t^{2\beta})-ct^\beta$ otherwise. By (3) its component in $V_0$ has values $o(t^\beta)$ there since that component tends to zero in norm. For one sufficiently small $t$ the $n-1$ projected differences realize all strict sign patterns. Every nontrivial linear combination takes both signs, giving independence. Choose $p_*$ not orthogonal to $x_0$. The projected row $\pi A(p_*,\cdot)$ is strictly positive at all these columns by (1) and (3), so gives one further independent direction. Hence $\dim W\ge n$, proving the bound. $\square$

For rational open sets some finite pair of rational lists already forces this rank for every allowed choice of the entries. Otherwise exhaust the countable sets and pass to a diagonal subsequence. Bounds on entries give compactness and all minors of the forbidden size stay zero. On these finite lists sufficiently small additive tolerance at both ends of (1) is also allowed, by the same compactness argument.
