# 1734　用两条相交窄带控制共同移位的熵

2026-12-26 UTC · 手册第 2 问 · [空间集中](1729_localization_of_denominator_classes_in_ordered_incidence_tables.md#main) · [熵下界](1733_opposite_two_step_walks_and_the_uncertainty_of_a_shift.md#main) · [维数推论](1735_projective_integer_images_reach_the_dimension_exponent_23_over_113.md#main) · [有限核对](../experiments/handbook_20261223/opposite_walks_and_intersecting_strips.py) · [English proof](#english)

<a id="main"></a>

## 1　假设与结论

$m$ 趋于无穷，$\lessapprox$ 略去一致的 $m^{o(1)}$ 因子。取 $1/m\le r\le1$，$1\le b,t\le m^{O(1)}$。在固定有界框中取 $m^{3+o(1)}$ 个起点和一个带整数标号的中心表。中心允许重合。要求

- $r\le u\le1$ 时，任意半径 $u$ 的球有 $\lessapprox m^3u^2$ 个起点，任意半宽 $u$ 的条带有 $\lessapprox m^3u$ 个起点。
- 中心总数 $\lessapprox t^2$，同一标号至多有 $\lessapprox t^2/b$ 个中心。上述球和条带分别有 $\lessapprox t^2u^2,\lessapprox t^2u$ 个中心，计重数。

均匀取起点 $p$，再按任意联合律取两个整数 $A,A'$ 和两个整数标号 $y,x$。设 $y-x$ 由 $(p,A,A')$ 确定。对每个 $(p,A)$ 指定过 $p$ 的直线 $\ell(p,A)$。要求每个可能取值中，$y$ 的某个中心离 $\ell(p,A)$ 至多 $m^{o(1)}r$，离 $p$ 至少 $m^{-o(1)}$。对 $x$ 和 $\ell(p,A')$ 同样要求。允许直线相同。

**定理。** 用二进熵，有
$$
     H(y\mid p,A,A')+2H(x,y\mid p)
       \le 12\log t-\log b+2\log r+o(\log m).                      \tag{1}
$$
标号可以由一个共同的整数集按起点平移，此时把平移吸收到 $x,y$ 的定义即可。

## 2　对每个夹角计算两个条带

置 $\theta=\max(r,|\sin\angle(\ell(p,A),\ell(p,A'))|)$，并记 $U=H(x,y\mid p)$。按二进档 $\theta\asymp v$ 分类。只需 $O(\log(2m))$ 档，最细档可取 $v=r$。给定 $p$ 和档，先选 $y$ 的中心。另一个中心离此中心与 $p$ 的连线至多 $m^{o(1)}v$，由第一中心离 $p$ 的下界可知。因此标号对数至多 $\lessapprox t^4v$，得到
$$
                       U\le 4\log t+\mathbb E\log\theta+o(\log m).  \tag{2}
$$

给定 $(p,A,A')$，以 $n(p,A,A')$ 记允许的 $y$ 值数。每个 $y$ 唯一决定一个 $x$。对可能出现的 $(p,x,y)$ 定义
$$
  Z(p,x,y)=\max_{A,A'\ {\rm compatible}}\theta n(p,A,A') .
$$
断言
$$
                   \sum_{p,x,y}Z(p,x,y)\lessapprox
                              m^3 r^2t^8/b.                         \tag{3}
$$

每个 $(p,x,y)$ 固定一对实现最大值的 $A,A'$，再固定见证中心 $z_y,z_x$。对同一 $(p,A,A')$ 的每个可能替代标号 $y_1$ 和配对的 $x_1$，固定另一对见证中心 $w_y,w_x$。对 $i=x,y$，将 $\max(r,|z_i-w_i|)$ 放入二进档 $\rho_i$，档数均为 $O(\log(2m))$。还记 $\theta\asymp v$。

固定四个中心及三个档，能用的起点数满足
$$
                         \lessapprox\ m^3\,\frac{r^2}{\rho_x\rho_y v}.        \tag{4}
$$
为详证，取统一带误差 $D r$，$D=m^{o(1)},D\ge1$。若 $\rho_i$ 大于充分大常数乘 $Dr$，则连线 $z_iw_i$ 与对应指定直线的方向正弦差为 $O(Dr/\rho_i)$，起点在连线半宽 $O(Dr/\rho_i)$ 的条带内。较小 $\rho_i$ 用同阶宽度覆盖整个框。若 $v\le C Dr/\min(\rho_x,\rho_y)$，仅用较窄条带的起点上界就得 (4)，损失 $O(D^2)$。否则两条中心连线方向正弦差至少 $c v$。交叠平行四边形面积为 $O(D^2 r^2/(\rho_x\rho_y v))$。半宽可取至少 $r$，故用半径 $r$ 球覆盖时，只需将两条带各增宽 $O(r)$ 再除以 $r^2$ 的量级。球计数给 (4)。这也包含重合中心和几乎平行的行。

最后 $z_x,z_y$ 至多有 $\lessapprox t^4$ 种选择。先选 $\rho_i$ 较小一侧的替代中心，至多有 $\lessapprox t^2\min(\rho_x,\rho_y)^2$ 种。因 $y_1-x_1=y-x$，另一替代标号已定，其中心至多有 $\lessapprox t^2/b$ 种。每个四中心及起点至多贡献一次，因标号由所选中心确定，而每个 $(p,x,y)$ 已固定最大化的行对。乘 (4) 和权重 $\theta\asymp v$，用 $\min(\rho_x,\rho_y)^2\le\rho_x\rho_y$ 并求和得 (3)。

## 3　消去小夹角的损失

用有限分布的基本不等式 $H(W)+\mathbb E\log Z(W)\le\log\sum Z$，取 $W=(p,x,y)$。由 (3) 及 $H(p)=3\log m+o(\log m)$，
$$
       U+H(y\mid p,A,A')+\mathbb E\log\theta
                  \le 8\log t-\log b+2\log r+o(\log m).
$$
因为给定行对时熵至多 $\log n(p,A,A')$，实际 $\theta n$ 又不超过最大值。再用 (2) 即得 (1)。$\square$

<a id="english"></a>

# Two intersecting strips control the entropy of a common shift

Let $m\to\infty$, writing $\lessapprox$ for uniform $m^{o(1)}$ losses. Take $1/m\le r\le1$ and $1\le b,t\le m^{O(1)}$. In a fixed bounded box consider $m^{3+o(1)}$ anchors and a list of centers carrying integer labels, with coincidences allowed. Assume

- For $r\le u\le1$, every ball of radius $u$ has $\lessapprox m^3u^2$ anchors, and every strip of half-width $u$ has $\lessapprox m^3u$ anchors.
- There are $\lessapprox t^2$ centers in total and $\lessapprox t^2/b$ per label. The same balls and strips have at most $\lessapprox t^2u^2,\lessapprox t^2u$ centers respectively, with multiplicity.

Take a uniform anchor $p$ then any joint law on integers $A,A'$ and labels $y,x$ such that $y-x$ is determined by $(p,A,A')$. Prescribe a line $\ell(p,A)$ through the anchor for each $(p,A)$. For every possible outcome there is a center of label $y$ within $m^{o(1)}r$ of $\ell(p,A)$ at distance at least $m^{-o(1)}$ from $p$. Require the same for $x$ and $\ell(p,A')$. The two lines may coincide.

**Theorem.** With binary entropies,
$$
     H(y\mid p,A,A')+2H(x,y\mid p)
       \le 12\log t-\log b+2\log r+o(\log m).                      \tag{1}
$$
An anchor-dependent common translation of the two labels is harmless by undoing it in the conditional entropies.

**Proof.** Write $\theta=\max(r,|\sin\angle(\ell(p,A),\ell(p,A'))|)$ and $U=H(x,y\mid p)$. Sort $\theta\asymp v$ in $O(\log(2m))$ dyadic bins starting at $v=r$. Given $p$ and the bin, first choose the center of $y$. The other center is within $m^{o(1)}v$ of the line through that center and $p$, by the lower bound on the first center's distance from $p$. There are at most $\lessapprox t^4v$ label pairs, giving
$$
                       U\le 4\log t+\mathbb E\log\theta+o(\log m).  \tag{2}
$$

For fixed $(p,A,A')$ let $n(p,A,A')$ count the possible $y$ values. Each determines $x$. On the support of $(p,x,y)$ put
$$
  Z(p,x,y)=\max_{A,A'\ {\rm compatible}}\theta n(p,A,A') .
$$
We claim
$$
                   \sum_{p,x,y}Z(p,x,y)\lessapprox
                              m^3 r^2 t^8/b .                      \tag{3}
$$

Fix a maximizing pair $A,A'$ for each $(p,x,y)$ and choose witnessing centers $z_y,z_x$. For each possible alternative label $y_1$ with paired $x_1$ at that same $(p,A,A')$ fix witnesses $w_y,w_x$. For $i=x,y$ sort $\max(r,|z_i-w_i|)$ into dyadic bins $\rho_i$ as above. Also keep the bin $\theta\asymp v$.

For any four centers and these bins the number of eligible anchors is
$$
                         \lessapprox\ m^3\,\frac{r^2}{\rho_x\rho_y v}.        \tag{4}
$$
Indeed use a uniform strip error $Dr$ with $D=m^{o(1)},D\ge1$. When $\rho_i$ exceeds a large constant times $Dr$ the direction of the line through $z_i,w_i$ differs from the prescribed one by $O(Dr/\rho_i)$ in sine distance. The anchor lies in the strip about the center line of that order of half-width. For smaller $\rho_i$ cover the whole box at this width. If $v\le CDr/\min(\rho_x,\rho_y)$ just use the narrower strip count to obtain (4) with a loss $O(D^2)$. Otherwise the two center lines have sine separation at least $cv$. Their strips intersect in a parallelogram of area $O(D^2 r^2/(\rho_x\rho_y v))$. We may use half-widths at least $r$, so covering by balls of radius $r$ takes at most a constant times the area after thickening both strips by $O(r)$ divided by $r^2$. The ball bound gives (4). This includes coincident centers and nearly parallel rows.

There are $\lessapprox t^4$ choices for $z_x,z_y$. Choose the alternative center on the side with smaller $\rho_i$ first, in $\lessapprox t^2\min(\rho_x,\rho_y)^2$ ways. Since $y_1-x_1=y-x$, the other alternative label is fixed and has $\lessapprox t^2/b$ centers. Each set of ordered choices and anchor contributes at most once, since the centers determine their labels and the maximizing pair was fixed for each $(p,x,y)$. Multiply by (4) and weight $\theta\asymp v$, use $\min(\rho_x,\rho_y)^2\le\rho_x\rho_y$, and sum over bins to prove (3).

Apply $H(W)+\mathbb E\log Z(W)\le\log\sum Z$ with $W=(p,x,y)$. By (3) and $H(p)=3\log m+o(\log m)$,
$$
       U+H(y\mid p,A,A')+\mathbb E\log\theta
                  \le 8\log t-\log b+2\log r+o(\log m).
$$
Indeed the conditional entropy is at most the mean of $\log n(p,A,A')$ and the actual $\theta n$ is bounded by the maximum. Substitute (2) to obtain (1). $\square$
