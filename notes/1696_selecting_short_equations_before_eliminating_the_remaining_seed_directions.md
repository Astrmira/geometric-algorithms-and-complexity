# 1696　先选短方程再消去余下方向，二重对数降到平方根

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [上界归约](1694_one_double_and_one_triple_logarithm_in_the_planar_weak_net_bound.md#main) · [局部数值秩](1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md#main) · [生成成本](1692_quadratic_inverse_degree_cost_without_logarithms_in_secant_graphs.md#main) · [消元](1687_anchoring_the_large_table_after_a_short_seed_construction.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 对任意有限支撑平面概率和全体凸集，令 $R\ge2$，$T=\lceil\log_2(2R)\rceil$，$b=\log(2T),\ c=1+\log(2+b)$。弱 $1/R$-网大小可取
$$
                \boxed{O\!\left(R^{3/2}\sqrt{b/T}\,c^{3/2}\right).}      \tag{1}
$$
特别地，只用二重对数时，任一固定指数 $1/2+\epsilon$ 都够。尚未降低 $R$ 的主幂。

在 1694 式 (3) 改用
$$
                 z=\frac{\eta\sqrt T}{\sqrt b\,c^{3/2}}                  \tag{2}
$$
即可。该篇第 1 至 4 节直到式 (7) 都适用，因仅需 $1\le z\le\sqrt T$。仍有 $\Delta=c_2 z^{-2/3}$，记 $M=\Delta^{-3}$。困难在代数模型的估计。以往把每个种子变量都按生成整张表的最长清单计费。下面利用小图上的旗方程，区分两种次数。

## 1　生成清单从哪些小图起步

取 1692 式 (4) 第二行的构造。其外层是 1686 定理 2 的嵌套切分，在最底块上用 1690 定理 1 的改进版。进入该调用时顶点数 $n_0\le C T_0^3$，$T_0=(C'/\Delta)^{1000}$，传入的度数下界为 $c'\Delta T_0$。因此 $n_0=T^{O(1)}$，$Z=\log_2(2n_0)=O(b)$，$Y=\log_2(2Z)=O(c)$。

在 1690 的递归中，记录所有直接调用 1692 定理 1 的终端图，也包括度数有界直接全取的情形。记它们的顶点数及最小度下界为 $v_i,d_i$，不足一时用一（去孤点）。有
$$
          d_i\le C Z,\qquad \sum_i v_i/d_i^3\le C M .                \tag{3}
$$
确实基本情形取返回图的度下界，至少为输入下界一半。沿大子块走到底时，由 1690 式 (4)、(5)，终端度下界为常数倍 $t_0$，大小至多常数乘本次调用的归一费用再乘 $t_0^3$。若从小子块重启，1690 式 (6) 给出返回集的归一费用之和至多为本次的一半。故 (3) 由归纳成立。各终端图在原图顶点上互不交，因为每次重启取的返回集不交，每个返回图的生成都在其自身内进行。

于是总种子数 $S\le C M b$，总轮数 $h\le C b c^2$。取每个终端图的内部生成轮数上界为
$$
                   h_0=O(c(1+\log(2+c)))=O(c^2).                  \tag{4}
$$
各终端图完全从各自种子生成，先将这部分清单固定，再同时生成其余顶点。四个标架点如在其中，一律改用已知常数。

## 2　少数方向才要长清单

沿 1687 取实际四点标架、固定最大分量图及归一化生成映射 $\Psi$。设 $r\le2S$ 为自由种子坐标数，$s^0$ 为实际种子，$f$ 为整表旗方程，$g=f\circ\Psi$，$g_{\rm loc}$ 为所有终端图内部旗对应的部分。写 $\mathcal B=16m^6/\xi$。以下 $T^{O(1)}$ 的常数与 $\eta$ 无关。1694 合并后的误差记为 $\tau'\le4\min(1,H_-)e^{-G/2}$。有
$$
                   T^{O(1)}\log\mathcal B=o(G) .                    \tag{5}
$$

1687 第 2、3 节仍给出整表 $Dg(s^0)$ 的最小奇异值至少 $\mathcal B^{-T^{O(1)}}$，一二阶导数至多 $\mathcal B^{T^{O(1)}}$，初始残差至多 $\mathcal B^{T^{O(1)}}\tau'$。断言存在 $\mu=\mathcal B^{-T^{C_0}}$，使 $Dg_{\rm loc}(s^0)$ 小于 $\mu$ 的奇异值至多有
$$
                              r_1\le C M c,                       \tag{6}
$$
计入右核。

对所有这些右奇异向量的张成空间，施加 $D\Psi(s^0)$ 并限制到终端顶点。这个映射保留了全部自由种子坐标，欧氏范数不减。所得子空间上的终端旗微分范数至多为输入范数的 $\mu$ 倍。每个顶点的两个自由坐标在旗微分中的系数，是对侧向量删掉该顶点所固定分量位置后的两个分量。标架点也可补入两个恒零的变化量。同端任意两个系数行的行列式模至少 $\mathcal B^{-O(1)}$，由 1687 式 (3) 后的楔积和最大分量估计。更具体地，原仿射图上两邻居的楔积由 $\xi$ 控制，近关联保证叉积方向接近共同顶点。标架正逆条件数为 $\mathcal B^{O(1)}$，最大分量归一后对应的叉积分量仍有此下界。改在 $\Psi(s^0)$ 处取微分只改变 $\mathcal B^{T^{O(1)}}\tau'$，由 (5) 可略。

终端微分是分块对角的，因 $v_i\le n_0=T^{O(1)}$，可统一选充分大的 $C_0$ 应用 1695。度数有界的块直接计变量。按奇异值的极小极大原理及 (3)，小奇异值个数至多
$$
                  C\sum_i (v_i/d_i^3)\log(2+d_i)\le CM c .
$$
这个计数用于整个分块矩阵，再用于种子方向的像，无须把该像逐块投影后仍满足小值条件。故得 (6)。

先从 $Dg_{\rm loc}$ 选 $r-r_1$ 个独立行，再从 $Dg$ 补到 $r$ 行。可以使方阵逆范数至多 $\mathcal B^{T^{O(1)}}$。事实上前一步在所选行的正交补上仍有一个单位方向与先前行正交，且属于奇异值至少 $\mu$ 的右子空间。必有行在此方向上模至少 $\mu$ 除以行数平方根。后一步用整表下界同理。把这些距离相乘，再用 $r=T^{O(1)}$ 和行范数上界即可。若 $r=0$ 直接用清单。

如 1687 第 3 节，在这个方阵上用压缩映射得到局部正则根，模型在原图内位移至多 $\mathcal B^{T^{O(1)}}\tau'\le H_-e^{-G/3}$。这里扩大了位移估计的指数，(5) 正是容许这一点的精度余量。

## 3　幂次形变分别取次数

在所选方程中，仅最后 $r_1$ 条需按全清单清分母。其余用 (4) 即可。给第 $i$ 条方程取整数 $q_i$ 严格大于其清分母后的总次数，可分别取 $2^{O(1+h_0)}$ 和 $2^{O(1+h)}$。清分母不影响根处的正则性。各系数绝对值和的对数以及待测行列式分子分母的次数、对数系数和均至多 $Q=2^{O(1+h)}$，令 $Q$ 也控制全部 $q_i$。

将第 $i$ 个方程 $F_i$ 改为 $s X_i^{q_i}=F_i(X)$。每次替换均使总次数下降。以各变量指数小于对应 $q_i$ 的单项式建乘法矩阵，阶数为 $P=\prod_i q_i$。初始总次数至多 $(r+1)Q$。沿 1687 第 4 节，乘同一幂的 $s$ 清分母，矩阵项对数系数和至多 $O((r+1)Q^2)$。特征多项式去掉公共最低次幂，再取 $s=0$，由正则根延拓给出非零整系数定义式。对分子分母分别用根界。因此模型中的非零归一读数模至少为 $\exp(-W_{\rm alg})$，其中
$$
 \begin{aligned}
 \log W_{\rm alg}
     &\lesssim 1+\log P+\log((r+1)Q)\\
     &\lesssim 1+S(1+h_0)+(r_1+1)(1+h)\\
     &\lesssim M b c^3\le C_1\eta^2 T .                             \tag{7}
 \end{aligned}
$$
将 $\eta$ 固定得足够小使末项至多 $(\log m)/2$。沿 1694 第 4 节，在中段仍得到非零而模至多 $\exp(-G/2)$ 的三点读数，矛盾。该篇第 5 节的总费用仍为 $O(m^3/z)$，代入 (2) 即得 (1)。$\square$

<a id="english"></a>

## Selecting short equations before eliminating the remaining seed directions

**Theorem.** For every finitely supported planar probability measure and all convex sets, the weak $1/R$-net size satisfies (1), where $T=\lceil\log_2(2R)\rceil$, $b=\log(2T)$ and $c=1+\log(2+b)$. In particular any fixed double-logarithmic exponent above $1/2$ suffices in place of $\sqrt b\,c^{3/2}$.

Use (2) in place of the parameter in (3) of 1694. The proof through (7) there only needs $1\le z\le\sqrt T$, giving $\Delta=c_2 z^{-2/3}$. Put $M=\Delta^{-3}$.

**Terminal graphs.** Use the construction for the second line of (4) of 1692. In the outer hierarchy of Theorem 2 of 1686, the lowest block enters the improved version of Theorem 1 of 1690 with $n_0\le C T_0^3$ vertices and degree input $c'\Delta T_0$, where $T_0=(C'/\Delta)^{1000}$. Thus $n_0=T^{O(1)}$, $Z=\log_2(2n_0)=O(b)$ and $Y=\log_2(2Z)=O(c)$.

In the recursion record all terminal graphs using Theorem 1 of 1692 directly, including bounded-degree base cases using all vertices. Their sizes $v_i$ and minimum degree bounds $d_i$, using one as a lower bound after deleting isolated vertices, satisfy (3). Indeed the basic case has minimum degree at least half the degree input. A descent through large children to the bottom uses (4), (5) of 1690, giving size at most a constant times the current normalized cost times $t_0^3$, with degree a constant times $t_0$. At small-child restarts the normalized costs of the returned graphs sum to at most half the current cost by (6) of 1690. Induction gives (3). These terminal graphs are vertex disjoint since returned graphs at each restart are disjoint and generate internally.

We have $S=O(Mb)$ seeds and depth $h=O(bc^2)$. Generation within the terminal graphs uses only their respective seeds and depth $h_0=O(c(1+\log(2+c)))=O(c^2)$. Fix these lists first. Use constants for any of the four frame points.

**Only a few directions need long readings.** Use the frame, maximal component charts, normalized map $\Psi$, actual seed vector $s^0$, full equations $f$ and $g=f\circ\Psi$ of 1687. Write $r\le 2S$ for the number of free seed coordinates and $g_{\rm loc}$ for the terminal flags. With $\mathcal B=16m^6/\xi$ and merged error $\tau'\le4\min(1,H_-)e^{-G/2}$ we have (5). By Sections 2 and 3 of 1687, $Dg(s^0)$ has smallest singular value at least $\mathcal B^{-T^{O(1)}}$, first and second derivatives are bounded by $\mathcal B^{T^{O(1)}}$ and the residual by $\mathcal B^{T^{O(1)}}\tau'$.

For sufficiently large fixed $C_0$ set $\mu=\mathcal B^{-T^{C_0}}$. Take the right singular space of $Dg_{\rm loc}(s^0)$ below $\mu$, including the kernel. Apply $D\Psi(s^0)$ restricted to terminal vertices. This preserves all free seed components and cannot decrease the Euclidean norm. The terminal differential on the image thus has norm at most $\mu$ times the input norm. At a vertex its two coefficients are the opposite vector with the index of the fixed component omitted. Frame vertices may have two zero variations inserted. At any common endpoint the determinant of two coefficient rows has modulus at least $\mathcal B^{-O(1)}$ by the wedge estimate following (3) of 1687. Indeed the two neighbors have wedge controlled below by $\xi$ in the original chart, its direction close to the common vertex by near-incidence. The frame and inverse have polynomial bounds in $\mathcal B$. The component corresponding to the maximal chart survives with this lower bound. At $\Psi(s^0)$ the change is at most $\mathcal B^{T^{O(1)}}\tau'$, negligible by (5).

The terminal differential is block diagonal. Since $v_i\le n_0=T^{O(1)}$, apply 1695 uniformly, counting all variables for bounded degrees. The dimension below threshold of the block diagonal matrix is at most $C\sum_i(v_i/d_i^3)\log(2+d_i)\le CM c$. Apply the singular value minimax principle to the image space above. This proves (6) without requiring its individual projections to have small residual.

Select $r-r_1$ rows from the local equations first, completing to $r$ from the entire table. During the first stage a unit vector in the right singular space at or above $\mu$ still exists perpendicular to the selected rows. Some row has component at least $\mu$ divided by the square root of the row count. Use the full lower bound similarly in the second stage. Multiplying these distances and using $r=T^{O(1)}$ and the row norm bounds gives inverse norm at most $\mathcal B^{T^{O(1)}}$. As in 1687 the contraction argument gives a regular root moving the model by at most $\mathcal B^{T^{O(1)}}\tau'\le H_-e^{-G/3}$ in the original chart. For zero variables use the list directly.

**Unequal powers.** Clear denominators with depth $h_0$ except for the last $r_1$ equations, using $h$ there. Choose integers $q_i$ strictly larger than the corresponding degrees, at most $2^{O(1+h_0)}$ and $2^{O(1+h)}$ respectively. Let $Q=2^{O(1+h)}$ bound all $q_i$, the tested numerator and denominator degrees and the logarithms of coefficient norms. Deform by $sX_i^{q_i}=F_i(X)$. Every substitution lowers total degree, so the multiplication matrix uses $P=\prod q_i$ monomials. Its initial total degree is at most $(r+1)Q$. Clearing a common power of $s$ bounds entry logarithmic coefficient norms by $O((r+1)Q^2)$. As in Section 4 of 1687 the characteristic polynomial after removing its common lowest power and setting $s=0$ gives a nonzero defining polynomial by regular continuation. Apply root bounds separately to numerator and denominator. Nonzero normalized readings are at least $\exp(-W_{\rm alg})$ in modulus, with (7). Fix $\eta$ small enough for $\log W_{\rm alg}\le(\log m)/2$. The middle determinant of Section 4 of 1694 contradicts this, and its Section 5 gives cost $O(m^3/z)$, proving (1). $\square$
