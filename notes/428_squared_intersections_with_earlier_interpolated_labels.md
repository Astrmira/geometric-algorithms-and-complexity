# 428　用后来的三点误差限制早期插值标号的重复使用

2026-12-18 · [English proof](#english) · [分离误差匹配](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) · [行块插值](427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#inverse) · [只在最后一层换时间段](429_time_slabs_for_the_last_step_of_a_recovery_tree.md#main)

<a id="main"></a>

## 1　先固定能估计的一组标号

沿用 [373](373_multiple_matchings_at_separated_scales_of_affine_error.md#main) 的行表条件。每行 $S_i$ 有 $m$ 项，行内横坐标互异，按非降的 $H_i>0$ 排序，各在半宽 $H_i/100$ 的竖直仿射带内。对每个仿射函数 $g$、$w\ge0$ 和正整数 $t$ 要求
$$
 \#\{u\in S_i: |y_u-g(x_u)|\le w,\quad
       \#\{j<i:u\in S_j,\ H_j\ge16w\}\ge t\}
                  \le C(TmL^2/t+L),\qquad L=\log(2R).             \tag{1}
$$
有 $N=rm$ 个标号、$J=rD$ 行，$T\ge1$，$m,D/T\ge r^a$，$a>0$ 固定，$r\ge R^c$，$c>0$，所有规模至多 $R^{O(1)}$。

给定一段初始行，最高为 $\tau$。其后称为晚行。若在一批标号 $W$ 上有估计 $\widehat y$ 使误差至多 $C_*\tau$，$C_*$ 固定，令 $B(W)$ 是这些估计用真实横坐标算出的正三点内插误差所占的二进档数。可用任意更大的数代替 $B(W)$。

**定理 1。** 对任意 $S\subseteq W$，在所有晚行上有
$$
          \boxed{\displaystyle
          \sum_{i\ {\rm 晚}} |S_i\cap S|^2
            \le R^{o(1)} |S|\big(D+Tm(1+B(W))\big).}               \tag{2}
$$
这里假设所数的行中各点度数至多 $D R^{o(1)}$。若只对交大小至少 $L^{20}$ 的行求和，则可以去掉右端的 $D$ 及度数假设。估计在给定以上一致界的所有选择中一致成立。

**证明。** 忽略空集。把不小于 $L^{20}$ 的交大小按倍数二分组。每组有 $j$ 行，每行各任取 $l$ 个交内标号，其中 $l\ge L^{20}$ 为该组最小交大小。将 $S$ 作新全表，新参数为
$$
            r'=|S|/l,\qquad D'=jl/|S|,\qquad T'=Tm/l .
$$
删项和删行后 (1) 仍成立，因先前次数只减，且 $T'l=Tm$。如果对某个固定 $\gamma>0$，沿子序列有
$$
                D'/T'\ge R^\gamma(1+B(W)),
$$
则对新表全体行、全部项用 373 定理 1，高度下限取 $\tau$。所得分离误差区间至少有 $\Omega(D'/(T'L^7))$ 个，每个非空区间在估计表中都需要不同的二进档，矛盾。因此
$$
                  jl^2\le R^{o(1)} Tm |S|(1+B(W)).
$$
组数至多 $O(L)$。一致性可由每个 $R$ 都选比值最大的违例见证看出。小交的平方和至多为 $L^{20}$ 倍的关联数，使用度数假设即得。$\square$

<a id="leaf"></a>

## 2　转移时只用大交部分

若横坐标具有 [427 第 1 节](427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#main) 的短表示，$W$ 中全部估计均用同一批常数个真实高度和真实横坐标经有界深度两点插值得到，允许外推，则 [427 第 4 节](427_planar_weak_nets_with_one_free_coordinate_via_line_blocks.md#short) 给出 $B(W)=R^{o(1)}$。因此对固定 $0<\xi<a$，对任意 $S\subseteq W$ 有
$$
 \sum_{\substack{i\ {\rm 晚}\\ |S_i\cap S|>m r^{-a+\xi}}}
          |S_i\cap S|
        \le r^{o(1)}T r^{a-\xi}|S|
        \le D |S|r^{-\xi+o(1)}.                                   \tag{3}
$$
确实门槛至少为 $r^\xi$，只需 (2) 的大交部分。若 $|S|$ 很小，此式仍按 $|S|$ 而非 $|W|$ 计费。正是这一点允许对许多有重合的结果分别删去转移。

<a id="kernel"></a>

## 3　从早期行块走到较晚的父行

用 [423](423_weighted_transitions_across_a_geometric_incidence_table.md#kernel) 的两个假设、度数上界和核的逐项概率上界，取 $0<a<1/2$。从父行出发，先抽一个标号，再经标号抽叶行。每个叶行有唯一的块号 $\gamma$，每块至多 $Jr^{-v+o(1)}$ 行。要求以下两项。

* 对每块有一个截止行号，包含本块的全部行。所有可能把抽样带到该块的中间标号构成 $W_\gamma$，在这些标号上有第 1 节的估计，精度以截止行的高度计，且 $B(W_\gamma)\le r^{o(1)}$。
* 抽出该块时，父行严格晚于其截止行。给定中间标号时，选叶行的分布不再依赖父行。

**引理 2。** 以均匀父行计算，可删去总概率 $o(1)$ 的推导，使每块的余下概率函数在父行上的上确界和均值分别至多
$$
       r^{-f_L+o(1)},\qquad r^{-v+o(1)},\qquad
              f_L=\min\{v,\,a+\lambda_*(v)\}.                      \tag{4}
$$
可使删去的总概率乘任一事先给定的亚幂因子后仍趋零。后续取 $v>1$ 时也可直接用上确界 $r^{-2a+o(1)}$。

**证明。** 从块指示函数开始，沿抽样的反向传递。先用 423 定理 2 从行到点，得到各块在标号上的剩余概率 $f_\gamma(u)$，上确界至多 $b=r^{-\lambda_*(v)+o(1)}$，均值至多 $r^{-v+o(1)}$，且 $\sum_\gamma f_\gamma\le1$。若点到行核在不使用的标号上延零，结果的支撑仍在 $W_\gamma$ 内。

接着将每个 $f_\gamma/b$ 的正值按二进档分组。值至多 $r^{-a}$ 的部分合起来对该结果至多贡献 $b r^{-a}$。其余至多 $O(\log r)$ 档。设其中一档的标号集为 $S$，上端为 $w$，下端不小于 $w/2$。删掉本档所有来自交大小超过 $m r^{-a+\xi}$ 的父行的转移。所有实际使用的父行都在本块截止之后。由 (3)，所删贡献在全体父行上的均值至多
$$
     \frac{bw r^{o(1)}}{Jm}D|S|r^{-\xi+o(1)}
          \le 2 r^{-\xi+o(1)}\langle f_\gamma{\bf1}_S\rangle .
$$
按档及块相加，用逐点和至多一。每档在固定父行上的余下质量至多 $b r^{-a+\xi+o(1)}$。再用核的列和界控制均值。如 423 取 $\xi\downarrow0$ 足够慢，即得 (4)。第一步的删除从均匀标号换成实际边缘时也只乘亚幂因子。$\square$

式 (3) 使用的是插值后的档数。仅有横距的二进档数很少，并不足以直接套用。

<a id="english"></a>

## English proof

### 1. Squared intersections

Use the table in Note 373. There are $N=rm$ labels and $J=rD$ rows $S_i$ of size $m$ with distinct abscissae within a row. The $H_i>0$ are nondecreasing. Each row is in an affine strip of vertical half-width $H_i/100$. For every affine $g$, $w\ge0$ and positive integer $t$, assume
$$
 \#\{u\in S_i: |y_u-g(x_u)|\le w,\quad
       \#\{j<i:u\in S_j,\ H_j\ge16w\}\ge t\}
                  \le C(TmL^2/t+L),\qquad L=\log(2R).             \tag{1}
$$
Here $T\ge1$, $m,D/T\ge r^a$, $r\ge R^c$ for fixed $a,c>0$, and all sizes are polynomial in $R$.

Fix a prefix ending at height $\tau$. Call subsequent rows late. Let a label set $W$ have estimates of the ordinates within $C_*\tau$ for a constant $C_*$. Let $B(W)$ bound the number of dyadic bins of positive three-point interpolation errors computed using the estimates and true abscissae.

**Theorem 1.** For every $S\subseteq W$,
$$
          \sum_{i\ {\rm late}} |S_i\cap S|^2
            \le R^{o(1)} |S|\big(D+Tm(1+B(W))\big) .               \tag{2}
$$
Assume here that point degrees in the rows counted are at most $D R^{o(1)}$. For intersections of size at least $L^{20}$ alone we can drop the term $D$ and the degree assumption. The estimates are uniform under the given uniform bounds.

**Proof.** Assume $S$ nonempty. Group intersection sizes at least $L^{20}$ within factors of two. In a group of $j$ rows trim each intersection to the minimum size $l$ in the group. Work on the label set $S$ with
$$
            r'=|S|/l,\qquad D'=jl/|S|,\qquad T'=Tm/l.
$$
The previous counts only decrease and $T'l=Tm$, so (1) holds. If $D'/T'\ge R^\gamma(1+B(W))$ along a subsequence for a fixed $\gamma>0$, use Note 373, Theorem 1, on all these rows and entries with lower height $\tau$. We get at least $\Omega(D'/(T'L^7))$ separated error intervals. Each nonempty interval needs a different dyadic bin in the estimates, a contradiction. Thus $jl^2\le R^{o(1)} Tm |S|(1+B(W))$. There are $O(L)$ groups. Any failure of uniformity would give such a sequence of witnesses. For smaller intersections use $L^{20}$ times the incidence count and the degree hypothesis. $\square$

### 2. Large intersections only

Suppose the abscissae are short as in Note 427 and all estimates on $W$ come from a common constant number of true ordinates by bounded-depth interpolation or extrapolation using the true abscissae. Note 427, Section 4, gives $B(W)=R^{o(1)}$. For fixed $0<\xi<a$ the threshold $m r^{-a+\xi}$ is at least $r^\xi$. The large-intersection part of (2) gives, for every $S\subseteq W$,
$$
 \sum_{\substack{i\ {\rm late}\\ |S_i\cap S|>m r^{-a+\xi}}}
          |S_i\cap S|
        \le r^{o(1)}T r^{a-\xi}|S|
        \le D |S|r^{-\xi+o(1)}.                                   \tag{3}
$$
The same estimate holds whenever $B(W)\le r^{o(1)}$. Dependence on $|S|$ allows simultaneous pruning for overlapping outputs.

### 3. A transition from a later parent to an earlier leaf

Use both hypotheses, the degree bounds and the entry bounds for the transition kernels of Note 423 with $0<a<1/2$. From a parent row sample a label and from it a leaf row. Each leaf row has a unique block $\gamma$ with at most $Jr^{-v+o(1)}$ rows. Require the following.

* Each block has a cutoff containing the block in its prefix. The set $W_\gamma$ of intermediate labels leading to the block has the estimates above with tolerance relative to the cutoff height, and $B(W_\gamma)\le r^{o(1)}$.
* Whenever the block is drawn the parent row is strictly later than its cutoff. Given the intermediate label, the distribution of the leaf row is independent of the parent row.

**Lemma 2.** With uniform parent rows one may delete total mass $o(1)$ so the remaining probability function of each block on the parent rows has supremum and mean at most
$$
       r^{-f_L+o(1)},\qquad r^{-v+o(1)},\qquad
              f_L=\min\{v,\,a+\lambda_*(v)\}.                      \tag{4}
$$
The lost mass can still tend to zero after multiplication by any prescribed subpower factor. For $v>1$ one may use the supremum bound $r^{-2a+o(1)}$.

**Proof.** Starting with block indicators, pass functions in reverse sampling order. First apply Note 423, Theorem 2, from rows to labels. The remaining block probabilities $f_\gamma(u)$ have supremum at most $b=r^{-\lambda_*(v)+o(1)}$, mean at most $r^{-v+o(1)}$ and $\sum_\gamma f_\gamma\le1$. Extend the label-to-row kernel by zero at unused labels. The supports remain in $W_\gamma$.

Group the positive values of $f_\gamma/b$ dyadically for each $\gamma$. Values at most $r^{-a}$ contribute at most $br^{-a}$ together to this output. There are $O(\log r)$ other bins. In one such bin let $S$ be its set of labels, with values between $w/2$ and $w$. Remove the transitions in this bin from parents with intersection size above $m r^{-a+\xi}$. All contributing parents are later than the block cutoff. By (3) the removed contribution averaged over all parent rows is at most
$$
     \frac{bw r^{o(1)}}{Jm}D|S|r^{-\xi+o(1)}
          \le 2 r^{-\xi+o(1)}\langle f_\gamma{\bf1}_S\rangle .
$$
Sum over bins and blocks using the pointwise sum bound. The remaining contribution from a bin at a fixed parent is at most $b r^{-a+\xi+o(1)}$. The column sum bound controls the mean. Let $\xi\downarrow0$ sufficiently slowly as in Note 423. The first pruning also loses only a subpower factor in passing from the uniform to the actual label marginal. $\square$

This argument uses the bins of the interpolated errors. Few horizontal distance bins alone do not justify (3).
