# 1491　子空间之和的首个非零位置，每行只需定长表

2026-12-25 UTC · 手册第 2 问 · [实矩阵问题](1404_multiplicative_lists_for_low_rank_matrices_and_a_conditional_weak_net_bound.md#english) · [多项式求值秩](438_rank_thresholds_and_shared_histories_on_long_rows.md#english) · [English proof](#english)

<a id="main"></a>
## 1　结论

给任意域上的坐标空间固定一个坐标次序。记 $P(U)$ 为子空间 $U$ 中非零向量的首个非零坐标位置的集合。行空间 $U_i$ 的维数至多 $a$，列空间 $V_j$ 的维数至多 $b$。共有 $M\ge2$ 行，列数任意有限。

**定理。** 固定正整数 $a,b,h$。能给各行、各列分别分配位置集合 $A_i,B_j$，使
$$
 P(U_i+V_j)\subseteq A_i\cup B_j,\qquad
 |A_i|\le 2\left({h+a\choose a}-1\right),\qquad
 |B_j|=O_{a,b,h}(M^{3/(h+1)}).
$$
特别地，列长的指数可取任意固定正数，行长仍为常数。一次分配同时覆盖同一对空间内**所有**向量的和，包括首项发生任意长抵消的情形。常数不依赖域、总坐标数和列数。

还可把任一空间换成一个向量集合。只须其中次数 $d$ 的齐次单项式求值向量张成维数有统一上界，见英文定理 1。此处的逐坐标相加在同一个域中进行。实数乘法造成的跨位卷积不由该定理直接处理。

<a id="proof"></a>
## 2　分开向行和列收费

将向量之和写成差。在位置 $c$ 之前，行向量 $u$ 与列向量 $v$ 完全相同。在位置 $c$ 二者不同。给列向量的各前缀做齐次单项式求值。每个次数和前缀选取一个子空间，最大化它与各列求值空间相交的加权维数之和减自身维数。取包含意义下最大的解。这些解在截短前缀时相容。

选能包含 $v$ 当前求值的最低次数 $d$。若有一个在相应解空间上为零的多项式
$$
                 P(x_{<c})+x_c Q(x_{<c}),\qquad Q(v_{<c})\ne0,
$$
就把 $c$ 记到行上。它在 $u$ 处非零，在本行同次数所有更晚的见证向量处为零。三角形求值矩阵将这一类位置的数量压到该行的求值维数。

剩下两种情况记到列上。若在此前位置用 $d-1$ 次就能包含，当前不能，列的商空间维数增加。否则缺少上式意味着修改 $x_c$ 的一次项方向属于解空间的投影。对每个受影响的列只取一个这样的方向，它们的秩下界由前一层最优性给出，上界由当前层投影的核给出。核维数可以沿前缀求和。最后用有限极小极大和 Helly 定理去掉列数依赖。以下给出含全部退化情形的证明。

<a id="english"></a>
# Leading positions of sums of subspaces

**Abstract.** In a coordinate space with an ordered basis, we cover all possible leading positions of sums from two subspaces by the union of a list at each endpoint. For bounded dimensions, a constant list length on one side allows an arbitrarily small positive power of the size of that side on the other. The proof uses homogeneous polynomial evaluations on coordinate prefixes. A linear equation in the newest coordinate gives a triangular independence test on the first side. If this test fails, the second side pays for an increase in a quotient dimension or in the kernel of a projection. The field is arbitrary.

## 1. Statement

Work over any field in a space with $L$ ordered coordinates. Write $\ell(w)$ for the first nonzero position of $w\ne0$ and $P(S)$ for the set of these positions on a set $S$. For a linear space $S$, elimination gives $|P(S)|=\dim S$.

For a vector $x$ let $e_{c,d}(x)$ be the vector of all monomials of degree exactly $d$ in its first $c$ coordinates. Use $e_{c,0}=1$ also at $c=0$. Write $r_d(S)$ for the dimension of the span of $e_{L,d}(S)$. Throughout, $M\ge2$, $h\ge1$, and the bounds $a_d,b_d$ below are positive integers with $a_0=b_0=1$.

**Theorem 1.** Let $U_1,\ldots,U_M$ and $V_1,\ldots,V_N$ be sets of vectors with $r_d(U_i)\le a_d$ and $r_d(V_j)\le b_d$ for $0\le d\le h$. There are sets of positions $A_i,B_j$ such that
$$
 \begin{aligned}
    P(U_i-V_j)&\subseteq A_i\cup B_j,\\
    |A_i|&\le 2\sum_{d=1}^h a_d,\qquad
    |B_j|\le 2b_1+2\left(a_1+2\sum_{d=0}^h b_d\right)
                          (2M(a_1M^2+1))^{1/(h+1)} .
 \end{aligned}                                                     \tag{1}
$$
There is no dependence on $L$ or $N$. In particular for subspaces of dimensions at most $a,b\ge1$ take
$$
             a_d={d+a-1\choose a-1},\qquad b_d={d+b-1\choose b-1}
$$
by substitution of linear parameters. The row cost in (1) is then $2(\binom{h+a}{a}-1)$. For subspaces one may use sums in place of differences. Empty sets can be dropped.

## 2. Subspaces chosen from the columns

First fix $N\ge1$ and arbitrary probabilities $p_j$ on the columns. Let
$$
 V=(2MN)^{1/(h+1)},\qquad \lambda_d=V^d/2,\qquad
 D_{j,c,d}=\operatorname{span}e_{c,d}(V_j).
$$
The letter $V$ without a subscript denotes a number. For each $0\le c\le L$ and $0\le d\le h$ select the largest subspace $T_{c,d}$ of the monomial coordinate space maximizing
$$
       \Phi_{c,d}(T)=
         \lambda_d\sum_j p_j\dim(T\cap D_{j,c,d})-\dim T .
$$
The possible dimension tuples are finite. The intersection-dimension term is supermodular under sums and intersections of subspaces. Thus sums of maximizers maximize as well, giving the largest one. Write $f_{c,d}$ for the maximum. We have $T_{c,0}=0$. If $\lambda_h p_j\ge1$, then $D_{j,c,h}\subseteq T_{c,h}$, since adjoining that space to the maximizer cannot lower the objective. The other columns have total mass at most $N/\lambda_h=V/M$.

Let $\pi$ drop the monomials involving the last coordinate at a step from $c$ to $c-1$, with $d$ fixed. Write $T'=T_{c,d}$ and $T=T_{c-1,d}$. Then
$$
              \pi T'\subseteq T,\qquad
   \sum_{c=1}^L\dim(T_{c,d}\cap\ker\pi)\le\lambda_d b_d .          \tag{2}
$$
For the inclusion compare $T'$ with $T'\cap\pi^{-1}T$. Maximality of the objective shows that the codimension of this intersection in $T'$ is at most $\lambda_d$ times the weighted sum of the losses in its intersections with the $D_{j,c,d}$. Each such loss is at most the gain in intersection with $D_{j,c-1,d}$ on enlarging $T$ to $T+\pi T'$, since $\pi D_{j,c,d}=D_{j,c-1,d}$. The codimension is exactly the increase in dimension on this enlargement. Thus $T+\pi T'$ is also a maximizer, proving the inclusion by the choice of $T$.

For the sum, compare $T'$ with $\pi T'$ in their respective objectives. Intersection dimensions can fall on projection by at most the losses in dimension of the $D_{j,c,d}$. Hence
$$
 \dim(T'\cap\ker\pi)
 \le f_{c-1,d}-f_{c,d}
   +\lambda_d\sum_j p_j(\dim D_{j,c,d}-\dim D_{j,c-1,d}).
$$
Sum and use $0\le f_{0,d}\le\lambda_d\sum_jp_j\dim D_{j,0,d}$ and $f_{L,d}\ge0$.

## 3. Two charges to the columns

For each column $j$ and degree $d<h$ mark on that column the steps $c$ at which some $v\in V_j$ satisfies
$$
 e_{c-1,d}(v)\in T_{c-1,d},\qquad e_{c,d}(v)\notin T_{c,d}.          \tag{3}
$$
There are at most $b_d$ such steps. Indeed, the preimages of $T_{c,d}$ under prefix projection on the fixed space $D_{j,L,d}$ form a decreasing chain by (2), and (3) witnesses strict decrease.

Next fix $1\le d\le h$ and a step $c$. Use polynomials
$$
       P(X)+Z Q(X),\qquad X=(x_1,\ldots,x_{c-1}),\quad Z=x_c,
                                                                    \tag{4}
$$
homogeneous of total degree $d$ whose coefficient functionals annihilate $T_{c,d}$. Let $F$ consist of columns $j$ having a vector $v_j\in V_j$ with $e_{c-1,d-1}(v_j)\notin T_{c-1,d-1}$ and $Q(v_j)=0$ for every such polynomial. In evaluating $P,Q$ use the indicated prefix. Choose one witness per such column. Mark $c$ on all columns of $F$.

Let $W$ be the span of $e_{c-1,d-1}(v_j)$ for $j\in F$. By adjoining $W$ to $T_{c-1,d-1}$ in its maximization we get
$$
                \lambda_{d-1}\sum_{j\in F}p_j\le\dim W.
$$
Indeed each indicated intersection dimension increases by at least one. On projecting $T_{c,d}$ to just the monomials with $Z$-degree zero or one, its annihilator consists precisely of (4). Thus this projection contains $(0,W)$ by double annihilation. Any lift of a vector of $(0,W)$ in $T_{c,d}$ has zero projection onto the old monomials. It follows that
$$
     \dim W\le\dim(T_{c,d}\cap\ker\pi).
$$
Summing over $c$ and using (2), the total weighted cost at this degree is at most $V b_d$. This argument only uses coefficients of monomials, even in positive characteristic.

## 4. Triangular independence on each row

Fix a column with $\lambda_h p_j\ge1$ and a difference $u-v$ with $u\in U_i$, $v\in V_j$, $\ell(u-v)=c$. If the position has not been marked on the column, let $d$ be the least degree with $e_{c,d}(v)\in T_{c,d}$. It exists and is at least one. By (3) we have $e_{c-1,d-1}(v)\notin T_{c-1,d-1}$. The second charge did not apply, so there is a polynomial (4) with $Q(v)\ne0$. It vanishes at $v$ and is nonzero at $u$, because the first $c-1$ entries agree.

For each such position and row mark $c$ on the row, choosing one witness and its degree. At a fixed degree the witnessing polynomials are independent as functions on $U_i$. In fact for any later position $c'$ at the same degree, its two witness vectors $u',v'$ agree through $c$, and $e_{c,d}(v')\in T_{c,d}$ by (2). The earlier polynomial vanishes at $u'$. The evaluation matrix is triangular with nonzero diagonal. Hence each row has at most $\sum_{d=1}^h a_d$ marks.

## 5. Removing the number of columns

Let $S=P(\sum_i\operatorname{span} U_i)$, of size at most $a_1M$. For each $j$ there are at most $b_1$ positions outside $S$ in the leading positions of this sum enlarged by $\operatorname{span} V_j$. Assign them to the column. For positions in $S$ assign all of $S$ to the columns with $\lambda_h p_j<1$. By Sections 2 to 4 the remaining marks cover all differences. The row bound before rounding is $K=\sum_{d=1}^h a_d$ and the weighted column cost within $S$ is at most
$$
             (a_1+2\textstyle\sum_{d=0}^h b_d)(2MN)^{1/(h+1)} .
$$

Use row variables $0\le x_{ic}\le1$ for $c\in S$ with $\sum_c x_{ic}\le K$. Define
$$
        g_j(x)=\sum_{c\in S}\max\big(\{0\}\cup
                \{1-x_{ic}: c\in P(U_i-V_j)\}\big).
$$
For any subcollection of $N\le a_1M^2+1$ columns and any distribution on it, the preceding construction gives binary row variables of weighted average cost at most
$B=(a_1+2\sum_{d=0}^h b_d)(2M(a_1M^2+1))^{1/(h+1)}$ for these functions. By finite minimax on the possible binary arrays there is a distribution over such arrays with expected cost at most $B$ on every column of this subcollection. Their mean satisfies $g_j(x)\le B$ there by convexity.

Each column condition together with the row constraints defines a convex set in at most $a_1M^2$ dimensions. Helly's theorem now gives a single feasible $x$ for all columns. Put $c$ on row $i$ when $x_{ic}\ge1/2$, and put on each column the positions in $S$ still needed there. At most $2B$ are needed, since each contributes at least $1/2$ to $g_j$. Together with the positions outside $S$ this proves (1). $\square$

This result concerns the first nonzero coordinate after subtraction in one fixed ordered vector space. It does not identify the magnitude of an arbitrary real dot product with such a position.
