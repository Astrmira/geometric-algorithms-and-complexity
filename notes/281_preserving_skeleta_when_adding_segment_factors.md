# 281　保留低维骨架时，如何加入任意多个线段因子

2026-12-17 · [English proof](#english) · [截点表与单形直积](280_transverse_tables_and_projected_products_of_simplices.md) · [手册第 2 问中的来源](278_a_sharp_threshold_for_convex_sections_of_transversals.md)

<a id="main"></a>

## 1　结论和文献中的参数

设 $r\ge1$，$n_i\ge2$，$s\ge0$。考虑
$$
            \Delta_{n_1}\times\cdots\times\Delta_{n_r}\times[0,1]^s,
                  \qquad D=\sum_{i=1}^r n_i+s .
$$
允许对这个组合型任选几何实现，然后施以仿射投影。记保留 $k$ 维及以下骨架所需的最小像维数为 $\delta_{\rm pr}$，其中 $0\le k\le D$。这是 [Matschke、Pfeifle 和 Pilaud，以下简称 MPP，定义 1.3](https://arxiv.org/pdf/0908.4177#page=2) 的参数。投影是指仿射满射到像的仿射包。用[第 280 篇引理 3](280_transverse_tables_and_projected_products_of_simplices.md#equivalence)后的说明，也可要求严格保留全部这些面。

**定理 1。** 对任意上述参数，
$$
                  \boxed{\delta_{\rm pr}\le\min(D,\,2k+r+1).}         \tag{1}
$$
特别地，若
$$
       k\le K_0:=\sum_{i=1}^r\left\lfloor\frac{n_i-2}2\right\rfloor
                       +\max\left(0,\left\lfloor\frac{s-1}2\right\rfloor\right),
$$
则
$$
                            \delta_{\rm pr}=2k+r+1 .                  \tag{2}
$$
下界用 [MPP 推论 4.13](https://arxiv.org/pdf/0908.4177#page=26)，也见[第 280 篇的中位数证明](280_transverse_tables_and_projected_products_of_simplices.md#median)。

[MPP 定理 2.6](https://arxiv.org/pdf/0908.4177#page=6)的矩曲线构造按全部因子数给出 $2k+r+s+1$，其[定理 3.8](https://arxiv.org/pdf/0908.4177#page=3)的变形直积构造另有分段估计。例如 $\Delta_6\times\Delta_6\times[0,1]^2$ 保留边时，前一公式给出 7，后一公式给出 6，(2) 给出 5。本篇使用他们的矩曲线构造作为初值。关键是下面的线段扩张引理，允许反复增加线段因子且投影维数不变。[第 280 篇](280_transverse_tables_and_projected_products_of_simplices.md#question)的完整截点表问题对应 $k=0$。

<a id="flag"></a>

## 2　各阶暴露面所需的线性形式

在满维多胞体 $Q$ 上，说一个线性形式**暴露**面 $F$，是指它的最大值恰在 $F$ 上取到。取线性形式空间的一列嵌套子空间
$$
       W_{-1}=0\subset W_0\subset\cdots\subset W_k.
$$
假设对每个 $0\le j\le k$ 有以下性质。

* $\dim W_j-\dim W_{j-1}\ge2$。
* 存在 $w_j\in W_j^*$，在 $W_{j-1}$ 上为零。对每个维数不超过 $j$ 的非空面 $F$，有 $f_{j,F}\in W_j$ 暴露它并满足 $w_j(f_{j,F})>0$。

第二个条件逐层选一个共同正方向，允许不同面使用不同的暴露形式。取 $W_j$ 的基作为投影坐标，所有维数不超过 $j$ 的面均严格保留。确实，暴露给出面及完整逆像，面内一条饱和面链的各级像仍严格包含，维数不能下降。因而
$$
           W_j\longrightarrow \operatorname{lin}(F-F)^*
                     \quad\text{是满射}\qquad(\dim F\le j).          \tag{3}
$$
这里 $\operatorname{lin}$ 表示线性张成。后面校正暴露形式时，(3) 用于保持它在整个面上取常数。

<a id="prism"></a>

## 3　线段扩张引理

**引理 2。** 满足第 2 节条件的 $Q$，有一个组合等价于 $Q\times[0,1]$ 的实现 $Q'$，也满足这些条件，且各层维数不变。

**证明。** 各层先固定上述有限批 $f_{j,F}$。在 $W_{j-1}$ 的零化空间中给 $w_j$ 取一个充分近的邻居 $u_j$，使二者线性无关且 $u_j(f_{j,F})>0$ 对全部指定形式成立。维差至少二保证选择存在。取
$$
                     a\in W_0,\qquad u_0(a)=0,\quad w_0(a)=1 .
$$
对 $j\ge1$ 自动有 $u_j(a)=w_j(a)=0$。

任意把 $w_j$ 延拓到 $W_k$，取充分小的 $\epsilon>0$，令
$$
          v=w_k+\epsilon w_{k-1}+\cdots+\epsilon^k w_0,\qquad
          H_j=W_j\cap\ker v .
$$
在 $W_j$ 上，$\epsilon^{-(k-j)}v$ 趋于 $w_j$。故 $v(f_{j,F})>0$，且 $v(a)=\epsilon^k$。常数 $C$ 取到 $C+a(x)>0$ 在整个 $Q$ 上成立。设
$$
      Q'=\{(x,y):x\in Q,\ |y|\le C+a(x)\},\qquad
      W'_j=H_j\oplus\mathbb R y,\qquad
      w'_j(g+\beta y)=u_j(g).                                       \tag{4}
$$
此处 $y$ 也表示最后一个坐标形式。因上下界处处严格分离，$Q'$ 的非空面为各 $F$ 上的上图、下图和完整区间束。这也可直接由活跃不等式读出，故组合型是直积。$W'_j$ 嵌套，维数不变，$w'_j$ 在前一层上消失。

**图面。** 对 $\dim F\le j$，设 $f=f_{j,F}$，
$$
             c=\frac{v(f)}{v(a)}>0,\qquad g=f-ca\in H_j .
$$
两个形式 $g\pm cy$ 分别暴露 $F$ 上的上图、下图。对固定 $x$ 在相应端点处的值都是 $f(x)+cC$。共同正方向的值为 $u_j(g)=u_j(f)>0$。

**区间束。** 只有 $j\ge1$ 时需要考虑，且 $\dim F\le j-1$。取 $f=f_{j-1,F}$。由独立性，存在 $e_0\in W_j$ 满足 $w_j(e_0)=-1$，$u_j(e_0)=1$。利用 (3) 从 $e_0$ 中减去 $W_{j-1}$ 的一个形式，得到在 $F$ 上恒定的 $e$，仍有
$$
                              w_j(e)=-1,\qquad u_j(e)=1 .
$$
于是 $v(e)<0$，而
$$
                     \tau=-v(f)/v(e)>0,\qquad \tau=O(\epsilon).
$$
这是因为 $f\in W_{j-1}$，在 $v$ 中比 $e$ 多消去一阶。故 $g=f+\tau e\in H_j$ 在 $F$ 上恒定，对充分小的 $\epsilon$ 仍严格排除所有外部顶点。它不依赖 $y$，恰好暴露整个区间束，且 $u_j(g)=\tau>0$。所有面的要求有限，可统一选 $\epsilon$。$\square$

注意这里用到了两个独立且都在旧证书上为正的方向。若只用同一方向，校正项需要的两个相反符号便不能同时取得。

<a id="initial"></a>

## 4　同时初始化所有层

为说明所需的正方向和嵌套性，把 [MPP 定理 2.6 的多项式论证](https://arxiv.org/pdf/0908.4177#page=8)写成适合各层同时使用的形式。可先把每个 $n_i$ 增大到至少 $2k+2$，最后限制到所需的直积面。

对 $r$ 个单形的普通直积 $Q$，第 $i$ 个因子的顶点用相近且互异的实数 $t_i\in I_i$ 编号，分别靠近互异的中心 $\rho_i$。写 $X_i$ 为在这些顶点上取 $t_i$ 的仿射坐标。记 $M_l$ 为在直积顶点上取 $\sum_i t_i^l$ 的仿射函数，它是各因子上相应插值函数的和。去掉常数项，用
$$
        W_j=\operatorname{span}(X_1,\ldots,X_r,M_2,\ldots,M_{2j+2}).
$$
每组至少有 $2k+3$ 个互异参数，逐因子比较一元多项式知这些形式模常数线性无关。因此 $\dim W_j=r+1+2j$。取 $w_j$ 为**负的** $M_{2j+2}$ 系数。

固定一个由 $A_i\subseteq I_i$ 确定的非空直积面。令 $d_i=|A_i|-1$，$l=\sum_i d_i\le j$。我们要找一个 $2j+2$ 次首一多项式 $g$，使
$$
                 g(t)-s_i t-b_i=Q_i(t)\prod_{a\in A_i}(t-a)^2       \tag{5}
$$
且 $Q_i$ 在 $I_i$ 的全部参数上严格为正。这样 $\sum_i(s_i t_i-g(t_i))$ 就暴露指定的面，且 $w_j$ 在这个形式上的值为一。

为此把 $g$ 的常数项和一次项取零。(5) 要求对应除法的余式在二次到 $2d_i+1$ 次的系数均为零，共 $2l$ 个线性条件。先把各组参数都并到自己的中心。此时条件等价于 $g''$ 被 $\prod_i(t-\rho_i)^{2d_i}$ 整除。可取
$$
              g''(t)=(2j+2)(2j+1)(1+t^2)^{j-l}
                                      \prod_i(t-\rho_i)^{2d_i}.
$$
这给出首一的 $g$，而且由 Taylor 展开，(5) 的商在相应中心处严格为正。保持这个 $g$ 的次数高于 $2l+1$ 的系数不变，只调二次到 $2l+1$ 次的 $2l$ 个系数。中心处的齐次系统只有零解，因为差多项式的二阶导数次数至多 $2l-1$ 却被 $2l$ 次多项式整除。$l=0$ 时没有待解的方程。

首一多项式除法的余式和商的系数连续，故参数足够靠近各自中心时，上述方阵仍可逆，解连续，商在相应组的全部参数上仍为正。对全部面和所有 $j$ 同时选一次这样的参数，就完成了第 2 节的初始化。

**定理 1 的证明。** 反复应用引理 2 共 $s$ 次，再取 $W_k$ 的一组基作为投影坐标。若曾扩大某些单形，限制回指定的直积面。该面每个低维面本来就是大多胞体的面，严格保留性在限制下仍成立。取像的仿射包，维数至多 $2k+r+1$，也至多 $D$。这证明 (1)。结合上文所引下界得 (2)。$\square$

**范围。** 对 $k>K_0$，(1) 依然成立，但此处未断言每一组参数都达到等号。单纯由线段组成的情形可把第一个因子先扩大成单形再限制回来，得到熟知的 $\min(D,2k+2)$ 上界。上述论证允许改变多胞体的几何实现。它不保证对预先给定的直角直积使用同一维数的线性投影，也不直接给出一般凸集弱网的下界。

[整数复算](../experiments/verify_segment_extensions.py)枚举五组直积及其全部扩张中间层，逐一比较暴露形式在目标面和其余顶点上的值。上面的五维图例有 196 个顶点和 1,372 条边。程序覆盖 10,269 个面与层的组合，包含 1,030 个区间束面。有限核验不代替引理 2。

<a id="english"></a>

## Preserving low-dimensional skeleta when adding segment factors

Let $r\ge1$, $n_i\ge2$, $s\ge0$ and consider
$$
       \Delta_{n_1}\times\cdots\times\Delta_{n_r}\times[0,1]^s,
                       \qquad D=\sum_{i=1}^r n_i+s .
$$
Allow any geometric realization of this combinatorial type followed by an affine projection. Let $\delta_{\rm pr}$ be the minimum image dimension preserving its $k$-skeleton, $0\le k\le D$, in the sense of [Matschke, Pfeifle and Pilaud (MPP), Definition 1.3](https://arxiv.org/pdf/0908.4177#page=2). Equivalently require strict preservation of all faces through dimension $k$, as explained after Lemma 3 of [Note 280](280_transverse_tables_and_projected_products_of_simplices.md#english).

**Theorem 1.** For all these parameters,
$$
                       \delta_{\rm pr}\le\min(D,\,2k+r+1).
$$
In particular $\delta_{\rm pr}=2k+r+1$ whenever
$$
       k\le K_0=\sum_{i=1}^r\left\lfloor\frac{n_i-2}2\right\rfloor+
                     \max\left(0,\left\lfloor\frac{s-1}2\right\rfloor\right).
$$
The lower bound in this range is [MPP Corollary 4.13](https://arxiv.org/pdf/0908.4177#page=26), also proved by medians in Note 280.

[MPP Theorem 2.6](https://arxiv.org/pdf/0908.4177#page=6) gives $2k+r+s+1$ by counting all factors. Their [Theorem 3.8](https://arxiv.org/pdf/0908.4177#page=3) gives a separate piecewise estimate using deformed products. For example, for the graph of $\Delta_6\times\Delta_6\times[0,1]^2$ those two formulas give 7 and 6 respectively, while Theorem 1 gives 5. We use their moment curve construction as the initial case and prove a segment extension lemma that can be iterated at fixed target dimension. The complete tables in Note 280 correspond to $k=0$.

An [integer verifier](../experiments/verify_segment_extensions.py) checks exposing forms on all vertices at each intermediate step for five products, including the five-dimensional example with 196 vertices and 1,372 edges. These finite checks are independent of the general proof.

### A flag of exposing forms

On a full-dimensional polytope $Q$ say that a linear form exposes a face if its maximizers are exactly the points of that face. Suppose a flag of spaces of linear forms
$$
                     0=W_{-1}\subset W_0\subset\cdots\subset W_k
$$
has the following properties at every level $0\le j\le k$.

* $\dim W_j-\dim W_{j-1}\ge2$.
* There is a functional $w_j\in W_j^*$ vanishing on $W_{j-1}$ such that for every nonempty face $F$ of dimension at most $j$ some $f_{j,F}\in W_j$ exposes $F$ with $w_j(f_{j,F})>0$.

Projection using a basis of $W_j$ strictly preserves all these faces. Exposure gives the exact preimage and a full chain of subfaces still has strict inclusions in the image, so dimension cannot drop. In particular the restriction
$$
                 W_j\longrightarrow\operatorname{lin}(F-F)^*
                      \quad\text{is onto for }\dim F\le j .           \tag{3}
$$
Here $\operatorname{lin}$ denotes linear span.

### Extending by a segment

**Lemma 2.** Such a $Q$ admits a realization $Q'$ of the combinatorial product $Q\times[0,1]$ with a flag satisfying the same properties and dimensions.

Fix the finitely many $f_{j,F}$. In the annihilator of $W_{j-1}$ take $u_j$ sufficiently close to $w_j$ that $u_j(f_{j,F})>0$ on all the chosen forms and linearly independent of $w_j$. The dimension jump guarantees this is possible. Choose $a\in W_0$ with $u_0(a)=0$, $w_0(a)=1$. For $j\ge1$ both $u_j$ and $w_j$ vanish on $a$.

Extend the $w_j$ arbitrarily to $W_k$ and, for sufficiently small $\epsilon>0$, put
$$
          v=w_k+\epsilon w_{k-1}+\cdots+\epsilon^k w_0,\qquad
          H_j=W_j\cap\ker v.
$$
On $W_j$, $\epsilon^{-(k-j)}v$ tends to $w_j$, so $v(f_{j,F})>0$ and $v(a)=\epsilon^k$. Choose $C$ such that $C+a(x)>0$ on $Q$. Set
$$
       Q'=\{(x,y):x\in Q,\ |y|\le C+a(x)\},\qquad
       W'_j=H_j\oplus\mathbb R y,\qquad
       w'_j(g+\beta y)=u_j(g).
$$
Here $y$ also denotes the last coordinate form. By the strictly positive separation of the two graphs, the nonempty faces are the upper graph, lower graph and full interval bundle over each nonempty face of $Q$, as follows by listing tight inequalities. Thus the combinatorial type is the product. The new spaces are nested with unchanged dimensions and $w'_j$ vanishes on the preceding space.

For either graph over $\dim F\le j$, let $f=f_{j,F}$ and put
$$
            c=v(f)/v(a)>0,\qquad g=f-ca\in H_j.
$$
The two forms $g\pm cy$ expose the two graphs over $F$, since the maximum over the corresponding fiber at $x$ equals $f(x)+cC$. Both have $w'_j$-value $u_j(g)=u_j(f)>0$.

For a full interval bundle we have $j\ge1$ and $\dim F\le j-1$. Take $f=f_{j-1,F}$. Choose $e_0\in W_j$ with $w_j(e_0)=-1$, $u_j(e_0)=1$. By (3) subtract a form in $W_{j-1}$ to make $e$ constant on $F$ while keeping these two values. Then $v(e)<0$ and
$$
                      \tau=-v(f)/v(e)>0,\qquad \tau=O(\epsilon),
$$
because $f\in W_{j-1}$. The form $g=f+\tau e$ lies in $H_j$, is constant on $F$, and for small enough $\epsilon$ still strictly excludes every outside vertex. Being independent of $y$, it exposes precisely the interval bundle. Its $w'_j$-value is $\tau>0$. All choices require only finitely many strict conditions on $\epsilon$. This proves the lemma. $\square$

The two independent positive directions allow the correction term to have opposite signs under the two evaluations.

### Initializing all the levels

We give the version of [MPP's polynomial argument for Theorem 2.6](https://arxiv.org/pdf/0908.4177#page=8) that provides the entire flag and its signs. Initially enlarge each $n_i$ to at least $2k+2$ if necessary and restrict to the desired product face at the end.

Use the ordinary product $Q$ of the $r$ simplices. Index vertices in factor $i$ by distinct real parameters $t_i\in I_i$ close to a center $\rho_i$, with distinct centers. Let $X_i$ interpolate the values $t_i$ affinely on this simplex and let $M_l$ be the sum of the individual affine interpolants of $t_i^l$. Working modulo constants put
$$
        W_j=\operatorname{span}(X_1,\ldots,X_r,M_2,\ldots,M_{2j+2}).
$$
At least $2k+3$ parameters per factor ensure independence by univariate interpolation in one factor at a time. Thus $\dim W_j=r+1+2j$. Take $w_j$ to read the negative of the $M_{2j+2}$ coefficient.

For a nonempty product face indexed by $A_i\subseteq I_i$, put $d_i=|A_i|-1$, $l=\sum_i d_i\le j$. Seek a monic polynomial $g$ of degree $2j+2$ satisfying
$$
              g(t)-s_i t-b_i=Q_i(t)\prod_{\alpha\in A_i}(t-\alpha)^2
$$
with $Q_i$ positive at all parameters of $I_i$. Then the form with values $\sum_i(s_i t_i-g(t_i))$ exposes this face and its $w_j$-value is one.

Set the constant and linear coefficients of $g$ to zero. Vanishing of coefficients of degrees two through $2d_i+1$ in the corresponding remainders gives $2l$ linear equations. First coalesce all parameters of each group at its center. The conditions then say that $g''$ is divisible by $\prod_i(t-\rho_i)^{2d_i}$. Use
$$
            g''(t)=(2j+2)(2j+1)(1+t^2)^{j-l}
                                      \prod_i(t-\rho_i)^{2d_i}.
$$
This yields a monic $g$ and each quotient is positive at its center by Taylor expansion. Freeze coefficients of degree above $2l+1$ and vary only the $2l$ coefficients of degrees two through $2l+1$. The homogeneous system at the centers has only the zero solution since the second derivative of a difference has degree at most $2l-1$ and is divisible by a polynomial of degree $2l$. For $l=0$ there are no equations.

Remainders and quotients under monic division are continuous in the coefficients. Near the centers the system stays invertible and the quotients remain positive at all corresponding parameters. Choose parameters simultaneously for the finitely many faces and levels. This completes the initialization.

Iterate Lemma 2 for the $s$ segments and project by a basis of $W_k$. If any simplex was enlarged, restrict to the specified product face. Its low-dimensional faces were faces of the larger polytope, and strict preservation survives restriction. Taking the image affine hull proves the upper bound. The cited lower bound gives equality in the stated range. $\square$

For $k>K_0$ we make no general claim of equality. For products consisting entirely of segments the same argument starting with one enlarged factor recovers the familiar upper bound $\min(D,2k+2)$. The freedom to change the realization matters. This result by itself yields no lower bound for general convex weak nets.
