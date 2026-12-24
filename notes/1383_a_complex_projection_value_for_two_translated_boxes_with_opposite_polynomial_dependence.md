# 1383　两个平移复盒中相反的单变量主项迫使投影有近临界值

2026-12-24 UTC · 手册第 2 问 · [两份单项式条件](1382_extracting_a_row_by_higher_physical_derivatives_when_the_two_scales_go_in_opposite_directions.md#apply) · [English proof](#english)

<a id="main"></a>

## 1　复投影的有限例外集

设 $F(x,y)$ 是次数至多 $B$ 的非零复多项式，$F(0,0)=0$。在复数域取无平方因子的部分 $F_0$。对投影 $(x,y)\mapsto y$，把下列多项式的零点作为有限例外集 $\Sigma$：

- 若 $F_0$ 与 $x$ 无关，取 $F_0(y)$。
- 否则取关于 $x$ 的首项系数与 $\operatorname{Res}_x(F_0,\partial_x F_0)$ 的乘积。

后者在 $\mathbb C(y)$ 上不为零。垂直于投影轴的整条纤维也在例外集中。除普通分支值外，这一定义保留了次数下降的值。沿每条纤维作非退化仿射坐标变换 $x\mapsto ax+by+c$ 不改变例外集，$y$ 的仿射变换使例外集相应平移伸缩。确实，例外条件只问专门化是否降次或出现重根。

写 $\delta=1/(100(B+1)^4)$。考虑两个平移缩放后的多项式
$$
    A(x,y)=F(X_A x,\ b+Y_A y),\qquad
    D(x,y)=F(a+X_B x,\ Y_B y).
$$
$X_A,Y_A,X_B,Y_B$ 均非零，$a,b$ 任意。假设 $A$ 所有含 $x$ 的系数绝对值小于其最大系数绝对值的 $\delta$ 倍，$D$ 所有含 $y$ 的系数也小于自身相同门槛。设
$$
               L=|b|+|Y_A|,\qquad R=|a|+|X_B|.
$$

**引理。** 存在 $c_B>0$，只要
$$
               L\le c_B |Y_B|,\qquad
               LR\le c_B |X_A Y_B|,                                  \tag{1}
$$
则 $\Sigma$ 含某个 $|y|\le |Y_B|$ 的值。这里允许原多项式有重因子，两个盒子也不必同心。

<a id="distortion"></a>

## 2　有界原像数的无零函数

先给出所用复分析估计。若全纯 $z$ 定义在 $|y|<T$，$z(0)=0$，避开一点 $x_*\ne0$，且除有限个值外每个值最多有 $B$ 个原像，则
$$
      |z(y)|\le C_B |x_*|\, |y|/T\qquad (|y|\le T/2).                 \tag{2}
$$
证明采用 [Bloch 圆盘定理](https://www.numdam.org/item/AFST_1925_3_17__1_0/)的初等论证，在此给出常数存在性的全部细节。缩放到 $T=1$，取 $f=\log(1-z/x_*)$，$f(0)=0$。若 $f$ 非常数，取 $|\xi|<3/4$ 使
$$
              M=(3/4-|\xi|)|f'(\xi)|
$$
为闭圆盘上的最大值。令 $r=(3/4-|\xi|)/2$。在 $|\zeta-\xi|\le r$ 上 $|f'(\zeta)|\le2|f'(\xi)|$。由柯西估计，在半径 $r/16$ 内 $|f'(\zeta)-f'(\xi)|\le(2/15)|f'(\xi)|$。沿径向积分，再用 Rouché 定理与线性项比较，$f$ 的像包含以 $f(\xi)$ 为心半径 $r|f'(\xi)|/32=M/64$ 的圆盘。

若该半径大于 $2\pi(B+1)$，可在其中放入 $B+1$ 个相差 $2\pi i$ 整倍数的不同点，还可稍作移动避开 $z$ 的有限例外值。其原像在 $z$ 下同值，矛盾。于是 $M=O_B(1)$，在半径 $1/2$ 内 $|f'|\le4M$。由 $f(0)=0$ 及 $z=x_*(1-e^f)$ 得 (2)。常值情形直接成立。

<a id="boxes"></a>

## 3　证明双盒引理

若 $|y|\le |Y_B|$ 内无例外，则过原点的根有单值全纯延拓 $x=z(y)$ 到开圆盘。事实上首项不消失且每点的根均简单，由隐函数定理有局部全纯枚举，固定的根数保证得到覆盖。圆盘单连通，故取过原点的分支即可。这是[判别式之外的根覆盖](https://math.uchicago.edu/~alephnil/notes/GeomTopAlgEquations.pdf#page=3)。除使 $F(x,\cdot)$ 恒零的有限个 $x$ 外，$z$ 的每个值至多有 $B$ 个原像。

在第一盒中，按一元柯西估计，取 $|\eta|\le1$ 使 $|A(0,\eta)|$ 至少为最大系数绝对值。所有含 $x$ 的项在单位双圆盘上绝对值之和小于其百分之一。因此在 $y_*=b+Y_A\eta$ 上没有 $|x|\le|X_A|$ 的根。第二盒同理取 $|\xi|\le1$ 使 $D(\xi,0)$ 的绝对值至少为最大系数绝对值，于是 $x_*=a+X_B\xi$ 在整个 $|y|\le |Y_B|$ 里都不是根，且 $x_*\ne0$。

取 $c_B<\min(1/2,1/(2C_B))$。第一盒要求 $|z(y_*)|>|X_A|$，第二盒及 (2) 给出
$$
        |z(y_*)|\le C_B R L/|Y_B|< |X_A|.
$$
矛盾。$\square$

该结论只承诺一个复数投影值。后面将取其实部，并对实部建立有界次数的代数约束。没有将复临界值当成实切点。

<a id="english"></a>

## English proof

Let $F$ be a nonzero complex polynomial of degree at most $B$ with $F(0,0)=0$. For projection onto $y$ use its squarefree part $F_0$. Let $\Sigma$ be the zeros of its leading coefficient in $x$ times $\operatorname{Res}_x(F_0,\partial_xF_0)$ if the $x$ degree is positive, and the zeros of $F_0(y)$ otherwise. This is a finite set, including degree drops and whole fibers. It is unchanged under $x\mapsto ax+by+c$ with $a\ne0$, and transforms naturally under affine changes of $y$.

Suppose in $A(x,y)=F(X_A x,b+Y_A y)$ every coefficient involving $x$ has magnitude below $\delta=1/(100(B+1)^4)$ times the largest absolute coefficient. Suppose in $D(x,y)=F(a+X_Bx,Y_By)$ the same holds for coefficients involving $y$. All four scales are nonzero. Put $L=|b|+|Y_A|$, $R=|a|+|X_B|$. We prove that (1) for a sufficiently small $c_B>0$ forces an element of $\Sigma$ of magnitude at most $|Y_B|$.

First, if $z$ is holomorphic in $|y|<T$, vanishes at zero, omits $x_*\ne0$ and takes each value at most $B$ times outside a finite exceptional set of values, then (2) holds. Here is a short Bloch argument. Rescale to $T=1$ and take $f=\log(1-z/x_*)$ with $f(0)=0$. The constant case is immediate. Maximize $(3/4-|\xi|)|f'(\xi)|$ on the closed disk of radius $3/4$, obtaining $M$ at $\xi$. In the disk of radius $r=(3/4-|\xi|)/2$ about $\xi$, the derivative is bounded by $2|f'(\xi)|$. Cauchy estimates bound its difference from $f'(\xi)$ by $2|f'(\xi)|/15$ on the concentric disk of radius $r/16$. Integrating and applying Rouché's theorem to the linear term shows that the image contains a disk of radius $r|f'(\xi)|/32=M/64$. If this exceeds $2\pi(B+1)$, that disk contains $B+1$ distinct points differing by integer multiples of $2\pi i$ and giving a common nonexceptional value of $z$ under the exponential formula. This contradicts the valence assumption. Thus $M=O_B(1)$, giving $|f'|\le4M$ on the half disk. Integrate and use $z=x_*(1-e^f)$ to get (2).

If the closed disk of radius $|Y_B|$ contains no exceptional projection value, the root through the origin extends to a single holomorphic function $x=z(y)$ on the open disk. The roots of the squarefree polynomial are locally simple with constant count, hence form a covering of the simply connected disk. For all but finitely many $x$ the polynomial $F(x,\cdot)$ is nonzero, so the preceding valence bound applies.

Cauchy estimates give some $|\eta|\le1$ with $|A(0,\eta)|$ at least the largest absolute coefficient of $A$. The sum of the absolute contributions involving $x$ is less than one hundredth of this on the unit bidisk. Thus for $y_*=b+Y_A\eta$ there is no root with $|x|\le |X_A|$. Similarly for some $|\xi|\le1$ the value $x_*=a+X_B\xi$ is omitted on the whole disk of radius $|Y_B|$. It is nonzero since the origin is a root. Choosing $c_B<\min(1/2,1/(2C_B))$ in (1), we obtain $|X_A|<|z(y_*)|\le C_B R L/|Y_B|<|X_A|$, a contradiction. Only a complex projection value is asserted. $\square$
