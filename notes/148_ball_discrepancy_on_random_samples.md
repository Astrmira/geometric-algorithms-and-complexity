# 148　独立均匀随机点上的球偏差与近似

2026-12-16 · [第 8 问主证明](146_sharp_ball_approximation_lower_bound.md) · [投影体积与多进制计数](147_ball_lower_bound_cross_checks.md#projection)

是否只有刻意设计的网格子集才会付出那个对数？下面把网格替换成独立的连续随机点。思路是先选一批有间距的候选点，再独立决定哪些进入输入。过近的点可以任意改变答案，但它们所能提供的自由度要计入预算。

## 1　结论

固定 $d\ge2$，$F(n)=n^{(d-1)/(2d)}\sqrt{\ln(2n)}$。令 $P$ 为从一个固定非退化立方体中独立均匀采的 $n$ 点，几乎必然互异。对任意固定 $0<\delta<1$，存在 $c,\beta>0$，使以下两项以至少 $1-e^{-\beta n}$ 的概率同时成立，$n$ 充分大。

- 对任意 $\chi\in\{-1,0,1\}^P$，只要至少 $\delta n$ 个坐标非零，就有
  $$
  \sup_B\left|\sum_{x\in B\cap P}\chi_x\right|>c F(n). \tag{1}
  $$
- 对任意 $w\in\mathbb R^P$，只要至多 $(1-\delta)n$ 个坐标非零，就有
  $$
  \sup_B\left|\sum_{x\in B\cap P}w_x-\frac{\#(B\cap P)}n\right|>c F(n)/n. \tag{2}
  $$
  权重总和、符号不限，支撑必须来自输入。

因此即使允许丢掉一批标签再给剩余点着色，或给保留点重新分配任意实权，只要所述比例固定，仍要付出完整对数损失。**(2) 的目标分布是这次抽到的有限样本的经验分布**。若改成连续均匀体积，本证明不再给出这个结论。所有球可以限定在一个预先固定的参数开邻域里，只需立方体的位置和大小按[笔记 146 §2](146_sharp_ball_approximation_lower_bound.md#shell)配合选择。对任意给定的立方体，允许所有球时用相似变换即可。

随机输入及删点一致性的相关方法可对照 [Lei 的轴平行盒偏差工作，特别是 §1.3](https://arxiv.org/pdf/2611.08455#page=4)。下文用到的是[笔记 147 §3–4](147_ball_lower_bound_cross_checks.md#projection)从薄壳得到的体积和计数。

## 2　无网格时的常数

取 $N=2n$。给定小常数 $0<\epsilon<1/4$，设候选点 $G$ 位于固定立方体中，$m=\#G\in[(1-\epsilon)N,N]$，点间距至少为
$$
r=a_0\epsilon^{1/d} N^{-1/d}
$$
其中 $a_0>0$ 固定。对给定的球心密度及平方半径区间，用笔记 146 的**差分壳**取 $h=\theta r$，$\theta$ 足够小且不随 $\epsilon$ 调整。以下所有结论只需对每个固定 $\epsilon$ 和充分大 $N$ 成立。跟踪常数是为了防止后面选 $\epsilon$ 时出现循环依赖。

- (5) 的二阶下界仍为 $(a/m)I_m$，$a$ 独立于 $\epsilon$。用分离性将每点周围 $2^j r\le\|x-y\|<2^{j+1}r$ 的点数上界取为 $C_d 2^{jd}$，远项之和被 $C\theta^{2J+1}\sum_{j\ge0}2^{j(d-2J-1)}$ 控制。原有对角项不变。
- (7)–(8) 中将格点立方体换成半径 $r/3$ 的不交小球，体积至少 $c_0\epsilon/N$，平方距离放宽量仍为 $O(h)$。按 $\sqrt{mh}$ 归一，向量长度至多 $C\epsilon^{-1/2}$。高次内积矩仍为 $O_\epsilon(m^{-1-1/d})$，其常数至多为 $\epsilon^{-1}$ 的固定次多项式。下文的 $\mathcal V_G x$ 表示在这些行上的内积序列。
- [笔记 147 §3](147_ball_lower_bound_cross_checks.md#projection)的全体积上界可取 $C^m$，底数不依赖 $\epsilon$。确实，条件高斯的平均二阶矩估计中，误差为 $O_\epsilon((\ln m)^{p-2} m^{-1/(4d)})$，对足够大的 $m$ 可压至 $1/\ln m$。主项由 $a,p,d$ 控制。半径界也只用 $a$。截面下界的高斯尾估计和填充小立方体的随机余项只需将阈值乘 $O(\epsilon^{-1/2})$，因为行数仍为 $m^{O_d(1)}$。因此投影体积上界的底数至多为 $C\epsilon^{-C}$。

特别地，任取固定 $\xi>0$，在[笔记 147 的 (2)–(3)](147_ball_lower_bound_cross_checks.md#words)中取 $q=2$ 或 $3$，使字数至多为 $e^{\xi m}$ 所需的位数可取 $l\le C_\xi(1+\ln(1/\epsilon))$。因此存在阈值系数 $0<\tau\le1$，满足
$$
\ln(1/\tau)\le C_\xi(1+\ln(1/\epsilon)). \tag{3}
$$
具体地，指定任意一批可自由调整的坐标及任意固定偏置 $b$，其余坐标取二进字或三进字。允许自由坐标任取实数，使
$\|\mathcal V_G x-b\|_\infty\le\tau\sqrt{\ln(2m)}$
成立的不同剩余字最多 $e^{\xi m}$ 个。若要同时使用坏点作额外列，可将所有行按全部 $N$ 个候选点上的取值编号，再投到 $G$ 的列上。行重复对计数没有影响。每个实际使用的球迹和薄壳均按同一组参数求值。

## 3　抽取并分离候选点

先独立均匀采 $N$ 个候选点。依次接受距之前已接受点均至少 $r$ 的点，其余标为近点 $B$。给定过去，每次拒绝的概率至多为 $CNr^d\le\epsilon/4$，最后一步取 $a_0$ 充分小。对拒绝指示的指数矩逐项条件化，或用二项分布支配，得 $\#B\le\epsilon N$，失败概率至多 $e^{-c_\epsilon N}$。固定一份这样的候选集，令 $G$ 为已接受的点。以后 $\mathcal V_B$ 使用同样的行及分母 $\sqrt{mh}$，只限制到近点列，不对近点的间距作假设。

现在对每个候选点独立以 $1/2$ 概率保留。最后条件于总数恰好 $n$，只把概率上界乘至多 $N+1$。因为选择与点位独立，得到的正是 $n$ 个独立均匀点。以下先对未条件化的选择证明指数概率上界，涉及归一化时只计总数为 $n$ 的违规结果。记 $Z$ 为被保留的 $G$ 中点的零一指标。

## 4　所有较大子集的二着色

若 (1) 失败，对 $G$ 上的三个字母的向量 $\chi_G$ 必有
$$
\|\mathcal V_G\chi_G+\mathcal V_B\chi_B\|_\infty
 \le C_\epsilon c\sqrt{\ln(2m)}.
$$
这是因为每行是固定个数球的固定组合，且 $\sqrt{mh}\asymp_\epsilon n^{(d-1)/(2d)}$。先使 $C_\epsilon c\le\tau$。给定近点的三值向量后，剩余可能的向量至多 $e^{\xi m}$ 个。故候选集上总共不超过 $3^{\epsilon N} e^{\xi m}$ 种。一个支撑至少为 $\delta n$ 的指定向量，其全部支撑都可用的概率至多 $2^{-\delta n}$。只须先取 $\xi,\epsilon$ 足够小，使 $2(\epsilon\ln3+\xi)<\delta\ln2$，并合即得所需指数损失。这里没有预先固定实际着色或删掉哪些点。

## 5　所有稀疏实权方案

设 (2) 失败，令 $T\subseteq G$ 为实权在良好点上的支撑。于是
$$
|T|\le(1-\delta)N/2\le(1/2-\delta/4)m \tag{4}
$$
其中取 $\epsilon\le\delta/4$。对应的列空间为 $L_T=\mathcal V_G\mathbb R^T$ 和 $L_B=\mathcal V_B\mathbb R^B$，未指定的坐标补零。将权重乘 $n$，并把被保留近点的真实贡献也归入 $L_B$，得
$$
\operatorname{dist}_\infty(\mathcal V_G Z,L_T+L_B)
 \le C_\epsilon c\sqrt{\ln(2m)}. \tag{5}
$$
近点可能带任意大的正负系数，不能逐个取整。下面只覆盖它们在**模去 $L_T$ 后**能够提供的相关答案。

记 $g=\ln2-H(1/2-\delta/4)>0$，$H$ 用自然对数。先取 $0<\xi<g/6$ 并满足 §4 的要求。对每个固定 $T$，在查询空间对 $L_T$ 取商，范数为到 $L_T$ 的最大坐标距离，商映射为 $q_T$。$q_T L_B$ 的维数至多 $\epsilon N$。对任意 $Z$，$q_T\mathcal V_G Z$ 可以用以下粗中心集覆盖。

取固定 $0<\sigma<1/2$ 使 $H(\sigma)<\xi/2$。对 $Z$ 所选的点用[笔记 146 §6](146_sharp_ball_approximation_lower_bound.md#upper)取至多 $\lfloor\sigma m\rfloor$ 个样本，把频率还原为计数再作薄壳差分。经商映射后误差不会放大，半径最多为
$$
L\sqrt{\ln(2m)},\qquad L\le C_\sigma\epsilon^{-1/(2d)}.
$$
这里用到 $m\,F(\lfloor\sigma m\rfloor)/\lfloor\sigma m\rfloor=O_\sigma(F(m))$ 和 $\sqrt{mh}\asymp\epsilon^{1/(2d)}m^{(d-1)/(2d)}$。粗中心由样本及整数总数决定，计入空集至多 $1+(m+1)e^{mH(\sigma)}\le e^{\xi m}$ 个。

使 $C_\epsilon c\le \tau/3$。将各个粗球放大到 $(L+\tau)\sqrt{\ln(2m)}$，与 $q_TL_B$ 相交。按[有限维体积比较](146_sharp_ball_approximation_lower_bound.md#signed)，以半径 $(\tau/3)\sqrt{\ln(2m)}$ 覆盖每个交，中心个数至多
$$
(1+12(L+\tau)/\tau)^{\epsilon N}.
$$
按 (3)，其对数至多 $C_{\sigma,\xi}\epsilon(1+\ln(1/\epsilon))N$。因此再把 $\epsilon$ 选得足够小，这一步每个交最多付出 $e^{\xi m}$ 个中心。最后选 $c>0$，然后取 $n$ 充分大。所有选择均已按依赖次序固定。

若 (5) 可行，商空间中的真实答案到其中一个网点至多 $(2\tau/3)\sqrt{\ln(2m)}$。把该网点任取一个固定提升 $b$。按商范数的定义，允许在 $T$ 内改动任意实数后即有
$$
\|\mathcal V_G x-b\|_\infty\le\tau\sqrt{\ln(2m)},\qquad
x|_{G\setminus T}=Z|_{G\setminus T}.
$$
由 (3) 下方的字数估计，对给定 $T$ 和网点，$Z$ 在 $T$ 外的取法至多 $e^{\xi m}$ 个，而在 $T$ 内都为一，因为支撑来自实际输入点。结合 (4)、粗覆盖和细覆盖，违规的 $Z$ 总数至多
$$
\exp\left(m[H(1/2-\delta/4)+3\xi]\right)\le 2^m e^{-gm/2}.
$$
未条件化时 $Z$ 在 $2^m$ 个字上均匀，近点的保留状况已被任意实权空间吸收。再按 §3 条件化，合并候选点生成失败的概率，完成 (2) 的证明。

## 6　怎样理解这个随机结论

手册的问题只要一列最坏输入。这里的加强说明只需从普通的满维均匀分布取随机样本，再把它当作要复现的固定经验分布，就会以高概率得到这种困难。结论允许先看见点再决定支撑和权重。它没有声称任意确定性点集都如此，也没有给出在整个欧氏空间放置新点的同强度下界。
