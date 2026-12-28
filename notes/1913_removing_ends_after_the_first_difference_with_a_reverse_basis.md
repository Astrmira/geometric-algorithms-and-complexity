# 1913　每个端点只读到自己分开的那一步，删除旧端点的代价

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [投影增量](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#gain) · [分开后的任意补全](1909_the_cost_of_two_symbol_switches_with_pair_dependent_directions.md#main) · [截断的多项式读数](1914_the_sharp_square_root_polynomial_degree_for_stopped_pair_readouts.md#main) · [有限核验](../experiments/handbook_20261223/projection_growth_and_stopped_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　有截止时刻的表

沿用 [1911](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#main) 的 $I$ 个端点和配对、层号 $\ell$、每位置每层端点上限 $b_p$。每个端点 $f$ 的实或复读数 $z_i(f)$ **只给到** $i=\ell(f)$。两端在此以前逐坐标相差至多 $\tau$，在本层相差至少 $\rho$。给出的读数模至多一，$0<\rho\le1$。同样只留用作层的坐标。固定 $D\ge1$，设
$$
                          \tau\le\rho(2I)^{-D-4}.
$$

对每个位置 $p$、每个 $1\le d\le D$，给此位置各端点非零行向量 $w_f=w_{f,d}$。只要求以下线性表示。对次数至多 $d$ 的每个单项式，它在各端点的取值是 $w_f$ 乘一个公共列，等式只需在该单项式用到的坐标**都已给出**的端点成立。公共列可依赖位置、次数和单项式，系数大小不限。例如 $z_i(f)$ 在给出处为参数 $v_f$ 的仿射函数时，可取 $w_f$ 为 $v_f$ 上次数至多 $d$ 的单项式行。接下来的证明不要求在截止后保持幅值限制。

在本位置按 $\ell(f)$ 非增的顺序贪心取 $w_f$ 行基 $B_{p,d}$。同层顺序任选。记
$$
    r_{p,d}=\operatorname{rank} B_{p,d},\quad M_{p,d}=\max_f\|w_f\|,
    \qquad \Gamma_{p,d}=\det(B_{p,d} B_{p,d}^*) .
$$
空位置忽略。

**定理。** 有绝对常数 $C$ 使
$$
 I\le C\rho^{-2}(I+1)^{1/D}
      \sum_p b_p\sum_{d=1}^D
      \left(r_{p,d}\log(2(I+1)M_{p,d}^2)-\log\Gamma_{p,d}\right).   \tag{1}
$$
若基行是整数，$\Gamma_{p,d}\ge1$。一般地，基行体积相对行长可以很小，这由式中的第二项支付。

<a id="drop"></a>

## 2　保留一份从后往前选出的行基

开始第 $i$ 层时，活跃端点是 $\ell(f)\ge i$ 的端点。只在活跃端点上以旧前缀 $i-1$ 定义 [1911](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#main) 的 $\Phi$ 和 $K$，然后加入第 $i$ 列读数产生的新单项式。该文式 (2) 到 (5) 原样成立，所有上限仍可用最初的 $I$。本层每一对都能记在某个端点及某个次数上，使其对角元相对增加至少
$$
                        c\rho^2(I+1)^{-1/D}.                       \tag{2}
$$
然后移除本层的全部端点。对剩余端点而言，新 $K$ 不小于删除前 $K$ 在这些端点的主块。事实上在 1911 式 (2) 中将 $u$ 在删除处补零，删行使分母不增。

固定 $p,d$，简写 $M=M_{p,d}$。令 $B$ 为最初所取行基中当前仍活跃的行，$K_B$ 是这些基端点对应的主块。跟踪
$$
            \log\det G,\qquad G=\lambda B B^*+K_B,\qquad
                 \lambda=\frac{1}{(I+1)M^2}.                       \tag{3}
$$
由于按截止时刻逆序选基，活跃基行总能张成全部活跃的 $w_f$。若本层记在 $f$ 上，写 $w_f=a B$。在添加本层新列前后，$f$ 的求值行都等于相应基端点求值行的同一组合 $a$。用
$$
                   K=\Phi(\mathrm{Id}+\Phi^*\Phi)^{-1}\Phi^*
$$
得到 $K_{ff}=aK_B a^*$，且 $\lambda aBB^*a^*\le1/(I+1)\le K_{ff}$。因此 (2) 使 $a G a^*$ 至少相对增长 (2) 的一半。从前到后 $G$ 半正定增加，行列式之比至少为该方向的二次型之比。每次有记账，(3) 的对数就增加至少 $c'\rho^2(I+1)^{-1/D}$。

删除端点时，先取剩余基端点的主块，再更新 $K$，第二步只会增大行列式。每删一个基端点，第一步使对数行列式最多下降 $\log 2$。这是因为 $G$ 每个对角元至多 $1+1/(I+1)$，行列式等于保留的主子式乘相应 Schur 补，而该补至多为被删对角元。删非基端点没有这笔代价。

最初的对数行列式至少为 $r_{p,d}\log\lambda+\log\Gamma_{p,d}$。最后空行列式为一。总共有 $r_{p,d}$ 次基端点删除，每层每位置每次数最多记 $b_p$ 次，累加即得 (1)。$\square$

<a id="examples"></a>

## 3　系数大小与参数间距

* 若每个读数是 $r$ 个模至多 $M_0\ge1$ 的整数参数的仿射函数，则每个 $d$ 的括号至多是
$$
              \binom{r+d}d\big(\log(2(I+1))+d\log(1+rM_0^2)\big).
$$
用单项式行，平方长度至多 $(1+rM_0^2)^d$。行基有一个非零整数子式，用 Cauchy–Binet 即得体积下界。
* 若读数是同一实或复参数 $s_f$ 的次数至多 $k$ 的多项式，$|s_f|\le1$，每个位置的不同参数相隔至少 $\delta\in(0,1]$，则可取 $w_f=(1,s_f,\ldots,s_f^{kd})$。设 $R=kd+1$。基行的前 $r_{p,d}$ 列给出 Vandermonde 子式，所以括号至多是
$$
              R\log(2(I+1)R)+R(R-1)\log(1/\delta).                \tag{4}
$$
同一个参数可以重复。若全部读数连同尾部都在单位圆盘内且全程有同一参数表示，则直接用 [1911](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#main)，只需 $R\log(I+2)$，无须参数间距。

---

<a id="english"></a>

# 1913　Reading only through the first difference and the cost of removing old ends

## 1　Readouts with stopping times

Use the $I$ ends, pairs, layers and bounds $b_p$ of [1911](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#english). At end $f$ the real or complex readouts $z_i(f)$ are supplied **only through** $i=\ell(f)$. They differ by at most $\tau$ in each earlier coordinate of a pair and by at least $\rho$ in its layer. The supplied readouts have modulus at most one, $0<\rho\le1$. Keep only coordinates used as layers. Fix $D\ge1$ and assume
$$
                          \tau\le\rho(2I)^{-D-4}.
$$

At each site $p$ and for each $1\le d\le D$ give its ends nonzero row vectors $w_f=w_{f,d}$. Require only the following representation. Every monomial of degree at most $d$ is evaluated by multiplying $w_f$ by a common column, with equality required only where **all coordinates used by the monomial are supplied**. The column can depend on the site, degree and monomial, with coefficients of unrestricted size. For example if each readout is affine in parameters $v_f$ wherever supplied, use the monomial row of $v_f$ through degree $d$. The proof does not bound the values of continuations after stopping.

At this site greedily take a row basis $B_{p,d}$ of the $w_f$ in nonincreasing order of $\ell(f)$, breaking ties arbitrarily. Put
$$
 r_{p,d}=\operatorname{rank} B_{p,d},\quad M_{p,d}=\max_f\|w_f\|,\qquad
              \Gamma_{p,d}=\det(B_{p,d} B_{p,d}^*) .
$$
Ignore empty sites.

**Theorem.** For an absolute $C$,
$$
 I\le C\rho^{-2}(I+1)^{1/D}
       \sum_p b_p\sum_{d=1}^D
       \left(r_{p,d}\log(2(I+1)M_{p,d}^2)-\log\Gamma_{p,d}\right).   \tag{1}
$$
For integer basis rows $\Gamma_{p,d}\ge1$. In general the second term accounts for the possibly small volume relative to row lengths.

## 2　Keeping a basis chosen in reverse order

At the start of layer $i$ the active ends have $\ell(f)\ge i$. Form $\Phi$ and $K$ of [1911](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#english) on the active ends using prefix $i-1$, then add the new monomials from readout $i$. Equations (2) through (5) there apply with the original $I$ in all estimates. Each pair of this layer can be charged to an end and a degree at which the diagonal entry increases by a relative amount of at least
$$
                             c\rho^2(I+1)^{-1/D}.                   \tag{2}
$$
Now remove all ends of this layer. On the remaining ends the new $K$ dominates the restriction of the old one. Indeed, extending $u$ by zero on deleted rows in the variational formula (2) of 1911, deleting the rows can only lower the denominator.

Fix $p,d$ and write $M=M_{p,d}$. Let $B$ consist of the still active rows of the initial basis, and let $K_B$ be the principal submatrix on the corresponding ends. Track
$$
             \log\det G,\qquad G=\lambda B B^*+K_B,\qquad
                  \lambda=\frac{1}{(I+1)M^2}.                      \tag{3}
$$
Since the basis was taken in reverse order of stopping times, the active basis rows always span all active $w_f$. For a charged end write $w_f=aB$. Both before and after adding the columns at this layer the evaluation row at $f$ is the same combination $a$ of the corresponding basis evaluations. By
$$
                  K=\Phi(\mathrm{Id}+\Phi^*\Phi)^{-1}\Phi^*
$$
we have $K_{ff}=aK_Ba^*$, while $\lambda aBB^*a^*\le1/(I+1)\le K_{ff}$. Thus (2) forces at least half that relative increase of $aGa^*$. The increment of $G$ is positive semidefinite, so the determinant ratio is at least the ratio of the forms in that direction. Whenever a charge occurs, the log determinant in (3) increases by at least $c'\rho^2(I+1)^{-1/D}$.

Upon deletion first take the principal block on the surviving basis ends, then update $K$, which can only increase the determinant. Each removed basis end decreases the log determinant by at most $\log 2$ in the first step. The diagonal entries of $G$ are at most $1+1/(I+1)$, and the determinant is the remaining principal minor times a Schur complement bounded by the deleted diagonal entry. Other ends cost nothing to remove.

Initially the log determinant is at least $r_{p,d}\log\lambda+\log\Gamma_{p,d}$. At the end the empty determinant equals one. There are $r_{p,d}$ basis deletions, and each site and degree receives at most $b_p$ charges per layer. Summing gives (1). $\square$

## 3　Coefficient sizes and parameter spacing

* For affine readouts of $r$ integer parameters of modulus at most $M_0\ge1$, each parenthesis for degree $d$ is at most
$$
             \binom{r+d}d\big(\log(2(I+1))+d\log(1+rM_0^2)\big).
$$
Use the monomial rows of squared length at most $(1+rM_0^2)^d$. The basis has a nonzero integer minor, so Cauchy–Binet gives the volume bound.
* For polynomial readouts of degree at most $k$ in one real or complex parameter $s_f$, $|s_f|\le1$, suppose distinct parameters at each site are separated by $\delta\in(0,1]$. Take $w_f=(1,s_f,\ldots,s_f^{kd})$ and $R=kd+1$. The first $r_{p,d}$ columns of the basis give a Vandermonde minor, so each parenthesis is at most
$$
              R\log(2(I+1)R)+R(R-1)\log(1/\delta).                 \tag{4}
$$
Parameters may repeat. If the full readouts including tails are bounded by one and use the same parametrization throughout, [1911](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md#english) gives just $R\log(I+2)$ with no parameter spacing assumption.
