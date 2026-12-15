# 140　有限仿射空间中的删行、逆定理与线性稳定性

2026-12-16 · [第 9 问的两种口径](139_handbook47_relative_approximations.md) · [统一理论计划](../docs/monograph-plan.md#inverse)

**问题。** 从全部仿射超平面里撤掉 $t$ 条频率要求，最小样本能缩小多少？如果接近这个预算能允许的最大缩减，样本和被撤掉的平面各是什么形状？

下文给出一条有限规模的不等式及其逆向。可逐个删除任意超平面，无需先约定整批平行类。近等号会同时迫使样本接近一个仿射子空间，删除集合接近由它确定的全部法向平行类。证明只用对称设计计数和初等线性代数。它对这一类集合系有效，尚未推广到欧氏球。

## 1　模型与三条结论

固定素数幂 $q$、整数 $d\ge2$。令 $X=\mathbb F_q^d,\ N=q^d$，所有仿射超平面构成 $\mathcal H$。一个方向 $\nu$ 是非零线性泛函模非零标量。每个方向给出 $q$ 个平行超平面，方向数 $r=(q^d-1)/(q-1)$。设 $S\subseteq X$ 非空，$s=|S|$。删去任意集合 $\mathcal D\subseteq\mathcal H$，$t=|\mathcal D|$。对保留的超平面要求

$$
p_H=\frac{|S\cap H|}{s},\qquad e_H=p_H-1/q,\qquad
|e_H|\le\delta/q\quad(H\notin\mathcal D),\qquad 0\le\delta\le1/(4q).
$$

这是相对近似 $p=1/q$，额外允许 $\delta=0$ 表示精确复现。

**定理 1　删行代价。** 对任意这样的 $S,\mathcal D$，

$$
\frac Ns\le 1+(1-1/q)t+r\delta^2. \tag{1}
$$

在 $\delta=0$ 时，等号成立当且仅当 $S$ 是某个仿射子空间 $F=x_0+U$，$\mathcal D$ 正好为

$$
\mathcal B(F)=\{H:\text{定义 }H\text{ 的法向泛函在 }U\text{ 上为零}\}.
$$

若 $F$ 余维为 $h$，则 $|\mathcal B(F)|=T_h=q(q^h-1)/(q-1)$，$|F|=q^{d-h}$。这包括 $h=0,d$。在非零误差下同一构造照样可用。

**定理 2　有限稳定性。** 设 $t>0$，定义无量纲误差

$$
\epsilon=\frac{\big|N/s-1-(1-1/q)t\big|+r\delta^2}{t}.
$$

若 $\epsilon\le1/(1000d)$，存在余维 $1\le h\le d$ 的仿射子空间 $F$，使

$$
|\mathcal D\mathbin{\triangle}\mathcal B(F)|\le25d\epsilon\,t,\qquad
|S\mathbin{\triangle}F|\le50d\epsilon\,|F|. \tag{2}
$$

常数未优化。若只知道 $s$ 达到最优量级而无接近等号的假设，此结论未必适用。

**定理 3　第一道门槛。** 固定 $0<\alpha\le1$。若 $t\le(1-\alpha)q$，则

$$
s\ge c\,\frac{\alpha^2}{1+\alpha r\delta^2}\,N \tag{3}
$$

其中 $c>0$ 绝对。特别地，在第 9 问反例的 $d=3,\delta=1/(4q)$ 下，删掉任意不超过 $(1-\alpha)q$ 行仍需常数比例的点。删掉整整一个方向的 $q$ 行后，只需 $q^2$ 点。故要让代价成为 $o(q^3)$，删行数至少为 $(1-o(1))q$，首项可达。

## 2　每个方向的能量和损失

计数两点共有的超平面，或把法向平行类逐类相加，得到

$$
A^\top A=q^{d-1}I+\frac{q^{d-1}-1}{q-1}\mathbf1\mathbf1^\top,\qquad
\frac Ns-1=q\sum_{H\in\mathcal H} e_H^2. \tag{4}
$$

第二式把第一式作用于 $\mathbf1_S/s-\mathbf1_X/N$ 后取内积。逐坐标版本为

$$
Y(x)=N\mathbf1_S(x)/s-1=q\sum_{H\ni x}e_H. \tag{5}
$$

每方向删掉 $\ell_\nu$ 行，记 $a_\nu=\ell_\nu/q$、$E_\nu=\sum_{H\in\mathcal D,\ \operatorname{dir}H=\nu}e_H^2$。以下是逆向所需的加强版。

$$
D_\nu=(1-1/q)a_\nu-E_\nu\ \ge\ \tfrac12 a_\nu(1-a_\nu). \tag{6}
$$

**证明。** 暂省略下标。若 $\ell=0$ 显然。若 $\ell=q$，则 $E=\sum p_H^2-1/q\le1-1/q$，等号要求全部样本落在该方向的同一张平面上。若 $1\le\ell\le q-1$，删去各行质量之和 $P$ 满足 $|P-\ell/q|\le(q-\ell)\delta/q\le1/(4q)$，因为整类质量之和为一。故

$$
q^2E\le(qP-1)^2+\ell-1\le(\ell-3/4)^2+\ell-1
=\ell^2-\ell/2-7/16.
$$

第一步用非负质量的平方和至多为和的平方。对 $\ell=1$ 也有 $|qP-1|\le1/4$。因此
$q^2D\ge\ell(q-\ell-1/2)+7/16\ge\ell(q-\ell)/2$，即 (6)。证毕。

保留行贡献至多 $q\cdot qr(\delta/q)^2=r\delta^2$。代入 (4)、(6)，得 (1) 及

$$
q\sum_\nu D_\nu\le 1+(1-1/q)t+r\delta^2-N/s. \tag{7}
$$

当 $\delta=0$ 取等，(6) 强制每一类全删或全留。全删方向各有一张平面包含 $S$，故都消去 $S$ 的仿射包的平移空间。反之每个消去该空间的方向都不可能保留，因为某行质量为一而另一些为零。于是 $\mathcal D=\mathcal B(\operatorname{aff}S)$，(1) 的等号给 $s=|\operatorname{aff}S|$，即 $S=\operatorname{aff}S$。反向若 $S=F$，每个未删方向限制在 $U$ 上非零，$q$ 个纤维等大。定理 1 得证。

<a id="inverse"></a>

## 3　从近等号恢复子空间和删除集合

下证定理 2。记 $\tau=t/q$，则 $\sum a_\nu=\tau$，由 (7) 有 $\sum D_\nu\le\epsilon\tau$。若 $\epsilon=0$ 已由定理 1 解决。称 $a_\nu>0$ 且 $D_\nu\le4\epsilon a_\nu$ 的方向为好方向。其余方向合计 $a_\nu$ 至多 $\tau/4$。

**先找一个大平坦部分。** 每个好方向由 (6) 有 $a_\nu\ge1-8\epsilon$。在该方向的全部平面上，

$$
\max_H p_H\ \ge\ \sum_H p_H^2
 \ \ge\ E_\nu+1/q
 \ \ge\ (1-1/q)a_\nu-4\epsilon a_\nu+1/q
 \ \ge\ 1-12\epsilon .
$$

取好方向法向量空间的一组基，维数为 $h$。对应的 $h$ 个大质量平面之交是余维 $h$ 的仿射子空间 $F$，且 $|S\setminus F|\le12d\epsilon s$。好方向都在该法向空间中，至少占删行量的 $3/4$，故 $t\le4T_h/3$。

**排除其他方向大量缺行。** 由 $\epsilon$ 定义，

$$
N/s\le 1+(1-1/q)t+\epsilon t\le(4/3+8\epsilon/3)q^h. \tag{8}
$$

若一个方向在上述法向空间外，它的每张平面至多含 $|F|/q$ 个 $F$ 中点。因此 $p_H\le(4/3+8\epsilon/3)/q+12d\epsilon\le3/4$。当 $a_\nu\le7/8$，(6) 给 $D_\nu\ge a_\nu/16$。当 $a_\nu>7/8$，用 $E_\nu\le\sum_H p_H^2-1/q\le3/4-1/q$，亦有 $D_\nu\ge a_\nu-3/4\ge a_\nu/16$。这里的和在单个方向上取。故
$|\mathcal D\setminus\mathcal B(F)|\le16\epsilon t$。

**恢复尚未删掉的部分。** 对每个法向空间内的方向，唯一包含 $F$ 的平面质量至少 $1-12d\epsilon$，超过 $(1+\delta)/q$，必须删除。其余平面合计质量至多 $12d\epsilon$，每条保留行至少需 $(1-\delta)/q$，故该方向保留不超过 $16d\epsilon q$ 行，合计
$|\mathcal B(F)\setminus\mathcal D|\le16d\epsilon T_h$。由 $(1-16d\epsilon)T_h\le t$ 得 (2) 第一式。

又 $t\le T_h+16\epsilon t$，所以 $N/s\le q^h+17\epsilon t\le (1+46\epsilon)q^h$，其中用了 $t\le4T_h/3$ 和 $T_h\le 2q^h$。于是

$$
(1-46\epsilon)|F|\le s\le |F|/(1-12d\epsilon).
$$

用 $|S\triangle F|=|F|-s+2|S\setminus F|$ 即得第二式。证毕。

这给出可复核的恢复程序。由删行和样本计算每类 $a_\nu,E_\nu$，取通过上述门槛的方向基，再解各自最高频平面的线性方程。这里只要求给定 $S$ 后解释它的结构，不承担从查询集合中找最小样本的计算任务。

## 4　第一道门槛为何需要单独证明

在 $t\asymp q$ 时，(1) 单独只给出约 $N/q$ 个点。(3) 需要用到每一个保留行的误差上限。

取 $L=\lceil1/\alpha\rceil$。称删行数 $\ell_\nu\ge L$ 的方向为大类。令 $U$ 为大类中被删平面的并。每一类被删质量不超过 $\ell_\nu/q+\delta$，故

$$
\frac{|S\cap U|}{s}\le t/q+(t/L)\delta\le1-3\alpha/4 .
$$

把 (5) 中大类已删行的 $e_H$ 置零，其他都保留，记所得右边为 $Z(x)$。在 $U$ 外有 $Z=Y$。对均匀 $x\in X$，两个不同方向上的线性泛函独立且均匀，故相应两项协方差为零。每个大类被置零的误差之和的绝对值至多 $\delta$，所以 $|\mathbb E Z|\le t\delta/L$。用 (4) 的逐类计算，保留行仍只贡献 $r\delta^2$。小类的已删行由 §2 的平方估计满足 $E_\nu\le\ell_\nu^2/q^2$，因此

$$
\operatorname{Var} Z\le r\delta^2+q\sum_{\ell_\nu<L} E_\nu
\le r\delta^2+Lt/q.
$$

若 $s>N/2$ 已足够。否则在 $S\setminus U$ 上 $Z=N/s-1\ge N/(2s)$，所以

$$
\frac{3\alpha}{16}\frac Ns
\le\mathbb E Z^2\le r\delta^2+L+1 .
$$

代入 $L\le2/\alpha$ 得 (3)。反向删去一个方向后，从该方向任选一张平面本身为样本即精确，定理 1 也给出 $\delta=0$ 时的最优值 $N/q$。证毕。

## 5　如何回到第 9 问

**高维反例。** 固定 $d\ge3$，取 $p=1/q,\delta=1/(4q^{(d-1)/2})$。此时 $r\delta^2<1/8$。全部超平面的任一非空迹由至多 $d$ 个点张成的仿射包截出，故 $\Pi(m,k)=O_d(m^d)$，题面允许 $d_1=d-1$。题面预测为 $O(q^{d-1/(d+1)})$，定理 1 给出 $s>8q^d/9$。定理 3 表明，对固定 $\alpha>0$，即使任意删去至多 $(1-\alpha)q$ 行，仍有同阶反例。

**谱的盲点。** 在三维只保留 $z=ux+vy+w$，删去了 $q(q+1)=T_2$ 行。任一竖直纤维恰交每个保留平面一点，$q$ 个点精确复现所有频率。水平层都需要命中，故 $\delta<1$ 时最小大小仍为 $q$。每点保留度为 $q^2$，同纤维两点共度零，异纤维两点共度 $q$。所以保留矩阵在各纤维上和为零的 $q^3-q^2$ 维子空间上仍有奇异值 $q$。沿纤维为常数且总和为零的向量却在核中。决定样本是否存在的关键信息之一是核与可行样本方向的相交方式。

**与不确定性原理的关系。** 若只许整批平行类且要求精确复现，保留方向上的全部非平凡一维 Fourier 系数消失。若撤去 $j$ 个方向，频谱至多有 $1+(q-1)j$ 个位置。支撑乘积不等式已经给出 (1) 在这一特例中的数值下界，参见 [Meshulam](https://arxiv.org/abs/math/0312407) 和[有限阿贝尔群的等号情形](https://arxiv.org/abs/1003.5060)。逐行缺失时一类可以只丢一张平面，本身不再给出同样的频谱支撑限制。上面使用 (6) 处理部分平行类及容许误差，并同时恢复被删行。此处只比较数学命题，不作首发判断。

[有限核验](../experiments/verify_relative_approximations.py)在小域枚举样本及容许删除，另以较大实例检查重建、边界和能量恒等式。共检查 235,772 个合法的样本、删行与误差参数组合，精确等号共 84 例，另核对了 12 个非零扰动实例。一般结论依赖上述证明。[笔记 142 §5](142_spectral_characterization_under_restriction.md#example)进一步说明同一批图形平面在两种等大限制上有何不同。
