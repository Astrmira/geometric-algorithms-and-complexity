# 1009　从五个变量起，构造带满秩法向束的二次球面映射

2026-12-23 UTC · [条件 P](1008_one_pencil_certifies_a_fixed_projection_on_every_finite_table_of_hyperplanes.md#main) · [五元有理证书](../experiments/handbook_20261223/sphere_seed.py) · [English proof](#english)

<a id="main"></a>

## 1　结论

对每个整数 $t\ge5$，令 $d=\binom t2$，$B(u)=u^\top u$。存在实代数系数的 $d$ 个二次齐次型 $Q=(Q_1,\ldots,Q_d)$，满足
$$
      \sum_{i=1}^d Q_i(u)^2=B(u)^2,\qquad B,Q_1,\ldots,Q_d
                     \text{ 线性无关}.                            \tag{1}
$$
更重要的是，由
$$
                 \Pi(uu^\top)=(B(u),Q(u))
$$
确定的线性映射满足 1008 的 (P)。只需一份五变量证书。归纳增加变量时，不需要再做搜索。

<a id="step"></a>

## 2　从 $t$ 变量到 $t+1$ 变量

假设已有一组。选一张满足 (P) 的二维平面 $U$，以及其中一个 $n_0$ 使 $w(n_0)\ne0$。记 $K=\ker\Pi$。选单位向量 $c\in\mathbb R^d$ 使

* $c$ 不属于 $Q(S^{t-1})$；
* 取满足 $\Pi D=(1,c)$ 的任一对称矩阵，$w(n_0)^\top Dn_0\ne0$。

第一项排除紧的低维像。具体地球面分片的 Lipschitz 参数化可用 $O_t(\epsilon^{1-t})$ 个半径 $O_t(\epsilon)$ 的球覆盖该像，而 $d>t$。第二项定义良好，因为 $w(n_0)^\top Dn_0$ 在核上为零。它在商上是一个非零线性泛函，故在 $\{1\}\times S^{d-1}$ 上不会处处为零。可取有理单位向量 $c$，例如用有理球极投影的稠密性。

选实代数可逆矩阵 $L$ 使
$$
                   \|Lu\|^2=2(B(u)-c^\top Q(u)).
$$
右侧由 (1) 和第一项严格正定。定义
$$
         \widetilde Q(u,z)=(Q(u)+c z^2,\ z L u).
$$
平方范数正好是 $(B(u)+z^2)^2$，分量数为 $d+t$。在 $z=0$ 及混合项上分别比较得到所需线性无关性。

新核由旧核补零及 $\operatorname{diag}(D,-1)$ 张成。这是因为混合坐标已读出对称矩阵的全部交叉块。取 $U$ 上线性形式 $\ell$，使 $\ker(\ell|_U)=\mathbb R n_0$。在新平面 $(n,\ell(n))$，新带符号子式向量恰为
$$
     \big(\ell(n)w(n),\,w(n)^\top Dn\big)                          \tag{2}
$$
乘一个统一符号。沿最后一列展开即可。$n=n_0$ 给出纯末坐标，其他 $n$ 的前部仍张成 $\mathbb R^t$，故新表满足 (P)。

<a id="seed"></a>

## 3　五元证书的读法

以下所有向量用最大范数，矩阵用诱导的最大绝对行和。五元二次单项式按 $0\le i\le j<5$ 的字典序排列，交叉项直接用 $u_i u_j$，不加倍。程序 [sphere_seed.py](../experiments/handbook_20261223/sphere_seed.py) 中的 SEED 除以 $2^{47}$ 给 $10\times15$ 的有理表 $Q^0$。按行从零编号。只改动 ACTIVE 选出的 70 个系数，改变量为 $x\in\mathbb R^{70}$。

写 $F(x)$ 为 $\sum_i Q_i^2-B^2$ 的全部 70 个四次单项式系数，$J=F'(0)$。证书给出
$$
  \|F(0)\|_\infty
   =428889270149680\,/\,2^{94}<2^{-40},\qquad
  \|J^{-1}\|_\infty<16 .                                            \tag{3}
$$
这里的 $F$ 只在本节表示四次系数。逐项相乘得到 $F(x)=F(0)+Jx+H(x,x)$，双线性项满足 $\|H(x,y)\|_\infty\le2250\|x\|_\infty\|y\|_\infty$，因为最多有 $10\cdot15^2$ 个有序项。取 $\rho=2^{-30}$，映射
$$
                     x\longmapsto -J^{-1}(F(0)+H(x,x))
$$
把半径 $\rho$ 的闭球映入自身，Lipschitz 常数至多 $16\cdot4500\rho<1$。故存在真解 $x_*$。导数在全球可逆，因为 $\|J^{-1}(F'(x)-J)\|_\infty<1$。

这个解的坐标是代数数。若由解坐标在 $\mathbb Q$ 上生成的域有非空超越基，对一个基元取形式偏导，延拓到其余有限可分代数扩张。这样的延拓逐个由最小多项式求导确定，分母为根处的非零导数。对 $F(x_*)=0$ 求导，导数矩阵可逆，故所有生成元的偏导都为零，和选定基元的偏导为一冲突。

<a id="pencil"></a>

## 4　整张误差盒内的法向束

对五个向量 $n=(a,b,0,0,0)$ 分别解
$$
        y_0 B+\sum_{i=1}^{10}y_i Q_i=(n^\top u)(v^\top u),
        \qquad v_j=1 .                                              \tag{4}
$$
对应的 $(a,b,j)$ 用零起算的 $v$ 下标，依次为
$$
          (1,0,2),\ (0,1,2),\ (1,1,4),\ (1,-1,2),\ (1,2,2).
$$
比较 15 个系数加一行归一化。对 $Q^0$ 的五个 $16\times16$ 矩阵 $M$，程序分别核验
$$
        \|M^{-1}\|_\infty<32,\qquad
        \|(y,v)\|_\infty<2,\qquad \|W^{-1}\|_\infty<16              \tag{5}
$$
其中 $W$ 以五个解的末向量为行。每个矩阵的扰动至多 $10\rho$。因 $32\cdot10\rho<1/2$，真解处的五个矩阵仍可逆，解各改动至多 $64\cdot10\rho\cdot2=1280\rho$。由 $16\cdot5\cdot1280\rho<1$，真解的末向量仍独立。

(4) 的可逆性首先强制 $B,Q_i$ 线性无关。删去归一化后核维数为一，故满足 $n\odot v\in K^\perp$ 的 $v$ 恰构成一条直线。这意味着 $A(n)$ 秩为四，$v$ 与非零的 $w(n)$ 成比例。由末向量独立得到 (P)，完成五元起点和一般证明。$\square$

**核验范围。** 有理表来自数值搜索。存在性只用 (3)、(5) 和上述显式不等式。脚本以整数消元产生逆矩阵分子并对每张逆矩阵精确回乘，以整数或分数检验范数，不以数值迭代停止为证。重放命令为

    python -X utf8 -B experiments/handbook_20261223/sphere_seed.py

<a id="english"></a>

## English proof

For $t=5$ the rational array and active positions in the linked script specify a square system of 70 quartic coefficient equations. These equations have degree two in the perturbations of the active coefficients. The integer calculation gives (3) with the induced infinity norm. At most $10\cdot15^2$ ordered products contribute to any bilinear coefficient. Hence the displayed fixed-point map is a contraction of the closed ball of radius $2^{-30}$ and its fixed point gives a regular zero. The coordinates are algebraic. Otherwise a nontrivial derivation obtained by differentiating in a transcendence basis would annihilate every coordinate by the invertible Jacobian. The five exact normalized systems (4) have the inverse and solution bounds (5). In the entire ball their inverse norms stay below 64, the last vectors change by at most $1280\rho$ each, and the five last vectors remain independent. Their defining system identifies their lines with the signed-minor lines. This proves (1) and (P) using only rational checks and a contraction argument.

For the induction choose a rational unit vector $c$ outside the old compact image and avoiding one additional affine equation from the chosen pencil. The image has empty interior by dimension and a Lipschitz covering estimate. Choose $D$ with $\Pi D=(1,c)$. The positive definite form $2(B-c^\top Q)$ is $\|Lu\|^2$ with algebraic invertible $L$. The extension $(Q+c z^2,zLu)$ has the required norm and independent coordinates together with the new radial form. Its kernel adds just $\operatorname{diag}(D,-1)$ to the old one. On the graph of a linear form vanishing only on the chosen direction in the pencil, cofactor expansion gives (2). That direction supplies the last coordinate and the remaining first components span the old space. This preserves the spanning pencil in every higher dimension.
