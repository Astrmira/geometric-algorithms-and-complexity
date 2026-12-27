# 1829　低次多项式的求值秩不足时，几乎每个标号都能沿局部弧检测弯曲

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [双坐标同时运动](1820_moving_both_coordinates_and_the_cost_of_varying_slope_jets.md#main) · [横坐标系数的秩下界](1830_horizontal_coefficients_must_span_almost_all_row_functions_before_first_bending.md#main) · [核验](../experiments/handbook_20261223/local_arcs_and_moving_horizontal_coordinates.py) · [English proof](#english)

<a id="main"></a>

在 $\mathbb C^M$ 中取非空有限点集 $A$，$n=|A|$，记 $r_A(t)$ 为总次数至多 $t$ 的多项式在 $A$ 上的求值秩。令 $V_t(A)$ 为所有这类消失多项式的公共零集。给两个有理函数 $x,y$，分子分母次数均至多 $t\ge1$，在 $A$ 的指定表示中分母均非零。假定任一复仿射直线包含至多 $B$ 个像 $(x(p),y(p))$，按原标号计数。

**定理 1。** 令
$$
          E_n=\left\lceil\exp\left(C\sqrt{\log(2n)\log\log(4n)}\right)
                    \right\rceil
$$
其中 $C$ 为足够大的绝对常数。除去至多
$$
                       B E_n\, r_A(tE_n)                             \tag{1}
$$
个点，每个余点 $p$ 都有一条过它、包含在 $V_t(A)$ 中的复解析弧 $\gamma$，使
$$
     (x\circ\gamma)'(0)(y\circ\gamma)''(0)
               -(x\circ\gamma)''(0)(y\circ\gamma)'(0)\ne0.           \tag{2}
$$
无需给出 $A$ 的参数化。弧仅用来对在 $A$ 上成立的低次恒等式取两阶导数。对实数据可直接在复数上作这一步。

## 1　可用的横向梯度占至少一半次数

先在固定维数 $d$ 工作，记录维数代价。下文用 [Chardin–Philippon，推论 3](https://webusers.imj-prg.fr/~marc.chardin/publications/textes/11.RI.pdf#page=7) 的零维情形。次数至多 $a$ 的方程组在 $\mathbb C^k$ 中的任意一批孤立零点，可用次数至多 $ka+1$ 的多项式任意插值。确实，齐次化后取这些零点的约化理想，包含原理想余维 $k$ 的孤立部分。该推论在这个次数给出的秩至少是点数。无须所有分支都是零维，也不要求原方程单根。

设 $U$ 由同一批次数至多 $a\ge2$ 的方程的公共零集中的一些 $s$ 维不可约分支组成，$k=d-s$，总次数 $e$。这里分支指整个不可约分量。取一般线性坐标 $(u,z)\in\mathbb C^s\times\mathbb C^k$，使各分支向 $u$ 的投影有限，一般纤维共 $e$ 个互异点。可使射影闭包与无穷远的投影中心不交，因而在 $U$ 上 $\|z\|\ll_U1+\|u\|$。一般纤维上的这些点都是原方程限制到该纤维后的孤立点，因为与其他分支的交在所选分支中维数较低。

置 $b=ka+1,\ L=20(d+1)(2b+1)$。可取 $k$ 个次数至多 $L$ 的多项式 $G_i$，在整个 $U$ 上为零，且
$$
                            J=\det(\partial_z G)
$$
在合计次数至少 $e/2$ 的分支上不恒零。$k=0$ 取 $J=1$。

为证此事，称某分支不合格，若所有上述消失多项式的 $z$ 梯度在分支一般点不能张成 $\mathbb C^k$。设不合格分支总次数为 $e_0$。在一般纤维的每个不合格根处，选一个被这些梯度同时消去的非零竖向量。考虑所有 $e$ 个值及这些 $e_0$ 个方向导数。次数 $2b+1$ 就能让 $e+e_0$ 个读数独立。事实上先用次数 $b$ 的插值基，平方后在其他根处连一阶导数都为零。在目标根还可乘一个在此为零而指定导数非零的一次式。

取 $e+e_0$ 个在一个一般纤维上给出可逆读数矩阵的单项式。向量可在各不合格分支的一般点利用梯度矩阵消元作有理选择，故矩阵在一般纤维上仍可逆（根的重排无影响）。这些单项式乘以 $u$ 的次数至多 $L-2b-1$ 的单项式后，在 $U$ 上仍线性无关。否则所得低次消失多项式在一般纤维上值和指定导数皆零，迫使所有仅含 $u$ 的系数为零。因此
$$
   (e+e_0)\binom{L-2b-1+s}{s}
          \le r_U(L)\le e\binom{L+s}{s}.                              \tag{3}
$$
此处 $r_U$ 同样指限制多项式的维数。右端是 Chardin 上界，亦见[该文定理 2 的证明](https://webusers.imj-prg.fr/~marc.chardin/publications/textes/11.RI.pdf#page=7)。也可在一般纤维每个根的局部图取至 $L$ 阶 Taylor 多项式。若全零，限制到穿过该基点的一般底直线的逆像曲线，每个分支上经过的纤维点数为该曲线分支的次数，因为投影中心避开无穷远闭包。各点消失阶至少 $L+1$，由 Bézout 必在曲线上恒零，变动底直线即得单射。$s=0$ 直接取值即可。

(3) 中两二项式之比至多 $(1-(2b+1)/L)^{-s}<3/2$，故 $e_0<e/2$。对合格分支同时取一般的 $k$ 个消失多项式便得断言。

## 2　分开投影为直线的分支

固定上节的 $G$。对每个 $J$ 不恒零的分支 $W$，存在次数至多 $k(L-1)$ 的多项式 $Q_W$，在 $W$ 上等于 $J$，在 $U$ 的其他分支上为零。

把每个方程的 $z$ 坐标逐个替换，写
$$
                G(u,z)-G(u,z')=D(u,z,z')(z-z') .
$$
矩阵各项次数至多 $L-1$，在对角线上是 $\partial_z G$。对一般 $u$ 置
$$
                    Q_W(u,z)=\sum_{(u,z')\in W}\det D(u,z,z').
$$
各系数是有限可分函数域扩张的迹，因而是 $u$ 的有理函数。又因投影有限，$z'$ 的各坐标在 $\mathbb C[u]$ 上整，迹为整元，故是多项式。由 $\|z'\|\ll_W1+\|u\|$ 得所述总次数界。在纤维中两个不同根处 $D$ 有非零核向量，对角项给 $J$。在一般纤维成立的等式延拓到整个分支。$k=0$ 时唯一的 $Q_W$ 取一。

## 3　固定维数的递降

令 $Z\subseteq\mathbb C^d$ 由次数至多 $a$ 的方程给出，$a\ge2$。令 $x,y$ 的次数也至多 $a$。设 $A\subseteq Z$ 的每个点都没有在 $Z$ 内满足 (2) 的弧。将证存在绝对常数 $C_0$，令
$$
 K=(C_0(d+1))^{C_0(d+1)}a,\qquad
 |A|\le B\big(C_0(d+1)\log(2K)\big)^{d+1}\,r_A(K).                    \tag{4}
$$
次数上限不是整数时向上取整。

按标号处的局部维数上界 $s$ 递归，局部维数即含该点的不可约分支的最大维数。若 $s=0$，由第 1 节的孤立点插值即得。正维时先将局部维数已小于 $s$ 的点另分一组，递归处理。对正好 $s$ 维的余点，取所有经过它们的 $s$ 维分支为 $U$。其次数和至多 $a^{d-s}$。事实上每轮取原方程的一般线性组合，同时截断所有尚未包含在 $Z$ 中的分支，已包含的分支保留。做 $d-s$ 轮，按 Bézout 得此界。

取第 1 节的 $G,J$。在 $J\ne0$ 的点，$G=0$ 局部为光滑图。经过该点的 $U$ 分支与此图局部一致，因为维数相同。取底弧 $u(\xi)=u+\xi v+\xi^2 w/2$，由隐函数确定 $z(\xi)$。有
$$
 z'=-(G_z)^{-1}G_u v,\qquad
 z''=-(G_z)^{-1}\big(G_u w+G''[(v,z'),(v,z')]\big).
$$
将 (2) 左端通分，得次数 $O((d+1)L+a)$ 的多项式 $H$。确实 $z',z''$ 的分母可取 $J,J^3$，再乘 $x,y$ 各自分母的三次幂及 $J^4$ 即足够。

若 $W$ 上 $(x,y)$ 的像不包含在直线中，且 $J$ 在 $W$ 上不恒零，则一般的 $v,w$ 使 $H$ 在 $W$ 上不恒零。否则在光滑开集上任意 $v,w$ 都给零。变动 $w$ 说明 $dx,dy$ 处处线性相关。若 $x$ 非常数，在 $dx\ne0$ 处可写 $y=\phi(x)$，再取 $dx(v)\ne0$ 得 $\phi''=0$。局部直线关系延拓到不可约分支，矛盾。$x$ 常数已经是直线情形。可同时为所有分支选 $v,w$。

称像在直线内（包括单点）的分支为平直分支。取
$$
                   F=JH+\sum_{W\ \text{平直},\ J|_W\not\equiv0}Q_W .
$$
它在 $J$ 不恒零的每个分支上都不恒零。在不平直分支用 $H$，在平直分支上 $F=J$。在当前标号中，$F\ne0$ 只可能来自平直分支的 $J\ne0$ 处，否则已有 (2) 的弧。这样的每个分支至多有 $B$ 个标号，每个用到的分支各取一个标号，$Q_W$ 在该批标号上给出可逆对角阵。因此这一轮可直接计入至多 $B\,r_A(k(L-1))$ 项。

其余当前点都在 $Z\cap\{F=0\}$ 中，换成这个零集。把局部维数下降的点另列为一组递归处理。**对仍在第 $s$ 维的点，所有经过它们的 $s$ 维分支仍是本次递归入口零集的原分支。** 因而下一轮第 1 节仍用入口次数 $a$，只在截出的子集上另取 $G$，不累乘同维的方程次数。留存的 $s$ 维分支总次数每轮至少减半，至多 $1+(d-s)\log_2 a$ 轮。已移出的点另行处理，后加的方程无需在这些点上消失。每个低维递归入口的方程次数都至多 $C_1(d+1)^3a$，没有弧的性质向子集保持。递归深度至多 $d$，每个入口产生 $O(1+d\log(2K))$ 组，均可用全表秩作上界。取 $C_0$ 足够大，得 (4)。

## 4　消去任意大的环境维数

只在没有 (2) 的点上操作。设 $m_0=\log(2n)$，取
$$
 d=\left\lceil 2\sqrt{m_0/\log(2+m_0)}\right\rceil,\qquad
      b=\left\lceil 4d\exp(2m_0/d)\right\rceil.
$$
有 $\binom{b+d}d>n$。为使 (4) 的对数因子不依赖任意大的 $t$，当 $t>n$ 时直接用 $r_A(t)=n$，下设 $t\le n$。

对当前余点集使用 $d\times M$ 独立变量矩阵 $T$。取 $\mathbb C(T)$ 上在全部 $Tp$ 消失的最低次非零多项式 $P$，次数至多 $b$。必有某个 $D=\partial_jP$ 在某项不为零，否则非零偏导违反最低次。对矩阵元素求导，有
$$
         (\partial_{T_{ji}}P)(Tp)+D(Tp)\,p_i=0 .
$$
第一项只微分系数。把矩阵一般专门化。把满足 $D(Tp)\ne0$ 的点取为一组 $A'$，其余留给下一轮。投影在这组上单射，所有坐标由同一向量有理式
$$
                         \psi_i(z)=-(\partial_{T_{ji}}P)(z)/D(z)
$$
恢复。

在 $V_{tb}(TA')$ 上，只要 $D\ne0$ 就有 $\psi(z)\in V_t(A)$。事实上把原消失方程代入后乘 $D^t$，所得次数至多 $tb$ 的多项式在 $TA'$ 上为零。故用 $x\circ\psi,y\circ\psi$ 在 $TA'$ 处也没有满足 (2) 的局部弧。这两个有理式的分子分母次数均至多 $tb$，在所用处可取非零分母。

取 $a=tb$ 用 (4)。各组只需付一次总秩，因为 $D(Tp)$ 在取出的组上处处非零，在所有后组上为零。每组取实现 $r_{TA'}(K)$ 的一组多项式，拉回再乘该组的 $D(Tp)$。逐组限制线性关系即得
$$
                         \sum_{A'} r_{TA'}(K)\le r_A(K+b).
$$
由 $d\log(2d)+\log b+d\log\log(4n)=O(\sqrt{\log(2n)\log\log(4n)})$，放大绝对常数后 $K+b\le t E_n$，(4) 的秩前因子不超过 $B E_n$。得 (1)。$\square$

---

<a id="english"></a>

# 1829　Detecting bending by local arcs at low polynomial evaluation rank

For $n$ distinct labels $A\subseteq\mathbb C^M$ let $r_A(t)$ denote the evaluation rank of polynomials of total degree at most $t$. Let $V_t(A)$ be the common zero set of those vanishing on $A$. Let $x,y$ be rational functions with numerators and denominators of degree at most $t\ge1$ and denominators nonzero on $A$. Assume every affine complex line contains at most $B$ images $(x(p),y(p))$ counted by labels.

**Theorem 1.** For a sufficiently large absolute $C$ put
$$
 E_n=\left\lceil\exp(C\sqrt{\log(2n)\log\log(4n)})\right\rceil.
$$
Except at most $B E_n r_A(tE_n)$ labels, each $p$ admits a holomorphic arc $\gamma$ in $V_t(A)$ through $p$ with
$$
                (x\circ\gamma)'(y\circ\gamma)''
                  -(x\circ\gamma)''(y\circ\gamma)'\ne0               \tag{2}
$$
at the origin. Only differentiation of identities valid on the sample is intended. Complex arcs can also be used for this purpose with real data.

**1. Normal gradients on at least half the degree.** We use the zero-dimensional case of [Chardin–Philippon, Corollary 3](https://webusers.imj-prg.fr/~marc.chardin/publications/textes/11.RI.pdf#page=7). Any set of isolated zeros in $\mathbb C^k$ of equations of degrees at most $a$ admits arbitrary interpolation in degree $ka+1$. Homogenize and use the reduced ideal of these points, containing the isolated codimension $k$ part of the original ideal. The corollary gives rank at least the number of points. Other components are allowed, as are multiplicities in the equations.

In $\mathbb C^d$ let $U$ be the union of some $s$-dimensional irreducible components of a common zero set of equations of degrees at most $a\ge2$. Put $k=d-s$ and let $e$ be their total degree. In general linear coordinates $(u,z)\in\mathbb C^s\times\mathbb C^k$ projection onto $u$ is finite with $e$ distinct points in a general fibre. Its centre at infinity misses the projective closures, so $\|z\|\ll_U 1+\|u\|$. These fibre points are isolated solutions of the restricted original equations, as intersections with other components are proper on each selected component.

Set $b=ka+1,\ L=20(d+1)(2b+1)$. There are $k$ polynomials $G_i$ of degree at most $L$ vanishing on $U$ with $J=\det(\partial_z G)$ generically nonzero on components of total degree at least $e/2$. For $k=0$ take $J=1$.

Indeed let $e_0$ count by degree the components on which all degree at most $L$ vanishing polynomials together have deficient vertical gradient rank at a general point. On each such component choose a nonzero vertical vector annihilated by these gradients, rationally on a dense open set by linear elimination. In a general fibre consider the $e$ evaluations and these $e_0$ additional directional derivatives. They are independent on polynomials of degree at most $2b+1$. Square a degree $b$ interpolation basis to kill first derivatives at other points and multiply each needed square by a linear polynomial vanishing at its own point with nonzero designated derivative.

Choose $e+e_0$ monomials with invertible reading matrix on a general fibre. Invertibility holds generically by the rational choices above, independently of the ordering of roots. Multiplying the monomials by all $u$-monomials of degree at most $L-2b-1$ preserves independence on $U$. Any relation would have zero values and designated derivatives in a general fibre, forcing all coefficient polynomials in $u$ to vanish. Hence
$$
 (e+e_0)\binom{L-2b-1+s}{s}\le r_U(L)\le e\binom{L+s}{s}.           \tag{3}
$$
The right inequality is Chardin's Hilbert function bound, also given in [the proof of Theorem 2 there](https://webusers.imj-prg.fr/~marc.chardin/publications/textes/11.RI.pdf#page=7), summed over the components. The binomial ratio is at most $(1-(2b+1)/L)^{-s}<3/2$. Thus $e_0<e/2$ and general choices of $G_i$ work simultaneously on the other components.

**2. Separating components.** For each component $W$ with $J$ generically nonzero there is a polynomial $Q_W$ of degree at most $k(L-1)$ equal to $J$ on $W$ and zero on every other component of $U$. Replace coordinates one at a time to write
$$
          G(u,z)-G(u,z')=D(u,z,z')(z-z')
$$
with entries of degree at most $L-1$ and diagonal specialization $\partial_z G$. For general $u$ take
$$
                 Q_W(u,z)=\sum_{(u,z')\in W}\det D(u,z,z').
$$
The coefficients in $z$ are field traces, rational in $u$ and integral over $\mathbb C[u]$ by finiteness of the projection. They are polynomials. The linear growth bound on $z'$ gives the stated total degree. Distinct roots give a matrix with nonzero kernel, and the diagonal gives $J$. Identities on general fibres extend to each component. For $k=0$ use $Q_W=1$.

**3. Descent in fixed dimension.** Suppose $Z\subseteq\mathbb C^d$ is defined by equations of degrees at most $a\ge2$. The degrees of the presentations of $x,y$ are also at most $a$. Suppose all points of $A\subseteq Z$ lack an arc in $Z$ satisfying (2). For an absolute $C_0$ we claim, rounding up degrees as needed,
$$
 K=(C_0(d+1))^{C_0(d+1)}a,\qquad
 |A|\le B\big(C_0(d+1)\log(2K)\big)^{d+1}r_A(K).                    \tag{4}
$$

Recurse on an upper bound $s$ for the local dimension at the labels, the largest dimension of a component through the label. Dimension zero follows by interpolation. In positive dimension put the labels already of smaller local dimension into a separate recursive call. Use all $s$-dimensional components through the rest as $U$. Their total degree is at most $a^{d-s}$. Indeed cut all components still outside $Z$ by a general linear combination of the original equations, keeping the components already contained, for $d-s$ rounds, and apply Bézout.

At $J\ne0$, the local graph of $G=0$ agrees locally with the component through that point, by equality of dimensions. Use a base arc $u+\xi v+\xi^2 w/2$. Its lift satisfies
$$
 z'=-G_z^{-1}G_u v,\qquad
 z''=-G_z^{-1}(G_u w+G''[(v,z'),(v,z')]).
$$
Clear denominators in (2) to obtain a polynomial $H$ of degree $O((d+1)L+a)$. The denominators of $z',z''$ are $J,J^3$. For (2) use $J^4$ times the cubes of both original denominators.

Call a component flat when its rational image lies in a line, including a single point. On each nonflat component with $J$ generically nonzero, general $v,w$ give $H$ generically nonzero. Otherwise varying $w$ shows $dx,dy$ dependent everywhere on the open graph. At $dx\ne0$ write $y=\phi(x)$ locally, then take $dx(v)\ne0$ to get $\phi''=0$. The local line relation extends to the irreducible component. Constant $x$ already gives flatness. Choose $v,w$ simultaneously for all components.

Use the single cut
$$
          F=JH+\sum_{W\ {\rm flat},\ J|_W\not\equiv0} Q_W.
$$
It is nonzero generically on every component where $J$ is, since on a flat one it equals $J$. A current label where $F\ne0$ must be on a flat component with $J\ne0$, by absence of the desired arc. Each such component costs at most $B$ labels. On one chosen label per such component the corresponding $Q_W$ give an invertible diagonal matrix. Thus the cost is at most $B r_A(k(L-1))$.

Intersect the current zero set with $F=0$, and recurse separately on labels whose local dimension dropped. Each surviving component of dimension $s$ through a remaining label is still an original component of the zero set at entry to this call. Thus Section 1 can keep using the **entry** degree $a$ at this dimension. The selected total degree at least halves each round. There are at most $1+(d-s)\log_2 a$ rounds. Removed labels are handled separately and need not satisfy subsequent cuts. Each lower-dimensional call has equations of degrees at most $C_1(d+1)^3a$ and absence of arcs persists on subsets. Recursion depth is at most $d$, with $O(1+d\log(2K))$ costs or calls per node. Bounding every rank by the full rank gives (4).

**4. Arbitrary ambient dimension.** Work only on labels lacking an arc. Set $m_0=\log(2n)$ and take
$$
 d=\left\lceil2\sqrt{m_0/\log(2+m_0)}\right\rceil,\qquad
 b=\left\lceil4d\exp(2m_0/d)\right\rceil .
$$
Then $\binom{b+d}d>n$. If $t>n$ use $r_A(t)=n$, so assume $t\le n$.

For the current remaining labels take an indeterminate $d\times M$ matrix $T$ and a nonzero polynomial $P$ over $\mathbb C(T)$ of minimum degree vanishing on all $Tp$, of degree at most $b$. Some derivative $D=\partial_j P$ is nonzero at some label by minimality. Differentiating in a matrix entry gives
$$
                 (\partial_{T_{ji}}P)(Tp)+D(Tp)p_i=0
$$
where the first derivative acts on coefficients only. Specialize generally and take as a group $A'$ all labels with $D(Tp)\ne0$, leaving the rest for further rounds. This projection is injective on $A'$ with inverse there given by $\psi_i(z)=-(\partial_{T_{ji}}P)(z)/D(z)$.

On $V_{tb}(TA')$ wherever $D\ne0$ we have $\psi(z)\in V_t(A)$ by clearing $D^t$ in every original vanishing equation. Thus the projected labels lack the desired arcs with functions $x\circ\psi,y\circ\psi$ of degrees at most $tb$. Apply (4) with $a=tb$. The ranks are paid once since $D(Tp)$ is nonzero on the chosen group and zero on all later groups. Pull back a basis realizing $r_{TA'}(K)$, multiply by that group's $D(Tp)$ and restrict any relation to successive groups. This gives
$$
                          \sum_{A'}r_{TA'}(K)\le r_A(K+b).
$$
Finally $d\log(2d)+\log b+d\log\log(4n)=O(\sqrt{\log(2n)\log\log(4n)})$. Enlarging the absolute constant gives $K+b\le tE_n$ and the coefficient in (4) is at most $BE_n$. This proves (1). $\square$
