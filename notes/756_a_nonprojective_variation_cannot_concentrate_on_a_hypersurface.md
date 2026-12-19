# 756　非射影的一阶变化不能在正比例标号上满足超曲面方程

2026-12-19 · [English proof](#english) · [域和传播](754_a_field_of_incidence_values_with_at_most_four_independent_coordinates.md#main) · [射影方向](755_algebraic_first_variations_are_projective.md#main) · [两个一阶变化的比较](757_at_most_one_direction_beyond_infinitesimal_projectivities.md#main)

<a id="main"></a>

## 1　把沿行的导数与关联上的值分开

采用 754、755 的条件和超滤记号。假设 $f$ 在 $K(x,y,s)$ 上超越，故 $x,y,s,f$ 在 $K$ 上代数独立。记点变化为 $X,Y$，行变化为 $a,c$。尽管 $f=Y-sX=ax+c$ 在两侧都仿射，$X$ 沿行、$a$ 沿束可以没有任何多项式表示。

**定理 1。** 任一非零的 $K$ 系数多项式 $R(x,y,X,Y)$ 都不能在正比例的标号上一致可忽略。给定有限多个 $K(x,y,s,f)$ 上的非零单变量多项式，每个指定在 $X$ 或 $a$ 上求值，可选一个允许的 $K'$ 使这些值同时非零。这里先给多项式再选超滤，不声称一个超滤能对所有多项式通用。

**正比例的用法。** 若对固定多项式的每个固定整数 $k$，都有至少固定比例 $\gamma>0$ 的位置使绝对值至多 $A^{-k}$，则能在同样比例的位置上一致可忽略。只需逐表取达到此比例的最大 $k$，截到 $n$，它沿 $\mathcal U$ 趋于无穷。因此若不存在任何正比例的可忽略集合，就能对任意指定损失比例用一个固定负幂作为其余位置的下界。

<a id="relation"></a>

## 2　一个额外变量被约束时，另一个仍有三维自由度

反设有这样的 $R$，在正比例标号集 $S$ 上一致可忽略。取关于最后两变量总次数最低的一个，记该次数为 $r$。必有 $r>0$。否则 $S$ 的边占比有正常数下界，由 754、755 即矛盾。取固定整数 $\lambda$，使
$$
           R(x,y,T-\lambda Y,Y)
$$
关于 $Y$ 的 $r$ 次项系数是 $K[x,y]$ 中的非零多项式。把最高齐次部分代入 $(-\lambda,1)$，至多需避开 $r$ 个选择。置 $T=X+\lambda Y$。

任何非零 $P\in K[x,y,T]$ 都不能在 $S$ 的正比例子集上取可忽略值。否则在 754 中选择包含该子集上的全部关联的超滤。此时 $T$ 代数于 $K(x,y)$，由上述 $Y$ 的首项非零可知 $Y,X$ 也代数于它。故 $f=Y-sX$ 代数于 $K(x,y,s)$。四个原值的独立性在选择超滤时不变，矛盾。

<a id="rows"></a>

## 3　限制在一行的二元方程不能经常恒为零

在实数代表上，对行 $i$ 作二元代入
$$
         H_i(z,t)=R(z,s_i z+b_i,t,s_i t+a_i z+c_i).
$$
在关联到 $S$ 的位置 $(x_u,X_u)$ 上，$H_i$ 的值一致可忽略。这由 755 式 (1)–(2) 保证。设 $S$ 占边至少 $\gamma>0$。有固定 $k$，使 $\|H_i\|_{\rm coeff}\le A^{-k}$ 的行在 $S$ 上总共占边少于 $\gamma/4$。

否则按第 1 节取一批行，其系数一致可忽略而所占边至少为 $\gamma/4$（只数 $S$ 上的边）。其中有正比例的 $S$ 中标号在这些行里用到自身至少 $\gamma/8$ 比例的关联。确实其余标号共贡献至多 $\gamma I/8$ 条边，再用 754 式 (1) 第一项。求 $H_i$ 关于 $t$ 的导数，移回实际坐标，在这些关联上有
$$
                R_X(x,y,X,Y)+s_i R_Y(x,y,X,Y)\simeq0 .
$$
在每个这样的标号选两条斜率相隔至少 $\omega$ 的行，可知 $R_X,R_Y$ 都在正比例的标号上可忽略。至少一个偏导非零，与 $r$ 极小矛盾。

<a id="curves"></a>

## 4　每行只需在两条等值曲线上数符号

对 $S$ 中标号的 $(x,y,T)$ 做 747 的三维多项式二分，$h$ 次，$M=2^h$。保持 $h$ 固定，稍后选大。每类占全体标号的比例至多 $1/M$，多项式 $P_1,\ldots,P_h$ 归一化，最高次数 $O(M^{1/3})$。由第 2 节及第 1 节的比例说明，删去足够小的固定比例标号（所占边少于 $\gamma/4$）后，各 $|P_j|$ 均大于某个固定的 $A^{-l}$。删掉第 3 节的坏行。剩下至少 $\gamma I/2$ 条边。

沿行代入
$$
       (x,y,T)=(z,s_i z+b_i,t+\lambda(s_i t+a_i z+c_i)).
$$
各 $P_j$ 在真实 $(z,t)=(x_u,X_u)$ 的符号不变。所有参数和系数至多为 $A^{O(1)}$，故可取固定 $l'$，使半径 $A^{-l'}$ 的方框内这些符号均不变。此处常数可依赖固定的 $h$。

