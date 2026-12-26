# 1721　交替链的每一步都可用，射影整数像的维数幂降至 $72/29$

2026-12-26 UTC · 手册第 2 问 · [原反读链](1716_reversing_an_alternating_chain_of_sums_and_its_projective_weak_net_bound.md#main) · [外弦读数](1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md#main) · [按高度分批](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#main) · [核验](../experiments/handbook_20261223/all_steps_sum_difference.py) · [English proof](#english)

<a id="main"></a>

## 1　不等大小的三个投影

在交换群中取任意有限支撑的联合律 $(B,D)$，置 $C=B+D,\ A=B-D$。写
$$
 H(B),H(C)\le m,\quad H(D)\le l,\qquad J=H(B,D),\quad c=m+l-J.
$$
对正整数 $n$ 置 $K_n=n^2+3n+1$。

**定理 1。** 有
$$
                 n(H(A)-m)\le m-l+K_n c .                         \tag{1}
$$
从而，对任意有限配对集 $G$，若第一坐标投影与两坐标之和的取值数均至多 $M$，第二投影的大小至多 $L$，每个差 $a$ 的重数为 $r(a)$，则
$$
                  \left(\sum_a r(a)^{K_n/(K_n+n)}\right)^{K_n+n}\le M^{n+K_n+1} L^{K_n-1}.          \tag{2}
$$
取 $n=1$ 且三者等大时，差投影单射给出 $11/6$。这里的用途是 $M$ 与 $L$ 的幂次不同且每个差档有多种表示。关于等大问题的背景可参见 [Katz–Tao 和差指数的条件复制方法](https://arxiv.org/abs/2611.19594)。下文不调用其中的证书。推导中曾用三元组投影的线性规划筛选不等式，最后仅需两次熵次模性。

**证明。** 先取任一与 $(B,C)$ 联合分布的 $R$，定义 $Z=R-D$，记 $F=H(R,B,C)$。有
$$
             Z=(R-C)+B,\qquad A=Z-(R-B).
$$
资料 $(R-C,B)$ 与 $(R,D)$ 各自都确定 $Z$，合在一起确定整组三元组。资料 $(Z,R-B)$ 与 $(B,C)$ 各自都确定 $A$，合在一起也确定整组三元组。故
$$
 \begin{aligned}
 H(Z)+F&\le H(R-C)+H(B)+H(R)+H(D),\\
 H(A)+F&\le H(Z)+H(R-B)+J .
 \end{aligned}                                                     \tag{3}
$$
这里用 $U,V$ 都确定 $T$ 时 $H(T)+H(U,V)\le H(U)+H(V)$，再把同组中的各项分开。加总消去 $Z$ 后，$R-B$ 和 $R-C$ 完全对称地出现。

从 $X_0$ 服从 $B$ 的律出发，交替用 $C\mid B$ 和 $B\mid C$ 取马尔可夫链。每对邻项按偶、奇次序服从 $(B,C)$ 的律。令
$$
 R=X_0,\quad h_j=H(R-X_j),\qquad e_j=I(R-X_j;X_j).
$$
则 $h_1=H(D)$，$h_j-e_j=H(R\mid X_j)$，并且
$$
                          e_j\le j c .                              \tag{4}
$$
确实从 $X_j$ 反读，每一步仍按同样的两个核取样。当前状态与此前所读的带符号增量可确定反读起点，当前状态也由起点和这些增量确定。下一增量的边缘熵为 $H(D)$，给定起点和此前增量的条件熵为 $J-H(B)$ 或 $J-H(C)$，因而新贡献的互信息至多 $c$。对增量元组用链式法则，再取总和即得 (4)。

把 $X_j,X_{j+1}$ 按偶、奇放在 (3) 的 $B,C$ 位置。由马尔可夫性，
$$
 F=J+H(R\mid X_j)=J+h_j-e_j .
$$
故对**每个** $j\ge1$，无论 $X_j$ 处于哪一端，
$$
 \begin{aligned}
 H(A)&\le H(B)+H(R)+H(D)-J+h_{j+1}-h_j+2e_j,\\
 H(A)-m&\le h_{j+1}-h_j+(2j+1)c .
 \end{aligned}                                                     \tag{5}
$$
由 $h_{n+1}\le m+(n+1)c$，求和先得 $n(H(A)-m)\le m-H(D)+K_n c$。若 $H(D)<l$，在整个证明中先用 $H(D)$ 作 $l$，对应的 $c$ 减少 $l-H(D)$。因 $K_n\ge1$，换回原 $l$ 即得 (1)。

对任意配对律直接由 (1) 有
$$
             nH(A)+K_n H(B,D)
                 \le(n+K_n+1)\log M+(K_n-1)\log L .                \tag{6}
$$
给差 $a$ 的概率正比于 $r(a)^{K_n/(K_n+n)}$，再在该差的配对中均匀取一对。此时 $H(B,D)=H(A)+\mathbb E\log r(A)$。代入 (6) 后左侧恰为 (2) 左侧的对数。$\square$

## 2　每个标号有多种移位

在 [1716 第 2 节](1716_reversing_an_alternating_chain_of_sums_and_its_projective_weak_net_bound.md#main) 的记号下，取 $M=Kq^2,L=Kq$，有 $N$ 个标号，各配至少 $q^\alpha$ 个不同的 $d$。每个配对可取 $b$ 满足第一投影、第二投影与和投影的限制，且 $b-d$ 能确定标号。令 $G$ 收集所取的 $(b,d)$，各标号用到的差集互不相交。因 $0<s=K_n/(K_n+n)<1$，每个标号对 $\sum r(a)^s$ 的贡献至少是 $q^{\alpha s}$。代入 (2)，
$$
      N^{n+K_n}q^{\alpha K_n}\le(Kq^2)^{n+K_n+1}(Kq)^{K_n-1}.
$$
所以 $N\ll_K q^{2+\alpha}$ 只需
$$
           \alpha\ge\frac{K_n+1}{2K_n+n}
                    =\frac{n^2+3n+2}{2n^2+7n+2}.
$$
与 $14/29$ 的差通分后分子为 $(n-5)(n-6)$。故 $n=5,6$ 都给出
$$
                     \alpha=14/29,\qquad N\ll_K q^{72/29}.           \tag{7}
$$
若第 $i$ 个标号有 $t_i$ 个见证，取 $n=5$ 还给出 $\sum_i t_i^{41/46}\ll_K q^{67/23}$。

## 3　平面弱网

在 [1715 定理 1、2](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#main) 取 $t=\lceil q^{14/29}\rceil$，用 (7) 处理组多的行。少数组的行分为至多 $t$ 个单组片段重新分批，仍只多付 $t$。若 $q\le m_0^{0.41}$，其中 $m_0$ 是行长参数，有 $t\le m_0^{0.21}$，该篇各步门槛保持。更大的 $q$ 已自动满足必要条件，因为 $0.41\cdot72/29>1$。因此在该篇有序表中承担 $m_0^{4-o(1)}$ 条旗的标号，若有下述共同表示，则必有 $q^{72/29}\log(2qH)\ge m_0^{1-o(1)}$。

**推论。** 令 $\mu$ 为平面有限支撑概率，固定 $\delta>0$。去掉总质量至多 $R^{-\delta}$ 的例外点后，假设其余各点满足
$$
     (p,1)=Tz_p/d_p,\quad d_p\ne0,\qquad
           z_p\in[-H,H]^q\cap\mathbb Z^q,\quad H\ge1,\quad q\ge2,
$$
其中 $T$ 为公共实矩阵。若
$$
                    q^{72/29}\log(2qH)\le R^{1/2-\delta},
$$
则所有凸集的弱 $1/R$ 网大小为 $O_\delta(R^{3/2-c_\delta})$，某个 $c_\delta>0$。这是用 [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) 取 $m_0=R^{1/2+o(1)}$ 的反设表后代入上式。特别地，多项式高度时维数条件可取
$$
                            \boxed{q\le R^{29/144-\delta}}.
$$
没有全局横距比条件。在 [1711 式 (1)](1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md#main) 有横距比的显式形式中，用同一个 $t$ 和 (7)，其 $q^{2+\alpha}$ 也可换成 $q^{72/29}$。该形式假设全部点有表示，其他记号及费用按该篇。

<a id="english"></a>

# Every step of an alternating chain in an asymmetric sum-difference estimate

Let $(B,D)$ have finite support in an abelian group. Write $C=B+D$, $A=B-D$, $H(B),H(C)\le m$, $H(D)\le l$, $J=H(B,D)$ and $c=m+l-J$. For a positive integer $n$ set $K_n=n^2+3n+1$.

**Theorem.** One has
$$
                      n(H(A)-m)\le m-l+K_n c .                     \tag{1}
$$
For a set $G$ of pairs, suppose the first and sum projections each have size at most $M$ and the second has size at most $L$. If $r(a)$ counts pairs of difference $a$, then
$$
       \left(\sum_a r(a)^{K_n/(K_n+n)}\right)^{K_n+n}
                                   \le M^{n+K_n+1} L^{K_n-1}.       \tag{2}
$$
For equal bounds and injective differences $n=1$ gives $11/6$. For context on the symmetric problem see the [conditional-copy approach to the Katz–Tao exponent](https://arxiv.org/abs/2611.19594). Our application uses unequal bounds and multiple representations. A linear program on projections of triples suggested the following short proof, which requires no numerical certificate.

**Proof.** For any $R$ jointly distributed with $(B,C)$ let $Z=R-D$ and $F=H(R,B,C)$. Then
$$
                         Z=(R-C)+B,\qquad A=Z-(R-B).
$$
Each of $(R-C,B)$ and $(R,D)$ determines $Z$, and together they determine the triple. Each of $(Z,R-B)$ and $(B,C)$ determines $A$, and together they also determine the triple. By entropy submodularity and subadditivity,
$$
 \begin{aligned}
 H(Z)+F&\le H(R-C)+H(B)+H(R)+H(D),\\
 H(A)+F&\le H(Z)+H(R-B)+J .
 \end{aligned}                                                     \tag{3}
$$
After eliminating $Z$, the two displacement entropies occur symmetrically.

Start $X_0$ with the law of $B$ and alternate the transitions $C\mid B$ and $B\mid C$ in a Markov chain. Adjacent terms in even-odd order always have law $(B,C)$. Set $R=X_0$, $h_j=H(R-X_j)$ and $e_j=I(R-X_j;X_j)$. We have $h_1=H(D)$, $h_j-e_j=H(R\mid X_j)$ and $e_j\le jc$. Indeed the reversed path uses the same two kernels. Conditional on the reversed starting value and the increments already seen, the next increment has entropy $J-H(B)$ or $J-H(C)$. Its marginal entropy is $H(D)$, so it adds at most $c$ to mutual information with that starting value. Apply the chain rule and take the sum of increments.

Put $X_j,X_{j+1}$ in the $B,C$ slots of (3) according to parity. The Markov property gives $F=J+h_j-e_j$. Thus for every $j\ge1$,
$$
 \begin{aligned}
 H(A)&\le H(B)+H(R)+H(D)-J+h_{j+1}-h_j+2e_j,\\
 H(A)-m&\le h_{j+1}-h_j+(2j+1)c.
 \end{aligned}
$$
Summing to $n$ and using $h_{n+1}\le m+(n+1)c$ gives (1) with $l=H(D)$. Increasing $l$ preserves it since $K_n\ge1$.

For (2), (1) gives
$$
       nH(A)+K_nH(B,D)\le(n+K_n+1)\log M+(K_n-1)\log L .
$$
Give each difference $a$ probability proportional to $r(a)^{K_n/(K_n+n)}$, then sample uniformly in its fiber. Since $H(B,D)=H(A)+\mathbb E\log r(A)$, the left side is the logarithm of the left side of (2). $\square$

**Labeled witnesses.** Take $M=Kq^2,L=Kq$ with $K\ge1,q\ge2$. Suppose that each of $N$ labels has at least $q^\alpha$ distinct second coordinates $d$ with some first coordinate $b$, and $b-d$ determines the label. For $s=K_n/(K_n+n)$ each label contributes at least $q^{\alpha s}$ to the sum in (2) by subadditivity of the $s$-power. Hence
$$
            N^{n+K_n}q^{\alpha K_n}\le(Kq^2)^{n+K_n+1}(Kq)^{K_n-1}.
$$
To get $N\ll_K q^{2+\alpha}$ it suffices that $\alpha\ge (n^2+3n+2)/(2n^2+7n+2)$. Subtracting $14/29$ from the fraction gives numerator $(n-5)(n-6)$ over the common denominator. Thus $n=5,6$ both give $\alpha=14/29$ and $N\ll_K q^{72/29}$. For varying witness counts $t_i$, $n=5$ gives $\sum_i t_i^{41/46}\ll_K q^{67/23}$.

**Projective integer images.** Use $t=\lceil q^{14/29}\rceil$ in [1715](1715_a_power_saving_for_projective_integer_images_without_a_horizontal_span_bound.md#english). Apply the label estimate on rows with many groups and split the other rows into at most $t$ monochromatic pieces, repeating the history argument at cost $t$. For $q\le m_0^{0.41}$ in its row-length parameter we have $t\le m_0^{0.21}$ as required. Larger $q$ already imply the necessary condition since $0.41\cdot72/29>1$. For sites supporting $m_0^{4-o(1)}$ flags the resulting necessary condition is $q^{72/29}\log(2qH)\ge m_0^{1-o(1)}$.

Let $\mu$ be a finitely supported planar probability. After omitting mass at most $R^{-\delta}$, for fixed $\delta>0$, assume its sites have a common representation $(p,1)=Tz_p/d_p$ with a real matrix $T$, nonzero $d_p$ and $z_p\in[-H,H]^q\cap\mathbb Z^q$, $H\ge1$, $q\ge2$. If
$$
                    q^{72/29}\log(2qH)\le R^{1/2-\delta},
$$
there is a weak $1/R$-net for all convex sets of size $O_\delta(R^{3/2-c_\delta})$ for some $c_\delta>0$. Otherwise [1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) gives a contrary table with $m_0=R^{1/2+o(1)}$. Polynomial height permits $q\le R^{29/144-\delta}$ without a span hypothesis. The same substitution replaces the dimension factor by $q^{72/29}$ in the explicit bound with horizontal span ratio in [1711](1711_the_same_outer_chord_and_projective_images_with_controlled_horizontal_span.md#english) when all sites have a representation.
