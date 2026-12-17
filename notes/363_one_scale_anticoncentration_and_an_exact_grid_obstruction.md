# 363　只在一个尺度上反集中，以及等距横坐标的例子

2026-12-17 · [English proof](#english) · [交点预测](360_a_deterministic_inverse_theorem_for_planar_weak_nets.md#main) · [条件密度版本](361_near_linear_weak_nets_after_horizontal_perturbations.md#main)

<a id="main"></a>

## 1　有限精度的随机化

固定 $D\ge50$、$A>0$，$n$ 任意，$X\in[0,1]^n$，$R\ge2$。设对每个 $u$ 和每个长度至多 $3R^{-D}$ 的确定区间 $J$ 有
$$
   \Pr(x_u\in J\mid (x_i)_{i\ne u})\le R^{-30}
                  \quad\text{几乎处处}.                           \tag{1}
$$
则以至少 $1-R^{-A}$ 的概率，
$$
       \sup_{Y\in\mathbb R^n} f((x_u,y_u)_{u=1}^n,R)
                              =O_{A,D}(R\log^4(2R)).               \tag{2}
$$

**证明。** 用 [361 第 2 节](361_near_linear_weak_nets_after_horizontal_perturbations.md#patterns) 的有限区间表取 $\delta=R^{-D}$。每份表至多有 $s^2$ 个长度至多 $3\delta$ 的区间。固定 $q$ 个标号，逐次积分给出它们同时命中的概率至多 $(s^2 R^{-30})^q$。取 $q=\lceil K s+n/R^6\rceil$。对 $2\le s\le R^5$，表的总数至多 $R^{(2D+22)s}$，并且
$$
                e(n/q)s^2 R^{-30}\le e R^{-14}\le R^{-12}.
$$
以上对充分大的 $R$ 成立。取 $K$ 足够大，按 361 的并界及 [360 推论 2](360_a_deterministic_inverse_theorem_for_planar_weak_nets.md#main) 即得 (2)。$\square$

特别地，从任意给定的 $[0,1]$ 横坐标出发，每个独立加上均匀取自 $2^{\lceil31\log_2 R\rceil}$ 个等距值的噪声，这些值覆盖 $[0,R^{-C}]$，$C\ge0$ 固定。再将坐标除以 $1+R^{-C}$。取 $D\ge\max(50,C+40)$。间距至少为 $R^{-C-31}/4$，故 (1) 成立。每个标号只需 $\lceil31\log_2 R\rceil$ 个独立均匀比特。平移和缩放可还原，纵坐标完全自由。

## 2　为何普通的间距下界不够

取 $m\ge2$，$n=m^2$，横坐标为 $0,1/n,\ldots,(n-1)/n$。考虑以下 $2m$ 条线
$$
          y=i/m,\quad y=x-j/m^2,\qquad 0\le i,j<m .
$$
两族之间的交点横坐标恰为 $i/m+j/m^2$，无重复。因此任意 $\delta>0$ 都有
$$
                           \Xi_X(2m,\delta)=n.                     \tag{3}
$$
在 $\delta<1/(2n)$ 时，任何一个交点最多覆盖一个标号，所以要全部预测至少需要 $\binom{s}{2}\ge n$。可见 $\Theta(\sqrt n)$ 条线在这个例子中已是最优量级。取 $n$ 为 $R$ 的适当多项式，如 $m=\lceil R\rceil$，该例不满足 360 式 (2) 中常数 $A$ 的要求，尽管每个微小区间只能容纳一个标号。

这说明逐点分离和多条直线的联合预测有不同的要求。(3) 没有提供任何纵坐标，也没有构造出困难的凸集族。等距横坐标本身仍满足 [287](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md#main) 的短有理数条件（这里 $m$ 为 $R$ 的多项式）。

<a id="english"></a>

## English proof

Fix $D\ge50$ and $A>0$. For each label, suppose its conditional probability given all other abscissae of belonging to any fixed interval of length at most $3R^{-D}$ is at most $R^{-30}$ almost surely. Then (2) holds with probability at least $1-R^{-A}$, uniformly in the number of labels and simultaneously for all ordinates.

Use the finite interval families of [361](361_near_linear_weak_nets_after_horizontal_perturbations.md#patterns) at $\delta=R^{-D}$. Each union uses at most $s^2$ intervals of length at most $3\delta$. Successive conditioning bounds the probability that $q$ fixed labels all hit it by $(s^2 R^{-30})^q$. Take $q=\lceil Ks+n/R^6\rceil$. For $2\le s\le R^5$ and large $R$ there are at most $R^{(2D+22)s}$ unions and $e(n/q)s^2R^{-30}\le R^{-12}$. Choosing $K$ sufficiently large and applying the union bound and [360, Corollary 2](360_a_deterministic_inverse_theorem_for_planar_weak_nets.md#main) proves (2).

For example, to each arbitrary starting abscissa in $[0,1]$ add independent uniform noise on $2^{\lceil31\log_2 R\rceil}$ equally spaced values spanning $[0,R^{-C}]$ for fixed $C\ge0$. Divide by $1+R^{-C}$. The spacing is at least $R^{-C-31}/4$, so $D\ge\max(50,C+40)$ suffices. This uses only $\lceil31\log_2 R\rceil$ fair bits per label. Undoing the common affine change preserves the assertion.

For the deterministic obstruction take $n=m^2$ equally spaced abscissae $0,1/n,\ldots,(n-1)/n$. The $2m$ graphs $y=i/m$ and $y=x-j/m^2$ with $0\le i,j<m$ predict all of them exactly. For $\delta<1/(2n)$ each crossing covers at most one label, so at least $\binom{s}{2}\ge n$ is necessary to cover all labels. Thus $\Theta(\sqrt n)$ graphs suffice and are necessary in order. Taking $m=\lceil R\rceil$ violates the constant-coefficient hypothesis in 360, (2), despite the pointwise separation. This example only concerns joint prediction of abscissae. It specifies no ordinates or lower bound for convex queries. The short rational result of [287](287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md#main) still applies here. $\square$
