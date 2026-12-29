# 2018　修剪与点度同时控制的低奇异空间及逐素数壳层

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [密度选择](354_density_selection_and_spread_over_recovery_blocks.md#main) · [短横坐标](1929_the_early_seed_exponent_at_five_quarters_for_short_abscissae.md#main) · [有限核验](../experiments/handbook_20261223/short_abscissa_gap_and_bohr_torsion.py) · [English proof](#english)

<a id="main"></a>

## 1　保持点度的单点传播

固定 $h>1,q>1,b>0$。在 $N=m^{h+o(1)}$ 个点、$J=m^{h+o(1)}$ 条长度 $m$ 的行上，设每点度数在 $[cD,CD]$ 内，$D=Jm/N$，同行横坐标互异，同行最大与最小非零横距之比至多 $B$，$\ln B=m^{o(1)}$。假定对任意点集 $W$（$w=|W|/N$）及 $0<\lambda\le1$，
$$
 \#\{i:|S_i\cap W|\ge\lambda m\}\le Jm^{o(1)} w^q\lambda^{-b}.       \tag{1}
$$
小量对 $W,\lambda$ 一致。[354](354_density_selection_and_spread_over_recovery_blocks.md#main) 允许用较大的固定 $b$。

**命题。** 可仅删关联而保留 $1-o(1)$ 比例的关联、点和行。写新度数为 $d_p$，$a_p=(x_p,1)$，$G_i=\sum_{p\in S'_i}a_p^\top a_p$。对
$$
 (\mathcal Dz)_{pi}=z_p/\sqrt{d_p}+a_pG_i^{-1/2}z_i
$$
的右奇异值 $\le\mu=m^{-2h-20}$ 的子空间 $F$ 满足
$$
 \dim F\le m^{o(1)},\qquad
 \max_p|z_p|\le m^{o(1)}N^{-1/2}\|z\|_2\quad(z\in F).
$$
最大值限于幸存点，$z_i$ 是二维行块。不需要坐标为有理数。

**证明。** 令 $L=\ln(2m)$，$K=\lceil\log_{3/2}(2B)\rceil$。反复执行下列操作，直到都不能做。

* 删除度数低于 $D/L$ 的点，删除长度低于 $m/2$ 的行。
* 按当前行的横跨度分成三等份。若某一闭外三分之一少于当前行长的 $1/(KL)$，删去这一段所有关联。

第二类操作每次将跨度缩到至多原来的 $2/3$，所以每行至多 $K$ 次，共删至多 $Jm/L$ 条关联。删点费用至多 $ND/L$。每条被删行预先已经损失至少 $m/2$ 个关联，故删行费用不超过上述两项之和。总损失为 $O(Jm/L)$，原点度下界及行长给出结论。只做逐行修剪而不再处理低度点，不能直接使用下文的最小度。

任意仿射函数在绝对值达到最大值的端点所在的外三分之一上，绝对值至少是最大值的 $1/3$，这由两端线性插值可见。设 $z\in F$ 为单位向量。两侧到关联空间的映射各为等距，故点侧范数至少 $1/2$。记 $H=\max_p |z_p|/\sqrt{d_p}\ge1/(2\sqrt{Jm})$。令 $W_l$ 为该比值至少 $H6^{-l}$ 的点集。任意固定步数内 $\mu=o(H6^{-l})$。命中 $W_l$ 的行在命中处拟合值至少 $H6^{-l}-\mu$，某一外三分之一上的实际比值至少 $(H6^{-l}-\mu)/3-\mu\ge H6^{-l-1}$。

命中行有至少 $|W_l|D/(Lm)$ 条，各贡献至少 $m/(2KL)$ 个 $W_{l+1}$ 点。由 (1)，$w_{l+1}^q\ge m^{-o(1)}w_l$，于是对每个固定 $l$ 有 $w_l\ge m^{-h/q^l-o(1)}$。由 $1\ge |W_l|(D/L)H^2 36^{-l}$，先按任意所需精度固定 $l$ 再令 $m$ 增长，得 $H\le m^{o(1)}/\sqrt{Jm}$。由原点度上界得逐点结论。对每个点，$F$ 的标准正交基在此点的坐标平方和等于该坐标泛函在 $F$ 上的范数平方，至多 $m^{o(1)}/N$。对点求和，左侧至少为 $\dim F/4$。$\square$

<a id="prime"></a>

## 2　未修剪表上的分母深度

现取整横坐标，设有理向量 $u$ 在所用的每一行分别关于 $x$ 仿射。对任意素数 $\ell$，令 $b_\ell$ 为所用同行非零横距的最大 $\ell$ 进赋值，$\delta_p=\max(0,-\nu_\ell(u_p))$，$\delta(0)=0$。每行至多一个点的深度小于该行最大深度 $M$ 减 $b_\ell$。否则从两个这种点插值，两个系数的分母深度都至多 $b_\ell$，每个插值得到的深度都严格小于 $M$。

若所用行占原表至少 $1-\eta$，且原表满足 [354](354_density_selection_and_spread_over_recovery_blocks.md#main) 末项的首常数一密度界（指数 $q$），则对 $F(k)=\#\{p:\delta_p\le k\}/N$ 和整数 $k\ge0$，
$$
 (1-F(k))^q+F(k+b_\ell)^q\ge 1-\eta-O_q(1/m).
$$
事实上 $M>k+b_\ell$ 的行至少有 $m-1$ 点深度大于 $k$，其余行全部深度至多 $k+b_\ell$。分别用门槛 $1-1/m,1$ 即可。此结论逐素数成立，未将各素数的例外点取成同一点。

---

<a id="english"></a>

# A trimmed low singular space with controlled degrees, and shells at each prime

Let $N,J=m^{h+o(1)}$ with fixed $h>1$. Rows have size $m$, degrees are between fixed positive multiples of $D=Jm/N$, and abscissae on each row are distinct with ratio of largest to smallest distance at most $B$, where $\ln B=m^{o(1)}$. Assume (1) uniformly for every point set of density $w$ and every $0<\lambda\le1$, with $q>1,b>0$ fixed. In the displayed normalized operator above, $a_p=(x_p,1)$, $G_i$ is the surviving row Gram matrix and $d_p$ the surviving degree.

Set $L=\ln(2m)$ and $K=\lceil\log_{3/2}(2B)\rceil$. Repeatedly remove points of degree below $D/L$, rows shorter than $m/2$, and any closed outer third of a current row span containing less than $1/(KL)$ of that row. The last operation shrinks the span by a factor at most $2/3$ and occurs at most $K$ times per row. It costs at most $Jm/L$ flags in total, as do point deletions. Each discarded row has already lost at least half its flags, so its remaining cost can be charged to these two operations. Only $O(1/L)$ of the flags, points and rows disappear.

For a unit vector in the right singular subspace at threshold $\mu=m^{-2h-20}$, each flag residual is at most $\mu$. The two block maps are isometries, so the point norm is at least $1/2$. Put $H=\max_p|z_p|/\sqrt{d_p}\ge1/(2\sqrt{Jm})$. Let $W_l$ be the level set at $H6^{-l}$. At the outer third adjacent to a maximizer in absolute value, an affine function retains at least a third of its maximum by endpoint interpolation. Thus for any fixed number of steps a row meeting $W_l$ has at least $m/(2KL)$ entries in $W_{l+1}$, since $(H6^{-l}-\mu)/3-\mu\ge H6^{-l-1}$. There are at least $|W_l|D/(Lm)$ such rows. Apply (1) to get $w_{l+1}^q\ge m^{-o(1)}w_l$ and $w_l\ge m^{-h/q^l-o(1)}$. The inequality $1\ge |W_l|(D/L)H^2 36^{-l}$ for arbitrarily large fixed $l$ gives $H\le m^{o(1)}/\sqrt{Jm}$. The degree upper bound gives the claimed point estimate. Each point evaluation on the subspace has squared norm at most $m^{o(1)}/N$. Summing these squared norms gives at least one quarter of the dimension, proving the dimension bound.

For integer abscissae and rational values affine on each used row, define depth at a prime $\ell$ as the exponent of $\ell$ in the reduced denominator. Let $b_\ell$ be the maximum valuation of a nonzero within-row difference. If two entries had depth below the row maximum minus $b_\ell$, interpolation from them would give strictly less than that maximum at every entry. If the used fraction is at least $1-\eta$ and the entire table obeys the constant-one density bound of [354](354_density_selection_and_spread_over_recovery_blocks.md#main), rows of maximum above $k+b_\ell$ have at least $m-1$ depths above $k$. All other used rows lie in the sublevel set at $k+b_\ell$. Apply the bound with thresholds $1-1/m,1$ respectively to get the stated inequality for the depth distribution. The exceptional point may depend on the prime.
