# 2440　移后词由奇偶串决定时，先看少量信息只能抬高少数方向的傅里叶均值

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2439](2439_few_active_positions_for_large_translation_overlaps.md) · [有限核验](../experiments/handbook_20261223/section_spectra_and_balanced_prefix_cost.py)

<a id="main"></a>

<a id="s1"></a>

## 1　由整个词恢复平移

在 $G=(\mathbb Z/4)^V$ 中，称集合 $B$ 是一个截面，若模二映射在 $B$ 上单射。它可以只取部分奇偶串。对 $b\in B$、标记 $j$ 令
$$
                       w=b+g_j,\qquad F=b+2g_j .
$$
若各 $2g_j$ 互异，$F$ 先给出 $b$ 的奇偶串，由此恢复 $b$，再恢复 $j,w$。没有要求 $w$ 所在的集合也是截面。$b$ 的各高位可以依赖整个奇偶串。例如
$$
   b(x)=x+2\left(\sum_i x_i\bmod 2\right)\mathbf1,\qquad x\in\{0,1\}^V ,
$$
按分量取模四。即使原始整数另有更高位，也能把模四约束当成读数的一部分。

取非负函数 $f$，支撑在任一截面上，$\sum_b f(b)^2=1$。字符写作 $\chi(x)=\mathrm i^{\sum_v t_v x_v}$，$t_v$ 取模四。按下式抽字符，
$$
              \nu(\chi)=|G|^{-1}\left|\sum_b f(b)\chi(b)\right|^2 .
$$
字符正交性给出
$$
     \mathbb E_\nu\chi(g)=\sum_b f(b)f(b+g)\ge0,\qquad
                \mathbb E_\nu\chi(2g)=0\quad(2g\ne0).                 \tag{1}
$$
第二式用了截面。第一式对任意 $g$ 成立，且右端总是实数。特别地，随机符号 $\chi(2\mathbf e_v)$ 独立公平，其任意非空子集的乘积期望都为零。

<a id="s2"></a>

## 2　带旁信息的平方和

给一列 $u_1,\ldots,u_m$。各 $u_j$ 非零，支撑两两不交。令 $A$ 为字符的任意有限观测，允许随机化。记
$$
        M_j(A)=\mathbb E_\nu(\chi(u_j)\mid A),\qquad
        d_j=\begin{cases}1/2,&2u_j\ne0,\\0,&2u_j=0.\end{cases}
$$

**引理。** 有
$$
             \boxed{\quad
             \sum_j\mathbb E (|M_j(A)|-d_j)_+^2\le2I(\chi;A).
                      \quad}                                        \tag{2}
$$
若所有 $2u_j\ne0$，右边还可换成 $I(\chi;A)/2$。也可把支撑两两不交放宽为以下向量在 $2G$ 中线性无关，每个 $j$ 取一个向量，$2u_j\ne0$ 时取 $2u_j$，否则取 $u_j$。这时把 $2G$ 看成二元向量空间。

**证明。** 给定任意复系数 $z_j$，置 $t_j=|z_j|$。将指数中的实部写成字符与逆字符的线性组合，对各项展开指数级数。由 (1)，每个字符乘积的期望均非负。逐项改用系数的绝对值，得到
$$
 \mathbb E_\nu\exp\left(\sum_j\operatorname{Re}(z_j\chi(u_j))\right)
        \le\mathbb E_\nu\exp\left(\sum_j t_j\operatorname{Re}\chi(u_j)\right).
$$
在 $2u_j\ne0$ 时，$\operatorname{Re}\chi(u_j)\le\mathbf1_{\chi(2u_j)=1}$。在其余情形，$\operatorname{Re}\chi(u_j)=\chi(u_j)$。右边由此换成独立的公平零一变量及正负一变量。利用 $\cosh t\le e^{t^2/2}$，取对数后上界为
$$
                   \sum_j d_jt_j+\sum_j a_j t_j^2,\qquad
     a_j=\begin{cases}1/8,&2u_j\ne0,\\1/2,&2u_j=0.\end{cases}
$$

给定 $A$，各 $z_j$ 的相位取到使 $z_jM_j(A)=t_j|M_j(A)|$。把 $\nu$ 按左端指数权重归一，计算条件律相对于它的相对熵，非负性给
$$
        D_{\rm KL}(\nu_{\mid A}\Vert\nu)
               \ge\sum_j\big[t_j(|M_j(A)|-d_j)-a_jt_j^2\big] .
$$
在非负 $t_j$ 上逐个取最大，右端成为 $\sum_j (|M_j(A)|-d_j)_+^2/(4a_j)$。再对 $A$ 平均即证。$\square$

这里用到非负性两次，$f$ 非负使 (1) 的所有平移相关均非负，展开后才能去掉任意系数的相位。仅从奇偶符号独立，单个复均值按正方形的顶点估计会给出 $1/\sqrt2$。

<a id="s3"></a>

## 3　同一位可以出现在多份读数中

若一份清单上每个支撑大小至多 $k$、每位至多参加 $m_0$ 份，则按任意次序逐个给支撑着色，至多 $km_0+1$ 色便使每色内部不交。将 (2) 对各色相加，得
$$
        \sum_j\mathbb E(|M_j(A)|-1/2)_+^2\le 2(km_0+1)I(\chi;A).      \tag{3}
$$
当观测包含一个与字符独立的随机位置集 $R$ 时，右边的信息量可以用给定 $R$ 后其余读数的条件熵上界。后面先用 (3) 估计经常用到的块，再在已给这些块的条件下把剩余的和交给归纳。
