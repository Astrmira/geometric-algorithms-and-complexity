# 260　离散字的自由系数与连续编码的备选数

这份笔记把[笔记 157](157_approximate_frames_and_auxiliary_columns.md)中的平均矩估计与[笔记 160](160_subspaces_columns_and_continuous_encoders.md)中的连续编码放在同一尺度下。两个问题都要控制低维空间附近能装多少输入。第一个输入离散、空间固定，第二个允许编码器根据输入连续地改变空间。

## 1　先合并数字位，再支付维数

设 $B$ 有 $n$ 列且行数有限，$v,w$ 按给定行分布独立抽取。假定 $\|v\|_2\le L$，
$$
 r=\#\{\lambda_j(\mathbb E vv^\top)\ge a/n\},\qquad
 \mathbb E|\langle v,w\rangle|^p\le C/(nQ),\qquad Q\ge1,
$$
其中 $a,C,L$ 固定，$p\ge3$ 为固定整数。对任意固定 $\xi>0$ 存在 $c>0$，对所有整数 $q\ge2$ 和输出空间内任意 $u$ 维仿射子空间 $D$，
$$
 \#\{x\in\{0,\ldots,q-1\}^n:\operatorname{dist}_\infty(Bx,D)
                       \le c\sqrt{\ln(2+Q)}\}\le q^{n-r+u+\xi n}.
$$
这允许 $u$ 是 $n$ 的固定正比例。若事先指定 $T$，允许在 $T$ 上用任意实数，且只计其余位置上的字，上式右边不变。把 $D$ 加上这些列的张成空间，每个成功字会产生 $q^{|T|}$ 个不同的延拓，恰抵消最坏的维数增量。坐标投影且 $D$ 放开其中 $u$ 个位置的例子在零误差时已有 $q^{n-r+u}$ 个字。

[第 10 章的证明](../paper/geometric-transversals/chapters/10-volume.tex)先抽取 $O(nQ)$ 行并删除平均相关过大的少数行。删行的二阶矩贡献用迹控制，经验误差用 Hilbert–Schmidt 范数控制。得到 $B'$ 和至少 $r-\xi n/2$ 维的子空间 $Z$。令 $s=\sqrt{\ln(2+Q)}$。需要的是一对互补的体积界。

- 在 $Z$ 上，$\|B'x\|_\infty\le s$ 的截面体积至多 $e^{O(n)}$。用条件高斯测度的 Brascamp–Lieb 不等式逐次产生张量，对完整行向量的高次内积作估计。先投影行再取高次矩可能把绝对内积放大。
- 在整个半单位立方体中，$\|B'x\|_\infty\le C's$ 的集合 $H$ 至少有 $e^{-O(n)}$ 体积。逐行加入条带，前序条件下的线性倾斜仍有方差上界。每次损失至多 $(2+Q)^{-2}$，故不要求 $Q$ 按 $n$ 的正幂增长。

若成功字集合为 $\mathcal A$，同时组合 $\ell=\lceil D_0/\ln q\rceil$ 个字，
$$
 x=\sum_{j=1}^\ell q^{-j}x_j+\zeta y,\qquad \zeta=q^{-\ell},\quad y\in H.
$$
这些片内部不交。取 $c=e^{-D_0}/2$，所有像都在同一个缩放后的仿射空间的 $O(\zeta s)$ 邻域。先用 $H$ 把所有像粗盖，再在每个粗球内覆盖空间，代价 $e^{O(n)}\zeta^{-u}$。每个小球的原像沿 $Z$ 切开，其总体积至多 $e^{O(n)}\zeta^{\dim Z}$。所以
$$
 |\mathcal A|^\ell\zeta^n\le e^{O(n)}\zeta^{\dim Z-u}.
$$
让 $D_0$ 足够大。关键在于只覆盖一次仿射空间。若每位都对自由系数的大小先做离散化，会产生多余的维数损失。

这一形式允许先去掉小比例的异常位置和密度区域，再让它们作为任意实系数列返回。因此[独立抽样版](../paper/geometric-transversals/chapters/10-random-input.tex)适用于每个固定绝对连续分布。概率针对实际抽出的有限样本，误差也相对于这份样本的经验频率。

## 2　一个连续编码值能配多少个备选答案

设 $A:\mathbb R^n\to E$ 线性，$E$ 是有限维实赋范空间。在 $[0,1]^n$ 上用连续的 $k$ 维编码器，每个编码值允许一张含 $J$ 个至多 $u$ 维仿射空间的表。表可以随编码值任意改变。空间选择和实系数可依赖全部输入。记保证误差 $\epsilon s$ 所需的最短列表长度为 $J_A(k,u,\epsilon s)$。

若 $\|Ax\|\le s$ 在 $[-1,1]^n$ 中的体积至少 $e^{-Cn}$、在某个 $r$ 维子空间上的整个截面体积至多 $e^{Cn}$，则
$$
 e^{-C'n}\epsilon^{-(r-k-u)_+}
 \le J_A(k,u,\epsilon s)\le
 e^{C'n}\epsilon^{-(n-k-u)_+},\qquad 0<\epsilon\le1 .
$$
[第 11 章证明](../paper/geometric-transversals/chapters/11-waist.tex)的下界只用一个纤维。先把标准高斯坐标逐一送入其分布函数，应用 [Akopyan–Karasev 定理 1.1](https://arxiv.org/pdf/1808.07350#page=2)。所得纤维的 $\epsilon\sqrt n$ 邻域，在所有 $\epsilon$ 上体积至少 $(c\epsilon)^k$。每张表能覆盖的这个邻域体积至多 $J e^{O(n)}\epsilon^{r-u}$，其中 $\epsilon^{-u}$ 是精细覆盖代价。上界直接记录前 $k$ 个坐标，再放开至多 $u$ 个，覆盖剩余像。

对完整球测试网格，取 $L$ 个分开的倒半径或所有半径，尺度为第 10 章的 $F_L(n)$。完整行分布已有一致的高次矩与全部方向的能量下界，故 $r=n$。对[同库严格进步比较](../paper/geometric-transversals/chapters/15-database.tex)，先损失 $O_d(n^{1-1/(4d)})$ 维，再用每个单点都是合法行把余维投影体积限制到 $e^{o(n)}$，仍得到 $r=n$。两个模型均有
$$
 \ln J_A=(n-k-u)_+\ln(1/\epsilon)+O_d(n).
$$
连续编码的输入是整个位权立方体。只要求还原一份事先已知的均匀平均时，直接把这一份平均放进列表就够了。亦不能把加性 $O(n)$ 写成固定精度下的精确首项。

## 3　复核入口

[有限核验](../paper/geometric-transversals/checks/verify_inverse.py)遍历 720 组字母表、投影、自由坐标和遗忘坐标的组合。它核对计数和消去维数的代数。条件高斯、体积估计、极限量词见上述证明。
