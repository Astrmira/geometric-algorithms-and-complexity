# 1867　所有实复嵌入的多尺度联合熵，实嵌入计一维，复共轭对计二维

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [复带界](1866_a_single_scale_gain_for_complex_flag_laws_and_posterior_strip_bounds.md#strips) · [实标架](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#main) · [联合熵](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) · [实际早段](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#actual) · [有限核验](../experiments/handbook_20261223/complex_projection_and_frame_checks.py) · [English proof](#english)

<a id="main"></a>

## 1　加权的精度总和

取 [1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#main) 的 $G,E_*,\pi$，允许下列任意固定多份画法。实份取实标架，权重 $e_j=1$。另加复份，取复标架，权重 $e_j=2$。在名单中**临时补入每一复份的共轭**，要求补全后任两份都满足 1862 的不相容假设。故复份必须与自身共轭不相容。共轭只用于检验，不另计精度。

每份用固定的 $\pi$ 点平衡。复旗标盒的定义沿用 [1861](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#main)，将转置换为共轭转置。各份在半径 $r_j=m^{-a_j}$ 处取格号，$a_j\ge0$，写 $C$ 为元组。令
$$
                A=\sum_j e_j a_j,\qquad D=\min(A,1),\qquad L=\log m.
$$

**定理 1。** 在 $E_*$ 中任意 $m^{4-o(1)}$ 面旗组成的子集上抽均匀旗 $(p,i)$，有
$$
  \boxed{\quad H(C)=4DL+o(L),\qquad
                 H(C\mid p)=DL+o(L),\qquad H(C\mid i)=DL+o(L).\quad} \tag{1}
$$
当 $A\le1$ 时，同样半径的普通点格元组、普通法向格元组各有 $2AL+o(L)$ 的熵。[1863 定理 1](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#main) 的三种名单结论相应成立，给定行或点时复份用复射影直线上的球。对于单独的复份，总旗熵和给定一端后的熵在半径 $m^{-1/2}$ 就已饱和。

<a id="drift"></a>

## 2　一次复观测的标架变化

用 [1857](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#main) 的过程。仅在原名单中选一份作普通观测，补入共轭的名单用于 [1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 的比较。实份在好检查点的极限是实均匀。若复份有实型极限，该极限在一酉变换后为实，故与共轭份经酉变换后吻合。可以直接用原平衡的共轭作为共轭份的平衡，因给定的标架满足相同条件。1858 强制原图上相容，矛盾。因此复份在每个好检查点都趋于复均匀。不同原份若在极限中酉或反酉对应，则补全名单中两份在极限中酉对应，仍矛盾。由 [1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#main)，原名单上各份联合独立。此论证也适用于固定 $\pi$ 上的极限，传播直接由 $G$ 完成。

沿用 [1859](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#derivative) 的记号。在复份的无迹 Hermite 矩阵空间，用 $\operatorname{tr}(AB)$ 为实内积，$X=xx^*,\ Z=X-I/3$，$x$ 是点单位列。复均匀时
$$
   \mathbb E Z\operatorname{tr}(ZH)=H/12,\qquad
          \mathbb E (HX+XH-2\operatorname{tr}(HX)X)=H/2.            \tag{2}
$$
确实三个坐标的模平方均匀分布在总和一的单纯形上，相位独立均匀。第一坐标的四阶矩为 $1/6$，两个不同模平方的积均值为 $1/12$。先对角化 $H$ 即得。又有 $\mathbb E[Y\mid X]=(I-X)/2$。

以 $q=\delta^2/(2d),\ d=8$ 作通用时间步。跟踪第 $j$ 份的点平衡，用第 $b$ 份的两侧共同平衡观测。对一次普通更新，令 $e^H$ 为相对正定变换。若 $j=b$ 且为复份，对信号基 $E_k$ 允许吸收一个酉共轭。于是 [1859 式 (3)](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#derivative) 给出
$$
  K_k=\frac{3}{2\sqrt2}\frac{E_k}{12}+o(1),\qquad
       H_k=-\frac{E_k}{4\sqrt2}+o(1),\qquad \sum_k J_k=o(1).
$$
末式由二次项按基收缩后与所有酉矩阵可交换且无迹。若 $j\ne b$，联合独立给出 $K_k=o(1)$，两阶项都是 $o(1)$。复单位列 $v$ 有
$$
             \sum_k \big(|E_kv|^2-(v^*E_kv)^2\big)=2.
$$
取 $v$ 为第一轴，位置 $21$ 和 $31$ 的实虚方向各贡献 $1/2$。因此对普通步前任何给定方向，两种伸缩的平均主项为 $\delta^2\cdot2/(32d)=q/8$。连同实份可统一为
$$
             \mathbb E\log|e^{\pm H}v|
                           =\frac{q}{4e_j}\,1_{\{j=b\}}+o(q).       \tag{3}
$$
这里 $e_j$ 是整数权重，$e^H$ 是矩阵指数。

对附加提问，使用 [1866 推论 2](1866_a_single_scale_gain_for_complex_flag_laws_and_posterior_strip_bounds.md#strips) 的复带界。[1859 引理 2](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#kl) 的小变化部分改用 (2) 的可逆线性算子，大变化部分只看两个奇异分量的模，证明不变。故 [1860](1860_each_real_frame_stretches_only_during_its_own_observations.md#main) 对任意基向量及逆伴随的鞅累加仍成立。由固定 $\pi$ 标架出发，第 $j$ 份在所有检查点的三个对数奇异值均为
$$
                (T_j/(4e_j),\,0,\,-T_j/(4e_j))+o(L)               \tag{4}
$$
的概率为 $1-o(1)$。$T_j$ 为已用在第 $j$ 份上的普通时间。从 $\pi$ 到第零检查点的变化同 [1862 第 2 节](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#record) 使用密度上界及带界。

## 3　从复标架到盒号

在维权 $e$ 的一份中，盒体积为 $\Theta(r^{4e})$。复情形取第一、第三轴为中心点、法向，单位相位归一后，点的第二和第三复分量大小分别为 $O(r),O(r^2)$，给定点后的法向在一条复射影直线上另有 $O(r)$ 的半径。体积相乘是 $r^2 r^4 r^2$ 的量级，反向取小常数倍再用正交关系。三角估计与 [1861](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#main) 完全相同，选最近的相位代表即可。因此可用极大网，半径 $R\ge r$ 的盒至多交 $O((R/r)^{4e})$ 格。固定一个端点剩 $O(r^{-e})$ 格，限点在一个普通 $r$ 球内剩 $O(r^{-2e})$ 格，后者由普通球体积 $\Theta(r^{2e})$ 得到。

[1861 式 (3)](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#distort) 的证明也适用。取复正交单位基 $p,z,l$，若变换后旗标在两个极端左奇异方向上分别有不小于 $m^{-o(1)}$ 的对应分量模，逆推使原点和法向分别靠近两个极端右奇异方向，误差 $m^{-b+o(1)}$。因此 $z$ 在矩阵及逆伴随下的长度都至多 $m^{o(1)}$。格内的另一个点沿 $z,l$ 的误差分别为 $O(r),O(r^2)$，给出同一个 $m^{o(1)}(m^br+m^{2b}r^2)$ 相对误差。法向同理。

在 $A<1$ 时，每份安排 $\lfloor4e_j a_j L/q\rfloor$ 步。由 (4) 每次观测前该份的 $b=T_j/(4e_j L)\le a_j$。每份细化到 $m^{-a_j-\xi}$ 后可用预选代表预测该步信号，均方误差 $o(1)$，因为极限律给两个极端分量条件以 $1-o(1)$ 的后验概率。由 [1862 第 3、4 节](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#entropy)，给定细格号后全记录的条件互信息为 $o(L)$，丢去细化只损失至多 $4\xi L\sum_j e_j+O(1)$。令 $\xi\downarrow0$，再以粗化处理 $A\ge1$，得到 (1)。普通点格、法向格的结论由刚证的条件覆盖数得到。名单结论再用 [1863](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#main) 的大子表反证，固定法向时只需把射影圆换成复射影直线。$\square$

<a id="fields"></a>

## 4　同一个域的嵌入

设 $G$ 有一份精确单射复画法，以四点标架归一后的坐标生成数域 $K$。取任何**固定数目**的实嵌入和复嵌入对，后者每对取一个代表。若有非实嵌入则其共轭不同，补齐共轭后所有嵌入均不同。任一标号保持的对应在标准四点上为恒等，必在全部坐标生成元上为恒等，故无两份对应。以实嵌入的实坐标及每对复嵌入的一份坐标直接应用定理 1。若某仿射图中有无穷远项，逐份先作一般换图，共轭份同步。

在主幂达到 $3/2$ 的反设下，若 $G$ 来自 [1863 定理 2](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#actual) 且 $[K:\mathbb Q]\le m^{1-\sigma}$，$\sigma>0$ 固定，还可把实际早段加入名单。该篇的比较只以实际份为基准，[1854 定理 1](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#main) 允许精确复份。故实际份和复份或其共轭也不能在任何好检查点吻合。其他步骤各用自己的 $B_j$，无需按最坏的复间距放大实际残差。只看嵌入本身则没有次数限制。

例如，一份实嵌入与一对非实共轭分别读到 $m^{-1/2}$ 与 $m^{-1/4}$，给行后两者合计已读满 $(1+o(1))\log m$。这里的联合定理不以域次数为常数，但同时读取的嵌入数须固定。它不提供域次数上界，也没有改变弱网主幂。

---

<a id="english"></a>

# Multiscale joint entropy for embeddings, counting a real place once and a complex pair twice

## 1. Weighted sum of resolutions

Use $G,E_*,\pi$ from [Note 1862](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#english), allowing any fixed number of the following drawings. Real drawings use real frames and weights $e_j=1$. Further complex drawings use complex frames and weights $e_j=2$. **Temporarily add the conjugate of every complex drawing** and require every pair in the enlarged list to satisfy the incompatibility hypothesis of Note 1862. Thus a complex entry must be incompatible with its own conjugate. Conjugates serve only for comparison and incur no further resolution cost.

Point-balance each drawing using the fixed $\pi$. Define complex flag boxes as in [Note 1861](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#english) with adjoints in place of transposes. Take cell indices at radii $r_j=m^{-a_j}$ with $a_j\ge0$ and write $C$ for their tuple. Put
$$
                 A=\sum_j e_j a_j,\qquad D=\min(A,1),\qquad L=\log m.
$$

**Theorem 1.** Sample a uniform flag $(p,i)$ in any subset of $m^{4-o(1)}$ flags of $E_*$. Then
$$
  \boxed{\quad H(C)=4DL+o(L),\qquad
                H(C\mid p)=DL+o(L),\qquad H(C\mid i)=DL+o(L).\quad} \tag{1}
$$
For $A\le1$, ordinary point and normal cell tuples at the same radii each have entropy $2AL+o(L)$. All three list bounds of [Note 1863, Theorem 1](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#english) hold accordingly, using balls in the complex projective line given a row or point in a complex entry. For a single complex entry both flag entropy and entropy given an endpoint saturate already at radius $m^{-1/2}$.

## 2. Frame change in one complex observation

Use the process of [Note 1857](1857_maintaining_sharp_tests_and_small_rectangle_bounds_throughout_the_observations.md#english). Select ordinary observations only in the original list. Use the enlarged one for comparison in [Note 1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english). At good checkpoints real entries have real uniform limits. If a complex entry has a real-form limit it becomes real under a unitary change, so it matches its conjugate up to a unitary change. One can use the conjugate of the given balance on the conjugate drawing. Note 1858 forces compatibility in the original graph, a contradiction. Thus complex entries converge to the complex uniform law at every good checkpoint. A unitary or antiunitary match of different original entries would give a unitary match in the enlarged list, again impossible. By [Note 1835](1835_a_projection_dichotomy_and_joint_independence_for_mixed_uniform_flags.md#english) the original entries are jointly independent in the limit. This argument also applies at the fixed $\pi$, with propagation directly on $G$.

Use the notation of [Note 1859](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#english). In the traceless Hermitian space of a complex entry use real inner product $\operatorname{tr}(AB)$, $X=xx^*,\ Z=X-I/3$ with $x$ a unit point column. For the complex uniform law,
$$
    \mathbb E Z\operatorname{tr}(ZH)=H/12,\qquad
          \mathbb E (HX+XH-2\operatorname{tr}(HX)X)=H/2.            \tag{2}
$$
Indeed the squared moduli are uniform in the simplex of sum one, with independent uniform phases. The first coordinate has fourth moment $1/6$ and two distinct squared moduli have product mean $1/12$. Diagonalize $H$ to get (2). Also $\mathbb E[Y\mid X]=(I-X)/2$.

Use a common time step $q=\delta^2/(2d),\ d=8$. Track point balance for entry $j$, observing entry $b$ in simultaneous balance. Write $e^H$ for the relative positive change in an ordinary update. For $j=b$ complex, absorb a unitary conjugation into the signal basis $E_k$. By [Note 1859, (3)](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#english),
$$
  K_k=\frac{3}{2\sqrt2}\frac{E_k}{12}+o(1),\qquad
       H_k=-\frac{E_k}{4\sqrt2}+o(1),\qquad \sum_k J_k=o(1).
$$
For the last identity the limiting quadratic terms contracted over the basis commute with all unitaries and are traceless. If $j\ne b$ joint independence gives $K_k=o(1)$ and both orders are $o(1)$. A complex unit column $v$ satisfies
$$
                       \sum_k (|E_kv|^2-(v^*E_kv)^2)=2.
$$
With $v$ the first axis each real and imaginary direction in entries $21,31$ contributes $1/2$. Both mean log stretches in any direction known before the step thus have main term $\delta^2\cdot2/(32d)=q/8$. Together with real entries this gives
$$
           \mathbb E\log|e^{\pm H}v|
                           =\frac{q}{4e_j}\,1_{\{j=b\}}+o(q).       \tag{3}
$$
Here $e_j$ is an integer weight and $e^H$ is the matrix exponential.

For extra questions use the complex strip estimate of [Note 1866, Corollary 2](1866_a_single_scale_gain_for_complex_flag_laws_and_posterior_strip_bounds.md#english). In [Note 1859, Lemma 2](1859_the_mean_log_stretch_of_real_balancing_frames_in_one_observation.md#english) small changes now use the invertible linear operator in (2), while large changes use only moduli of two singular components. Thus the martingale accumulation of [Note 1860](1860_each_real_frame_stretches_only_during_its_own_observations.md#english) applies to each basis vector for both products and inverse adjoints. Starting at the fixed $\pi$-frames, the three log singular values for entry $j$ are
$$
                 (T_j/(4e_j),\,0,\,-T_j/(4e_j))+o(L)               \tag{4}
$$
simultaneously at all checkpoints with probability $1-o(1)$. Here $T_j$ is ordinary time spent in that drawing. The initial change from $\pi$ to checkpoint zero uses the density and strip bounds as in [Note 1862, Section 2](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#english).

## 3. From complex frames to cell indices

For an entry of weight $e$ box volume is $\Theta(r^{4e})$. In the complex case take the first and third axes as central point and normal. After phase normalization, the point has second and third complex components of sizes $O(r),O(r^2)$, and given the point the normal has another $O(r)$ radius in a complex projective line. The volume factors have orders $r^2 r^4 r^2$. For the lower bound use small constant multiples and orthogonality. The triangle estimate of [Note 1861](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#english) uses nearest phase representatives. A maximal net thus gives $O((R/r)^{4e})$ cells meeting a box of radius $R\ge r$. With one endpoint fixed there are $O(r^{-e})$ cells. With the point restricted to an ordinary $r$-ball there are $O(r^{-2e})$ by ordinary ball volume $\Theta(r^{2e})$.

The proof of [Note 1861, (3)](1861_volume_and_transport_of_anisotropic_real_flag_boxes.md#english) also applies. Take a complex orthonormal basis $p,z,l$. If the transformed flag has the two indicated extreme left singular components of modulus at least $m^{-o(1)}$, mapping back places the original point and normal within $m^{-b+o(1)}$ of the two extreme right singular directions respectively. Thus the lengths of $z$ under the matrix and its inverse adjoint are both at most $m^{o(1)}$. A second point of the same cell has errors $O(r),O(r^2)$ along $z,l$, giving the same relative error $m^{o(1)}(m^br+m^{2b}r^2)$. Similarly for the normal.

For $A<1$ schedule $\lfloor4e_j a_j L/q\rfloor$ steps per drawing. By (4) before each observation in that entry $b=T_j/(4e_jL)\le a_j$. Refining each radius to $m^{-a_j-\xi}$ allows prediction of the current signal from a preassigned representative with mean square error $o(1)$, since the limiting laws give the extreme component conditions posterior probability $1-o(1)$. By [Note 1862, Sections 3 and 4](1862_joint_flag_entropy_at_arbitrarily_split_polynomial_resolutions.md#english) the record has conditional mutual information $o(L)$ given the refined indices, and removing refinement costs at most $4\xi L\sum_j e_j+O(1)$. Letting $\xi\downarrow0$ and coarsening for $A\ge1$ gives (1). The ordinary cell conclusions follow by the conditional covering counts just proved. Use the large-subset contradiction of [Note 1863](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#english) for the list bounds, replacing the projective circle with a complex projective line when the normal is fixed. $\square$

## 4. Embeddings of a common field

Suppose $G$ has an exact injective complex drawing with coordinates in a four-point frame generating a number field $K$. Take any **fixed number** of real embeddings and conjugate pairs of complex embeddings, one representative per pair. Completing by conjugates gives distinct embeddings. Any label-preserving match fixes the four standard points, so must be the identity and agree on all coordinate generators. Thus no two entries match. Apply Theorem 1 to the real coordinates under real embeddings and one drawing per complex pair. Change affine charts generically first if needed, making conjugate changes on pairs.

Under the hypothesis of exponent $3/2$, if $G$ comes from [Note 1863, Theorem 2](1863_separate_lists_on_each_early_line_for_actual_and_low_degree_real_drawings.md#english) and $[K:\mathbb Q]\le m^{1-\sigma}$ for fixed $\sigma>0$, include the actual early drawing as well. The comparison there uses only the actual drawing as reference, and [Note 1854, Theorem 1](1854_at_the_limiting_power_all_low_degree_drawings_are_independent_of_the_actual_flags.md#english) allows exact complex drawings. Hence the actual entry cannot match a complex entry or its conjugate at any good checkpoint. Other steps use separate $B_j$ without magnifying the actual residual by the worst complex separation. Embeddings alone have no degree restriction.

For example, a real embedding at $m^{-1/2}$ and a nonreal pair at $m^{-1/4}$ already read $(1+o(1))\log m$ given the row. The degree itself need not be fixed, but the number of embeddings read simultaneously must be fixed. This gives no upper bound on the degree and leaves the weak-net exponent open.
