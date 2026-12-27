# 1803　编号任意交叠的高斯数组，逐项选取最小费用仍受高斯临界值限制

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [数组熵率](1802_projection_entropies_for_random_arrays_with_overlapping_message_sets.md#main) · [向量高斯](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main) · [正交坐标](1799_a_sharp_dimension_free_hermite_gap_for_the_translation_functional.md#main) · [截断不等式](1800_global_optimality_for_commuting_gaussian_observation_channels.md#main) · [有理核验](../experiments/handbook_20261223/gaussian_observation_cuts_and_overlapping_messages.py) · [English proof](#english)

<a id="main"></a>

取 $1.94007\le\beta\le1.94008$，采用 [1801 式 (1)](1801_equivalent_discrete_and_continuous_tests_for_the_three_positive_slots.md#main) 的目标和 [1799 第 1 节](1799_a_sharp_dimension_free_hermite_gap_for_the_translation_functional.md#main) 的标准坐标。把原位、移后、平移七个读数依次记为 $P_i$，权 $w_i$ 依次是三个 $r$、三个 $l$ 和一个 $2r$。再写 $P_F,P_X,P_*$ 表示和、三个原位的联合、全量的读数。读数可以用标准坐标中的正交投影代替，计算熵的**增量**时常数消去，计算绝对目标时保留原始坐标的常数。

给定独立的 $G,Z_1,\ldots,Z_d$，$E=\{1,\ldots,d\}$。沿用 1802 的 $h_P(S)$，令 $\varphi$ 为任意单调次模函数，$\varphi(\varnothing)=0$。在下式十项中分别求最小值，
$$
 \widehat h_P=\min_{S\subseteq E}\{h_P(S)+\varphi(E\setminus S)\},
 \quad
 \widehat{\mathcal J}
     =\beta\widehat h_*+k\widehat h_F-(\beta-c)\widehat h_X
                    -\sum_{i=1}^7 w_i\widehat h_i .                  \tag{1}
$$

**定理。** 设 $G,Z_j$ 均为高斯向量，$G$ 非退化。在标准坐标中令 $B_S=\mathrm{Cov}(G+\sum_{j\in S}Z_j)$。若对每个真子集 $S$，允许各自取一个正定矩阵 $D_S$ 使
$$
              I_4\otimes D_S\preceq B_S\preceq 1.46\, I_4\otimes D_S,         \tag{2}
$$
则
$$
       \boxed{\displaystyle\widehat{\mathcal J}\le
          \max_{S\subseteq E}\mathcal J_\beta\left(G+\sum_{j\in S}Z_j\right)
          \le \mathcal J_\beta(\gamma).}                             \tag{3}
$$
$\gamma$ 是理论最优的标准化高斯。在 $\beta_G$ 时右端是零。条件 (2) 不要求同时对角化，也不限制最后的 $B_E$。特别地，只有一个编号组时，加入的高斯信号方向和协方差完全任意。由 [1802](1802_projection_entropies_for_random_arrays_with_overlapping_message_sets.md#main)，在 (2) 下即使让各数组共用任意部分的编号，也不能在熵率上得到 1801 所需的严格正余量。这是极限结论，未对任意确定数组或有限块的余量作符号判断。

## 1　从十个极小集合得到一条链

先只要求各熵有限。$h_P$ 单调次模，因为给定 $S$ 后增加 $j$ 的增量是
$$
 I\left(Z_j\,;\,P\left(G+\sum_{a\in S}Z_a+Z_j\right)\right).
$$
此处 $I$ 表示互信息。再加独立干扰使其不增。对同一增量还有 $\Delta_*\ge\Delta_X\ge\Delta_F$，其余各 $\Delta_i\le\Delta_*$，且原位 $\Delta_i\le\Delta_X$。

对负项 $P_X,P_1,\ldots,P_7$ 分别选定极小集合 $S_P$，权为 $b_X=\beta-c,\ b_i=w_i$。按下式从小到大排列分量 $j$，平手任意处理，
$$
             C_j=\sum_{P:\,j\notin S_P} b_P,\quad
             L_j=\{1,\ldots,j\},\quad
             \Delta_{P,j}=h_P(L_j)-h_P(L_{j-1}).
$$
这里已按此序重新编号。对负项用
$$
                 h_P(S_P)\ge h_P(\varnothing)+\sum_{j\in S_P}\Delta_{P,j}
$$
因为逐项添加时的前置集合是 $L_{j-1}$ 的子集。再令 $D_t=\{j:C_j\ge t\}$。将各补集 $E\setminus S_P$ 从大号向小号逐个加入，次模性给出
$$
         \sum_P b_P\varphi(E\setminus S_P)
                \ge\int_0^\infty\varphi(D_t)\,dt .                   \tag{4}
$$
确实第 $j$ 项的下界是 $C_j$ 乘以对全部更大号添加 $j$ 的增量，积分恰好给出此和。

对正项 $P_*$ 在 $0<t\le\beta$，对 $P_F$ 在 $\beta<t\le\beta+k$，都用 $E\setminus D_t$ 作为 (1) 中的候选集合。积分后由 (4) 抵消全部正项费用。这些集合是前缀，故 $\widehat{\mathcal J}$ 至多为 $\mathcal J_\beta(G)$ 加上以下各项之和，略去增量的下标 $j$，
$$
 B_j=(\beta-C_j)_+\Delta_*+
       \min(k,(\beta+k-C_j)_+)\Delta_F-\sum_{P:\,j\in S_P} b_P\Delta_P.    \tag{5}
$$
当 $C_j<\beta$，每个删去的负读数增量都不大于 $\Delta_*$，故 (5) 至多为真实目标沿链的增量。这些项连起来恰为一段前缀。$C_j\ge\beta+k$ 时 (5) 非正。中间区间若 $j\in S_X$，仅 $-(\beta-c)\Delta_X$ 就足以抵消正项，因为 $\beta-c>k$。

余下只需看 $j\notin S_X$ 且 $\beta\le C_j<\beta+k$。置 $T=\{i:j\notin S_i\},\ W=\sum_{i\in T}w_i$，则 $c\le W<1$，(5) 变成
$$
              (1-W)\Delta_F-\sum_{i\notin T}w_i\Delta_i .            \tag{6}
$$
因 $r<c,\ r+l=1,\ 3r>1$，只有三类 $T$，即两个原位、一个移后、或平移本身。所有剩余权都满足
$$
                        w_i\ge 1-W\qquad(i\notin T).                \tag{7}
$$
只要沿链相应三类 (6) 非正，(3) 的第一式就成立。这部分对高斯以外的独立增量也适用。

## 2　一个可直接检验的矩阵条件

对各行取像空间的正交坐标，仍以 $P_i,P_F$ 表示满行秩观测矩阵。给先前噪声协方差 $B=B_{L_{j-1}}$，记
$$
                  Q_i=(P_i B P_i^\top)^{-1/2}P_i ,
$$
和读数同理。只须验证三类矩阵比较
$$
       \sum_{i\notin T} w_i Q_i^\top Q_i
                         \succeq (1-W)Q_F^\top Q_F.                  \tag{8}
$$
这可以直接替代 (2)，也只需在第 1 节出现 (6) 的步骤验证。

确实，若新信号的协方差为 $A$，则 $2\Delta_i=\ln\det(I+A^{1/2}Q_i^\top Q_i A^{1/2})$。由 (7)、(8)，令 $M_i=A^{1/2}Q_i^\top Q_i A^{1/2},\ q_i=w_i/(1-W)$，有
$$
 2\Delta_F\le\ln\det(I+\sum_{i\notin T}q_i M_i)
       \le\sum_{i\notin T}\ln\det(I+q_i M_i)
       \le\sum_{i\notin T}2q_i\Delta_i .
$$
第二步对两项先提出 $I+M$，再用 $(I+M)^{-1}\preceq I$ 和 $\det(I+AB)=\det(I+BA)$，然后归纳。第三步按特征值用 $q_i\ge1$。这就证明了 (6) 非正。

若先前噪声为高斯而新信号任意，(8) 仍然足够。叠放 $\sqrt{q_i}Q_i$ 得矩阵 $Q$。由 (8)，映射 $Qx\mapsto Q_Fx$ 良定义且为收缩，在正交补补零即可。故给定各路独立标准噪声的 $Q$ 读数，作收缩再补独立高斯噪声，能模拟 $Q_F$ 读数。联合互信息至多为各路互信息之和，因为给定信号后各路独立。把一路的强度从一乘到 $q\ge1$，互信息至多乘 $q$。对 $q=a/b$，观察 $a$ 份独立噪声、强度 $1/b$ 的同一信号，正交旋转等价于一份强度 $a/b$ 和纯噪声。逐份增加时互信息增量不增，由前 $b$ 份比较得结论。实数 $q$ 用有理数从上逼近及单调性。因而单个任意信号时，(3) 的第一式给出两个端点的最大值，后一个端点本身需另行判断。

## 3　统一的协方差范围

先取 $B=I$，用 1799 的 $H$，删去 $T$ 后在首槽固定时对其余槽极小化二次型。由 [1800 第 1 节](1800_global_optimality_for_commuting_gaussian_observation_channels.md#main) 的配方，所得系数 $h_T$ 为
$$
 \begin{cases}
  1-2ra/(1-r(1-a)/(2c)), &\text{两个原位},\\
  1-w_i p_i^2/(1-w_i q_i^\top D_0^{-1}q_i), &\text{单个移后或平移}.
 \end{cases}
$$
第二行沿用该篇 $p_i,q_i,D_0$。[有理外包](../experiments/handbook_20261223/gaussian_observation_cuts_and_overlapping_messages.py)在整个参数区间分别给出
$$
       h_T/(1-W)>1.46,\qquad >2.64,\qquad >2.50
$$
顺序为两个原位、一个移后、平移。于是单位噪声时 (8) 的右端可乘 $1.46$。张量 $D_S^{-1}$ 后，由 (2) 各剩余项至多损失此因子，和读数的精度矩阵则不超过单位情形张量 $D_S^{-1}$。这证明 (8)，给出 (3) 第一式。第二式直接用 [1798](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main)。$\square$

---

<a id="english"></a>

# A submodular cut bound for Gaussian arrays with arbitrary message overlap

Use the interval and standardized coordinates of [1799](1799_a_sharp_dimension_free_hermite_gap_for_the_translation_functional.md#main), the objective of [1801](1801_equivalent_discrete_and_continuous_tests_for_the_three_positive_slots.md#main), and $h_P(S)$ of [1802](1802_projection_entropies_for_random_arrays_with_overlapping_message_sets.md#main) for independent $G,Z_1,\ldots,Z_d$. Denote the full, sum and three original joint readouts by $*,F,X$, and the seven remaining readouts by $i$ with weights $r,r,r,l,l,l,2r$. Normalizing a row affects its absolute entropy by a constant, which cancels in increments. For any monotone submodular $\varphi$ vanishing at the empty set, let $E=\{1,\ldots,d\}$ and define
$$
 \widehat h_P=\min_{S\subseteq E}\{h_P(S)+\varphi(E\setminus S)\},
 \quad \widehat{\mathcal J}=\beta\widehat h_*+k\widehat h_F
                    -(\beta-c)\widehat h_X-\sum_i w_i\widehat h_i .
$$

**Theorem.** Suppose all vectors are Gaussian and $G$ is nonsingular. For every proper subset $S$ suppose the covariance $B_S$ of $G+\sum_{j\in S}Z_j$ in standardized coordinates satisfies
$$
        I_4\otimes D_S\preceq B_S\preceq1.46\,I_4\otimes D_S
$$
with some positive definite $D_S$ depending on $S$. Then
$$
 \widehat{\mathcal J}\le\max_{S\subseteq E}
       \mathcal J_\beta\left(G+\sum_{j\in S}Z_j\right)\le\mathcal J_\beta(\gamma).
$$
The last value is zero at $\beta_G$. This permits arbitrary overlap of the message sets in 1802 and noncommuting covariances. It excludes no finite-block exception to a zero limiting objective. No bound is required on $B_E$.

**The chain.** Adding a summand gives the mutual information of that summand with the new readout. Further independent interference can only decrease it, so the ten functions are monotone submodular. For the negative terms choose minimizing sets $S_P$ and put $b_X=\beta-c,\ b_i=w_i$. Relabel the summands in increasing order of $C_j=\sum_{P:j\notin S_P}b_P$. Write $L_j=\{1,\ldots,j\}$ and $\Delta_P=h_P(L_j)-h_P(L_{j-1})$ at step $j$. Submodularity gives a lower bound on each negative entropy by its initial value plus the chain increments with $j\in S_P$. Define $D_t=\{j:C_j\ge t\}$. Adding the elements of each complement in reverse order and comparing with all larger indices gives
$$
 \sum_P b_P\varphi(E\setminus S_P)\ge\int_0^\infty\varphi(D_t)\,dt .
$$
Indeed the right side weights the reverse chain increment at $j$ by $C_j$. Use $E\setminus D_t$ as a candidate for the full readout on $(0,\beta]$ and the sum readout on $(\beta,\beta+k]$. Integration cancels their costs. The upper bound on the objective is its initial value plus the sum of
$$
  (\beta-C_j)_+\Delta_*+\min(k,(\beta+k-C_j)_+)\Delta_F
                             -\sum_{P:j\in S_P}b_P\Delta_P .
$$
For $C_j<\beta$ this is bounded above by the actual objective increment since every readout increment is at most $\Delta_*$. These indices form a prefix. For $C_j\ge\beta+k$ it is nonpositive. In the middle range with $j\in S_X$ use $\beta-c>k$ and $\Delta_X\ge\Delta_F$. Otherwise let $T=\{i:j\notin S_i\}, W=\sum_{i\in T}w_i$. The term is
$$
                 (1-W)\Delta_F-\sum_{i\notin T} w_i\Delta_i .
$$
Here $c\le W<1$, so $T$ consists of two originals, one translated readout, or the translation itself. In each case $w_i\ge1-W$ for every remaining index. The argument to this point needs only the stated entropy properties.

**Observation matrices.** For the current noise covariance $B=B_{L_{j-1}}$ and full row rank readout matrices $P_i$, set $Q_i=(P_i B P_i^\top)^{-1/2}P_i$, and similarly for $F$. It suffices to check
$$
          \sum_{i\notin T} w_i Q_i^\top Q_i\succeq(1-W)Q_F^\top Q_F .
$$
Indeed for signal covariance $A$ write $M_i=A^{1/2}Q_i^\top Q_i A^{1/2}$ and $q_i=w_i/(1-W)\ge1$. Then
$$
 2\Delta_F\le\ln\det(I+\sum_{i\notin T}q_iM_i)
  \le\sum_{i\notin T}\ln\det(I+q_iM_i)\le\sum_{i\notin T}2q_i\Delta_i .
$$
The middle inequality follows by factoring out one positive definite $I+M$, using its inverse bounded by identity and the cyclic determinant identity. The last follows eigenvalue by eigenvalue. This proves the first bound once the matrix comparisons hold at the relevant steps.

With Gaussian noise the same comparison works for an arbitrary new signal. Stack $\sqrt{q_i}Q_i$ as $Q$. Then $Qx\mapsto Q_Fx$ extends to a contraction. Apply it to the stacked observations with independent standard noises and restore the missing noise by an independent Gaussian. Conditional independence bounds the joint information by the sum of the separate informations. Scaling intensity by $q\ge1$ increases information by at most a factor $q$. For $q=a/b$ take $a$ observations of intensity $1/b$ with independent noises. A rotation leaves one observation of intensity $a/b$ and pure noise. Successive increments decrease, so comparison with the first $b$ observations suffices. Approximate real $q$ from above. For a single arbitrary signal this gives the first bound by the maximum of the two endpoint objectives, with the second endpoint requiring separate analysis.

**Uniform comparison.** For $B=I$ the minimum of the remaining quadratic form with unit first slot is given by the square completions in [1800](1800_global_optimality_for_commuting_gaussian_observation_channels.md#main). For two originals removed this minimum is $1-2ra/(1-r(1-a)/(2c))$. For a singleton removed it is $1-w_i p_i^2/(1-w_i q_i^\top D_0^{-1}q_i)$ in that note's notation. The [rational bounds](../experiments/handbook_20261223/gaussian_observation_cuts_and_overlapping_messages.py) divided by $1-W$ exceed $1.46,2.64,2.50$ for the three cases in order. Tensor with $D_S^{-1}$ and use the covariance hypothesis. The remaining observations lose at most the factor $1.46$, while the sum precision is bounded above by the tensorized identity case. This proves the required comparisons. Apply [1798](1798_the_gaussian_threshold_is_unchanged_for_arbitrary_vector_blocks.md#main) for the last inequality. $\square$
