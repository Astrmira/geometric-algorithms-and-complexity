# 1334　局部标架逐次拼接时，误差只随路长线性累积

2026-12-24 UTC · 手册第 2 问 · [七点高度下界](1333_a_hereditary_height_obstruction_and_exact_incidence_saving_near_the_early_points.md#height) · [近似代数模型](1310_two_sided_local_algebraic_approximation_for_nearly_incident_real_flags.md#main) · [局部正则根](1308_subpower_logarithmic_counts_of_real_projective_realizations_and_approximate_models.md#rank) · [English proof](#english)

<a id="main"></a>

## 1　局部标架及相邻条件

用 1333 的点列、$\tau,H_-,\rho,B=2n/\omega$。设每个局部表 $j$ 使用一个标号子集 $S_j$，有一个实际矩阵 $A_j\in{\rm GL}_3(\mathbb R)$。其近似点列 $q_{jv}$ 在某个数域 $K_j$ 上给出，$h(q_{jv})\le h$，$h\ge1$。以下矩阵范数可取最大行和，向量用最大范数。取 $U\ge 2n$ 满足
$$
 \|A_j\|,\|A_j^{-1}\|\le U,\quad
  q_{jv}=[A_j p_v+e_{jv}],\quad \|e_{jv}\|\le U\tau,\qquad
                      U\le B^{\log^C(2m)}                         \tag{1}
$$
对某个固定的 $C$，其中 $p_v=(x_v,Y_v,1)^\top$。式 (1) 允许改变代表向量，所用代表无须在数域内。若知道局部标架中归一坐标误差至多 $U_0\tau$，且矩阵、逆的范数不超过 $U_0$，则乘回实际归一分量即可取 $U=O(n U_0^2)$，适当增大 $C$。

两表相邻指它们共享四个标号，原点列中这四点的每个三阶子式模至少 $1/U$。可用不同四点处理不同的边。取任一根表，考虑长度不超过 $r\le m^{10}$ 的图路。设每条所用路中各域的合成域次数不超过 $d$，不同路可以用不同的域。

**定理。** 若根的这些路所达各表覆盖的**不同标号**至少有 $m^{2+\delta}$ 个，$\delta>0$ 固定，则
$$
                         d^7 (1+r)h\ \ge\ m^{1-o(1)} .            \tag{2}
$$
若全部所用域都在同一个次数为 $D$ 的域内，左侧可换成 $D(1+r)h$。尤其当 $D,h=m^{o(1)}$，任一根在 $m^{1-\epsilon}$ 步内至多触及 $m^{2+o(1)}$ 个不同标号，$\epsilon>0$ 固定。

<a id="proof"></a>

## 2　回到实际原坐标再估计乘积

对四个代表向量 $P=(p_1,\ldots,p_4)$，令
$$
            F(P)=[p_1,p_2,p_3]\,
              \operatorname{diag}\big([p_1,p_2,p_3]^{-1}p_4\big).
$$
方括号带逗号时是列矩阵。此矩阵把标准标架变到给定四点。前三列任意重标不改 $F$，第四列重标只乘一个全局标量。且 $F(AP)=A F(P)$。

对相邻两表 $i,j$，用同一顺序的四点，取射影转移
$$
                     R_{ij}=F(Q_i) F(Q_j)^{-1}.
$$
用代数代表计算，$R_{ij}$ 可在 $K_iK_j$ 内表示，射影矩阵高度至多 $O(h)$。这从固定次数的齐次子式公式得到，矩阵高度按九个分量的射影高度计。用 (1) 的代表计算则给同一射影转移的另一实矩阵代表 $\widehat R_{ij}$，满足
$$
        A_i^{-1}\widehat R_{ij}A_j=\mathrm{Id}+E_{ij},
                  \qquad \|E_{ij}\|\le U^{C_0}\tau               \tag{3}
$$
且 $C_0$ 绝对。确实将两份四点都拉回原坐标，误差至多 $U^2\tau$，原四个子式模都至少 $1/U$，各分量为 $O(n)$。由 Cramer 公式，$F$ 和逆的范数及一阶导数有固定次 $U$ 幂界，邻近矩阵也都可逆。用 1311 式 (3) 可知所需扰动界均成立。

从 $i_0$ 到 $i_s$ 的一条路，乘上 $s$ 份 (3)，所有中间的 $A_j$ 与逆完全消掉。结果在原坐标中到恒等的距离至多
$$
               (1+U^{C_0}\tau)^s-1\le 2sU^{C_0}\tau .
$$
对终点表中任意点，先按这条路上的转移送回根，再用 $A_{i_0}^{-1}$，由 (1) 得到 $p_v+O((1+s) U^{C_0+3}\tau)$ 的一个代表向量。因此在原平面除以末分量所得仿射误差至多 $(1+s)U^{C_0+6}\tau$，小于 $\rho$。最后一步同时使用 1311 式 (3) 中压过任意固定对数幂的性质与 $s\le m^{10}$。没有 $U^s$ 的损失。

<a id="cost"></a>

## 3　次数与高度分别计算

改用域内代表向量。矩阵积的射影高度至多各因子之和加每次相乘的绝对常数，矩阵乘点同样成立。在根图中所还原每点的高度至多 $O((1+r)h)$，各自在所选路径的域内。同一个标号可任取一路还原。它们在原坐标中构成允许的扰动，经同一个 $A_{i_0}$ 便是上述代数点。

用 1333 第 2 节选至多七个点，在这七条路的合成域内应用其引理 2。该域次数至多 $d^7$，若已给同一个域则直接用其次数。得 (2)。这里还原点若有重合也无妨，1333 的七点引理中只需所选四个标架子式与另一个三阶子式不为零。$\square$

这给出一条对拼接方案的必要条件。四点共享只是其中一种可验证的转移条件，尚未证明 1310 所得小表存在足够多这种重叠。若不同路径都用独立数域，(2) 中的 $d$ 必须计入每条路径上域次数累乘的可能性。

<a id="english"></a>

## English proof

Use the points of 1333. Let charts indexed by $j$ obey (1), with projective point heights at most $h\ge1$ in fields $K_j$. Adjacent charts share an ordered frame of four original points with all minors of magnitude at least $1/U$. From one root follow paths of length at most $r\le m^{10}$ whose individual compositum degrees are at most $d$. If the charts reached cover at least $m^{2+\delta}$ labels for fixed $\delta>0$, then (2) holds. A single common degree-$D$ field allows $D$ in place of $d^7$.

The matrix $F$ of Section 2 is independent of scaling the first three vectors and scales linearly with the fourth. It commutes with a common linear change of frame. The transfer $F(Q_i)F(Q_j)^{-1}$ thus has projective height $O(h)$ over $K_iK_j$. In the representatives of (1), pull both frames back to the original coordinates. Their errors are at most $U^2\tau$. By the lower bound on the minors, Cramer's rule gives fixed powers of $U$ for all relevant norms and first derivatives on this neighborhood. Hence (3). Along a path, all intermediate actual changes of frame cancel. The product in the original coordinates differs from the identity by at most $(1+U^{C_0}\tau)^s-1\le 2sU^{C_0}\tau$. Applied to an endpoint point and normalized in the original affine chart, it gives an error at most $(1+s)U^{C_0+6}\tau<\rho$ by (3) of 1311.

In the algebraic representatives, matrix products add projective heights up to an absolute constant per factor. In the root chart each recovered point has height $O((1+r)h)$ in its path field. Choose one path per label. The seven labels of 1333 together need degree at most $d^7$, or $D$ in a common field. Applying its height lower bound gives the result. Four-point overlap of enough charts has not been proved. $\square$
