# 1277　光滑接触模型的最小维数，取等时图上必为 Veronese 像

2026-12-24 UTC · 手册第 2 问 · [取整图的维数](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main) · [损失分解](1276_a_common_squared_loss_and_a_finite_fourier_proof_for_the_rounded_rows.md#main) · [English proof](#english)

<a id="main"></a>

## 1　为什么缺少 $y^2$ 后仍有二次多的坐标

令参数 $p$ 在 $\mathbb R^k$ 的开集内变化，位置 $x$ 可取任意集合中的值，$y$ 为实数。固定一项 $p_0$。假设存在一个不随 $p$ 变化的提升 $\Phi(x,y)\in\mathbb R^d$、一个公用函数 $g$ 和一族仿射读数 $L_p$，使
$$
  g(x,y)-L_p(\Phi(x,y))=h(x,y,p)(y-f(x,p))^m                         \tag{1}
$$
在各点 $(x,f(x,p_0),p_0)$ 的 $(y,p)$ 邻域内成立。$m\ge2$ 为偶数，$h,f$ 关于 $(y,p)$ 有 $m$ 阶连续导数，$h(x,f(x,p_0),p_0)>0$。不要求 $x$ 可微。写
$$
                     v(x)=\nabla_p f(x,p_0).
$$
假设这些向量的方向包含 $\mathbb{RP}^{k-1}$ 的一个非空开集。实际上只需任一 $1\le j\le m$ 阶齐次多项式在所有这些向量上消失都蕴含它恒为零。

**定理 1。** 在这些假设下，
$$
                    d\ \ge\ \binom{k+m}{m}-2 .                    \tag{2}
$$
若取等，则在图 $y=f(x,p_0)$ 上，齐次提升 $(1,\Phi)$ 落在维数 $\binom{k+m-1}m$ 的线性子空间中。此空间上有一个可逆线性坐标变换，将各图点的齐次提升送到
$$
             h(x,f(x,p_0),p_0)
                     \big(v(x)^\alpha\big)_{|\alpha|=m} .          \tag{3}
$$
因而在射影意义下，图上的像恰由这些参数方向的 $m$ 次 Veronese 映射给出。只对该张图断言，不要求整个提升已经分类。

<a id="proof"></a>

## 2　逐阶求导得到独立函数

记 $W$ 为 $1,\Phi_1,\ldots,\Phi_d$ 张成的函数空间。右端对 $p$ 求任意非零阶数不超过 $m$ 的偏导并在 $p_0$ 取值，结果仍在 $W$。这里可不用读数本身的任何光滑性。对有限个取样位置同时做差分，公用的 $g$ 抵消，差分落在 $W$ 的有限维取值空间中，极限仍在其中。也可固定一份使 $W$ 取值单射的有限表，再每次加入一个新位置。

为免邻域随 $x$ 变化引起歧义，将函数统一限制在每个 $x$ 的图点周围一个小开区间的并上，每个位置都有自己的参数邻域。任意有限次联合比较只取这些邻域的有限交。差分后在每个 $x$ 的小开区间内，对 $j=|\alpha|\ge1$ 有展开
$$
 \partial_p^\alpha\!\left[h(x,y,p)(y-f(x,p))^m\right]_{p=p_0}
   =(-1)^j\frac{m!}{(m-j)!}\,h_0(x)v(x)^\alpha
                   (y-f_0(x))^{m-j}+O_x(|y-f_0(x)|^{m-j+1}).
$$
最低次项恰来自 $j$ 次求导各打在不同的线性因子上，其余项都多保留至少一个因子。$h_0(x)=h(x,f_0(x),p_0)$，$f_0(x)=f(x,p_0)$。

这些导数全部线性无关。若有非零关系，取其中最大阶数 $j$，除以 $(y-f_0(x))^{m-j}$，再令 $y\to f_0(x)$，只剩 $h_0(x)$ 乘以一个非零的 $j$ 次齐次多项式在 $v(x)$ 的值，矛盾。因此
$$
           d+1\ \ge\ \dim W\ \ge\
                    \sum_{j=1}^m\binom{k+j-1}{j}
                    =\binom{k+m}m-1 .
$$
这就是 (2)。

取等时，这些导数是一组基，$1,\Phi_i$ 也是一组基。到导数坐标的变换可逆。限制到图上后，全部低于 $m$ 阶的导数消失，最高阶在统一除以 $m!$ 后恰为 (3)。这些分量在图上仍然独立，故线性子空间维数恰如所述。因常数一在 $W$ 中，还存在一个 $m$ 次齐次多项式 $Q$ 满足 $h_0(x)Q(v(x))=1$。$\square$

<a id="affine"></a>

## 3　取整构造在此模型中已达最低维数

令 $x$ 在 $\mathbb R^s$ 的非空开集内，$p=(a,b)$，$f(x,p)=a\cdot x+b$。则 $k=s+1$ 且 $v=(x,1)$。当 $m=2$，(2) 正好给出
$$
                          d\ge\binom{s+3}2-2=D_s .
$$
[1274 式 (2)](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#grid) 以 $g=y^2,h=1$ 在全部实输入上达到等号。对任意偶数 $m$，取 $g=y^m$，保留单项式 $x^\beta y^\ell$ 中所有 $|\beta|+\ell\le m$ 的项，去掉常数和 $y^m$，从二项展开同样达到 (2)。

这个下界要求开参数族、统一提升和给定接触形式。只有有限张表上的取整条件，或使用别的计数方法时，不能据此推出维数下界。尤其没有证明三维不能有二次弱网下界。

<a id="english"></a>

## English proof

Let $p$ range over an open subset of $\mathbb R^k$ and fix $p_0$. Suppose a common function $g$, lift $\Phi$ into $\mathbb R^d$ and affine readings $L_p$ satisfy (1) locally in $(y,p)$ at each $(x,f(x,p_0),p_0)$. Here $m\ge2$ is even, $h,f$ are $C^m$ in these variables with $h_0(x)=h(x,f(x,p_0),p_0)>0$. No regularity in $x$ is needed. Assume the directions of $v(x)=\nabla_p f(x,p_0)$ contain a nonempty projective open set, or merely that no nonzero homogeneous polynomial of degree one through $m$ vanishes on all $v(x)$.

Then (2) holds. At equality the restrictions of the homogeneous lift $(1,\Phi)$ to the graph at $p_0$ lie in a linear space of dimension $\binom{k+m-1}m$. A linear isomorphism on this span gives (3), hence projectively the degree-$m$ Veronese map of the parameter directions.

Let $W$ be spanned by $1$ and the lift coordinates, restricting each $x$ to a small open interval about $f_0(x)=f(x,p_0)$. Each positive-order parameter derivative through order $m$ of the right side of (1) at $p_0$ belongs to $W$. Indeed finite differences cancel $g$ on any finite evaluation set, where a common parameter neighborhood exists. The finite-dimensional evaluation space is closed. Fix finitely many evaluations injective on $W$ and adjoin any other one to obtain membership as functions. This argument needs no differentiability of the readings.

For $j=|\alpha|$ the lowest term in the expansion in $y-f_0(x)$ is
$$
             (-1)^j\frac{m!}{(m-j)!}\,h_0(x)v(x)^\alpha
                                      (y-f_0(x))^{m-j}.
$$
It arises by differentiating distinct factors. A dependence with largest order $j$ would, after division by $(y-f_0)^{m-j}$ and passage to the graph, give a forbidden degree-$j$ polynomial. Therefore $d+1\ge\dim W\ge\sum_{j=1}^m\binom{k+j-1}j=\binom{k+m}m-1$. At equality both families are bases. In the derivative coordinates all lower orders vanish on the graph and the top order gives (3) after dividing by $m!$. Its entries remain independent on the graph. The constant function gives a homogeneous $Q$ with $h_0(x)Q(v(x))=1$.

For affine predictions $a\cdot x+b$ on an open set of $x\in\mathbb R^s$ one has $k=s+1$. At $m=2$ the minimum is exactly $D_s$ of [1274](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#main), attained with $g=y^2$ and $h=1$. At any even order take $g=y^m$ and all monomials through degree $m$ except the constant and $y^m$. This proves a sharp dimension bound in the stated smooth model only. It does not rule out other finite constructions.
