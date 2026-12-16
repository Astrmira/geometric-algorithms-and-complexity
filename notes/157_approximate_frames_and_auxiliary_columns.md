# 157　平均高次矩、少量坏方向与附加候选

2026-12-16 · [体积定理](145_stein_frame_volume_obstruction.md#volume) · [投影与字数](147_ball_lower_bound_cross_checks.md#words) · [多源进步比例](156_progress_frequencies_and_common_spheres.md)

将连续查询换成几组复用的有限查询时，有两处变化。经验二阶矩可能在少量方向上失去下界，新加入的查询点也可以变成候选。以下给出一个允许两者同时发生的版本。证明只需要平均高次矩。

<a id="theorem"></a>

## 1　结论

给矩阵 $B$，有 $n$ 列，至多 $n^b$ 行，每行记作 $v^\top$。在行上有概率分布 $\nu$，允许重复行和非均匀概率。固定 $a,L,C,\gamma>0$ 与整数 $p\ge3$，假设
$$
\begin{aligned}
&\|v\|\le L,\\
&\left\|\mathbb E_\nu vv^\top-G\right\|_{\mathrm{HS}}^2
      \le C n^{-1-\gamma},\qquad G\succeq (a/n)I_n,\\
&\mathbb E_{v,w\ {\rm 独立},\ \nu}|\langle v,w\rangle|^p
      \le C n^{-1-\gamma}.
\end{aligned} \tag{1}
$$
这里 $\mathrm{HS}$ 为 Hilbert–Schmidt 范数。另给行答案空间中的任意子空间 $U$，维数为 $o(n/\ln n)$。可用它表示附加列的所有实权组合、常数偏移或其他固定的线性误差。

**定理 1。** 对任意 $\epsilon>0$，有常数 $c_\epsilon>0$，使充分大的 $n$ 上，对任意 $T\subseteq[n]$、$J=[n]\setminus T$ 和任意固定答案向量 $z$，满足
$$
y\in\{0,1\}^J,\qquad
\exists x\in\mathbb R^n,\ u\in U,\quad
x_J=y,\quad \|Bx+u-z\|_\infty\le c_\epsilon\sqrt{\ln(2n)} \tag{2}
$$
的不同 $y$ 至多 $e^{\epsilon n}$ 个。常数可依赖 (1) 中的固定参数。足够大的起点还依赖维数余量的收敛速度。

**推论 2。** 令 $P\subseteq[n]$ 由独立等概率保留每个标签得到。任取固定 $\delta\in(0,1)$。除去概率 $e^{-\Omega_\delta(n)}$，每个 $T\subseteq P$、$|T|\le(1-\delta)|P|$ 都有
$$
\inf_{\operatorname{supp}w\subseteq T,\ u\in U}
 \|B(\mathbf1_P-w)+u\|_\infty>c_\delta\sqrt{\ln(2n)} . \tag{3}
$$
实权可以任意大，甚至无需非负。$U$ 在抽取 $P$ 前固定。证明同[笔记 147 §5](147_ball_lower_bound_cross_checks.md#words)，先限制 $|P|\le(1/2+\delta/8)n$。此时 $|T|\le(1/2-\delta/4)n$。固定 $T$ 时，$P$ 在 $T$ 内全为一，外面至多 $e^{\epsilon n}$ 种可能。令 $H$ 为自然对数二元熵，取 $\epsilon<\ln 2-H(1/2-\delta/4)$，对 $T$ 并合即可。取下确界时有限维子空间是闭的。

<a id="projection"></a>

## 2　取出一个大子空间

丢掉满足 $\mathbb E_w|\langle v,w\rangle|^p>n^{-1-\gamma/2}$ 的行。丢掉的概率质量至多 $Cn^{-\gamma/2}$，丢掉的二阶矩为半正定矩阵 $D$，其迹至多 $CL^2n^{-\gamma/2}$。在 $\mathbb E_\nu vv^\top-G$ 中绝对值大于 $a/(4n)$ 的特征值至多 $O(n^{1-\gamma})$ 个。$D$ 中大于 $a/(4n)$ 的特征值至多 $O(n^{1-\gamma/2})$ 个。令 $Z$ 是这两组特征向量的公共正交补，则
$$
\operatorname{codim}Z=O(n^{1-\gamma/2}),\qquad
\mathbb E_{\nu'}\langle v,x\rangle^2\ge (a/(2n))\|x\|^2\quad(x\in Z), \tag{4}
$$
其中 $\nu'$ 为保留下来的行重新归一化后的分布。由[笔记 145 式 (8)](145_stein_frame_volume_obstruction.md#integration)，对 $Z$ 上任意 $p$ 阶张量 $S$，
$$
\mathbb E_{\nu'}|\langle S,(\pi_Z v)^{\otimes p}\rangle|^2
  \le 2 n^{-1-\gamma/2}\|S\|_{\mathrm{HS}}^2 . \tag{5}
$$
理由是把 $S$ 等距嵌入全空间，再对未投影的保留行用行和界。逐对向量的内积绝对值在投影后未必变小。

写 $B'$ 为保留行矩阵。定义
$$
W=\sqrt{\ln(2n)}\,\{x\in Z:\|B'x\|_\infty\le1\}.
$$
对每个线性子空间 $E\subseteq Z$ 有
$$
\operatorname{vol}_{\dim E}(\pi_E W)\le C_1^n . \tag{6}
$$
这是[笔记 147 §3](147_ball_lower_bound_cross_checks.md#projection)在 $Z$ 上的证明。为逐项检查，条件高斯取在 $Z$ 中，二阶方差下界用 (4)，所有高阶张量都在 $Z$ 中，余项只需 (5)。在该文的插值中取 $T=(\gamma/8)\ln n$，得到未放大凸体上的条件高斯二阶矩为 $O(n/\ln n)$。因 $\dim Z\sim n$，高斯小球估计给其体积至多 $(C_2/\sqrt{\ln(2n)})^{\dim Z}$。放大后体积至多常数的 $n$ 次方。任意子空间中一份标准高斯由行范数和行数的并合界，以至少一半概率落在 $C_3 W$ 的截面内。将该截面的半份放到投影的一半处并积分，得 (6)。

<a id="extra"></a>

## 3　忘掉坐标和允许外部列可以同时做

把 $\mathbb R^J$ 嵌入全坐标，令 $E=Z\cap\mathbb R^J$，$F=\mathbb R^J\ominus E$。记 $f=\dim F$，则 $f\le\operatorname{codim}Z=o(n/\ln n)$。以下先将答案限制到保留行。取商空间
$$
\mathcal Y=\mathbb R^{\#\text{保留行}}/B'\pi_Z\mathbb R^T
$$
并用最大范数的商范数。商映射记为 $Q$。这一消去可能涉及线性多个自由坐标，不能把所有实权各自量化到细网格。

用 $U'$ 表示 $U$ 在保留行的限制。条件 (2) 使
$$
QB'\pi_Z y-Qz'
$$
到子空间 $D_0=Q(U'+B'Z^\perp)$ 的距离至多 $c_\epsilon\sqrt{\ln(2n)}$，其中 $z'$ 是 $z$ 在保留行的限制。确实，$x-y\in\mathbb R^T$，其投影到 $Z$ 的部分被商掉，余下部分落在 $Z^\perp$。$D_0$ 的维数仅为 $o(n/\ln n)$。

固定 $c\in(0,1)$ 暂代 $c_\epsilon$。选一份可行字作参照。所有可行字的 $QB'\pi_Z y$ 两两相距至多 $L\sqrt n$，因此对应的近似点在 $D_0$ 中落在一个半径 $L\sqrt n+2c\sqrt{\ln(2n)}$ 的球里。用半径一的网覆盖这些近似点，按有限维范数球的体积比较，网点数至多
$$
(1+O_L(\sqrt n))^{\dim D_0}=\exp(o(n)).
$$
这一界与 $z$ 的大小、子空间基底的条件数无关。

落在同一网格中的两个字 $y,y_0$ 满足
$$
\|QB'\pi_Z(y-y_0)\|_{\mathcal Y}\le 2c\sqrt{\ln(2n)}+2
                                    \le 3c\sqrt{\ln(2n)}
$$
对足够大的 $n$ 成立。按商范数定义，可找 $w_T\in\mathbb R^T$，使 $\pi_Z(y-y_0+w_T)\in 3cW$。再投到 $E$，$w_T$ 的贡献消失，故
$$
\pi_E(y-y_0)\in 3c\,\pi_E W . \tag{7}
$$

## 4　不能在投影后直接数格点

$\pi_E$ 可能把不同二进字叠在一起。仍在 $\mathbb R^J$ 中计数，取
$$
V=(\pi_E W)\oplus n B_2(F),
$$
其中 $B_2(F)$ 是 $F$ 的单位球。由 (6) 及 $f=o(n/\ln n)$，$\operatorname{vol}_{|J|}V\le C_4^n$。由 (7) 和 $\|y-y_0\|\le\sqrt n$，同格所有字都在 $y_0+3cV$ 内。

另一方面，对 $Y$ 在 $[-1/2,1/2]^J$ 上均匀，$\pi_E Y\in C_5W$ 的概率至少为一半。对每个保留行只需估计 $\langle\pi_E v,Y\rangle$，系数范数至多 $L$，用独立有界和的尾界后对至多 $n^b$ 行并合。$F$ 方向已由 $\sqrt n$ 的半径控制。因此 $Y\in C_6 V$ 的概率至少为一半。

取固定大整数 $l$，令 $3c=2^{-l}$。对同一网格内的字集 $\mathcal A$，每个有序 $l$ 元组取中心 $\sum_{j=1}^l 2^{-j}y_j$，再加 $2^{-l}Y$，只留上段的好 $Y$。不同中心的这些小块内部不交，且都在 $(1+C_6)2^{-l}V$ 的一个平移中。故
$$
\tfrac12|\mathcal A|^l 2^{-l|J|}
 \le C_4^n(1+C_6)^{|J|}2^{-l|J|}.
$$
先取 $l$ 足够大，使 $|\mathcal A|\le e^{\epsilon n/2}$，再并合 $\exp(o(n))$ 个网格，得到定理 1。空投影空间采用体积一的约定。

<a id="product"></a>

## 5　两组随机参数可以交叉复用

设 $v=v(a,b)$，$a,b$ 独立，$\|v\|\le L$，$G=\mathbb E vv^\top\succeq(c/n)I$。取独立的 $u$ 份 $a$ 和 $w$ 份 $b$，组成全部 $uw$ 行，取均匀经验分布。对 $k=2,p$，令
$$
A_k=\mathbb E|\langle v(a,b),v(a,b')\rangle|^k,\qquad
D_k=\mathbb E|\langle v(a,b),v(a',b)\rangle|^k,
$$
撇号为相应独立副本。记 $H_p$ 为两个参数都独立时的 $p$ 阶内积绝对矩。则
$$
\begin{aligned}
\mathbb E\|\widehat G-G\|_{\mathrm{HS}}^2
 &\le A_2/u + D_2/w + L^4/(uw),\\
\mathbb E\mathbb E_{\hat\nu\times\hat\nu}|\langle v,v'\rangle|^p
 &\le H_p + A_p/u + D_p/w + L^{2p}/(uw).
\end{aligned} \tag{8}
$$
展开有序行对之和。两指标都不同的项在第一式中由独立性抵消，第二式中按 $H_p$ 计算。只共享第一或第二指标的比例分别不超过 $1/u,1/w$，且 $\langle vv^\top,v'v'^\top\rangle_{\rm HS}=\langle v,v'\rangle^2$。全相同的比例 $1/(uw)$。此即 (8)。

若两式右端都为 $O(n^{-1-\gamma})$，且行数至多是 $n$ 的固定次幂，Markov 不等式允许同时选到满足 (1) 的两组有限参数，常数只需扩大固定倍数。还可让指数略小并使成功概率趋于一。这里没有将共用某一参数的两行误当作独立行。

一个单参数版本也有用。对满足笔记 145 条件的分布独立抽 $n^{1+\beta}$ 行，$\beta>0$ 固定。只有同指标项需另算，两个误差期望最多在原来的高次矩外各添 $O(n^{-1-\beta})$。于是只用略超线性个见证查询仍然能保留整个对数的阶，常数可依赖 $\beta$。
