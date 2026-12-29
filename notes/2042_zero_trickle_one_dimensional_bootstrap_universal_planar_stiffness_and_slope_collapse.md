# 2042　固定横坐标时的全表两点传播和插值误差

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [插值种子](1928_a_fourth_power_seed_bound_and_sparse_closures_near_equality.md#main) · [低奇异空间](2018_unscaled_one_point_spectral_gap_and_all_prime_ultrametric_shells.md#main) · [局部角分离](2044_one_hop_hilbert_schmidt_planar_stiffness_multiscale_ring_whitening_and_tail_manifolds.md#main) · [有限核验](../experiments/handbook_20261223/cramer_seeds_lagrange_isolation_and_tail_manifold.py) · [English proof](#english)

<a id="main"></a>

## 1　用同一份种子覆盖全部点

在 $n$ 个顶点上给若干行，每行长度在 $3$ 至固定的 $k$ 之间，任意两点至多同属一行，最小点度至少 $d\ge1$。从指定的种子点出发，每轮将已有至少两点的行整体加入。则有一份种子清单和传播顺序，使得
$$
       \boxed{\quad \text{种子数、并行轮数均为 }
                       O_k((n/d)\log^2(2n))\quad}                  \tag{1}
$$
且得到**全体**顶点。不用极大度、横坐标、实画法或指定的点分布。证明中临时增加的种子可全部提前，过程单调。

<a id="cut"></a>

## 2　每阶段至少消去一半余点

冻结本阶段开始时的已知集，余点数 $v>0$。按每个余点经过的行所含已知点数分为零、一、至少二三类。每个余点至少有一类的度数达到 $d/3$。

* 第三类达标的点一步即可加入。
* 第二类达标时，该点在这些行上共有至少 $d/3$ 个不同的其他余点。每行可任选一个，不同的行不能再共一点。以 $\min(1,9\ln(2n)/d)$ 的概率独立取余点，存在 $O((v/d)\log(2n))$ 个种子命中所有这样的邻域。概率小于一时每个漏中概率至多 $(2n)^{-3}$，再用 Markov 不等式。这些目标点也只需一步。

第一类使用全在余点中的行。令
$$
                \lambda=\frac{d}{24k\log_2(2n)} .
$$
只要某块可分成两非空部分，使块内跨割行数小于 $\lambda$ 乘较小部分点数，就断开并丢掉这些跨割行。向较小部分收费，每点至多支付 $\log_2(2n)$ 次，丢行总数至多 $dv/(24k)$。最终单点块中第一类达标的点至多 $v/8$，因为其第一类关联全被丢掉，每条丢行至多付 $k$ 次。

在每个大小 $w\ge2$ 的终块任选一个种子。此类块有 $w-1\ge\lambda$，由单点割和点对唯一性可见。设已得 $a$ 点、尚差 $b=w-a>0$ 点。至少 $\lambda\min(a,b)$ 条行跨割。

* 若至少一半跨割行已有两点，作一轮更新。任一新点与任一旧点至多同属一行，故每个新点至多对应 $w$ 条跨割行。
* 否则在余点中有一点属于至少 $\lambda\min(a,b)/(2w)$ 条恰有一个已知点的行。取它作种子。每条这样的行至少带来一个额外新点，且这些额外点互异。

两种情形都可在一步内增加至少 $\lambda\min(a,b)/(2w)$ 个已知点。先倍增至一半，再按比例减少余数，至多用 $O((w/\lambda)\log(2w))$ 步和同阶种子。不同块可分开计划。合计 $O_k((v/d)\log^2(2n))$，已覆盖除至多 $v/8$ 外的余点。上述三项计划均可按冻结时的状态制定，合并后只会更早生效。反复执行，对 $v$ 求几何和即得 (1)。$\square$

<a id="error"></a>

## 3　固定横坐标时的线性后果

同行横坐标互异，非零横距的行内比至多 $B\ge1$。把所有有序三点的纵向仿射插值误差作为矩阵 $L$ 的各行，即
$$
                 z_c-\frac{x_b-x_c}{x_b-x_a}z_a
                      -\frac{x_c-x_a}{x_b-x_a}z_b .
$$
固定一次传播，种子记为 $S$，轮数 $t$。每个新点选一对旧点，递归插值得线性重构 $T z_S$。则
$$
          \|z-T z_S\|_\infty\le (1+2B)^t\|Lz\|_\infty.
$$
这是从零误差递推 $e_{j+1}\le2B e_j+\|Lz\|_\infty$。在 $z_S=0$ 上用二范数，严格小于 $n^{-1/2}(1+2B)^{-t}$ 的右奇异值方向至多 $|S|$ 维，包含右核。每条割线的斜率误差再乘 $2/|x_b-x_a|$ 即可。

对 $n=O_k(N),\ d\gtrsim_k N^{1-\delta},\ B\le N^{O(1)}$，种子数为 $O_k(N^\delta\log^2(2N))$，放大至多 $\exp(O_k(N^\delta\log^3(2N)))$。这给全部纵坐标一个小维数线性模型。任意实系数的线性形式在一维上也能直接写出任意多个给定尺度，所以小维数本身不控制整系数高度，更不能允许横坐标也自由变化。

---

<a id="english"></a>

# Two-point propagation on the whole table at fixed abscissae

Consider rows of sizes from three to fixed $k$ on $n$ vertices. Each pair occurs at most once and the minimum degree is at least $d$. Two known vertices activate their whole row. Both the number of seeds and the parallel rounds for the entire vertex set are $O_k((n/d)\log^2(2n))$.

Freeze the known set at the start of a phase with $v$ unknown vertices. At each such vertex at least $d/3$ rows contain respectively zero, one, or at least two known vertices in one of these classes. The last class activates immediately. For the middle class choose one other unknown per row. They are distinct. Independent sampling with the probability in §2 hits all such lists with $O((v/d)\log(2n))$ seeds by a union bound and Markov's inequality.

For rows wholly unknown, recursively split any block having fewer crossing rows than $\lambda$ times its smaller side, with $\lambda$ as in §2. Discard each crossing row at that split. A vertex can pay on the smaller side at most $\log_2(2n)$ times. At most $dv/(24k)$ rows are discarded. Singleton blocks therefore contain at most $v/8$ vertices with at least $d/3$ wholly unknown rows. A nonsingleton final block of size $w$ has $w-1\ge\lambda$. Start with one seed. Between $a$ known and $b$ unknown vertices there are at least $\lambda\min(a,b)$ crossing rows. If half have two known vertices, one parallel step adds at least $\lambda\min(a,b)/(2w)$ vertices by pair uniqueness. Otherwise some unknown belongs to at least that many crossing rows having one known vertex. Seeding it adds a different extra vertex on each of these rows. Geometric growth and then geometric decay cost $O((w/\lambda)\log(2w))$ steps and seeds. Combining the three plans can only help. Summing over the geometrically decreasing $v$ proves (1). All adaptive seeds can be placed at the beginning.

For distinct fixed abscissae with within-row distance ratio at most $B$, fix the interpolation tree of each output. Its error satisfies the recurrence of §3. On vectors zero on the seeds this gives the stated singular value count by the minimum principle, using $\|z\|_2\le\sqrt n\|z\|_\infty$. Slope errors require the indicated inverse distance factor. No bound on arithmetic complexity follows for arbitrary real coefficients.
