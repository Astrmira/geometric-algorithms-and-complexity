# 2210　标记翻动任意多个二进位，按用过的词数限制标记熵

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) · [有限核验](../experiments/handbook_20261223/conditional_bit_changes_matching_weights_and_prefix_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两端的差就是标记

用自然对数。给任意联合分布的两个二进词 $W,B\in\{0,1\}^d$，各位可任意相关。取**普通整数差**
$$
               X=W-B\in\{-1,0,1\}^d .
$$
有任意有限旁信息 $P$。固定 $0<r<1$，写 $\ell=1-r$，
$$
 {\cal E}=-r\ln r-\ell\ln\ell,\qquad
 D=r I(X;W\mid P)+\ell I(X;B\mid P).
$$
在 [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) 的单标记盒里，把四进数字只保留高位就得到这样的词。这里同一标记可以同时改动任意多位，正反方向都允许。

**定理。** 存在只依赖 $r$ 的常数 $C,\lambda_0$，对每个 $\lambda\ge\lambda_0$ 有
$$
          H(X\mid P)\le \frac{\lambda}{\mathcal E}D+
                      C e^{-\lambda}\min(H(W\mid P),H(B\mid P)).      \tag{1}
$$
特别当一端只用 $A$ 个词时，
$$
                  H(X\mid P)\le
        \frac{\max(\lambda_0,\ln(1+\ln A))}{\mathcal E}D+C.
$$
常数不依赖词长，允许在不同的 $P$ 下重新给两端编码。固定少数几个标记同时出现时，下一篇给出比 (1) 更强的取整界。

<a id="s2"></a>

## 2　按已经看见的两端一起分支

在第 $i$ 位，用 $\mathcal H_i=(P,W_{<i},B_{<i})$ 作历史。这也等价于知道 $(P,W_{<i},X_{<i})$。记
$$
 K=\sum_i I(W_i;X_{>i}\mid \mathcal H_i,X_i).
$$
在每个有正概率的历史上，以 $c_i$ 表示该条件律下
$rI(X_i;W_i)+\ell I(X_i;B_i)$，以 $h_i$ 表示该条件律下 $H(X_i)$。有
$$
        H(X\mid P)=K+\sum_i{\mathbb E}h_i,\qquad
                D\ge K+\sum_i{\mathbb E}c_i .                      \tag{2}
$$
确实把 $H(X,W\mid P)$ 按 $X_i,W_i$ 的交错顺序展开，再减去 $H(W\mid X,P)$，就得到第一式。第二式用
$D=rH(W\mid P)+\ell H(B\mid P)-H(W\mid X,P)$。对两个正项的每位都补充完整历史，条件熵只减不增。给定 $X_i$ 时 $B_i,W_i$ 等价，再减去共同的负项即得。$K$ 计算先看到的词位对未来标记的泄露，不能直接认定它为零。

<a id="s3"></a>

## 3　一次翻动的费用

固定一个历史，省略下标。令 $p=\Pr(X_i\ne0)$，$q=\Pr(W_i=B_i=1\mid X_i=0)$，$u=\Pr(X_i=1\mid X_i\ne0)$。空分支上的条件概率任给。用 $h_2$ 表示自然底二元熵，写 $a=\min(r,\ell),\ \omega=\min(q,1-q)$。有
$$
 \begin{split}
 h_i&=h_2(p)+p h_2(u),\\
 c_i&=r h_2((1-p)q+pu)+\ell h_2((1-p)q+p(1-u))-(1-p)h_2(q).
 \end{split}
$$
以下三条估计供本篇及下一篇共用。
$$
 \begin{split}
 c_i&\ge p(\mathcal E-\ln(1+p)),\\
 c_i&\ge ap\ln(1/(\omega+p)),\\
 c_i&\ge \frac{r\ell}{2(1+\ln(1/\delta))}\,h_i\quad
                                     (p\ge\delta,\ 0<\delta\le1/2). \tag{3}
 \end{split}
$$
第二式在 $p=0$ 时右端取零。前两式只在互信息中保留翻动分支。以 $X_i=1$ 为例，给定后两端确定为 $1,0$。两项的无条件概率和不超过 $1+p$，故其 $r,\ell$ 加权几何平均至多 $(1+p)e^{-\mathcal E}$。又其中至少一项不超过 $\omega+p$。反向翻动交换两个指定数字即可。

第三式先看 $p\le1/2$。$c_i$ 关于 $u$ 凹，在两个端点，二元熵的二阶导数至多 $-4$，所以
$$
          c_i\ge 2p(1-p)\min\{r(1-q)^2+\ell q^2,
                            r q^2+\ell(1-q)^2\}\ge r\ell p .
$$
同时 $h_i\le p\ln(2\mathrm e/p)$。若 $p\ge1/2$，则
$$
 c_i\ge a[H(W_i)+H(B_i)-2(1-p)h_2(q)]
        \ge a[h_i-(1-p)\ln2]\ge a h_i/2 ,
$$
末步用 $h_2(p)\ge 2(1-p)\ln2$。

<a id="s4"></a>

## 4　稀少的分支按这一位本身的熵收费

仍在固定历史上，记 $s_i=H(W_i)$，从而 $s_i\ge(1-p)h_2(q)$。证明
$$
                h_i\le\lambda c_i/\mathcal E+C e^{-\lambda}s_i .    \tag{4}
$$
当 $p\ge1/\lambda$ 时，用 (3) 第三式取 $\delta=1/\lambda$，只要 $\lambda_0$ 足够大，第一项已够。以下设 $0<p<1/\lambda$。

取足够小的常数 $\omega_0>0$。若 $\omega\ge\omega_0$，则 $s_i$ 有正常数下界。由第一式，
$$
   h_i-\lambda c_i/\mathcal E
       \le p\big[\ln(2\mathrm e/p)-\lambda+1/\mathcal E\big]
       \le 2\exp(1/\mathcal E-\lambda).
$$
最后一步对 $p>0$ 求最大。若 $\omega<\omega_0$ 且 $p\ge\omega$，用 (3) 第二式的 $ap\ln(1/(2p))$，对充分大 $\lambda$ 即有 $\lambda c_i/\mathcal E\ge p\ln(2\mathrm e/p)$。最后设 $p<\omega<\omega_0$。取 $\ln(1/(2\omega_0))\ge2\mathcal E/a$ 且 $\lambda\ge 2\mathcal E/a$，则
$$
 \lambda c_i/\mathcal E
             \ge p[\lambda+\ln(1/(2\omega))].
$$
所以差额至多 $4 e^{-\lambda}\omega$，而 $s_i\ge\omega\ln2$。这就证明了 (4)。

对历史平均并用 (2) 及 $\sum_i\mathbb E s_i\le H(W\mid P)$，得到 (1) 的第一端。对调两端和权即可。$\square$

**系数不能降低。** $W$ 在所有有 $\lfloor rd\rfloor$ 个一的词中均匀，随机擦去其中一个一得到 $B$。标记均匀取 $d$ 个值，$D\to{\cal E}$，而 $\ln(1+H(W))=\ln d+O_r(1)$。在 (1) 取 $\lambda=\ln d$ 即知。
