# 149　允许多少种半径会改变球的绝对近似代价

2026-12-16 · [手册第 8 问及证明](146_sharp_ball_approximation_lower_bound.md) · [局部化](144_local_half_mass_equivalence_for_balls.md) · [强网的半径选择](138_ball_aperture_and_nested_obstructions.md)

第 8 问的对数来自多一个可独立改变的参数。这里给出可检验的量化版本。与强网的半径选择问题相比，本篇没有坐标位长、球心直径或点球间隔约束，控制的是所有查询的绝对频率误差。

## 1　两个结论

固定 $d\ge2$，$\lambda=(d+1)/(2d),\ \alpha=1-\lambda$。指定非空半径表 $\mathcal R\subset(0,\infty)$，$N_d(\eta;\mathcal R)$ 表示[笔记 146](146_sharp_ball_approximation_lower_bound.md)的最坏样本需求，但只须回答半径属于 $\mathcal R$ 的球。仍是从任意有限地集中选无重复子集。

**定理 A　最坏的 $L$ 种半径。** 对整数 $L\ge1$，小 $\eta$ 时有
$$
\sup_{1\le\#\mathcal R\le L} N_d(\eta;\mathcal R)
\asymp_d
\eta^{-1/\lambda}
\big[\ln(2+\min\{L,\eta^{-1}\})\big]^{1/(2\lambda)}. \tag{1}
$$
常数一致，$L$ 可随 $\eta$ 增长。下界只需 $[1,2]$ 内的半径。本式的计数是**可以选最坏半径表**。

**定理 B　预先固定任意半径表。** 定义
$$
\mathcal C(\mathcal R)
=\limsup_{\eta\downarrow0}\eta^{1/\lambda} N_d(\eta;\mathcal R).
$$
若 $\#\mathcal R=L<\infty$，则
$$
\mathcal C(\mathcal R)\asymp_d [\ln(2+L)]^{1/(2\lambda)}. \tag{2}
$$
事实上对每个固定有限表，足够小的所有 $\eta$ 都有对应下界，**开始适用的尺度可依赖整张表**。若 $\mathcal R$ 无限，即使只有一个聚点或半径之间的比例任意大，$\eta^{1/\lambda}N_d(\eta;\mathcal R)$ 也趋于无穷。由此，手册所问的无对数上界在允许依赖半径表的常数下成立，当且仅当表为有限集。无限表的发散速率未由 (2) 一律确定。

记
$$
F_L(n)=n^\alpha\sqrt{\ln(2+\min\{L,n\})}.
$$
证明先给所有表统一的上界，再在归一化倒半径能分开的尺度证明相应下界。

## 2　上界如何同时使用原始和对偶计数

半径表固定时不能随意微调半径。开球与闭球的两套论证分别成立。给定有限个开球的图样，可在排列计数的证明内临时略缩各球，闭球则略扩，保留每种图样的预选见证，避免边界平局。下界使用的随机位移 $t$ 有连续密度，几乎必然不遇平局。

任一 $m$ 点限制上，单一半径的球迹数为 $O_d(m^d)$，因为在球心空间只切出 $m$ 个同半径球的隶属图样。$L$ 种时至多 $C_d Lm^d$。任意半径的 VC 维有统一常数上界，故[笔记 139 §3.1](139_handbook47_relative_approximations.md#positive)的打包证明给任一两两对称差大于 $t$ 的子族大小
$$
O_d\big(L(m/t)^d\big)\qquad(0<t<m). \tag{3}
$$
这里必须保留对 $L$ 的线性依赖。打包证明中的单差图定向计数使用全体球的 VC 维上限，可完全独立于 $L$，只有最后的迹数界带 $L$。如 $L>m$，在 $1\le t<m$ 时对全体球用指数 $d+1$ 的打包界，得到 $O_d((m/t)^{d+1})=O_d(m(m/t)^d)$。若 $0<t<1$ 则直接数全体球的 $O_d(m^{d+1})$ 个迹。因此 (3) 中的 $L$ 可换为 $L'=\min(L,m)$。

在 $m$ 个未定号点上，按[笔记 146 §6](146_sharp_ball_approximation_lower_bound.md#upper)取低交叉配对，任一球分开至多 $C_d T$ 对，其中 $T=m^{1-1/d}$。这是对偶信息，其常数与可用半径数无关。每对用相反符号，若有单点先取出留空。行向量在配对坐标上变成每对之差，二范数至多 $C_d\sqrt T$。两行相差 $t$ 个标签时，差向量范数至多 $\sqrt{2t}$。

取半径 $T2^{-i}$ 的极大分离族，$i=0,1,\dots$，直到所有不同迹都出现。每个代表接到上一级某个最近的父代表。由 (3)，第 $i$ 层的代表数至多 $C_d L'm\,2^{di}$。层零付代表本身，其余付父子差。取归一阈值
$$
c_i=B_d\sqrt{\ln(2+L')+i}.
$$
按[笔记 139 §4 的离散部分着色](139_handbook47_relative_approximations.md)，非零约束的总熵至多
$$
C'_d L'm\sum_{i\ge0}2^{di}\exp(-c_i^2/4)
\le\lfloor m/2\rfloor/10
$$
只须使 $B_d$ 充分大，$m\ge2$。可固定超过四分之一的配对，其余整对仍为零。沿一条链支付至多
$$
C_d\sqrt T\left(c_0+\sum_{i\ge1}2^{-i/2}c_i\right)
=O_d(F_L(m)).
$$
每轮重新配对尚为零的点，先前未配的单点也放回。点数按统一几何比例缩小，最后至多一个单点，任意定号。由 $\alpha>0$，总误差 $O_d(F_L(n))$，总和绝对值至多一。若只用 (3) 而没有配对提供的层零范数，这一步会多付 $L$ 的幂次。

用平衡着色对半抽取，样本不超过 $k$ 时的频率误差为 $O_d(F_L(k)/k)$。求和时若从 $k$ 增至 $2^jk$，根号内的对数至多增加 $j\ln2$，不会破坏几何求和。代入 (1) 右侧的充分大常数倍即得上界。同样的着色还给出[笔记 146 式 (10)](146_sharp_ball_approximation_lower_bound.md#upper)的连续舍入，代价换成 $C_d F_L(n)$。

<a id="graph"></a>

## 3　任意半径比下的共同坐标

先取 $L$ 个不同半径，把空间整体缩放到最小半径为一。记归一化倒半径 $\kappa\in(0,1]$，即原表最小值除以原半径。写点为 $(u,y)\in\mathbb R^{d-1}\times\mathbb R$，令
$$
S(z)=\sqrt{1-\|z\|^2},\qquad
g_{a,\kappa}(u)=\frac{S(a-\kappa u)-S(a)}{\kappa}.
$$
参数 $a$ 在零附近的小球中，$u,y,t$ 都在零附近。球心和半径取为
$$
\left(\frac a\kappa,\ t-\frac{S(a)}\kappa\right),\qquad 1/\kappa .
$$
上边界恰好为 $y=t+g_{a,\kappa}(u)$。下边界一致远低于点片，故成员条件为 $t>D_x(a,\kappa)=y-g_{a,\kappa}(u)$。垂直移动 $t$ 不改变球半径。

表面上的 $1/\kappa$ 不会使局部导数发散，因为
$$
g_{a,\kappa}(u)=\int_0^1\frac{(a-s\kappa u)\cdot u}{S(a-s\kappa u)}\,ds .
$$
在固定小片上对 $0\le\kappa\le1$ 光滑，所需有限阶导数一致有界。$\kappa=0$ 只用于连续延拓。固定中心参数 $a$ 的光滑紧支密度，取 $t$ 在固定区间独立均匀。让点片比它小，所有 $D_x$ 到区间边界都有固定余量。$\kappa$ 在 $L$ 个值中均匀选择。

在点片内放 $n=m^d$ 点网格，格距 $\Delta\asymp_d n^{-1/d}$，$h=\theta\Delta$。用[笔记 146 §2](146_sharp_ball_approximation_lower_bound.md#shell)的 $\psi$ 及同样的 $J$，设
$$
v(a,\kappa,t)_x=\psi((t-D_x(a,\kappa))/h)/\sqrt{nh}.
$$
每行只使用**同一许可半径**的 $J+2$ 个球。

### 3.1　二阶能量

固定 $\kappa$。对两点 $x=(u,y),x'=(u',y')$，若 $|y-y'|\ge 2\|u-u'\|$，则 $|D_x-D_{x'}|\ge c\|x-x'\|$，因为点片可使 $\|\nabla_u g\|\le1/2$。选 $\theta$ 小时非对角相关核在此处为零。

否则 $\|u-u'\|\asymp\|x-x'\|$。取 $e=(u-u')/\|u-u'\|$。写 $G(z)=z/S(z)$，有 $\nabla_u g=G(a-\kappa u)$，$DG(z)\succeq I$。沿 $u'$ 到 $u$ 的线段积分得
$$
\partial_{a,e}\big[g_{a,\kappa}(u)-g_{a,\kappa}(u')\big]\ge\|u-u'\|.
$$
除以 $\|u-u'\|$ 后的差关于 $a$ 的各所需阶导数一致有界，沿 $e$ 的一阶导数至少为一。沿此方向作一维换元，再积掉垂直坐标，归一化差的密度及前 $2J$ 阶导数一致有界。这里可将密度支撑放在稍大光滑片内部，换元后的密度在两端邻域为零。恢复尺度后，第 $j$ 阶密度导数至多 $C_j\|x-x'\|^{-1-j}$。

由此完全适用笔记 146 的消失矩和逐行绝对和计算。得
$$
\mathbb E vv^\top\succeq (c_d/n) I_n. \tag{4}
$$
$\theta$ 可在选择半径表之前固定。对一条壳，格点小立方体并集位于厚度 $O_d(h)$ 的图像带，故 $\|v\|\le C_d$。

### 3.2　不同曲率的相切也付出角带代价

令 $\rho=\|a-a'\|+|\kappa-\kappa'|$、$f=g_{a,\kappa}-g_{a',\kappa'}$，先设 $\rho>0$。在整个点片上，以下两个条件至少一个成立。

- 若 $\|a-a'\|\ge\rho/2$，沿 $a-a'$ 的单位方向有 $\partial_e f\ge c\rho$。这是因为在零点梯度差为 $G(a)-G(a')$，在片内的改变量至多 $C\rho\|u\|$。
- 若 $|\kappa-\kappa'|\ge\rho/2$，有 $|\partial_{11}f|\ge c\rho$。在零点，$\partial_{11}g_{a,\kappa}=-\kappa(DG(a))_{11}$，其中 $(DG(a))_{11}\ge1$，其在足够小的 $a$ 片内的 Lipschitz 常数可以任意小，因为 $D^2G(0)=0$。故零点的绝对差至少 $\rho/4$。片内变化同样是 $O(\rho\|u\|)$。

上述变化量估计用的是几何参数差 $\rho$，来自对参数取一次导数和前面的光滑性，不能改成两个各自 $O(\|u\|)$ 的误差。

若两条壳相遇，$|t-t'|\le C(\rho+h)$。用格点小立方体代替公共点，它们的并投影到
$$
|f(u)+t-t'|\le Ch.
$$
第一种情形沿 $e$ 切片长度至多 $Ch/\rho$。第二种沿第一坐标切片，一阶导数绝对值小于 $\sqrt{h\rho}$ 的部分长至多 $C\sqrt{h/\rho}$，其余至多两段单调区，各自也只贡献 $C\sqrt{h/\rho}$。再乘纵向的 $O(h)$ 厚度并按 $nh$ 归一，得到
$$
|\langle v,v'\rangle|\le C\min(1,\sqrt{h/\rho})
                    \,\mathbf1_{\{|t-t'|\le C(\rho+h)\}}. \tag{5}
$$
$\rho=0$ 时使用一。$d=2$ 时切片恰好是一维，仍适用。

### 3.3　支付半径表的大小

假设不同倒半径间距至少为 $h$。固定第一行，第二行随机。$\rho\le 2^j h$ 且 $|t-t'|\le C(2^j h+h)$ 的概率至多
$$
C(2^j h)^{d-1}\cdot(2^j h)\cdot\frac{1+2^{j+1}}{L}.
$$
三项分别来自 $a',t',\kappa'$。按 $\rho\le h$ 及其外二进环带，对固定 $p>2(d+1)$ 用 (5) 并求和，
$$
\sup_v\mathbb E_{v'}|\langle v,v'\rangle|^p
\le \frac{C h^d}{L}\sum_{j\ge0}2^{j(d+1-p/2)}
\le\frac{C_d}{n L}. \tag{6}
$$
若 $L=1$，间距条件为空。

<a id="cost"></a>

## 4　体积和样本大小

[笔记 145](145_stein_frame_volume_obstruction.md#volume)的证明只需把其第三项换为 $C/(nL)$。对每个 $A>0$ 均可取 $b_A>0$，使
$$
\operatorname{vol}\{x\in[-1,1]^n:\sup_v|\langle v,x\rangle|\le b_A\sqrt{\ln(2+L)}\}<e^{-An}.
$$
确实，余项的均方界变成 $C/L$，取插值区间长度 $\sqrt{\ln(2+L)}$，当 $L$ 超过固定常数后，笔记 145 (10) 的余项至多
$C_A(\ln(2+L))^{(p-1)/2}L^{-1/2}(2+L)^{b_A}=o(1)$，先取 $b_A<1/4$ 且低于斜率要求。对剩余有界的 $L$，(4) 把集合限制在半径 $C b_A\sqrt{n\ln(2+L)}$ 的欧氏球内，体积至多 $(C' b_A\sqrt{\ln(2+L)})^n$。再减小 $b_A$ 即可。这给出统一常数，未让上界的常数随 $L$ 漂移。

由壳是允许查询的固定差分，得到[笔记 146 (9)](146_sharp_ball_approximation_lower_bound.md#volume)在 $F_L$ 尺度的版本。在间距假设下 $L\le1+1/h$，$\ln(2+L)$ 与 $\ln(2+\min(L,n))$ 一致可比。用 §2 的上界处理连续余项，再用[二进制位转换](146_sharp_ball_approximation_lower_bound.md#binary)。于是有常数 $b,\rho>0$ 与一份网格子集，使误差不超过 $bF_L(n)/n$ 就必须选多于 $\rho n$ 个点。所有比例常数只依赖 $d$ 及预先固定的标准点片。这里还可按[实权覆盖](146_sharp_ball_approximation_lower_bound.md#signed)允许支撑在网格内的任意实权。

**证明 A。** 给定 $n=m^d$，在 $[1/2,1]$ 内等距选 $L_*=\min(L,m)$ 个倒半径，含端点一，若只有一个就选一。间距至少 $h$，因为可事先取 $h\le1/(4m)$。有
$\ln(2+L_*)\asymp_d \ln(2+\min(L,n))$。给定小 $\eta$，记
$$
M=\eta^{-1/\lambda}[\ln(2+\min(L,\eta^{-1}))]^{1/(2\lambda)}.
$$
取 $m=\lfloor(cM)^{1/d}\rfloor$，$c>0$ 为充分小的固定常数。则 $n\asymp cM$ 且 $n\ge\eta^{-1}$ 对所有充分小的 $\eta$ 一致成立，因为 $1/\lambda>1$。故 $bF_{L_*}(n)/n\ge\eta$，给出 (1) 的下界。

**证明 B。** 对任何固定有限表，归一化后最小正间距为固定正常数，若只有一个值就没有条件。故充分大的所有 $m$ 都可用 (6)，此时也有 $m\ge L$。同上反演即得 (2)。无限表包含任意大的有限子表。给定任意倍数，先选大到使 (2) 的统一下界超过它的有限子表，再取足够小的误差。限制的单调性给出所说的趋于无穷。证毕。

## 5　可以检验的预测和剩余问题

- 对 $\mathcal R=\{2^j:j\ge0\}$，尺度 $n=m^d$ 上可用 $j=0,\ldots,\lfloor\log_2 m\rfloor$，所以至少有
  $$
  \Omega_d\big(\eta^{-1/\lambda}[\ln\ln(1/\eta)]^{1/(2\lambda)}\big)
  $$
  的需求。这里只给下界，尚未给这张表匹配的上界。
- 对一张给定表和一个有限尺度，可在全部有限子表里，最大化按子表最小半径归一后的倒半径 $h$ 分离数。这个数给 (6) 的一个充分下界证据。尚未证明所有困难输入都能从一个同尺度的这种子表恢复。
- 固定有限表和区间内任意变半径的差别，已在频率问题得到明确判据。[笔记 138](138_ball_aperture_and_nested_obstructions.md)讨论的是命中、间隔和不同的尺度。两边都看半径间距，不能拿一个模型的上界替代另一个。
