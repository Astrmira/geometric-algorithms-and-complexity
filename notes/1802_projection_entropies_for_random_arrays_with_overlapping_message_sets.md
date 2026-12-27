# 1802　多个随机数组共用任意部分编号时，各个线性读数的熵率

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [连续检验](1801_equivalent_discrete_and_continuous_tests_for_the_three_positive_slots.md#main) · [加权比较](1803_a_submodular_cut_bound_for_gaussian_arrays_with_arbitrary_message_overlap.md#main) · [有限核验](../experiments/handbook_20261223/gaussian_observation_cuts_and_overlapping_messages.py) · [English proof](#english)

<a id="main"></a>

以下均取自然对数。固定独立随机向量 $G,Z_1,\ldots,Z_d$，给每个 $j$ 指定一组非空编号 $A_j\subseteq\{1,\ldots,L\}$，允许重复、交叠和包含。对每个编号 $b$ 取速率 $R_b\ge0$。在块长 $n$ 下，编号 $I_b$ 独立均匀取 $M_b=\lceil e^{nR_b}\rceil$ 个值。第 $j$ 个随机数组 $C_j$ 的每一格独立存放一个 $Z_j$ 的 $n$ 次独立样本，所有数组之间也独立。整份数组记为 $C$，构造
$$
                 Y_n=G^n+\sum_{j=1}^d C_j[(I_b)_{b\in A_j}],
$$
其中 $G^n$ 的各项及所有编号与数组独立。对实现的数组 $C$，只重新抽编号和 $G^n$，记读数 $P$ 逐字作用后的熵为 $h_{P,n}(C)$。

**定理。** 固定有限多个线性读数，设每个
$$
     h_P(S)=h\left(P\left(G+\sum_{j\in S}Z_j\right)\right),\qquad
                    S\subseteq E=\{1,\ldots,d\}
$$
均有密度且熵有限。也可统一用离散版本和有限熵。在 $n\to\infty$ 时同时有
$$
 \boxed{\displaystyle
 \frac{h_{P,n}(C)}n\ \longrightarrow\
 \widehat h_P=\min_{S\subseteq E}\big[h_P(S)+\varphi(E\setminus S)\big],
 \qquad \varphi(T)=\sum_{b\in\bigcup_{j\in T}A_j}R_b .}              \tag{1}
$$
收敛在数组随机性下取 $L^1$，故也能选定一列确定数组。$\varphi$ 单调、次模且 $\varphi(\varnothing)=0$。这里既有完全独立编号，也包括依次叠加和相互交叠的情形。各读数在 (1) 可以选择不同的极小集合。

## 1　先按编号计算

记 $D$ 为一组编号，$S(D)=\{j:A_j\not\subseteq D\}$，$r_n(D)=\sum_{b\in D}\ln M_b/n$。给定 $D$ 上的编号后，$S(D)$ 以外的各项都是已知平移。在剩余读数上用单字密度 $p_{S(D)}$ 的乘积作参考，得到
$$
 \frac{h_{P,n}(C)}n
 \le r_n(D)+\mathbb E\left[
  -\frac1n\ln p_{S(D)}^{\otimes n}
        \left(P\left(G^n+\sum_{j\in S(D)}C_j[I_{A_j}]\right)\right)
                                                            \ \middle|\ C\right].
$$
由条件互信息不超过所给编号的熵以及交叉熵上界得到。对数组也取平均时，被积量是 $n$ 个独立可积量的平均，故在 $L^1$ 中趋于 $h_P(S(D))$。条件期望为收缩，所以上界超出相应极限的正部期望趋于零。

反向，记 $p_C$ 为给定数组的全读数密度。固定实际编号、选中的格子和噪声，在实际输出 $y$ 处对尚未使用的格子取平均。把混合密度中的候选编号按与实际编号相同的完整坐标集 $D$ 分组。候选项恰在 $A_j\subseteq D$ 时复用已知格子，否则使用独立新格子。这组的混合权至多 $e^{-nr_n(D)}$，于是
$$
 \mathbb E[p_C(y)\mid\text{实际编号、已选格子、噪声}]
  \le\sum_D e^{-nr_n(D)}
       p_{S(D)}^{\otimes n}\left(y-\sum_{j\notin S(D)}P C_j[I_{A_j}]\right).
$$
每个候选的期望单独计算即可。对负对数用 Jensen 不等式，右侧和的负对数至少为各项负对数的最小值减 $L\ln2$。代入实际输出后，各负对数除以 $n$ 分别在 $L^1$ 中趋于 $\sum_{b\in D}R_b+h_P(S(D))$。集合个数固定，取最小仍收敛，得到期望下界。与上界正部的控制合并即得 $L^1$ 收敛。

将编号极小值改成 (1)，一方面取 $S=S(D)$ 有 $\varphi(E\setminus S)\le\sum_{b\in D}R_b$。另一方面给定 $S$，令 $D=\bigcup_{j\notin S}A_j$，则 $S(D)\subseteq S$。独立相加不减熵，故两个极小值相等。次模性由逐个编号是否被覆盖的指示函数相加得到。$\square$

## 2　用于第二问

对 1801 式 (1) 中的十个熵分别代入 (1)。若所得目标严格为正，由同时收敛可选一个充分大而有限的块长和一份数组，使真实目标严格为正。对连续律由 1801 返回有限整数表。若噪声和数组都取有限离散支撑，则可以直接用同一整数编码处理整数向量。所得是充分判据。当极限为零时，本定理不排除有限块的严格余量。

---

<a id="english"></a>

# Projection entropies for random arrays with overlapping message sets

Fix independent vectors $G,Z_1,\ldots,Z_d$ and nonempty subsets $A_j$ of $L$ message labels. Message $b$ is independently uniform on $M_b=\lceil\exp(nR_b)\rceil$ choices. The entries of array $C_j$ are indexed by the tuple of messages in $A_j$, each entry an independent sample from the $n$-fold product law of $Z_j$. All arrays, messages and noise $G^n$ are independent. For a realized array collection $C$, let $h_{P,n}(C)$ denote the entropy of the componentwise linear readout $P$ of
$$
             G^n+\sum_j C_j[I_{A_j}]
$$
under fresh messages and noise. Use natural logarithms and assume the single-letter outputs below have densities and finite entropies. The finite entropy discrete case works as well.

**Theorem.** For finitely many readouts simultaneously, with $E=\{1,\ldots,d\}$,
$$
 \frac{h_{P,n}(C)}n\longrightarrow
 \widehat h_P=\min_{S\subseteq E}[h_P(S)+\varphi(E\setminus S)],
 \quad h_P(S)=h\left(P\left(G+\sum_{j\in S}Z_j\right)\right),
 \quad\varphi(T)=\sum_{b\in\bigcup_{j\in T}A_j}R_b.
$$
Convergence holds in $L^1$ over the arrays. The cost is monotone submodular and vanishes at the empty set.

**Proof.** For a message subset $D$ put $S(D)=\{j:A_j\not\subseteq D\}$ and $r_n(D)=\sum_{b\in D}\ln M_b/n$. Revealing these messages costs at most $nr_n(D)$ and makes the other summands outside $S(D)$ known translations. Bound the remaining conditional entropy by cross entropy against the product of the single-letter densities $p_{S(D)}$. After averaging over the arrays, the normalized negative log reference density of the residual output is an average of independent identically distributed integrable variables. It converges in $L^1$ to $h_P(S(D))$, as does its expectation conditional on the arrays. This controls the expected positive part above each proposed upper bound.

For the reverse bound, let $p_C$ be the mixture density given the arrays. Fix the actual messages, selected entries and noise, and evaluate at the actual output $y$. Group candidate messages by the exact set $D$ of coordinates agreeing with the actual messages. Each candidate reuses precisely the arrays outside $S(D)$ and otherwise takes fresh independent entries. Its group has weight at most $\exp(-nr_n(D))$. Averaging only unused entries gives
$$
 \mathbb E[p_C(y)\mid\text{messages, selected entries and noise}]
 \le\sum_D e^{-nr_n(D)}
       p_{S(D)}^{\otimes n}\left(y-\sum_{j\notin S(D)}P C_j[I_{A_j}]\right).
$$
Jensen for the negative logarithm and the bound by the largest term times $2^L$ give an expected lower bound using the minimum normalized negative log term, less $L\ln2/n$. Each term converges in $L^1$ to $\sum_{b\in D}R_b+h_P(S(D))$. The finite minimum also converges. Together with the upper positive-part estimate this proves $L^1$ convergence.

For $S=S(D)$ the coverage cost is at most the cost of $D$. Conversely take $D=\bigcup_{j\notin S}A_j$, so $S(D)\subseteq S$. Adding independent summands cannot decrease entropy. Thus the two minima agree. Submodularity follows by adding individual coverage indicators. $\square$

A strictly positive limiting objective in 1801 yields a fixed finite block with a strictly positive objective. The continuous-to-integer reduction there then applies. A zero limit leaves open the possibility of strict finite-block gains.
