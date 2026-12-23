# 973　实数加法三元组的三份两两绝对连续性迫使边缘有密度

2026-12-23 · [两次读取](972_entropy_of_two_separated_draws_from_the_same_real_line.md#main) · [English proof](#english)

<a id="main"></a>

## 1　平移的全变差距离

**定理 1。** 设实随机变量 $X,Y,Z$ 满足 $X+Y=Z$ 几乎必然。三份边缘律均无原子，每份二元联合律都绝对连续于对应两个边缘律的乘积。则三份边缘律均绝对连续于一维 Lebesgue 测度。

不要求三份二元律的密度有界。联合律可以仅在一部分位置有正密度。去掉无原子要求时，三个常数就会违反结论。

采用概率测度距离 $d(\mu,\nu)=\sup_B|\mu(B)-\nu(B)|$，用 $\tau_h$ 表将变量加上 $h$。有两个准备事实。

* 若二元联合律绝对连续于两份边缘律的乘积，则给定第一变量后的第二变量条件律，在第一变量的任意高概率紧集上可以选成相对连续的全变差值映射。准确地说，对任意损失上限，可以选出这样一只紧集。取二元密度的截面，它们是第二边缘律的可分 $L^1$ 空间中的可测函数，应用 Lusin 定理。也可用有限个矩形示性函数逼近密度，沿子列得到截面在 $L^1$ 中几乎处处收敛，再在紧集上一致收敛。
* 限制到任意正概率事件再归一化，三份两两绝对连续性仍成立。每份新联合律仍绝对连续于旧乘积，又集中在两个新边缘密度分别为正的集合之积上。那里旧乘积与新乘积等价。

<a id="shifts"></a>

## 2　从一组小平移转到另一组

写 $\alpha_x,\beta_x$ 为给定 $X=x$ 后 $Y,Z$ 的律。取 $X$ 的正概率紧集 $D$，使这两张表均对全变差连续，且每个 $x\in D$ 都有 $\beta_x=\tau_x\alpha_x$。把原律条件于 $X\in D$。这不改变在 $D$ 上使用的 $\alpha_x,\beta_x$。

在新律中写 $\gamma_y,\delta_y$ 为给定 $Y=y$ 后 $X,Z$ 的律。取紧集 $E$ 使新律下 $\Pr(Y\in E)>0.99$，这两张表对全变差连续，且在整个 $E$ 上
$$
                   \gamma_y(D)=1,\qquad \delta_y=\tau_y\gamma_y.
$$
由一致连续性，若 $y,y'\in E$ 相距充分近，则
$$
 d(\tau_{y-y'}\gamma_y,\gamma_y)
       \le d(\delta_y,\delta_{y'})+d(\gamma_{y'},\gamma_y)<1 .
$$
因 $\gamma_y$ 支承在 $D$ 上，$y-y'\in D-D$。因此某个 $\epsilon>0$ 满足
$$
                   (E-E)\cap(-\epsilon,\epsilon)\subset D-D.       \tag{1}
$$

取 $x_0\in D$ 使 $\alpha_{x_0}(E)>0.99$，还可要求 $x_0$ 满足任意预定满测度条件。置 $\alpha=\alpha_{x_0}$。下一步需要对**整个** $D-D$ 的小平移控制同一份 $\alpha$。为此，在选择 $D$ 时就多加一个要求
$$
                   \sup_{x,x'\in D}d(\alpha_x,\alpha_{x'})<0.01.   \tag{2}
$$
在第一个紧集里取有限个小块之一再取正测度紧子集，即可从一开始实现。选 $E$ 和 $x_0$ 时均采用这份 $D$。

于是对 $h=x-x'$，$x,x'\in D$，有
$$
 d(\tau_h\alpha,\alpha)
    \le 2d(\alpha,\alpha_x)
             +d(\beta_x,\beta_{x'})+d(\alpha_{x'},\alpha_x).
$$
缩小 $\epsilon$，由 (1)、(2) 得
$$
         d(\tau_h\alpha,\alpha)<0.05
             \quad\big(h\in(E-E)\cap(-\epsilon,\epsilon)\big).      \tag{3}
$$
这里不需要 $x_0$ 是每个差值表示的一端。只用同一个可选择的正概率块。

<a id="interval"></a>

## 3　小差集包含区间

若 $h,k$ 均属于 (3) 的范围，则 $d(\tau_{h+k}\alpha,\alpha)<0.1$。由 $\alpha(E)>0.99$，必有 $h+k\in E-E$。因此在 $(-\epsilon,\epsilon)$ 内，该闭差集对不出界的加法封闭。$E$ 有正无原子质量，故有趋于零的非零正差。取它们的整数倍直到走出区间，用对称性及闭性得到
$$
                           (-\epsilon,\epsilon)\subset E-E .
$$
把 $\tau_h\alpha$ 对这只区间的均匀分布平均。结果绝对连续于 Lebesgue 测度，且与 $\alpha$ 的距离至多 $0.05$。特别地，$\alpha$ 不能集中在任一 Lebesgue 零测集上。

若原 $Y$ 律有非零奇异部分，在第一步以前就条件于 $Y$ 落到一只正概率 Lebesgue 零测集上。两个准备事实及无原子性仍成立。选 $x_0$ 时可要求 $\alpha_{x_0}$ 集中在这只零测集上，矛盾。因此 $Y$ 律绝对连续。交换 $X,Y$，再用 $Z+(-Y)=X$ 可得其他两项。$\square$

<a id="english"></a>

## English proof

If $X+Y=Z$ with diffuse real marginals and every two-variable law absolutely continuous with respect to its marginal product, all three marginals are Lebesgue absolutely continuous. The hypotheses survive conditioning on any positive probability event. Indeed the new pair law is dominated in measure class by the old product, and is concentrated where both new marginal densities relative to the old ones are positive.

Use total variation distance normalized to be at most one. Write $\alpha_x,\beta_x$ for the conditional laws of $Y,Z$ given $X=x$. By taking density sections in a separable $L^1$ space and using Lusin's theorem, choose a compact set $D$ of positive $X$ mass on which both laws are continuous in total variation, $\beta_x=\tau_x\alpha_x$, and the diameter of the $\alpha$ family is below $0.01$. The last condition follows by taking a smaller compact subset before the next step. Condition on $X\in D$.

Choose a compact $E$ of new $Y$ mass above $0.99$ where the conditional laws $\gamma_y,\delta_y$ of $X,Z$ are continuous in total variation, $\gamma_y(D)=1$ and $\delta_y=\tau_y\gamma_y$. For close $y,y'\in E$, the variation distance from $\tau_{y-y'}\gamma_y$ to $\gamma_y$ is below one. Thus small differences from $E$ belong to $D-D$. Choose $x_0$ with $\alpha=\alpha_{x_0}$ giving $E$ mass above $0.99$. By the small diameter on $D$ and uniform continuity, (3) follows for all these small differences. Two such translations have combined distance below $0.1$, so their sum still lies in $E-E$ by overlap. The closed difference set is locally closed under addition and has arbitrarily small positive elements. Integer multiples show that it contains a neighborhood of zero.

Averaging the translates over this neighborhood gives an absolutely continuous measure within $0.05$ of $\alpha$. If the original $Y$ law had a singular part, condition at the outset on a positive mass Lebesgue null set for $Y$. Then $\alpha$ could be chosen supported on that set, a contradiction. Permute and negate variables to obtain the other two conclusions.
