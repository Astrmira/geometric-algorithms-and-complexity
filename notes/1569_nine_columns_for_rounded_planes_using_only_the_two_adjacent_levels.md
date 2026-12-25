# 1569　取整平面只检查真值和相邻两层，符号秩也至少为九

2026-12-25 UTC · 手册第 2 问 · [原来的八维下界](1519_lifting_strip_witnesses_to_rounded_hyperplanes_and_counting_errors.md#main) · [半空间关联投影](1517_projecting_halfspace_incidences_and_the_profile_of_common_neighbors.md#main) · [English proof](#english)

<a id="main"></a>
## 1　九列就够

行标号 $a\in[M]_0^2,b\in[M]_0$，列标号 $x\in[M]_0^2,y\in[3M]_0$，其中 $[M]_0=\{0,\ldots,M-1\}$。令
$$
                        e=y-b-\lfloor a\cdot x/M\rfloor .
$$
要求 $e=0$ 时为正，$|e|=1$ 时为负，别处不作要求。

**定理。** 充分大的 $M$ 上，任何秩至多八的实矩阵至少有 $cM^5$ 处未给出要求的严格符号，$c>0$ 为绝对常数。只问这三层或问全表，符号秩都在九和十之间。

证明的有限部分只用下文九个小整数三元组。把点落在开带中的位置写成一，把带外位置写成零。找到 365 种记录，若把一条记录及其逐位反号算作一类，全部 256 类都已出现。每次检查都要求九个点同时在所查的三层内。若九个列向量线性相关，以系数的正负为指定符号，零系数任选符号。取对应的一行或其反号作用于这个相关式，所有非零项同号，矛盾。

## 2　对投影法的限制

全表的精确符号表示接[关联投影](1517_projecting_halfspace_incidences_and_the_profile_of_common_neighbors.md#main)至多按 $r-2$ 降到相应的环境维数。用这张表直接得到六维下界的方案由此排除。七维还取决于能否达到秩九。此处没有给一般六维弱网作上界。

<a id="english"></a>
# Nine columns for rounded planes at three consecutive levels

**Abstract.** For the integer table of rounded planes, prescribe a positive sign at the rounded value and a negative sign at its immediate neighbors. Any rank-eight matrix violates a positive proportion of these requirements. The finite obstruction uses nine integer triples. The real strips realize all 256 sign patterns up to reversal while staying within the three levels.

## 1. The table

Put $[M]_0=\{0,\ldots,M-1\}$. Take integer rows $(a,b)\in[M]_0^2\times[M]_0$ and columns $(x,y)\in[M]_0^2\times[3M]_0$. Write
$$
     e=y-b-\lfloor a\cdot x/M\rfloor,\qquad u=y-b-a\cdot x/M+1.
$$
Then $e=\lceil u-1\rceil$. Prescribe a positive sign for $e=0$ and a negative sign for $|e|=1$. An entry equal to zero at a prescribed position is an error.

**Theorem.** For sufficiently large $M$, every real matrix of rank at most eight makes at least $cM^5$ errors for an absolute $c>0$. Both this partial table and the completion prescribing a negative sign for every $e\ne0$ have sign rank in $\{9,10\}$.

Sign rank means the least real rank satisfying all prescribed strict signs. The upper bound follows from $u(1+1/(2M)-u)$, which uses the ten monomials of degree at most two in the three column coordinates. All values of $u$ are multiples of $1/M$.

## 2. An integer certificate

For $j=0,\ldots,8$ take the following triples.
$$
\begin{array}{c|rrrrrrrrr}
  j&0&1&2&3&4&5&6&7&8\\ \hline
  U_j&-17&9&-13&27&-4&7&16&-8&19\\
  V_j&16&21&2&10&22&-29&-6&-15&-23\\
  W_j&5&8&6&-2&4&-1&-1&-2&-8
\end{array}
$$
Put $X_j=(U_j,V_j)/12$, $Y_j=W_j/12$ and $h_j=Y_j-\alpha\cdot X_j-\beta$. A row is used only if each $h_j$ belongs to
$$
                       (-1,0)\cup(0,1)\cup(1,2).
$$
Its mask is $\sum_{0<h_j<1}2^j$.

For each $i<j<k$ with noncollinear $X_i,X_j,X_k$, prescribe $h_i,h_j,h_k$ independently in
$$
                       \{-1,1,511,513\}/512 .
$$
These three equations give a unique row. The counts below are cumulative in the first index $i$. The last column counts distinct values of $\min(m,511-m)$ for the retained masks $m$.
$$
\begin{array}{c|rrr}
 \max i &\text{retained trials}&\text{distinct masks}&\text{classes}\\\hline
 0&871&249&195\\
 1&1543&330&243\\
 2&2112&357&253\\
 3&2472&362&254\\
 4&2719&365&256\\
 5&2776&365&256\\
 6&2800&365&256
\end{array}
$$

Here are full arithmetic instructions to reproduce the finite count. For a triple set $(u,v)=12(X_j-X_i)$, $(s,t)=12(X_k-X_i)$, $d=ut-vs$. Skip $d=0$. For each $r,w,z$ in the four-element numerator list, taken in all $4^3$ combinations, form
$$
 \begin{aligned}
 f&=512(W_j-W_i)-12(w-r),&g&=512(W_k-W_i)-12(z-r),\\
 A&=ft-vg,&B&=ug-sf,\\
 D&=12\cdot512|d|. &&
 \end{aligned}
$$
For each $\ell=0,\ldots,8$ compute
$$
 T_\ell=\operatorname{sgn}(d)
  \big(12rd+512d(W_\ell-W_i)-A(U_\ell-U_i)-B(V_\ell-V_i)\big).
$$
This gives $T_\ell=Dh_\ell$ by solving the two difference equations. Retain the trial if all $-D<T_\ell<2D$ and no $T_\ell$ is $0$ or $D$. Insert the integer $m=\sum_{0<T_\ell<D}2^\ell$ and the class $\min(m,511-m)$ into separate sets. This takes $84\cdot64$ trials before omissions.

In any strict sign representation of the retained rows, the nine column vectors must be independent. Given a nontrivial dependence, prescribe the sign of each nonzero coefficient at its column and choose the remaining signs arbitrarily. Some row has those signs or their common reversal. Its functional sends the dependence to a sum whose nonzero terms have a common strict sign, a contradiction.

## 3. Passing to the grid

Use the [rounding lemma in Note 1519, Section 3](1519_lifting_strip_witnesses_to_rounded_hyperplanes_and_counting_errors.md#english). Its approximation can be made smaller than the minimum distance of the finitely many retained values from $-1,0,1,2$. Thus $u$ lies in the same open interval as $h$ on every prescribed entry. There are $\Omega(M^5)$ placements, each grid entry occurring in at most a fixed number. Every placement must contain an error. This proves the theorem. $\square$

The result excludes applying [the sign-rank projection in Note 1517](1517_projecting_halfspace_incidences_and_the_profile_of_common_neighbors.md#english) directly with this full incidence graph and target dimension six. It leaves dimension seven undecided.