选充分大的固定 $l''$。每个这样的方框内必有 $|H_i|>A^{-l''}$ 的位置。否则在方框内取两向各 $\deg R+1$ 个等距节点作插值，平移回原坐标，系数至多为 $A^{O(1)-l''}$，与第 3 节的系数下界矛盾。此处 $O(1)$ 只依赖固定次数、$l'$ 和参数的幂界，先于 $l''$ 确定。中心处的值可忽略，故由连续性，本次符号在 $H_i=\pm A^{-l''}$ 之一上出现。这两条等值方程都不是零多项式，因为本行有可用的中心。

由 [Barone–Basu 的实代数簇符号条件界](https://arxiv.org/abs/1104.0636)，在次数固定的平面代数曲线上，$h$ 个至多 $d$ 次的多项式共实现 $O_{\deg R}(h\max(1,d))$ 种严格符号。两条曲线合计每行至多过 $O_{\deg R}(h M^{1/3})$ 类。按类记标号、行的占比为 $a_j,b_j$。用 754 式 (1) 第二项，
$$
     \gamma/2\le\sum (a_jb_j)^p+o(1)
       \le M^{1-2p}\left(\sum b_j\right)^p+o(1)
       \le C_R h^p M^{1-5p/3}+o(1).
$$
$C_R$ 只需依赖 $R$ 的次数，$p>3/5$ 已足以取固定大 $h$ 导出矛盾。这证明了第一项。

<a id="slope"></a>

## 5　回到两种导数

对给定的一个非零单变量多项式，清分母后代入 $X$，再用 $f=Y-sX$ 得非零的 $P(x,y,X,Y,s)$。因为代入作为符号变换可逆，分母在每个允许的 $K'$ 中非零。

对 $s$ 的任一非零多项式，系数为 $x,y,X,Y$ 的多项式，取一个非零系数。对每个固定 $\delta>0$，除去占边少于 $\delta$ 的标号，余下该系数的绝对值至少为 $A^{-k(\delta)}$。在每束上，若至少 $\delta$ 比例的关联让原多项式小到 $A^{-k(\delta)-2}$ 以下，可用分隔节点插值。因次数固定，损失 $(C/\omega)^{O(1)}=A^{o(1)}$，与系数下界矛盾。因此在任意给定比例外可给出一个固定负幂下界。

交换两侧，用
$$
   (\hat x,\hat y,\hat s,\hat b)=(s,b,-x,y),\qquad
   (\hat X,\hat Y,\hat a,\hat c)=(a,c,-X,Y).
$$
此时 $\hat f=f$，两个基域相同。对 $a$ 得到同样结论。取 $\delta$ 足够小，使所有指定多项式的例外合计少于半数关联。选包含剩余集合的 $\mathcal V$ 即得。$\square$

<a id="english"></a>

## English proof

Assume 754 and 755 with $x,y,s,f$ algebraically independent over $K$. Write $X,Y$ for the point motion and $a,c$ for the row motion. We prove two statements.

* No nonzero polynomial $R(x,y,X,Y)$ over $K$ is uniformly negligible on a positive fraction of labels.
* Given any finite list of nonzero univariate polynomials over $K(x,y,s,f)$, each to be evaluated at $X$ or at $a$, one can choose an allowed field $K'$ in which all the specified values are nonzero. The finite list precedes the choice of ultrafilter.

In using positive fractions, if for every fixed $k$ at least the same positive fraction $\gamma$ has absolute value at most $A^{-k}$, take on each table the largest such $k$ capped at $n$. Along $\mathcal U$ this tends to infinity, giving uniform negligibility on that fraction. Thus absence of a positive negligible subset gives a fixed negative power lower bound outside any prescribed small constant fraction.

Suppose there is such an $R$ on a positive fraction $S$, chosen of minimal total degree $r$ in the last two variables. We have $r>0$ by the minimum label degree, propagation and independence. Choose an integer $\lambda$ such that $R(x,y,T-\lambda Y,Y)$ has a nonzero coefficient in $K[x,y]$ at $Y^r$, by avoiding at most $r$ roots of the top homogeneous part at $(-\lambda,1)$. Put $T=X+\lambda Y$. No nonzero polynomial in $x,y,T$ can be negligible on a positive fraction of $S$. Otherwise take an incidence ultrafilter containing the incidences on that subset. Then $T$ is algebraic over $K(x,y)$ and the leading coefficient just chosen makes $Y$, hence $X$, algebraic there too. This makes $f=Y-sX$ algebraic over $K(x,y,s)$, whereas the independence of these four values is unchanged by the ultrafilter choice.

On real representatives define
$$
          H_i(z,t)=R(z,s_i z+b_i,t,s_i t+a_i z+c_i).
$$
At $(x_u,X_u)$ on incidences with $S$ this is uniformly negligible by 755. Let $S$ account for at least a fraction $\gamma>0$ of all edges. For some fixed $k$, rows of coefficient sup norm at most $A^{-k}$ for $H_i$ account for fewer than $\gamma I/4$ such incidences. Otherwise by the positive fraction observation take rows with uniformly negligible coefficients and at least that many incidences in $S$. A positive fraction of the labels in $S$ have at least a $\gamma/8$ fraction of their neighbors among these rows, since other labels contribute at most $\gamma I/8$ and we have (1) of 754. Differentiating in $t$ and transferring back gives $R_X+s_iR_Y\simeq0$ on those incidences. At each such label use two slopes at distance at least $\omega$. Both partials then vanish up to negligible error on a positive fraction. At least one is nonzero as a polynomial, contradicting minimality of $r$.

Apply the three-dimensional bisections of 747 to $(x,y,T)$ on $S$. Use a large fixed $h$ and put $M=2^h$. There are $h$ normalized polynomials of maximum degree $O(M^{1/3})$, each open sign class having at most $N/M$ labels. Outside a sufficiently small fixed fraction of labels, costing fewer than $\gamma I/4$ incidences by (1) of 754, all their magnitudes exceed $A^{-l}$ for some fixed $l$ by the previous independence argument. Discard also the bad rows just identified. At least $\gamma I/2$ edges remain.

Substitute $(z,s_i z+b_i,t+\lambda(s_i t+a_i z+c_i))$ in the cutting polynomials. Signs at $(x_u,X_u)$ are unchanged, and persist in a square of radius $A^{-l'}$ for some fixed $l'$ by the fixed power bounds on coefficients and coordinates. For sufficiently large fixed $l''$, each square contains a point where $|H_i|>A^{-l''}$. Otherwise interpolating on an equally spaced tensor grid of $\deg R+1$ nodes per coordinate and translating back would bound all coefficients by $A^{O(1)-l''}$, contrary to the coefficient lower bound. The exponent in $O(1)$ is fixed before $l''$. Since the center value is negligible, each sign pattern occurs on one of $H_i=\pm A^{-l''}$. Neither equation is identically zero on a row in use, by the center value.

By the [Barone–Basu bound on sign conditions on a variety](https://arxiv.org/abs/1104.0636), $h$ polynomials of degree at most $d$ realize $O_{\deg R}(h\max(1,d))$ strict sign patterns on a plane curve of fixed degree. Thus each row visits at most $O_{\deg R}(h M^{1/3})$ classes. Using (1) of 754 for the label and row fractions $a_j,b_j$ gives
$$
 \gamma/2\le\sum (a_jb_j)^p+o(1)
     \le M^{1-2p}(\sum b_j)^p+o(1)
     \le C_R h^p M^{1-5p/3}+o(1).
$$
Here $C_R$ need only depend on the degree of $R$. Since $p>3/5$, a sufficiently large fixed $h$ gives a contradiction.

For a specified polynomial at $X$, clear denominators and substitute $f=Y-sX$ to obtain a nonzero polynomial in $x,y,X,Y,s$ by invertibility of the substitution. The denominator is nonzero in every allowed field. Take a nonzero coefficient as a polynomial in $s$. Outside labels carrying less than any given fraction $\delta$ of the edges, its magnitude is at least $A^{-k(\delta)}$ by the first statement. In each remaining pencil fewer than a $\delta$ fraction can give polynomial values of magnitude at most $A^{-k(\delta)-2}$, by separated interpolation with loss $(C/\omega)^{O(1)}=A^{o(1)}$. For polynomials at $a$ exchange the two sides with
$$
   (\hat x,\hat y,\hat s,\hat b)=(s,b,-x,y),\qquad
   (\hat X,\hat Y,\hat a,\hat c)=(a,c,-X,Y).
$$
Then $\hat f=f$ and the base fields agree. Choose $\delta$ so small that the finitely many losses total less than half, then take $\mathcal V$ containing the remaining incidences. $\square$
