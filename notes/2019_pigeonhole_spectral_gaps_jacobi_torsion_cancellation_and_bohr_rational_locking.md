# 2019　从全表密度到两点闭包及短横坐标的环面分离

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [密度选择](354_density_selection_and_spread_over_recovery_blocks.md#main) · [低奇异空间](2018_unscaled_one_point_spectral_gap_and_all_prime_ultrametric_shells.md#main) · [有限核验](../experiments/handbook_20261223/short_abscissa_gap_and_bohr_torsion.py) · [English proof](#english)

<a id="main"></a>

## 1　从 $C N/m$ 个任意点出发

设 $N=m^{O(1)}$ 个点、$J$ 条长度 $m$ 的行满足 [354](354_density_selection_and_spread_over_recovery_blocks.md#main) 的全门槛密度不等式
$$
 \#\{i:|S_i\cap W|\ge\lambda m\}/J\le w^p\lambda^{-b},
 \qquad w=|W|/N,\quad 0<\lambda\le1,\quad p>1,\ b>0 .             \tag{1}
$$
$p,b$ 固定，首常数一。在每轮将所有已有至少两点的行整体加入。存在只依赖 $p,b$ 的 $C$，从任何至少 $CN/m$ 个点出发，$O_{p,b}(\log\log(4N))$ 轮内就覆盖全表。

**证明。** 记前后密度为 $w,w'$，$a=(1-1/m)^{-b}=1+O_b(1/m)$。未触发行至多有 $a(1-w)^pJ$ 条，已触发行都包含在新点集内。故
$$
 1-w'\le 1-(w')^p \le a(1-w)^p,\qquad
 (w')^p\ge 1-a(1-w)^p .                                      \tag{2}
$$
当 $w\ge C/m$ 时，右侧第二个下界至少 $w/2$。先迭代 $w'\ge(w/2)^{1/p}$，在 $O_p(\log\log(4N))$ 轮内到达某个固定正密度。此后 $a^{1/(p-1)}(1-w)$ 小于某个固定的 $1-\theta$，且每轮至多变为其 $p$ 次方，直到缺口小于 $1/N$。$\square$

(1) 必须用于实际参加传播的行。只知它对一个更大的表成立而删去固定比例行时，(2) 会多出加性误差。

<a id="torus"></a>

## 2　小残差向量的局部加性秩

设同行横坐标互异，均为位长 $\le B=m^{o(1)}$ 的有理数。令 $M$ 由每行全部三点共线的本原整系数方程组成，$\mathcal K=\ker M$。固定 $\alpha>0$，设
$$
 \|Mv\|_\infty\le e^{-m^{\alpha-o(1)}},\qquad
 \operatorname{dist}_\infty(v,\mathcal K)\ge e^{-D},\quad D=m^{o(1)} .
$$
将残差上界记为 $\epsilon$。存在 $L=m^{o(1)}$，使对任意实数 $a,b_0$ 及 $1\le t\le e^{-L}/\epsilon$，
$$
 \#\{p:\|t v_p-a x_p-b_0\|_{\mathbb R/\mathbb Z}\le e^{-L}\}< CN/m. \tag{3}
$$
允许 $\epsilon=0$ 时上限为无穷，当然此时距离假设排除解。

**证明。** 反设 (3) 失败，在命中点选最近整数。按第 1 节逐轮为每个新点选一次两点插值，以已赋有理值作输入。插值系数的绝对值及分母都至多 $e^{cB}$。第 $j$ 轮末每个单独分母的对数至多 $c'B2^j$，由每步乘入两个输入分母及一个系数公分母可知。整数部分任意大不影响此界。对真实值 $t v-a x-b_0$，每步额外插值误差至多 $t\epsilon$，因为被解项的本原整数系数非零。故总误差至多 $\exp(c'' B(j+1)-L)$。

记轮数上界为 $s$，选 $L=C_1(B2^s+D+1)$，$C_1$ 充分大。把所得有理向量 $u$ 代回任一三点方程，非零时绝对值至少 $\exp(-3c'B2^s)$，而用真实值比较及本原系数大小 $e^{O(B)}$ 得严格更小。于是 $u\in\mathcal K$，故 $(u+a x+b_0)/t\in\mathcal K$，与距离下界矛盾。这里每次只需三个分母，无须控制全表最小公倍数，也不要求所选整数满足任何额外坐标钉死。$\square$

因此任取固定 $\eta>0$，任何大小至少 $CN/m$ 的点片均不能以误差 $\epsilon e^{m^{o(1)}}$ 逼近为
$$
 a_0 x_p+b_1+\sum_{j=1}^{d} n_{pj}\theta_j,\qquad
 d\le m^{\alpha-\eta},\quad n_{pj}\in\mathbb Z,\quad |n_{pj}|\le e^{m^{o(1)}}.
$$
事实上设系数界为 $H\ge1$。对 $d$ 个生成元用抽屉原理同时逼近，取 $Q=\lceil 4(d+1)H e^L\rceil$，存在 $1\le t\le Q^d$ 使所有 $\|t\theta_j\|\le1/Q$。由于 $\ln t\le m^{\alpha-\eta+o(1)}$，逼近总误差乘 $t$ 后仍小于 $e^{-L}/2$，与 (3) 矛盾。

<a id="smith"></a>

## 3　整核与钉死的准确用途

设 $R$ 为满行秩 $(N-r)\times N$ 整矩阵，$K$ 为饱和整核基，$I$ 为 $r$ 个坐标且 $K_I$ 可逆。则
$$
 |\det[R;E_I]|=G(R)|\det K_I|,\qquad
 RB=0,\ E_IB=I_r\ \Longrightarrow\ B=K K_I^{-1},
$$
其中 $G$ 是最大阶子式的最大公约数。以整数幺模行列变换将 $R$ 化为 Smith 形，末 $r$ 个变换列给出相差幺模基变换的 $K$，展开增广行列式即得。故重构分母整除 $|\det K_I|$，并不自动很小。

对 $M$ 的核取绝对行列式最大的 $K_I$。由换行公式，$KK_I^{-1}$ 各项至多一。若 $v_I=0,\ \|v\|_\infty=1$，则对 $u\in\mathcal K$ 有 $\|u\|_\infty\le r\|u-v\|_\infty$，从而距离至少 $1/(r+1)$。若另已知在某个有理线性子空间 $R_0 v=0,\ v_I=0$ 内存在实单位无穷范数向量使 $\|Mv\|_\infty<\epsilon$，则用有理基逼近并重新归一化可保留严格界，再清分母得本原整数 $z$ 满足 $1\le\|Mz\|_\infty<\epsilon\|z\|_\infty$。这些推论以小残差向量存在为前提。[2018](2018_unscaled_one_point_spectral_gap_and_all_prime_ultrametric_shells.md#main) 的数值维数上界本身不给出该向量、额外精确约束或最小正奇异值下界。

---

<a id="english"></a>

# Two-point closure from full-table density and torus separation for short abscissae

Assume (1) on all rows actually used, with fixed $p>1,b>0$, leading constant one, row length $m$ and $N=m^{O(1)}$. At each step add every row with two known points. Rows failing this test have fraction at most $a(1-w)^p$ for $a=(1-1/m)^{-b}$ and current density $w$. All activated rows lie in the next set, so $(w')^p\ge1-a(1-w)^p$. For $w\ge C/m$ with $C$ large this gives $w'\ge(w/2)^{1/p}$. Iterating reaches fixed positive density in $O_{p,b}(\log\log(4N))$ steps. Now $a^{1/(p-1)}(1-w)$ is bounded below one and each step at most raises it to power $p$. The same order of steps leaves less than one missing point. Deleting a fixed fraction of rows from a larger table generally introduces an additive error here.

Suppose distinct abscissae within each row are rational of bit length $\le B=m^{o(1)}$. Take the primitive integral collinearity equations of all triples in the rows as $M$. Write $\mathcal K=\ker M$. Assume $\|Mv\|_\infty\le\epsilon=\exp(-m^{\alpha-o(1)})$, $\alpha>0$, and distance at least $e^{-D}$ to $\mathcal K$ in sup norm, $D=m^{o(1)}$. Then (3) holds for some $L=m^{o(1)}$, every affine shift and $1\le t\le e^{-L}/\epsilon$.

Indeed, start with nearest integers at the alleged $CN/m$ hits and use the closure construction. Choose one pair for each new point and interpolate rationally. The weights have size and denominator at most $e^{O(B)}$. Individual denominators at step $j$ have logarithm at most $cB2^j$, by multiplying two input denominators and a common denominator of the weights. The sizes of the initial integers are irrelevant. For the target $t v-a x-b_0$, solving a primitive equation costs at most $t\epsilon$ in additional error since the solved coefficient is a nonzero integer. Total error is at most $\exp(O(B(j+1))-L)$. If $s$ bounds the step count, set $L=C_1(B2^s+D+1)$ for a sufficiently large constant. A nonzero residual of the final rational vector $u$ has magnitude at least $\exp(-3cB2^s)$ by using only the three denominators in that equation. Comparing with the target using coefficients of size $e^{O(B)}$ gives strictly less. Thus $(u+a x+b_0)/t$ belongs to the kernel, contradicting the distance assumption.

No patch of size at least $CN/m$ can therefore be approximated to $\epsilon e^{m^{o(1)}}$ by an affine function plus combinations of $d\le m^{\alpha-\eta}$ real generators with integer coefficients bounded by $H=e^{m^{o(1)}}$ for fixed $\eta>0$. Take $Q=\lceil4(d+1)He^L\rceil$. Pigeonholing multiples of the generators modulo one gives $1\le t\le Q^d$ taking them all within $1/Q$ of integers. Since $\ln t\le m^{\alpha-\eta+o(1)}$, this contradicts (3).

For a full row rank integral $(N-r)\times N$ matrix $R$, a saturated integral kernel basis $K$ and invertible coordinate minor $K_I$, Smith reduction gives $|\det[R;E_I]|=G(R)|\det K_I|$, with $G$ the gcd of maximal minors. The last $r$ transformation columns form a kernel basis up to a unimodular change. Reconstruction is uniquely $KK_I^{-1}$, so denominators divide $|\det K_I|$. For the kernel of $M$ take a maximum-volume minor. Each entry of the reconstruction is at most one in modulus by row replacement. A vector of sup norm one vanishing on $I$ has distance at least $1/(r+1)$ from the kernel. If such a vector with strict residual bound $<\epsilon$ exists under further rational homogeneous constraints, approximate it in a rational basis of the constrained space and renormalize. Clearing denominators gives a primitive integer $z$ with $1\le\|Mz\|_\infty<\epsilon\|z\|_\infty$. Existence under those constraints is a separate hypothesis. A small numerical dimension in [2018](2018_unscaled_one_point_spectral_gap_and_all_prime_ultrametric_shells.md#main) supplies no such existence or lower bound on positive singular values.
