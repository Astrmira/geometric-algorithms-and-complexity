# 2433　多个位置一起移动，只看外推后越界的位置，最佳费用首项小于逐位二元熵

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2212](2212_sharp_weighted_matchings_for_signed_binary_differences.md) · [2432](2432_matching_weights_on_sparse_supports.md) · [有限核验](../experiments/handbook_20261223/random_exposure_multiple_exits_and_uniform_word_layers.py)

<a id="main"></a>

<a id="s1"></a>

## 1　标记允许有冗余

取有限位置集 $V$，每位给有限整数表 $A_i$。标记 $e$ 指定 $k$ 个不同位置，端点是两份词 $w,b$，均在 $\prod_i A_i$ 内。标记的位移为 $\mathbf1_e$，只取
$$
               b=w-\mathbf1_e,\qquad F=w+\mathbf1_e .
$$
令 $1\le h\le k$。要求至少有 $h$ 个位置 $i$ 满足 $F_i\notin A_i$，称为越界。若任意 $h$ 个标记位置已能确定整个标记，则这个条件保证 $F$ 在记录 $(w,e)$ 上单射。下面的上界不需要此唯一性。

给两端任意概率权 $\pi,\rho$。置 $\ell=1-r,\ 0<r<1$，考虑
$$
          Z=\mathbb E_e\sum_{w\ {\rm 合格}}\pi(w)^r\rho(w-\mathbf1_e)^\ell .
$$
保留哪些合格词可以按标记自选。标记的两项相交概率用 [2431](2431_random_exposure_for_local_independence.md#s1) 的 $D_0,D_1$。记 [2432 式 (1)](2432_matching_weights_on_sparse_supports.md#s1) 中除主项外的误差为 $\epsilon$，按 $L=3$ 计算，可任选 $0<q<1$。

**定理。** 令 $a=-r\ln r>0$，有
$$
                \boxed{\quad Z\le C_r h^{-1/2} e^{-ah}+\epsilon .\quad}      \tag{1}
$$
[2434](2434_a_uniform_layer_and_seven_exit_positions.md#s1) 在 $D_0,D_1\to0$ 的模型中用**两端均匀权**得到相差至多常数倍的下界。因 $\mathcal E=a-\ell\ln\ell>a$，多值情形不能一般地按每个越界位置收一份二元熵。在 [2212](2212_sharp_weighted_matchings_for_signed_binary_differences.md#s1) 的二进词模型，所有变动都是强制的二进翻转。

<a id="s2"></a>

## 2　任意长的字母表只需三类

对每个位置，写
$$
       T_i=\{z\in A_i:z+1\notin A_i\},\qquad
       C_i=(T_i-1)\cap A_i .
$$
这两类不交，余下为第三类。在活动位置，如果越界，则 $w_i\in T_i,b_i\in C_i$。如果不越界，则 $w_i\notin T_i$ 且 $b_i$ 在第三类。对两端分别记录越界位置集合，得到子集与自身的匹配。若活动位置有 $b_i\in T_i$，禁止该配对。由 [2432 第 3 节](2432_matching_weights_on_sparse_supports.md#s3)，只须对同一个类别乘积分布作上界，再加 $\epsilon$。

给定 $e$，在其每个位置记前两类的概率为 $P_i,Q_i$。对乘积分布，局部匹配的贡献为
$$
 \begin{aligned}
  B_h&=\sum_{J\subseteq e,\ |J|\ge h}
                   \prod_{i\in J} u_i\prod_{i\in e\setminus J} v_i,\\
  u_i&=P_i^r Q_i^\ell,\qquad
  v_i=(1-P_i)^r(1-P_i-Q_i)^\ell .
 \end{aligned}                                                       \tag{2}
$$
允许 $P_i+Q_i\le1$。有两条有用的约束
$$
             e^a u_i+v_i\le1,\qquad e^a u_i\le\ell^\ell<1.            \tag{3}
$$
确实，加权算术几何平均给 $e^a u_i=(P_i/r)^r Q_i^\ell\le P_i+\ell Q_i$ 和 $v_i\le1-P_i-\ell Q_i$。又 $P_i+Q_i\le1$ 使 $u_i\le r^r\ell^\ell$。

<a id="s3"></a>

## 3　一次独立计数

令 $N$ 是参数 $p_i=e^a u_i$ 的独立伯努利变量之和。由 (3)，
$$
                B_h\le\sum_{j\ge h} e^{-aj}\Pr(N=j).                 \tag{4}
$$
当 $\mu=\sum_i p_i<h/2$，用 $\mathbb E 2^N=\prod_i(1+p_i)\le e^\mu$ 得 $\Pr(N\ge h)\le(e^{1/2}/2)^h$，足够。

当 $\mu\ge h/2$，有 $\sigma^2=\sum_i p_i(1-p_i)\ge(1-\ell^\ell)h/2$。由正交积分及 $1-x\le e^{-x}$，
$$
  \max_j\Pr(N=j)\le \frac1{2\pi}\int_{-\pi}^\pi
     \prod_i|1-p_i+p_i e^{it}|\,dt
   \le \frac1{2\pi}\int_{-\pi}^\pi e^{-2\sigma^2\sin^2(t/2)}\,dt
   \lesssim_r h^{-1/2}.
$$
最后在 $|t|\le\pi$ 用 $|\sin(t/2)|\ge |t|/\pi$。代回 (4) 求几何级数即得 (1)。$\square$

还可不作概率尾界，直接看 (4) 右边。它对各个 $p_i$ 分别仿射，故盒 $[0,\ell^\ell]^k$ 上的最大值在顶点取到。于是
$$
       Z\le \epsilon+\max_{h\le t\le k}
          \sum_{j=h}^t\binom tj(r^r\ell^\ell)^j(1-\ell^\ell)^{t-j}.    \tag{5}
$$
此式在 $h$ 小时很有用。
