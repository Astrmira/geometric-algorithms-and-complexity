# 439　把许多新坐标合成一个变量后，怎样同时读出斜率和曲率

2026-12-18 · [English proof](#english) · [秩的分段](438_rank_thresholds_and_shared_histories_on_long_rows.md#fibres) · [平均重数](440_sharp_leading_term_for_ordered_affine_lifts.md#main)

<a id="main"></a>

## 1　同一点的局部函数要供所有经过它的行共用

固定一段层号 $[a,b]$，记 $Y=(x,z_1,\ldots,z_{a-1})$，$Z=\sum_{i=a}^b c_i z_i$，其中 $c_i$ 为独立变量。假设给定标号集 $T$ 及总次数至多 $d\ge1$ 的一族多项式 $P(Y,W)$，系数在 $\mathbb R(c)$，全都满足
$$
                         P(Y(u),Z(u))=0\quad(u\in T).
$$
称 $u$ 有效，若它在 $T$ 内且至少有一条方程在固定 $Y(u)$ 后关于 $W$ 不恒零。取这些方程的一般线性组合，可让一条方程在每个有效标号都满足此要求。这里只需每个有效标号各选一条方程并避免有限个真子空间。

**引理 1。** 对每个有效 $u$，可以在 $Y(u)$ 附近给出光滑函数 $g_{u,i}$，$a\le i\le b$，在该点取值 $z_i(u)$。考虑第 $\ell\ge a$ 层的一行 $S$，写 $Y_S(X)$ 为前缀沿本行的仿射参数式。对该行有效标号，至多删去
$$
 \begin{cases}
 d,&\ell>b,\\
 8d^2+Bd,&a\le\ell\le b
 \end{cases}                                                       \tag{1}
$$
项后，同时有以下性质。

* 对段内所有 $i<\ell$，$g_{u,i}(Y_S(X))$ 在 $x_u$ 附近等于本行的第 $i$ 个仿射函数。
* 若 $\ell\le b$ 且本行在 $(x,z_\ell)$ 中每条直线至多含 $B$ 项，则 $g_{u,\ell}(Y_S(X))$ 在 $x_u$ 的二阶导数非零。

这里及下文第二条只在相应的共线限制下使用。删除的是行与标号的关联，不改变已选函数。

<a id="branch"></a>

## 2　参数导数与重根

用第 1 节选定的一条 $P$。对每个有效标号取 $W=Z(u)$ 在 $P(Y(u),W)$ 中的重数 $e$，这是在 $\mathbb R(c)$ 上计算的。置 $Q=\partial_W^{e-1}P$。在该标号上，$Q=0$ 且 $Q_W\ne0$。对 $c_i$ 求导给出
$$
                       Q_{c_i}+Q_W z_i(u)=0 .                     \tag{2}
$$
第一项只对系数求导。选同一个实参数值，使所有分母非零且每个有效标号的重数保持，有限多个非零多项式的零集可同时避开。先求导再代入。用隐函数定理在 $Y(u)$ 附近写 $Q(Y,W(Y))=0$，取经过给定点的分支。所求函数为
$$
              g_{u,i}(Y)=-Q_{c_i}(Y,W(Y))/Q_W(Y,W(Y)).
$$
故其值由 (2) 给出。每个标号的函数至此已固定。

若 $\ell>b$，则 $Z$ 在本行也仿射，记为 $Z_S(X)$。在 $\mathbb R(c)[X]$ 中依次考察
$$
              (\partial_W^k P)(Y_S(X),Z_S(X)),\qquad k\ge0 .
$$
若全为零则本行没有有效标号。否则第一个不恒零者次数至多 $d$，它在至多 $d$ 个横坐标上为零。若还有有效标号，该指标至少为一，余下的有效标号重数都等于该指标，且 $Q(Y_S(X),Z_S(X))$ 恒零。将此恒等式对每个 $c_i$ 求导，代入已选参数，沿行的分支就是 $Z_S(X)$，故所有仿射函数都被局部复原。

<a id="curvature"></a>

## 3　段内的行不必在后续坐标下保持笔直

现设 $a\le\ell\le b$。将选定实参数后的 $P$ 限制到 $Y_S(X)$，保留 $W$ 自由，得 $R(X,W)$。若恒零则本行没有有效标号。以下用[平面 Bézout 界](https://math.mit.edu/classes/18.721/ag-oct8-2020.pdf#page=35)。先删去两个不同不可约实因子的交点，共至多 $d^2$ 个。只含 $X$ 的因子若通过选点，则该点无效。其余因子 $G$ 的 $G_W=0$ 处再删去合计至多 $d^2$ 个点。实多项式互素也保证其在复数上不含公因子。

每个剩余有效点只在一个 $G$ 上，重数 $e$ 等于 $G$ 在 $R$ 中的指数。因此同一因子上使用同一个 $Q$。以下将 $Q$ 及其系数导数均限制在本行。写 $A_i=-Q_{c_i}$，$D=Q_W$。为使全部 $i<\ell$ 对应的 $A_i/D$ 都等于所需仿射函数 $l_i$，只须检验 $G$ 是否整除每个 $A_i-l_iD$。若其中一个不整除，由 (2)，本因子上的剩余有效点全在这一个次数至多 $d$ 的方程上，直接删去，至多 $d\deg G$ 个。若全整除，所有这些函数沿分支局部吻合。此处没有乘上段长。

最后取 $A=A_\ell$，令 $\mathcal D=D\partial_X-Q_X\partial_W$。沿隐图求导即 $\mathcal D/D$。于是 $A/D$ 的一阶及二阶导数分别为
$$
 \frac{U}{D^3},\qquad \frac{D\mathcal D U-3U\mathcal D D}{D^5},
           \qquad U=D\mathcal D A-A\mathcal D D .
$$
第二个分子次数至多 $5d$。若 $G$ 不整除该分子，至多删去 $5d\deg G$ 个点。否则如有剩余点，沿其附近一段实图弧 $A/D$ 为仿射函数 $l$。由 Bézout，$G$ 整除 $A-lD$，故该因子的所有剩余点在 $(x,z_\ell)$ 中都在同一条直线上，至多 $B$ 个。在需要第二条性质时删去它们。对因子求和得 (1)。$\square$

以原始 $R$ 的因子来分组很重要。对每个导数阶数分别使用一次次数平方的界，会再多出一个次数因子。

<a id="english"></a>

## English proof

### 1. The same functions for all rows at a label

Fix an interval of layers $[a,b]$. Write $Y=(x,z_1,\ldots,z_{a-1})$, $Z=\sum_{i=a}^b c_i z_i$ with indeterminates $c_i$. Let a family of polynomials $P(Y,W)$ of total degree at most $d\ge1$ over $\mathbb R(c)$ vanish at $(Y(u),Z(u))$ for all labels $u\in T$. Call $u\in T$ effective if some relation remains nonzero as a polynomial in $W$ at $Y(u)$. By taking one witness per effective label and avoiding finitely many proper subspaces, we can take a single linear combination $P$ that works for them all.

**Lemma 1.** At every effective label there are smooth functions $g_{u,i}$ near $Y(u)$ with values $z_i(u)$ for $a\le i\le b$. For a row $S$ of layer $\ell\ge a$, write $Y_S(X)$ for its affine prefix. Discard at most $d$ effective entries if $\ell>b$, and at most $8d^2+Bd$ if $a\le\ell\le b$. The following then hold simultaneously.

* For every $i<\ell$ in the interval, $g_{u,i}(Y_S(X))$ agrees locally at $x_u$ with the affine function on the row.
* When $\ell\le b$ and no line in $(x,z_\ell)$ contains more than $B$ entries of the row, $g_{u,\ell}(Y_S(X))$ has nonzero second derivative at $x_u$.

### 2. Differentiation with respect to the parameters

At an effective label, let $e$ be the multiplicity of $Z(u)$ in $P(Y(u),W)$ over $\mathbb R(c)$. Write $Q=\partial_W^{e-1}P$. Then $Q=0$, $Q_W\ne0$ there. Differentiation gives
$$
                       Q_{c_i}+Q_W z_i(u)=0,                       \tag{1}
$$
where $Q_{c_i}$ differentiates the coefficients only. Now choose one real specialization avoiding poles and preserving every such multiplicity. This excludes only finitely many proper algebraic sets. On the local branch $Q(Y,W(Y))=0$ through the label put
$$
                  g_{u,i}=-Q_{c_i}(Y,W(Y))/Q_W(Y,W(Y)).
$$
These functions have the prescribed values by (1), independently of the row.

If $\ell>b$, write $Z_S(X)$ for the affine restriction of $Z$. Consider the first $k\ge0$ with
$$
                  (\partial_W^k P)(Y_S(X),Z_S(X))
$$
nonzero in $\mathbb R(c)[X]$. If there is none, the row has no effective label. Discard its at most $d$ real abscissae of vanishing over this field. If effective labels remain, their multiplicity is $k\ge1$ and $Q(Y_S(X),Z_S(X))$ vanishes identically. Differentiate this identity with respect to every $c_i$ before specialization. The local branch along the row is $Z_S(X)$, proving the claimed agreement.

### 3. Rows inside the interval

For $a\le\ell\le b$ let $R(X,W)=P(Y_S(X),W)$ after specialization. If it vanishes identically there is no effective label. By the [plane Bézout bound](https://math.mit.edu/classes/18.721/ag-oct8-2020.pdf#page=35), discard at most $d^2$ intersections of distinct irreducible real factors. A factor depending only on $X$ cannot contain an effective point. On the other factors $G$ discard at most $d^2$ points in total with $G_W=0$. Coprimality over the reals suffices by conjugation.

On each remaining factor the multiplicity equals its exponent in $R$, so one $Q$ applies throughout that factor. Restrict $Q$ and its coefficient derivatives to the row. Put $A_i=-Q_{c_i}$ and $D=Q_W$. For each earlier coordinate let $l_i$ be the required affine function. If any $A_i-l_iD$ is not divisible by $G$, every remaining effective point on this factor satisfies that one equation by (1). Discard them at a cost of at most $d\deg G$. Otherwise all earlier functions agree locally. The cost is independent of the number of coordinates.

Set $A=A_\ell$ and $\mathcal D=D\partial_X-Q_X\partial_W$. Differentiation on the branch is $\mathcal D/D$. The first two derivatives of $A/D$ are
$$
 \frac{U}{D^3},\qquad \frac{D\mathcal D U-3U\mathcal D D}{D^5},
            \qquad U=D\mathcal D A-A\mathcal D D .
$$
The second numerator has degree at most $5d$. If $G$ does not divide it, discard at most $5d\deg G$ zeros. Otherwise, at any remaining real point the ratio $A/D$ is affine on a local arc, say equal to $l$. Hence $G$ divides $A-lD$ by Bézout. All remaining points of that factor lie on one line in $(x,z_\ell)$, so at most $B$ must be discarded when the second property is required. Summing over the factors of the original $R$ gives $8d^2+Bd$, including all multiplicities. $\square$
