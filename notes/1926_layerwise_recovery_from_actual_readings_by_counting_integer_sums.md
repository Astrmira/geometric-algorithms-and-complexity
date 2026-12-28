# 1926　分层的线性读数，用本层少数实测值同时恢复其余各项

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [倍增值计数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#main) · [共同放大](443_simultaneous_amplification_in_planar_weak_net_obstructions.md#main) · [短表示的应用](1930_subpower_many_measured_chord_gaps_recover_a_whole_layer.md#main) · [有限核验](../experiments/handbook_20261223/layer_readings_interpolation_masks_and_address_sampling.py) · [English proof](#english)

<a id="main"></a>

## 1　把不同层的整数和合在一起

有序的有限层中给出向量 $u_e$，可在任意实赋范空间中。按 $i(e)$ 分层。令 $Q\ge2$ 为整数，取正数 $\rho_j$ 满足
$$
                       Q\sum_{i(e)<j}\|u_e\|<\rho_j.                 \tag{1}
$$
对每层 $j$，在本层取一个按包含极大的子集 $B_j$，使对一切不全为零、绝对值至多 $Q$ 的整数 $a_f$ 都有
$$
                       \left\|\sum_{f\in B_j}a_f u_f\right\|\ge\rho_j.
$$
可以按任意顺序逐项尝试加入。每个未入选的本层 $e$ 都有
$$
 \left\|b_e u_e-\sum_{f\in B_j}c_{ef}u_f\right\|<\rho_j,\qquad
 1\le b_e\le Q,\quad |c_{ef}|\le Q,                                \tag{2}
$$
所有系数为整数。事实上，加入 $e$ 使条件失效，见证中 $e$ 的系数不能为零。

**定理 1。** 假设 $u_e=\sum_{\nu=1}^n A_{e\nu}Y_\nu$，其中 $Y_\nu$ 是任意固定向量，$A$ 为整数矩阵。则
$$
      \boxed{\quad \sum_j|B_j|\le
       \sum_{\nu=1}^n\frac{\log(1+Q\sum_e|A_{e\nu}|)}{\log(Q+1)}.\quad} \tag{3}
$$
每列也可用该列所有 $\sum_e k_e A_{e\nu}$、$0\le k_e\le Q$ 整数的不同取值数替换分子对数内的量，此版本允许任意实矩阵。

**证明。** 只在选中的位置取 $k_f\in\{0,\ldots,Q\}$。两份不同的取法看最后有差别的一层。该层的向量和之差范数至少为 $\rho_j$，前面各层合计由 (1) 严格小于它。因此 $(Q+1)^{\sum |B_j|}$ 个向量和互异。每个由全部列和决定。整列的列和取值在长度 $Q\sum_e|A_{e\nu}|$ 的整数区间内。相乘即可。$\square$

若每列绝对值和不超过 $\exp(o(\log Q))$，总选量至多 $(1+o(1))n$。取每层仅一项，用单位矩阵，$Y_j=(2Q+1)^j$ 及 $\rho_j=Y_j$，恰需 $n$ 项。只计算不同大小的层数会漏掉同层需要的项数。例如可取互异的坐标单位向量乘上共同的大数放在同一层。标量时也可在一层放入各自为 $(2Q+1)$ 的不同次幂的一批数。

<a id="rescale"></a>

## 2　可给每一项分开选倍数

以下是用于实数三点误差的具体形式。总项数为 $M=m^{O(1)}$，各层有 $0<h_j\le H_j$，相邻层满足 $h_{j+1}\ge e^g H_j$。令 $g/\log m\to\infty$。给实数 $v_e$，本层有 $|v_e|\le H_j$。设
$$
         u_e=d_e v_e,\quad d_e\ne0,\qquad
         u_e=\sum_\nu A_{e\nu} Y_\nu,\quad
         A_{e\nu}\in\mathbb Z,\quad \log(2+\max|A_{e\nu}|)=o(g).
$$
设 $|d_e|$ 共占 $K$ 个二进档，任意大或小的档号均可。逐档取 $Q=\lfloor e^{g/10}\rfloor$，档下端为 $D$ 时取 $\rho_j=D h_j e^{-g/2}$。由 $2MQe^{-g}<e^{-g/2}$ 得 (1)。每层把各档的选集合并为 $B_j$，则
$$
 \sum_j|B_j|\le (1+o(1))nK,\qquad
 \left|v_e-\sum_{f\in B_j}\frac{c_{ef}d_f}{b_e d_e}v_f\right|
                     \le h_j e^{-g/2}.                              \tag{4}
$$
每项只用同档、同层的数，选中项直接读自己。重建系数模至多 $2Q$。若 $v_e$ 与另一个数 $v'_e$ 相差至多 $h_j e^{-g}$，用同一公式把输入、输出同时改为 $v'_e$，误差至多 $2h_j e^{-g/2}$。无需控制本层 $H_j/h_j$。

<a id="real"></a>

## 3　任意实数向量的精确线性版本

给 $M\ge1$ 个有序实行向量 $a_e\in\mathbb R^n$，范数至多一。参数 $K_0>\sqrt M$。逐项处理，当且仅当不能写成已选向量的一范数系数和至多 $K_0$ 的线性组合时，选取本项。设最终秩为 $r$，将确实增加线性秩的 $r$ 行按顺序组成 $B$，令 $V=\sqrt{\det(BB^\top)}$，空体积为一。

**定理 2。** 选取总数至多
$$
             r+\frac{r\log M-2\log V}{\log(1+K_0^2/M)}.               \tag{5}
$$
若每行乘以不超过 $e^b$ 的正数后均为整数行，$-\log V\le rb$。在任意实坐标下 (5) 也成立，体积项须保留。

**证明。** 以 $A$ 表示至今选出的行组成的矩阵，跟踪 $A^\top A$ 全部正特征值之积，初值为一。加一条独立行时乘以它到已有行空间的距离平方，在该空间添一个正交方向后作分块消元即得。全部这些因子之积为 $V^2$。加一条相关行时，在已有行空间上用行列式引理，乘数为 $1+\min_{w^\top A=a_e}\|w\|_2^2$。这时所有表示的一范数都大于 $K_0$，乘数大于 $1+K_0^2/M$。最后每个特征值至多为迹 $M$ 的上界。整理即得 (5)。整数情形对放大后的独立行取一个非零子式即可。$\square$

按层递增处理，令 $v_e=a_eY$，早于第 $j$ 层的值都至多 $h_j e^{-g}$，取 $K_0=e^{g/3}$。在精确线性表示中略去早层项，本层只需保留本层选中项，误差至多 $h_j e^{-2g/3}$。这对满足这些早期上界的**全部** $Y$ 及多列同时成立。定理 1 的选择可以依赖实际读数，换得 (2) 的整数系数控制。

---

<a id="english"></a>

## Recovering the readings of a layer from a few readings in the same layer

Let $u_e$ be vectors in a real normed space in finitely many ordered layers $i(e)$. Fix an integer $Q\ge2$ and positive $\rho_j$ satisfying (1). Choose an inclusion-maximal subset $B_j$ of each layer such that every nonzero integer combination of its readings with coefficients bounded in modulus by $Q$ has norm at least $\rho_j$. Here nonzero refers to the coefficient vector. For each omitted reading in that layer we have (2) with integer coefficients. Indeed, the witness to failure upon adjoining the reading must use it.

**Theorem 1.** If $u_e=\sum_{\nu=1}^n A_{e\nu}Y_\nu$ for arbitrary fixed vectors $Y_\nu$ and an integer matrix $A$, then (3) holds. For a real matrix one may replace the argument of each logarithm in the numerator by the cardinality of the set of column sums $\sum_e k_e A_{e\nu}$ with $k_e\in\{0,\ldots,Q\}$.

**Proof.** Vary the coefficients on the selected readings only. For two different choices consider the last layer where they differ. The norm of the difference there is at least $\rho_j$, while the earlier layers contribute strictly less by (1). All $(Q+1)^{\sum |B_j|}$ sums are distinct. Each is determined by the tuple of column sums. For an integer column the possible sums lie in an interval of length $Q\sum_e |A_{e\nu}|$ and are integral. This proves both versions. $\square$

If the column norms in $\ell^1$ are at most $\exp(o(\log Q))$, the total size is at most $(1+o(1))n$. The identity matrix with one reading $Y_j=(2Q+1)^j$ per layer and $\rho_j=Y_j$ needs all $n$. One layer can itself need many readings. Take different coordinate vectors of the same length, or for scalars take distinct nonnegative powers of $2Q+1$ with threshold one.

**Individual multipliers.** Suppose $M=m^{O(1)}$ readings $|v_e|\le H_j$ in their respective layers have $0<h_j\le H_j$ and $h_{j+1}\ge e^gH_j$ with $g/\log m\to\infty$. Suppose $u_e=d_ev_e$ with $d_e\ne0$ is given by an integer matrix with $\log(2+\max|A_{e\nu}|)=o(g)$. Split $|d_e|$ into its $K$ occupied dyadic bins. Within a bin with lower endpoint $D$, take $Q=\lfloor e^{g/10}\rfloor$ and $\rho_j=D h_j e^{-g/2}$. Condition (1) follows from $2MQe^{-g}<e^{-g/2}$. Union the selected sets within each layer. We obtain (4), using only terms in the same layer and bin as the requested reading. Each coefficient has modulus at most $2Q$. If all inputs and outputs are replaced by readings $v'_e$ within $h_j e^{-g}$ of the originals in their respective layers, the error in (4) is at most $2h_j e^{-g/2}$. The ratio $H_j/h_j$ is unrestricted.

**Theorem 2.** For $M$ ordered real row vectors $a_e\in\mathbb R^n$ of norm at most one, fix $K_0>\sqrt M$. Select a row exactly when it has no representation by previously selected rows with sum of absolute coefficients at most $K_0$. Write $r$ for the final rank. Stack the $r$ rank-increasing rows as $B$ and put $V=\sqrt{\det(BB^\top)}$, with empty volume one. The number selected satisfies (5). If each row becomes integral on multiplication by a positive scalar at most $e^b$, then $-\log V\le rb$.

**Proof.** For the current selected matrix $A$ track the product of the positive eigenvalues of $A^\top A$, initially one. An independent row multiplies the product by the squared distance to the old row space, by elimination in that space extended by the new orthogonal direction. Such factors multiply to $V^2$. A dependent row multiplies the product by $1+\min_{w^\top A=a_e}\|w\|_2^2$, by the determinant lemma on the old space. Selection implies that this exceeds $1+K_0^2/M$. Every final eigenvalue is at most the trace, which is at most $M$. This proves (5). A nonzero minor of the scaled independent rows gives the stated volume estimate. $\square$

Order by increasing layer and suppose all readings $v_e=a_eY$ before layer $j$ have modulus at most $h_j e^{-g}$. Take $K_0=e^{g/3}>\sqrt M$. Discarding the earlier terms in each exact representation leaves only selected terms from the same layer, with error at most $h_j e^{-2g/3}$. This holds simultaneously for every column $Y$ satisfying the earlier bounds. Theorem 1 allows the choice to depend on the actual readings and bounds the integers in (2).
