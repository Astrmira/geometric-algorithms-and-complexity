# 145　多方向同时有界会损失多少体积

2026-12-16 · [欧氏球的应用与第 8 问](146_sharp_ball_approximation_lower_bound.md) · [另一种表示判据](143_ball_approximation_and_signed_compression.md)

这里研究实向量空间中的一个独立问题。给一族方向，若它们覆盖所有向量的二阶能量，而不同方向的高次内积平均极小，那么多少体积的向量能在这些方向上同时保持小投影？下面的估计给出 $\sqrt{\ln n}$ 的代价。应用到相邻球的差分时，它会排除球的无对数损失绝对近似。全文的 $n$ 是向量空间维数，在几何应用中等于输入候选点数，环境几何维数另记 $d$。

<a id="volume"></a>

## 1　抽象体积定理

对每个 $n$，给 $\mathbb R^n$ 中一族向量 $v$ 及其概率分布 $\nu$。为方便只写有限支撑，重数及非均匀概率不限，零概率向量丢弃。假设有与 $n$ 无关的 $a,L,C,\gamma>0$ 和固定整数 $p\ge3$ 使

$$
\begin{aligned}
&\|v\|_2\le L,\\
&\mathbb E_\nu\langle v,x\rangle^2\ \ge\ \frac{a}{n}\|x\|_2^2\qquad(x\in\mathbb R^n),\\
&\sup_{v\in\operatorname{supp}\nu}\mathbb E_{w\sim\nu}|\langle v,w\rangle|^p
       \ \le\ C n^{-1-\gamma}.
\end{aligned}\tag{1}
$$

**定理。** 给定任意固定 $A>0$，存在 $b>0$ 和 $n_0$，只依赖 $A$ 和 (1) 的常数，使 $n\ge n_0$ 时
$$
\operatorname{vol}_n\{x\in[-1,1]^n:\ |\langle v,x\rangle|\le b\sqrt{\ln n}
   \ \text{对所有 }v\in\operatorname{supp}\nu\}
< e^{-An}. \tag{2}
$$

体积为通常的 Lebesgue 测度。$b$ 随要求的体积指数改变。设左边的投影门槛为 $B$，记括号内的中心对称凸体为 $K_B$。结论也可读成当 $\operatorname{vol}(K_B)\ge e^{-An}$ 时，$B\gtrsim_A\sqrt{\ln n}$。

**两个必要的区分。** 第一，二阶下界允许最大的特征值远超过 $1/n$。第二，高次上界已含选中同一向量的概率，不能只对不同向量声称。若只给 $n$ 个正交单位基向量，第三项是 $1/n$，$\gamma=0$，而 $B=1$ 已覆盖整个立方体。这也解释了为什么需要多于线性数量的有效方向。

<a id="poincare"></a>

## 2　大体积提供方差，凸性提供维数无关的梯度估计

设 $\operatorname{vol}(K_B)\ge e^{-An}$，令 $X$ 服从标准高斯在 $K_B$ 上的条件分布 $\mu$。对称性给 $\mathbb E X=0$。因 $K_B\subseteq[-1,1]^n$，其标准高斯质量至少
$$
(2\pi e)^{-n/2}e^{-An}.
$$
原点为心、半径 $r\sqrt n$ 的球的标准高斯质量至多 $(\sqrt e\,r)^n$。例如把球的体积用 $e^{n/2}\int_{\mathbb R^n}e^{-\|x\|^2/(2r^2)}\,dx$ 控制，再乘高斯密度的最大值。取充分小的固定 $r=r(A)>0$，这个球至多占条件概率的一半。故
$$
\mathbb E\|X\|^2\ge c_A n,\qquad c_A=r^2/2. \tag{3}
$$

