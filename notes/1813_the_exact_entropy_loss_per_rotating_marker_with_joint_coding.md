# 1813　允许轮换标记跨层联合编码，每层仍须支付一次二元熵

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [带权交叠](1812_a_weighted_intersection_count_for_dependent_translation_labels.md#main) · [截断盒](1779_a_truncated_cube_for_one_rotating_positive_slot.md#main) · [平面下界](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main) · [核验](../experiments/handbook_20261223/weighted_intersections_for_rotating_markers.py) · [English proof](#english)

<a id="main"></a>

本篇限定轮换标记部分。设 $0<r<1/2,\ \lambda=1-r,\ \mathcal E=-r\ln r-\lambda\ln\lambda$。在 1811 中 $\lambda=\beta_G/3$。第 $i$ 层有至多 $m_i$ 个标签，指定一个特殊槽 $a(i)\in\{1,2,3\}$。标签的群元素逐层相加给出这个标记的唯一平移。以 $J_j$ 表示槽 $j$ 特殊时的全部标签串，$X_j$ 表示其元素之和，$J=(J_j)_j,\ X=\sum_j X_j$。取任意有限记录集 $(W,J)$，$W=(W_1,W_2,W_3)$，允许任意删边和跨层、跨槽依赖。要求

* 负号槽存全部标签，位置数记为 $N=|\{J\}|$。平移后只剩一个值。
* 正号槽 $j$ 原位存 $(W_j,J_{\ne j})$，移后存 $B_j=W_j-X_j$，对应值数为 $A_j,C_j$。这适用于各层用独立坐标、槽值为 $W_j+X-X_j$ 且能读回原位数据的情形。
* 外推码 $\sum_j(W_j+X_j)$ 单射。以下证明只要求三元组 $(W_j+X_j)_j$ 单射。

对前 $g$ 层收费，可以另有更高的末层。记 $N_i$ 为删掉前 $i$ 个标签后所剩不同串数，$K_i=\prod_{k<i,\ a(k)=a(i)}m_k$。假设有固定 $a>0,c>1$ 使除固定多个首层外
$$
        \ln(N/N_i)-\sum_{k<i}\ln m_k-2\ln K_i\ge6L_i,\quad
                        L_i\ge a c^i,\qquad i\le g .                \tag{1}
$$

**定理。** 若记录数为 $S$，则
$$
 \boxed{\displaystyle
 \ln\frac{N^{1-2r}\prod_{j=1}^3 A_j^r C_j^\lambda}{S}
                   \ \ge\ g\mathcal E-O(1).}                         \tag{2}
$$
在 1811 的轮换尺寸下，独立截断盒使两边只差常数。故在给定的槽读数和前缀节省条件下，把各层改成联合选词也无法降低三重对数幂次中的 $\mathcal E/\ln\bar\tau$。这不限制改用其它读数、平移或增长倍率的构造。

## 1　从三槽分出可用的歧义预算

记录均匀取样。写 $T(V)=\sum_j H(V_j)-H(V)$，条件版同样定义。设
$$
 \begin{gathered}
 D_*=\ln N-H(J),\quad V_j=(W_j,J_j),\quad
 \Gamma=\sum_j H(J_{\ne j})-2H(J),\\
 D=(1-2r)H(J)+\sum_j[rH(W_j,J_{\ne j})+\lambda H(B_j)]-H(W,J),\\
 Q_j(P)=r I(J_j;W_j\mid P)+\lambda I(J_j;B_j\mid P).
 \end{gathered}
$$
式 (2) 左侧至少是 $D+(1-2r)D_*$。因给定 $J$ 后 $W_j$ 与 $B_j$ 等价，直接展开有
$$
 D=r\Gamma+T(W\mid J)+
          \sum_j[r I(J_j;W_j\mid J_{\ne j})+\lambda I(J;B_j)].         \tag{3}
$$
并且 $2\Gamma-T(J)=\sum_j I(J_k;J_l\mid J_j)\ge0$，其中 $\{j,k,l\}=\{1,2,3\}$，故 $\sum_j I(J_j;J_{\ne j})=\Gamma+T(J)\le3\Gamma$。

取 $s=1/4$。式 (3) 中 $W_j$ 的互信息抽出 $s$ 比例改成无条件，损失至多 $sr\sum I(J_j;J_{\ne j})$。对 $B_j$ 项，$1-s$ 比例先读 $J_{\ne j}$，剩余比例先读 $J_j$。于是
$$
 \begin{aligned}
 D&\ge\sum_j[(1-s)Q_j(J_{\ne j})+sQ_j(\varnothing)]\\
  &\quad+r\Gamma/4+T(W\mid J)+s\lambda\sum_j I(J_{\ne j};B_j\mid J_j)\\
  &\ge\sum_j[(1-s)Q_j(J_{\ne j})+sQ_j(\varnothing)]+(r/8)T(V).
                                                                    \tag{4}
 \end{aligned}
$$
最后用 $T(V)=T(J)+T(W\mid J)+\sum_j I(J_{\ne j};B_j\mid J_j)$。若 $F_j=W_j+X_j$，$d_j=H(V_j\mid F_j)$，由联合单射，
$$
             \sum_j d_j=T(V)-T((F_j)_j)\le T(V).                      \tag{5}
$$
因此允许任一槽单独的码有许多原像。

## 2　检查每个标签的条件概率

对每个 $Q_j$ 使用 1812 第 3 节，两种旁信息分别为空和其它两槽的标签。读到第 $i$ 层时，已读信息 $P$ 还包括该槽的所有更高标签。更低的同槽标签有至多 $K_i$ 种。给定 $P$ 时可以去掉高层位移，1812 中的条件歧义至多 $d_j$。

称当前标签过重，若其给定 $P$ 的概率大于 $e^{-5L_i}/K_i^2$。固定全部更高层标签及全部更低层标签后，$P$ 已固定，过重取值不超过 $e^{5L_i}K_i^2$ 种。因此含过重取值的全标签串至多
$$
     N_i\left(\prod_{k<i}m_k\right)e^{5L_i}K_i^2\le N e^{-L_i}.
$$
实际标签律相对支持集上均匀律的相对熵为 $D_*$。只看是否过重，即得 $z_i L_i\le D_*+\ln 2$。这验证了 1812 式 (3)，无需标签均匀或独立。

两种 $Q_j$ 均至少为 $g_j\mathcal E-O(1)-\eta(D_*+d_j)$，$g_j$ 数该槽前 $g$ 层内的特殊次数。取 $3\eta<1-2r$ 且 $\eta<r/8$。代入 (4)，利用 (5) 与负号槽余量即可吸收全部误差，得 (2)。$\square$

## 3　常数的可达性

1811 的独立盒满足 $N/N_i=\prod_{k\le i}m_k$，$\ln K_i\le(\ln m_i)/(2.28^3-1)+O(1)$，故 (1) 可用 $L_i=(\ln m_i)/10$。每个特殊盒在 (2) 左侧给出
$$
            \ln(m_i A_{m_i}^r B_{m_i}^\lambda/D_{m_i})
                  =\mathcal E+O_r(1/m_i)
$$
由 1779 式 (1) 得到。这里另两个正号槽各给 $m_i^r$，恰与负号槽幂次合成 $m_i$。误差总和有界，末层三个盒也只加常数。原位和移后位置的这些权重来自 1808 的固定权，平移唯一时不产生条件平移熵。于是对这部分费用得到两侧相差 $O(1)$ 的结果。

---

<a id="english"></a>

# 1813. The exact per-level entropy cost of jointly coded rotating markers

Fix $0<r<1/2$, $\lambda=1-r$ and $\mathcal E=-r\ln r-\lambda\ln\lambda$. At level $i$ there are at most $m_i$ labels and one special slot $a(i)$. Let $J_j$ collect all labels at levels special to slot $j$, $X_j$ be the sum of their group elements and $J=(J_j)_j$. On any set of $S$ records $(W,J)$ assume that $(W_j+X_j)_j$ is injective. Each marker record has the unique shift $\sum_j X_j$. Let
$$
 N=|\{J\}|,\qquad A_j=|\{(W_j,J_{\ne j})\}|,\qquad C_j=|\{B_j=W_j-X_j\}|.
$$
These are the negative original count and the three positive original and shifted counts. The shifted negative count is one. Write $N_i$ for the number of label strings remaining after erasing the first $i$ entries and $K_i=\prod_{k<i,\ a(k)=a(i)}m_k$. For charged levels $i\le g$ except a fixed initial segment assume
$$
 \ln(N/N_i)-\sum_{k<i}\ln m_k-2\ln K_i\ge6 L_i,\qquad
                 L_i\ge a c^i,\quad a>0,\quad c>1.
$$
Extra higher levels are allowed. Then
$$
           \ln\left(N^{1-2r}\prod_j A_j^r C_j^\lambda/S\right)
                      \ge g\mathcal E-O(1).
$$

**Proof.** Use the uniform record law and write $T(V)=\sum H(V_j)-H(V)$. Put $D_*=\ln N-H(J)$, $V_j=(W_j,J_j)$, $\Gamma=\sum H(J_{\ne j})-2H(J)$ and $Q_j(P)=r I(J_j;W_j\mid P)+\lambda I(J_j;B_j\mid P)$. Replacing log counts by entropies bounds the left side below by $(1-2r)D_*+D$, where expanding gives
$$
 D=r\Gamma+T(W\mid J)+\sum_j[r I(J_j;W_j\mid J_{\ne j})+\lambda I(J;B_j)].
$$
Twice $\Gamma$ minus $T(J)$ is the sum of the three conditional mutual informations of pairs given the third entry. Hence $\sum I(J_j;J_{\ne j})=\Gamma+T(J)\le3\Gamma$. Take $s=1/4$. Removing the conditioning on a fraction $s$ of the $W_j$ terms costs at most $3sr\Gamma$. In the $B_j$ terms read $J_j$ first on that fraction and $J_{\ne j}$ first on the rest. The remainder above the weighted $Q_j$ terms is at least
$$
 r\Gamma/4+T(W\mid J)+s\lambda\sum_j I(J_{\ne j};B_j\mid J_j)\ge (r/8) T(V).
$$
Indeed $T(V)=T(J)+T(W\mid J)+\sum I(J_{\ne j};B_j\mid J_j)$. With $F_j=W_j+X_j$, joint injectivity gives $\sum d_j=T(V)-T((F_j)_j)\le T(V)$ for $d_j=H(V_j\mid F_j)$.

Apply [1812](1812_a_weighted_intersection_count_for_dependent_translation_labels.md#english) to each slot with side information empty or $J_{\ne j}$. At level $i$ include the higher labels of this slot in $P$. The remaining smaller labels have at most $K_i$ values. Higher shifts are known and the conditional code ambiguity is at most $d_j$. Fix all labels other than the current one. This fixes $P$, so at most $e^{5L_i}K_i^2$ current values have conditional probability above $e^{-5L_i}/K_i^2$. In total these heavy events occupy at most $N_i(\prod_{k<i}m_k)e^{5L_i}K_i^2\le N e^{-L_i}$ label strings. Projecting the relative entropy $D_*$ from the uniform law on the support to the heavy event gives $z_i L_i\le D_*+\ln 2$.

Both $Q_j$ are therefore at least $g_j\mathcal E-O(1)-\eta(D_*+d_j)$, with $g_j$ counting the charged levels of this slot. Sum with weights $1-s,s$ and choose $3\eta<1-2r$, $\eta<r/8$. The two remainders absorb the errors.

In [1811](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#english), the independent boxes satisfy $N/N_i=\prod_{k\le i}m_k$ and $\ln K_i\le(\ln m_i)/(2.28^3-1)+O(1)$, so $L_i=(\ln m_i)/10$ works. Each [truncated box](1779_a_truncated_cube_for_one_rotating_positive_slot.md#english) contributes $\ln(m_i A_{m_i}^r B_{m_i}^{\lambda}/D_{m_i})=\mathcal E+O_r(1/m_i)$. These errors sum to a bounded amount and the three terminal boxes cost $O(1)$. This establishes sharpness up to an additive constant for these readouts and prefix savings. It leaves open different shifts, readouts and growth rates. $\square$
