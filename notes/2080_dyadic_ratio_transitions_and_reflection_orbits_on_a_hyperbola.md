# 2080　不共用时刻表时，速度比的二进档数随行长跳变

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [共同尺度](2079_simultaneous_speed_bins_by_binary_splitting_and_fractional_covers.md#main) · [配对交换](2077_arbitrary_real_clocks_and_a_two_sample_criterion_for_rich_directions.md#main) · [方向整数坐标](1983_sublinear_integer_dimension_for_rich_directions_with_arbitrary_time_sets.md#main) · [有限核验](../experiments/handbook_20261223/boxes_binary_depth_and_hyperbolic_orbits.py) · [English proof](#english)

<a id="main"></a>

## 1　常见方向的射影坐标

设 $P$ 是任意维实空间中的 $N\ge2$ 个不同点，$q\ge2$ 为整数。称方向常见，若有一族同向的不交块，每块是直线上的至少 $q$ 个点，合计覆盖至少 $\delta N$ 点。同一直线上允许多个块。取点时刻完全任意。也允许不同方向各用一份这样的块族。固定 $b\ge2$ 个实线性形式 $A_j$，只统计在这些形式上都非零的常见方向。

给定正整数 $a$ 使 $2^{a-1}<q$。写
$$
      r=\min(b,3),\qquad \zeta=\delta(1-2^{a-1}/q),\qquad
      h=\log_2(2N).
$$
**定理 1。** 随方向 $v$ 改变，全部向量
$$
        \left(\left\lfloor\log_2\left|\frac{A_j(v)}{A_1(v)}\right|
              \right\rfloor\right)_{2\le j\le b}
$$
合计至多有
$$
            \boxed{\quad O_b\big(\zeta^{-b/r}
                           N^{b/(ra)} h^b\big) \quad}              \tag{1}
$$
种。特别地，对 $q=2^a$ 和两个坐标，只需 $O(\delta^{-1} N^{1/a}h^2)$ 种。

**证明。** 用均匀质量、$\sigma=1/N$ 和 $C=1$ 应用 [2079](2079_simultaneous_speed_bins_by_binary_splitting_and_fractional_covers.md#main)。每个常见方向至少在总质量 $\zeta$ 的标号上得到共同尺度。每条记录给出至多 $2^{b-1}$ 份比值档，因为相减取整最多差一。选 $M\ge1$ 使所有原表长大于 $M$ 的标号质量至多 $\zeta/2$，可取
$$
                    M\ll_b \zeta^{-b/r} N^{b/(ra)}h^b
$$
且 $\sum_{|\mathcal T_p|\le M}\mu_p|\mathcal T_p| \le M^{1-r/b}\sum_p\mu_p|\mathcal T_p|^{r/b}\le\zeta M/2$。这是直接令 $M^{r/b}$ 大于等于 [2079 式 (3)](2079_simultaneous_speed_bins_by_binary_splitting_and_fractional_covers.md#main) 上界的 $2/\zeta$ 倍。每个所需比值向量在余表中有至少 $\zeta/2$ 质量见证，得到 (1)。$\square$

<a id="hyperbola"></a>

## 2　双曲线例子达到两坐标的主幂

取任意正整数 $m,p$，令 $n=8pm,\ K=4m,\ A=K^2$，取 $p$ 个在有理数上线性无关的实数 $c_l$。在实平面中用
$$
      P=\left\{\sum_{l=1}^p c_l(A^{t_l},A^{-t_l}):
                                      1\le t_l\le n,\ t_l\in\mathbb Z\right\}.
$$
第一坐标就能区分各列，故 $N=n^p$。对 $0\le j<m$，写
$$
          s_j=n+1+2j,\qquad V_j=\mathbb R(1,-A^{-s_j}).
$$
将每个 $t_l$ 限在 $[2j+1,n]$，可以独立将每个 $t_l$ 变为 $s_j-t_l$。因 $s_j$ 为奇数，各轨道有 $2^p$ 点。恒等式
$$
     A^{-u}-A^{-t}=-A^{-u-t}(A^u-A^t)
$$
说明每个轨道在一条平行于 $V_j$ 的直线上。轨道不交，覆盖比例为 $(1-2j/n)^p\ge3/4$。共有 $m=N^{1/p}/(8p)$ 个互异斜率档。对任意固定的 $2^{p-1}<q\le2^p$，可用这些整块。因此 (1) 在 $b=2,\ a=\lceil\log_2 q\rceil$ 时的 $N$ 主幂精确，常数和对数因子未作最优主张。

## 3　同一批方向的交换率和生成元数

[2077](2077_arbitrary_real_clocks_and_a_two_sample_criterion_for_rich_directions.md#main) 定义的概率在此恰为
$$
                  p(V_j)=1-\left(1-\frac{n-2j}{n^2}\right)^p
                     \le p/n .                                     \tag{2}
$$
两个样本总和不变时，第一坐标和的等式借助 $c_l$ 的有理线性无关性逐项分开。底数 $A\ge3$，每项的两个指数的无序对不变。再用第一样本沿 $V_j$ 移动的等式，其系数仍为有理数，得到每个实际交换的位置上两指数之和都是 $s_j$。反之有这样的位置就可交换，且不会有相等的两指数。各位置独立，得 (2)。

若用一份共同向量表 $B$ 的带符号子集和给每个 $V_j$ 取一个非零代表，则最小表长满足
$$
                        \boxed{\quad |B|_{\min}\asymp\sqrt m .\quad} \tag{3}
$$
上界取 $d=\lceil\sqrt m\rceil$。写 $j=ud+v$，用 $(A^{2ud},0)$ 和 $(0,-A^{-n-1-2v})$ 各一项，共至多 $2d$ 项。

为证下界，记 $s=|B|$，各方向各选一个代表。每一坐标的 $m$ 个绝对值可用至多 $2s$ 个比为 $K$ 的闭区间覆盖。确实，从最小未覆盖值 $x$ 开出 $[x,Kx]$，共开出 $l\le m$ 段，起点比逐次严格超过 $K$。用 $0,\ldots,K-1$ 作数字，$K^l$ 个和互异。每个起点是某个带符号和的一份坐标，变号后系数仍为 $-1,0,1$，故
$$
                 K^l\le(2l(K-1)+1)^s\le K^{2s}.
$$
每对区间中两坐标之比的绝对值至多相差 $K^2$ 倍，而不同方向的斜率绝对值至少相差 $A^2=K^4$ 倍，故 $m\le4s^2$。$\square$

例如 $p=\lceil\log_2 m\rceil$ 时行长与方向数同阶，$\log N=\Theta((\log m)^2)$，所需列数为 $\exp(\Theta(\sqrt{\log N}))$。这个例子没有固定的交换率，也没有 $N\le q^C$ 的固定幂关系。它计算的是方向表示费用，未给出新的平面弱网下界。

---

<a id="english"></a>

# Changes in the number of dyadic speed ratios as row length increases without a common clock

## 1　Projective coordinates of popular directions

Let $P$ consist of $N\ge2$ distinct points in a real vector space of arbitrary dimension and let $q\ge2$ be an integer. A direction is popular if disjoint parallel blocks of at least $q$ collinear points each cover at least $\delta N$ points. A line may contain several blocks. The times are arbitrary and families may differ by direction. Fix $b\ge2$ real linear forms $A_j$, and count only popular directions where all the forms are nonzero.

For a positive integer $a$ with $2^{a-1}<q$, put
$$
       r=\min(b,3),\qquad \zeta=\delta(1-2^{a-1}/q),\qquad
       h=\log_2(2N).
$$
**Theorem 1.** As $v$ varies, the vectors
$$
         \left(\left\lfloor\log_2\left|\frac{A_j(v)}{A_1(v)}\right|
              \right\rfloor\right)_{2\le j\le b}
$$
take at most
$$
             \boxed{\quad O_b\big(\zeta^{-b/r}
                           N^{b/(ra)} h^b\big) \quad}                \tag{1}
$$
values. In particular for $q=2^a$ and two coordinates the bound is $O(\delta^{-1} N^{1/a}h^2)$.

**Proof.** Use uniform masses, $\sigma=1/N$ and $C=1$ in [2079](2079_simultaneous_speed_bins_by_binary_splitting_and_fractional_covers.md#english). Each popular direction has a common scale reading at labels of mass at least $\zeta$. Each entry gives at most $2^{b-1}$ ratio vectors by subtracting floors. Take $M\ge1$ so that labels with original list length above $M$ have mass at most $\zeta/2$. We can take
$$
                     M\ll_b\zeta^{-b/r} N^{b/(ra)}h^b
$$
with $\sum_{|\mathcal T_p|\le M}\mu_p|\mathcal T_p| \le M^{1-r/b}\sum_p\mu_p|\mathcal T_p|^{r/b}\le\zeta M/2$. Indeed take $M^{r/b}$ to be at least $2/\zeta$ times the upper bound in [2079, (3)](2079_simultaneous_speed_bins_by_binary_splitting_and_fractional_covers.md#english). Each required ratio vector retains witness mass at least $\zeta/2$, giving (1). $\square$

## 2　A hyperbola example matching the power for two coordinates

For positive integers $m,p$, let $n=8pm,\ K=4m,\ A=K^2$ and take real numbers $c_l$, $1\le l\le p$, linearly independent over the rationals. In the real plane use
$$
      P=\left\{\sum_{l=1}^p c_l(A^{t_l},A^{-t_l}):
                                      1\le t_l\le n,\ t_l\in\mathbb Z\right\}.
$$
The first coordinate distinguishes the tuples, so $N=n^p$. For $0\le j<m$ put
$$
             s_j=n+1+2j,\qquad V_j=\mathbb R(1,-A^{-s_j}).
$$
Restrict every $t_l$ to $[2j+1,n]$. Each may independently be replaced by $s_j-t_l$. Since $s_j$ is odd, the orbits have size $2^p$. The identity
$$
        A^{-u}-A^{-t}=-A^{-u-t}(A^u-A^t)
$$
puts each orbit on a line parallel to $V_j$. These disjoint orbits cover a fraction $(1-2j/n)^p\ge3/4$. There are $m=N^{1/p}/(8p)$ different slope bins. For fixed $2^{p-1}<q\le2^p$ the full orbits qualify. Thus the power of $N$ in (1) is sharp for $b=2$ and $a=\lceil\log_2 q\rceil$. No sharpness of constants or logarithmic factors is asserted.

## 3　Exchange probabilities and the number of generators

The probability of [2077](2077_arbitrary_real_clocks_and_a_two_sample_criterion_for_rich_directions.md#english) here equals
$$
                  p(V_j)=1-\left(1-\frac{n-2j}{n^2}\right)^p
                     \le p/n .                                     \tag{2}
$$
For a sum-preserving exchange, rational independence of the $c_l$ separates the first-coordinate equation into $p$ separate equations. With base $A\ge3$, each unordered pair of exponents is unchanged. The equation that the first sample moves along $V_j$ also has rational coefficients, and forces the two exponents at each exchanged position to sum to $s_j$. Conversely any such position permits an exchange, with distinct exponents. Independence gives (2).

The minimum length of a common list $B$ whose signed subset sums give a nonzero representative of every $V_j$ satisfies
$$
                         \boxed{\quad |B|_{\min}\asymp\sqrt m .\quad} \tag{3}
$$
For the upper bound take $d=\lceil\sqrt m\rceil$. Write $j=ud+v$ and use $(A^{2ud},0)$ and $(0,-A^{-n-1-2v})$, at most $2d$ entries in all.

For the lower bound put $s=|B|$ and choose one representative in each direction. In each coordinate the $m$ absolute values are covered by at most $2s$ intervals of ratio $K$. Indeed open $[x,Kx]$ at the smallest uncovered value $x$. The $l\le m$ starting points have successive ratios strictly greater than $K$. Their $K^l$ sums with digits $0,\ldots,K-1$ are distinct. Each starting point is a signed sum in that coordinate, with a possible sign change. Hence
$$
                     K^l\le(2l(K-1)+1)^s\le K^{2s}.
$$
For a fixed pair of intervals the ratio of coordinate magnitudes varies by at most $K^2$, while distinct slope magnitudes differ by a factor at least $A^2=K^4$. Thus $m\le4s^2$. $\square$

For $p=\lceil\log_2 m\rceil$ the row length is comparable to the number of directions, $\log N=\Theta((\log m)^2)$, and the required list length is $\exp(\Theta(\sqrt{\log N}))$. The example lacks both a positive constant exchange rate and a bound $N\le q^C$ with fixed $C$. It concerns direction representation and gives no new planar weak net lower bound.
