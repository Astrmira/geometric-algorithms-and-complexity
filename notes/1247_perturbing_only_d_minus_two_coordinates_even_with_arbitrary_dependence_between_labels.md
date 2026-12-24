# 1247　只需扰动前 $d-2$ 个坐标，余下两个坐标可事后选择

2026-12-24 UTC · 手册第 2 问 · [先前只放开最后一维](362_weak_nets_with_one_adversarial_coordinate_after_perturbation.md) · [大子集门槛](1246_only_large_subsets_need_one_large_simplex_and_the_good_projection_may_vary.md#main) · [English proof](#english)

<a id="main"></a>

## 1　扰动模型

取固定 $d\ge3$，$a=d-2$，$A>0$。给定 $n$ 个标号，其前 $a$ 个坐标构成随机表 $Z\in[0,1]^{n\times a}$。假定其中每个实分量在给定表中其余所有分量时，条件分布几乎处处有密度上界 $\Lambda\ge1$。不要求各项独立。最后两个坐标可在看到整张表后任意选取。

**定理。** 设 $R\to\infty$ 且 $\log(2\Lambda)=o(\log^2 R)$。以至少 $1-R^{-A}$ 的概率，对最后两个坐标的所有选择，对全部凸集均有弱 $1/R$ 网，大小至多
$$
               \boxed{R^{d-1}
                \exp(C_{d,A}\sqrt{\log(2R\Lambda)}) .}              \tag{1}
$$
网可依赖完整输入，成功事件只依赖 $Z$。例如只给三维点集的第一个坐标加独立的逆多项式尺度均匀噪声，归一化到单位区间后，便是 $R^{2+o(1)}$。比较 362，放开的坐标多一个，但这里没有该篇的多对数损失保证。

## 2　只数坏元组

$n\le R^{a+1}$ 取全表。否则取 $m=n/R^{a+1/2}>\sqrt R$。对任一固定的有序 $a+1$ 个**不同标号**，依次曝光它们的前 $a$ 个坐标。给定前面的点，第 $j+1$ 个点距它们的仿射包不超过 $s$ 的概率至多 $2\sqrt a\,s\Lambda$，$1\le j\le a$。确实，取一张包含先前仿射包的超平面，单位法向量有一分量绝对值至少 $1/\sqrt a$，再条件化到除该分量所对应的当前点坐标以外的全部分量，所求事件只允许长度至多 $2\sqrt a\,s$ 的区间。对额外条件取平均即可。

因此投影行列式绝对值小于 $s^a$ 的概率至多 $2a^{3/2}s\Lambda$。取
$$
               s=\frac{R^{-A-2-(a+1)(a+1/2)}}{4a^{3/2}\Lambda}.
$$
全表的坏元组期望数至多 $m^{a+1}R^{-A-2}/2$。以至少 $1-R^{-A}$ 的概率，坏元组少于 $m^{a+1}/2$。每个大小至少 $m$ 的子集都有至少 $m^{a+1}/2$ 个不同标号的有序元组，因 $m>\sqrt R$ 且 $a$ 固定。因此每个这种子集均有行列式绝对值至少 $s^a$ 的一只单形。

单位盒内行列式绝对值至多 $a!$。用 [1246 定理 1](1246_only_large_subsets_need_one_large_simplex_and_the_good_projection_may_vary.md#main)，取 $\sigma=1/2$、$D=a!s^{-a}$，即得 (1)。证明中从未对最后两列作条件化。$\square$

<a id="english"></a>

## English proof

Let $a=d-2\ge1$ and fix $A>0$. Suppose each scalar entry of $Z\in[0,1]^{n\times a}$ has conditional density bounded by $\Lambda$ given all other entries. No independence between labels is required. If $\log(2\Lambda)=o(\log^2 R)$, with probability at least $1-R^{-A}$ the bound (1) holds for every subsequent choice of the last two coordinates. The net itself may depend on those coordinates.

Take the entire table if $n\le R^{a+1}$. Otherwise $m=n/R^{a+1/2}>\sqrt R$. Expose any fixed ordered tuple of $a+1$ distinct labels successively. Given the previous points, the probability of distance at most $s$ from their affine span is at most $2\sqrt a\,s\Lambda$. Choose a containing hyperplane and a component of its unit normal of magnitude at least $1/\sqrt a$. Condition further on everything except the corresponding entry of the new point, then average. A determinant below $s^a$ in absolute value therefore has probability at most $2a^{3/2}s\Lambda$ by the product of successive distances.

For $s=R^{-A-2-(a+1)(a+1/2)}/(4a^{3/2}\Lambda)$ the expected number of bad tuples is at most $m^{a+1}R^{-A-2}/2$. With probability at least $1-R^{-A}$ fewer than $m^{a+1}/2$ tuples are bad. Every subset of size at least $m$ has at least this many ordered tuples of distinct labels for large $R$. Each such subset has a determinant at least $s^a$ in absolute value. Apply [1246, Theorem 1](1246_only_large_subsets_need_one_large_simplex_and_the_good_projection_may_vary.md#main) with $\sigma=1/2$, upper bound $a!$ and $D=a!s^{-a}$. The event used only $Z$. $\square$
