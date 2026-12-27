# 1859　实射影平衡标架在一次观测中的平均对数伸缩

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [观测](1855_adaptive_weak_observations_reveal_three_quarters_of_the_information_at_each_endpoint.md#main) · [标架与独立性](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) · [有限核验](../experiments/handbook_20261223/real_flag_frames_and_entropy.py) · [English proof](#english)

<a id="main"></a>

## 1　观察一份画法时跟踪另一份标架

在 [1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 的好检查点选定若干两两不相容的实画法，使用实行列式一的标架。用第 $a$ 份作一次普通观测。观测本身用两侧共同平衡的投影 $X_a,Y_a$，信号
$$
               S=(X_a-Y_a)/\sqrt2,\quad d=8,\qquad
                \delta=1/L,\quad q=\delta^2/(2d).
$$
在任一第 $b$ 份的**点平衡**坐标中，用 $x$ 表示点单位列，$X=xx^\top$，$Z=X-I/3$。初始 $\mathbb E X=I/3$。这里允许 $b=a$。更新概率后重新作点平衡，取相对矩阵的正定部分 $e^H$，即通过左乘旋转使相对矩阵本身正定，$H$ 为无迹实对称矩阵。

**定理 1。** 只作一次普通观测，还没有作下一段附加提问。对观测前任意给定的实单位列 $v$，两种符号都有
$$
       \boxed{\quad
          \mathbb E\log|e^{\pm H}v|
                           =\tfrac14 q\,1_{\{a=b\}}+o(q),
                 \qquad \|H\|=O(\delta).\quad}                       \tag{1}
$$
期望只在当次公开的结果上取。所有误差一致，特别是 $v$ 可以是此前很多次更新后得到的方向。附加提问的作用另由下文的相对熵界控制。

<a id="derivative"></a>

## 2　隐函数及二阶平均

在无迹实对称矩阵空间用内积 $\operatorname{tr}(AB)$。写
$$
       Z_H(x)=\frac{e^H X e^H}{\operatorname{tr}(e^{2H}X)}-I/3,\qquad
       \mathcal L=\mathbb E\,D Z_0,\qquad
       \mathcal R=\mathbb E\,D^2 Z_0 .
$$
微分均对 $H$ 取。固定小球内各阶导数一致有界。在实均匀极限，$X$ 的二阶矩给出
$$
   \mathbb E Z\operatorname{tr}(ZA)=\tfrac{2}{15}A,\qquad
     D Z_0[A]=AX+XA-2\operatorname{tr}(AX)X,\qquad
                  \mathcal L\longrightarrow\tfrac25 I.              \tag{2}
$$
确实，三维单位球上 $\mathbb E x_1^4=1/5$，$\mathbb E x_1^2x_2^2=1/15$，其余用对称性。极限取自 1858。于是小扰动的点平衡在单位阵附近可解，逆及所用 Taylor 余项有一致界。例如用 $H\mapsto H-\mathcal L^{-1}\mathbb E_{\rm new} Z_H$ 在小球上作压缩，导数范数可取小于 $1/2$。这种平衡在正定选择下唯一。若两种平衡不同，取相对极分解再用 [1858 第 3 节](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#main) 的沿指数线凸性。支撑不在任何非标量自伴矩阵的特征空间并集上，由实均匀极限对任一直线加一点的统一排除可知。正定代表由极分解唯一。

取信号空间正交标准基的第 $k$ 个方向，按无迹实对称子空间正交投影得 $E_k$，这些矩阵满足 $\sum_k E_k\otimes E_k=I$（按外积理解）。对结果 $(k,\zeta)$，$\zeta=\pm1$，后验相对原律的密度为 $1+\zeta\delta S_k$。令
$$
     K_k=\mathbb E Z S_k,\qquad
     N_k[A]=\mathbb E (D Z_0[A]) S_k .
$$
将新平衡方程按两阶展开，有
$$
 \begin{aligned}
      H&=\zeta\delta H_k+\delta^2 J_k+O(\delta^3),\\
      H_k&=-\mathcal L^{-1}K_k,\\
      J_k&=-\mathcal L^{-1}
                   \left(\tfrac12\mathcal R[H_k,H_k]+N_k[H_k]\right).
 \end{aligned}                                                       \tag{3}
$$
若 $a\ne b$，独立性和中心化使 $K_k=o(1)$，故两阶均为 $o(1)$。若 $a=b$，可沿任意收敛子列把观测标架的极限旋转吸收到 $E_k$。两种平衡标架相差条件数 $1+o(1)$，而实均匀旗标有 $\mathbb E[Y_a\mid X_a]=(I-X_a)/2$。所以
$$
       K_k=\frac{3}{2\sqrt2}\frac{2}{15}E_k+o(1),\qquad
                 H_k=-\frac{E_k}{2\sqrt2}+o(1).
$$
还有 $\sum_k J_k=o(1)$。事实上 (3) 中每项的极限对 $E_k$ 是同一个二次映射，正交共轭等变。把此二次映射在 $\sum E_k\otimes E_k=I$ 上收缩，结果与每个旋转可交换，且无迹，所以等于零。这个论证也允许每一次更换基底。

对单位 $v$，
$$
 \log|e^{\pm H}v|=\pm v^\top H v+|Hv|^2-(v^\top H v)^2+O(\|H\|^3).
$$
平均正负回答去掉一次项中 $\delta$ 的部分，再对 $k$ 平均，(3) 的 $J_k$ 只给 $o(\delta^2)$。把 $v$ 取作第一轴，有
$$
             \sum_k\big(|E_kv|^2-(v^\top E_kv)^2\big)=1,
$$
因为位置 $21$、$31$ 各取到平方和 $1/2$。故 $a=b$ 时主项为 $\delta^2/(8d)=q/4$。这就证明 (1)。$\square$

<a id="kl"></a>

## 3　一次大变换的费用

下一引理使用旗的概率，$x$ 只读其中的点。设 $\pi$ 为已按点平衡的律，点边缘趋于实均匀分布，并且在 $m^{-b_0}\le r\le1$ 内对所有实单位列 $u$ 满足
$$
              \pi\{|u^\top x|\le r\}\le C r^{1/2},\qquad b_0>0 .    \tag{4}
$$
另有概率 $\rho$，密度 $d\rho/d\pi\le m^{o(1)}$，用 $e^H$ 作点平衡。写 $D=D(\rho\Vert\pi)$。

**引理 2。** 对每个单位 $v$ 都有
$$
 \log|e^{\pm H}v|=\int f_v^\pm\,d(\rho-\pi)+O(D),
 \qquad
      f_v^\pm(x)=\mp v^\top\mathcal L^{-1}(xx^\top-I/3)v.           \tag{5}
$$
线性项系数只需知道 $\pi,v$，有一致常数界。特别地，当 $\rho$ 是随机记录的后验时，线性项条件均值为零（在全部回答上使用同一系数），二阶矩由常数倍期望 $D$ 控制。

**证明。** 当 $D$ 小于充分小的固定数时，$\|\rho-\pi\|_1\le\sqrt{2D}$。这一不等式可在密度至少一的集合及其补集上合并，用二元相对熵对第一参数的二阶导数至少四得到。用第 2 节的一阶展开，余项为 $O(\|\rho-\pi\|_1^2)$，即得 (5)。

其余情形令 $h$ 为 $H$ 的极端特征值之差，$u,w$ 分别为最大和最小特征方向。经变换的点在 $w$ 上投影平方的期望为 $1/3$，故至少 $1/5$ 的 $\rho$ 质量在变换后该分量绝对值至少为 $1/\sqrt6$。对这些点有 $|u^\top x|\le\sqrt6 e^{-h}$。若这个宽度小于 $m^{-b_0}$，用 (4) 在底尺度及密度上界即矛盾。宽度在 $[m^{-b_0},1]$ 时，将相对熵合并到这个事件和其补集，得 $D\ge h/10-O(1)$。更大宽度时 $h=O(1)$。因 $\|H\|\le h$，且 $D$ 有固定正下界，(5) 成立。线性项的二阶矩再用上述总变差估计即可。$\square$

在一次普通步后、下一段附加问题前也可把该时的律用作 $\pi$。其相对原检查点的密度是 $1+O(\delta)$，点平衡只改变 $O(\delta)$。所以仍有实均匀极限及 (4)，必要时减小固定的 $b_0$。

---

<a id="english"></a>

# Mean logarithmic stretch of a real projective frame in one observation

## 1. Observing one drawing and tracking another

At a good checkpoint of [Note 1858](1858_propagating_agreement_back_from_a_sequence_of_smaller_posterior_graphs.md#english) fix several pairwise nonagreeing real drawings. Use real determinant-one frames. Observe drawing $a$ in one ordinary step, using projectors $X_a,Y_a$ in simultaneous balance and signal
$$
         S=(X_a-Y_a)/\sqrt2,\qquad d=8,\quad \delta=1/L,\quad
                            q=\delta^2/(2d).
$$
For any drawing $b$ including $a$, use its **point-balanced** unit column $x$ and set $X=xx^\top$, $Z=X-I/3$. Initially $\mathbb E X=I/3$. After updating the law, restore point balance with a positive definite relative matrix $e^H$, using a left rotation to achieve this choice. Thus $H$ is real symmetric and traceless.

**Theorem 1.** After just the ordinary step and before the next extra questions, for any real unit column $v$ specified before the observation and for either sign,
$$
       \boxed{\qquad\mathbb E\log|e^{\pm H}v|
                =\tfrac14 q\,1_{\{a=b\}}+o(q),
                        \qquad \|H\|=O(\delta).\qquad}              \tag{1}
$$
The expectation is over the current public outcome. Errors are uniform, so $v$ may be the direction produced by many previous updates. An information estimate below treats the extra questions.

## 2. The second order average

Use inner product $\operatorname{tr}(AB)$ on real traceless symmetric matrices and set
$$
       Z_H(x)=\frac{e^H X e^H}{\operatorname{tr}(e^{2H}X)}-I/3,\qquad
       \mathcal L=\mathbb E\,D Z_0,\qquad
       \mathcal R=\mathbb E\,D^2 Z_0 .
$$
Differentiate in $H$. All fixed derivatives are uniformly bounded in a fixed small ball. In the real uniform limit we have
$$
   \mathbb E Z\operatorname{tr}(ZA)=\tfrac{2}{15}A,\qquad
     D Z_0[A]=AX+XA-2\operatorname{tr}(AX)X,\qquad
                     \mathcal L\longrightarrow\tfrac25 I.          \tag{2}
$$
Indeed a uniform direction in three dimensions has $\mathbb E x_1^4=1/5$ and $\mathbb E x_1^2x_2^2=1/15$, with the remaining entries given by symmetry. Note 1858 supplies the limit. Thus for small perturbations point balance can be solved near the identity with uniform inverse bounds and Taylor remainders. For example the map $H\mapsto H-\mathcal L^{-1}\mathbb E_{\rm new} Z_H$ contracts a sufficiently small ball with derivative norm below $1/2$. The positive definite choice is unique. For two balances use relative polar decomposition and convexity along exponentials as in Section 3 of Note 1858. The support cannot be contained in the eigenspaces of a nonscalar self-adjoint matrix by uniform exclusion of a line and a point in the real uniform limit. The positive definite representative is then unique by polar decomposition.

Project the $k$th orthonormal signal basis element onto real traceless symmetric matrices and call it $E_k$. Thus $\sum_k E_k\otimes E_k=I$ in outer product notation. On outcome $(k,\zeta)$ with $\zeta=\pm1$, the posterior has density $1+\zeta\delta S_k$. Put
$$
            K_k=\mathbb E Z S_k,\qquad
            N_k[A]=\mathbb E(D Z_0[A])S_k .
$$
Expanding the new balance equation to second order gives
$$
 \begin{aligned}
      H&=\zeta\delta H_k+\delta^2 J_k+O(\delta^3),\\
      H_k&=-\mathcal L^{-1}K_k,\\
      J_k&=-\mathcal L^{-1}
                   \left(\tfrac12\mathcal R[H_k,H_k]+N_k[H_k]\right).
 \end{aligned}                                                       \tag{3}
$$
For $a\ne b$, independence and centering give $K_k=o(1)$ and both coefficients are $o(1)$. When $a=b$, on each convergent subsequence absorb the limiting relative rotation into the $E_k$. The two balances have relative condition number $1+o(1)$ and real uniform flags satisfy $\mathbb E[Y_a\mid X_a]=(I-X_a)/2$. Hence
$$
       K_k=\frac{3}{2\sqrt2}\frac{2}{15}E_k+o(1),\qquad
                  H_k=-\frac{E_k}{2\sqrt2}+o(1).
$$
Moreover $\sum_k J_k=o(1)$. The limit of each term in (3) defining $J_k$ is the same quadratic map of $E_k$, equivariant under orthogonal conjugation. Contracting this map against $\sum E_k\otimes E_k=I$ gives a traceless matrix commuting with all rotations, hence zero. This also allows the basis to change at every observation.

For a unit $v$,
$$
 \log|e^{\pm H}v|=\pm v^\top H v+|Hv|^2-(v^\top H v)^2+O(\|H\|^3).
$$
Averaging the two answers cancels the linear term in $\delta$, and after averaging over $k$ the contribution from $J_k$ is $o(\delta^2)$. Taking $v$ as first axis gives
$$
                 \sum_k\big(|E_kv|^2-(v^\top E_kv)^2\big)=1
$$
since positions $21,31$ each contribute squared sum $1/2$. For $a=b$ the main term is $\delta^2/(8d)=q/4$. This proves (1). $\square$

## 3. Paying for large changes

The next lemma uses flag laws with $x$ read from the point alone. Suppose $\pi$ is point-balanced, its point marginal tends to the uniform real law and
$$
               \pi\{|u^\top x|\le r\}\le C r^{1/2}
                 \quad (m^{-b_0}\le r\le1,\ |u|=1)                 \tag{4}
$$
for some $b_0>0$. Let another probability $\rho$ have density $d\rho/d\pi\le m^{o(1)}$ and point balance given by $e^H$. Write $D=D(\rho\Vert\pi)$.

**Lemma 2.** For every unit $v$,
$$
 \log|e^{\pm H}v|=\int f_v^\pm\,d(\rho-\pi)+O(D),
 \qquad
       f_v^\pm(x)=\mp v^\top\mathcal L^{-1}(xx^\top-I/3)v.          \tag{5}
$$
The uniformly bounded linear coefficient depends only on $\pi,v$. When $\rho$ is a random posterior, the linear term has conditional mean zero if the same coefficient is used on all outcomes, and second moment at most a constant times expected $D$.

*Proof.* For $D$ below a sufficiently small fixed constant use $\|\rho-\pi\|_1\le\sqrt{2D}$. This follows by grouping on the event where the density is at least one and its complement and using that binary relative entropy has second derivative at least four in its first argument. The first order expansion of Section 2 has remainder $O(\|\rho-\pi\|_1^2)$, giving (5).

Otherwise let $h$ be the difference of the extreme eigenvalues of $H$, and $u,w$ unit directions for the largest and smallest. The squared $w$ component after normalization has mean $1/3$, so at least $1/5$ of $\rho$ has absolute $w$ component at least $1/\sqrt6$ after transformation. These points satisfy $|u^\top x|\le\sqrt6 e^{-h}$. A width smaller than $m^{-b_0}$ contradicts (4) at that scale and the density bound. For widths in $[m^{-b_0},1]$, binary relative entropy on this event gives $D\ge h/10-O(1)$. For larger widths $h=O(1)$. Now $\|H\|\le h$ and $D$ is bounded below, proving (5). The second moment bound follows from the same total variation inequality. $\square$

The law just after an ordinary step and before the next extra questions may serve as $\pi$. Its density relative to the previous checkpoint is $1+O(\delta)$ and point balance moves by $O(\delta)$. Thus the real uniform limit and (4) persist, reducing $b_0$ if necessary.
