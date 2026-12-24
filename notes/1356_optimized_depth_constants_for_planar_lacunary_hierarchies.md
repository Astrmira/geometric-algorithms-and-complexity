# 1356　平面逐层分档弱网的深度常数

2026-12-24 UTC · 手册第 2 问 · [递归分档](368_planar_weak_nets_for_lacunary_abscissae_and_their_hierarchies.md) · [单层代价](1355_a_short_sample_planar_net_with_the_binary_branching_constant_and_no_baseline_discretization.md#main) · [局部模型下界](1348_binary_switches_produce_dense_pencils_at_many_lacunary_abscissae.md#main) · [English proof](#english)

<a id="main"></a>

## 1　深度和常数

给任意平面标号点表。允许每一节点独立选取非恒定仿射坐标 $x$，以零、正负两侧的 $2^j\le |x|<2^{j+1}$ 为子节点，空档略去。要求所有叶上的点共线。深度为最多经过的分档次数。

令 $a=\log 2$，$c_0=0$，$c_l$ 为
$$
                   c_l(c_l-c_{l-1})=a,\qquad c_l>0.                 \tag{1}
$$
给定 $R\ge2,\ L=\log(2R)$。若上述深度至多 $d$，其中 $1\le d=o(L/\log L)$，则对所有凸集有弱 $1/R$ 网上界
$$
            R\exp\left(c_d\sqrt L+O(d\log L)\right).                \tag{2}
$$
常数绝对。特别地，若所有不同正横坐标相邻比至少二且没有负坐标，可取 $d=1$，上界为
$$
              R\exp\left(\sqrt{(\log 2)\log R}
                                +O(\log\log R)\right).              \tag{3}
$$
任意纵坐标和列内重数均可。第一个常数也适用于每一档内标号共线的情形。这里的匹配下界仅在 1348 的局部逐线排除问题中成立。[1362](1362_binary_branching_in_line_pencils_and_weak_nets_for_lacunary_planar_sets.md#english) 的第 9 节把 (3) 的上界因子具体化到 $O((\log R)^{7/2})$ 乘主指数项。

<a id="allocation"></a>

## 2　剩余深度越小，横档预算越多

令 $n$ 为输入标号数，$R_0=R$。在第 $j$ 层，$0\le j<d$，置 $l=d-j$，用
$$
 u_l=1+\frac{a\sqrt L}{c_l},\qquad
 R_{j+1}=R_j\,C_0 e^{u_l}L^5,\qquad
 k_j=\lceil n/R_j\rceil                                            \tag{4}
$$
并同样定义末层 $k_d$。因为 $c_l^2-c_{l-1}^2=2a-a^2/c_l^2$ 介于 $a,2a$，有 $c_l\asymp\sqrt l$。于是
$$
 \log(R_j/R)=(c_d-c_{d-j})\sqrt L+O(j\log L)=o(L)                    \tag{5}
$$
来自 (1) 的望远镜和。特别地 $\log(6 R_j)\le2L$ 对充分大的 $R$ 成立。

每个节点仅在标号数 $N\ge k_j$ 时处理。叶在直线上按序每隔 $k_j$ 项取一点。内部节点两非零侧各以 $K=\lceil k_j/3\rceil$ 和 $u_l$ 使用 1355，取正距离作为横坐标，补任意独立纵坐标。标号不足 $K$ 的侧不用处理。局部比值 $Y\le 3R_j$。足够大的绝对常数 $C_0$ 使得，含本节点至少 $k_j$ 项的未命中凸集，必在某个孩子中含至少 $k_{j+1}$ 项。事实上零侧若有 $K$ 项即可，否则一个非零侧有 $K$ 项。选任意这样的 $K$ 项，因未命中，某一档超过 $K/(A e^{u_l}(2L)^5)$，足够传给孩子。这里使用实际整数项数，$k_{j+1}$ 的上取整没有累积误差。

<a id="cost"></a>

## 3　每层恰好支付同一主项

每层的局部 $Y$ 之和至多 $6 R_j$，按不相交标号表计。由 1355 和 $a/(u_l-a)\le c_l/\sqrt L$，这一层代价（含本层叶）至多
$$
          C R_j(2L)^{12}
                   \exp\left(\frac{c_l}{\sqrt L}\log(3R_j)\right).
$$
取对数减 $\log R$，用 (5)，得到
$$
    (c_d-c_l)\sqrt L+c_l\sqrt L+
      O\left(d\log L+c_l c_d+
                \frac{c_l}{\sqrt L}\,d\log L\right)
                  =c_d\sqrt L+O(d\log L).
$$
末层叶代价至多 $R_d$。对 $d+1$ 层相加即得 (2)。$\square$

在仅利用 1355 逐层传门槛、每层取 $u_l=v_l\sqrt L+O(1)$ 的主项预算中，固定深度的递推为
$$
         \min_{v>0}\max\{a/v,\ v+c_{l-1}\}=c_l.
$$
两项相等时达到最小值。这是对该预算式的优化，不是对实际弱网大小的下界。由 $c_l^2-c_{l-1}^2=2a-a^2/c_l^2$ 还得 $c_d^2=2ad-O(\log(d+1))$。因此若 $d\to\infty$ 且 $d=o(L/(\log L)^2)$，(2) 给出因子 $\exp((\sqrt{2\log 2}+o(1))\sqrt{dL})$。

<a id="english"></a>

## English proof

At each node one may choose an arbitrary nonconstant affine coordinate and split by sign and dyadic absolute-value bin, with zero separate. Suppose all leaves are collinear and the depth is at most $d=o(L/\log L)$, $L=\log(2R)$, $d\ge1$. Put $a=\log 2$, $c_0=0$ and let $c_l>0$ solve $c_l(c_l-c_{l-1})=a$. There are weak $1/R$-nets of size $R\exp(c_d\sqrt L+O(d\log L))$. In particular a single layer suffices for nonnegative abscissae with consecutive distinct positive values in ratio at least two, giving leading constant $\sqrt{\log 2}$ in the square-root term.

At depth $j$ with $l=d-j$ levels left use (4). The increment of $c_l^2$ is $2a-a^2/c_l^2\in[a,2a]$, so $c_l\asymp\sqrt l$. Telescoping proves (5), hence $\log(6R_j)\le2L$ for large $R$. Ignore nodes with fewer than $k_j$ labels, and in each leaf take every $k_j$-th rank along its line. On each nonzero side at an internal node apply 1355 with positive distance coordinate, threshold $\lceil k_j/3\rceil$ and $u_l$. A missed convex set containing at least $k_j$ labels either has that side threshold on the zero child or has it on some nonzero side. In the latter case a single bin exceeds the dispersion allowance of 1355, so for sufficiently large $C_0$ some child contains at least $k_{j+1}$ labels.

The local ratios sum to at most $6R_j$ per level. By 1355 and $a/(u_l-a)\le c_l/\sqrt L$ the cost at this level is at most $C R_j(2L)^{12}\exp(c_l\log(3R_j)/\sqrt L)$. By (5) its logarithm minus $\log R$ is at most $c_d\sqrt L+O(d\log L)$, including the cross term $O(c_lc_d)$. The final leaves cost at most $R_d$. Summing gives the assertion. For fixed depth, the leading constant in this budget calculation is minimized by balancing $a/v$ with $v+c_{l-1}$, giving (1). The lower bound for the separate local exclusion problem does not establish optimality of these weak nets. $\square$
