# 1979　沿各行重新取点，用同一条短路径同时控制所有方向

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [方向加噪](1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md#main) · [从路径中抽出短整数坐标](1980_removing_a_shared_reading_with_two_fixed_reference_directions.md#main) · [有限核验](../experiments/handbook_20261223/block_resampling_and_subword_recovery.py) · [English proof](#english)

<a id="main"></a>

## 1　结束时每个方向都可单独检查

$P$ 是 $N$ 个标号的集合。每个下标 $i$ 指定一批不交块，其余标号各成单点，得到分划 $\mathcal B_i$。下标有限，各分划相互之间无条件。$K_i$ 表示在当前标号所在块中均匀重抽，允许留在原地。所有对数用二为底。

**定理。** 给 $q\ge2$ 和一列正数 $\eta_0,\ldots,\eta_{L-1}$，使
$$
                 \sum_{h=0}^{L-1}\eta_h>\log_q N .
$$
能固定 $h<L$ 和顺序表 $j_1,\ldots,j_h$，可有重复。令 $X$ 在 $P$ 上均匀，依次用这些核，从 $X$ 到达 $Y$。则 $Y$ 均匀，对每个 $i$ 都有
$$
 \mathbb E_{X,B}\,D\big(\mathcal L(Y\mid X,B)\,\Vert\,U_B\big)
                     <\eta_h\log_2 q,\qquad B=\mathcal B_i(Y).       \tag{1}
$$
$U_B$ 是块内均匀分布。特别地，对每个 $i$ 可以在看到整个路径表之后，为每个起点 $x$ 和每个块 $B$ 各指定 $E_i(x,B)\subseteq B$。若这些子集的相对大小至多 $q^{-\rho}$，$\rho>0$，则
$$
         \Pr\{Y\in E_i(X,\mathcal B_i(Y))\}
                     \le \frac{\eta_h+1/\log_2 q}{\rho}.             \tag{2}
$$
结论对每个 $i$ 分别成立，不须在选路径时给下标总数设上界。

**证明。** 步步保持均匀分布。设当前为 $Y$，对某个 $i$ 再走一步到 $Z$。块 $B$ 由 $Y,Z$ 各自确定，给定 $X,B$ 时 $Z$ 在 $B$ 内均匀，故
$$
\begin{aligned}
 H(Z\mid X)-H(Y\mid X)
 &=H(Z\mid X,B)-H(Y\mid X,B)\\
 &=\mathbb E_{X,B}\,D\big(\mathcal L(Y\mid X,B)\,\Vert\,U_B\big).
\end{aligned}                                                        \tag{3}
$$
若有一个 $i$ 在 (1) 失败就按它再走一步。条件熵从零开始，至多为 $\log_2 N$，所以不能走满 $L$ 步。结束后按是否进入 $E_i(x,B)$ 合并，令实际条件概率为 $p$，均匀概率为 $u$，则散度至少
$$
            p\log_2(1/u)-H_2(p)\ \ge\ p\rho\log_2 q-1.
$$
$u=0$ 时 $p=0$。取平均得 (2)。$\square$

<a id="path"></a>

## 2　可达位置与表示

设 $N\le q^a$，$a$ 固定。每个 $i$ 的非单点块长度至少 $q$，合计覆盖至少 $\delta N$ 个标号。给小量 $\rho_h>0$，取 $\eta_h=\delta\rho_h/8$。若 $\sum_{h<L}\eta_h>a$，且 $q$ 充分大，则 (2) 的右边至多 $\delta/4$。写 $\mathcal R_x$ 为用固定顺序表从 $x$ 可达的所有标号，不计路径数。对每个 $i$，以至少 $3\delta/4$ 的概率，$Y$ 在一个非单点块 $B$，且
$$
                       |\mathcal R_X\cap B|\ge q^{-\rho_h}|B| .       \tag{4}
$$
在达不到这个大小的块中以可达部分为例外集即可。即使 $\rho_h=c/(h+1)$，也可取只依赖 $c,\delta,a$ 的 $L$。这样能把**路径长度乘相对指数损失**控制在 $c$ 内。

若位置在实向量空间，方向 $i$ 上用 $p+t v_i$ 作块，$p$ 逐块任选，$t$ 属于该方向的时刻表 $C_i$，那么每个可达位置满足
$$
          Y-X=\sum_{\nu=1}^h(t_\nu-t'_\nu)v_{j_\nu},
                   \qquad t_\nu,t'_\nu\in C_{j_\nu}.               \tag{5}
$$
单点步取零。因而在 (4) 的块中，任意两个可达时刻之差乘 $v_i$，都能用同一批至多 $h$ 个方向各沿路径往返一次表示。取 $q^{1-\rho_h}>1$，这给出每个方向的非零倍数。时刻表可以任意大，甚至每块单用一套时刻后再取并集。

[1825 第 2 节](1825_direction_compression_by_entropy_with_holes_and_unrelated_row_clocks.md#main) 在 $|C_i|\le A q$ 时选 $O((A/\delta)\log N)$ 个不重复方向。这里在 $q\ge N^{1/a}$ 时只用有界个方向，并保留每块的众多可达时刻。式 (2) 还可排除依赖起点和本块的小表。仅有 (5) 没有限制实系数的算术复杂度。

---

<a id="english"></a>

## Resampling within rows using one short sequence for all directions

Let $P$ have $N$ labels. Each of finitely many indices $i$ specifies disjoint blocks, completed by singletons to a partition $\mathcal B_i$. The kernel $K_i$ resamples uniformly from the current block, allowing a stay. Use logarithms to base two.

**Theorem.** Let $q\ge2$ and $\sum_{h<L}\eta_h>\log_q N$ with all $\eta_h>0$. There is a fixed sequence $j_1,\ldots,j_h$, $h<L$, possibly with repetitions, with the following property. Start at a uniform $X$ and apply the indicated kernels in order to reach $Y$. Then $Y$ is uniform and for each $i$, putting $B=\mathcal B_i(Y)$,
$$
  \mathbb E_{X,B} D\big(\mathcal L(Y\mid X,B)\Vert U_B\big)
                     <\eta_h\log_2 q.
$$
In particular, given the sequence one can choose a different exceptional set $E_i(x,B)$ for each start and block. If all have relative size at most $q^{-\rho}$, then
$$
         \Pr\{Y\in E_i(X,\mathcal B_i(Y))\}
                      \le(\eta_h+1/\log_2 q)/\rho .
$$
This holds separately for every index.

**Proof.** Uniformity is stationary. For a further step to $Z$ using $K_i$, both $Y$ and $Z$ determine the same block $B$, and $Z$ given $X,B$ is uniform there. Thus
$$
 H(Z\mid X)-H(Y\mid X)
 =H(Z\mid X,B)-H(Y\mid X,B)
 =\mathbb E_{X,B}D\big(\mathcal L(Y\mid X,B)\Vert U_B\big).
$$
Append any index violating the desired bound. The conditional entropy starts at zero and cannot exceed $\log_2 N$, so the process stops before $L$ steps. At termination, merging outcomes according to membership in the exceptional set bounds the divergence below by $p\rho\log_2 q-1$, where $p$ is the conditional probability of that set. Average to conclude. $\square$

**Many reachable times.** Assume $N\le q^a$. For each $i$, the nonsingleton blocks have size at least $q$ and cover at least $\delta N$ labels. Take $\eta_h=\delta\rho_h/8$ with sum greater than $a$. For sufficiently large $q$ the exceptional probability is at most $\delta/4$. Let $\mathcal R_x$ consist of all labels reachable from $x$ using the chosen sequence. For each $i$, with probability at least $3\delta/4$, $Y$ lies in a nonsingleton block $B$ satisfying
$$
                   |\mathcal R_X\cap B|\ge q^{-\rho_h}|B|.
$$
On blocks failing this inequality take the reachable portion as the exceptional set. Even with $\rho_h=c/(h+1)$ we may take $L$ depending only on $a,c,\delta$. In particular the sequence length times the exponent lost is at most $c$.

Suppose a block has positions $p+t v_i$ in a real vector space, where $p$ can vary by block and $t\in C_i$. Every reachable displacement is
$$
            Y-X=\sum_{\nu=1}^{h}(t_\nu-t'_\nu)v_{j_\nu},
                    \qquad t_\nu,t'_\nu\in C_{j_\nu},
$$
using zero increments on singleton steps. Subtract two such expressions within a block. If $q^{1-\rho_h}>1$, this expresses a nonzero multiple of every direction using only a bounded number of reference directions, with forward and backward steps. The sets $C_i$ can have arbitrary size. Note 1825, Section 2, obtained $O((A/\delta)\log N)$ distinct directions for $|C_i|\le Aq$. Here the bounded length for $q\ge N^{1/a}$ comes with many reachable times and start-dependent exclusions. The real coefficients still need arithmetic control.