还用到
$$
\operatorname{Var}_\mu f\le\mathbb E_\mu\|\nabla f\|^2. \tag{4}
$$
这是 Brascamp–Lieb 方差不等式的直接推论，参见 [Carlen、Cordero-Erausquin 与 Lieb](https://arxiv.org/pdf/1106.0709#page=2)。为覆盖多面体边界，把 $K_B$ 写成有限个半空间 $\ell_j(x)\le0$ 的交，$\ell_j$ 为仿射函数。对势函数
$$
V_s(x)=\|x\|^2/2+s\sum_j(\max(0,\ell_j(x)))^4
$$
应用该不等式。$V_s$ 二阶连续可微，Hessian 至少为 $I$。让 $s\to\infty$，对归一常数、光滑紧支函数及其梯度用支配收敛。由于 $K_B$ 紧，线性函数和下文的指数函数也可先在包含 $K_B$ 的邻域外截断。由 (4) 有 $\operatorname{Cov}(X)\preceq I$。

<a id="integration"></a>

## 3　有限次分部积分，保留每个低阶项

这个步骤与[谱间隙下的 Stein 核](https://arxiv.org/abs/1703.07707)及 [Fathi 的高阶 Stein 核](https://arxiv.org/abs/1812.02703)有关。这里不要求与正态分布匹配任何高阶矩，也不把有偏差的低阶系数丢掉。所需变体如下直接证明。

对 $Y\in L^2(\mu)$，在光滑函数梯度构成的线性空间上定义泛函
$$
\nabla f\longmapsto \mathbb E[(Y-\mathbb E Y)f(X)].
$$
由 Cauchy–Schwarz 和 (4)，它良定义且范数至多为 $\sqrt{\operatorname{Var}Y}$。延拓到梯度在 $L^2(\mu;\mathbb R^n)$ 中的闭包，再用 Hilbert 空间的 Riesz 表示，得到向量场 $T(Y)$，满足
$$
\mathbb E[(Y-\mathbb EY)f(X)]=\mathbb E\langle T(Y),\nabla f(X)\rangle,\qquad
\mathbb E\|T(Y)\|^2\le \operatorname{Var}Y. \tag{5}
$$

把 $X$ 当作一阶张量 $S_1$。若已有 $j$ 阶随机张量 $S_j$，对每个有序指标 $I$ 定义
$$
(S_{j+1})_{I,i}=(T((S_j)_I))_i .
$$
所有范数都在标准正交基的有序张量积上计算，不要求张量对称。(5) 逐项相加得
$$
\mathbb E\|S_{j+1}\|_{\rm HS}^2\le\mathbb E\|S_j\|_{\rm HS}^2
 \le\mathbb E\|X\|^2\le n. \tag{6}
$$
这里不需要对 $S_j$ 的分量求导。关键是只把这些分量放在 (5) 的 $Y$ 位置。

固定 $v$，写 $Z=\langle v,X\rangle$、$s_j=\langle S_j,v^{\otimes j}\rangle$，$s_1=Z$。把 (5) 用到 $f(x)=e^{t\langle v,x\rangle}$ 可得，对每个实数 $t$，
$$
\mathbb E[s_j e^{tZ}]=(\mathbb E s_j)\mathbb E e^{tZ}
                         +t\mathbb E[s_{j+1} e^{tZ}].
$$
在第一步改用 $f(x)=\langle v,x\rangle$ 还得到 $\mathbb E s_2=\mathbb E Z^2$。因此对 $M_v(t)=\mathbb E e^{tZ}$，
$$
\frac{M'_v(t)}{M_v(t)}
 = P_v(t)+t^{p-1}\frac{\mathbb E[s_p e^{tZ}]}{M_v(t)},\qquad
 P_v(t)=\sum_{j=2}^{p-1}(\mathbb E s_j)t^{j-1},\qquad
 P'_v(0)=\mathbb E Z^2. \tag{7}
$$
这是有限恒等式，没有对矩母函数的对数使用超出收敛域的 Taylor 级数。

## 4　同一方向上既有方差又有小余项

对任意确定的 $p$ 阶张量 $W$，(1) 给
$$
\mathbb E_{v\sim\nu}|\langle W,v^{\otimes p}\rangle|^2
 \le Cn^{-1-\gamma}\|W\|_{\rm HS}^2. \tag{8}
$$
确实，令 $L_0 W(v)=\langle W,v^{\otimes p}\rangle$，则 $L_0 L_0^*$ 在 $L^2(\nu)$ 上的核为 $\langle v,w\rangle^p$。对其二次型取绝对值，用 $2|g(v)g(w)|\le |g(v)|^2+|g(w)|^2$ 及核的对称性，算子范数至多为 (1) 的第三项。$\|L_0\|^2=\|L_0L_0^*\|$ 即得。

记 $R(v)^2=\mathbb E_\mu |s_p|^2$。把 (8) 用于每个 $S_p(X)$ 后积分，再用 (6)，得
$$
\mathbb E_\nu R(v)^2\le Cn^{-\gamma}.
$$
另一方面，(1)、(3) 和 (4) 给
$$
\mathbb E_\nu\mathbb E_\mu Z^2\ge a c_A,\qquad
\mathbb E_\mu Z^2\le\|v\|^2\le L^2.
$$
因此至少 $a c_A/(2L^2)$ 的方向质量满足 $\mathbb E Z^2\ge a c_A/2$。在这批方向里至少有一个还满足
$$
R(v)\le C_A n^{-\gamma/2}. \tag{9}
$$
同一个条件高斯 $\mu$ 用于全部 $v$。构造随机张量的步骤也在选择这个方向之前完成。

## 5　有界投影的对数导数不能长时间像有斜率的低次多项式

固定 (9) 给出的方向。由于 $|Z|\le B$、$\mathbb E Z=0$，有
$$
M_v(t)\ge1,\quad |M'_v(t)/M_v(t)|\le B,\quad
|\mathbb E[s_p e^{tZ}]|\le R(v)e^{B|t|}.
$$
因此对任意 $T>0$，(7) 给
$$
\max_{|t|\le T}|P_v(t)|
 \le B+ C_A T^{p-1} n^{-\gamma/2}e^{BT}. \tag{10}
$$
另一方面 $P_v$ 的次数至多为 $p-2$，原点斜率至少 $a c_A/2$。存在只依赖 $p$ 的常数 $J_p<\infty$，使
$$
\max_{|t|\le T}|P_v(t)|\ge T|P'_v(0)|/J_p\ge c_* T.
$$
只须在 $[-1,1]$ 取 $p-1$ 个互异节点，对 $P_v(Tu)$ 作 Lagrange 插值，$J_p$ 取基函数在零处的导数绝对值之和，$c_*=a c_A/(2J_p)$。

令 $T=\sqrt{\ln n}$，取固定 $0<b<\min(c_*/2,\gamma/4)$，若 $B\le bT$，则 (10) 的第二项至多为 $C_A(\ln n)^{(p-1)/2}n^{-\gamma/4}=o(1)$，与左边至少为 $c_*T$ 矛盾。定理得证。

## 6　独立的定性检查

若只想排除固定 $B$，也可以不用对数导数的长区间估计。在 (7) 中，$P_v$ 的每个固定次数系数有一致界。为说明这一点，对 $j\ge2$ 用 (5)，将 $s_j$ 的定义与 $f(x)=\langle v,x\rangle$ 配合，得
$$
\mathbb E s_j=\mathbb E[(s_{j-1}-\mathbb E s_{j-1})Z].
$$
更直接地，逐次使用 (5) 对 $s_j$ 求二阶矩上界。对每个 $v$ 固定，将前 $j-1$ 个坐标因子收缩后，$S_j$ 的剩余向量正是 $T(s_{j-1})$，因为在梯度闭包内 Riesz 代表唯一、随 $Y$ 线性。故 $\|s_j\|_2\le L\|s_{j-1}\|_2\le L^j$。

沿子列让全部系数收敛。由 (9)、(10)，极限多项式在每个实数上绝对值至多 $B$，但零点斜率至少 $a c_A/2$，不可能。这一检查说明即使把定量步骤换成紧性，仍能排除无对数损失的界。它与主证明共用 (1)–(9)，并非对全部推导的外部复核。

**进一步使用。** [笔记 147 §3](147_ball_lower_bound_cross_checks.md#projection)在门槛为一时对所有方向平均，估计不截立方体的体积和任意投影。[笔记 149 §4](149_radius_palette_dichotomy_for_approximation.md#cost)把 $n^{-\gamma}$ 换成 $1/L$，适用于增加很慢的方向数参数。[笔记 150](150_flatness_inverse_for_halfspace_approximation.md)将同一估计用于并非球面的二次图像。
